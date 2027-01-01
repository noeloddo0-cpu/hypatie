import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Algorithmique et Python (2de) n°3.
 * Lecture de programmes (affectations, conditions, listes), suite géométrique
 * et boucle while, rotation d'une liste, simulation du lancer de deux dés.
 */
const exam: Exam = {
  id: "llg-2nde-python-3",
  levelId: "seconde",
  chapterId: "2nde-python",
  title: "Devoir type LLG / Henry-IV — Algorithmique et Python (2de) n°3",
  kind: "grand",
  durationMin: 105,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : lecture de programmes, suite géométrique et seuil, rotation d'une liste, simulation du lancer de deux dés. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Lecture de code",
    "Boucle while",
    "Listes",
    "Simulation",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Lecture de programmes
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Lecture de programmes",
      statement: r`Cet exercice propose trois programmes indépendants, notés A, B et C. Dans chaque question, on demande de déterminer l'état final des variables après exécution complète du programme, sans utiliser l'ordinateur.

**Programme A**
- Niveau 0 : **a = 7**
- Niveau 0 : **b = 3**
- Niveau 0 : **a = a + b**
- Niveau 0 : **b = a - b**
- Niveau 0 : **a = a - b**

**Programme B**
- Niveau 0 : **def** f(x) :
- Niveau 1 : **if** x < 0 :
- Niveau 2 : **return** -x
- Niveau 1 : **elif** x < 10 :
- Niveau 2 : **return** x * x
- Niveau 1 : **else** :
- Niveau 2 : **return** x + 1

**Programme C**
- Niveau 0 : **L = [5, 2, 8, 2, 9]**
- Niveau 0 : **L.remove(2)**
- Niveau 0 : **L.append(7)**
- Niveau 0 : **L[0] = L[-1]**`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`À la fin de l'exécution du programme A, quel est le couple $(a\,;\,b)$ ?`,
          options: [
            r`$(3\,;\,7)$`,
            r`$(7\,;\,3)$`,
            r`$(10\,;\,7)$`,
            r`$(3\,;\,3)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Exécutons les instructions du programme A dans l'ordre, en notant l'état des variables après chacune.

- Initialement : $a = 7$ et $b = 3$.
- Instruction a = a + b : la nouvelle valeur de $a$ est $7 + 3 = 10$ ; désormais $a = 10$ et $b = 3$.
- Instruction b = a - b : on utilise la valeur courante $a = 10$, donc $b = 10 - 3 = 7$ ; désormais $a = 10$ et $b = 7$.
- Instruction a = a - b : on utilise $a = 10$ et $b = 7$, donc $a = 10 - 7 = 3$ ; à la fin, $a = 3$ et $b = 7$.

Le programme A échange donc en réalité les valeurs de $a$ et $b$ sans variable auxiliaire. Les valeurs finales ne sont ni $(7\,;\,3)$, ni $(10\,;\,7)$, ni $(3\,;\,3)$.
La bonne réponse est la première proposition : $(3\,;\,7)$.`,
          skills: ["Affectation", "Trace d'exécution", "Variables"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Que vaut f(-4) + f(3) + f(12) pour la fonction du programme B ?`,
          options: [r`$26$`, r`$17$`, r`$25$`, r`$29$`],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`La fonction f choisit sa branche selon le signe et la taille de son argument.

- Pour $x = -4$ : on a $x < 0$, donc la première branche s'exécute et renvoie $-x = -(-4) = 4$.
- Pour $x = 3$ : on a $0 \leqslant 3 < 10$, donc la première condition est fausse et la deuxième est vraie ; la fonction renvoie $x^2 = 3^2 = 9$.
- Pour $x = 12$ : on a $x \geqslant 10$, donc les deux premières conditions sont fausses et la troisième branche renvoie $x + 1 = 12 + 1 = 13$.

La somme vaut donc
$$f(-4) + f(3) + f(12) = 4 + 9 + 13 = 26.$$
Les distracteurs $17$, $25$ et $29$ proviennent d'erreurs de branche ou de calcul ($4 + 9 + 12 = 25$, $4 + 9 + 13$ avec un oubli, etc.).
La bonne réponse est la première proposition : $26$.`,
          skills: ["Instruction conditionnelle", "Fonction", "Trace d'exécution"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quelle est la valeur de la liste L à la fin de l'exécution du programme C ?`,
          options: [
            r`$[7, 8, 2, 9, 7]$`,
            r`$[7, 2, 8, 2, 9, 7]$`,
            r`$[5, 8, 2, 9, 7]$`,
            r`$[7, 8, 2, 9, 2, 7]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Suivons les modifications de la liste $L$ dans l'ordre.

- Initialement, $L = [5, 2, 8, 2, 9]$, de longueur $5$.
- L.remove(2) supprime la **première** occurrence de la valeur $2$, c'est-à-dire celle d'indice $1$. La liste devient $[5, 8, 2, 9]$ : le deuxième $2$, qui était en indice $3$, est conservé.
- L.append(7) ajoute $7$ en fin de liste : $L = [5, 8, 2, 9, 7]$.
- L[0] = L[-1] affecte à l'élément d'indice $0$ la valeur du dernier élément, $L[-1] = 7$. La liste devient $[7, 8, 2, 9, 7]$.

La deuxième proposition est fausse car remove(2) ne supprime qu'une seule occurrence ; la troisième oublie la modification de L[0] ; la quatrième ajoute un élément au lieu de remplacer le premier.
La bonne réponse est la première proposition : $[7, 8, 2, 9, 7]$.`,
          skills: ["Listes", "Méthodes remove et append", "Indices négatifs"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Suite géométrique et boucle while
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Suite géométrique et boucle while",
      statement: r`On considère la suite $(u_n)$ définie par $u_0 = 10$ et, pour tout entier naturel $n$, $u_{n+1} = \dfrac{1}{2}u_n$. Voici une fonction Python utilisant cette suite.

**Fonction rang**
- Niveau 0 : **def** rang(M) :
- Niveau 1 : **u = 10**
- Niveau 1 : **n = 0**
- Niveau 1 : **while** u > M :
- Niveau 2 : **u = u / 2**
- Niveau 2 : **n = n + 1**
- Niveau 1 : **return** n

La variable $M$ est un réel strictement positif.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la valeur renvoyée par rang(0.1).`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.75,
          solution: r`Déroulons la boucle while pour $M = 0{,}1$. On reste dans la boucle tant que $u > 0{,}1$.

| tour | u avant | u après division par 2 | n |
|---|---|---|---|
| 1 | 10 | 5 | 1 |
| 2 | 5 | 2,5 | 2 |
| 3 | 2,5 | 1,25 | 3 |
| 4 | 1,25 | 0,625 | 4 |
| 5 | 0,625 | 0,3125 | 5 |
| 6 | 0,3125 | 0,15625 | 6 |
| 7 | 0,15625 | 0,078125 | 7 |

Après le septième tour, $u = 0{,}078125 \leqslant 0{,}1$ : la condition $u > 0{,}1$ est fausse et la boucle s'arrête. La fonction renvoie $n = 7$.
On peut le vérifier par le calcul : $u_n = 10 / 2^n$, et $u_6 = 10/64 = 0{,}15625 > 0{,}1$ tandis que $u_7 = 10/128 = 0{,}078125 \leqslant 0{,}1$.
La valeur renvoyée par rang(0.1) est donc $7$.`,
          skills: ["Boucle while", "Suite géométrique", "Trace d'exécution"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Pour tout entier naturel $n$, exprimer $u_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "10/2^n", variable: "n" },
          points: 1.5,
          solution: r`La suite $(u_n)$ est définie par $u_0 = 10$ et $u_{n+1} = \dfrac{1}{2}u_n$ : elle est donc géométrique de raison $q = \dfrac{1}{2}$. Pour tout entier naturel $n$,
$$u_n = u_0 \times q^n = 10 \times \left(\frac{1}{2}\right)^n.$$
Comme $\left(\dfrac{1}{2}\right)^n = \dfrac{1}{2^n}$, on peut écrire plus simplement
$$u_n = \frac{10}{2^n}.$$
Contrôle : $u_0 = 10/1 = 10$, $u_1 = 10/2 = 5$, $u_3 = 10/8 = 1{,}25$ et $u_7 = 10/128 = 0{,}078125$ : ces valeurs correspondent bien au tableau de la question 1.
L'expression demandée est donc $u_n = \dfrac{10}{2^n}$.`,
          skills: ["Suite géométrique", "Terme général", "Puissances"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Cocher toutes les propositions vraies concernant la suite $(u_n)$ et la fonction rang.`,
          options: [
            r`Pour tout entier naturel $n$, $u_n = \dfrac{10}{2^n}$.`,
            r`La suite $(u_n)$ est strictement décroissante.`,
            r`La fonction rang(0.1) renvoie $7$.`,
            r`Pour $M = 10$, la boucle ne s'exécute pas et la fonction renvoie $0$.`,
            r`Pour $M = 0$, la boucle s'arrête au bout de $100$ tours.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.75,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : c'est le résultat de la question 2, $u_n = \dfrac{10}{2^n}$.
- Proposition 2 (vraie) : pour tout entier naturel $n$,
$$u_{n+1} - u_n = \frac{10}{2^{n+1}} - \frac{10}{2^n} = \frac{10 - 20}{2^{n+1}} = -\frac{10}{2^{n+1}} < 0.$$
La suite est donc strictement décroissante (géométrique de raison $0 < \frac{1}{2} < 1$ et de premier terme positif).
- Proposition 3 (vraie) : c'est le résultat de la question 1.
- Proposition 4 (vraie) : pour $M = 10$, la condition initiale $u > M$ s'écrit $10 > 10$, qui est fausse. La boucle n'est pas exécutée et la fonction renvoie $n = 0$.
- Proposition 5 (fausse) : pour tout entier naturel $n$, $u_n = \dfrac{10}{2^n} > 0$. Donc la condition $u > 0$ reste toujours vraie et la boucle ne s'arrête jamais : elle ne renvoie aucune valeur. C'est pourquoi il faut s'assurer que le seuil $M$ est strictement positif pour que l'algorithme termine.

Les propositions vraies sont donc les propositions 1, 2, 3 et 4.`,
          skills: ["Suite géométrique", "Monotonie", "Terminaison d'une boucle while"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Rotation d'une liste
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Rotation d'une liste",
      statement: r`Pour toute liste non vide L, on considère la fonction Python suivante.

**Fonction decale**
- Niveau 0 : **def** decale(L) :
- Niveau 1 : **n = len(L)**
- Niveau 1 : **D = [0] * n**
- Niveau 1 : **for** i in range(n) :
- Niveau 2 : **D[(i + 1) % n] = L[i]**
- Niveau 1 : **return** D

On rappelle que $a \% n$ désigne le reste de la division euclidienne de $a$ par $n$.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Que renvoie l'appel decale([2, 5, 1, 8]) ?`,
          options: [
            r`$[8, 2, 5, 1]$`,
            r`$[2, 5, 1, 8]$`,
            r`$[5, 1, 8, 2]$`,
            r`$[8, 1, 5, 2]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Ici $L = [2, 5, 1, 8]$, donc $n = 4$ et $D$ est initialement la liste $[0, 0, 0, 0]$. Déroulons la boucle for pour $i = 0, 1, 2, 3$ :

- $i = 0$ : $(0 + 1) \% 4 = 1$, donc $D[1] = L[0] = 2$ ;
- $i = 1$ : $(1 + 1) \% 4 = 2$, donc $D[2] = L[1] = 5$ ;
- $i = 2$ : $(2 + 1) \% 4 = 3$, donc $D[3] = L[2] = 1$ ;
- $i = 3$ : $(3 + 1) \% 4 = 0$, donc $D[0] = L[3] = 8$.

La liste finale est donc $D = [8, 2, 5, 1]$. Chaque élément de $L$ a été décalé d'une position vers la droite, le dernier revenant en tête par l'effet du reste modulo $4$.
La bonne réponse est la première proposition : $[8, 2, 5, 1]$.`,
          skills: ["Listes", "Boucle for", "Modulo"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`On part de la liste $L = [1, 2, 3, 4, 5, 6, 7]$ et on lui applique successivement la fonction decale. Combien de fois faut-il appliquer decale pour retrouver la liste de départ pour la première fois ?`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.5,
          solution: r`À chaque application de decale, le dernier élément passe en première position et tous les autres avancent d'un indice : la liste effectue une rotation d'un cran vers la droite.
- Après $1$ application : $[7, 1, 2, 3, 4, 5, 6]$.
- Après $2$ applications : $[6, 7, 1, 2, 3, 4, 5]$.
- Plus généralement, après $k$ applications, l'élément initialement à l'indice $j$ se retrouve à l'indice $(j + k) \% 7$.

La liste initiale est retrouvée lorsque chaque élément revient à sa place, c'est-à-dire lorsque $k$ est un multiple de $7$. La plus petite valeur strictement positive est donc $k = 7$.
Vérifions : après $7$ applications, l'élément $1$ revient en tête et la liste est bien $[1, 2, 3, 4, 5, 6, 7]$. Le nombre d'applications nécessaires est donc $7$.`,
          skills: ["Listes", "Modulo", "Rotation", "Cycle"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`On souhaite remplacer l'instruction D[(i + 1) % n] = L[i] par D[i + 1] = L[i]. Cocher toutes les propositions vraies.`,
          options: [
            r`Avec cette modification, l'instruction D[i + 1] = L[i] provoque une erreur d'indice lorsque $i = n - 1$.`,
            r`Avec cette modification, les éléments $L[0], L[1], \ldots, L[n-2]$ sont bien placés dans $D[1], D[2], \ldots, D[n-1]$ avant l'erreur éventuelle.`,
            r`Avec cette modification, l'élément $D[0]$ n'est jamais modifié.`,
            r`La modification fonctionne encore pour $n = 1$.`,
            r`La fonction d'origine decale renvoie toujours une liste de même longueur que L.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2,
          solution: r`Étudions la version modifiée, où l'on affecte $D[i + 1] = L[i]$ sans utiliser le reste modulo $n$.

- Proposition 1 (vraie) : les indices valides de $D$ sont $0, 1, \ldots, n - 1$. Lorsque $i = n - 1$, l'indice $i + 1 = n$ est hors limites : Python lève une erreur IndexError au dernier tour de la boucle.
- Proposition 2 (vraie) : pour $0 \leqslant i \leqslant n - 2$, l'indice $i + 1$ est compris entre $1$ et $n - 1$, donc valide. Les éléments $L[0]$ à $L[n-2]$ sont affectés respectivement à $D[1]$ à $D[n-1]$ sans erreur ; seule la dernière affectation, celle de $L[n-1]$ dans $D[n]$, échoue.
- Proposition 3 (vraie) : les affectations réalisées visent les indices $i + 1$ avec $i \geqslant 0$, donc des indices au moins égaux à $1$. L'élément $D[0]$ n'est jamais affecté et conserve sa valeur initiale $0$ (dans la version modifiée, la fonction s'interrompt de toute façon par une erreur avant de renvoyer $D$).
- Proposition 4 (fausse) : pour $n = 1$, la boucle s'exécute pour $i = 0$ et l'instruction D[1] = L[0] tente d'accéder à l'indice $1$ d'une liste de longueur $1$ : elle provoque une IndexError. La version d'origine, avec $(0 + 1) \% 1 = 0$, affectait correctement $D[0] = L[0]$ et fonctionnait.
- Proposition 5 (vraie) : dans la fonction d'origine, la liste $D$ est créée par $D = [0] * n$, de longueur $n = \mathrm{len}(L)$, et chaque affectation $D[(i + 1) \% n] = L[i]$ vise un indice compris entre $0$ et $n - 1$. La longueur de $D$ ne change jamais et la fonction renvoie une liste de même longueur que $L$.

Les propositions vraies sont donc les propositions 1, 2, 3 et 5.`,
          skills: ["Listes", "Indices hors limites", "Modulo", "Lecture de code"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 4 — Simulation du lancer de deux dés
    // -----------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Simulation du lancer de deux dés",
      statement: r`On considère le programme Python suivant, qui simule le lancer de deux dés équilibrés à six faces et estime la fréquence d'obtention d'une somme égale à $7$.

**Programme de simulation**
- Niveau 0 : **from random import randint**
- Niveau 0 : **def** somme_deux_des() :
- Niveau 1 : **return** randint(1, 6) + randint(1, 6)
- Niveau 0 : **def** frequence(n) :
- Niveau 1 : **c = 0**
- Niveau 1 : **for** k in range(n) :
- Niveau 2 : **if** somme_deux_des() == 7 :
- Niveau 3 : **c = c + 1**
- Niveau 1 : **return** c / n

On rappelle que randint(1, 6) renvoie un entier choisi uniformément parmi $1, 2, 3, 4, 5, 6$, de façon indépendante à chaque appel.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Quelle est la probabilité théorique d'obtenir une somme égale à $7$ en lançant deux dés équilibrés à six faces ?`,
          options: [
            r`$\dfrac{1}{6}$`,
            r`$\dfrac{1}{12}$`,
            r`$\dfrac{5}{36}$`,
            r`$\dfrac{7}{36}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Notons $D_1$ et $D_2$ les résultats des deux dés. Les issues $(D_1, D_2)$ sont au nombre de $6 \times 6 = 36$, et elles sont équiprobables puisque chaque dé est équilibré et que les lancers sont indépendants.
Comptons les issues favorables, c'est-à-dire les couples $(a, b) \in \{1, \ldots, 6\}^2$ tels que $a + b = 7$ :
$$(1, 6),\; (2, 5),\; (3, 4),\; (4, 3),\; (5, 2),\; (6, 1).$$
Il y en a exactement $6$. La probabilité cherchée vaut donc
$$P(D_1 + D_2 = 7) = \frac{6}{36} = \frac{1}{6}.$$
Les autres valeurs $\frac{5}{36}$ et $\frac{7}{36}$ ne correspondent à aucune somme de deux dés, et $\frac{1}{12}$ serait la probabilité d'une issue unique.
La bonne réponse est la première proposition : $\dfrac{1}{6}$.`,
          skills: ["Probabilités", "Dénombrement", "Deux dés"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Sur un échantillon de $1200$ lancers simulés, on a obtenu $205$ sommes égales à $7$. Calculer la fréquence observée, arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 0.171, tolerance: 0.0005 },
          points: 1.5,
          solution: r`La fréquence observée est le quotient du nombre de succès par la taille de l'échantillon :
$$f = \frac{205}{1200}.$$
Simplifions puis calculons :
$$f = \frac{205}{1200} = \frac{41}{240} \approx 0{,}170\,833\ldots$$
Arrondie à $10^{-3}$ près, c'est-à-dire à trois chiffres après la virgule, la fréquence vaut $0{,}171$ (le quatrième chiffre décimal étant $8$, on arrondit $0{,}170$ par excès à $0{,}171$).
On observe que $0{,}171$ est proche de la probabilité théorique $\frac{1}{6} \approx 0{,}1667$, l'écart étant de l'ordre de $0{,}004$, ce qui est raisonnable pour un échantillon de $1200$ lancers.
La fréquence observée arrondie à $10^{-3}$ près est donc $0{,}171$.`,
          skills: ["Fréquence", "Arrondi", "Simulation"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Cocher toutes les propositions vraies concernant ce programme de simulation.`,
          options: [
            r`Chaque appel à randint(1, 6) simule un dé équilibré à six faces.`,
            r`Les deux appels à randint(1, 6) sont indépendants.`,
            r`Pour tout entier $n \geqslant 1$, frequence(n) est exactement égale à $\dfrac{1}{6}$.`,
            r`D'après la loi des grands nombres, frequence(n) tend à se rapprocher de $\dfrac{1}{6}$ quand $n$ augmente.`,
            r`Parmi les $36$ issues équiprobables du couple de dés, $6$ donnent une somme égale à $7$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 2,
          solution: r`Examinons chaque proposition.

- Proposition 1 (vraie) : randint(1, 6) renvoie chacun des entiers $1, 2, 3, 4, 5, 6$ avec la même probabilité $\frac{1}{6}$ ; c'est exactement le modèle d'un dé équilibré à six faces.
- Proposition 2 (vraie) : les deux appels successifs à randint(1, 6) sont indépendants, ce qui modélise deux lancers indépendants.
- Proposition 3 (fausse) : frequence(n) est une fréquence observée sur $n$ lancers simulés. Elle est aléatoire et prend en général des valeurs différentes de $\frac{1}{6}$ (par exemple $205/1200 \approx 0{,}171$ à la question 2). Elle peut même valoir $0$ pour $n = 1$.
- Proposition 4 (vraie) : les $n$ expériences sont indépendantes et répètent la même épreuve de probabilité de succès $p = \frac{1}{6}$. La loi des grands nombres assure que la fréquence observée se rapproche de $p$ lorsque $n$ devient grand.
- Proposition 5 (vraie) : c'est le dénombrement de la question 1 : les six couples $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$ et $(6, 1)$ donnent une somme égale à $7$.

Les propositions vraies sont donc les propositions 1, 2, 4 et 5.`,
          skills: ["Simulation", "Loi des grands nombres", "Probabilités"],
        },
      ],
    },
  ],
};

export default exam;
