import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique et ensembles n°2.
 * Trois exercices : intervalles, valeur absolue et lois de De Morgan (7 pts) ;
 * implication, réciproque, contraposée et négation (6 pts) ;
 * problème de comptage dans un club omnisports et formule du crible (7 pts).
 * Onze questions.
 */
const exam: Exam = {
  id: "llg-2nde-logique-2",
  levelId: "seconde",
  chapterId: "2nde-logique",
  title: "Devoir type LLG / Henry-IV — Logique et ensembles (2de) n°2",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : intervalles, valeur absolue et lois de De Morgan, implication et contraposée, problème de comptage dans un club omnisports avec la formule du crible. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Ensembles",
    "Intervalles",
    "Implication",
    "De Morgan",
    "Formule du crible",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Intervalles, valeur absolue et complémentaire",
      statement: r`Dans tout l'exercice, on travaille dans $\mathbb{R}$. On considère les deux ensembles
$$A = \{x \in \mathbb{R} \mid |x - 2| \geqslant 3\} \qquad \text{et} \qquad B = [-2\,;\,6[.$$
Pour un ensemble $X$ de réels, on note $\overline{X}$ son complémentaire dans $\mathbb{R}$. On rappelle que $|x - 2|$ est la distance entre $x$ et $2$ sur la droite réelle, et que $X \subset Y$ signifie que tout élément de $X$ appartient à $Y$. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer l'ensemble $A \cap B$, puis donner le nombre d'entiers relatifs qu'il contient.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par déterminer l'ensemble $A$. Dire que $|x - 2| \geqslant 3$ signifie que la distance entre $x$ et $2$ est au moins égale à $3$. Les réels situés à distance exactement $3$ de $2$ sont $2 - 3 = -1$ et $2 + 3 = 5$. Ainsi
$$|x - 2| \geqslant 3 \iff x \leqslant -1 \quad \text{ou} \quad x \geqslant 5,$$
c'est-à-dire
$$A = \left]-\infty\,;\,-1\right] \cup \left[5\,;\,+\infty\right[.$$

Intersectons avec $B = [-2\,;\,6[$. Un réel appartient à $A \cap B$ si et seulement s'il appartient à $B$ et vérifie $x \leqslant -1$ ou $x \geqslant 5$ :
- dans $[-2\,;\,-1]$ : les réels de $B$ qui vérifient $x \leqslant -1$ forment $[-2\,;\,-1]$ ;
- dans $[5\,;\,6[$ : les réels de $B$ qui vérifient $x \geqslant 5$ forment $[5\,;\,6[$.

Donc
$$A \cap B = [-2\,;\,-1] \cup [5\,;\,6[.$$
Les entiers relatifs qui appartiennent à cet ensemble sont $-2$, $-1$ et $5$. Il y en a donc $3$.`,
          skills: ["Valeur absolue", "Intervalles", "Intersection"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quel est l'ensemble $A \cup B$ ?`,
          options: [
            r`$\mathbb{R}$`,
            r`$\left]-\infty\,;\,-2\right[ \cup \left[6\,;\,+\infty\right[$`,
            r`$\left]-1\,;\,5\right[$`,
            r`$\left]-\infty\,;\,-1\right] \cup \left[5\,;\,+\infty\right[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`On a $A = \left]-\infty\,;\,-1\right] \cup \left[5\,;\,+\infty\right[$ et $B = [-2\,;\,6[$.

- La partie $B = [-2\,;\,6[$ comble le « trou » $\left]-1\,;\,5\right[$ de l'ensemble $A$ : en effet, tous les réels compris entre $-1$ et $5$ appartiennent à $B$.
- Les réels inférieurs ou égaux à $-1$ appartiennent déjà à $A$.
- Les réels supérieurs ou égaux à $5$ appartiennent soit à $A$, soit à $B$ (pour ceux qui sont strictement inférieurs à $6$), soit aux deux.

Plus précisément :
$$A \cup B = \left]-\infty\,;\,-1\right] \cup [-2\,;\,6[ \cup \left[5\,;\,+\infty\right[ = \left]-\infty\,;\,6\right[ \cup \left[5\,;\,+\infty\right[ = \mathbb{R}.$$
Tout réel appartient donc à $A$ ou à $B$ : $A \cup B = \mathbb{R}$. La bonne réponse est la première proposition.

Les autres propositions sont incorrectes : la deuxième est le complémentaire de $B$, la troisième est le complémentaire de $A$, et la quatrième est $A$ lui-même.`,
          skills: ["Intervalles", "Réunion", "Lecture d'ensembles"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien d'entiers relatifs appartiennent à l'ensemble $\overline{A} \cap B$ ?`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 2,
          solution: r`Déterminons d'abord $\overline{A}$, le complémentaire de $A$ dans $\mathbb{R}$. Comme
$$A = \left]-\infty\,;\,-1\right] \cup \left[5\,;\,+\infty\right[,$$
les réels qui n'appartiennent pas à $A$ sont ceux qui vérifient strictement $-1 < x < 5$ :
$$\overline{A} = \left]-1\,;\,5\right[.$$

Intersectons avec $B = [-2\,;\,6[$ :
$$\overline{A} \cap B = \left]-1\,;\,5\right[ \cap [-2\,;\,6[ = \left]-1\,;\,5\right[,$$
car l'intervalle $\left]-1\,;\,5\right[$ est entièrement contenu dans $[-2\,;\,6[$.

Les entiers relatifs qui appartiennent à $\left]-1\,;\,5\right[$ sont $0$, $1$, $2$, $3$ et $4$. Il y en a donc $5$.

On peut aussi raisonner par les cardinaux de proche en proche : dans $B$, on retire les éléments de $A \cap B$, c'est-à-dire $[-2\,;\,-1]$ et $[5\,;\,6[$, ce qui laisse bien $\left]-1\,;\,5\right[$. Le nombre cherché est $5$.`,
          skills: ["Complémentaire", "Intervalles", "Intersection"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`$A \cap B = [-2\,;\,-1] \cup [5\,;\,6[$.`,
            r`$\overline{A} = \left]-1\,;\,5\right[$.`,
            r`$\overline{A} \subset B$.`,
            r`$A \subset B$.`,
            r`$B \setminus A = [-2\,;\,-1] \cup [5\,;\,6[$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Reprenons les ensembles obtenus : $A = \left]-\infty\,;\,-1\right] \cup \left[5\,;\,+\infty\right[$, $B = [-2\,;\,6[$ et $\overline{A} = \left]-1\,;\,5\right[$.

- Proposition 1 (vraie) : c'est le calcul de la question 1, $A \cap B = [-2\,;\,-1] \cup [5\,;\,6[$.

- Proposition 2 (vraie) : le complémentaire de $A = \left]-\infty\,;\,-1\right] \cup \left[5\,;\,+\infty\right[$ est l'intervalle $\left]-1\,;\,5\right[$, bornes exclues puisque $-1$ et $5$ appartiennent à $A$.

- Proposition 3 (vraie) : tout réel $x$ tel que $-1 < x < 5$ vérifie $-2 \leqslant x < 6$, donc $\overline{A} \subset B$.

- Proposition 4 (fausse) : $A$ n'est pas contenu dans $B$. Par exemple $x = 10$ appartient à $A$ (car $10 \geqslant 5$) mais n'appartient pas à $B$. Un seul contre-exemple suffit.

- Proposition 5 (fausse) : $B \setminus A$ est l'ensemble des éléments de $B$ qui n'appartiennent pas à $A$, c'est-à-dire $B \cap \overline{A} = \left]-1\,;\,5\right[$ d'après la question 3. L'ensemble $[-2\,;\,-1] \cup [5\,;\,6[$ est au contraire $A \cap B$.

Les propositions vraies sont les propositions 1, 2 et 3.`,
          skills: ["Lois de De Morgan", "Inclusion", "Différence d'ensembles", "Contre-exemple"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Implication, réciproque, contraposée et négation",
      statement: r`On rappelle que, pour deux propositions $P$ et $Q$, l'implication « si $P$ alors $Q$ » est fausse uniquement lorsque $P$ est vraie et $Q$ est fausse ; elle est donc équivalente à « (non $P$) ou $Q$ ». Sa contraposée est « si non $Q$ alors non $P$ » et sa réciproque est « si $Q$ alors $P$ ». La négation de l'implication « si $P$ alors $Q$ » est « $P$ et non $Q$ ».

Dans cet exercice, $n$ désigne un entier naturel et $x$ un nombre réel. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Soient $P$ et $Q$ deux propositions. La proposition « (non $P$) ou $Q$ » est fausse exactement lorsque :`,
          options: [
            r`$P$ est vraie et $Q$ est fausse.`,
            r`$P$ est fausse et $Q$ est vraie.`,
            r`$P$ et $Q$ sont toutes les deux vraies.`,
            r`$P$ et $Q$ sont toutes les deux fausses.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`La proposition « (non $P$) ou $Q$ » est une disjonction : elle est fausse si et seulement si chacun de ses deux « morceaux » est faux, c'est-à-dire si « non $P$ » est fausse et si $Q$ est fausse.

Or « non $P$ » est fausse exactement lorsque $P$ est vraie. Ainsi la proposition est fausse exactement lorsque $P$ est vraie et $Q$ est fausse.

On reconnaît là la table de vérité de l'implication « si $P$ alors $Q$ », qui est fausse uniquement lorsque $P$ est vraie et $Q$ est fausse. Les trois autres cas donnent une proposition vraie :
- si $P$ est fausse, « non $P$ » est vraie, donc la disjonction est vraie ;
- si $Q$ est vraie, la disjonction est vraie, que $P$ le soit ou non.

La bonne réponse est donc la première proposition.`,
          skills: ["Connecteurs logiques", "Implication", "Table de vérité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On considère l'implication : « si $n$ est divisible par $4$, alors $n$ est pair ». Parmi les cinq propositions suivantes, cocher celles qui sont vraies.`,
          options: [
            r`Cette implication est vraie pour tout entier naturel $n$.`,
            r`Sa réciproque est vraie pour tout entier naturel $n$.`,
            r`Sa contraposée est « si $n$ n'est pas pair, alors $n$ n'est pas divisible par $4$ ».`,
            r`Sa négation est « $n$ est divisible par $4$ et $n$ n'est pas pair ».`,
            r`Cette implication est fausse pour $n = 8$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : si $n$ est divisible par $4$, alors $n = 4k$ pour un certain $k \in \mathbb{N}$, donc $n = 2(2k)$ avec $2k \in \mathbb{N}$ : $n$ est pair. L'implication est vraie pour tout entier naturel $n$.

- Proposition 2 (fausse) : la réciproque est « si $n$ est pair, alors $n$ est divisible par $4$ ». Elle est fausse ; un contre-exemple suffit : $n = 2$ est pair mais n'est pas divisible par $4$ (ou $n = 6$).

- Proposition 3 (vraie) : la contraposée de « si $P$ alors $Q$ » est « si non $Q$ alors non $P$ ». Ici $P$ est « $n$ divisible par $4$ » et $Q$ est « $n$ pair » ; la négation de « $n$ pair » est « $n$ n'est pas pair » (c'est-à-dire $n$ impair), donc la contraposée est bien « si $n$ n'est pas pair, alors $n$ n'est pas divisible par $4$ ». On peut aussi vérifier directement : si $n$ est impair, $n = 2k + 1$, alors $n = 4k + 2$ ou $n = 4k + 3$ selon la parité de $k$, donc $n$ n'est jamais divisible par $4$.

- Proposition 4 (vraie) : la négation de « si $P$ alors $Q$ » est « $P$ et non $Q$ », soit ici « $n$ est divisible par $4$ et $n$ n'est pas pair ». Cette négation est d'ailleurs fausse pour tout $n$, puisque l'implication est toujours vraie.

- Proposition 5 (fausse) : pour $n = 8$, l'hypothèse « $n$ divisible par $4$ » est vraie et la conclusion « $n$ pair » est vraie aussi ; l'implication est donc vraie pour $n = 8$.

Les propositions vraies sont les propositions 1, 3 et 4.`,
          skills: ["Implication", "Réciproque", "Contraposée", "Négation", "Contre-exemple"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le plus grand entier relatif $x$ tel que $x^2 > 4$ et $x \leqslant 2$.`,
          answer: { type: "numeric", value: -3, tolerance: 0 },
          points: 2,
          solution: r`Résolvons l'inéquation $x^2 > 4$ dans $\mathbb{R}$. On a
$$x^2 > 4 \iff x^2 - 4 > 0 \iff (x - 2)(x + 2) > 0.$$
Le produit $(x - 2)(x + 2)$ est positif à l'extérieur des racines $-2$ et $2$ (signe du coefficient de $x^2$, qui vaut $1 > 0$) :
$$x^2 > 4 \iff x < -2 \quad \text{ou} \quad x > 2.$$

On impose de plus $x \leqslant 2$. Les réels qui vérifient à la fois $x^2 > 4$ et $x \leqslant 2$ sont donc ceux qui vérifient $x < -2$ (la condition $x > 2$ est incompatible avec $x \leqslant 2$).

Les entiers relatifs $x$ tels que $x < -2$ sont $-3$, $-4$, $-5$, $\ldots$. Le plus grand d'entre eux est $-3$.

Vérifions : pour $x = -3$, on a $x^2 = 9 > 4$ et $x = -3 \leqslant 2$. Pour $x = -2$, on a $x^2 = 4$, qui n'est pas strictement supérieur à $4$. Le plus grand entier relatif qui convient est donc $-3$.

Remarque : l'entier $x = -3$ est un contre-exemple à l'implication « si $x^2 > 4$, alors $x > 2$ », qui est donc fausse.`,
          skills: ["Inéquation", "Factorisation", "Contre-exemple", "Logique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Le club omnisports",
      statement: r`Un club omnisports compte $80$ adhérents. Chacun d'eux peut pratiquer tout ou partie de trois activités : la natation, le cyclisme et la course à pied. On note :
- $N$ l'ensemble des adhérents qui pratiquent la natation ;
- $C$ l'ensemble des adhérents qui pratiquent le cyclisme ;
- $R$ l'ensemble des adhérents qui pratiquent la course à pied.

Une enquête fournit les données suivantes :
$$|N| = 35, \quad |C| = 30, \quad |R| = 25,$$
$$|N \cap C| = 12, \quad |C \cap R| = 10, \quad |N \cap R| = 8, \quad |N \cap C \cap R| = 5.$$
On note $U = N \cup C \cup R$ l'ensemble des adhérents qui pratiquent au moins l'une des trois activités. Toutes les réponses doivent être justifiées ; on pourra s'aider d'un diagramme.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Combien d'adhérents ne pratiquent aucune des trois activités ? (On pourra commencer par calculer $|U|$, le nombre d'adhérents qui pratiquent au moins l'une des trois activités.)`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 1.5,
          solution: r`Décomposons l'ensemble $U = N \cup C \cup R$ en régions disjointes, selon le nombre d'activités pratiquées.

- Les adhérents qui pratiquent les trois activités : $|N \cap C \cap R| = 5$.
- Ceux qui pratiquent exactement $N$ et $C$ (mais pas $R$) : $|N \cap C| - |N \cap C \cap R| = 12 - 5 = 7$.
- Ceux qui pratiquent exactement $C$ et $R$ (mais pas $N$) : $10 - 5 = 5$.
- Ceux qui pratiquent exactement $N$ et $R$ (mais pas $C$) : $8 - 5 = 3$.
- Ceux qui pratiquent seulement $N$ : $|N| - 7 - 5 - 3 = 35 - 15 = 20$.
- Ceux qui pratiquent seulement $C$ : $|C| - 7 - 5 - 5 = 30 - 17 = 13$.
- Ceux qui pratiquent seulement $R$ : $|R| - 3 - 5 - 5 = 25 - 13 = 12$.

En additionnant toutes ces régions disjointes :
$$|U| = 20 + 13 + 12 + 7 + 5 + 3 + 5 = 65.$$
On retrouve aussi la formule du crible pour trois ensembles :
$$|N \cup C \cup R| = |N| + |C| + |R| - |N \cap C| - |C \cap R| - |N \cap R| + |N \cap C \cap R|,$$
soit $|U| = 35 + 30 + 25 - 12 - 10 - 8 + 5 = 90 - 30 + 5 = 65$.

Le club compte $80$ adhérents, donc les adhérents qui ne pratiquent aucune des trois activités sont au nombre de
$$80 - 65 = 15.$$
La réponse demandée est le nombre d'adhérents qui n'en pratiquent aucune, soit $15$.`,
          skills: ["Ensembles", "Cardinal", "Formule du crible", "Diagramme de Venn"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien d'adhérents pratiquent exactement deux des trois activités ?`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 1.75,
          solution: r`Un adhérent pratique exactement deux activités lorsqu'il appartient à l'intersection de deux ensembles sans appartenir au troisième. Reprenons les régions calculées à la question 1.

- Exactement natation et cyclisme, sans course : $|N \cap C| - |N \cap C \cap R| = 12 - 5 = 7$.
- Exactement cyclisme et course, sans natation : $|C \cap R| - |N \cap C \cap R| = 10 - 5 = 5$.
- Exactement natation et course, sans cyclisme : $|N \cap R| - |N \cap C \cap R| = 8 - 5 = 3$.

Ces trois catégories sont disjointes ; le nombre d'adhérents qui pratiquent exactement deux activités est donc
$$7 + 5 + 3 = 15.$$

On pouvait aussi additionner les trois intersections deux à deux en retirant trois fois les adhérents qui pratiquent les trois activités (comptés dans chacune des trois intersections) :
$$|N \cap C| + |C \cap R| + |N \cap R| - 3|N \cap C \cap R| = 12 + 10 + 8 - 3 \times 5 = 30 - 15 = 15.$$

Il y a donc $15$ adhérents qui pratiquent exactement deux des trois activités.`,
          skills: ["Ensembles", "Intersections", "Décomposition en régions disjointes"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien d'adhérents pratiquent exactement une seule des trois activités ?`,
          answer: { type: "numeric", value: 45, tolerance: 0 },
          points: 1.75,
          solution: r`D'après les calculs de la question 1 :
- les adhérents qui pratiquent seulement la natation sont au nombre de $35 - 7 - 5 - 3 = 20$ ;
- ceux qui pratiquent seulement le cyclisme sont au nombre de $30 - 7 - 5 - 5 = 13$ ;
- ceux qui pratiquent seulement la course à pied sont au nombre de $25 - 3 - 5 - 5 = 12$.

Ces trois catégories sont disjointes, donc le nombre d'adhérents qui pratiquent exactement une activité vaut
$$20 + 13 + 12 = 45.$$

Contrôle par partition du club tout entier. Les $80$ adhérents se répartissent en quatre catégories disjointes :
- aucune activité : $15$ (question 1) ;
- exactement une activité : $45$ ;
- exactement deux activités : $15$ (question 2) ;
- exactement trois activités : $5$.

On vérifie que
$$15 + 45 + 15 + 5 = 80,$$
ce qui confirme le résultat. Il y a donc $45$ adhérents qui pratiquent exactement une seule activité.`,
          skills: ["Ensembles", "Partition", "Cardinal", "Contrôle"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`Le nombre d'adhérents qui pratiquent la natation et le cyclisme mais pas la course est $7$.`,
            r`Le nombre d'adhérents qui ne pratiquent ni cyclisme ni course est $35$.`,
            r`Tout adhérent qui ne pratique ni cyclisme ni course pratique la natation.`,
            r`Le nombre d'adhérents qui pratiquent exactement deux activités est $15$.`,
            r`Le nombre d'adhérents qui pratiquent la natation mais ni cyclisme ni course est $13$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Reprenons la répartition complète des $80$ adhérents :

| Catégorie | Effectif |
|:--|:--:|
| Natation seulement | $20$ |
| Cyclisme seulement | $13$ |
| Course seulement | $12$ |
| Natation et cyclisme seulement | $7$ |
| Cyclisme et course seulement | $5$ |
| Natation et course seulement | $3$ |
| Les trois activités | $5$ |
| Aucune activité | $15$ |

- Proposition 1 (vraie) : $|N \cap C| - |N \cap C \cap R| = 12 - 5 = 7$.

- Proposition 2 (vraie) : les adhérents qui ne pratiquent ni cyclisme ni course forment l'ensemble $\overline{C \cup R}$. Or
$$|C \cup R| = |C| + |R| - |C \cap R| = 30 + 25 - 10 = 45,$$
donc $|\overline{C \cup R}| = 80 - 45 = 35$. On peut aussi additionner : natation seulement ($20$) + aucune activité ($15$) $= 35$.

- Proposition 3 (fausse) : parmi les $35$ adhérents qui ne pratiquent ni cyclisme ni course, $15$ ne pratiquent aucune activité : ils ne pratiquent donc pas la natation. Un contre-exemple suffit.

- Proposition 4 (vraie) : c'est le résultat de la question 2, $7 + 5 + 3 = 15$.

- Proposition 5 (fausse) : les adhérents qui pratiquent la natation mais ni cyclisme ni course sont ceux qui pratiquent seulement la natation, au nombre de $20$, et non de $13$. Le nombre $13$ est l'effectif des adhérents qui pratiquent seulement le cyclisme.

Les propositions vraies sont les propositions 1, 2 et 4.`,
          skills: ["Ensembles", "Cardinal", "Complémentaire", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
