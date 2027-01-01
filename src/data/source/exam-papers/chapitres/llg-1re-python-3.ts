import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Algorithmique et Python (1re spé) n°3.
 * Suite convergente et seuil, suite de Héron et précision, recherche
 * dichotomique itérative, simulation d'une expérience de Bernoulli.
 */
const exam: Exam = {
  id: "llg-1re-python-3",
  levelId: "premiere",
  chapterId: "1re-python",
  title: "Devoir type LLG / Henry-IV — Algorithmique et Python (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : suite convergente et seuil, suite de Héron, recherche dichotomique, simulation d'une expérience de Bernoulli. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Suites",
    "Héron",
    "Dichotomie",
    "Simulation",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Suite convergente et seuil
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Suite convergente et seuil",
      statement: r`On considère la suite $(u_n)$ définie par $u_0 = 2$ et, pour tout entier naturel $n$,
$$u_{n+1} = \frac{3u_n + 5}{4}.$$
Voici une fonction Python qui utilise cette suite.

**Fonction rang**
- Niveau 0 : **def** rang(M) :
- Niveau 1 : **u = 2**
- Niveau 1 : **n = 0**
- Niveau 1 : **while** u < M :
- Niveau 2 : **u = (3 * u + 5) / 4**
- Niveau 2 : **n = n + 1**
- Niveau 1 : **return** n, u

La fonction renvoie le couple formé du rang $n$ et du terme $u_n$ obtenus à la sortie de la boucle.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur de $n$ renvoyée par l'appel rang(4.9).`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la formule établie à la question 2, $u_n = 5 - 3\left(\frac{3}{4}\right)^n$ : la suite $(u_n)$ est strictement croissante et converge vers $5$. La boucle s'arrête donc dès que $u_n \geqslant 4{,}9$.
Estimons les valeurs proches du seuil :
$$u_9 \approx 4{,}775, \qquad u_{10} \approx 4{,}831, \qquad u_{11} \approx 4{,}873, \qquad u_{12} \approx 4{,}905.$$
Ainsi $u_{11} < 4{,}9 \leqslant u_{12}$. Chaque tour fait passer de $u_k$ à $u_{k+1}$ et augmente $n$ de $1$ : pour atteindre $u_{12}$, il faut effectuer $12$ tours de boucle.
La fonction renvoie le couple $(12\,;\,u_{12})$, et la valeur de $n$ demandée est $12$.`,
          skills: ["Boucle while", "Suite récurrente", "Seuil"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que la suite $(v_n)$ définie par $v_n = u_n - 5$ est géométrique, puis exprimer $u_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "5-3*(3/4)^n", variable: "n" },
          points: 1.75,
          solution: r`Calculons $v_{n+1}$ :
$$v_{n+1} = u_{n+1} - 5 = \frac{3u_n + 5}{4} - 5 = \frac{3u_n + 5 - 20}{4} = \frac{3u_n - 15}{4} = \frac{3}{4}(u_n - 5) = \frac{3}{4}v_n.$$
La suite $(v_n)$ est donc géométrique de raison $\frac{3}{4}$ et de premier terme
$$v_0 = u_0 - 5 = 2 - 5 = -3.$$
Ainsi, pour tout entier naturel $n$,
$$v_n = -3 \times \left(\frac{3}{4}\right)^n.$$
Comme $u_n = v_n + 5$, on obtient
$$u_n = 5 - 3\left(\frac{3}{4}\right)^n.$$
Contrôle : $u_0 = 5 - 3 = 2$, $u_1 = 5 - \frac{9}{4} = \frac{11}{4} = 2{,}75$, ce qui correspond à $\frac{3 \times 2 + 5}{4} = \frac{11}{4}$. L'expression demandée est donc $5 - 3\left(\frac{3}{4}\right)^n$.`,
          skills: ["Suite géométrique", "Terme général", "Expression algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Cocher toutes les propositions vraies concernant la suite $(u_n)$ et la fonction rang.`,
          options: [
            r`Pour tout entier naturel $n$, $u_n = 5 - 3\left(\dfrac{3}{4}\right)^n$.`,
            r`Pour tout entier naturel $n$, $u_n < 5$.`,
            r`La suite $(u_n)$ est strictement croissante.`,
            r`La boucle de la fonction rang ne s'arrête jamais lorsque $M = 5$.`,
            r`L'appel rang(2) renvoie le couple $(1\,;\,2{,}75)$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.75,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : c'est le résultat de la question 2.
- Proposition 2 (vraie) : pour tout $n$, $\left(\frac{3}{4}\right)^n > 0$, donc $3\left(\frac{3}{4}\right)^n > 0$ et $u_n = 5 - 3\left(\frac{3}{4}\right)^n < 5$.
- Proposition 3 (vraie) : pour tout entier naturel $n$,
$$u_{n+1} - u_n = \frac{3u_n + 5}{4} - u_n = \frac{5 - u_n}{4}.$$
D'après la proposition 2, $5 - u_n > 0$, donc $u_{n+1} - u_n > 0$ : la suite est strictement croissante.
- Proposition 4 (vraie) : pour $M = 5$, la condition de la boucle s'écrit $u_n < 5$. Elle est vraie pour tout $n$ d'après la proposition 2, donc la boucle ne s'arrête jamais (et la fonction ne renvoie aucune valeur). La suite se rapproche de $5$ sans jamais l'atteindre.
- Proposition 5 (fausse) : pour $M = 2$, la condition initiale $u < M$ s'écrit $2 < 2$, qui est fausse. La boucle ne s'exécute pas et la fonction renvoie le couple $(0, 2)$, et non $(1, 2{,}75)$.

Les propositions vraies sont donc les propositions 1, 2, 3 et 4.`,
          skills: ["Suite géométrique", "Monotonie", "Terminaison", "Boucle while"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Suite de Héron et précision
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Suite de Héron et précision",
      statement: r`On considère la suite de Héron définie par $u_0 = 2$ et, pour tout entier naturel $n$,
$$u_{n+1} = \frac{1}{2}\left(u_n + \frac{2}{u_n}\right).$$
Cette suite converge vers $\sqrt{2}$. Voici une fonction Python qui calcule une valeur approchée de $\sqrt{2}$ avec une précision donnée.

**Fonction racine2**
- Niveau 0 : **def** racine2(eps) :
- Niveau 1 : **u = 2**
- Niveau 1 : **n = 0**
- Niveau 1 : **while** abs(u * u - 2) > eps :
- Niveau 2 : **u = (u + 2 / u) / 2**
- Niveau 2 : **n = n + 1**
- Niveau 1 : **return** n, u

La fonction renvoie le nombre $n$ de tours effectués et la valeur finale $u$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer le nombre de tours $n$ renvoyé par l'appel racine2(0.01).`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Déroulons la boucle while pour $\varepsilon = 0{,}01$. On reste dans la boucle tant que $|u^2 - 2| > 0{,}01$.
- Initialement, $u = 2$, donc $u^2 - 2 = 4 - 2 = 2 > 0{,}01$ : on entre dans la boucle. Premier tour :
$$u = \frac{1}{2}\left(2 + \frac{2}{2}\right) = 1{,}5, \qquad n = 1.$$
- Contrôle : $u^2 - 2 = 2{,}25 - 2 = 0{,}25 > 0{,}01$ : on continue. Deuxième tour :
$$u = \frac{1}{2}\left(1{,}5 + \frac{2}{1{,}5}\right) = \frac{1}{2}\left(\frac{3}{2} + \frac{4}{3}\right) = \frac{1}{2} \times \frac{17}{6} = \frac{17}{12} \approx 1{,}416\,67, \qquad n = 2.$$
- Contrôle : $u^2 - 2 = \left(\frac{17}{12}\right)^2 - 2 = \frac{289}{144} - \frac{288}{144} = \frac{1}{144} \approx 0{,}006\,94 \leqslant 0{,}01$. La condition est fausse et la boucle s'arrête.

La fonction renvoie donc $n = 2$ (et $u = 17/12$).`,
          skills: ["Boucle while", "Suite de Héron", "Trace d'exécution"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Quel nombre de tours $n$ la fonction racine2(0.0001) renvoie-t-elle ?`,
          options: [r`$2$ tours`, r`$3$ tours`, r`$4$ tours`, r`$5$ tours`],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Reprenons le calcul de la question 4 et poursuivons jusqu'à ce que $|u^2 - 2| \leqslant 0{,}0001$.
- Après $2$ tours, $u = \frac{17}{12}$ et $u^2 - 2 = \frac{1}{144} \approx 0{,}006\,94 > 0{,}0001$ : il faut continuer.
- Troisième tour :
$$u = \frac{1}{2}\left(\frac{17}{12} + \frac{24}{17}\right) = \frac{1}{2} \times \frac{289 + 288}{204} = \frac{577}{408} \approx 1{,}414\,216.$$
Calculons l'écart : $u^2 - 2 \approx (1{,}414\,216)^2 - 2 \approx 0{,}000\,006\,01 \leqslant 0{,}0001$. La condition est donc fausse et la boucle s'arrête.

La fonction a effectué $3$ tours et renvoie $n = 3$. La bonne réponse est la deuxième proposition : $3$ tours.`,
          skills: ["Boucle while", "Suite de Héron", "Précision"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Cocher toutes les propositions vraies concernant la suite de Héron $(u_n)$ et la fonction racine2.`,
          options: [
            r`Pour tout entier naturel $n$, $u_n > 0$.`,
            r`Pour tout entier naturel $n$, $u_n^2 \geqslant 2$, c'est-à-dire $u_n \geqslant \sqrt{2}$.`,
            r`La suite $(u_n)$ est décroissante à partir de $n = 1$.`,
            r`L'appel racine2(10) effectue $0$ tour et renvoie le couple $(0, 2)$.`,
            r`Pour tout $\varepsilon > 0$, la valeur finale de $u$ renvoyée par racine2(eps) est exactement égale à $\sqrt{2}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : $u_0 = 2 > 0$, et si $u_n > 0$, alors $u_{n+1} = \frac{1}{2}(u_n + 2/u_n) > 0$ comme somme de deux termes strictement positifs. Par récurrence, $u_n > 0$ pour tout $n$.
- Proposition 2 (vraie) : pour tout $x > 0$, l'inégalité $x + \frac{2}{x} \geqslant 2\sqrt{2}$ vient de $(\sqrt{x} - \sqrt{2/x})^2 \geqslant 0$. Donc $u_{n+1} \geqslant \sqrt{2}$. Comme $u_0 = 2 \geqslant \sqrt{2}$, on a bien $u_n \geqslant \sqrt{2}$ pour tout $n$ (on peut aussi écrire $u_{n+1}^2 - 2 = \frac{(u_n^2 - 2)^2}{4u_n^2} \geqslant 0$).
- Proposition 3 (vraie) : pour $n \geqslant 1$, on a $u_n^2 \geqslant 2$, donc $\frac{2}{u_n} \leqslant u_n$, d'où
$$u_{n+1} = \frac{1}{2}\left(u_n + \frac{2}{u_n}\right) \leqslant \frac{1}{2}(u_n + u_n) = u_n.$$
La suite est donc décroissante à partir de $n = 1$ (et $u_1 = 1{,}5 < u_0 = 2$).
- Proposition 4 (vraie) : pour $\varepsilon = 10$, la condition initiale $|u_0^2 - 2| = 2 > 10$ est fausse. La boucle n'est pas exécutée et la fonction renvoie $(n, u) = (0, 2)$.
- Proposition 5 (fausse) : la boucle s'arrête dès que $|u^2 - 2| \leqslant \varepsilon$, ce qui donne seulement une approximation de $\sqrt{2}$ (par exemple $17/12$ pour $\varepsilon = 0{,}01$). La valeur exacte $\sqrt{2}$ n'est jamais atteinte par cette suite de rationnels.

Les propositions vraies sont donc les propositions 1, 2, 3 et 4.`,
          skills: ["Suite de Héron", "Inégalité AM-GM", "Monotonie", "Boucle while"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Recherche dichotomique
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Recherche dichotomique",
      statement: r`On considère la fonction Python suivante, qui teste la présence d'un entier $x$ dans une liste triée par ordre croissant L.

**Fonction existe_dicho**
- Niveau 0 : **def** existe_dicho(L, x) :
- Niveau 1 : **debut = 0**
- Niveau 1 : **fin = len(L) - 1**
- Niveau 1 : **while** debut <= fin :
- Niveau 2 : **milieu = (debut + fin) // 2**
- Niveau 2 : **if** L[milieu] == x :
- Niveau 3 : **return** True
- Niveau 2 : **elif** L[milieu] < x :
- Niveau 3 : **debut = milieu + 1**
- Niveau 2 : **else** :
- Niveau 3 : **fin = milieu - 1**
- Niveau 1 : **return** False

Dans les questions 7 et 8, on utilise la liste triée
$$L = [3,\; 7,\; 11,\; 18,\; 24,\; 31,\; 45,\; 52,\; 66,\; 80,\; 95,\; 104].$$`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Combien de tours de la boucle while la fonction existe_dicho(L, 45) effectue-t-elle avant de renvoyer sa valeur ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`La liste $L$ contient $12$ éléments, donc initialement debut = 0 et fin = 11. Déroulons les tours.
- **Tour 1** : milieu = (0 + 11) // 2 = 5. On a $L[5] = 31 < 45$, donc on cherche à droite : debut = 6, fin = 11.
- **Tour 2** : milieu = (6 + 11) // 2 = 8. On a $L[8] = 66 > 45$, donc on cherche à gauche : debut = 6, fin = 7.
- **Tour 3** : milieu = (6 + 7) // 2 = 6. On a $L[6] = 45$, donc la fonction renvoie True.

La fonction s'arrête au troisième tour en renvoyant True. Le nombre de tours effectués est donc $3$.`,
          skills: ["Recherche dichotomique", "Boucle while", "Trace d'exécution"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Que renvoie l'appel existe_dicho(L, 50) et combien de tours de boucle effectue-t-il ?`,
          options: [
            r`False, en $4$ tours`,
            r`False, en $3$ tours`,
            r`True, en $4$ tours`,
            r`None, en $4$ tours`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`L'entier $50$ est absent de $L$ : il est compris entre $L[6] = 45$ et $L[7] = 52$. Déroulons l'algorithme.
- Tour 1 : debut = 0, fin = 11, milieu = 5, $L[5] = 31 < 50$, donc debut = 6.
- Tour 2 : debut = 6, fin = 11, milieu = 8, $L[8] = 66 > 50$, donc fin = 7.
- Tour 3 : debut = 6, fin = 7, milieu = 6, $L[6] = 45 < 50$, donc debut = 7.
- Tour 4 : debut = 7, fin = 7, milieu = 7, $L[7] = 52 > 50$, donc fin = 6.
- Tour 5 (contrôle) : debut = 7, fin = 6, la condition debut <= fin est fausse ; la boucle s'arrête et la fonction renvoie False.

La fonction effectue donc $4$ tours et renvoie False. La bonne réponse est la première proposition : False, en $4$ tours.`,
          skills: ["Recherche dichotomique", "Trace d'exécution", "Liste triée"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour une liste triée de longueur $2026$, quel est le nombre maximal de tours de boucle effectués par la fonction existe_dicho ?`,
          answer: { type: "numeric", value: 11, tolerance: 0 },
          points: 1.25,
          solution: r`À chaque tour, après avoir testé le milieu, la recherche se poursuit dans l'une des deux moitiés de la liste. La taille de l'intervalle de recherche est donc au moins divisée par $2$ à chaque tour.
Pour une liste de longueur $N$, le nombre maximal de tours est le plus petit entier $k$ tel que $N / 2^k < 1$ (ou $N \leqslant 2^k - 1$), c'est-à-dire $k = \lceil \log_2(N + 1) \rceil$.
Pour $N = 2026$, on a $N + 1 = 2027$. Or
$$2^{10} = 1024 < 2027 \leqslant 2048 = 2^{11}.$$
Donc $\lceil \log_2(2027) \rceil = 11$. On peut aussi dérouler les tailles maximales de l'intervalle :
$$2026 \to 1013 \to 506 \to 253 \to 126 \to 63 \to 31 \to 15 \to 7 \to 3 \to 1 \to 0,$$
ce qui fait bien $11$ tours. Le nombre maximal de tours est donc $11$.`,
          skills: ["Recherche dichotomique", "Complexité logarithmique", "Puissances de 2"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Cocher toutes les propositions vraies concernant la fonction existe_dicho.`,
          options: [
            r`Pour que l'algorithme donne un résultat correct, la liste L doit être triée par ordre croissant.`,
            r`À chaque tour, la taille de l'intervalle de recherche est divisée par $2$ (à une unité près).`,
            r`Pour $L$ de longueur $12$ et $x = 50$, la fonction renvoie False après $4$ tours.`,
            r`Lorsque $x$ n'appartient pas à L, la fonction renvoie None.`,
            r`Pour une liste de longueur $n \geqslant 1$, le nombre maximal de tours est au plus $\lfloor \log_2 n \rfloor + 1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.25,
          solution: r`Reprenons chaque proposition.

- Proposition 1 (vraie) : l'algorithme compare $x$ à $L[\text{milieu}]$ et en déduit, si $L[\text{milieu}] < x$, que $x$ ne peut se trouver qu'à droite de milieu. Cette déduction n'est valable que si la liste est triée par ordre croissant.
- Proposition 2 (vraie) : la nouvelle zone de recherche est soit $[\text{debut},\text{milieu}-1]$, soit $[\text{milieu}+1,\text{fin}]$. Si l'intervalle initial contient $T$ éléments, le milieu le partage en deux parties de tailles au plus $\lfloor (T-1)/2 \rfloor \leqslant T/2$, donc la taille est bien au moins divisée par $2$.
- Proposition 3 (vraie) : c'est le résultat de la question 8.
- Proposition 4 (fausse) : lorsque la boucle se termine sans trouver $x$, l'instruction return False est exécutée ; la fonction renvoie toujours un booléen True ou False, jamais None.
- Proposition 5 (vraie) : on a vu que le nombre maximal de tours est le plus petit entier $k$ tel que $n \leqslant 2^k - 1$, soit $k = \lceil \log_2(n + 1) \rceil$. Posons $m = \lfloor \log_2 n \rfloor$ ; alors $2^m \leqslant n < 2^{m+1}$, et comme $n$ est entier, $n \leqslant 2^{m+1} - 1$, d'où $n + 1 \leqslant 2^{m+1}$. Ainsi $\log_2(n + 1) \leqslant m + 1$ et, comme $m + 1$ est entier, $k = \lceil \log_2(n + 1) \rceil \leqslant m + 1 = \lfloor \log_2 n \rfloor + 1$. On peut aussi le vérifier par la division répétée par $2$.

Les propositions vraies sont donc les propositions 1, 2, 3 et 5.`,
          skills: ["Recherche dichotomique", "Complexité", "Condition de validité"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 4 — Simulation d'une expérience de Bernoulli
    // -----------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Simulation d'une expérience de Bernoulli",
      statement: r`On souhaite simuler le lancer d'une pièce équilibrée et estimer la fréquence d'apparition de Pile. Voici un programme Python dans lequel random() renvoie un réel uniformément distribué dans $[0\,;\,1[$.

**Programme de simulation**
- Niveau 0 : **from random import random**
- Niveau 0 : **def** frequence(n) :
- Niveau 1 : **c = 0**
- Niveau 1 : **for** k in range(n) :
- Niveau 2 : **if** random() < 0.5 :
- Niveau 3 : **c = c + 1**
- Niveau 1 : **return** c / n

La variable $c$ compte le nombre de fois où la condition est vérifiée au cours des $n$ tirages.`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les conditions suivantes, laquelle faut-il écrire à la place de random() < 0.5 pour que l'instruction c = c + 1 soit exécutée avec une probabilité égale à $0{,}5$ ?`,
          options: [
            r`random() == 0.5`,
            r`random() < 0.5`,
            r`random() > 0.8`,
            r`random() < 0.05`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.25,
          solution: r`La fonction random() modélise une variable uniforme sur $[0\,;\,1[$. Pour une telle variable, la probabilité de tomber dans un intervalle $[a\,;\,b[ \subset [0\,;\,1[$ est égale à la longueur $b - a$ de cet intervalle.
- random() == 0.5 a une probabilité nulle : un tirage continu ne tombe jamais exactement sur une valeur fixée.
- random() < 0.5 correspond à l'intervalle $[0\,;\,0{,}5[$, de longueur $0{,}5 - 0 = 0{,}5$ : la probabilité est $0{,}5$.
- random() > 0.8 correspond à $]0{,}8\,;\,1[$, de longueur $0{,}2$ : la probabilité est $0{,}2$.
- random() < 0.05 correspond à $[0\,;\,0{,}05[$, de longueur $0{,}05$ : la probabilité est $0{,}05$.

Seule la condition random() < 0.5 donne une probabilité égale à $0{,}5$. La bonne réponse est la deuxième proposition : random() < 0.5.`,
          skills: ["Simulation", "Loi uniforme", "Probabilité"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Une simulation de $n = 400$ lancers a donné $c = 220$ fois la condition vérifiée. Calculer la fréquence observée $c / n$, arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 0.55, tolerance: 0.0005 },
          points: 1.5,
          solution: r`La fréquence observée est le quotient du nombre de succès par le nombre de tirages :
$$f = \frac{c}{n} = \frac{220}{400}.$$
Simplifions en divisant le numérateur et le dénominateur par $20$ :
$$f = \frac{220}{400} = \frac{11}{20} = 0{,}55.$$
Cette valeur est déjà décimale exacte avec deux chiffres après la virgule. Arrondie à $10^{-3}$ près, elle s'écrit $0{,}550$, soit $0{,}55$.
On observe que $0{,}55$ est proche de la probabilité théorique $0{,}5$ : l'écart est de $0{,}05$, ce qui est raisonnable pour $400$ lancers (l'écart type de la fréquence est $0{,}025$, soit un écart de $2$ écarts types).
La fréquence observée arrondie à $10^{-3}$ près est donc $0{,}55$.`,
          skills: ["Fréquence", "Simulation", "Arrondi"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`On admet que l'écart type de la fréquence observée sur $n$ lancers est $\sqrt{\dfrac{p(1 - p)}{n}}$, où $p = 0{,}5$. Calculer cet écart type pour $n = 400$. Donner la valeur exacte.`,
          answer: { type: "numeric", value: 0.025 },
          points: 2.25,
          solution: r`Remplaçons $p = 0{,}5$ et $n = 400$ dans la formule :
$$\sigma = \sqrt{\frac{p(1 - p)}{n}} = \sqrt{\frac{0{,}5 \times 0{,}5}{400}} = \sqrt{\frac{0{,}25}{400}}.$$
Or $\frac{0{,}25}{400} = \frac{25}{100 \times 400} = \frac{1}{1600}$, donc
$$\sigma = \sqrt{\frac{1}{1600}} = \frac{1}{\sqrt{1600}} = \frac{1}{40} = 0{,}025.$$
L'écart type de la fréquence observée vaut donc $0{,}025$ pour $400$ lancers.
On retrouve l'ordre de grandeur observé à la question 12 : l'écart entre la fréquence $0{,}55$ et $p = 0{,}5$ vaut $0{,}05 = 2\sigma$, ce qui reste une fluctuation plausible. La valeur demandée est $0{,}025$.`,
          skills: ["Écart type", "Simulation", "Probabilités"],
        },
      ],
    },
  ],
};

export default exam;
