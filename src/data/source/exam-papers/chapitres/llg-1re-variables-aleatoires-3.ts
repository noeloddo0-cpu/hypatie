import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Variables aléatoires n°3.
 * Épreuve équilibrée en quatre exercices de 5 points (13 questions) : somme de
 * deux jetons numérotés, loterie et gain net, variable affine et écart type,
 * nombre de piles avec trois pièces truquées et expression en fonction de p.
 */
const exam: Exam = {
  id: "llg-1re-variables-aleatoires-3",
  levelId: "premiere",
  chapterId: "1re-variables-aleatoires",
  title: "Devoir type LLG / Henry-IV — Variables aléatoires (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Épreuve équilibrée en quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : somme de deux jetons numérotés, loterie et gain net, transformation affine et écart type, répétition indépendante avec pièce truquée et expression littérale. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Variables aléatoires",
    "Espérance",
    "Variance",
    "Jeu équitable",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Somme de deux jetons numérotés
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Somme de deux jetons numérotés",
      statement: r`Un sac contient cinq jetons portant respectivement les numéros $-2$, $-1$, $0$, $1$ et $2$, indiscernables au toucher. On tire simultanément deux jetons du sac et on note $X$ la variable aléatoire égale à la somme des deux numéros tirés.

Il y a $\binom{5}{2} = 10$ paires de jetons possibles, toutes équiprobables.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la probabilité $P(X = 0)$ ?`,
          options: [
            r`$\dfrac{1}{10}$`,
            r`$\dfrac{1}{5}$`,
            r`$\dfrac{3}{10}$`,
            r`$\dfrac{2}{5}$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`La somme des deux numéros est nulle si et seulement si les deux jetons portent des numéros opposés. Les paires favorables sont
$$\{-2\,;2\} \qquad\text{et}\qquad \{-1\,;1\}.$$
Il y a donc $2$ paires favorables sur $10$ paires équiprobables, d'où
$$P(X = 0) = \frac{2}{10} = \frac{1}{5}.$$
La bonne réponse est donc la deuxième proposition : $P(X = 0) = \dfrac{1}{5}$.

Pour vérifier, listons les sommes obtenues :
$$\{-2,-1\}\mapsto -3,\quad \{-2,0\}\mapsto -2,\quad \{-2,1\}\mapsto -1,\quad \{-2,2\}\mapsto 0,$$
$$\{-1,0\}\mapsto -1,\quad \{-1,1\}\mapsto 0,\quad \{-1,2\}\mapsto 1,$$
$$\{0,1\}\mapsto 1,\quad \{0,2\}\mapsto 2,\quad \{1,2\}\mapsto 3.$$
On retrouve bien deux paires de somme nulle.`,
          skills: ["Loi de probabilité", "Équiprobabilité", "Dénombrement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'espérance $E(X)$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`À partir de la liste des $10$ paires, la loi de $X$ est :
$$P(X = -3) = P(X = 3) = \frac{1}{10}, \quad P(X = -2) = P(X = 2) = \frac{1}{10},$$
$$P(X = -1) = P(X = 1) = \frac{2}{10}, \quad P(X = 0) = \frac{2}{10}.$$
Calculons l'espérance en regroupant les termes opposés :
$$E(X) = \sum_{k=1}^{3} \left( (-k)\times P(X = -k) + k\times P(X = k) \right) + 0\times P(X = 0).$$
Or, pour chaque $k \in \{1\,;2\,;3\}$, on a $P(X = -k) = P(X = k)$ : la loi de $X$ est symétrique par rapport à $0$. Donc chaque parenthèse est nulle, et
$$E(X) = 0.$$
On peut le vérifier explicitement :
$$E(X) = \frac{-3 - 2 - 2 - 4 + 4 + 2 + 2 + 3}{10} = 0.$$
L'espérance demandée est donc $E(X) = 0$.`,
          skills: ["Espérance", "Loi de probabilité", "Symétrie"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la variance $V(X)$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 2,
          solution: r`Comme $E(X) = 0$, la formule de König-Huygens donne simplement
$$V(X) = E(X^2).$$
Calculons $E(X^2)$ à partir de la loi de $X$ :
$$E(X^2) = 9\times\frac{1}{10} + 4\times\frac{1}{10} + 1\times\frac{2}{10} + 0\times\frac{2}{10} + 1\times\frac{2}{10} + 4\times\frac{1}{10} + 9\times\frac{1}{10}.$$
Donc
$$E(X^2) = \frac{9 + 4 + 2 + 2 + 4 + 9}{10} = \frac{30}{10} = 3.$$
Ainsi,
$$V(X) = 3.$$
L'écart type vaut $\sigma(X) = \sqrt{3} \approx 1{,}732$.`,
          skills: ["Variance", "König-Huygens", "Espérance"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Loterie et gain net
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Loterie et gain net",
      statement: r`Une association organise une loterie. Elle met en vente $200$ billets, tous vendus au prix de $5$ € l'unité, et attribue les lots suivants :
- $1$ billet gagnant un lot de $500$ € ;
- $4$ billets gagnant chacun un lot de $50$ € ;
- $20$ billets gagnant chacun un lot de $10$ € ;
- les autres billets ne gagnent rien.

On achète un billet au hasard et on note $X$ la variable aléatoire égale au gain net, c'est-à-dire le montant du lot diminué du prix du billet.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'espérance $E(X)$ du gain net.`,
          answer: { type: "numeric", value: -0.5, tolerance: 0 },
          points: 1.75,
          solution: r`Le gain net vaut $500 - 5 = 495$ € pour le billet du gros lot, $50 - 5 = 45$ € pour chacun des $4$ billets à $50$ €, $10 - 5 = 5$ € pour chacun des $20$ billets à $10$ €, et $0 - 5 = -5$ € pour les $200 - 1 - 4 - 20 = 175$ billets perdants. Ainsi, la loi de $X$ est :

$$\begin{array}{c|cccc}
x_i & -5 & 5 & 45 & 495 \\ \hline
P(X = x_i) & \dfrac{175}{200} & \dfrac{20}{200} & \dfrac{4}{200} & \dfrac{1}{200}
\end{array}$$

Calculons l'espérance :
$$E(X) = (-5)\times\frac{175}{200} + 5\times\frac{20}{200} + 45\times\frac{4}{200} + 495\times\frac{1}{200}.$$
Or
$$(-5)\times 175 = -875, \qquad 5\times 20 = 100, \qquad 45\times 4 = 180, \qquad 495\times 1 = 495.$$
Donc
$$E(X) = \frac{-875 + 100 + 180 + 495}{200} = \frac{-100}{200} = -0{,}5.$$
L'espérance du gain net est donc
$$E(X) = -0{,}5 \text{ €}.$$
En moyenne, un joueur perd $0{,}50$ € par billet acheté.`,
          skills: ["Loi de probabilité", "Espérance", "Gain net"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On note $p$ le prix d'un billet. Les lots et leur nombre restant inchangés, montrer que l'espérance du gain net vaut $E(X) = 4{,}5 - p$, puis déterminer le prix d'équité de la loterie (valeur de $p$ pour laquelle $E(X) = 0$).`,
          answer: { type: "numeric", value: 4.5, tolerance: 0 },
          points: 1.75,
          solution: r`Calculons d'abord l'espérance du lot brut, c'est-à-dire sans tenir compte du prix du billet. Sur les $200$ billets, le montant total des lots est
$$1\times 500 + 4\times 50 + 20\times 10 = 500 + 200 + 200 = 900 \text{ €}.$$
L'espérance du lot brut est donc
$$\frac{900}{200} = 4{,}5 \text{ €}.$$
Comme le joueur paie $p$ € son billet, son gain net est le lot brut diminué de $p$. Par linéarité de l'espérance,
$$E(X) = 4{,}5 - p.$$
Le jeu est équitable lorsque $E(X) = 0$, c'est-à-dire
$$4{,}5 - p = 0 \iff p = 4{,}5.$$
Le prix d'équité de la loterie est donc
$$p = 4{,}5 \text{ €}.$$
On vérifie qu'avec $p = 5$ €, on retrouve $E(X) = 4{,}5 - 5 = -0{,}5$ €, ce qui est cohérent avec la question 1.`,
          skills: ["Linéarité de l'espérance", "Jeu équitable", "Équation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Avec un billet vendu $5$ €, quelle affirmation est vraie ?`,
          options: [
            r`Le jeu est défavorable au joueur car l'espérance du gain net est négative.`,
            r`Le jeu est équitable car le prix du billet est un nombre entier d'euros.`,
            r`L'espérance du gain net vaut $4{,}5$ €.`,
            r`Le joueur est certain de perdre de l'argent en achetant un billet.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après la question 1, avec un billet vendu $5$ €, l'espérance du gain net est
$$E(X) = -0{,}5 < 0.$$
Le jeu est donc défavorable au joueur : en moyenne, l'association encaisse $0{,}50$ € par billet vendu.

Examinons les affirmations :
- la première est vraie : $E(X) = -0{,}5 < 0$, le jeu est défavorable au joueur ;
- la deuxième est fausse : le jeu serait équitable pour un prix de $4{,}50$ €, et le caractère entier du prix n'a aucun rapport avec l'équité ;
- la troisième est fausse : $4{,}5$ € est l'espérance du lot brut, pas l'espérance du gain net (qui vaut $4{,}5 - 5 = -0{,}5$ €) ;
- la quatrième est fausse : certains billets sont gagnants (par exemple le billet du gros lot rapporte $495$ € net) ; l'espérance est une moyenne sur un grand nombre d'achats, pas une certitude.

La seule affirmation vraie est donc la première.`,
          skills: ["Espérance", "Interprétation", "Jeu équitable"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Variable affine et écart type
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Variable affine et écart type",
      statement: r`Un livreur reçoit des colis à livrer. La loi de probabilité du nombre $X$ de colis livrés par jour est la suivante :

$$\begin{array}{c|cccc}
x_i & 0 & 1 & 2 & 3 \\ \hline
P(X = x_i) & 0{,}1 & 0{,}3 & 0{,}4 & 0{,}2
\end{array}$$

La prime journalière $Y$ du livreur, en euros, est donnée par $Y = 2X + 15$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'espérance $E(X)$ du nombre de colis livrés.`,
          answer: { type: "numeric", value: 1.7 },
          points: 1.5,
          solution: r`Par définition de l'espérance,
$$E(X) = 0\times 0{,}1 + 1\times 0{,}3 + 2\times 0{,}4 + 3\times 0{,}2 = 0 + 0{,}3 + 0{,}8 + 0{,}6 = 1{,}7.$$
Ainsi,
$$E(X) = 1{,}7.$$
Le livreur livre en moyenne $1{,}7$ colis par jour. On vérifie que la somme des probabilités vaut bien $0{,}1 + 0{,}3 + 0{,}4 + 0{,}2 = 1$.`,
          skills: ["Espérance", "Loi de probabilité", "Calcul décimal"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance $V(X)$ du nombre de colis livrés.`,
          answer: { type: "numeric", value: 0.81 },
          points: 1.5,
          solution: r`Commençons par calculer $E(X^2)$ :
$$E(X^2) = 0^2\times 0{,}1 + 1^2\times 0{,}3 + 2^2\times 0{,}4 + 3^2\times 0{,}2 = 0{,}3 + 1{,}6 + 1{,}8 = 3{,}7.$$
D'après la formule de König-Huygens,
$$V(X) = E(X^2) - (E(X))^2 = 3{,}7 - 1{,}7^2.$$
Or
$$1{,}7^2 = 2{,}89,$$
donc
$$V(X) = 3{,}7 - 2{,}89 = 0{,}81.$$
La variance de $X$ vaut donc
$$V(X) = 0{,}81.$$
L'écart type est $\sigma(X) = \sqrt{0{,}81} = 0{,}9$.`,
          skills: ["Variance", "König-Huygens", "Écart type"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'espérance $E(Y)$ et l'écart type $\sigma(Y)$ de la prime $Y = 2X + 15$. Quelle proposition donne le couple $(E(Y)\,;\sigma(Y))$ ?`,
          options: [
            r`$(18{,}4\,;\,1{,}8)$`,
            r`$(18{,}4\,;\,3{,}24)$`,
            r`$(15{,}4\,;\,1{,}8)$`,
            r`$(18{,}4\,;\,3{,}6)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Par linéarité de l'espérance,
$$E(Y) = E(2X + 15) = 2E(X) + 15 = 2\times 1{,}7 + 15 = 3{,}4 + 15 = 18{,}4.$$

Pour la variance, on utilise $V(aX + b) = a^2V(X)$ pour tous réels $a$ et $b$. Ici $a = 2$ et $b = 15$, donc
$$V(Y) = 2^2\times V(X) = 4\times 0{,}81 = 3{,}24.$$
L'écart type est la racine carrée de la variance :
$$\sigma(Y) = \sqrt{V(Y)} = \sqrt{3{,}24} = 1{,}8.$$
On vérifie aussi que $\sigma(Y) = |2|\times\sigma(X) = 2\times 0{,}9 = 1{,}8$.

Le couple demandé est donc
$$(E(Y)\,;\sigma(Y)) = (18{,}4\,;\,1{,}8).$$
La bonne réponse est la première proposition. Les autres propositions correspondent à des erreurs classiques : prendre la variance pour l'écart type ($3{,}24$), oublier d'ajouter $15$ dans l'espérance ($15{,}4$), ou confondre $\sigma(2X+15)$ avec $2\sigma(X) + 15$ ($3{,}6$).`,
          skills: ["Linéarité de l'espérance", "Variance", "Écart type", "Transformation affine"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Pièce truquée et répétition indépendante
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Pièce truquée et répétition indépendante",
      statement: r`On dispose d'une pièce de monnaie déséquilibrée telle que, à chaque lancer, la probabilité d'obtenir « pile » soit égale à $p = \dfrac{1}{3}$. On lance trois fois de suite cette pièce, de façon indépendante, et on note $X$ la variable aléatoire égale au nombre de « pile » obtenus.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $P(X = 1)$, probabilité d'obtenir exactement un « pile » lors des trois lancers.`,
          answer: { type: "numeric", value: 4 / 9 },
          points: 1.25,
          solution: r`Obtenir exactement un « pile » signifie que l'un des trois lancers donne « pile » et que les deux autres donnent « face ». Les trois scénarios possibles sont PFF, FPF et FFP.

Pour chaque lancer, la probabilité d'obtenir « pile » est $p = \dfrac{1}{3}$ et celle d'obtenir « face » est $1 - p = \dfrac{2}{3}$. Les lancers étant indépendants, chacun des trois scénarios a pour probabilité
$$p(1-p)^2 = \frac{1}{3}\times\left(\frac{2}{3}\right)^2 = \frac{1}{3}\times\frac{4}{9} = \frac{4}{27}.$$
Ces trois scénarios sont incompatibles, donc
$$P(X = 1) = 3\times\frac{4}{27} = \frac{12}{27} = \frac{4}{9}.$$
La probabilité demandée est donc $P(X = 1) = \dfrac{4}{9}$.`,
          skills: ["Répétition indépendante", "Dénombrement", "Événements incompatibles"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose maintenant que la probabilité d'obtenir « pile » à chaque lancer est un réel $p \in [0\,;1]$, les trois lancers restant indépendants. Exprimer $P(X = 1)$ en fonction de $p$.`,
          answer: { type: "expression", expected: "3*p*(1-p)^2", variable: "p" },
          points: 1.5,
          solution: r`Comme à la question précédente, l'événement $\{X = 1\}$ est réalisé par les trois scénarios PFF, FPF et FFP, incompatibles et de même probabilité $p(1-p)^2$. Donc, pour tout réel $p\in[0\,;1]$,
$$P(X = 1) = 3p(1-p)^2.$$
L'expression demandée en fonction de $p$ est donc
$$3p(1-p)^2.$$
On vérifie que pour $p = \dfrac{1}{3}$,
$$3\times\frac{1}{3}\times\left(\frac{2}{3}\right)^2 = \frac{4}{9},$$
ce qui est cohérent avec la question 1. On peut aussi développer :
$$3p(1-p)^2 = 3p - 6p^2 + 3p^3.$$`,
          skills: ["Expression littérale", "Répétition indépendante", "Indépendance"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On revient à $p = \dfrac{1}{3}$. Calculer l'espérance $E(X)$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1,
          solution: r`Établissons la loi de $X$. Pour $k \in \{0\,;1\,;2\,;3\}$, le nombre de scénarios comportant exactement $k$ fois « pile » est respectivement $1$, $3$, $3$ et $1$, et chaque scénario a pour probabilité $\left(\dfrac{1}{3}\right)^k\left(\dfrac{2}{3}\right)^{3-k}$. Donc
$$P(X = 0) = \left(\frac{2}{3}\right)^3 = \frac{8}{27}, \qquad P(X = 1) = 3\times\frac{1}{3}\times\left(\frac{2}{3}\right)^2 = \frac{12}{27},$$
$$P(X = 2) = 3\times\left(\frac{1}{3}\right)^2\times\frac{2}{3} = \frac{6}{27}, \qquad P(X = 3) = \left(\frac{1}{3}\right)^3 = \frac{1}{27}.$$
On vérifie que $\dfrac{8+12+6+1}{27} = \dfrac{27}{27} = 1$. Calculons l'espérance :
$$E(X) = 0\times\frac{8}{27} + 1\times\frac{12}{27} + 2\times\frac{6}{27} + 3\times\frac{1}{27} = \frac{12 + 12 + 3}{27} = \frac{27}{27} = 1.$$
Ainsi,
$$E(X) = 1.$$
On pouvait aussi remarquer que $X$ est la somme de trois variables de Bernoulli de paramètre $\dfrac{1}{3}$, donc $E(X) = 3\times\dfrac{1}{3} = 1$.`,
          skills: ["Loi de probabilité", "Espérance", "Répétition indépendante"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Toujours avec $p = \dfrac{1}{3}$, calculer la variance $V(X)$.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.25,
          solution: r`Calculons $E(X^2)$ à partir de la loi obtenue à la question précédente :
$$E(X^2) = 0^2\times\frac{8}{27} + 1^2\times\frac{12}{27} + 2^2\times\frac{6}{27} + 3^2\times\frac{1}{27} = \frac{12 + 24 + 9}{27} = \frac{45}{27} = \frac{5}{3}.$$
D'après la formule de König-Huygens, comme $E(X) = 1$,
$$V(X) = E(X^2) - (E(X))^2 = \frac{5}{3} - 1^2 = \frac{5}{3} - \frac{3}{3} = \frac{2}{3}.$$
La variance de $X$ vaut donc
$$V(X) = \frac{2}{3}.$$
L'écart type vaut $\sigma(X) = \sqrt{\dfrac{2}{3}} = \dfrac{\sqrt{6}}{3} \approx 0{,}816$.`,
          skills: ["Variance", "König-Huygens", "Loi de probabilité"],
        },
      ],
    },
  ],
};

export default exam;
