import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Algorithmique et Python (2de) n°1.
 * Trace de programmes (boucles for, while, conditions), suite et recherche
 * de seuil, somme des chiffres d'un entier par divisions successives.
 */
const exam: Exam = {
  id: "llg-2nde-python-1",
  levelId: "seconde",
  chapterId: "2nde-python",
  title: "Devoir type LLG / Henry-IV — Algorithmique et Python (2de) n°1",
  kind: "grand",
  durationMin: 75,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : lecture et trace de programmes, boucle while et recherche de seuil, somme des chiffres par divisions successives. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Boules for et while",
    "Trace d'exécution",
    "Fonctions",
    "Invariants",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Lire et tracer des programmes
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Lire et tracer des programmes",
      statement: r`On considère les deux fonctions Python suivantes, écrites en pseudo-code avec une indentation représentée par le niveau du tiret.

**Fonction A**
- Niveau 0 : **def** mystere(n) :
- Niveau 1 : **s = 0**
- Niveau 1 : **for** k in range(1, n + 1) :
- Niveau 2 : **s = s + k * k**
- Niveau 1 : **return** s

**Fonction B**
- Niveau 0 : **def** f(n) :
- Niveau 1 : **c = 0**
- Niveau 1 : **while** n > 0 :
- Niveau 2 : **n = n // 2**
- Niveau 2 : **c = c + 1**
- Niveau 1 : **return** c

On rappelle que la division entière a // b renvoie le quotient euclidien de a par b, et que range(1, n + 1) engendre les entiers $1, 2, \ldots, n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur renvoyée par l'appel mystere(4).`,
          answer: { type: "numeric", value: 30, tolerance: 0 },
          points: 1.5,
          solution: r`Déroulons la boucle for pour $n = 4$. L'instruction range(1, n + 1) engendre les entiers $1$, $2$, $3$ et $4$ : la boucle effectue donc quatre tours. La variable $s$, initialisée à $0$, reçoit successivement les valeurs
$$s = 0 + 1^2 = 1,$$
$$s = 1 + 2^2 = 5,$$
$$s = 5 + 3^2 = 14,$$
$$s = 14 + 4^2 = 30.$$
La fonction renvoie donc la somme des carrés des quatre premiers entiers naturels non nuls :
$$1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30.$$
La valeur renvoyée par mystere(4) est donc $30$.`,
          skills: ["Boucle for", "Accumulateur", "Trace d'exécution"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout entier naturel non nul $n$, exprimer mystere(n) en fonction de $n$ (on donnera une expression algébrique en la variable $n$).`,
          answer: { type: "expression", expected: "n*(n+1)*(2*n+1)/6", variable: "n" },
          points: 1.5,
          solution: r`La fonction mystere calcule la somme
$$S_n = 1^2 + 2^2 + \cdots + n^2 = \sum_{k=1}^{n} k^2.$$
On démontre par récurrence que $S_n = \dfrac{n(n + 1)(2n + 1)}{6}$ pour tout entier $n \geqslant 1$.
- Pour $n = 1$ : $S_1 = 1$ et $\dfrac{1 \times 2 \times 3}{6} = 1$ : la formule est vraie.
- Hérédité : si $S_n = \dfrac{n(n + 1)(2n + 1)}{6}$, alors
$$S_{n+1} = S_n + (n + 1)^2 = \frac{n(n + 1)(2n + 1) + 6(n + 1)^2}{6}.$$
En factorisant par $n + 1$ :
$$S_{n+1} = \frac{(n + 1)\bigl(n(2n + 1) + 6(n + 1)\bigr)}{6} = \frac{(n + 1)(2n^2 + 7n + 6)}{6}.$$
Or $2n^2 + 7n + 6 = (n + 2)(2n + 3)$, donc
$$S_{n+1} = \frac{(n + 1)(n + 2)(2n + 3)}{6} = \frac{(n + 1)(n + 1 + 1)(2(n + 1) + 1)}{6},$$
ce qui est la formule au rang $n + 1$.
Contrôle pour $n = 4$ : $\dfrac{4 \times 5 \times 9}{6} = 30$, ce qui confirme la question 1. L'expression demandée est donc
$$\operatorname{mystere}(n) = \frac{n(n + 1)(2n + 1)}{6}.$$`,
          skills: ["Somme des carrés", "Récurrence", "Expression algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la valeur renvoyée par l'appel f(100).`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.5,
          solution: r`Déroulons la boucle while de la fonction B pour $n = 100$. À chaque tour, $n$ est remplacé par son quotient euclidien par $2$, et le compteur $c$ augmente de $1$.

| tour | valeur de n avant | valeur de n après n = n // 2 | valeur de c |
|---|---|---|---|
| 1 | 100 | 50 | 1 |
| 2 | 50 | 25 | 2 |
| 3 | 25 | 12 | 3 |
| 4 | 12 | 6 | 4 |
| 5 | 6 | 3 | 5 |
| 6 | 3 | 1 | 6 |
| 7 | 1 | 0 | 7 |

À l'issue du septième tour, $n$ vaut $0$ : la condition n > 0 est fausse et la boucle s'arrête. La fonction renvoie $c = 7$.
On peut relier ce résultat à l'écriture binaire : $100 = 64 + 32 + 4 = (1100100)_2$ possède $7$ chiffres en base $2$, et chaque division par $2$ supprime un chiffre binaire. Ainsi f(100) vaut $7$.`,
          skills: ["Boucle while", "Trace d'exécution", "Division entière"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour la fonction B, cocher toutes les propositions vraies.`,
          options: [
            r`Pour $n = 0$, la boucle ne s'exécute pas et la fonction renvoie $0$.`,
            r`Pour $n = 64$, la fonction renvoie $7$.`,
            r`La variable $c$ compte le nombre de divisions euclidiennes par $2$ nécessaires pour ramener $n$ à $0$.`,
            r`Pour $n = 15$, la fonction renvoie $5$.`,
            r`Si $n < 0$, la boucle ne s'exécute pas et la fonction renvoie $0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.75,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : pour $n = 0$, la condition n > 0 est fausse dès le départ ; le corps de la boucle n'est jamais exécuté et la fonction renvoie la valeur initiale de $c$, c'est-à-dire $0$.
- Proposition 2 (vraie) : $64 = 2^6$. Les valeurs successives de $n$ sont $64, 32, 16, 8, 4, 2, 1, 0$ : il faut $7$ divisions par $2$ pour atteindre $0$, donc $c = 7$.
- Proposition 3 (vraie) : chaque tour exécute exactement une division entière par $2$ et incrémente $c$ de $1$ ; le nombre final $c$ est donc bien le nombre de ces divisions.
- Proposition 4 (fausse) : pour $n = 15$, les valeurs successives sont $15 \to 7 \to 3 \to 1 \to 0$, soit $4$ divisions et non $5$. La fonction renvoie $4$. En effet, $15 = (1111)_2$ possède $4$ chiffres binaires.
- Proposition 5 (vraie) : si $n < 0$, la condition n > 0 est fausse immédiatement, la boucle n'est pas exécutée et la fonction renvoie $c = 0$.

Les propositions vraies sont donc les propositions 1, 2, 3 et 5.`,
          skills: ["Boucle while", "Division entière", "Lecture de programme"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Boucle while, suite et recherche de seuil
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Boucle while, suite et recherche de seuil",
      statement: r`On considère la suite $(u_n)$ définie par $u_0 = 3$ et, pour tout entier naturel $n$,
$$u_{n+1} = 2u_n + 1.$$
Voici une fonction Python utilisant cette suite.

**Fonction rang_seuil**
- Niveau 0 : **def** rang_seuil(M) :
- Niveau 1 : **u = 3**
- Niveau 1 : **n = 0**
- Niveau 1 : **while** u <= M :
- Niveau 2 : **u = 2 * u + 1**
- Niveau 2 : **n = n + 1**
- Niveau 1 : **return** n, u

La fonction renvoie le couple formé de la valeur finale de $n$ et de la valeur finale de $u$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Que renvoie l'appel rang_seuil(100) ? Donner la valeur de $n$ renvoyée.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`Déroulons la boucle while pour $M = 100$. On reste dans la boucle tant que $u \leqslant 100$.

| tour | u avant | u après 2u + 1 | n |
|---|---|---|---|
| 1 | 3 | 7 | 1 |
| 2 | 7 | 15 | 2 |
| 3 | 15 | 31 | 3 |
| 4 | 31 | 63 | 4 |
| 5 | 63 | 127 | 5 |

Après le cinquième tour, $u = 127 > 100$ : la condition $u \leqslant 100$ est fausse et la boucle s'arrête. La fonction renvoie le couple $(5, 127)$. La valeur de $n$ demandée est donc $n = 5$.
On vérifie que $u_4 = 63 \leqslant 100 < 127 = u_5$ : $5$ est bien le premier rang pour lequel $u_n$ dépasse strictement $100$.`,
          skills: ["Boucle while", "Suite récurrente", "Trace d'exécution"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Montrer que, pour tout entier naturel $n$, $u_n = 2^{n+2} - 1$. Donner l'expression de $u_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "2^(n+2)-1", variable: "n" },
          points: 1.5,
          solution: r`Posons $v_n = u_n + 1$. Alors
$$v_{n+1} = u_{n+1} + 1 = (2u_n + 1) + 1 = 2(u_n + 1) = 2v_n.$$
La suite $(v_n)$ est donc géométrique de raison $2$ et de premier terme $v_0 = u_0 + 1 = 4$. Ainsi, pour tout entier naturel $n$,
$$v_n = v_0 \times 2^n = 4 \times 2^n = 2^{n+2},$$
d'où
$$u_n = v_n - 1 = 2^{n+2} - 1.$$
On peut aussi procéder par récurrence : $u_0 = 3 = 2^2 - 1$, et si $u_n = 2^{n+2} - 1$, alors $u_{n+1} = 2(2^{n+2} - 1) + 1 = 2^{n+3} - 1$.
Contrôle : $u_1 = 7 = 8 - 1$, $u_5 = 2^7 - 1 = 127$. L'expression demandée est donc
$$u_n = 2^{n+2} - 1.$$`,
          skills: ["Suite géométrique", "Suite auxiliaire", "Terme général"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Combien de tours de boucle la fonction rang_seuil(1000) effectue-t-elle ?`,
          options: [r`$7$ tours`, r`$8$ tours`, r`$9$ tours`, r`$10$ tours`],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`La boucle s'arrête dès que $u_n > 1000$. D'après la question précédente, $u_n = 2^{n+2} - 1$. Cherchons les puissances de $2$ voisines de $1001$ :
$$2^9 = 512, \qquad 2^{10} = 1024, \qquad 2^{11} = 2048.$$
Ainsi,
$$u_7 = 2^9 - 1 = 511 \leqslant 1000, \qquad u_8 = 2^{10} - 1 = 1023 > 1000.$$
Chaque tour fait passer de $u_k$ à $u_{k+1}$ et augmente $n$ de $1$. La boucle effectue donc les passages de $u_0$ à $u_1$, de $u_1$ à $u_2$, ..., jusqu'à $u_8$ : il y a exactement $8$ tours. La fonction renvoie le couple $(8, 1023)$.
La bonne réponse est donc la deuxième proposition : $8$ tours.`,
          skills: ["Boucle while", "Puissances de 2", "Seuil"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Cocher toutes les propositions vraies concernant la suite $(u_n)$ et la fonction rang_seuil.`,
          options: [
            r`Pour tout entier naturel $n$, $u_n = 2^{n+2} - 1$.`,
            r`La boucle s'arrête pour tout entier $M \geqslant 3$, car la suite $(u_n)$ est croissante et non majorée.`,
            r`Si $M \geqslant 3$ et si la fonction renvoie le couple $(n, u)$, alors $n \geqslant 1$, $u > M$ et le terme précédent vérifie $u_{n-1} \leqslant M$.`,
            r`Pour $M = 3$, la fonction renvoie le couple $(0, 3)$.`,
            r`Pour $M = 100$, la boucle effectue $4$ tours.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Reprenons chaque proposition.

- Proposition 1 (vraie) : c'est le résultat de la question 2, $u_n = 2^{n+2} - 1$.
- Proposition 2 (vraie) : pour $n \geqslant 1$, $u_{n+1} - u_n = 2^{n+3} - 2^{n+2} = 2^{n+2} > 0$, donc la suite est strictement croissante. De plus $u_n = 2^{n+2} - 1$ tend vers $+\infty$ : la suite n'est pas majorée. Pour tout $M \geqslant 3 = u_0$, il existe donc un rang $n$ tel que $u_n > M$, ce qui assure la terminaison de la boucle.
- Proposition 3 (vraie) : la boucle s'exécute au moins une fois puisque $u_0 = 3 \leqslant M$, donc $n \geqslant 1$ à la sortie. Elle s'arrête lorsque la condition $u \leqslant M$ devient fausse, c'est-à-dire lorsque $u > M$. Juste avant le dernier tour, on avait $u_{n-1} \leqslant M$, et ce tour a produit $u_n = u$ : on a donc bien $u_{n-1} \leqslant M < u_n$.
- Proposition 4 (fausse) : pour $M = 3$, on a $u_0 = 3 \leqslant 3$, donc la boucle s'exécute au moins une fois. Après un tour, $u = 7 > 3$ et $n = 1$ : la fonction renvoie $(1, 7)$ et non $(0, 3)$.
- Proposition 5 (fausse) : d'après la question 1, pour $M = 100$ la fonction renvoie $n = 5$ : la boucle effectue $5$ tours et non $4$.

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Invariant de boucle", "Terminaison", "Suite croissante"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Somme des chiffres et divisions successives
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Somme des chiffres et divisions successives",
      statement: r`Pour tout entier naturel $n$, on considère la fonction Python suivante.

**Fonction somme_chiffres**
- Niveau 0 : **def** somme_chiffres(n) :
- Niveau 1 : **s = 0**
- Niveau 1 : **while** n > 0 :
- Niveau 2 : **s = s + n % 10**
- Niveau 2 : **n = n // 10**
- Niveau 1 : **return** s

On rappelle que, pour un entier naturel $n$, le reste $n \% 10$ est son chiffre des unités et que le quotient $n // 10$ s'obtient en supprimant ce chiffre des unités.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Recopier et compléter le tableau de suivi des variables pour l'appel somme_chiffres(2026), puis donner la valeur renvoyée par cet appel.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 2.25,
          solution: r`Déroulons la boucle while pour $n = 2026$, en notant à chaque tour le reste $n \% 10$ ajouté à $s$ et le nouveau quotient $n // 10$.

| tour | n avant | n % 10 | s après | n après n // 10 |
|---|---|---|---|---|
| 1 | 2026 | 6 | 6 | 202 |
| 2 | 202 | 2 | 8 | 20 |
| 3 | 20 | 0 | 8 | 2 |
| 4 | 2 | 2 | 10 | 0 |

Après le quatrième tour, $n = 0$ : la condition $n > 0$ est fausse et la boucle s'arrête. La fonction renvoie $s = 10$.
On vérifie que $2 + 0 + 2 + 6 = 10$ : la fonction a bien additionné les quatre chiffres de $2026$. La valeur renvoyée est donc $10$.`,
          skills: ["Boucle while", "Modulo", "Division entière", "Trace"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Que renvoie l'appel somme_chiffres(99999) ?`,
          options: [r`$36$`, r`$45$`, r`$50$`, r`$9$`],
          answer: { type: "qcm", correct: [1] },
          points: 2.25,
          solution: r`L'entier $99\,999$ s'écrit avec cinq chiffres, tous égaux à $9$. La fonction extrait successivement chaque chiffre des unités puis le retire par division entière par $10$ :
- tour 1 : $n = 99\,999$, reste $9$, $s = 9$, $n = 9\,999$ ;
- tour 2 : reste $9$, $s = 18$, $n = 999$ ;
- tour 3 : reste $9$, $s = 27$, $n = 99$ ;
- tour 4 : reste $9$, $s = 36$, $n = 9$ ;
- tour 5 : reste $9$, $s = 45$, $n = 0$.

La boucle s'arrête et la fonction renvoie $s = 45 = 5 \times 9$.
Les autres propositions correspondent à des erreurs classiques : $36 = 4 \times 9$ oublie un chiffre, $50$ est une somme fantaisiste et $9$ est seulement le premier reste.
La bonne réponse est donc la deuxième proposition : $45$.`,
          skills: ["Boucle while", "Modulo", "Somme des chiffres"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Cocher toutes les propositions vraies concernant la fonction somme_chiffres.`,
          options: [
            r`À chaque tour, si $n > 0$, le nouveau $n$ est strictement plus petit que l'ancien.`,
            r`Pour $n > 0$, le nombre de tours effectués est égal au nombre de chiffres de l'écriture décimale de $n$.`,
            r`À la sortie de la boucle, $s$ est la somme des chiffres de l'entier initial.`,
            r`Pour $n = 2026$, la fonction renvoie $16$.`,
            r`La boucle ne s'arrête pas pour $n = 0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 3,
          solution: r`Analysons chaque proposition avec soin.

- Proposition 1 (vraie) : pour $n > 0$, on a $n // 10 \leqslant n / 10 < n$. Le quotient $n // 10$ est donc strictement inférieur à $n$. Comme il reste un entier naturel, la suite des valeurs de $n$ est une suite d'entiers naturels strictement décroissante tant que $n > 0$ : elle ne peut pas diminuer indéfiniment, donc la boucle s'arrête. C'est le variant de la boucle.
- Proposition 2 (vraie) : si $n > 0$ possède $d$ chiffres, alors $10^{d-1} \leqslant n < 10^d$. La division entière par $10$ supprime le chiffre des unités et fait passer d'un nombre à $d$ chiffres à un nombre à $d - 1$ chiffres (éventuellement $0$ si $d = 1$). Il faut donc exactement $d$ tours pour atteindre $0$. Pour $2026$, $d = 4$ et la boucle effectue bien $4$ tours.
- Proposition 3 (vraie) : écrivons l'entier initial sous la forme $n_0 = \overline{a_d a_{d-1} \ldots a_0}$. Le premier tour ajoute $a_0$ à $s$ et remplace $n_0$ par $\overline{a_d \ldots a_1}$ ; le deuxième ajoute $a_1$, et ainsi de suite jusqu'au dernier tour qui ajoute $a_d$ et ramène $n$ à $0$. La valeur finale de $s$ est donc $a_0 + a_1 + \cdots + a_d$, la somme des chiffres de $n_0$.
- Proposition 4 (fausse) : d'après la question 1, somme_chiffres(2026) vaut $10$ et non $16$. Le nombre $16$ s'obtiendrait par exemple en ajoutant deux fois le chiffre des unités.
- Proposition 5 (fausse) : pour $n = 0$, la condition $n > 0$ est fausse dès le départ ; la boucle ne s'exécute pas et la fonction renvoie $0$ immédiatement.

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Invariant de boucle", "Variant", "Terminaison", "Somme des chiffres"],
        },
      ],
    },
  ],
};

export default exam;
