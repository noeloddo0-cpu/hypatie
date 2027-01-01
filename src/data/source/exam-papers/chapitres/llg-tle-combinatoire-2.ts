import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Combinatoire et dénombrement n°2.
 * Délégations avec contraintes, sommes de coefficients binomiaux,
 * chemins monotones sur un quadrillage.
 */
const exam: Exam = {
  id: "llg-tle-combinatoire-2",
  levelId: "terminale",
  chapterId: "tle-combinatoire",
  title: "Devoir type LLG / Henry-IV — Combinatoire et dénombrement (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : délégations avec contraintes, sommes de coefficients binomiaux et identités, chemins monotones sur un quadrillage. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Dénombrement",
    "Sommes binomiales",
    "Chemins",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Délégations au sein d'un club",
      statement: r`Un club compte $15$ membres : $9$ garçons et $6$ filles. On souhaite constituer une délégation de $5$ membres parmi ces $15$ personnes. L'ordre des membres au sein de la délégation ne compte pas et une personne ne peut pas être choisie deux fois.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Combien de délégations de $5$ membres peut-on constituer ?`,
          answer: { type: "numeric", value: 3003, tolerance: 0 },
          points: 1.5,
          solution: r`Une délégation est une partie de $5$ éléments choisie dans un ensemble de $15$ membres : c'est une combinaison (l'ordre n'intervient pas et il n'y a pas de répétition). Le nombre de délégations est donc
$$\binom{15}{5}=\frac{15\times 14\times 13\times 12\times 11}{5\times 4\times 3\times 2\times 1}.$$
Calculons le numérateur et le dénominateur :
$$15\times 14\times 13\times 12\times 11=360\,360,\qquad 5!=120,$$
d'où
$$\binom{15}{5}=\frac{360\,360}{120}=3\,003.$$
On peut aussi simplifier avant de multiplier : $15/5=3$, $14/2=7$, $12/(4\times 3)=1$, donc $\binom{15}{5}=3\times 7\times 13\times 11=3\,003$.

Le nombre de délégations est donc
$$3\,003.$$`,
          skills: ["Combinaisons", "Dénombrement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien de délégations de $5$ membres contiennent exactement $2$ filles et $3$ garçons ?`,
          answer: { type: "numeric", value: 1260, tolerance: 0 },
          points: 1.5,
          solution: r`Pour former une telle délégation, on choisit d'abord les $2$ filles parmi les $6$ filles, puis les $3$ garçons parmi les $9$ garçons. Les choix sont indépendants et le principe multiplicatif s'applique :
$$\binom{6}{2}\times\binom{9}{3}.$$
Calculons chaque coefficient :
$$\binom{6}{2}=\frac{6\times 5}{2}=15,\qquad \binom{9}{3}=\frac{9\times 8\times 7}{3\times 2\times 1}=84.$$
Ainsi,
$$15\times 84=15\times(80+4)=1\,200+60=1\,260.$$
Le nombre de délégations demandées est donc
$$1\,260.$$`,
          skills: ["Combinaisons", "Principe multiplicatif"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien de délégations de $5$ membres contiennent au moins une fille ?`,
          answer: { type: "numeric", value: 2877, tolerance: 0 },
          points: 1.5,
          solution: r`Calculer directement les délégations contenant au moins une fille obligerait à distinguer les cas « exactement $1$ fille », « exactement $2$ filles », etc. Il est plus rapide de passer au complémentaire.

L'événement contraire de « la délégation contient au moins une fille » est « la délégation ne contient aucune fille », c'est-à-dire « la délégation est composée uniquement de garçons ». Il y a
$$\binom{9}{5}=\frac{9\times 8\times 7\times 6\times 5}{120}=126$$
délégations composées uniquement de garçons.

Le nombre total de délégations est $\binom{15}{5}=3\,003$ (question 1). Le nombre de délégations contenant au moins une fille vaut donc
$$\binom{15}{5}-\binom{9}{5}=3\,003-126=2\,877.$$
Contrôle : $2\,877+126=3\,003$.

Le nombre demandé est donc
$$2\,877.$$`,
          skills: ["Événement contraire", "Combinaisons", "Principe additif"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Combien de délégations de $5$ membres contiennent au plus un garçon ?`,
          options: [
            r`$126$`,
            r`$135$`,
            r`$141$`,
            r`$150$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Une délégation de $5$ membres contient au plus un garçon dans deux cas disjoints :

- **aucun garçon** : la délégation est composée de $5$ filles, ce qui donne $\binom{6}{5}=6$ possibilités ;
- **exactement un garçon** : on choisit le garçon ($\binom{9}{1}=9$ façons) puis $4$ filles parmi $6$ ($\binom{6}{4}=\binom{6}{2}=15$ façons), soit
$$9\times 15=135$$
délégations.

Par le principe additif, le nombre total de délégations contenant au plus un garçon est
$$6+135=141.$$
La bonne réponse est donc la troisième proposition : $141$ (indice 2).

Vérification par cohérence : $141$ est bien inférieur au total $3\,003$, et le cas « au moins deux garçons » en compte $3\,003-141=2\,862$.`,
          skills: ["Combinaisons", "Principe additif", "Cas disjoints"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Sommes de coefficients binomiaux",
      statement: r`Pour tout entier $n\geqslant 1$, on pose
$$S_n=\sum_{k=0}^{n}\binom{n}{k},\qquad T_n=\sum_{k=0}^{n}k\binom{n}{k},\qquad A_n=\sum_{k=0}^{n}(-1)^k\binom{n}{k}.$$
On rappelle la formule du binôme de Newton : pour tous réels $a,b$ et tout entier $n\geqslant 0$, $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{\,n-k}$. On rappelle également que, pour $1\leqslant k\leqslant n$, $k\binom{n}{k}=n\binom{n-1}{k-1}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer la valeur exacte de
$$T_7=\sum_{k=0}^{7}k\binom{7}{k}.$$`,
          answer: { type: "numeric", value: 448, tolerance: 0 },
          points: 1.5,
          solution: r`Utilisons l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $n=7$ et $1\leqslant k\leqslant 7$ :
$$k\binom{7}{k}=7\binom{6}{k-1}.$$
Le terme $k=0$ est nul. En sommant pour $k$ de $1$ à $7$ :
$$T_7=\sum_{k=1}^{7}7\binom{6}{k-1}=7\sum_{j=0}^{6}\binom{6}{j},$$
en posant $j=k-1$. Or, d'après la formule du binôme avec $a=b=1$,
$$\sum_{j=0}^{6}\binom{6}{j}=(1+1)^6=2^6=64.$$
Ainsi,
$$T_7=7\times 64=448.$$
On peut vérifier directement : $T_7=1\times 7+2\times 21+3\times 35+4\times 35+5\times 21+6\times 7+7\times 1=7+42+105+140+105+42+7=448$.

La valeur exacte est donc
$$T_7=448.$$`,
          skills: ["Sommes binomiales", "Formule du binôme", "Identité k C(n,k)"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`En utilisant l'identité $k\binom{n}{k}=n\binom{n-1}{k-1}$ et la formule du binôme, exprimer $T_n=\sum_{k=0}^{n}k\binom{n}{k}$ en fonction de $n$ pour tout entier $n\geqslant 1$. (Donner l'expression en fonction de la variable $n$.)`,
          answer: { type: "expression", expected: "n*2^(n-1)", variable: "n" },
          points: 1.5,
          solution: r`Soit $n\geqslant 1$. Le terme correspondant à $k=0$ est nul, donc
$$T_n=\sum_{k=1}^{n}k\binom{n}{k}=\sum_{k=1}^{n}n\binom{n-1}{k-1}=n\sum_{k=1}^{n}\binom{n-1}{k-1},$$
en factorisant par $n$ et en utilisant $k\binom{n}{k}=n\binom{n-1}{k-1}$.

Effectuons le changement d'indice $j=k-1$ : lorsque $k$ parcourt $\{1,\dots,n\}$, $j$ parcourt $\{0,\dots,n-1\}$. Ainsi,
$$\sum_{k=1}^{n}\binom{n-1}{k-1}=\sum_{j=0}^{n-1}\binom{n-1}{j}=(1+1)^{n-1}=2^{n-1},$$
d'après la formule du binôme de Newton appliquée avec $a=b=1$.

On obtient donc, pour tout entier $n\geqslant 1$,
$$T_n=n\,2^{n-1}.$$
Interprétation combinatoire : $T_n$ compte les couples $(S,x)$ où $S$ est une partie de $\{1,\dots,n\}$ et $x\in S$ ; en choisissant d'abord $x$ ($n$ façons) puis les autres éléments de $S$ parmi les $n-1$ restants ($2^{n-1}$ façons), on retrouve $n2^{n-1}$.`,
          skills: ["Sommes binomiales", "Changement d'indice", "Formule du binôme"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Soient $E$ et $F$ deux ensembles disjoints possédant chacun $10$ éléments. En dénombrant de deux façons les parties de $E\cup F$ à $10$ éléments, calculer
$$U=\sum_{k=0}^{10}\binom{10}{k}^2.$$`,
          answer: { type: "numeric", value: 184756, tolerance: 0 },
          points: 1.5,
          solution: r`L'ensemble $E\cup F$ possède $10+10=20$ éléments (les ensembles $E$ et $F$ étant disjoints). Le nombre de parties de $E\cup F$ à $10$ éléments est donc
$$\binom{20}{10}.$$

Dénombrons maintenant ces parties selon le nombre $k$ d'éléments qu'elles contiennent dans $E$. Si une partie $P$ contient $k$ éléments de $E$ (avec $0\leqslant k\leqslant 10$), elle contient $10-k$ éléments de $F$. Il y a $\binom{10}{k}$ façons de choisir les éléments de $P$ dans $E$ et $\binom{10}{10-k}=\binom{10}{k}$ façons de choisir les éléments de $P$ dans $F$ (par symétrie des coefficients binomiaux). Pour un $k$ fixé, le principe multiplicatif donne donc $\binom{10}{k}^2$ parties. Les cas correspondant à des valeurs différentes de $k$ sont disjoints, donc le principe additif donne
$$\binom{20}{10}=\sum_{k=0}^{10}\binom{10}{k}^2.$$
Ainsi,
$$U=\binom{20}{10}=\frac{20!}{10!\,10!}.$$
Par le calcul (ou par la relation $\binom{20}{10}=\dfrac{20}{10}\binom{19}{9}=2\times 92\,378$), on obtient
$$\binom{20}{10}=184\,756.$$
La valeur demandée est donc
$$U=184\,756.$$`,
          skills: ["Double comptage", "Vandermonde", "Coefficients binomiaux"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes portant sur les sommes $S_n$, $T_n$ et $A_n$ définies dans l'énoncé (pour $n\geqslant 1$), lesquelles sont vraies ?`,
          options: [
            r`$S_n=2^n$ pour tout entier $n\geqslant 1$.`,
            r`$A_n=2^{n-1}$ pour tout entier $n\geqslant 1$.`,
            r`$T_n=n\,2^{n-1}$ pour tout entier $n\geqslant 1$.`,
            r`$\displaystyle\sum_{k=0}^{n}\binom{n}{k}^2=\binom{2n-1}{n}$ pour tout entier $n\geqslant 1$.`,
            r`$\displaystyle\sum_{k=1}^{n}\binom{n}{k}=2^n-1$ pour tout entier $n\geqslant 1$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2.5,
          solution: r`Reprenons chaque proposition.

**Proposition 1 (indice 0).** En appliquant la formule du binôme avec $a=b=1$, on obtient
$$S_n=\sum_{k=0}^{n}\binom{n}{k}=(1+1)^n=2^n.$$
La proposition est vraie.

**Proposition 2 (indice 1).** En prenant $a=1$ et $b=-1$, on obtient
$$A_n=\sum_{k=0}^{n}(-1)^k\binom{n}{k}=(1-1)^n=0$$
car $n\geqslant 1$. Ainsi $A_n=0$, et non $2^{n-1}$. La proposition est fausse.

**Proposition 3 (indice 2).** C'est le résultat de la question 6 : $T_n=n\,2^{n-1}$ pour tout $n\geqslant 1$. La proposition est vraie.

**Proposition 4 (indice 3).** D'après la question 7 (avec $n$ à la place de $10$), le double comptage des parties à $n$ éléments d'une réunion de deux ensembles disjoints à $n$ éléments donne
$$\sum_{k=0}^{n}\binom{n}{k}^2=\binom{2n}{n},$$
et non $\binom{2n-1}{n}$. La proposition est fausse. (Pour $n=2$ : $\binom{2}{0}^2+\binom{2}{1}^2+\binom{2}{2}^2=1+4+1=6=\binom{4}{2}$, alors que $\binom{3}{2}=3$.)

**Proposition 5 (indice 4).** On a
$$\sum_{k=1}^{n}\binom{n}{k}=\sum_{k=0}^{n}\binom{n}{k}-\binom{n}{0}=2^n-1,$$
car $\binom{n}{0}=1$. La proposition est vraie.

Les propositions vraies sont donc les propositions 1, 3 et 5 (indices 0, 2 et 4).`,
          skills: ["Sommes binomiales", "Formule du binôme", "Vandermonde"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Chemins sur un quadrillage",
      statement: r`Dans le plan muni d'un repère orthonormé, on considère les points $O(0\,;\,0)$, $A(5\,;\,3)$, $M(2\,;\,1)$ et $N(4\,;\,2)$. Un chemin monotone de $O$ à $A$ est une suite de déplacements d'une unité vers la droite $(+1\,;\,0)$ ou vers le haut $(0\,;\,+1)$, qui part de $O$ et arrive à $A$ sans jamais redescendre ni revenir en arrière.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Combien y a-t-il de chemins monotones de $O$ à $A$ ?`,
          answer: { type: "numeric", value: 56, tolerance: 0 },
          points: 1.5,
          solution: r`Pour aller de $O(0\,;\,0)$ à $A(5\,;\,3)$, un chemin monotone comporte exactement $5$ déplacements vers la droite et $3$ déplacements vers le haut, soit $8$ déplacements au total.

Un tel chemin est entièrement déterminé par le choix des $3$ rangs occupés par les déplacements vers le haut parmi les $8$ déplacements (ou, de façon équivalente, par le choix des $5$ rangs des déplacements vers la droite). Il y a donc
$$\binom{8}{3}=\frac{8\times 7\times 6}{3\times 2\times 1}=56$$
chemins monotones de $O$ à $A$.

Le nombre demandé est donc
$$56.$$`,
          skills: ["Chemins", "Combinaisons", "Modélisation"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Combien de chemins monotones de $O$ à $A$ passent par le point $M(2\,;\,1)$ ?`,
          answer: { type: "numeric", value: 30, tolerance: 0 },
          points: 1.75,
          solution: r`Un chemin monotone de $O$ à $A$ qui passe par $M$ se décompose en deux étapes successives et indépendantes : un chemin monotone de $O$ à $M$, puis un chemin monotone de $M$ à $A$.

- **De $O(0\,;\,0)$ à $M(2\,;\,1)$** : il faut $2$ déplacements vers la droite et $1$ vers le haut, soit $3$ déplacements. Le nombre de chemins est
$$\binom{3}{1}=3.$$
- **De $M(2\,;\,1)$ à $A(5\,;\,3)$** : il faut $5-2=3$ déplacements vers la droite et $3-1=2$ vers le haut, soit $5$ déplacements. Le nombre de chemins est
$$\binom{5}{2}=10.$$

Pour chaque choix du premier tronçon, il y a $10$ choix pour le second : par le principe multiplicatif, le nombre de chemins passant par $M$ vaut
$$3\times 10=30.$$
Le nombre demandé est donc
$$30.$$`,
          skills: ["Chemins", "Principe multiplicatif", "Combinaisons"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Combien de chemins monotones de $O$ à $A$ ne passent pas par le point $M(2\,;\,1)$ ?`,
          answer: { type: "numeric", value: 26, tolerance: 0 },
          points: 1.75,
          solution: r`Le nombre total de chemins monotones de $O$ à $A$ est $\binom{8}{3}=56$ (question 9). D'après la question 10, exactement $30$ de ces chemins passent par $M(2\,;\,1)$.

Les chemins qui ne passent pas par $M$ sont donc les chemins restants :
$$56-30=26.$$
Par le principe additif, les chemins passant par $M$ et ceux ne passant pas par $M$ forment une partition de l'ensemble de tous les chemins ; on a bien $30+26=56$.

Le nombre demandé est donc
$$26.$$`,
          skills: ["Complémentaire", "Chemins", "Principe additif"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Combien de chemins monotones de $O$ à $A$ passent à la fois par $M(2\,;\,1)$ et par $N(4\,;\,2)$ ?`,
          options: [
            r`$12$`,
            r`$15$`,
            r`$18$`,
            r`$24$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 2,
          solution: r`Un chemin monotone passant par $M$ puis par $N$ (les points sont dans cet ordre car $2\leqslant 4$ et $1\leqslant 2$) se décompose en trois tronçons indépendants :

- de $O(0\,;\,0)$ à $M(2\,;\,1)$ : $2$ pas vers la droite et $1$ vers le haut, soit $\binom{3}{1}=3$ chemins ;
- de $M(2\,;\,1)$ à $N(4\,;\,2)$ : $4-2=2$ pas vers la droite et $2-1=1$ vers le haut, soit $\binom{3}{1}=3$ chemins ;
- de $N(4\,;\,2)$ à $A(5\,;\,3)$ : $5-4=1$ pas vers la droite et $3-2=1$ vers le haut, soit $\binom{2}{1}=2$ chemins.

Par le principe multiplicatif, le nombre de chemins passant par $M$ et $N$ vaut
$$3\times 3\times 2=18.$$
La bonne réponse est donc la troisième proposition : $18$ (indice 2).

Contrôle : ces $18$ chemins font partie des $30$ chemins passant par $M$ (question 10), ce qui est cohérent puisque $18\leqslant 30$.`,
          skills: ["Chemins", "Principe multiplicatif", "Combinaisons"],
        },
      ],
    },
  ],
};

export default exam;
