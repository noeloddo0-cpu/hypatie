import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Chaînes de Markov et marches aléatoires n°5.
 * Trois exercices de difficulté progressive : bit mémoire à deux états et paramètres
 * (état stable, convergence, majoration), palet symétrique sur trois cases (récurrence
 * et suites extraites), marche biaisée avec sites absorbants (analyse au premier pas
 * et généralisation à un paramètre).
 */
const exam: Exam = {
  id: "llg-exp-markov-5",
  levelId: "expertes",
  chapterId: "exp-markov",
  title: "Devoir type LLG / Henry-IV — Chaînes de Markov et marches aléatoires (Expertes) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : chaîne paramétrée à deux états et majoration de l'erreur, chaîne symétrique à trois états et suites extraites, marche biaisée avec analyse au premier pas et prolongement paramétré. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Chaînes de Markov",
    "Marches aléatoires",
    "Analyse au premier pas",
    "Majoration",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un bit mémoire entre deux états",
      statement: r`Un bit informatique peut prendre deux valeurs, $0$ ou $1$. À chaque cycle d'horloge, son état évolue de la façon suivante :
- s'il vaut $0$, il reste à $0$ avec la probabilité $1 - a$ et bascule à $1$ avec la probabilité $a$ ;
- s'il vaut $1$, il reste à $1$ avec la probabilité $1 - b$ et bascule à $0$ avec la probabilité $b$,

où $a$ et $b$ sont deux nombres réels fixés tels que $0 < a < 1$ et $0 < b < 1$.

Pour tout entier naturel $n$, on note $p_n$ la probabilité que le bit vaille $0$ après $n$ cycles. À l'instant initial, le bit vaut $0$, donc $p_0 = 1$. On note $M$ la matrice de transition de cette chaîne de Markov, lignes et colonnes rangées dans l'ordre $0$, $1$, et $\pi = (\pi_0\ ;\ \pi_1)$ son état stable.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre matrices lignes suivantes, laquelle est l'état stable $\pi = (\pi_0\ ;\ \pi_1)$ de cette chaîne de Markov pour tous $a,b \in ]0\,;\,1[$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\pi = \left(\dfrac{b}{a+b}\ ;\ \dfrac{a}{a+b}\right)$`,
            r`$\pi = \left(\dfrac{a}{a+b}\ ;\ \dfrac{b}{a+b}\right)$`,
            r`$\pi = \left(\dfrac{1}{2}\ ;\ \dfrac{1}{2}\right)$`,
            r`$\pi = \left(\dfrac{1-a}{2-a-b}\ ;\ \dfrac{1-b}{2-a-b}\right)$`,
          ],
          points: 1.25,
          solution: r`La matrice de transition, lignes et colonnes rangées dans l'ordre $0$, $1$, est
$$ M = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}. $$
Un état stable $\pi = (\pi_0\ ;\ \pi_1)$ vérifie $\pi M = \pi$ et $\pi_0 + \pi_1 = 1$. La première coordonnée de $\pi M$ vaut $(1-a)\pi_0 + b\pi_1$, donc
$$ (1-a)\pi_0 + b\pi_1 = \pi_0 \iff b\pi_1 = a\pi_0. $$
Comme $a > 0$ et $b > 0$, cette condition s'écrit $\pi_0 = \frac{b}{a}\pi_1$ : les deux composantes sont dans le rapport $b : a$. Avec $\pi_0 + \pi_1 = 1$, on obtient
$$ \dfrac{b}{a}\pi_1 + \pi_1 = 1 \iff \dfrac{a+b}{a}\pi_1 = 1 \iff \pi_1 = \dfrac{a}{a+b}, $$
puis $\pi_0 = 1 - \frac{a}{a+b} = \frac{b}{a+b}$. Ainsi
$$ \pi = \left(\dfrac{b}{a+b}\ ;\ \dfrac{a}{a+b}\right). $$
Vérifions la seconde coordonnée : $a\pi_0 + (1-b)\pi_1 = \pi_1$ équivaut à $a\pi_0 = b\pi_1$, la même condition. Les propositions 2 et 3 ne coïncident avec cette expression que dans le cas particulier $a = b$ : par exemple, pour $a = \frac{2}{3}$ et $b = \frac{1}{4}$, la proposition 2 donne $\left(\frac{8}{11}\ ;\ \frac{3}{11}\right)$ et la proposition 3 donne $\left(\frac{1}{2}\ ;\ \frac{1}{2}\right)$, alors que $\pi = \left(\frac{3}{11}\ ;\ \frac{8}{11}\right)$. Enfin, la proposition 4 ne vérifie la condition $a\pi_0 = b\pi_1$ que si $a = b$ ou $a + b = 1$ : en effet, elle conduit à $a(1-a) = b(1-b)$, soit $(a-b)(1-a-b) = 0$ ; pour $a = \frac{2}{3}$ et $b = \frac{1}{4}$, elle donne $\left(\frac{4}{13}\ ;\ \frac{9}{13}\right)$, qui diffère de $\pi = \left(\frac{3}{11}\ ;\ \frac{8}{11}\right)$. La seule proposition correcte est donc la première.`,
          skills: ["Chaînes de Markov", "État stable", "Matrice de transition", "Paramètre"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On fixe désormais $a = \dfrac{2}{3}$ et $b = \dfrac{1}{4}$. Calculer $p_1$ et $p_2$, et donner la valeur exacte de la probabilité que le bit vaille $0$ après deux cycles.`,
          answer: { type: "numeric", value: 5 / 18 },
          points: 1.25,
          solution: r`Pour ces valeurs, la matrice de transition est
$$ M = \begin{pmatrix} \dfrac{1}{3} & \dfrac{2}{3} \\[4pt] \dfrac{1}{4} & \dfrac{3}{4} \end{pmatrix}. $$
La probabilité que le bit vaille $0$ après $n+1$ cycles s'obtient par la formule des probabilités totales :
$$ p_{n+1} = (1-a)p_n + b(1-p_n) = b + (1-a-b)p_n. $$
Ici $1 - a - b = 1 - \frac{2}{3} - \frac{1}{4} = \frac{1}{12}$, donc
$$ p_{n+1} = \dfrac{1}{4} + \dfrac{1}{12}p_n. $$
Partant de $p_0 = 1$, on obtient
$$ p_1 = \dfrac{1}{4} + \dfrac{1}{12} = \dfrac{3}{12} + \dfrac{1}{12} = \dfrac{4}{12} = \dfrac{1}{3}, $$
ce qui est cohérent avec le fait que le bit, partant de $0$, reste à $0$ avec la probabilité $1 - a = \frac{1}{3}$. Puis
$$ p_2 = \dfrac{1}{4} + \dfrac{1}{12} \times \dfrac{1}{3} = \dfrac{1}{4} + \dfrac{1}{36} = \dfrac{9}{36} + \dfrac{1}{36} = \dfrac{10}{36} = \dfrac{5}{18}. $$
On peut aussi calculer directement $p_2 = \frac{1}{3} \times \frac{1}{3} + \frac{1}{4} \times \frac{2}{3} = \frac{1}{9} + \frac{1}{6} = \frac{2}{18} + \frac{3}{18} = \frac{5}{18}$. La probabilité demandée est donc $\frac{5}{18}$.`,
          skills: ["Chaînes de Markov", "Probabilités totales", "Suite arithmético-géométrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Toujours avec $a = \dfrac{2}{3}$ et $b = \dfrac{1}{4}$, exprimer $p_n$ en fonction de $n$ pour tout entier naturel $n$.`,
          answer: { type: "expression", expected: "3/11+(8/11)*(1/12)^n", variable: "n" },
          points: 1.75,
          solution: r`La question 2 a établi que, pour tout entier naturel $n$,
$$ p_{n+1} = \dfrac{1}{12}p_n + \dfrac{1}{4}. $$
La suite $(p_n)$ est arithmético-géométrique. Cherchons son point fixe $\ell$ :
$$ \ell = \dfrac{1}{12}\ell + \dfrac{1}{4} \iff \dfrac{11}{12}\ell = \dfrac{1}{4} \iff \ell = \dfrac{1}{4} \times \dfrac{12}{11} = \dfrac{3}{11}. $$
Posons $u_n = p_n - \frac{3}{11}$. En retranchant l'égalité $\frac{3}{11} = \frac{1}{12} \times \frac{3}{11} + \frac{1}{4}$ de la relation de récurrence, on obtient
$$ u_{n+1} = p_{n+1} - \dfrac{3}{11} = \dfrac{1}{12}\left(p_n - \dfrac{3}{11}\right) = \dfrac{1}{12}u_n. $$
La suite $(u_n)$ est donc géométrique de raison $\frac{1}{12}$ et de premier terme
$$ u_0 = p_0 - \dfrac{3}{11} = 1 - \dfrac{3}{11} = \dfrac{8}{11}. $$
Ainsi, pour tout entier naturel $n$,
$$ u_n = \dfrac{8}{11}\left(\dfrac{1}{12}\right)^n, \qquad \text{d'où} \qquad p_n = \dfrac{3}{11} + \dfrac{8}{11}\left(\dfrac{1}{12}\right)^n. $$
Contrôlons les premiers termes : $p_0 = \frac{3}{11} + \frac{8}{11} = 1$, $p_1 = \frac{3}{11} + \frac{8}{132} = \frac{36+8}{132} = \frac{1}{3}$ et $p_2 = \frac{3}{11} + \frac{8}{11 \times 144} = \frac{3}{11} + \frac{1}{198} = \frac{55}{198} = \frac{5}{18}$, en accord avec la question 2. L'expression demandée est donc $p_n = \frac{3}{11} + \frac{8}{11}\left(\frac{1}{12}\right)^n$.`,
          skills: ["Chaînes de Markov", "Suite arithmético-géométrique", "Expression littérale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On revient au cas général $a,b \in ]0\,;\,1[$ et l'on note $\pi_0 = \dfrac{b}{a+b}$ la probabilité de l'état $0$ dans l'état stable. Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [3] },
          options: [
            r`Si $a+b < 1$, la suite $(p_n)$ est croissante et converge vers $\pi_0$.`,
            r`Si $a+b > 1$, la suite $(p_n)$ est monotone et converge vers $\pi_0$.`,
            r`Si $a+b = 1$, alors $p_n = \pi_0$ pour tout entier naturel $n$.`,
            r`Pour tous $a,b \in ]0\,;\,1[$, la suite $(p_n)$ converge vers $\pi_0$, et elle est strictement décroissante lorsque $a+b < 1$.`,
          ],
          points: 1.5,
          solution: r`Reprenons la relation $p_{n+1} = b + (1-a-b)p_n$ et le point fixe $\pi_0 = \frac{b}{a+b}$. En posant $\lambda = 1 - a - b$, on a $p_{n+1} - \pi_0 = \lambda(p_n - \pi_0)$. Comme $p_0 = 1$, il vient, pour tout entier naturel $n$,
$$ p_n - \pi_0 = \lambda^n(1 - \pi_0) = \dfrac{a}{a+b}(1-a-b)^n. $$
Comme $a,b \in ]0\,;\,1[$, on a $0 < a+b < 2$, donc $-1 < \lambda < 1$, et en particulier $|\lambda| < 1$. Ainsi $\lambda^n \xrightarrow[n \to +\infty]{} 0$, donc $p_n \xrightarrow[n \to +\infty]{} \pi_0$ dans tous les cas.

**Affirmation 1 (fausse).** Si $a+b < 1$, alors $0 < \lambda < 1$. Comme $1 - \pi_0 = \frac{a}{a+b} > 0$, la suite $(p_n)$ converge vers $\pi_0$ par valeurs supérieures et elle est strictement décroissante (et non croissante). En effet,
$$ p_{n+1} - p_n = \dfrac{a}{a+b}\lambda^n(\lambda - 1) < 0. $$

**Affirmation 2 (fausse).** Si $a+b > 1$, alors $-1 < \lambda < 0$. Le facteur $\lambda^n$ change de signe à chaque étape : les termes $p_n - \pi_0$ sont alternativement positifs et négatifs. La suite n'est donc pas monotone, même si elle converge vers $\pi_0$.

**Affirmation 3 (fausse).** Si $a+b = 1$, alors $\lambda = 0$ et $p_n = \pi_0$ pour tout entier $n \geqslant 1$. En revanche, pour $n = 0$, $p_0 = 1$ tandis que $\pi_0 = \frac{b}{a+b} = b \in ]0\,;\,1[$, donc $p_0 \neq \pi_0$. L'égalité n'est pas vraie pour tout entier naturel $n$.

**Affirmation 4 (vraie).** Nous avons montré que $(p_n)$ converge vers $\pi_0$ pour tous $a,b \in ]0\,;\,1[$. Si $a+b < 1$, alors $0 < \lambda < 1$ et, pour tout $n$, $p_n - \pi_0 = \frac{a}{a+b}\lambda^n > 0$ avec $\lambda^{n+1} < \lambda^n$, donc $p_{n+1} < p_n$ : la suite est strictement décroissante.

La seule affirmation vraie est donc la quatrième.`,
          skills: ["Chaînes de Markov", "Convergence", "Suite géométrique", "Discussion de paramètres"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Parmi les cinq affirmations suivantes, quelles sont celles qui sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`Pour tous $a,b \in ]0\,;\,1[$ et toute distribution initiale $P_0 = (x_0\ ;\ 1-x_0)$ avec $x_0 \in [0\,;\,1]$, on a $\left|p_n - \pi_0\right| \leqslant |1-a-b|^n$ pour tout entier naturel $n$.`,
            r`Pour tous $a,b \in ]0\,;\,1[$, la suite $(p_n)$ issue de $p_0 = 1$ converge vers $\pi_0 = \dfrac{b}{a+b}$.`,
            r`Lorsque $a+b > 1$, les termes $p_n$ sont alternativement supérieurs et inférieurs à $\pi_0$.`,
            r`La convergence est d'autant plus rapide que $|1-a-b|$ est grand.`,
            r`Lorsque $a = b$, la suite $(p_n)$ est constante égale à $\dfrac{1}{2}$.`,
          ],
          points: 1.25,
          solution: r`Pour une distribution initiale quelconque $P_0 = (x_0\ ;\ 1-x_0)$, la probabilité de l'état $0$ vérifie encore $p_{n+1} = b + (1-a-b)p_n$, mais avec $p_0 = x_0$. Le calcul du point fixe reste inchangé : $\pi_0 = \frac{b}{a+b}$ et, pour tout entier naturel $n$,
$$ p_n - \pi_0 = (1-a-b)^n(x_0 - \pi_0). $$

**Affirmation 1 (vraie).** Comme $x_0 \in [0\,;\,1]$ et $\pi_0 \in ]0\,;\,1[$, on a $|x_0 - \pi_0| \leqslant 1$. En prenant les valeurs absolues dans l'égalité précédente, on obtient
$$ |p_n - \pi_0| = |1-a-b|^n |x_0 - \pi_0| \leqslant |1-a-b|^n. $$

**Affirmation 2 (vraie).** C'est le résultat de la question 4 : comme $|1-a-b| < 1$, la suite $(p_n)$ converge vers $\pi_0$ pour tous $a,b \in ]0\,;\,1[$.

**Affirmation 3 (vraie).** Si $a+b > 1$, alors $\lambda = 1-a-b \in ]-1\,;\,0[$. Pour $p_0 = 1$, on a $p_n - \pi_0 = \frac{a}{a+b}\lambda^n$. Le coefficient $\frac{a}{a+b}$ est strictement positif, tandis que $\lambda^n$ est positif pour $n$ pair et négatif pour $n$ impair. Donc $p_{2k} > \pi_0$ et $p_{2k+1} < \pi_0$ pour tout $k$.

**Affirmation 4 (fausse).** L'erreur vaut $|p_n - \pi_0| = \frac{a}{a+b}|1-a-b|^n$. Plus $|1-a-b|$ est petit, plus cette erreur diminue rapidement : la convergence est d'autant plus rapide que $|1-a-b|$ est proche de $0$, et non lorsqu'il est grand.

**Affirmation 5 (fausse).** Si $a = b$, alors $\pi_0 = \frac{a}{2a} = \frac{1}{2}$ et $1-a-b = 1-2a$, donc
$$ p_n = \dfrac{1}{2} + \dfrac{1}{2}(1-2a)^n. $$
En particulier $p_0 = 1 \neq \frac{1}{2}$ : la suite n'est pas constante égale à $\frac{1}{2}$ (elle ne l'est d'ailleurs pas davantage pour $a \neq \frac{1}{2}$).

Les affirmations vraies sont donc les affirmations 1, 2 et 3.`,
          skills: ["Chaînes de Markov", "Majoration", "Convergence", "État stable"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un palet sur trois cases alignées",
      statement: r`Un palet se déplace sur trois cases alignées notées $A$, $B$ et $C$. À chaque étape, il quitte la case où il se trouve et rejoint une case voisine ou reste sur place selon les règles suivantes :
- en $A$, il reste en $A$ avec la probabilité $\dfrac{1}{2}$ et passe en $B$ avec la probabilité $\dfrac{1}{2}$ ;
- en $B$, il passe en $A$ avec la probabilité $\dfrac{1}{2}$ et en $C$ avec la probabilité $\dfrac{1}{2}$ ;
- en $C$, il passe en $B$ avec la probabilité $\dfrac{1}{2}$ et reste en $C$ avec la probabilité $\dfrac{1}{2}$.

Pour tout entier naturel $n$, on note $X_n$ la case occupée après $n$ étapes et $P_n = \bigl(a_n\ \ b_n\ \ c_n\bigr)$ la loi de $X_n$, avec $a_n = \mathbb{P}(X_n = A)$, $b_n = \mathbb{P}(X_n = B)$ et $c_n = \mathbb{P}(X_n = C)$. On note $T$ la matrice de transition de cette chaîne de Markov, lignes et colonnes rangées dans l'ordre $A$, $B$, $C$. À l'instant $0$, le palet est en $B$, donc $P_0 = (0\ \ 1\ \ 0)$.`,
      questions: [
        {
          id: "6",
          label: "6.",
          prompt: r`Écrire la matrice $T$. Vérifier qu'elle est doublement stochastique et déterminer son unique état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$. Quelle est la valeur de $\pi_A$ ?`,
          answer: { type: "numeric", value: 1 / 3 },
          points: 1.25,
          solution: r`En lisant les règles de déplacement, on obtient
$$ T = \begin{pmatrix} \dfrac{1}{2} & \dfrac{1}{2} & 0 \\[4pt] \dfrac{1}{2} & 0 & \dfrac{1}{2} \\[4pt] 0 & \dfrac{1}{2} & \dfrac{1}{2} \end{pmatrix}. $$
Chaque ligne a pour somme $1$, donc $T$ est une matrice stochastique. Elle est de plus symétrique ($T_{i,j} = T_{j,i}$ pour tous $i,j$), ce qui entraîne que la somme de chaque colonne vaut également $1$ : $T$ est doublement stochastique.

Cherchons un état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ vérifiant $\pi T = \pi$ et $\pi_A + \pi_B + \pi_C = 1$. Les équations coordonnée par coordonnée s'écrivent :
$$ \begin{cases} \dfrac{1}{2}\pi_A + \dfrac{1}{2}\pi_B = \pi_A \\[4pt] \dfrac{1}{2}\pi_A + \dfrac{1}{2}\pi_C = \pi_B \\[4pt] \dfrac{1}{2}\pi_B + \dfrac{1}{2}\pi_C = \pi_C. \end{cases} $$
La première équation donne $\pi_B = \pi_A$, la troisième donne $\pi_B = \pi_C$, et la deuxième est alors automatiquement vérifiée. Ainsi $\pi_A = \pi_B = \pi_C$, et la normalisation donne $3\pi_A = 1$, soit $\pi_A = \frac{1}{3}$. L'unique état stable est donc
$$ \pi = \left(\dfrac{1}{3}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{3}\right), $$
ce qui est cohérent avec le fait que $T$ est doublement stochastique : la distribution uniforme est toujours stable pour une matrice doublement stochastique. En particulier, $\pi_A = \frac{1}{3}$.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "Matrice doublement stochastique", "État stable"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Le palet part de $B$. Calculer les distributions $P_1$, $P_2$ et $P_3$, puis donner la probabilité qu'il se trouve en $A$ après trois étapes.`,
          answer: { type: "numeric", value: 3 / 8 },
          points: 1.5,
          solution: r`Comme $P_0 = (0\ \ 1\ \ 0)$, la distribution $P_1 = P_0T$ est la deuxième ligne de $T$ :
$$ P_1 = \left(\dfrac{1}{2}\ ;\ 0\ ;\ \dfrac{1}{2}\right). $$
Ensuite $P_2 = P_1T = \frac{1}{2} \times (\text{ligne } A) + \frac{1}{2} \times (\text{ligne } C)$ :
$$ P_2 = \dfrac{1}{2}\left(\dfrac{1}{2}\ ;\ \dfrac{1}{2}\ ;\ 0\right) + \dfrac{1}{2}\left(0\ ;\ \dfrac{1}{2}\ ;\ \dfrac{1}{2}\right) = \left(\dfrac{1}{4}\ ;\ \dfrac{1}{2}\ ;\ \dfrac{1}{4}\right). $$
Enfin $P_3 = P_2T = \frac{1}{4} \times (\text{ligne } A) + \frac{1}{2} \times (\text{ligne } B) + \frac{1}{4} \times (\text{ligne } C)$. Coordonnée par coordonnée :
$$ a_3 = \dfrac{1}{4} \times \dfrac{1}{2} + \dfrac{1}{2} \times \dfrac{1}{2} + \dfrac{1}{4} \times 0 = \dfrac{1}{8} + \dfrac{1}{4} = \dfrac{3}{8}, $$
$$ b_3 = \dfrac{1}{4} \times \dfrac{1}{2} + \dfrac{1}{2} \times 0 + \dfrac{1}{4} \times \dfrac{1}{2} = \dfrac{1}{8} + \dfrac{1}{8} = \dfrac{1}{4}, $$
$$ c_3 = \dfrac{1}{4} \times 0 + \dfrac{1}{2} \times \dfrac{1}{2} + \dfrac{1}{4} \times \dfrac{1}{2} = \dfrac{1}{4} + \dfrac{1}{8} = \dfrac{3}{8}. $$
Ainsi
$$ P_3 = \left(\dfrac{3}{8}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{3}{8}\right), $$
dont la somme des coefficients vaut bien $1$. La probabilité que le palet se trouve en $A$ après trois étapes est donc $\frac{3}{8}$.`,
          skills: ["Chaînes de Markov", "État probabiliste", "Produit matriciel"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Pour tout entier naturel $n$, on note $x_n = \mathbb{P}(X_n = A) = \mathbb{P}(X_n = C)$ (égalité justifiée par la symétrie du problème) et $y_n = \mathbb{P}(X_n = B)$. Établir que $x_{n+1} = \dfrac{1}{2} - \dfrac{1}{2}x_n$ pour tout $n$, puis exprimer $x_{2n}$ en fonction de $n$.`,
          answer: { type: "expression", expected: "1/3-(1/3)*(1/4)^n", variable: "n" },
          points: 1.75,
          solution: r`La matrice $T$ est invariante par l'échange des cases $A$ et $C$ (qui fixe $B$). Partant de $B$, les trajectoires sont donc symétriques : pour tout entier naturel $n$, $\mathbb{P}(X_n = A) = \mathbb{P}(X_n = C)$. On note $x_n$ cette valeur commune et $y_n = \mathbb{P}(X_n = B)$ ; comme $x_n + y_n + x_n = 1$, on a $y_n = 1 - 2x_n$.

Pour atteindre $A$ à l'étape $n+1$, le palet doit soit être en $A$ à l'étape $n$ et y rester (probabilité $\frac{1}{2}x_n$), soit être en $B$ à l'étape $n$ et passer en $A$ (probabilité $\frac{1}{2}y_n$). La formule des probabilités totales donne donc
$$ x_{n+1} = \dfrac{1}{2}x_n + \dfrac{1}{2}y_n = \dfrac{1}{2}x_n + \dfrac{1}{2}(1 - 2x_n) = \dfrac{1}{2} - \dfrac{1}{2}x_n. $$
La suite $(x_n)$ est arithmético-géométrique. Cherchons son point fixe $\ell$ : $\ell = \frac{1}{2} - \frac{1}{2}\ell$ donne $\frac{3}{2}\ell = \frac{1}{2}$, soit $\ell = \frac{1}{3}$. Posons $u_n = x_n - \frac{1}{3}$. Alors
$$ u_{n+1} = x_{n+1} - \dfrac{1}{3} = \dfrac{1}{2} - \dfrac{1}{2}x_n - \dfrac{1}{3} = \dfrac{1}{6} - \dfrac{1}{2}x_n = -\dfrac{1}{2}\left(x_n - \dfrac{1}{3}\right) = -\dfrac{1}{2}u_n. $$
La suite $(u_n)$ est géométrique de raison $-\frac{1}{2}$ et de premier terme $u_0 = x_0 - \frac{1}{3} = 0 - \frac{1}{3} = -\frac{1}{3}$. Ainsi, pour tout entier naturel $n$,
$$ u_n = -\dfrac{1}{3}\left(-\dfrac{1}{2}\right)^n, \qquad \text{d'où} \qquad x_n = \dfrac{1}{3} - \dfrac{1}{3}\left(-\dfrac{1}{2}\right)^n. $$
Pour un indice pair $n = 2m$ (avec $m \in \mathbb{N}$), on a $\left(-\frac{1}{2}\right)^{2m} = \left(\frac{1}{4}\right)^m$, donc $x_{2m} = \frac{1}{3} - \frac{1}{3}\left(\frac{1}{4}\right)^m$. En renommant $m$ en $n$, on obtient, pour tout entier naturel $n$,
$$ x_{2n} = \dfrac{1}{3} - \dfrac{1}{3}\left(\dfrac{1}{4}\right)^n. $$
Contrôle : $x_0 = 0$, $x_2 = \frac{1}{3} - \frac{1}{12} = \frac{1}{4}$ et $x_4 = \frac{1}{3} - \frac{1}{48} = \frac{5}{16}$, ce qui correspond aux distributions $P_2$ et $P_4$. L'expression demandée est $x_{2n} = \frac{1}{3} - \frac{1}{3}\left(\frac{1}{4}\right)^n$.`,
          skills: ["Chaînes de Markov", "Suite arithmético-géométrique", "Symétrie", "Expression littérale"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Parmi les cinq affirmations suivantes, quelles sont celles qui sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 3] },
          options: [
            r`La matrice $T$ est doublement stochastique et $\pi = \left(\dfrac{1}{3}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{3}\right)$ est son unique état stable.`,
            r`Pour tout entier naturel $n$, $\left|x_n - \dfrac{1}{3}\right| = \dfrac{1}{3}\left(\dfrac{1}{2}\right)^n$.`,
            r`La suite $(x_n)$ est décroissante.`,
            r`Les suites extraites $(x_{2n})$ et $(x_{2n+1})$ convergent toutes deux vers $\dfrac{1}{3}$, la première par valeurs inférieures et la seconde par valeurs supérieures.`,
            r`La suite $(P_n)$ ne converge pas vers l'état stable, car les termes $x_n - \dfrac{1}{3}$ changent de signe.`,
          ],
          points: 1.25,
          solution: r`**Affirmation 1 (vraie).** La matrice $T$ est symétrique et stochastique, donc doublement stochastique ; la question 6 a montré que son unique état stable est $\pi = \left(\frac{1}{3}\ ;\ \frac{1}{3}\ ;\ \frac{1}{3}\right)$.

**Affirmation 2 (vraie).** D'après la question 8, $x_n - \frac{1}{3} = -\frac{1}{3}\left(-\frac{1}{2}\right)^n$. En prenant la valeur absolue, on obtient
$$ \left|x_n - \dfrac{1}{3}\right| = \dfrac{1}{3}\left|-\dfrac{1}{2}\right|^n = \dfrac{1}{3}\left(\dfrac{1}{2}\right)^n. $$

**Affirmation 3 (fausse).** On a $x_0 = 0$, $x_1 = \mathbb{P}(X_1 = A) = \frac{1}{2}$ et $x_2 = \frac{1}{4}$ : la suite n'est pas décroissante (elle croît de $x_0$ à $x_1$, puis décroît). Plus précisément, ses termes de rang pair sont inférieurs à $\frac{1}{3}$ et croissent vers $\frac{1}{3}$, tandis que ses termes de rang impair sont supérieurs à $\frac{1}{3}$ et décroissent vers $\frac{1}{3}$.

**Affirmation 4 (vraie).** Pour tout entier naturel $n$,
$$ x_{2n} = \dfrac{1}{3} - \dfrac{1}{3}\left(\dfrac{1}{4}\right)^n < \dfrac{1}{3}, \qquad x_{2n+1} = \dfrac{1}{3} + \dfrac{1}{6}\left(\dfrac{1}{4}\right)^n > \dfrac{1}{3}, $$
car $\left(-\frac{1}{2}\right)^{2n+1} = -\frac{1}{2}\left(\frac{1}{4}\right)^n$. Comme $0 < \frac{1}{4} < 1$, on a $\left(\frac{1}{4}\right)^n \xrightarrow[n \to +\infty]{} 0$, donc les deux suites extraites convergent vers $\frac{1}{3}$, la première par valeurs inférieures et la seconde par valeurs supérieures.

**Affirmation 5 (fausse).** Les termes $x_n - \frac{1}{3}$ changent bien de signe à chaque étape, mais leur valeur absolue $\frac{1}{3}\left(\frac{1}{2}\right)^n$ tend vers $0$. Donc $x_n \xrightarrow[n \to +\infty]{} \frac{1}{3}$ et $y_n = 1 - 2x_n \xrightarrow[n \to +\infty]{} \frac{1}{3}$. Ainsi
$$ P_n = (x_n\ ;\ y_n\ ;\ x_n) \xrightarrow[n \to +\infty]{} \left(\dfrac{1}{3}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{3}\right) = \pi : $$
la suite $(P_n)$ converge bien vers l'état stable, malgré l'alternance des signes.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Chaînes de Markov", "Convergence", "Suites extraites", "État stable"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Marche biaisée avec sites absorbants",
      statement: r`Un jeton se déplace sur les cinq sites numérotés $0$, $1$, $2$, $3$ et $4$. Les sites $0$ et $4$ sont des pièges : dès que le jeton atteint l'un d'eux, il s'y arrête définitivement. Tant qu'il se trouve sur l'un des sites intérieurs $1$, $2$ ou $3$, il se déplace à chaque étape :
- vers le site $i+1$ avec la probabilité $\dfrac{2}{3}$ ;
- vers le site $i-1$ avec la probabilité $\dfrac{1}{3}$.

Pour tout $i \in \{0,1,2,3,4\}$, on note $u_i$ la probabilité que le jeton, partant du site $i$, s'arrête au site $4$ plutôt qu'au site $0$, c'est-à-dire qu'il atteigne $4$ avant $0$. On convient que $u_0 = 0$ et $u_4 = 1$. On note $T$ la matrice de transition de cette chaîne de Markov, lignes et colonnes rangées dans l'ordre $0$, $1$, $2$, $3$, $4$.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Écrire la matrice $T$. Calculer la probabilité que le jeton, partant du site $2$, s'arrête au site $4$ en exactement deux étapes.`,
          answer: { type: "numeric", value: 4 / 9 },
          points: 1.25,
          solution: r`Les sites $0$ et $4$ sont absorbants : depuis $0$ on reste en $0$ avec la probabilité $1$, et depuis $4$ on reste en $4$ avec la probabilité $1$. Depuis $1$, $2$, $3$, on va à droite avec la probabilité $\frac{2}{3}$ et à gauche avec la probabilité $\frac{1}{3}$. La matrice de transition, lignes et colonnes rangées dans l'ordre $0$, $1$, $2$, $3$, $4$, est donc
$$ T = \begin{pmatrix} 1 & 0 & 0 & 0 & 0 \\[3pt] \dfrac{1}{3} & 0 & \dfrac{2}{3} & 0 & 0 \\[4pt] 0 & \dfrac{1}{3} & 0 & \dfrac{2}{3} & 0 \\[4pt] 0 & 0 & \dfrac{1}{3} & 0 & \dfrac{2}{3} \\[4pt] 0 & 0 & 0 & 0 & 1 \end{pmatrix}. $$
Chaque ligne a bien pour somme $1$.

Partant du site $2$, pour s'arrêter au site $4$ en exactement deux étapes, le jeton doit passer par le site $3$ à la première étape, puis aller de $3$ à $4$ à la deuxième étape. Comme le site $4$ est absorbant, il y reste ensuite, mais l'événement « s'arrêter en $4$ en exactement deux étapes » correspond au chemin $2 \to 3 \to 4$. Sa probabilité est
$$ \mathbb{P}(X_1 = 3 \mid X_0 = 2) \times \mathbb{P}(X_2 = 4 \mid X_1 = 3) = \dfrac{2}{3} \times \dfrac{2}{3} = \dfrac{4}{9}. $$
La probabilité demandée est donc $\frac{4}{9}$.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "États absorbants", "Probabilités conditionnelles"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`En utilisant une analyse au premier pas, montrer que, pour tout $i \in \{1,2,3\}$, $u_i = \dfrac{1}{3}u_{i-1} + \dfrac{2}{3}u_{i+1}$, puis résoudre le système obtenu et donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 4 / 5 },
          points: 2.25,
          solution: r`Soit $i \in \{1,2,3\}$. Conditionnellement à la position du jeton après une étape, la loi des probabilités totales et la propriété de Markov donnent
$$ u_i = \mathbb{P}(\text{atteindre } 4 \text{ avant } 0 \mid X_0 = i) = \dfrac{1}{3}u_{i-1} + \dfrac{2}{3}u_{i+1}, $$
car à la première étape le jeton va en $i-1$ avec la probabilité $\frac{1}{3}$ et en $i+1$ avec la probabilité $\frac{2}{3}$, et la probabilité de succès à partir de ce nouveau site est précisément $u_{i-1}$ ou $u_{i+1}$.

En utilisant $u_0 = 0$ et $u_4 = 1$, les équations pour $i = 1, 2, 3$ sont :
$$ \begin{cases} u_1 = \dfrac{1}{3}u_0 + \dfrac{2}{3}u_2 = \dfrac{2}{3}u_2, \\[6pt] u_2 = \dfrac{1}{3}u_1 + \dfrac{2}{3}u_3, \\[6pt] u_3 = \dfrac{1}{3}u_2 + \dfrac{2}{3}u_4 = \dfrac{1}{3}u_2 + \dfrac{2}{3}. \end{cases} $$
Reportons les expressions de $u_1$ et de $u_3$ dans l'équation centrale :
$$ u_2 = \dfrac{1}{3} \times \dfrac{2}{3}u_2 + \dfrac{2}{3}\left(\dfrac{1}{3}u_2 + \dfrac{2}{3}\right) = \dfrac{2}{9}u_2 + \dfrac{2}{9}u_2 + \dfrac{4}{9} = \dfrac{4}{9}u_2 + \dfrac{4}{9}. $$
On en déduit
$$ u_2 - \dfrac{4}{9}u_2 = \dfrac{4}{9} \iff \dfrac{5}{9}u_2 = \dfrac{4}{9} \iff u_2 = \dfrac{4}{5}. $$
On peut alors calculer $u_1 = \frac{2}{3} \times \frac{4}{5} = \frac{8}{15}$ et $u_3 = \frac{1}{3} \times \frac{4}{5} + \frac{2}{3} = \frac{4}{15} + \frac{10}{15} = \frac{14}{15}$. Vérifions l'équation centrale : $\frac{1}{3} \times \frac{8}{15} + \frac{2}{3} \times \frac{14}{15} = \frac{8}{45} + \frac{28}{45} = \frac{36}{45} = \frac{4}{5} = u_2$. La valeur exacte demandée est donc $u_2 = \frac{4}{5}$.`,
          skills: ["Marches aléatoires", "Analyse au premier pas", "Système linéaire", "États absorbants"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$u_1 = \dfrac{8}{15}$, $u_2 = \dfrac{4}{5}$ et $u_3 = \dfrac{14}{15}$.`,
            r`$u_1 = \dfrac{1}{4}$, $u_2 = \dfrac{1}{2}$ et $u_3 = \dfrac{3}{4}$.`,
            r`$u_1 = \dfrac{14}{15}$, $u_2 = \dfrac{4}{5}$ et $u_3 = \dfrac{8}{15}$.`,
            r`$u_1 = \dfrac{8}{15}$, $u_2 = \dfrac{3}{5}$ et $u_3 = \dfrac{14}{15}$.`,
          ],
          points: 1.25,
          solution: r`La question 11 a établi que $u_2 = \frac{4}{5}$, et les calculs qui y figurent donnent
$$ u_1 = \dfrac{2}{3}u_2 = \dfrac{2}{3} \times \dfrac{4}{5} = \dfrac{8}{15}, \qquad u_3 = \dfrac{1}{3}u_2 + \dfrac{2}{3} = \dfrac{4}{15} + \dfrac{10}{15} = \dfrac{14}{15}. $$
La première affirmation est donc vraie.

Les autres affirmations sont fausses. Les valeurs $\frac{1}{4}$, $\frac{1}{2}$, $\frac{3}{4}$ de la deuxième proposition sont celles de la marche symétrique où l'on va à gauche ou à droite avec la probabilité $\frac{1}{2}$ chacune : elles ne correspondent pas au biais vers la droite ($\frac{2}{3}$ contre $\frac{1}{3}$) de notre modèle. La troisième proposition intervertit $u_1$ et $u_3$, ce qui est impossible puisque le biais pousse vers la droite, donc $u_3$ doit être supérieur à $u_1$. Enfin, la quatrième proposition donne $u_2 = \frac{3}{5}$ au lieu de $\frac{4}{5}$ : elle ne vérifie pas l'équation centrale, car $\frac{1}{3}u_1 + \frac{2}{3}u_3 = \frac{4}{5} \neq \frac{3}{5}$.

La seule affirmation vraie est donc la première.`,
          skills: ["Marches aléatoires", "Analyse au premier pas", "États absorbants"],
        },
        {
          id: "13",
          label: "Pour aller plus loin.",
          prompt: r`Pour aller plus loin. On généralise le modèle : pour un réel $p \in ]\dfrac{1}{2}\,;\,1[$, le jeton se déplace vers le site $i+1$ avec la probabilité $p$ et vers le site $i-1$ avec la probabilité $1-p$. On note $u_i(p)$ la probabilité de s'arrêter en $4$ plutôt qu'en $0$ en partant de $i$, et $r = \dfrac{1-p}{p}$. Montrer que $u_i(p) = \dfrac{1-r^i}{1-r^4}$ pour tout $i \in \{0,1,2,3,4\}$, puis exprimer $u_2(p)$ en fonction de $p$.`,
          answer: { type: "expression", expected: "p^2/(2*p^2-2*p+1)", variable: "p" },
          points: 2.5,
          solution: r`Pour $p \in ]\frac{1}{2}\,;\,1[$, l'analyse au premier pas donne, pour $i \in \{1,2,3\}$,
$$ u_i(p) = (1-p)u_{i-1}(p) + p\,u_{i+1}(p), $$
avec $u_0(p) = 0$ et $u_4(p) = 1$. Cherchons les suites de la forme $i \mapsto r^i$ vérifiant cette relation de récurrence linéaire. En remplaçant $u_i$ par $r^i$, on obtient
$$ r^i = (1-p)r^{i-1} + p\,r^{i+1} \iff p\,r^2 - r + 1 - p = 0. $$
Le discriminant vaut $\Delta = 1 - 4p(1-p) = (2p-1)^2$. Les racines sont
$$ r_1 = \dfrac{1 + (2p-1)}{2p} = 1 \qquad \text{et} \qquad r_2 = \dfrac{1 - (2p-1)}{2p} = \dfrac{1-p}{p} = r. $$
Comme $p \in ]\frac{1}{2}\,;\,1[$, on a $r \in ]0\,;\,1[$ et en particulier $r \neq 1$. Les solutions de la récurrence sont donc de la forme
$$ u_i(p) = A + B\,r^i, \qquad A,B \in \mathbb{R}. $$
Les conditions aux bords $u_0(p) = 0$ et $u_4(p) = 1$ donnent
$$ \begin{cases} A + B = 0, \\ A + B\,r^4 = 1. \end{cases} $$
Ainsi $A = -B$, puis $B(r^4 - 1) = 1$, soit $B = \frac{1}{r^4 - 1} = -\frac{1}{1-r^4}$ et $A = \frac{1}{1-r^4}$. Par conséquent,
$$ u_i(p) = \dfrac{1 - r^i}{1 - r^4} \qquad \text{pour tout } i \in \{0,1,2,3,4\}. $$
Vérifions les bords : $u_0(p) = 0$ et $u_4(p) = \frac{1-r^4}{1-r^4} = 1$. Pour $i = 2$,
$$ u_2(p) = \dfrac{1 - r^2}{1 - r^4} = \dfrac{1 - r^2}{(1 - r^2)(1 + r^2)} = \dfrac{1}{1 + r^2}. $$
Comme $r = \frac{1-p}{p}$, il vient
$$ u_2(p) = \dfrac{1}{1 + \left(\dfrac{1-p}{p}\right)^2} = \dfrac{p^2}{p^2 + (1-p)^2} = \dfrac{p^2}{2p^2 - 2p + 1}. $$
Contrôle : pour $p = \frac{2}{3}$, on retrouve $\frac{4/9}{8/9 - 4/3 + 1} = \frac{4/9}{5/9} = \frac{4}{5} = u_2$, en accord avec la question 11. Lorsque $p$ tend vers $1$, $u_2(p)$ tend vers $1$ (le biais vers la droite devient très fort) ; lorsque $p = \frac{1}{2}$, la marche est symétrique et $u_2(\frac{1}{2}) = \frac{1}{2}$. L'expression demandée est donc $u_2(p) = \frac{p^2}{2p^2 - 2p + 1}$.`,
          skills: ["Marches aléatoires", "Analyse au premier pas", "Paramètre", "Expression littérale", "États absorbants"],
        },
      ],
    },
  ],
};

export default exam;
