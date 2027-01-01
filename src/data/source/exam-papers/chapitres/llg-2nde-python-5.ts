import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Algorithmique et Python (2de) n°5.
 * Nombres parfaits et optimisation d'une boucle, suite de Fibonacci et chiffre
 * des unités, recherche dichotomique dans une liste triée, méthode de Monte-Carlo.
 */
const exam: Exam = {
  id: "llg-2nde-python-5",
  levelId: "seconde",
  chapterId: "2nde-python",
  title: "Devoir type LLG / Henry-IV — Algorithmique et Python (2de) n°5",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : nombres parfaits et optimisation, suite de Fibonacci, recherche dichotomique, estimation de pi par méthode de Monte-Carlo. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Arithmétique",
    "Suite de Fibonacci",
    "Recherche dichotomique",
    "Monte-Carlo",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Nombres parfaits et optimisation d'une boucle
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Nombres parfaits et optimisation d'une boucle",
      statement: r`Un entier naturel $n \geqslant 2$ est dit **parfait** s'il est égal à la somme de ses diviseurs propres, c'est-à-dire de ses diviseurs strictement inférieurs à $n$. Par exemple, $6 = 1 + 2 + 3$ est parfait. On considère la fonction Python suivante.

**Fonction somme_diviseurs**
- Niveau 0 : **def** somme_diviseurs(n) :
- Niveau 1 : **s = 0**
- Niveau 1 : **for** d in range(1, n) :
- Niveau 2 : **if** n % d == 0 :
- Niveau 3 : **s = s + d**
- Niveau 1 : **return** s`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur renvoyée par somme_diviseurs(28). Que peut-on en déduire pour l'entier $28$ ?`,
          answer: { type: "numeric", value: 28, tolerance: 0 },
          points: 1.5,
          solution: r`Cherchons les diviseurs de $28$ strictement inférieurs à $28$. On peut les obtenir en testant les entiers $d$ de $1$ à $27$ ; seuls ceux qui divisent $28$ sont ajoutés à $s$.
- $28 = 1 \times 28$, donc $1$ divise $28$ : $s = 1$.
- $2$ divise $28$ ($28 = 2 \times 14$) : $s = 1 + 2 = 3$.
- $3$ ne divise pas $28$ ; $4$ divise $28$ ($28 = 4 \times 7$) : $s = 3 + 4 = 7$.
- $5$ et $6$ ne divisent pas $28$.
- $7$ divise $28$ ($28 = 7 \times 4$) : $s = 7 + 7 = 14$.
- $8, 9, 10, 11, 12, 13$ ne divisent pas $28$ ; $14$ divise $28$ ($28 = 14 \times 2$) : $s = 14 + 14 = 28$.
- Aucun entier entre $15$ et $27$ ne divise $28$ (le quotient de $28$ par un tel entier serait compris strictement entre $1$ et $2$).

La fonction renvoie donc $s = 1 + 2 + 4 + 7 + 14 = 28$, égal à $n$. L'entier $28$ est donc un nombre parfait.`,
          skills: ["Boucle for", "Divisibilité", "Diviseurs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien existe-t-il de nombres parfaits inférieurs ou égaux à $100$ ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`Procédons par élimination en utilisant la fonction somme_diviseurs.
- $6$ : ses diviseurs propres sont $1, 2, 3$ et $1 + 2 + 3 = 6$ : $6$ est parfait.
- $28$ : d'après la question 1, $1 + 2 + 4 + 7 + 14 = 28$ : $28$ est parfait.

Montrons qu'aucun autre entier de $2$ à $100$ n'est parfait. Si $n$ est pair et $n \neq 2$, ses diviseurs propres incluent au moins $1$, $2$ et $n/2$, dont la somme vaut $3 + n/2$. Pour que $n$ soit parfait, il faudrait que $n \geqslant 3 + n/2$, soit $n \geqslant 6$. On vérifie alors les entiers pairs suivants :
- $8$ : $1 + 2 + 4 = 7 \neq 8$ ;
- $10$ : $1 + 2 + 5 = 8 \neq 10$ ;
- $12$ : $1 + 2 + 3 + 4 + 6 = 16 \neq 12$ ;
- pour $n$ pair entre $14$ et $26$, la somme $1 + 2 + n/2$ est strictement inférieure à $n$ et les autres diviseurs éventuels ne suffisent pas à combler l'écart (par exemple $16$ : $1 + 2 + 4 + 8 = 15$ ; $18$ : $1 + 2 + 3 + 6 + 9 = 21$ ; $20$ : $1 + 2 + 4 + 5 + 10 = 22$ ; $22$ : $1 + 2 + 11 = 14$ ; $24$ : $1 + 2 + 3 + 4 + 6 + 8 + 12 = 36$ ; $26$ : $1 + 2 + 13 = 16$).
- Au-delà de $28$, on peut vérifier de même que les candidats pairs $30, 32, \ldots, 100$ ne sont pas parfaits (par exemple la somme des diviseurs propres de $30$ vaut $42$, celle de $36$ vaut $55$, celle de $48$ vaut $76$, celle de $60$ vaut $108$, celle de $96$ vaut $156$).
- Un nombre impair $n$ ne peut pas être parfait : en effet, $n$ est alors un carré ou admet un nombre pair de diviseurs, et la somme de ses diviseurs propres est strictement inférieure à $n$ (admis ici ; on peut le vérifier pour tous les impairs jusqu'à $100$).

Les seuls nombres parfaits inférieurs ou égaux à $100$ sont donc $6$ et $28$. Il y en a $2$.`,
          skills: ["Diviseurs", "Nombres parfaits", "Disjonction de cas"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On modifie la fonction en remplaçant la boucle par for d in range(1, n // 2 + 1). Cocher toutes les propositions vraies.`,
          options: [
            r`Pour $n \geqslant 2$, tout diviseur propre $d$ de $n$ vérifie $d \leqslant n/2$.`,
            r`Pour tout $n \geqslant 2$, la version modifiée renvoie le même résultat que la version initiale.`,
            r`Pour $n = 1$, la version initiale renvoie $0$.`,
            r`La version modifiée a une complexité de l'ordre de $\sqrt{n}$ opérations.`,
            r`La version initiale renvoie $1$ lorsque $n$ est un nombre premier.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.75,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : si $d$ est un diviseur propre de $n$, il s'écrit $n = d \times k$ avec $k \geqslant 2$ (car $d < n$). Alors $d = n/k \leqslant n/2$.
- Proposition 2 (vraie) : d'après la proposition 1, tous les diviseurs propres de $n$ sont dans l'intervalle $[1\,;\,n/2]$. La version modifiée parcourt donc exactement les mêmes diviseurs que la version initiale (qui parcourt $[1\,;\,n-1]$) et calcule la même somme. Pour $n = 2$, $n // 2 + 1 = 2$ et range(1, 2) contient bien $1$.
- Proposition 3 (vraie) : pour $n = 1$, range(1, 1) est vide ; la boucle ne s'exécute pas et la fonction renvoie $s = 0$.
- Proposition 4 (fausse) : la version modifiée effectue $n // 2$ tours de boucle (un pour chaque entier $d$ de $1$ à $n/2$), soit un coût de l'ordre de $n$, et non de $\sqrt{n}$. La division $n // 2$ ne divise le nombre de tours que par $2$ ; cette optimisation reste utile (elle divise le temps par deux) mais ne change pas l'ordre de grandeur.
- Proposition 5 (vraie) : si $n$ est premier, ses seuls diviseurs positifs sont $1$ et $n$. Le seul diviseur strictement inférieur à $n$ est donc $1$, et la fonction renvoie $s = 1$.

Les propositions vraies sont donc les propositions 1, 2, 3 et 5.`,
          skills: ["Diviseurs", "Complexité", "Optimisation", "Nombres premiers"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Suite de Fibonacci
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Suite de Fibonacci",
      statement: r`La suite de Fibonacci est définie par $F_0 = 0$, $F_1 = 1$ et, pour tout entier naturel $n$,
$$F_{n+2} = F_{n+1} + F_n.$$
On considère la fonction Python suivante, qui calcule $F_n$ de façon itérative.

**Fonction fib**
- Niveau 0 : **def** fib(n) :
- Niveau 1 : **a = 0**
- Niveau 1 : **b = 1**
- Niveau 1 : **for** k in range(n) :
- Niveau 2 : **c = a + b**
- Niveau 2 : **a = b**
- Niveau 2 : **b = c**
- Niveau 1 : **return** a`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la valeur renvoyée par fib(10), c'est-à-dire $F_{10}$.`,
          answer: { type: "numeric", value: 55, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les premiers termes de la suite de Fibonacci à l'aide de la relation $F_{n+2} = F_{n+1} + F_n$ :
$$F_0 = 0,\quad F_1 = 1,\quad F_2 = 1,\quad F_3 = 2,\quad F_4 = 3,$$
$$F_5 = 5,\quad F_6 = 8,\quad F_7 = 13,\quad F_8 = 21,\quad F_9 = 34,\quad F_{10} = 55.$$
Vérifions le fonctionnement de la fonction : à chaque tour, $c$ reçoit $a + b$, puis $a$ reçoit l'ancienne valeur de $b$ et $b$ reçoit $c$. Après $k$ tours, $a = F_k$ et $b = F_{k+1}$. La boucle range(n) effectue $n$ tours, donc après $10$ tours, $a = F_{10}$.
La fonction fib(10) renvoie donc $55$.`,
          skills: ["Suite de Fibonacci", "Boucle for", "Trace d'exécution"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Cocher toutes les propositions vraies concernant la fonction fib.`,
          options: [
            r`Après $k$ tours de boucle ($0 \leqslant k \leqslant n$), on a $a = F_k$ et $b = F_{k+1}$.`,
            r`À la sortie de la boucle, la fonction renvoie $F_n$.`,
            r`Pour $n = 10$, la boucle effectue $11$ additions.`,
            r`Pour $n = 0$, la boucle ne s'exécute pas et la fonction renvoie $0$.`,
            r`La fonction calcule $F_n$ de façon récursive, en appelant deux fois fib(n - 1).`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`Étudions la fonction pas à pas.

- Proposition 1 (vraie) : démontrons-le par récurrence sur $k$. Avant la boucle ($k = 0$), $a = 0 = F_0$ et $b = 1 = F_1$. Si après $k$ tours on a $a = F_k$ et $b = F_{k+1}$, alors le tour suivant calcule $c = a + b = F_k + F_{k+1} = F_{k+2}$, puis affecte $a$ à l'ancienne valeur de $b$, soit $F_{k+1}$, et $b$ à $c = F_{k+2}$. L'invariant est donc conservé.
- Proposition 2 (vraie) : après les $n$ tours de range(n), l'invariant donne $a = F_n$ et $b = F_{n+1}$ ; la fonction renvoie $a = F_n$.
- Proposition 3 (fausse) : la boucle for k in range(n) effectue exactement $n$ tours, soit $10$ tours pour $n = 10$, et non $11$. Chaque tour contient une seule addition, donc $10$ additions.
- Proposition 4 (vraie) : pour $n = 0$, range(0) est vide ; la boucle ne s'exécute pas et la fonction renvoie $a = 0 = F_0$, ce qui est cohérent.
- Proposition 5 (fausse) : la fonction est itérative : elle utilise une boucle for et les variables a, b, c, sans aucun appel à fib elle-même. Une version récursive aurait un coût exponentiel, alors que cette version effectue seulement $n$ tours.

Les propositions vraies sont donc les propositions 1, 2 et 4.`,
          skills: ["Invariant de boucle", "Suite de Fibonacci", "Récurrence"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Quel est le chiffre des unités de $F_{100}$ ?`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.75,
          solution: r`Le chiffre des unités de $F_n$ est le reste de $F_n$ dans la division euclidienne par $10$. Calculons les restes modulo $10$ des premiers termes de la suite :
$$0, 1, 1, 2, 3, 5, 8, 3, 1, 4, 5, 9, 4, 3, 7, 0, 7, 7, 4, 1,$$
$$5, 6, 1, 7, 8, 5, 3, 8, 1, 9, 0, 9, 9, 8, 7, 5, 2, 7, 9, 6, 5, \ldots$$
Comme chaque terme ne dépend que des deux précédents modulo $10$, le couple $(F_n \bmod 10,\; F_{n+1} \bmod 10)$ détermine toute la suite. En poursuivant le calcul, on constate qu'au rang $60$ on retrouve le couple initial $(0, 1)$ : la période est $60$ (on l'admet, ou on le vérifie en comptant $60$ termes). Ainsi
$$F_{n+60} \equiv F_n \pmod{10} \qquad \text{pour tout } n \geqslant 0.$$
Or $100 = 60 + 40$, donc $F_{100}$ a le même chiffre des unités que $F_{40}$. Or $F_{40} = 102\,334\,155$ se termine par $5$. (On peut aussi le lire dans la liste des restes modulo $10$ ci-dessus : le reste de $F_{40}$ est $5$.)
Le chiffre des unités de $F_{100}$ est donc $5$.`,
          skills: ["Suite de Fibonacci", "Modulo", "Périodicité"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Recherche dichotomique dans une liste triée
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Recherche dichotomique dans une liste triée",
      statement: r`On considère la fonction Python suivante, qui cherche une valeur $x$ dans une liste triée par ordre croissant L.

**Fonction recherche_dicho**
- Niveau 0 : **def** recherche_dicho(L, x) :
- Niveau 1 : **debut = 0**
- Niveau 1 : **fin = len(L) - 1**
- Niveau 1 : **while** debut <= fin :
- Niveau 2 : **milieu = (debut + fin) // 2**
- Niveau 2 : **if** L[milieu] == x :
- Niveau 3 : **return** milieu
- Niveau 2 : **elif** L[milieu] < x :
- Niveau 3 : **debut = milieu + 1**
- Niveau 2 : **else** :
- Niveau 3 : **fin = milieu - 1**
- Niveau 1 : **return** -1

Dans les questions 1 et 2, on utilise la liste
$$L = [2,\; 5,\; 8,\; 12,\; 16,\; 23,\; 38,\; 56,\; 72,\; 91].$$`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Combien de comparaisons L[milieu] == x sont effectuées lors de l'appel recherche_dicho(L, 23) ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`La liste $L$ contient $10$ éléments, donc initialement debut = 0 et fin = 9. Déroulons la boucle while.

- **Tour 1** : milieu = (0 + 9) // 2 = 4. On compare $L[4] = 16$ à $23$ : il y a une première comparaison. Comme $16 < 23$, on cherche à droite et debut devient $4 + 1 = 5$ (fin reste $9$).
- **Tour 2** : milieu = (5 + 9) // 2 = 7. On compare $L[7] = 56$ à $23$ : deuxième comparaison. Comme $56 > 23$, on cherche à gauche et fin devient $7 - 1 = 6$ (debut reste $5$).
- **Tour 3** : milieu = (5 + 6) // 2 = 5. On compare $L[5] = 23$ à $23$ : troisième comparaison. L'égalité est vérifiée et la fonction renvoie l'indice $5$.

La fonction renvoie bien $5$, et elle a effectué $3$ comparaisons L[milieu] == x.`,
          skills: ["Recherche dichotomique", "Boucle while", "Trace d'exécution"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Que renvoie l'appel recherche_dicho(L, 40) ?`,
          options: [r`$-1$`, r`$5$`, r`$6$`, r`None`],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`L'entier $40$ ne figure pas dans la liste $L$ (il est compris entre $L[6] = 38$ et $L[7] = 56$). Déroulons l'algorithme pour vérifier qu'il renvoie bien la valeur d'échec $-1$.

- Tour 1 : debut = 0, fin = 9, milieu = 4, $L[4] = 16 < 40$, donc debut = 5.
- Tour 2 : debut = 5, fin = 9, milieu = 7, $L[7] = 56 > 40$, donc fin = 6.
- Tour 3 : debut = 5, fin = 6, milieu = 5, $L[5] = 23 < 40$, donc debut = 6.
- Tour 4 : debut = 6, fin = 6, milieu = 6, $L[6] = 38 < 40$, donc debut = 7.
- Tour 5 : debut = 7, fin = 6 : la condition debut <= fin est fausse, la boucle s'arrête et la fonction renvoie $-1$.

L'algorithme n'a jamais trouvé $40$ et signale son absence par $-1$. La bonne réponse est la première proposition : $-1$.`,
          skills: ["Recherche dichotomique", "Trace d'exécution", "Liste triée"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour une liste triée de longueur $1000$, quel est le nombre maximal de comparaisons L[milieu] == x effectuées par la fonction recherche_dicho ?`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 2,
          solution: r`Notons $N$ la taille de l'intervalle de recherche au début d'un tour. Après avoir calculé le milieu et comparé $L[\text{milieu}]$ à $x$, la recherche se poursuit dans l'une des deux moitiés de la liste, de taille au plus $\lfloor N/2 \rfloor$ (la partie strictement à gauche ou strictement à droite du milieu). La taille de l'intervalle est donc au moins divisée par $2$ à chaque tour.

Partons de $1000$ éléments. Dans le pire des cas (valeur absente ou située tout au bout), les tailles maximales successives de l'intervalle sont :
$$1000 \to 500 \to 250 \to 125 \to 62 \to 31 \to 15 \to 7 \to 3 \to 1 \to 0.$$
Il y a $10$ tours avant d'aboutir à un intervalle vide, donc au plus $10$ comparaisons.
On peut aussi encadrer par les puissances de $2$ : $2^9 = 512 < 1001 \leqslant 1024 = 2^{10}$. Comme $1000 / 2^9 < 2$ et $1000 / 2^{10} < 1$, il faut au plus $\lceil \log_2(1001) \rceil = 10$ divisions par $2$ pour réduire l'intervalle à moins d'un élément. Le nombre maximal de comparaisons est donc $10$.`,
          skills: ["Recherche dichotomique", "Complexité logarithmique", "Puissances de 2"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 4 — Méthode de Monte-Carlo pour estimer pi
    // -----------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Méthode de Monte-Carlo pour estimer pi",
      statement: r`On tire $n$ points $(x_k, y_k)$ indépendants et uniformes dans le carré $[0\,;\,1[^2$, et on compte ceux qui tombent dans le quart de disque $\mathcal{Q}$ d'équation $x^2 + y^2 \leqslant 1$ avec $x \geqslant 0$ et $y \geqslant 0$. On considère le programme Python suivant.

**Fonction estimation_pi**
- Niveau 0 : **def** estimation_pi(n) :
- Niveau 1 : **c = 0**
- Niveau 1 : **for** k in range(n) :
- Niveau 2 : **x = random()**
- Niveau 2 : **y = random()**
- Niveau 2 : **if** x * x + y * y <= 1 :
- Niveau 3 : **c = c + 1**
- Niveau 1 : **return** 4 * c / n

On rappelle que random() renvoie un réel uniformément distribué dans $[0\,;\,1[$, de façon indépendante à chaque appel.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Quelle est la probabilité qu'un point tiré uniformément dans $[0\,;\,1[^2$ tombe dans le quart de disque $\mathcal{Q}$ ? Donner la valeur exacte.`,
          answer: { type: "numeric", value: Math.PI / 4 },
          points: 1.25,
          solution: r`Le carré $[0\,;\,1[^2$ a pour aire $1 \times 1 = 1$. Le quart de disque $\mathcal{Q}$ est limité par les axes et le quart de cercle de rayon $1$ ; son aire vaut le quart de l'aire du disque de rayon $1$, soit
$$\mathcal{A}(\mathcal{Q}) = \frac{1}{4} \times \pi \times 1^2 = \frac{\pi}{4}.$$
Pour un tirage uniforme dans le carré, la probabilité de tomber dans une région est le rapport de l'aire de cette région sur l'aire totale du carré :
$$P((x, y) \in \mathcal{Q}) = \frac{\mathcal{A}(\mathcal{Q})}{\mathcal{A}(\text{carré})} = \frac{\pi/4}{1} = \frac{\pi}{4}.$$
La probabilité demandée est donc $\dfrac{\pi}{4}$, soit environ $0{,}7854$.`,
          skills: ["Probabilités géométriques", "Aire du disque", "Monte-Carlo"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`On généralise le programme : pour un réel $r \in ]0\,;\,1]$, on tire le point $(x, y)$ uniformément dans $[0\,;\,1[^2$ et l'on teste $x^2 + y^2 \leqslant r^2$. Exprimer en fonction de $r$ la probabilité $p(r)$ qu'un point tombe dans le quart de disque de rayon $r$.`,
          answer: { type: "expression", expected: "pi*r^2/4", variable: "r" },
          points: 1,
          solution: r`Le quart de disque de rayon $r$ a pour aire
$$\frac{1}{4} \times \pi r^2 = \frac{\pi r^2}{4}.$$
Le carré de tirage reste $[0\,;\,1[^2$, d'aire $1$. La probabilité cherchée est le rapport des aires :
$$p(r) = \frac{\pi r^2 / 4}{1} = \frac{\pi r^2}{4}.$$
On vérifie que pour $r = 1$, on retrouve $p(1) = \frac{\pi}{4}$, résultat de la question 1. Pour $r = \frac{1}{2}$, on obtient $p\left(\frac{1}{2}\right) = \frac{\pi}{16}$.
L'expression demandée est donc $\dfrac{\pi r^2}{4}$.`,
          skills: ["Probabilités géométriques", "Expression littérale", "Aire du disque"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Cocher toutes les propositions vraies concernant le programme estimation_pi.`,
          options: [
            r`La valeur renvoyée par estimation_pi(n) est toujours comprise entre $0$ et $4$.`,
            r`Pour que le point $(x, y)$ soit uniforme dans le carré, $x$ et $y$ doivent être obtenus par deux appels distincts à random().`,
            r`Lorsque $n$ augmente, la valeur renvoyée par estimation_pi(n) tend à se rapprocher de $\pi$.`,
            r`estimation_pi(100) donne exactement $\pi$.`,
            r`Si l'on remplace la condition par $x + y \leqslant 1$, le programme estime $\pi/4$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : le compteur $c$ est un entier compris entre $0$ et $n$. Donc $4c/n$ est compris entre $0$ et $4n/n = 4$. La valeur renvoyée appartient toujours à l'intervalle $[0\,;\,4]$.
- Proposition 2 (vraie) : chaque appel à random() simule une variable uniforme indépendante. Pour que le couple $(x, y)$ soit uniforme dans le carré, il faut deux coordonnées indépendantes, donc deux appels distincts. Si l'on écrivait x = random() puis y = x, le point serait sur la diagonale et la probabilité de tomber dans le quart de disque serait $\frac{\sqrt{2}}{2}$, ce qui ne donnerait pas $\pi$.
- Proposition 3 (vraie) : la fréquence $c/n$ est la fréquence observée de l'événement de probabilité $p = \frac{\pi}{4}$. D'après la loi des grands nombres, elle se rapproche de $p$ quand $n$ augmente, donc $4c/n$ se rapproche de $4p = \pi$.
- Proposition 4 (fausse) : pour $n = 100$, estimation_pi(100) est une variable aléatoire prenant des valeurs du type $4c/100$ avec $c$ entier ; elle ne peut pas être exactement égale à $\pi$, qui est irrationnel. Elle en donne seulement une valeur approchée, d'autant moins précise que $n$ est petit.
- Proposition 5 (fausse) : la région $x + y \leqslant 1$ dans $[0\,;\,1[^2$ est un triangle rectangle de base $1$ et de hauteur $1$, d'aire $\frac{1}{2}$. La fréquence observée s'approche de $\frac{1}{2}$ et le programme renverrait $4 \times \frac{1}{2} = 2$, et non $\frac{\pi}{4}$ ni $\pi$.

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Monte-Carlo", "Loi des grands nombres", "Probabilités géométriques"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`On admet que la variable aléatoire $Y = 4\,\mathbf{1}_{\mathcal{Q}}(X, Z)$, où $(X, Z)$ est un point uniforme dans $[0\,;\,1[^2$, a pour écart type $\sigma = 4\sqrt{\frac{\pi}{4}\left(1 - \frac{\pi}{4}\right)}$. Pour $n = 10^6$, donner un ordre de grandeur de l'erreur typique $\frac{\sigma}{\sqrt{n}}$ de l'estimateur, arrondi à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 0.002, tolerance: 0.0005 },
          points: 1.25,
          solution: r`Calculons d'abord la variance de $Y$. On a $p = \frac{\pi}{4} \approx 0{,}785\,398$, donc $1 - p \approx 0{,}214\,602$ et
$$p(1 - p) \approx 0{,}785\,398 \times 0{,}214\,602 \approx 0{,}168\,547.$$
Ainsi,
$$\sigma = 4\sqrt{p(1 - p)} \approx 4\sqrt{0{,}168\,547} \approx 4 \times 0{,}410\,545 \approx 1{,}642\,18.$$
Pour $n = 10^6$, on a $\sqrt{n} = 1000$, donc l'erreur typique vaut
$$\frac{\sigma}{\sqrt{n}} \approx \frac{1{,}642\,18}{1000} \approx 0{,}001\,642\,18.$$
Arrondie à $10^{-3}$ près, cette valeur est $0{,}002$ (le chiffre des millièmes est $6$, on arrondit $0{,}001$ par excès).
On retiendra que l'erreur typique de la méthode de Monte-Carlo est de l'ordre de $10^{-3}$ pour un million de tirages : pour gagner un chiffre décimal de précision, il faut multiplier $n$ par $100$.`,
          skills: ["Écart type", "Monte-Carlo", "Ordre de grandeur", "Arrondi"],
        },
      ],
    },
  ],
};

export default exam;
