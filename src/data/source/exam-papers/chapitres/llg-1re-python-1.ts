import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Algorithmique et Python (1re spé) n°1.
 * Tranches et mutation de listes, compréhension, portée des fonctions,
 * suite arithmético-géométrique et boucle while avec seuil.
 */
const exam: Exam = {
  id: "llg-1re-python-1",
  levelId: "premiere",
  chapterId: "1re-python",
  title: "Devoir type LLG / Henry-IV — Algorithmique et Python (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : tranches et mutation de listes, portée des variables et return, suite arithmético-géométrique et recherche de seuil. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Listes",
    "Compréhension",
    "Portée des variables",
    "Boucle while",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Tranches, compréhension et mutation d'une liste
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Tranches, compréhension et mutation d'une liste",
      statement: r`On considère le programme Python suivant.

**Programme**
- Niveau 0 : **L = [7, 2, 9, 4, 2, 8, 5]**
- Niveau 0 : **def** manipule(L) :
- Niveau 1 : **A = L[1:4]**
- Niveau 1 : **B = L[:]**
- Niveau 1 : **B.append(L[0])**
- Niveau 1 : **B[2] = 0**
- Niveau 1 : **for** i in range(len(A)) :
- Niveau 2 : **A[i] = A[i] * 2**
- Niveau 1 : **return** A, B
- Niveau 0 : **A, B = manipule(L)**

On rappelle que L[1:4] désigne la tranche de L formée des éléments d'indices $1$, $2$ et $3$ (la borne $4$ est exclue), et que L[:] crée une copie de L.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Après l'exécution complète du programme, quelle est la valeur de la liste L ?`,
          options: [
            r`$[7, 2, 9, 4, 2, 8, 5]$`,
            r`$[7, 2, 0, 4, 2, 8, 5]$`,
            r`$[7, 2, 9, 4, 2, 8, 5, 7]$`,
            r`$[4, 18, 8]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`La fonction manipule ne modifie pas la liste L qui lui est transmise en argument. En effet :
- l'instruction A = L[1:4] crée une nouvelle liste A indépendante à partir de la tranche $L[1:4] = [2, 9, 4]$ ;
- l'instruction B = L[:] crée une copie B de L, elle aussi indépendante ;
- les modifications B.append(L[0]) puis B[2] = 0 ne portent que sur B ;
- la boucle for modifie les éléments de A, pas ceux de L.

La liste L conservée dans le programme principal reste donc inchangée : $L = [7, 2, 9, 4, 2, 8, 5]$. La deuxième proposition correspondrait à une modification directe de L, la troisième oublie l'affectation B[2] = 0 et la quatrième est la valeur de A.
La bonne réponse est la première proposition : $[7, 2, 9, 4, 2, 8, 5]$.`,
          skills: ["Listes", "Tranches", "Portée et mutabilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la somme des éléments de la liste B renvoyée par la fonction.`,
          answer: { type: "numeric", value: 35, tolerance: 0 },
          points: 1.5,
          solution: r`Déterminons la liste B pas à pas. Au départ, B = L[:] = $[7, 2, 9, 4, 2, 8, 5]$.
- L'instruction B.append(L[0]) ajoute $L[0] = 7$ en fin de liste : $B = [7, 2, 9, 4, 2, 8, 5, 7]$.
- L'instruction B[2] = 0 remplace l'élément d'indice $2$, qui vaut $9$, par $0$ : $B = [7, 2, 0, 4, 2, 8, 5, 7]$.

La somme des éléments de B vaut donc
$$7 + 2 + 0 + 4 + 2 + 8 + 5 + 7 = 35.$$
On peut contrôler par regroupements : $(7 + 2 + 0) + (4 + 2) + (8 + 5 + 7) = 9 + 6 + 20 = 35$. La somme des éléments de B est donc $35$.`,
          skills: ["Listes", "Indices", "Somme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Cocher toutes les propositions vraies concernant ce programme.`,
          options: [
            r`La liste A est une liste indépendante de L.`,
            r`La tranche L[1:4] contient exactement $3$ éléments.`,
            r`Modifier A modifie aussi L.`,
            r`Si l'on remplaçait B = L[:] par B = L, la liste L serait encore inchangée à la fin du programme.`,
            r`L'élément L[-2] est égal à $8$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : l'expression L[1:4] construit une nouvelle liste par copie des éléments de L d'indices $1$, $2$ et $3$. Les deux listes occupent des emplacements distincts : modifier A ne modifie pas L.
- Proposition 2 (vraie) : la tranche L[1:4] contient les éléments d'indices $1$, $2$ et $3$, soit $4 - 1 = 3$ éléments : $2$, $9$ et $4$.
- Proposition 3 (fausse) : c'est précisément le contraire ; A est une copie, donc A[i] = A[i] * 2 ne modifie que A.
- Proposition 4 (fausse) : si B = L, alors B et L désignent la même liste. Les instructions B.append(L[0]) et B[2] = 0 modifieraient alors L elle-même : L deviendrait $[7, 2, 0, 4, 2, 8, 5, 7]$. Il faut donc bien utiliser L[:] pour travailler sur une copie.
- Proposition 5 (vraie) : les indices négatifs comptent depuis la fin. L[-1] vaut $5$ (dernier élément) et L[-2] vaut $8$ (avant-dernier élément).

Les propositions vraies sont donc les propositions 1, 2 et 5.`,
          skills: ["Tranches", "Référence et copie", "Indices négatifs"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout entier $n \geqslant 1$, exprimer en fonction de $n$ la somme des éléments de la liste construite par compréhension [2 * k for k in range(n)].`,
          answer: { type: "expression", expected: "n*(n-1)", variable: "n" },
          points: 2.25,
          solution: r`La liste en compréhension [2 * k for k in range(n)] parcourt les entiers $k$ de $0$ à $n - 1$ et contient donc les $n$ termes
$$0,\; 2,\; 4,\; \ldots,\; 2(n - 1).$$
La somme de ses éléments vaut
$$S_n = 0 + 2 + 4 + \cdots + 2(n - 1) = 2 \times \bigl(0 + 1 + 2 + \cdots + (n - 1)\bigr).$$
Or la somme des entiers de $0$ à $n - 1$ est
$$0 + 1 + \cdots + (n - 1) = \frac{n(n - 1)}{2}.$$
En multipliant par $2$, on obtient
$$S_n = 2 \times \frac{n(n - 1)}{2} = n(n - 1).$$
Contrôle pour $n = 4$ : la liste est $[0, 2, 4, 6]$, de somme $12$, et $n(n - 1) = 4 \times 3 = 12$.
L'expression demandée est donc $n(n - 1)$.`,
          skills: ["Compréhension de liste", "Somme des entiers", "Expression algébrique"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Fonctions, portée et valeur de retour
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Fonctions, portée et valeur de retour",
      statement: r`On considère le programme Python suivant, dans lequel a est une variable définie dans le programme principal.

**Programme**
- Niveau 0 : **a = 5**
- Niveau 0 : **def** f(x) :
- Niveau 1 : **a = x + 1**
- Niveau 1 : **return** a * 2
- Niveau 0 : **def** g(x) :
- Niveau 1 : **return** f(x) + a
- Niveau 0 : **def** affiche(n) :
- Niveau 1 : **s = 0**
- Niveau 1 : **for** k in range(1, n + 1) :
- Niveau 2 : **s = s + k**
- Niveau 1 : **print(s)**

On rappelle que print(s) affiche la valeur de s sans renvoyer de valeur utile : une fonction qui se termine par print(s) sans instruction return renvoie None.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer la valeur renvoyée par l'appel g(3).`,
          answer: { type: "numeric", value: 13, tolerance: 0 },
          points: 1.75,
          solution: r`Évaluons d'abord l'appel f(3). Dans le corps de f, l'affectation a = x + 1 crée une variable locale a, distincte de la variable globale a du programme principal. Pour $x = 3$ :
$$a = 3 + 1 = 4, \qquad f(3) = 4 \times 2 = 8.$$
La variable globale a reste égale à $5$ : la modification de a dans f n'a aucun effet à l'extérieur de la fonction.
L'appel g(3) renvoie alors
$$f(3) + a = 8 + 5 = 13.$$
Attention au piège : si l'on croyait que a a été modifiée globalement, on calculerait $8 + 4 = 12$, ce qui est faux.
La valeur renvoyée par g(3) est donc $13$.`,
          skills: ["Fonctions", "Portée locale", "Trace d'exécution"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Que fait exactement l'appel affiche(4) : que vaut la valeur affichée et quelle est la valeur renvoyée par la fonction ?`,
          options: [
            r`Elle affiche $10$ et renvoie la valeur $10$.`,
            r`Elle affiche $10$ et renvoie None.`,
            r`Elle n'affiche rien et renvoie $10$.`,
            r`Elle affiche $4$ et renvoie None.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Déroulons la boucle for de affiche(4). La variable s est initialisée à $0$ puis reçoit successivement :
$$s = 0 + 1 = 1, \quad s = 1 + 2 = 3, \quad s = 3 + 3 = 6, \quad s = 6 + 4 = 10.$$
L'instruction print(s) affiche donc $10$ dans la console.
En revanche, print(s) n'est pas une instruction return : après l'affichage, la fonction arrive à la fin de son corps sans avoir renvoyé de valeur, donc Python renvoie None. Une fonction qui affiche n'est pas une fonction qui renvoie : afficher sert à communiquer avec l'utilisateur, renvoyer sert à fournir un résultat réutilisable dans un calcul.
La bonne réponse est donc la deuxième proposition : elle affiche $10$ et renvoie None.`,
          skills: ["Fonctions", "print et return", "Boucle for"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Cocher toutes les propositions vraies concernant ce programme.`,
          options: [
            r`La variable a affectée dans f est une variable locale à la fonction f.`,
            r`Après l'appel g(3), la variable globale a vaut toujours $5$.`,
            r`L'appel affiche(4) renvoie $10$.`,
            r`Si l'on remplace print(s) par return s dans affiche, alors affiche(4) renvoie $10$.`,
            r`L'expression f(0) + a vaut $7$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 1.75,
          solution: r`Reprenons chaque proposition.

- Proposition 1 (vraie) : toute variable affectée dans le corps d'une fonction est locale à cette fonction, sauf déclaration globale explicite. La variable a de f est donc une variable locale qui masque la variable globale a pendant l'exécution de f.
- Proposition 2 (vraie) : l'appel g(3) appelle f(3), qui modifie sa variable locale a puis renvoie $8$. La variable globale a n'est jamais modifiée et vaut encore $5$ après l'appel.
- Proposition 3 (fausse) : affiche(4) exécute print(s) puis se termine sans return ; sa valeur de retour est None, et non $10$.
- Proposition 4 (vraie) : avec return s à la place de print(s), la fonction interrompt son exécution et renvoie la valeur courante de s, soit $1 + 2 + 3 + 4 = 10$. Elle n'affiche alors plus rien, mais elle renvoie bien $10$.
- Proposition 5 (vraie) : f(0) utilise $x = 0$, donc calcule localement $a = 0 + 1 = 1$ puis renvoie $1 \times 2 = 2$. La variable globale a vaut toujours $5$, donc $f(0) + a = 2 + 5 = 7$.

Les propositions vraies sont donc les propositions 1, 2, 4 et 5.`,
          skills: ["Portée des variables", "print et return", "Fonctions"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Suite arithmético-géométrique et seuil
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Suite arithmético-géométrique et seuil",
      statement: r`On considère la suite $(u_n)$ définie par $u_0 = 4$ et, pour tout entier naturel $n$,
$$u_{n+1} = 3u_n - 5.$$
Voici une fonction Python utilisée pour déterminer le premier terme de cette suite strictement supérieur à un réel $M$.

**Fonction seuil**
- Niveau 0 : **def** seuil(M) :
- Niveau 1 : **u = 4**
- Niveau 1 : **n = 0**
- Niveau 1 : **while** u <= M :
- Niveau 2 : **u = 3 * u - 5**
- Niveau 2 : **n = n + 1**
- Niveau 1 : **return** n, u

La fonction renvoie le couple formé du rang $n$ et du terme $u_n$ obtenus à la sortie de la boucle.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Lors de l'appel seuil(500), calculer le couple $(n, u)$ renvoyé, puis donner la valeur de $n$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.75,
          solution: r`Déroulons la boucle while pour $M = 500$. On reste dans la boucle tant que $u \leqslant 500$.

| tour | u avant | u après $3u - 5$ | n |
|---|---|---|---|
| 1 | 4 | 7 | 1 |
| 2 | 7 | 16 | 2 |
| 3 | 16 | 43 | 3 |
| 4 | 43 | 124 | 4 |
| 5 | 124 | 367 | 5 |
| 6 | 367 | 1096 | 6 |

Au début du septième passage, $u = 1096 > 500$ : la condition $u \leqslant 500$ est fausse et la boucle s'arrête. La fonction renvoie donc le couple $(6, 1096)$.
On vérifie que $u_5 = 367 \leqslant 500 < 1096 = u_6$ : le rang demandé est bien $n = 6$.`,
          skills: ["Boucle while", "Suite récurrente", "Trace d'exécution"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que la suite $(v_n)$ définie par $v_n = u_n - \dfrac{5}{2}$ est géométrique, puis exprimer $u_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "(3^(n+1)+5)/2", variable: "n" },
          points: 2.25,
          solution: r`Calculons $v_{n+1}$ en fonction de $v_n$ :
$$v_{n+1} = u_{n+1} - \frac{5}{2} = (3u_n - 5) - \frac{5}{2} = 3u_n - \frac{15}{2} = 3\left(u_n - \frac{5}{2}\right) = 3v_n.$$
La suite $(v_n)$ est donc géométrique de raison $3$ et de premier terme
$$v_0 = u_0 - \frac{5}{2} = 4 - \frac{5}{2} = \frac{3}{2}.$$
Ainsi, pour tout entier naturel $n$,
$$v_n = v_0 \times 3^n = \frac{3}{2} \times 3^n = \frac{3^{n+1}}{2}.$$
Comme $u_n = v_n + \dfrac{5}{2}$, on obtient
$$u_n = \frac{3^{n+1}}{2} + \frac{5}{2} = \frac{3^{n+1} + 5}{2}.$$
Contrôle : $u_0 = (3 + 5)/2 = 4$, $u_1 = (9 + 5)/2 = 7$ et $u_6 = (3^7 + 5)/2 = (2187 + 5)/2 = 1096$, ce qui est cohérent avec la question 8. L'expression demandée est donc $\dfrac{3^{n+1} + 5}{2}$.`,
          skills: ["Suite auxiliaire géométrique", "Terme général", "Expression algébrique"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Combien de tours de boucle la fonction seuil(1000) effectue-t-elle ?`,
          options: [r`$5$ tours`, r`$6$ tours`, r`$7$ tours`, r`$8$ tours`],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`La boucle s'arrête dès que $u_n > 1000$. D'après la question 9, $u_n = \dfrac{3^{n+1} + 5}{2}$. Calculons les termes utiles :
$$u_4 = 124, \qquad u_5 = 3 \times 124 - 5 = 367, \qquad u_6 = 3 \times 367 - 5 = 1096.$$
Ainsi $u_5 = 367 \leqslant 1000 < 1096 = u_6$.
Chaque tour fait passer du terme $u_k$ au terme $u_{k+1}$ et augmente $n$ de $1$. Pour passer de $u_0$ à $u_6$, il faut donc effectuer $6$ tours de boucle ; au contrôle suivant, $u = 1096 > 1000$ et la boucle s'arrête.
La fonction renvoie le couple $(6, 1096)$. La bonne réponse est la deuxième proposition : $6$ tours.`,
          skills: ["Boucle while", "Seuil", "Suite croissante"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Cocher toutes les propositions vraies concernant la suite $(u_n)$ et la fonction seuil.`,
          options: [
            r`Pour tout entier naturel $n$, $u_n = \dfrac{3^{n+1} + 5}{2}$.`,
            r`La suite $(u_n)$ est strictement croissante.`,
            r`Pour tout réel $M \geqslant 4$, la boucle de la fonction seuil s'arrête.`,
            r`La fonction seuil(4) renvoie le couple $(0, 4)$.`,
            r`Pour $M \geqslant 4$, à la sortie de la boucle, $u$ est le premier terme de la suite strictement supérieur à $M$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2.5,
          solution: r`Examinons chaque proposition.

- Proposition 1 (vraie) : c'est le résultat de la question 9.
- Proposition 2 (vraie) : pour tout entier naturel $n$,
$$u_{n+1} - u_n = (3u_n - 5) - u_n = 2u_n - 5.$$
Or $u_0 = 4$ et la formule $u_n = (3^{n+1} + 5)/2$ montre que $u_n \geqslant u_0 = 4$ pour tout $n$ (la suite est croissante, ce qu'on peut aussi vérifier par récurrence). Ainsi $2u_n - 5 \geqslant 2 \times 4 - 5 = 3 > 0$, donc $u_{n+1} > u_n$ : la suite est strictement croissante.
- Proposition 3 (vraie) : la suite est strictement croissante et $u_n = (3^{n+1} + 5)/2$ tend vers $+\infty$ quand $n$ tend vers $+\infty$ (car $3^{n+1} \to +\infty$). Elle n'est donc pas majorée. Pour tout $M \geqslant 4 = u_0$, il existe un rang $n$ tel que $u_n > M$, donc la boucle s'arrête.
- Proposition 4 (fausse) : pour $M = 4$, la condition initiale $u \leqslant M$ s'écrit $4 \leqslant 4$, qui est vraie. La boucle s'exécute donc une fois : $u$ devient $3 \times 4 - 5 = 7$ et $n$ devient $1$. La fonction renvoie $(1, 7)$ et non $(0, 4)$.
- Proposition 5 (vraie) : la boucle s'arrête au premier rang où la condition $u \leqslant M$ devient fausse, c'est-à-dire $u > M$. Comme la suite est strictement croissante, tous les termes précédents sont strictement inférieurs à ce terme et donc $\leqslant M$ (le dernier terme avant la sortie était encore $\leqslant M$). Ainsi $u$ est bien le premier terme strictement supérieur à $M$.

Les propositions vraies sont donc les propositions 1, 2, 3 et 5.`,
          skills: ["Suite croissante", "Terminaison", "Invariant de boucle"],
        },
      ],
    },
  ],
};

export default exam;
