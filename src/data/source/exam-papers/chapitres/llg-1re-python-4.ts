import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Algorithmique et Python (1re spé) n°4.
 * Dichotomie et étude d'une fonction polynôme, suite récurrente et somme,
 * loi binomiale et simulation d'une expérience à trois épreuves.
 */
const exam: Exam = {
  id: "llg-1re-python-4",
  levelId: "premiere",
  chapterId: "1re-python",
  title: "Devoir type LLG / Henry-IV — Algorithmique et Python (1re spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : dichotomie et variations d'un polynôme, suite récurrente et somme, loi binomiale et simulation. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Dichotomie",
    "Dérivation",
    "Suites",
    "Probabilités",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Dichotomie et racine d'un polynôme
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Dichotomie et racine d'un polynôme",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x) = x^3 + x - 1,$$
et le programme Python suivant.

**Fonctions f et dicho**
- Niveau 0 : **def** f(x) :
- Niveau 1 : **return** x * x * x + x - 1
- Niveau 0 : **def** dicho(N) :
- Niveau 1 : **a = 0**
- Niveau 1 : **b = 1**
- Niveau 1 : **for** k in range(N) :
- Niveau 2 : **m = (a + b) / 2**
- Niveau 2 : **if** f(m) < 0 :
- Niveau 3 : **a = m**
- Niveau 2 : **else** :
- Niveau 3 : **b = m**
- Niveau 1 : **return** a, b

La fonction dicho renvoie le couple $(a, b)$ obtenu après $N$ itérations à partir de l'intervalle initial $[0\,;\,1]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les propositions suivantes, laquelle justifie correctement que l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans l'intervalle $]0\,;\,1[$ ?`,
          options: [
            r`$f$ est continue et strictement croissante sur $\mathbb{R}$, avec $f(0) = -1 < 0$ et $f(1) = 1 > 0$.`,
            r`$f$ est continue et strictement décroissante sur $\mathbb{R}$, avec $f(0) = -1 < 0$ et $f(1) = 1 > 0$.`,
            r`$f(0) = 1 > 0$ et $f(1) = -1 < 0$, donc le théorème des valeurs intermédiaires s'applique.`,
            r`$f$ est croissante sur $[0\,;\,1]$ mais n'est pas continue sur cet intervalle.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Étudions les variations de $f$. La fonction $f$ est une fonction polynôme, donc continue et dérivable sur $\mathbb{R}$, et
$$f'(x) = 3x^2 + 1.$$
Pour tout réel $x$, $x^2 \geqslant 0$, donc $3x^2 + 1 \geqslant 1 > 0$. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$.
Calculons les valeurs aux bornes de $[0\,;\,1]$ :
$$f(0) = 0^3 + 0 - 1 = -1 < 0, \qquad f(1) = 1^3 + 1 - 1 = 1 > 0.$$
Comme $f$ est continue et strictement croissante sur $[0\,;\,1]$ et que $0$ est compris entre $f(0)$ et $f(1)$, le théorème des valeurs intermédiaires (sous sa forme stricte) assure l'existence d'une unique solution $\alpha$ à l'équation $f(x) = 0$ dans $]0\,;\,1[$.
La deuxième proposition est fausse car $f$ est croissante et non décroissante ; la troisième inverse les signes de $f(0)$ et $f(1)$ ; la quatrième est fausse car $f$ est continue. La bonne réponse est la première proposition.`,
          skills: ["Dérivation", "Variations", "Théorème des valeurs intermédiaires"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quel est le plus petit entier $N$ tel qu'à la sortie de dicho(N), la largeur $b - a$ de l'intervalle soit inférieure ou égale à $10^{-3}$ ?`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 2,
          solution: r`Initialement, l'intervalle est $[a_0\,;\,b_0] = [0\,;\,1]$, de largeur $b_0 - a_0 = 1$.
À chaque tour, on remplace l'intervalle $[a\,;\,b]$ par l'une de ses deux moitiés $[a\,;\,m]$ ou $[m\,;\,b]$, où $m = \frac{a + b}{2}$ est le milieu. La largeur est donc divisée par $2$ à chaque tour. Après $N$ tours, la largeur vaut
$$b - a = \frac{1}{2^N}.$$
On veut $\frac{1}{2^N} \leqslant 10^{-3}$, c'est-à-dire $2^N \geqslant 1000$.
Or $2^9 = 512 < 1000$ et $2^{10} = 1024 \geqslant 1000$. Le plus petit entier $N$ convenable est donc $N = 10$.
Pour $N = 10$, la largeur vaut $\frac{1}{1024} \approx 0{,}000\,977 \leqslant 0{,}001$, tandis que pour $N = 9$ elle vaut $\frac{1}{512} \approx 0{,}001\,953 > 0{,}001$. La réponse est $N = 10$.`,
          skills: ["Dichotomie", "Puissances de 2", "Encadrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour $N = 10$, le programme renvoie un couple $(a, b)$. Donner la valeur de $\dfrac{a + b}{2}$, arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 0.682, tolerance: 0.0005 },
          points: 2,
          solution: r`Déroulons les itérations de la fonction dicho. Comme $f$ est strictement croissante et $f(\alpha) = 0$, on a $f(m) < 0$ si et seulement si $m < \alpha$ ; l'algorithme conserve donc toujours $\alpha$ dans $[a\,;\,b]$.
Les valeurs successives du milieu $m$ et le signe de $f(m)$ sont :

| tour | a | b | m | signe de f(m) |
|---|---|---|---|---|
| 1 | 0 | 1 | 0,5 | négatif |
| 2 | 0,5 | 1 | 0,75 | positif |
| 3 | 0,5 | 0,75 | 0,625 | négatif |
| 4 | 0,625 | 0,75 | 0,6875 | positif |
| 5 | 0,625 | 0,6875 | 0,65625 | négatif |
| 6 | 0,65625 | 0,6875 | 0,671875 | négatif |
| 7 | 0,671875 | 0,6875 | 0,6796875 | négatif |
| 8 | 0,6796875 | 0,6875 | 0,68359375 | positif |
| 9 | 0,6796875 | 0,68359375 | 0,681640625 | négatif |
| 10 | 0,681640625 | 0,68359375 | 0,6826171875 | positif |

À l'issue du dixième tour, on a donc $a = 0{,}681\,640\,625$ et $b = 0{,}682\,617\,187\,5$. Le milieu de cet intervalle vaut
$$\frac{a + b}{2} = 0{,}682\,128\,906\,25.$$
Arrondi à $10^{-3}$ près, on obtient $0{,}682$ (le quatrième chiffre décimal est $1$, donc on conserve $0{,}682$). On vérifie que $\alpha \in [a\,;\,b]$, ce qui encadre bien la racine. La valeur demandée est $0{,}682$.`,
          skills: ["Dichotomie", "Trace d'exécution", "Encadrement", "Arrondi"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Cocher toutes les propositions vraies concernant la fonction $f$ et le programme.`,
          options: [
            r`La fonction $f$ est strictement croissante sur $\mathbb{R}$.`,
            r`À la sortie de la boucle, pour tout entier $N \geqslant 1$, on a $f(a) \leqslant 0 \leqslant f(b)$.`,
            r`Lorsque $f(m) < 0$, le programme affecte $b = m$.`,
            r`Après $N$ tours, la largeur de l'intervalle vaut exactement $\dfrac{1}{2^N}$.`,
            r`Pour $N = 0$, la boucle ne s'exécute pas et la fonction renvoie le couple $(0, 1)$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 2.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : on a $f'(x) = 3x^2 + 1 > 0$ pour tout réel $x$, donc $f$ est strictement croissante sur $\mathbb{R}$.
- Proposition 2 (vraie) : c'est l'invariant de la dichotomie. Initialement, $a = 0$, $b = 1$, $f(0) = -1 \leqslant 0$ et $f(1) = 1 \geqslant 0$. Si $f(m) < 0$, on remplace $a$ par $m$ : on a alors $f(a) = f(m) < 0$ et $f(b) \geqslant 0$ reste vrai. Sinon, $f(m) \geqslant 0$ et l'on remplace $b$ par $m$ : on a encore $f(a) \leqslant 0 \leqslant f(b)$. L'invariant est donc conservé à chaque tour.
- Proposition 3 (fausse) : lorsque $f(m) < 0$, comme $f$ est croissante, on a $m < \alpha$ et la racine se trouve à droite de $m$. Le programme remplace donc $a$ par $m$ (borne inférieure), et non $b$.
- Proposition 4 (vraie) : la largeur initiale est $1$ et chaque tour la divise par $2$, donc après $N$ tours elle vaut $1/2^N$.
- Proposition 5 (vraie) : pour $N = 0$, range(0) est vide ; la boucle ne s'exécute pas et la fonction renvoie les valeurs initiales $(a, b) = (0, 1)$.

Les propositions vraies sont donc les propositions 1, 2, 4 et 5.`,
          skills: ["Dichotomie", "Invariant de boucle", "Dérivation"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Suite récurrente et somme
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Suite récurrente et somme",
      statement: r`On considère la suite $(u_n)$ définie par $u_0 = 1$ et, pour tout entier naturel $n$,
$$u_{n+1} = 2u_n + 3.$$
Pour tout entier naturel $N$, on note $S_N = u_0 + u_1 + \cdots + u_N$. Voici une fonction Python qui calcule $S_N$.

**Fonction somme**
- Niveau 0 : **def** somme(N) :
- Niveau 1 : **u = 1**
- Niveau 1 : **S = 0**
- Niveau 1 : **for** k in range(N + 1) :
- Niveau 2 : **S = S + u**
- Niveau 2 : **u = 2 * u + 3**
- Niveau 1 : **return** S`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer la valeur renvoyée par somme(4), c'est-à-dire $S_4$.`,
          answer: { type: "numeric", value: 109, tolerance: 0 },
          points: 1.5,
          solution: r`La boucle for parcourt les valeurs $k = 0, 1, 2, 3, 4$ : elle effectue donc $5$ tours. À chaque tour, on ajoute $u$ à $S$ puis on remplace $u$ par $2u + 3$.
Calculons les premiers termes de la suite :
$$u_0 = 1,$$
$$u_1 = 2 \times 1 + 3 = 5,$$
$$u_2 = 2 \times 5 + 3 = 13,$$
$$u_3 = 2 \times 13 + 3 = 29,$$
$$u_4 = 2 \times 29 + 3 = 61.$$
La somme des cinq premiers termes vaut donc
$$S_4 = 1 + 5 + 13 + 29 + 61 = 109.$$
Détaillons l'accumulation : $S$ vaut successivement $1$, $6$, $19$, $48$ puis $109$. La fonction somme(4) renvoie donc $109$.`,
          skills: ["Suite récurrente", "Boucle for", "Accumulateur"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Montrer que la suite $(v_n)$ définie par $v_n = u_n + 3$ est géométrique, puis exprimer $u_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "2^(n+2)-3", variable: "n" },
          points: 1.5,
          solution: r`Calculons $v_{n+1}$ en fonction de $v_n$ :
$$v_{n+1} = u_{n+1} + 3 = (2u_n + 3) + 3 = 2u_n + 6 = 2(u_n + 3) = 2v_n.$$
La suite $(v_n)$ est donc géométrique de raison $2$ et de premier terme
$$v_0 = u_0 + 3 = 1 + 3 = 4.$$
Ainsi, pour tout entier naturel $n$,
$$v_n = v_0 \times 2^n = 4 \times 2^n = 2^{n+2}.$$
Comme $u_n = v_n - 3$, on obtient
$$u_n = 2^{n+2} - 3.$$
Contrôle : $u_0 = 2^2 - 3 = 1$, $u_1 = 2^3 - 3 = 5$ et $u_4 = 2^6 - 3 = 61$, ce qui correspond aux calculs de la question 5. L'expression demandée est donc $2^{n+2} - 3$.`,
          skills: ["Suite géométrique", "Suite auxiliaire", "Terme général"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer le plus petit entier $N$ tel que $S_N > 10^9$.`,
          answer: { type: "numeric", value: 27, tolerance: 0 },
          points: 1.5,
          solution: r`Exprimons $S_N$ en fonction de $N$. D'après la question 6, $u_k = 2^{k+2} - 3$, donc
$$S_N = \sum_{k=0}^{N} (2^{k+2} - 3) = 4\sum_{k=0}^{N} 2^k - 3(N + 1).$$
Or $\sum_{k=0}^{N} 2^k = \frac{2^{N+1} - 1}{2 - 1} = 2^{N+1} - 1$. Ainsi
$$S_N = 4(2^{N+1} - 1) - 3N - 3 = 2^{N+3} - 3N - 7.$$
La suite $(S_N)$ est strictement croissante (chaque terme $u_n$ est positif). Cherchons $N$ tel que $2^{N+3} - 3N - 7 > 10^9$. Comme $2^{30} = 1\,073\,741\,824$ et $2^{29} = 536\,870\,912$, le seuil est franchi autour de $N + 3 = 30$, soit $N = 27$.
Calculons précisément :
$$S_{26} = 2^{29} - 3 \times 26 - 7 = 536\,870\,912 - 78 - 7 = 536\,870\,827 < 10^9,$$
$$S_{27} = 2^{30} - 3 \times 27 - 7 = 1\,073\,741\,824 - 81 - 7 = 1\,073\,741\,736 > 10^9.$$
Le plus petit entier $N$ tel que $S_N > 10^9$ est donc $N = 27$.`,
          skills: ["Somme de termes", "Suite géométrique", "Comparaison", "Puissances de 2"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Cocher toutes les propositions vraies concernant la suite $(u_n)$, la suite $(S_N)$ et la fonction somme.`,
          options: [
            r`La suite $(u_n + 3)$ est géométrique de raison $2$.`,
            r`Pour tout entier naturel $n$, $u_n = 2^{n+2} - 3$.`,
            r`Pour tout entier naturel $N$, $S_N = 2^{N+3} - 3N - 7$.`,
            r`À la sortie de la boucle de somme(N), la variable u contient la valeur $u_N$.`,
            r`La suite $(S_N)$ est strictement croissante et tend vers $+\infty$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : c'est le résultat de la question 6 : $u_{n+1} + 3 = 2(u_n + 3)$, la suite $(u_n + 3)$ est géométrique de raison $2$.
- Proposition 2 (vraie) : c'est également le résultat de la question 6, $u_n = 2^{n+2} - 3$.
- Proposition 3 (vraie) : c'est le calcul de la question 7, $S_N = 2^{N+3} - 3N - 7$.
- Proposition 4 (fausse) : à chaque tour de la boucle, on ajoute d'abord $u$ à $S$, puis on remplace $u$ par $2u + 3$, qui est le terme suivant. Après le dernier tour (qui correspond à $k = N$), la variable $u$ contient donc $u_{N+1}$ et non $u_N$. Par exemple, pour $N = 0$, la boucle effectue un tour et $u$ vaut $u_1 = 5$ à la sortie, tandis que $S$ vaut $u_0 = 1$.
- Proposition 5 (vraie) : pour tout $n$, $u_n = 2^{n+2} - 3 > 0$ (car $2^{n+2} \geqslant 4$), donc $S_{N+1} - S_N = u_{N+1} > 0$ : la suite $(S_N)$ est strictement croissante. De plus $S_N = 2^{N+3} - 3N - 7$ tend vers $+\infty$ quand $N$ tend vers $+\infty$, car le terme $2^{N+3}$ l'emporte sur $-3N$.

Les propositions vraies sont donc les propositions 1, 2, 3 et 5.`,
          skills: ["Suite géométrique", "Somme", "Boucle for", "Monotonie"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Loi binomiale et simulation
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Loi binomiale et simulation",
      statement: r`On lance trois pièces équilibrées de façon indépendante et on note $X$ le nombre de pièces donnant Pile. On considère le programme Python suivant, où random() renvoie un réel uniforme dans $[0\,;\,1[$.

**Programme de simulation**
- Niveau 0 : **from random import random**
- Niveau 0 : **def** simule_X() :
- Niveau 1 : **c = 0**
- Niveau 1 : **for** k in range(3) :
- Niveau 2 : **if** random() < 0.5 :
- Niveau 3 : **c = c + 1**
- Niveau 1 : **return** c
- Niveau 0 : **def** frequence(n) :
- Niveau 1 : **c = 0**
- Niveau 1 : **for** k in range(n) :
- Niveau 2 : **if** simule_X() >= 1 :
- Niveau 3 : **c = c + 1**
- Niveau 1 : **return** c / n

La fonction frequence(n) estime la probabilité de l'événement « obtenir au moins un Pile ».`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Quelle est la probabilité $P(X \geqslant 1)$ d'obtenir au moins un Pile lors des trois lancers ?`,
          options: [
            r`$\dfrac{1}{8}$`,
            r`$\dfrac{3}{8}$`,
            r`$\dfrac{7}{8}$`,
            r`$\dfrac{1}{2}$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Les trois lancers sont indépendants et chaque pièce est équilibrée : il y a $2^3 = 8$ issues équiprobables (chacune des trois pièces donne Pile ou Face).
L'événement « obtenir au moins un Pile » est le contraire de l'événement « n'obtenir aucun Pile », c'est-à-dire « obtenir trois Faces ». Cette dernière issue est unique : (Face, Face, Face), de probabilité $\frac{1}{8}$.
Ainsi,
$$P(X \geqslant 1) = 1 - P(X = 0) = 1 - \frac{1}{8} = \frac{7}{8}.$$
On peut aussi compter directement les issues favorables : il y en a $7$ (toutes sauf FFF), d'où $\frac{7}{8}$.
La bonne réponse est la troisième proposition : $\dfrac{7}{8}$.`,
          skills: ["Probabilités", "Événement contraire", "Arbre des possibles"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer l'espérance $E(X)$ de la variable aléatoire $X$.`,
          answer: { type: "numeric", value: 1.5, tolerance: 0 },
          points: 1.5,
          solution: r`Établissons la loi de $X$. Pour $k \in \{0, 1, 2, 3\}$, le nombre d'issues donnant exactement $k$ Piles est $\binom{3}{k}$, donc
$$P(X = 0) = \frac{1}{8}, \quad P(X = 1) = \frac{3}{8}, \quad P(X = 2) = \frac{3}{8}, \quad P(X = 3) = \frac{1}{8}.$$
On vérifie que la somme vaut $\frac{1 + 3 + 3 + 1}{8} = 1$.
L'espérance vaut alors
$$E(X) = 0 \times \frac{1}{8} + 1 \times \frac{3}{8} + 2 \times \frac{3}{8} + 3 \times \frac{1}{8} = \frac{0 + 3 + 6 + 3}{8} = \frac{12}{8} = \frac{3}{2} = 1{,}5.$$
On pouvait aussi voir que $X$ suit la loi binomiale de paramètres $n = 3$ et $p = \frac{1}{2}$, d'espérance $np = \frac{3}{2}$. L'espérance de $X$ est donc $1{,}5$.`,
          skills: ["Loi binomiale", "Loi de probabilité", "Espérance"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Calculer la probabilité $P(X = 2)$.`,
          answer: { type: "numeric", value: 0.375, tolerance: 0 },
          points: 1.5,
          solution: r`L'événement $X = 2$ signifie que l'on obtient exactement deux Piles et un Face, dans n'importe quel ordre.
Les issues favorables sont : (Pile, Pile, Face), (Pile, Face, Pile) et (Face, Pile, Pile), soit $\binom{3}{2} = 3$ issues.
Comme les $8$ issues sont équiprobables,
$$P(X = 2) = \frac{3}{8} = 0{,}375.$$
On peut aussi appliquer la formule de la loi binomiale :
$$P(X = 2) = \binom{3}{2} \left(\frac{1}{2}\right)^2 \left(\frac{1}{2}\right)^1 = 3 \times \frac{1}{8} = \frac{3}{8}.$$
La probabilité demandée est donc $0{,}375$.`,
          skills: ["Loi binomiale", "Dénombrement", "Probabilité"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Cocher toutes les propositions vraies concernant la variable $X$ et le programme de simulation.`,
          options: [
            r`La fonction simule_X() renvoie un entier compris entre $0$ et $3$.`,
            r`La probabilité que simule_X() renvoie $0$ est égale à $\dfrac{1}{8}$.`,
            r`Chaque test random() < 0.5 simule un lancer donnant Pile avec la probabilité $\dfrac{1}{2}$.`,
            r`Pour tout entier $n \geqslant 1$, la fonction frequence(n) renvoie exactement $\dfrac{7}{8}$.`,
            r`Sur un grand nombre d'appels, la moyenne des valeurs renvoyées par simule_X() se rapproche de $E(X) = 1{,}5$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : la variable $c$ est initialisée à $0$ et augmentée d'au plus $1$ à chacun des $3$ tours de la boucle ; elle prend donc une valeur entière entre $0$ et $3$.
- Proposition 2 (vraie) : simule_X() renvoie $0$ lorsque aucun des trois tests n'est vérifié, c'est-à-dire lorsque les trois lancers donnent Face. Comme chaque test a probabilité $\frac{1}{2}$ d'échouer et que les tirages sont indépendants, cette probabilité vaut $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$.
- Proposition 3 (vraie) : random() suit une loi uniforme sur $[0\,;\,1[$, donc $P(\text{random()} < 0{,}5) = 0{,}5$. Le test simule bien un lancer de pièce équilibrée donnant Pile avec la probabilité $\frac{1}{2}$.
- Proposition 4 (fausse) : frequence(n) calcule une fréquence observée sur $n$ simulations. C'est une variable aléatoire qui fluctue autour de $\frac{7}{8}$ et n'est pas exactement égale à $\frac{7}{8}$ pour tout $n$ (par exemple, pour $n = 1$, elle vaut $0$ ou $1$).
- Proposition 5 (vraie) : les appels à simule_X() sont indépendants et ont tous la même loi, d'espérance $E(X) = 1{,}5$. D'après la loi des grands nombres, la moyenne des valeurs observées sur un grand nombre d'appels se rapproche de $E(X) = 1{,}5$.

Les propositions vraies sont donc les propositions 1, 2, 3 et 5.`,
          skills: ["Simulation", "Loi binomiale", "Loi des grands nombres"],
        },
      ],
    },
  ],
};

export default exam;
