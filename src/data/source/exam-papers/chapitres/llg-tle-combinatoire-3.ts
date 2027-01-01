import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Combinatoire et dénombrement n°3.
 * Mots à lettres distinctes, binôme de Newton et radicaux conjugués,
 * probabilités d'un tirage simultané, applications et principe d'inclusion-exclusion.
 */
const exam: Exam = {
  id: "llg-tle-combinatoire-3",
  levelId: "terminale",
  chapterId: "tle-combinatoire",
  title: "Devoir type LLG / Henry-IV — Combinatoire et dénombrement (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : mots à lettres distinctes, binôme de Newton et radicaux conjugués, probabilités d'un tirage simultané, applications et inclusion-exclusion. L'exercice 4 est un complément hors programme strict, sans bonus. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Dénombrement",
    "Binôme de Newton",
    "Probabilités",
    "Inclusion-exclusion",
    "Hors programme (compléments)",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Mots à lettres distinctes",
      statement: r`On considère un alphabet de $10$ lettres composé de $4$ voyelles et de $6$ consonnes. Un mot de $5$ lettres est dit **sans répétition** si ses cinq lettres sont toutes distinctes.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Combien de mots de $5$ lettres sans répétition peut-on former avec cet alphabet ?`,
          answer: { type: "numeric", value: 30240, tolerance: 0 },
          points: 1.5,
          solution: r`Un mot de $5$ lettres sans répétition est une liste ordonnée de $5$ lettres distinctes choisies parmi les $10$ lettres de l'alphabet : c'est un arrangement de $5$ éléments parmi $10$.

On choisit successivement la première lettre ($10$ possibilités), la deuxième ($9$ possibilités, la première étant exclue), la troisième ($8$ possibilités), la quatrième ($7$ possibilités) et la cinquième ($6$ possibilités). Par le principe multiplicatif, le nombre de mots est
$$A_{10}^{5}=10\times 9\times 8\times 7\times 6.$$
Or $10\times 9=90$, $8\times 7\times 6=336$, donc
$$A_{10}^{5}=90\times 336=30\,240.$$
On peut aussi écrire $A_{10}^{5}=\dfrac{10!}{(10-5)!}=\dfrac{10!}{5!}=30\,240$.

Le nombre de mots demandé est donc
$$30\,240.$$`,
          skills: ["Arrangements", "Principe multiplicatif"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien de mots de $5$ lettres sans répétition contiennent exactement $2$ voyelles et $3$ consonnes ?`,
          answer: { type: "numeric", value: 14400, tolerance: 0 },
          points: 1.5,
          solution: r`Pour former un tel mot, on procède en deux étapes :

1. **Choisir les lettres.** On choisit $2$ voyelles parmi les $4$ voyelles, soit $\binom{4}{2}=6$ choix, puis $3$ consonnes parmi les $6$ consonnes, soit $\binom{6}{3}=\dfrac{6\times 5\times 4}{6}=20$ choix. Cela donne
$$\binom{4}{2}\times\binom{6}{3}=6\times 20=120$$
ensembles de $5$ lettres possibles.
2. **Ordonner les $5$ lettres choisies.** Chaque ensemble de $5$ lettres distinctes peut être disposé de $5!=120$ façons pour former un mot.

Par le principe multiplicatif, le nombre de mots contenant exactement $2$ voyelles et $3$ consonnes est
$$120\times 120=14\,400.$$

Le nombre demandé est donc
$$14\,400.$$`,
          skills: ["Combinaisons", "Permutations", "Principe multiplicatif"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les mots de $5$ lettres sans répétition contenant exactement $2$ voyelles et $3$ consonnes, combien commencent par une consonne ?`,
          options: [
            r`$4\,320$`,
            r`$5\,760$`,
            r`$8\,640$`,
            r`$11\,520$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 2,
          solution: r`Il y a $14\,400$ mots de ce type d'après la question 2. Nous pouvons raisonner par étapes.

- **Première lettre.** C'est une consonne : il y a $6$ choix.
- **Positions des deux voyelles parmi les quatre positions restantes.** Il y a $\binom{4}{2}=6$ choix.
- **Remplissage des deux positions de voyelles.** On choisit $2$ voyelles distinctes parmi $4$ et on les place dans l'ordre : $A_{4}^{2}=4\times 3=12$ possibilités.
- **Remplissage des deux positions de consonnes restantes.** On choisit $2$ consonnes distinctes parmi les $5$ consonnes non utilisées et on les place dans l'ordre : $A_{5}^{2}=5\times 4=20$ possibilités.

Le principe multiplicatif donne
$$6\times 6\times 12\times 20=36\times 240=8\,640.$$
La bonne réponse est donc la troisième proposition : $8\,640$ (indice 2).

Autre méthode : pour chaque ensemble de $5$ lettres (contenant $3$ consonnes et $2$ voyelles), parmi les $5!=120$ mots obtenus, la première lettre est une consonne dans exactement $\dfrac{3}{5}$ des cas, soit $72$ mots. Comme il y a $\binom{6}{3}\binom{4}{2}=120$ ensembles de lettres, on retrouve $120\times 72=8\,640$.`,
          skills: ["Dénombrement", "Arrangements", "Principe multiplicatif"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Binôme de Newton et radicaux conjugués",
      statement: r`On rappelle la formule du binôme de Newton : pour tous réels $a,b$ et tout entier $n\geqslant 0$,
$$(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{\,n-k}.$$
On considère les nombres $u=2+\sqrt{3}$ et $v=2-\sqrt{3}$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le coefficient de $x^3$ dans le développement de $(2x-1)^7$.`,
          answer: { type: "numeric", value: 280, tolerance: 0 },
          points: 1.5,
          solution: r`Appliquons la formule du binôme de Newton avec $a=2x$, $b=-1$ et $n=7$ :
$$(2x-1)^7=\sum_{k=0}^{7}\binom{7}{k}(2x)^k(-1)^{7-k}.$$
Le terme d'indice $k$ s'écrit
$$\binom{7}{k}\,2^k\,(-1)^{7-k}\,x^k.$$
Le coefficient de $x^3$ correspond donc à $k=3$ :
$$\binom{7}{3}\times 2^3\times(-1)^{7-3}=\binom{7}{3}\times 8\times 1.$$
Or
$$\binom{7}{3}=\frac{7\times 6\times 5}{3\times 2\times 1}=35.$$
Ainsi, le coefficient de $x^3$ vaut
$$35\times 8=280.$$
Le coefficient demandé est donc
$$280.$$`,
          skills: ["Formule du binôme", "Coefficient d'un terme"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Montrer que $u^5+v^5$ est un entier, puis donner sa valeur exacte.`,
          answer: { type: "numeric", value: 724, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la formule du binôme de Newton,
$$u^5=(2+\sqrt{3})^5=\sum_{k=0}^{5}\binom{5}{k}2^{5-k}(\sqrt{3})^k,$$
et
$$v^5=(2-\sqrt{3})^5=\sum_{k=0}^{5}\binom{5}{k}2^{5-k}(-\sqrt{3})^k.$$
En additionnant, les termes correspondant aux indices impairs s'annulent (ils apparaissent avec les signes opposés), tandis que les termes d'indices pairs s'ajoutent. Il reste
$$u^5+v^5=2\sum_{\substack{0\leqslant k\leqslant 5\\ k\text{ pair}}}\binom{5}{k}2^{5-k}(\sqrt{3})^k.$$
Les indices pairs sont $k=0,2,4$, et $(\sqrt{3})^{2j}=3^j$. Ainsi,
$$u^5+v^5=2\left[\binom{5}{0}2^5+\binom{5}{2}2^3\times 3+\binom{5}{4}2^1\times 3^2\right].$$
Calculons chaque terme :
$$\binom{5}{0}2^5=32,\qquad \binom{5}{2}2^3\times 3=10\times 8\times 3=240,\qquad \binom{5}{4}2\times 9=5\times 18=90.$$
D'où
$$u^5+v^5=2(32+240+90)=2\times 362=724.$$
Il s'agit bien d'un entier, dont la valeur exacte est
$$724.$$`,
          skills: ["Formule du binôme", "Radicaux conjugués", "Parité"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Pour tout entier $n\geqslant 0$, simplifier la somme
$$W_n=\sum_{k=0}^{n}\binom{n}{k}3^k$$
et donner son expression en fonction de la variable $n$.`,
          answer: { type: "expression", expected: "4^n", variable: "n" },
          points: 2,
          solution: r`La formule du binôme de Newton appliquée avec $a=3$, $b=1$ et $n$ donne, pour tout entier $n\geqslant 0$ :
$$(3+1)^n=\sum_{k=0}^{n}\binom{n}{k}3^k\times 1^{n-k}.$$
Comme $1^{n-k}=1$ pour tout $k$ compris entre $0$ et $n$, le membre de droite est exactement $W_n$. Ainsi,
$$W_n=(3+1)^n=4^n.$$
On peut vérifier sur les premières valeurs :
- pour $n=0$ : $W_0=\binom{0}{0}3^0=1=4^0$ ;
- pour $n=1$ : $W_1=1+3=4=4^1$ ;
- pour $n=2$ : $W_2=1+2\times 3+9=16=4^2$.

L'expression demandée est donc
$$W_n=4^n.$$`,
          skills: ["Formule du binôme", "Sommes binomiales"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Tirage simultané dans une urne",
      statement: r`Une urne contient $10$ boules indiscernables au toucher : $6$ boules rouges et $4$ boules blanches. On tire simultanément $3$ boules de l'urne. On suppose que tous les tirages simultanés de $3$ boules sont équiprobables.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Combien de tirages simultanés de $3$ boules peut-on effectuer ?`,
          answer: { type: "numeric", value: 120, tolerance: 0 },
          points: 1.5,
          solution: r`Un tirage simultané de $3$ boules est entièrement déterminé par l'ensemble des $3$ boules tirées : l'ordre du tirage n'intervient pas et une boule ne peut pas être tirée deux fois. Le nombre de tirages possibles est donc
$$\binom{10}{3}=\frac{10\times 9\times 8}{3\times 2\times 1}.$$
Or $10\times 9\times 8=720$ et $3!=6$, donc
$$\binom{10}{3}=\frac{720}{6}=120.$$
Le nombre de tirages simultanés possibles est donc
$$120.$$`,
          skills: ["Combinaisons", "Tirage simultané"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Calculer la probabilité que les trois boules tirées soient de la même couleur.`,
          answer: { type: "numeric", value: 0.2 },
          points: 1.75,
          solution: r`L'univers des possibles est l'ensemble des $\binom{10}{3}=120$ tirages simultanés, supposés équiprobables. Notons $E$ l'événement « les trois boules tirées sont de la même couleur ».

Les trois boules sont de la même couleur si elles sont toutes rouges ou toutes blanches ; ces deux cas sont disjoints.

- **Trois boules rouges** : on choisit $3$ boules parmi les $6$ boules rouges, soit $\binom{6}{3}=20$ tirages.
- **Trois boules blanches** : on choisit $3$ boules parmi les $4$ boules blanches, soit $\binom{4}{3}=4$ tirages.

Le nombre de tirages favorables est donc $20+4=24$, et
$$P(E)=\frac{24}{120}=\frac{1}{5}=0{,}2.$$
La probabilité demandée est donc
$$P(E)=\frac{1}{5}=0{,}2.$$`,
          skills: ["Probabilités", "Combinaisons", "Cas disjoints"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Parmi les propositions suivantes concernant ce tirage simultané, lesquelles sont vraies ?`,
          options: [
            r`La probabilité de tirer exactement deux boules rouges est $\dfrac{1}{2}$.`,
            r`La probabilité de tirer au moins une boule rouge est $\dfrac{29}{30}$.`,
            r`La probabilité de tirer au plus une boule rouge est $\dfrac{1}{3}$.`,
            r`La probabilité de tirer trois boules de couleurs différentes est $\dfrac{1}{3}$.`,
            r`La probabilité de tirer exactement deux boules blanches est $\dfrac{1}{2}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Rappelons que le nombre total de tirages est $\binom{10}{3}=120$ et que tous les tirages sont équiprobables. Analysons chaque proposition.

**Proposition 1 (indice 0) : exactement deux boules rouges.** On choisit $2$ boules rouges parmi $6$ ($\binom{6}{2}=15$ façons) et $1$ boule blanche parmi $4$ ($\binom{4}{1}=4$ façons), soit
$$15\times 4=60$$
tirages favorables. La probabilité vaut $\dfrac{60}{120}=\dfrac{1}{2}$. La proposition est vraie.

**Proposition 2 (indice 1) : au moins une boule rouge.** L'événement contraire est « aucune boule rouge », c'est-à-dire « les trois boules sont blanches ». Il y a $\binom{4}{3}=4$ tirages sans boule rouge, donc
$$P(\text{au moins une rouge})=1-\frac{4}{120}=1-\frac{1}{30}=\frac{29}{30}.$$
La proposition est vraie.

**Proposition 3 (indice 2) : au plus une boule rouge.** Deux cas disjoints : aucune boule rouge ($\binom{4}{3}=4$ tirages) ou exactement une boule rouge ($\binom{6}{1}\binom{4}{2}=6\times 6=36$ tirages). Il y a donc $4+36=40$ tirages favorables et
$$P(\text{au plus une rouge})=\frac{40}{120}=\frac{1}{3}.$$
La proposition est vraie.

**Proposition 4 (indice 3) : trois boules de couleurs différentes.** L'urne ne contient que deux couleurs, rouge et blanche : il est impossible d'obtenir trois couleurs différentes. La probabilité est $0$, et non $\dfrac{1}{3}$. La proposition est fausse.

**Proposition 5 (indice 4) : exactement deux boules blanches.** On choisit $2$ boules blanches parmi $4$ ($\binom{4}{2}=6$ façons) et $1$ boule rouge parmi $6$ ($6$ façons), soit $36$ tirages favorables. La probabilité vaut
$$\frac{36}{120}=\frac{3}{10},$$
et non $\dfrac{1}{2}$. La proposition est fausse.

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Probabilités", "Événement contraire", "Combinaisons"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Applications et inclusion-exclusion (hors programme strict)",
      statement: r`Le principe d'inclusion-exclusion à trois ensembles, utilisé dans cet exercice, est un complément hors programme strict, signalé comme classique des grands lycées ; les questions sont notées comme les autres, sans bonus.

On considère les ensembles $E=\{1,2,3,4,5\}$ et $F=\{a,b,c\}$. Une application $f$ de $E$ dans $F$ est dite **surjective** si tout élément de $F$ possède au moins un antécédent dans $E$. Pour $x\in F$, on note $A_x$ l'ensemble des applications $f:E\to F$ qui ne prennent jamais la valeur $x$ (c'est-à-dire telles que $f(t)\neq x$ pour tout $t\in E$).`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Combien y a-t-il d'applications de $E$ dans $F$ ?`,
          answer: { type: "numeric", value: 243, tolerance: 0 },
          points: 1.5,
          solution: r`Une application $f:E\to F$ est entièrement déterminée par la donnée des cinq images $f(1),f(2),f(3),f(4),f(5)$, chacune choisie dans $F$.

Pour chacun des $5$ éléments de $E$, il y a $3$ choix dans $F$ (les valeurs $a$, $b$ ou $c$), et ces choix sont indépendants les uns des autres. Par le principe multiplicatif, le nombre d'applications de $E$ dans $F$ est
$$3^5=243.$$
On peut aussi voir une application comme une $5$-liste d'éléments de $F$ : il y en a $3^5$.

Le nombre demandé est donc
$$243.$$`,
          skills: ["Applications", "Principe multiplicatif", "Listes"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Justifier que $|A_a|=|A_b|=|A_c|=2^5$, que $|A_a\cap A_b|=|A_a\cap A_c|=|A_b\cap A_c|=1$ et que $|A_a\cap A_b\cap A_c|=0$. En déduire le cardinal de $A_a\cup A_b\cup A_c$.`,
          answer: { type: "numeric", value: 93, tolerance: 0 },
          points: 1.75,
          solution: r`**Calcul de $|A_a|$.** Une application de $A_a$ ne prend jamais la valeur $a$ : ses valeurs sont donc dans $\{b,c\}$. Pour chacun des $5$ éléments de $E$, il y a $2$ choix, d'où $|A_a|=2^5=32$. De même, $|A_b|=|A_c|=32$.

**Intersections deux à deux.** Une application de $A_a\cap A_b$ ne prend ni la valeur $a$ ni la valeur $b$ : elle est donc constamment égale à $c$. Il n'y a qu'une seule telle application, donc $|A_a\cap A_b|=1$. De même, $|A_a\cap A_c|=1$ (application constante égale à $b$) et $|A_b\cap A_c|=1$ (application constante égale à $a$).

**Intersection triple.** Une application de $A_a\cap A_b\cap A_c$ ne prend aucune des trois valeurs $a,b,c$ : c'est impossible puisque $F=\{a,b,c\}$ et que $E$ n'est pas vide. Donc $|A_a\cap A_b\cap A_c|=0$.

**Réunion.** Les ensembles $A_a,A_b,A_c$ ne sont pas disjoints deux à deux : on ne peut pas additionner simplement leurs cardinaux. Comptons les applications de la réunion en utilisant le principe d'inclusion-exclusion :
$$|A_a\cup A_b\cup A_c|=|A_a|+|A_b|+|A_c|-|A_a\cap A_b|-|A_a\cap A_c|-|A_b\cap A_c|+|A_a\cap A_b\cap A_c|.$$
En remplaçant par les valeurs calculées :
$$|A_a\cup A_b\cup A_c|=3\times 32-3\times 1+0=96-3=93.$$
Le cardinal demandé est donc
$$93.$$
*Interprétation :* $A_a\cup A_b\cup A_c$ est l'ensemble des applications qui ne sont pas surjectives (elles oublient au moins une valeur de $F$).`,
          skills: ["Inclusion-exclusion", "Applications", "Cardinaux"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`En déduire le nombre d'applications surjectives de $E$ dans $F$.`,
          options: [
            r`$90$`,
            r`$120$`,
            r`$150$`,
            r`$180$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`Une application de $E$ dans $F$ est surjective si et seulement si elle n'appartient à aucun des ensembles $A_a$, $A_b$, $A_c$, c'est-à-dire si et seulement si elle n'appartient pas à leur réunion.

Le nombre total d'applications de $E$ dans $F$ est $3^5=243$ (question 10) et le nombre d'applications non surjectives est $|A_a\cup A_b\cup A_c|=93$ (question 11). Le nombre d'applications surjectives vaut donc
$$243-93=150.$$
La bonne réponse est donc la troisième proposition : $150$ (indice 2).

*Vérification par un autre comptage.* Si $f$ est surjective, les cardinaux des images réciproques de $a,b,c$ forment une partition de $E$ en trois parties non vides. Deux types de répartition sont possibles :
- type $(3,1,1)$ : on choisit la valeur prise $3$ fois ($3$ choix), les $3$ éléments correspondants ($\binom{5}{3}=10$ choix), puis on attribue les deux éléments restants aux deux autres valeurs ($2$ choix), soit $3\times 10\times 2=60$ applications ;
- type $(2,2,1)$ : on choisit la valeur prise $1$ fois ($3$ choix), l'élément correspondant ($5$ choix), puis on répartit les $4$ éléments restants en deux paquets de $2$ pour les deux autres valeurs ($\binom{4}{2}=6$ choix), soit $3\times 5\times 6=90$ applications.

Au total, $60+90=150$ applications surjectives, ce qui confirme le résultat.`,
          skills: ["Surjections", "Inclusion-exclusion", "Applications"],
        },
      ],
    },
  ],
};

export default exam;
