import { enrichChapter, extendChapter, makeChapter, type Chapter, type Exercise } from "./types";
import { coursSeconde1 } from "./cours-seconde-1";
import { coursSeconde1b } from "./cours-seconde-1b";
import { coursSeconde2 } from "./cours-seconde-2";
import { coursSeconde3 } from "./cours-seconde-3";
import { coursSeconde4 } from "./cours-seconde-4";
import { coursSeconde5 } from "./cours-seconde-5";
import { coursSeconde6 } from "./cours-seconde-6";
import { secondeExtrasA } from "./seconde-extras-a";
import { secondeExtrasB } from "./seconde-extras-b";
import { grandsLyceesSecondeA } from "./grands-lycees-seconde-a";
import { grandsLyceesSecondeB } from "./grands-lycees-seconde-b";
import { banqueSeconde1 } from "./banque-seconde-1";
import { banqueSeconde2 } from "./banque-seconde-2";
import { banqueSeconde3 } from "./banque-seconde-3";
import { banqueSeconde4 } from "./banque-seconde-4";

const r = String.raw;

/** Transforme une liste d'exercices sans leurs champs techniques. */
export type RawExercise = Omit<Exercise, "id" | "chapterId" | "levelId">;

const ch1 = makeChapter("seconde", {
  id: "2nde-logique",
  number: 1,
  title: "Logique, ensembles et raisonnement",
  subtitle: "Le langage commun de toutes les mathématiques",
  theme: "Transversal",
  trimester: 1,
  description:
    "Apprendre à lire, écrire et nier une proposition mathématique, puis découvrir les grandes méthodes de démonstration qui reviendront toute l'année.",
  objectives: [
    "Utiliser les quantificateurs ∀ et ∃ et savoir les nier",
    "Distinguer implication, réciproque et contraposée",
    "Rédiger une démonstration directe, par contraposée, par l'absurde ou par disjonction de cas",
    "Manipuler réunion, intersection, complémentaire et produit cartésien",
  ],
  course: [
    {
      title: "1. Ensembles et logique",
      body: r`
Un **ensemble** est une collection d'objets appelés ses éléments. On écrit $x \in E$ lorsque $x$ appartient à $E$, et $A \subset E$ lorsque tous les éléments de $A$ sont dans $E$.

Les principaux ensembles de nombres s'emboîtent :
$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}.$$
On note $\mathbb{N}$ les entiers naturels, $\mathbb{Z}$ les entiers relatifs, $\mathbb{D}$ les décimaux, $\mathbb{Q}$ les rationnels et $\mathbb{R}$ les réels.

Pour deux parties $A$ et $B$ d'un ensemble $E$ :
- la **réunion** $A \cup B$ contient les éléments qui appartiennent à $A$ ou à $B$ (ou aux deux) ;
- l'**intersection** $A \cap B$ contient les éléments qui appartiennent à la fois à $A$ et à $B$ ;
- le **complémentaire** $\overline{A}$ dans $E$ contient les éléments de $E$ qui ne sont pas dans $A$.

> **À retenir.** $A \subset B$ équivaut à $A \cup B = B$, ce qui équivaut aussi à $A \cap B = A$.

Le **produit cartésien** $A \times B$ est l'ensemble des couples $(a,b)$ avec $a \in A$ et $b \in B$. Le plan est ainsi $\mathbb{R} \times \mathbb{R} = \mathbb{R}^2$.
`,
    },
    {
      title: "2. Implication, équivalence et quantificateurs",
      body: r`
Une **proposition** est soit vraie, soit fausse. L'implication « $P \Rightarrow Q$ » signifie : si $P$ est vraie, alors $Q$ est vraie. Sa **contraposée** est « $\overline{Q} \Rightarrow \overline{P}$ » : elle a exactement la même valeur de vérité. Sa **réciproque** « $Q \Rightarrow P$ » n'est pas toujours vraie.

L'équivalence « $P \Leftrightarrow Q$ » signifie que $P \Rightarrow Q$ et $Q \Rightarrow P$. Le symbole $\forall$ se lit « pour tout » et $\exists$ se lit « il existe ».

> **Négation.** $\overline{\forall x \in E,\ P(x)}$ équivaut à $\exists x \in E,\ \overline{P(x)}$. De même, $\overline{\exists x \in E,\ P(x)}$ équivaut à $\forall x \in E,\ \overline{P(x)}$.

**Exemple.** La négation de « pour tout réel $x$, $x^2 \ge 0$ » est « il existe un réel $x$ tel que $x^2 < 0$ ». Pour réfuter un énoncé universel, un seul **contre-exemple** suffit.
`,
    },
    {
      title: "3. Les méthodes de démonstration",
      body: r`
- **Démonstration directe** : on part de l'hypothèse et on enchaîne des implications jusqu'à la conclusion.
- **Démonstration par contraposée** : pour prouver $P \Rightarrow Q$, on prouve $\overline{Q} \Rightarrow \overline{P}$.
- **Démonstration par l'absurde** : on suppose $P$ vraie et $Q$ fausse, et on aboutit à une contradiction.
- **Disjonction des cas** : on partage les situations en plusieurs cas exhaustifs (par exemple $n$ pair ou $n$ impair) et on traite chacun.
- **Contre-exemple** : pour prouver qu'un énoncé universel est faux.

**Exemple.** Montrons que si $n$ est impair, alors $n^2$ est impair. Il existe $k \in \mathbb{Z}$ tel que $n = 2k+1$. Alors $n^2 = 4k^2+4k+1 = 2(2k^2+2k)+1$, qui est bien impair.
`,
    },
  ],
  methods: [
    {
      title: "Nier une proposition quantifiée",
      body: r`
1. Repérer les quantificateurs et les inverser : $\forall \leftrightarrow \exists$.
2. Nier le membre de droite sans oublier de changer le sens des inégalités.
3. Traduire en français naturel.

**Exemple.** « Il existe $x \in \mathbb{R}$ tel que $f(x) > 2$ » a pour négation « pour tout $x \in \mathbb{R}$, $f(x) \le 2$ ».
`,
    },
    {
      title: "Prouver qu'une implication est fausse",
      body: r`
On cherche un objet qui vérifie l'hypothèse mais pas la conclusion : c'est un **contre-exemple**. On l'écrit explicitement, puis on vérifie les deux conditions.

**Exemple.** « Pour tout réel $x$, $x^2 \ge x$ » est faux : pour $x = \frac12$, $x^2 = \frac14 < \frac12$.
`,
    },
    {
      title: "Écrire une démonstration par l'absurde",
      body: r`
1. On annonce : « Supposons par l'absurde que… ».
2. On suppose donc la négation de la conclusion, l'hypothèse restant vraie.
3. On raisonne jusqu'à obtenir une contradiction (par exemple $1 \le 0$, ou un nombre à la fois pair et impair).
4. On conclut : l'hypothèse de départ était fausse, donc la conclusion est vraie.
`,
    },
  ],
  exercises: [
    {
      title: "Négation d'un énoncé universel",
      prompt: r`Quelle est la négation de la proposition « pour tout réel $x$, $f(x) \le 1$ » ?`,
      type: "qcm",
      options: [
        r`Pour tout réel $x$, $f(x) > 1$.`,
        r`Il existe un réel $x$ tel que $f(x) > 1$.`,
        r`Il existe un réel $x$ tel que $f(x) \le 1$.`,
        r`Pour tout réel $x$, $f(x) \ge 1$.`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Le « pour tout » devient « il existe » et l'inégalité stricte est le contraire de ≤.",
      solution: r`La négation de « $\forall x \in \mathbb{R},\ f(x) \le 1$ » est « $\exists x \in \mathbb{R},\ f(x) > 1$ ».`,
      difficulty: 1,
      skills: ["Quantificateurs", "Négation"],
    },
    {
      title: "Contraposée",
      prompt: r`Quelle est la contraposée de l'implication « si $n$ est pair, alors $n^2$ est pair » ?`,
      type: "qcm",
      options: [
        r`Si $n^2$ est pair, alors $n$ est pair.`,
        r`Si $n$ est impair, alors $n^2$ est impair.`,
        r`Si $n^2$ est impair, alors $n$ est impair.`,
        r`Si $n$ est impair, alors $n^2$ est pair.`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: "On échange hypothèse et conclusion, et on nie les deux.",
      solution: r`L'implication est $P \Rightarrow Q$ avec $P$ : « $n$ est pair » et $Q$ : « $n^2$ est pair ». La contraposée est $\overline{Q} \Rightarrow \overline{P}$ : « si $n^2$ est impair, alors $n$ est impair ».`,
      difficulty: 1,
      skills: ["Contraposée"],
    },
    {
      title: "Traduire une inclusion",
      prompt: r`Pour deux parties $A$ et $B$ d'un même ensemble, laquelle de ces égalités est équivalente à $A \subset B$ ?`,
      type: "qcm",
      options: [
        r`$A \cap B = B$`,
        r`$A \cup B = B$`,
        r`$A \cup B = A$`,
        r`$A \cap B = \varnothing$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Si A est contenu dans B, que devient la réunion de A et B ?",
      solution: r`Si $A \subset B$, tout élément de $A \cup B$ est dans $B$, et $B \subset A \cup B$, donc $A \cup B = B$. La réciproque est immédiate : tout élément de $A$ appartient à $A \cup B = B$, donc $A \subset B$.`,
      difficulty: 1,
      skills: ["Ensembles"],
    },
    {
      title: "Trouver un contre-exemple",
      prompt: r`Donner un contre-exemple à l'affirmation : « pour tout réel $x$, $x^2 \ge x$ ». (Par exemple sous la forme d'une fraction.)`,
      type: "short",
      answer: { type: "short", accepted: ["1/2", "0,5", "0.5", "x=1/2", "x = 1/2", "un demi"] },
      hint: "Cherche un réel strictement compris entre 0 et 1.",
      solution: r`Pour $x = \frac12$, on a $x^2 = \frac14$ et $\frac14 < \frac12$. Donc $x^2 \ge x$ est faux pour $x = \frac12$.`,
      difficulty: 2,
      skills: ["Contre-exemple"],
    },
    {
      title: "Réfuter une implication",
      prompt: r`Quel réel permet de montrer que l'implication « $x^2 = 4 \Rightarrow x = 2$ » est fausse ?`,
      type: "qcm",
      options: [r`$x = 0$`, r`$x = -2$`, r`$x = \frac12$`, r`$x = 4$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Cherche un nombre dont le carré vaut 4 sans être égal à 2.",
      solution: r`Pour $x = -2$, on a bien $x^2 = 4$, mais $x \ne 2$. L'implication est donc fausse.`,
      difficulty: 1,
      skills: ["Contre-exemple", "Implication"],
    },
    {
      title: "Reste d'un carré impair",
      prompt: r`Lorsque $n$ est un entier impair, quel est le reste de la division euclidienne de $n^2$ par $4$ ?`,
      type: "short",
      answer: { type: "short", accepted: ["1", "un"] },
      hint: r`Écris $n = 2k+1$ et développe $n^2$.`,
      solution: r`$n = 2k+1$ donc $n^2 = 4k^2+4k+1 = 4(k^2+k)+1$. Le reste de la division par 4 est donc $1$.`,
      difficulty: 2,
      skills: ["Disjonction de cas", "Arithmétique"],
    },
  ],
});

const ch2 = makeChapter("seconde", {
  id: "2nde-reels",
  number: 2,
  title: "Nombres réels, intervalles et valeur absolue",
  subtitle: "Ordre, distance et ensembles de solutions",
  theme: "Algèbre",
  trimester: 1,
  description:
    "Maîtriser les ensembles de nombres, écrire les solutions sous forme d'intervalles et utiliser la valeur absolue comme une distance.",
  objectives: [
    "Reconnaître un nombre rationnel, décimal, irrationnel",
    "Décrire et combiner des intervalles",
    "Traduire une distance par une valeur absolue et inversement",
    "Résoudre une équation ou une inéquation avec valeur absolue",
  ],
  course: [
    {
      title: "1. Les ensembles de nombres",
      body: r`
Un nombre **décimal** possède un développement décimal fini : $\frac34 = 0{,}75 \in \mathbb{D}$. Un nombre **rationnel** s'écrit comme quotient de deux entiers : $\frac13 \in \mathbb{Q}$, mais son développement décimal est infini périodique.

> **À retenir.** $\frac13$ n'est pas décimal, et $\sqrt2$ n'est pas rationnel.

**Preuve que $\sqrt2$ est irrationnel.** Supposons $\sqrt2 = \frac{p}{q}$ avec $p,q$ entiers, $q \ne 0$, et la fraction irréductible. Alors $p^2 = 2q^2$, donc $p^2$ est pair, donc $p$ est pair : $p = 2p'$. On obtient $4p'^2 = 2q^2$, soit $q^2 = 2p'^2$, donc $q$ est pair. Contradiction avec la fraction irréductible : $\sqrt2 \notin \mathbb{Q}$.
`,
    },
    {
      title: "2. Intervalles de ℝ",
      body: r`
Un **intervalle** est un ensemble de réels sans trou. On note par exemple :
$$[a;b] = \{x \in \mathbb{R} \mid a \le x \le b\}, \qquad ]a;+\infty[ = \{x \in \mathbb{R} \mid x > a\}.$$

L'intersection de deux intervalles se lit comme « ce qui est dans les deux à la fois » ; la réunion comme « ce qui est dans l'un ou dans l'autre ».

**Exemple.** $[-2;3] \cap ]1;5] = ]1;3]$ et $[-2;3] \cup ]1;5] = [-2;5]$.

**Valeur absolue.** Pour $a \in \mathbb{R}$ :
$$|a| = \begin{cases} a & \text{si } a \ge 0 \\ -a & \text{si } a < 0 \end{cases}$$
Sur la droite réelle, $|x-y|$ est la **distance** entre $x$ et $y$. En particulier $|x| = d(x;0)$.
`,
    },
    {
      title: "3. Valeur absolue et distance",
      body: r`
Soit $a \in \mathbb{R}$ et $r > 0$. L'ensemble des réels $x$ tels que $|x-a| \le r$ est l'intervalle $[a-r\,;\,a+r]$. De même :
$$|x-a| = r \iff x = a-r \text{ ou } x = a+r.$$

**Exemple.** $|x-3| \le 5 \iff x \in [3-5\,;\,3+5] = [-2\,;\,8]$.

> **Piège classique.** $|x+2| = |x-(-2)|$ : le centre est $-2$, pas $2$. Ainsi $|x+2| < 3 \iff x \in ]-5\,;\,1[$.

**Encadrement.** Si $a \le x \le b$ et $c \le y \le d$, alors $a+c \le x+y \le b+d$. Pour un produit, il faut tenir compte des signes. Enfin $x^2 \le y^2 \iff |x| \le |y|$.
`,
    },
  ],
  methods: [
    {
      title: "Résoudre |x − a| ≤ r",
      body: r`
1. Vérifier que $r \ge 0$ (sinon il n'y a pas de solution).
2. Remplacer par $a-r \le x \le a+r$.
3. Conclure par un intervalle fermé.

Pour $|x-a| \ge r$, on obtient la réunion de deux intervalles : $]-\infty;a-r] \cup [a+r;+\infty[$.
`,
    },
    {
      title: "Déterminer une intersection d'intervalles",
      body: r`
1. Représenter mentalement (ou sur un axe) les deux intervalles.
2. Garder les réels présents dans les deux.
3. Attention aux bornes : une borne exclue dans l'un des intervalles reste exclue dans l'intersection.
`,
    },
    {
      title: "Comparer deux réels",
      body: r`
Pour comparer $A$ et $B$, on étudie le signe de $A-B$ :
- si $A-B > 0$, alors $A > B$ ;
- si $A-B < 0$, alors $A < B$.

**Exemple.** Pour $x \in ]0;1[$, $\frac1x - \frac1{x^2} = \frac{x-1}{x^2} < 0$, donc $\frac1x < \frac1{x^2}$.
`,
    },
  ],
  exercises: [
    {
      title: "Distance entre deux nombres",
      prompt: r`Quelle est la distance entre $-3$ et $5$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8 },
      hint: "La distance est la valeur absolue de la différence.",
      solution: r`$d(-3\,;5) = |5-(-3)| = |8| = 8$.`,
      difficulty: 1,
      skills: ["Valeur absolue", "Distance"],
    },
    {
      title: "Inéquation avec valeur absolue",
      prompt: r`Quel est le plus grand entier solution de l'inéquation $|x-3| \le 5$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8 },
      hint: r`$|x-3| \le 5$ équivaut à $-5 \le x-3 \le 5$.`,
      solution: r`$|x-3| \le 5 \iff -5 \le x-3 \le 5 \iff -2 \le x \le 8$. Le plus grand entier solution est $8$.`,
      difficulty: 2,
      skills: ["Valeur absolue", "Inéquations"],
    },
    {
      title: "Valeur absolue et intervalle",
      prompt: r`À quel ensemble appartient $x$ lorsque $|x+2| < 3$ ?`,
      type: "qcm",
      options: [r`$]-5\,;\,1[$`, r`$]-1\,;\,5[$`, r`$]-5\,;\,5[$`, r`$]-\infty\,;\,-5[ \cup ]1\,;\,+\infty[$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$|x+2| = |x-(-2)|$ : le centre est $-2$.`,
      solution: r`$|x+2| < 3 \iff -3 < x+2 < 3 \iff -5 < x < 1$. L'ensemble des solutions est $]-5\,;\,1[$.`,
      difficulty: 2,
      skills: ["Valeur absolue", "Intervalles"],
    },
    {
      title: "Simplifier une valeur absolue",
      prompt: r`Écrire $|\sqrt2 - 1|$ sans valeur absolue (valeur exacte).`,
      type: "expression",
      answer: { type: "expression", expected: "sqrt(2)-1", variable: "x" },
      hint: r`Compare $\sqrt2$ et $1$ : lequel est le plus grand ?`,
      solution: r`Comme $\sqrt2 > 1$, on a $\sqrt2 - 1 > 0$, donc $|\sqrt2 - 1| = \sqrt2 - 1$.`,
      difficulty: 1,
      skills: ["Valeur absolue", "Racines carrées"],
    },
    {
      title: "Simplifier une racine carrée",
      prompt: r`Simplifier $\sqrt{(3-\sqrt5)^2}$ (valeur exacte).`,
      type: "expression",
      answer: { type: "expression", expected: "3-sqrt(5)", variable: "x" },
      hint: r`$\sqrt{a^2} = |a|$ et compare $3$ et $\sqrt5$.`,
      solution: r`$\sqrt{(3-\sqrt5)^2} = |3-\sqrt5|$. Or $3 = \sqrt9 > \sqrt5$, donc $3-\sqrt5 > 0$ et le résultat est $3-\sqrt5$.`,
      difficulty: 2,
      skills: ["Racines carrées", "Valeur absolue"],
    },
    {
      title: "Équation avec valeur absolue",
      prompt: r`Quel est l'ensemble des solutions de $|x-1| = 3$ ?`,
      type: "qcm",
      options: [r`$\{-2\,;\,4\}$`, r`$\{4\}$`, r`$\{-4\,;\,2\}$`, r`$\{-2\,;\,-4\}$`],
      answer: { type: "qcm", correct: [0] },
      hint: "La distance à 1 vaut 3 : deux possibilités, à gauche et à droite de 1.",
      solution: r`$|x-1| = 3 \iff x-1 = 3$ ou $x-1 = -3 \iff x = 4$ ou $x = -2$. Donc $S = \{-2\,;\,4\}$.`,
      difficulty: 1,
      skills: ["Valeur absolue", "Équations"],
    },
  ],
});

const ch3 = makeChapter("seconde", {
  id: "2nde-arithmetique",
  number: 3,
  title: "Arithmétique : multiples, diviseurs et nombres premiers",
  subtitle: "La structure cachée des entiers",
  theme: "Algèbre",
  trimester: 1,
  description:
    "Divisibilité, division euclidienne, nombres premiers, décomposition en facteurs premiers, PGCD et PPCM : les outils de base du raisonnement arithmétique.",
  objectives: [
    "Utiliser la division euclidienne et la notion de congruence",
    "Décomposer un entier en facteurs premiers",
    "Calculer un PGCD et un PPCM",
    "Démontrer une propriété de divisibilité",
  ],
  course: [
    {
      title: "1. Divisibilité et division euclidienne",
      body: r`
Soient $a,b \in \mathbb{Z}$ avec $b \ne 0$. On dit que $b$ **divise** $a$, et on note $b \mid a$, s'il existe $k \in \mathbb{Z}$ tel que $a = kb$. On dit alors que $a$ est un multiple de $b$.

**Division euclidienne.** Pour tout $a \in \mathbb{Z}$ et tout $b \in \mathbb{N}^*$, il existe un unique couple $(q,r)$ avec $a = bq + r$ et $0 \le r < b$. Le nombre $q$ est le quotient et $r$ le reste.

**Critères de divisibilité.** Un entier est divisible par :
- $2$ si son chiffre des unités est pair ;
- $3$ si la somme de ses chiffres est divisible par $3$ ;
- $5$ si son chiffre des unités est $0$ ou $5$ ;
- $9$ si la somme de ses chiffres est divisible par $9$.

**Propriété.** Si $d \mid a$ et $d \mid b$, alors $d \mid (a+b)$ et $d \mid (a-b)$, plus généralement $d \mid (au+bv)$ pour tous entiers $u,v$.
`,
    },
    {
      title: "2. Nombres premiers",
      body: r`
Un entier naturel $p$ est **premier** s'il possède exactement deux diviseurs : $1$ et $p$. Ainsi $2,3,5,7,11,13,\dots$ sont premiers ; $1$ n'est pas premier.

**Théorème fondamental de l'arithmétique.** Tout entier $n \ge 2$ se décompose en produit de facteurs premiers, de manière unique à l'ordre des facteurs près :
$$360 = 2^3 \times 3^2 \times 5.$$

**Test de primalité.** Pour savoir si $n$ est premier, il suffit de tester les diviseurs premiers $p$ tels que $p^2 \le n$. Par exemple, pour tester $97$, on essaie $2,3,5,7$ (car $11^2 = 121 > 97$) : aucun ne divise $97$, donc $97$ est premier.

Le **crible d'Ératosthène** consiste à rayer les multiples successifs des nombres premiers pour obtenir la liste des nombres premiers jusqu'à une borne donnée.
`,
    },
    {
      title: "3. PGCD et PPCM",
      body: r`
Le **PGCD** de deux entiers $a$ et $b$ est le plus grand diviseur commun à $a$ et $b$. Le **PPCM** est le plus petit multiple commun strictement positif.

À partir des décompositions en facteurs premiers :
- le PGCD prend les facteurs communs avec le **plus petit** exposant ;
- le PPCM prend tous les facteurs avec le **plus grand** exposant.

**Exemple.** $84 = 2^2 \times 3 \times 7$ et $126 = 2 \times 3^2 \times 7$. Donc $\mathrm{PGCD}(84,126) = 2 \times 3 \times 7 = 42$ et $\mathrm{PPCM}(84,126) = 2^2 \times 3^2 \times 7 = 252$.

**Algorithme d'Euclide.** Pour calculer le PGCD de $a$ et $b$, on effectue des divisions euclidiennes successives : le PGCD est le dernier reste non nul. De plus, pour $a,b > 0$ :
$$\mathrm{PGCD}(a,b) \times \mathrm{PPCM}(a,b) = ab.$$
`,
    },
  ],
  methods: [
    {
      title: "Calculer un PGCD par l'algorithme d'Euclide",
      body: r`
On divise le plus grand par le plus petit, puis on recommence avec le diviseur et le reste. On s'arrête au dernier reste non nul.

**Exemple.** $126 = 1 \times 84 + 42$ et $84 = 2 \times 42 + 0$, donc $\mathrm{PGCD}(126,84) = 42$.
`,
    },
    {
      title: "Prouver une divisibilité",
      body: r`
On écrit l'entier sous la forme $a = d \times k$ avec $k \in \mathbb{Z}$. Pour les carrés ou les puissances, penser aux identités remarquables et à la disjonction de cas ($n$ pair / $n$ impair).
`,
    },
    {
      title: "Utiliser un reste",
      body: r`
Si $a$ a pour reste $r$ dans la division par $b$, on écrit $a = bq + r$. Pour les puissances, on peut remplacer $a$ par $r$ dans les calculs de restes : par exemple $2^{10} = (2^3)^3 \times 2 = 8^3 \times 2$, et $1000$ modulo $7$ se calcule en remarquant $10 \equiv 3$, puis $100 \equiv 2$, etc.
`,
    },
  ],
  exercises: [
    {
      title: "PGCD par Euclide",
      prompt: "Calculer le PGCD de 126 et 84.",
      type: "numeric",
      answer: { type: "numeric", value: 42 },
      hint: "Utilise l'algorithme d'Euclide : 126 = 1 × 84 + 42.",
      solution: r`$126 = 1 \times 84 + 42$ puis $84 = 2 \times 42 + 0$. Le dernier reste non nul est $42$, donc $\mathrm{PGCD}(126,84) = 42$.`,
      difficulty: 1,
      skills: ["PGCD"],
    },
    {
      title: "PPCM",
      prompt: "Calculer le PPCM de 12 et 18.",
      type: "numeric",
      answer: { type: "numeric", value: 36 },
      hint: "Décompose : 12 = 2² × 3 et 18 = 2 × 3².",
      solution: r`$12 = 2^2 \times 3$ et $18 = 2 \times 3^2$. Donc $\mathrm{PPCM}(12,18) = 2^2 \times 3^2 = 36$. On vérifie : $\mathrm{PGCD}(12,18)=6$ et $6 \times 36 = 12 \times 18$.`,
      difficulty: 1,
      skills: ["PPCM"],
    },
    {
      title: "Nombre de diviseurs",
      prompt: r`Combien l'entier $72$ possède-t-il de diviseurs positifs ?`,
      type: "numeric",
      answer: { type: "numeric", value: 12 },
      hint: r`$72 = 2^3 \times 3^2$. Un diviseur est de la forme $2^i 3^j$ avec $0 \le i \le 3$ et $0 \le j \le 2$.`,
      solution: r`$72 = 2^3 \times 3^2$. Un diviseur positif s'écrit $2^i 3^j$ avec $i \in \{0,1,2,3\}$ et $j \in \{0,1,2\}$ : il y a $4 \times 3 = 12$ diviseurs.`,
      difficulty: 2,
      skills: ["Décomposition en facteurs premiers"],
    },
    {
      title: "Reconnaître un nombre premier",
      prompt: r`L'entier $91$ est-il premier ?`,
      type: "qcm",
      options: [r`Oui, car il n'est divisible ni par 2, ni par 3, ni par 5.`, r`Non, car $91 = 7 \times 13$.`, r`Non, car $91 = 9 \times 10 + 1$.`, r`Oui, car $91$ est impair.`],
      answer: { type: "qcm", correct: [1] },
      hint: r`Teste les diviseurs premiers $p$ tels que $p^2 \le 91$.`,
      solution: r`$7 \times 13 = 91$, donc $91$ possède un diviseur autre que $1$ et lui-même : il n'est pas premier.`,
      difficulty: 1,
      skills: ["Nombres premiers"],
    },
    {
      title: "Reste d'une puissance",
      prompt: r`Quel est le reste de la division euclidienne de $2^{10}$ par $7$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: r`$2^{10} = 1024$. Combien de fois $7$ tient-il dans $1024$ ?`,
      solution: r`$2^{10} = 1024$ et $1024 = 7 \times 146 + 2$. Le reste est donc $2$.`,
      difficulty: 2,
      skills: ["Division euclidienne"],
    },
    {
      title: "Plus petit nombre premier",
      prompt: "Quel est le plus petit nombre premier strictement supérieur à 50 ?",
      type: "numeric",
      answer: { type: "numeric", value: 53 },
      hint: "Teste 51, 52, 53 : écarte les nombres pairs et ceux dont la somme des chiffres est multiple de 3.",
      solution: r`$51 = 3 \times 17$ n'est pas premier, $52$ est pair, $53$ n'est divisible par aucun nombre premier $p \le \sqrt{53}$ (2, 3, 5, 7). Donc $53$ est premier.`,
      difficulty: 1,
      skills: ["Nombres premiers"],
    },
    {
      title: "Reste d'un carré",
      prompt: r`Un entier $n$ s'écrit $n = 4k+3$ avec $k \in \mathbb{Z}$. Quel est le reste de la division de $n^2$ par $4$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1 },
      hint: r`Développe $(4k+3)^2$.`,
      solution: r`$n^2 = (4k+3)^2 = 16k^2 + 24k + 9 = 4(4k^2+6k+2) + 1$. Le reste de la division par $4$ est $1$.`,
      difficulty: 2,
      skills: ["Divisibilité", "Développement"],
    },
  ],
});

const ch4 = makeChapter("seconde", {
  id: "2nde-calcul",
  number: 4,
  title: "Calcul algébrique : puissances, racines et factorisation",
  subtitle: "Développer, factoriser, simplifier sans erreur",
  theme: "Algèbre",
  trimester: 1,
  description:
    "Consolider les règles de calcul sur les puissances et les racines carrées, et maîtriser les identités remarquables et la factorisation.",
  objectives: [
    "Utiliser les règles de calcul sur les puissances entières",
    "Simplifier des expressions avec des racines carrées",
    "Développer et factoriser avec les identités remarquables",
    "Manipuler des fractions algébriques",
  ],
  course: [
    {
      title: "1. Puissances",
      body: r`
Pour $a,b$ réels non nuls et $m,n$ entiers relatifs :
$$a^m \times a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \qquad (ab)^n = a^n b^n.$$
On convient que $a^0 = 1$ et $a^{-n} = \frac{1}{a^n}$ pour $a \ne 0$. Attention : $(-2)^2 = 4$ alors que $-2^2 = -4$ ; les puissances de $10$ permettent d'écrire les grands nombres :
$$10^{-3} = 0{,}001, \qquad 10^6 = 1\,000\,000.$$
`,
    },
    {
      title: "2. Racines carrées",
      body: r`
Pour $a \ge 0$, $\sqrt a$ est l'unique réel positif ou nul dont le carré vaut $a$. Pour $a,b \ge 0$ :
$$\sqrt{ab} = \sqrt a\,\sqrt b, \qquad \sqrt{\frac ab} = \frac{\sqrt a}{\sqrt b}\ (b>0).$$
En revanche, il n'y a pas de règle simple pour $\sqrt{a+b}$ ! On retient aussi que
$$\sqrt{a^2} = |a|.$$

**Simplifier une racine.** On fait apparaître le plus grand carré parfait : $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt2$.

**Rendre un dénominateur rationnel.** $\frac{1}{\sqrt2} = \frac{\sqrt2}{2}$ et $\frac{1}{\sqrt3-1} = \frac{\sqrt3+1}{(\sqrt3-1)(\sqrt3+1)} = \frac{\sqrt3+1}{2}$.
`,
    },
    {
      title: "3. Développer et factoriser",
      body: r`
Les **identités remarquables** sont à connaître dans les deux sens :
$$(a+b)^2 = a^2+2ab+b^2, \qquad (a-b)^2 = a^2-2ab+b^2, \qquad (a-b)(a+b) = a^2-b^2.$$

**Développer**, c'est écrire une expression sous forme de somme. **Factoriser**, c'est l'écrire sous forme de produit. Pour factoriser, on cherche :
- un facteur commun : $x^2 - 5x = x(x-5)$ ;
- une identité remarquable : $4x^2 - 9 = (2x)^2 - 3^2 = (2x-3)(2x+3)$.

**Fractions algébriques.** On réduit au même dénominateur avant d'additionner :
$$\frac{1}{x-1} - \frac{1}{x+1} = \frac{(x+1)-(x-1)}{(x-1)(x+1)} = \frac{2}{x^2-1}.$$
`,
    },
  ],
  methods: [
    {
      title: "Factoriser par étapes",
      body: r`
1. Chercher un facteur commun (éventuellement caché : $x^2 = x \times x$).
2. Mettre ce facteur en évidence.
3. Regarder si le facteur restant est une identité remarquable.
4. Vérifier en développant mentalement.

**Exemple.** $3x^2 - 12 = 3(x^2-4) = 3(x-2)(x+2)$.
`,
    },
    {
      title: "Simplifier une expression avec racines",
      body: r`
1. Décomposer chaque nombre sous la racine en produit d'un carré parfait et d'un entier sans carré.
2. Utiliser $\sqrt{ab} = \sqrt a \sqrt b$.
3. Regrouper les termes semblables (même partie irrationnelle).

**Exemple.** $\sqrt{50} + \sqrt{18} = 5\sqrt2 + 3\sqrt2 = 8\sqrt2$.
`,
    },
    {
      title: "Réduire une fraction algébrique",
      body: r`
1. Factoriser numérateur et dénominateur.
2. Indiquer les valeurs interdites (celles qui annulent le dénominateur).
3. Simplifier les facteurs communs, jamais les termes d'une somme.

**Exemple.** $\frac{x^2-1}{x-1} = x+1$ pour $x \ne 1$.
`,
    },
  ],
  exercises: [
    {
      title: "Développer un carré",
      prompt: r`Développer et réduire $(2x-3)^2$.`,
      type: "expression",
      answer: { type: "expression", expected: "4x^2-12x+9", variable: "x" },
      hint: r`Utilise $(a-b)^2 = a^2-2ab+b^2$ avec $a = 2x$ et $b = 3$.`,
      solution: r`$(2x-3)^2 = (2x)^2 - 2 \times 2x \times 3 + 3^2 = 4x^2 - 12x + 9$.`,
      difficulty: 1,
      skills: ["Identités remarquables"],
    },
    {
      title: "Factoriser par facteur commun",
      prompt: r`Factoriser $x^2 - 5x$.`,
      type: "expression",
      answer: { type: "expression", expected: "x(x-5)", variable: "x" },
      hint: "Que vaut x² divisé par x ?",
      solution: r`$x^2 - 5x = x \times x - 5 \times x = x(x-5)$.`,
      difficulty: 1,
      skills: ["Factorisation"],
    },
    {
      title: "Différence de deux carrés",
      prompt: r`Factoriser $4x^2 - 9$.`,
      type: "expression",
      answer: { type: "expression", expected: "(2x-3)(2x+3)", variable: "x" },
      hint: r`$4x^2 = (2x)^2$ et $9 = 3^2$.`,
      solution: r`$4x^2 - 9 = (2x)^2 - 3^2 = (2x-3)(2x+3)$.`,
      difficulty: 1,
      skills: ["Identités remarquables", "Factorisation"],
    },
    {
      title: "Somme de racines",
      prompt: r`Simplifier $\sqrt{50} + \sqrt{18}$ (valeur exacte).`,
      type: "expression",
      answer: { type: "expression", expected: "8*sqrt(2)", variable: "x" },
      hint: r`$50 = 25 \times 2$ et $18 = 9 \times 2$.`,
      solution: r`$\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt2$ et $\sqrt{18} = \sqrt{9 \times 2} = 3\sqrt2$. Donc la somme vaut $8\sqrt2$.`,
      difficulty: 2,
      skills: ["Racines carrées"],
    },
    {
      title: "Racine d'un carré",
      prompt: r`Que vaut $\sqrt{(-5)^2}$ ?`,
      type: "qcm",
      options: [r`$-5$`, r`$5$`, r`$25$`, r`$-25$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`$\sqrt{a^2} = |a|$.`,
      solution: r`$\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$. La racine carrée est toujours positive ou nulle.`,
      difficulty: 1,
      skills: ["Racines carrées"],
    },
    {
      title: "Puissances négatives",
      prompt: r`Calculer $2^3 \times 2^{-5}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 0.25, tolerance: 0.0001 },
      hint: r`$a^m \times a^n = a^{m+n}$.`,
      solution: r`$2^3 \times 2^{-5} = 2^{3-5} = 2^{-2} = \frac{1}{2^2} = \frac14 = 0{,}25$.`,
      difficulty: 1,
      skills: ["Puissances"],
    },
    {
      title: "Différence de fractions algébriques",
      prompt: r`Pour $x \ne 1$ et $x \ne -1$, simplifier $\frac{1}{x-1} - \frac{1}{x+1}$.`,
      type: "expression",
      answer: { type: "expression", expected: "2/(x^2-1)", variable: "x" },
      hint: "Le dénominateur commun est $(x-1)(x+1) = x^2-1$.",
      solution: r`$\frac{1}{x-1} - \frac{1}{x+1} = \frac{(x+1) - (x-1)}{(x-1)(x+1)} = \frac{2}{x^2-1}$.`,
      difficulty: 2,
      skills: ["Fractions algébriques"],
    },
  ],
});

const ch5 = makeChapter("seconde", {
  id: "2nde-equations",
  number: 5,
  title: "Équations, inéquations et tableaux de signes",
  subtitle: "Trouver toutes les solutions, puis les écrire proprement",
  theme: "Algèbre",
  trimester: 2,
  description:
    "Résoudre des équations et inéquations polynomiales ou rationnelles simples, en s'appuyant sur la factorisation et les tableaux de signes.",
  objectives: [
    "Résoudre une équation du premier degré ou produit nul",
    "Résoudre une inéquation et donner l'ensemble des solutions",
    "Construire un tableau de signes",
    "Résoudre une inéquation quotient",
  ],
  course: [
    {
      title: "1. Équations",
      body: r`
Une **équation** du premier degré se ramène à $ax = b$. Si $a \ne 0$, l'unique solution est $x = \frac ba$.

**Équation produit nul.** $A(x)B(x) = 0$ équivaut à $A(x) = 0$ ou $B(x) = 0$. Pour l'utiliser, il faut avoir un produit égal à zéro : on factorise ou on transpose tout dans un même membre.

**Équation $x^2 = a$.** Pour $a > 0$, les solutions sont $\sqrt a$ et $-\sqrt a$. Pour $a = 0$, la seule solution est $0$. Pour $a < 0$, il n'y a pas de solution réelle.

**Équation avec quotient.** $\frac{A(x)}{B(x)} = 0 \iff A(x) = 0$ et $B(x) \ne 0$. On détermine les valeurs interdites avant de résoudre.
`,
    },
    {
      title: "2. Inéquations du premier degré",
      body: r`
Résoudre une inéquation, c'est trouver tous les réels $x$ qui la rendent vraie. On peut :
- ajouter ou retrancher un même réel aux deux membres ;
- multiplier ou diviser par un même réel **strictement positif** sans changer le sens ;
- multiplier ou diviser par un réel **strictement négatif** en **changeant le sens** de l'inégalité.

**Exemple.** $2x - 3 > 5x + 6 \iff -3x > 9 \iff x < -3$. L'ensemble des solutions est $]-\infty\,;\,-3[$.

> **Attention.** On note toujours l'ensemble des solutions sous forme d'intervalle ou de réunion d'intervalles, avec des crochets adaptés à la stricte ou large inégalité.
`,
    },
    {
      title: "3. Tableaux de signes",
      body: r`
Le signe d'une expression affine $ax+b$ change en $x = -\frac ba$ : c'est la racine. Pour un produit ou un quotient de facteurs affines :
1. on détermine les valeurs qui annulent chaque facteur ;
2. on place ces valeurs dans l'ordre croissant dans un tableau ;
3. on étudie le signe de chaque facteur ligne par ligne ;
4. on applique la règle des signes pour le produit ou le quotient.

**Exemple.** Pour $(x-1)(x+3)$ : le produit est positif sur $]-\infty;-3[ \cup ]1;+\infty[$ et négatif sur $]-3;1[$. Pour un quotient, on ajoute une **double barre** aux valeurs interdites.
`,
    },
  ],
  methods: [
    {
      title: "Résoudre une équation produit",
      body: r`
1. Factoriser complètement l'expression.
2. Écrire que chaque facteur peut être nul : $A = 0$ ou $B = 0$.
3. Résoudre chaque équation plus simple.
4. Conclure par l'ensemble des solutions $S$.

**Exemple.** $(x-2)(3x+1) = 0 \iff x = 2$ ou $x = -\frac13$, donc $S = \{-\frac13\,;\,2\}$.
`,
    },
    {
      title: "Résoudre une inéquation quotient",
      body: r`
1. Déterminer les valeurs interdites (dénominateur nul) : elles n'apparaîtront jamais dans $S$.
2. Tout mettre dans un même membre, puis réduire au même dénominateur ; ne jamais multiplier par un dénominateur de signe inconnu.
3. Faire le tableau de signes du quotient.
4. Lire les solutions en respectant le sens de l'inégalité et les valeurs interdites.
`,
    },
    {
      title: "Écrire un ensemble de solutions",
      body: r`
- Inégalité large $\le$ ou $\ge$ : crochet fermé du côté de la borne.
- Inégalité stricte $<$ ou $>$ : crochet ouvert.
- Toujours $+\infty$ ou $-\infty$ : crochet ouvert.
- Valeur interdite : double barre dans le tableau et crochet ouvert (ou borne exclue).
`,
    },
  ],
  exercises: [
    {
      title: "Équation du premier degré",
      prompt: r`Résoudre $5x - 7 = 3x + 5$.`,
      type: "numeric",
      answer: { type: "numeric", value: 6 },
      hint: "Regroupe les x à gauche et les nombres à droite.",
      solution: r`$5x - 7 = 3x + 5 \iff 2x = 12 \iff x = 6$. Donc $S = \{6\}$.`,
      difficulty: 1,
      skills: ["Équations"],
    },
    {
      title: "Équation produit nul",
      prompt: r`Quel est l'ensemble des solutions de $(x-2)(3x+1) = 0$ ?`,
      type: "qcm",
      options: [
        r`$\{-2\,;\,\frac13\}$`,
        r`$\{2\,;\,-\frac13\}$`,
        r`$\{2\,;\,\frac13\}$`,
        r`$\{-2\,;\,-\frac13\}$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Un produit est nul si et seulement si l'un de ses facteurs est nul.",
      solution: r`$(x-2)(3x+1)=0 \iff x-2=0$ ou $3x+1=0 \iff x=2$ ou $x=-\frac13$. Donc $S = \{-\frac13\,;\,2\}$.`,
      difficulty: 1,
      skills: ["Équations produit"],
    },
    {
      title: "Équation carrée",
      prompt: r`Quel est l'ensemble des solutions de $x^2 = 9$ ?`,
      type: "qcm",
      options: [r`$\{3\}$`, r`$\{-3\}$`, r`$\{-3\,;\,3\}$`, r`$\varnothing$`],
      answer: { type: "qcm", correct: [2] },
      hint: "N'oublie pas la solution négative.",
      solution: r`$x^2 = 9 \iff x = \sqrt9$ ou $x = -\sqrt9 \iff x = 3$ ou $x = -3$. Donc $S = \{-3\,;\,3\}$.`,
      difficulty: 1,
      skills: ["Équations"],
    },
    {
      title: "Inéquation du premier degré",
      prompt: r`Quel est l'ensemble des solutions de $2x - 3 > 5x + 6$ ?`,
      type: "qcm",
      options: [r`$]-3\,;\,+\infty[$`, r`$]-\infty\,;\,-3[$`, r`$]3\,;\,+\infty[$`, r`$]-\infty\,;\,3[$`],
      answer: { type: "qcm", correct: [1] },
      hint: "En soustrayant 5x, le coefficient de x devient négatif : le sens change.",
      solution: r`$2x-3 > 5x+6 \iff -3x > 9 \iff x < -3$ (on divise par $-3 < 0$ en changeant le sens). Donc $S = ]-\infty\,;\,-3[$.`,
      difficulty: 2,
      skills: ["Inéquations"],
    },
    {
      title: "Inéquation quotient",
      prompt: r`Quel est l'ensemble des solutions de $\frac{x-1}{x+2} \ge 0$ ?`,
      type: "qcm",
      options: [
        r`$[-2\,;\,1]$`,
        r`$]-\infty\,;\,-2[ \cup [1\,;\,+\infty[$`,
        r`$]-2\,;\,1]$`,
        r`$]-\infty\,;\,-2] \cup [1\,;\,+\infty[$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Valeur interdite : x = −2. Fais le tableau de signes de (x−1)/(x+2).",
      solution: r`Valeur interdite : $-2$. Le quotient est du signe de $(x-1)(x+2)$ sur son domaine. Ce produit est positif à l'extérieur des racines, donc $S = ]-\infty\,;\,-2[ \cup [1\,;\,+\infty[$.`,
      difficulty: 3,
      skills: ["Inéquations", "Tableau de signes"],
    },
    {
      title: "Valeurs interdites",
      prompt: r`Quel est l'ensemble de définition de $f(x) = \frac{1}{x^2-4}$ ?`,
      type: "qcm",
      options: [
        r`$\mathbb{R}$`,
        r`$\mathbb{R} \setminus \{-2\,;\,2\}$`,
        r`$]-2\,;\,2[$`,
        r`$\mathbb{R} \setminus \{2\}$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: r`$x^2-4 = (x-2)(x+2)$.`,
      solution: r`Le dénominateur s'annule pour $x=2$ et $x=-2$. L'ensemble de définition est donc $\mathbb{R} \setminus \{-2\,;\,2\}$.`,
      difficulty: 2,
      skills: ["Ensemble de définition", "Factorisation"],
    },
    {
      title: "Factorisation avec racine évidente",
      prompt: r`Factoriser $x^2 + 2x - 3$ (on remarque que $1$ est racine).`,
      type: "expression",
      answer: { type: "expression", expected: "(x-1)(x+3)", variable: "x" },
      hint: r`Si $1$ est racine, on peut factoriser par $(x-1)$. Développe $(x-1)(x+a)$ et identifie $a$.`,
      solution: r`$(x-1)(x+3) = x^2 + 3x - x - 3 = x^2 + 2x - 3$. La forme factorisée est donc $(x-1)(x+3)$.`,
      difficulty: 2,
      skills: ["Factorisation"],
    },
  ],
});

const ch6 = makeChapter("seconde", {
  id: "2nde-vecteurs",
  number: 6,
  title: "Vecteurs et coordonnées",
  subtitle: "Décrire translations, déplacements et alignements",
  theme: "Géométrie",
  trimester: 2,
  description:
    "Découvrir les vecteurs comme déplacements, apprendre à calculer avec leurs coordonnées et à caractériser l'alignement par le déterminant.",
  objectives: [
    "Additionner des vecteurs et utiliser la relation de Chasles",
    "Calculer les coordonnées d'un vecteur, d'une somme et d'un milieu",
    "Calculer une norme et une distance",
    "Utiliser le déterminant pour prouver une colinéarité",
  ],
  course: [
    {
      title: "1. Vecteurs et opérations",
      body: r`
Un **vecteur** $\vec{u}$ représente un déplacement : une direction, un sens et une longueur (sa **norme**, notée $\|\vec u\|$). Le vecteur $\overrightarrow{AB}$ va de $A$ vers $B$.

Deux vecteurs sont **égaux** s'ils ont même direction, même sens et même norme. Le vecteur nul $\vec 0$ a une norme nulle. L'opposé de $\overrightarrow{AB}$ est $\overrightarrow{BA} = -\overrightarrow{AB}$.

**Relation de Chasles.** Pour tous points $A,B,C$ :
$$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}.$$

**Produit par un réel.** Pour $\lambda \in \mathbb{R}$, le vecteur $\lambda \vec u$ a la même direction que $\vec u$ ; son sens est celui de $\vec u$ si $\lambda > 0$, opposé si $\lambda < 0$, et sa norme vaut $|\lambda| \times \|\vec u\|$.

Deux vecteurs non nuls sont **colinéaires** lorsqu'ils ont la même direction, c'est-à-dire lorsqu'il existe $\lambda \in \mathbb{R}$ tel que $\vec v = \lambda \vec u$.
`,
    },
    {
      title: "2. Coordonnées dans un repère",
      body: r`
Dans un repère $(O;\vec i,\vec j)$, tout vecteur $\vec u$ s'écrit $\vec u(x;y)$. Pour deux points $A(x_A;y_A)$ et $B(x_B;y_B)$ :
$$\overrightarrow{AB}\begin{pmatrix} x_B-x_A \\ y_B-y_A \end{pmatrix}.$$

Si $\vec u(x;y)$ et $\vec v(x';y')$ et $\lambda \in \mathbb{R}$ :
$$\vec u + \vec v\,(x+x';y+y'), \qquad \lambda \vec u\,(\lambda x;\lambda y), \qquad \|\vec u\| = \sqrt{x^2+y^2}.$$
La distance $AB$ est donc $\|\overrightarrow{AB}\| = \sqrt{(x_B-x_A)^2 + (y_B-y_A)^2}$.

Le **milieu** $I$ de $[AB]$ a pour coordonnées $\left(\frac{x_A+x_B}{2};\frac{y_A+y_B}{2}\right)$.
`,
    },
    {
      title: "3. Colinéarité et déterminant",
      body: r`
Soient $\vec u(x;y)$ et $\vec v(x';y')$. On appelle **déterminant** de $(\vec u,\vec v)$ le nombre
$$\det(\vec u,\vec v) = \begin{vmatrix} x & x' \\ y & y' \end{vmatrix} = xy' - x'y.$$

> **Critère de colinéarité.** $\vec u$ et $\vec v$ sont colinéaires si et seulement si $\det(\vec u,\vec v) = 0$.

**Applications.**
- Les points $A,B,C$ sont alignés si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.
- Les droites $(AB)$ et $(CD)$ sont parallèles si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.

**Exemple.** $\vec u(2;-3)$ et $\vec v(-4;6)$ : $\det(\vec u,\vec v) = 2 \times 6 - (-4) \times (-3) = 12-12 = 0$, donc $\vec v = -2\vec u$ : ils sont colinéaires.
`,
    },
  ],
  methods: [
    {
      title: "Calculer les coordonnées d'un vecteur",
      body: r`
On applique la formule « extrémité moins origine » : $\overrightarrow{AB}(x_B-x_A;y_B-y_A)$.

**Exemple.** $A(1;2)$ et $B(4;6)$ : $\overrightarrow{AB}(4-1;6-2) = (3;4)$.
`,
    },
    {
      title: "Prouver un alignement ou un parallélisme",
      body: r`
1. Calculer les coordonnées des deux vecteurs concernés.
2. Calculer leur déterminant $xy'-x'y$.
3. Conclure : s'il est nul, les vecteurs sont colinéaires ; sinon, ils ne le sont pas.
`,
    },
    {
      title: "Déterminer les coordonnées d'un point par une égalité vectorielle",
      body: r`
On traduit l'égalité vectorielle par deux égalités de coordonnées, puis on résout.

**Exemple.** $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$. Ainsi $C$ vérifie $x_C - x_D = x_B - x_A$ et $y_C - y_D = y_B - y_A$.
`,
    },
  ],
  exercises: [
    {
      title: "Longueur d'un segment",
      prompt: r`Dans un repère orthonormé, on donne $A(1;2)$ et $B(4;6)$. Calculer la longueur $AB$.`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: r`$\overrightarrow{AB}(3;4)$ et $AB = \sqrt{3^2+4^2}$.`,
      solution: r`$\overrightarrow{AB}(4-1;6-2) = (3;4)$ donc $AB = \|\overrightarrow{AB}\| = \sqrt{3^2+4^2} = \sqrt{25} = 5$.`,
      difficulty: 1,
      skills: ["Norme", "Coordonnées"],
    },
    {
      title: "Reconnaître des vecteurs colinéaires",
      prompt: r`On donne $\vec u(2;-3)$ et $\vec v(-4;6)$. Quelle affirmation est vraie ?`,
      type: "qcm",
      options: [
        r`$\vec v = 2\vec u$`,
        r`$\vec v = -2\vec u$`,
        r`Les vecteurs ne sont pas colinéaires.`,
        r`$\vec u + \vec v = \vec 0$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Cherche λ tel que v = λu en comparant les abscisses.",
      solution: r`$-4 = -2 \times 2$ et $6 = -2 \times (-3)$, donc $\vec v = -2\vec u$. Les vecteurs sont colinéaires.`,
      difficulty: 1,
      skills: ["Colinéarité"],
    },
    {
      title: "Coordonnées d'un milieu",
      prompt: r`On donne $A(-1;4)$ et $B(5;2)$. Quelle est l'ordonnée du milieu de $[AB]$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3 },
      hint: "L'ordonnée du milieu est la moyenne des ordonnées.",
      solution: r`$y_I = \frac{y_A+y_B}{2} = \frac{4+2}{2} = 3$. (L'abscisse vaut $\frac{-1+5}{2} = 2$.)`,
      difficulty: 1,
      skills: ["Milieu"],
    },
    {
      title: "Déterminer une coordonnée",
      prompt: r`Les vecteurs $\vec u(3;y)$ et $\vec v(2;5)$ sont colinéaires. Quelle est la valeur de $y$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 7.5 },
      hint: "Écris que le déterminant est nul : 3 × 5 − 2 × y = 0.",
      solution: r`$\det(\vec u,\vec v) = 3 \times 5 - 2y = 15 - 2y$. La colinéarité donne $15-2y = 0$, donc $y = 7{,}5$.`,
      difficulty: 2,
      skills: ["Colinéarité", "Déterminant"],
    },
    {
      title: "Quatrième sommet d'un parallélogramme",
      prompt: r`Dans un repère, $A(0;0)$, $B(2;1)$ et $D(1;3)$ sont trois sommets d'un parallélogramme $ABCD$. Quelles sont les coordonnées de $C$ ?`,
      type: "qcm",
      options: [r`$(3;4)$`, r`$(1;2)$`, r`$(4;3)$`, r`$(3;2)$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$, donc $C = B + D - A$.`,
      solution: r`$\overrightarrow{AB} = (2;1)$ et $\overrightarrow{DC} = (x_C-1;y_C-3)$. Ainsi $x_C-1 = 2$ et $y_C-3 = 1$, d'où $C(3;4)$.`,
      difficulty: 2,
      skills: ["Vecteurs", "Parallélogramme"],
    },
    {
      title: "Norme d'un vecteur",
      prompt: r`Quelle est la norme du vecteur $\vec u(-3;4)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: r`$\|\vec u\| = \sqrt{(-3)^2+4^2}$.`,
      solution: r`$\|\vec u\| = \sqrt{(-3)^2+4^2} = \sqrt{9+16} = 5$.`,
      difficulty: 1,
      skills: ["Norme"],
    },
    {
      title: "Relation de Chasles",
      prompt: r`Pour tous points $A$, $B$ et $C$, à quel vecteur est égal $\overrightarrow{AB} + \overrightarrow{BC}$ ?`,
      type: "qcm",
      options: [r`$\overrightarrow{AC}$`, r`$\overrightarrow{CA}$`, r`$\overrightarrow{BA}$`, r`$\overrightarrow{CB}$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Le point B sert d'intermédiaire dans le déplacement de A vers C.",
      solution: r`Par la relation de Chasles, $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.`,
      difficulty: 1,
      skills: ["Chasles"],
    },
  ],
});

const ch7 = makeChapter("seconde", {
  id: "2nde-droites",
  number: 7,
  title: "Droites du plan et systèmes",
  subtitle: "Équations cartésiennes, pentes et intersections",
  theme: "Géométrie",
  trimester: 2,
  description:
    "Passer d'une description géométrique d'une droite à son équation, étudier le parallélisme et résoudre un système linéaire par substitution ou combinaison.",
  objectives: [
    "Déterminer une équation cartésienne ou réduite de droite",
    "Lire un vecteur directeur et un vecteur normal",
    "Étudier la position relative de deux droites",
    "Résoudre un système linéaire 2 × 2",
  ],
  course: [
    {
      title: "1. Équations d'une droite",
      body: r`
Toute droite du plan possède une **équation cartésienne** de la forme
$$ax + by + c = 0, \qquad (a;b) \ne (0;0).$$
Un **vecteur directeur** de cette droite est $\vec u(-b;a)$ : ses coordonnées vérifient $a(-b) + b(a) = 0$. Un vecteur normal est $\vec n(a;b)$.

Si $b \ne 0$, on peut écrire l'**équation réduite** $y = mx + p$, où $m$ est la pente (coefficient directeur) et $p$ l'ordonnée à l'origine. La pente vaut $m = \frac{\Delta y}{\Delta x}$ : c'est le taux de variation entre deux points de la droite.

**Exemple.** La droite d'équation $2x - 3y + 1 = 0$ a pour vecteur directeur $(3;2)$ et pour pente $\frac23$.
`,
    },
    {
      title: "2. Parallélisme et intersection",
      body: r`
Deux droites sont **parallèles** si et seulement si leurs vecteurs directeurs sont colinéaires ; en équations réduites, elles ont la même pente. Elles sont **confondues** si leurs équations cartésiennes sont proportionnelles.

Deux droites non parallèles ont un unique point d'intersection. Ses coordonnées sont la solution du système formé par leurs deux équations.

**Exemple.** $y = 2x+1$ et $y = -x+7$ : $2x+1 = -x+7$ donne $x = 2$, puis $y = 5$. Le point d'intersection est $(2;5)$.
`,
    },
    {
      title: "3. Systèmes linéaires 2 × 2",
      body: r`
Un système de deux équations à deux inconnues peut être résolu :
- par **substitution** : on exprime une inconnue en fonction de l'autre ;
- par **combinaison linéaire** : on additionne les équations après les avoir multipliées par des coefficients bien choisis pour éliminer une inconnue.

**Exemple.** $\begin{cases} 2x+y=7 \\ x-y=2 \end{cases}$ : en additionnant, $3x = 9$, donc $x = 3$, puis $y = 1$. La solution est le couple $(3;1)$.

> **Interprétation géométrique.** Résoudre le système revient à chercher l'intersection des deux droites associées. Un système peut avoir une unique solution (droites sécantes), aucune solution (droites strictement parallèles) ou une infinité de solutions (droites confondues).
`,
    },
  ],
  methods: [
    {
      title: "Déterminer une équation cartésienne",
      body: r`
1. On connaît un point $A(x_A;y_A)$ et un vecteur directeur $\vec u(p;q)$.
2. Un vecteur normal est $\vec n(-q;p)$, donc l'équation est de la forme $-qx + py + c = 0$.
3. On remplace $x,y$ par les coordonnées de $A$ pour trouver $c$.

**Exemple.** $A(1;2)$ et $\vec u(1;-1)$ : $\vec n(1;1)$, donc $x+y+c = 0$. Avec $A$ : $1+2+c = 0$, $c = -3$. Équation : $x+y-3 = 0$.
`,
    },
    {
      title: "Lire une pente",
      body: r`
Pour deux points $A(x_A;y_A)$ et $B(x_B;y_B)$ avec $x_A \ne x_B$ :
$$m = \frac{y_B-y_A}{x_B-x_A}.$$
Une droite verticale n'a pas de pente (équation $x = k$).
`,
    },
    {
      title: "Résoudre un système par combinaison",
      body: r`
1. Multiplier chaque équation par un coefficient pour que les coefficients d'une inconnue soient opposés.
2. Additionner les deux équations pour éliminer cette inconnue.
3. Résoudre l'équation obtenue, puis remplacer la valeur trouvée dans l'une des équations de départ.
`,
    },
  ],
  exercises: [
    {
      title: "Vecteur directeur",
      prompt: r`Quel est un vecteur directeur de la droite d'équation $2x - 3y + 1 = 0$ ?`,
      type: "qcm",
      options: [r`$(2;-3)$`, r`$(3;2)$`, r`$(-3;2)$`, r`$(2;3)$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Pour ax + by + c = 0, le vecteur (−b ; a) est directeur.",
      solution: r`Ici $a = 2$ et $b = -3$, donc $\vec u(-b;a) = (3;2)$ est un vecteur directeur. On vérifie que $2 \times 3 - 3 \times 2 = 0$.`,
      difficulty: 1,
      skills: ["Équation cartésienne"],
    },
    {
      title: "Calculer une pente",
      prompt: r`Quelle est la pente de la droite passant par $A(1;2)$ et $B(3;8)$ ?`,
      type: "qcm",
      options: [r`$3$`, r`$\frac13$`, r`$6$`, r`$-3$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Pente = (variation des ordonnées) / (variation des abscisses).",
      solution: r`$m = \frac{y_B-y_A}{x_B-x_A} = \frac{8-2}{3-1} = \frac{6}{2} = 3$.`,
      difficulty: 1,
      skills: ["Pente"],
    },
    {
      title: "Équation cartésienne",
      prompt: r`Quelle est une équation cartésienne de la droite passant par $A(1;2)$ et de vecteur directeur $\vec u(1;-1)$ ?`,
      type: "qcm",
      options: [r`$x+y-3 = 0$`, r`$x-y+1 = 0$`, r`$x+y+3 = 0$`, r`$2x-y = 0$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Un vecteur normal est (1 ; 1).",
      solution: r`Si $\vec u(1;-1)$ est directeur, alors $\vec n(1;1)$ est normal, donc l'équation est $x+y+c = 0$. En utilisant $A(1;2)$ : $1+2+c = 0$, donc $c = -3$. L'équation est $x+y-3 = 0$.`,
      difficulty: 2,
      skills: ["Équation cartésienne"],
    },
    {
      title: "Intersection de deux droites",
      prompt: r`Quelle est l'abscisse du point d'intersection des droites $y = 2x+1$ et $y = -x+7$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: "Égalise les deux expressions de y.",
      solution: r`$2x+1 = -x+7 \iff 3x = 6 \iff x = 2$. (L'ordonnée vaut alors $y = 5$.)`,
      difficulty: 1,
      skills: ["Intersection", "Équations"],
    },
    {
      title: "Résolution d'un système",
      prompt: r`Résoudre le système $\begin{cases} 2x+y = 7 \\ x-y = 2 \end{cases}$. Quelle est la valeur de $y$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1 },
      hint: "Additionne les deux équations pour éliminer y.",
      solution: r`En additionnant les deux équations : $3x = 9$, donc $x = 3$. Alors $3 - y = 2$, donc $y = 1$. La solution est $(3;1)$.`,
      difficulty: 1,
      skills: ["Systèmes"],
    },
    {
      title: "Position relative de deux droites",
      prompt: r`Quelle est la position relative des droites $2x - y + 1 = 0$ et $-4x + 2y - 5 = 0$ ?`,
      type: "qcm",
      options: [r`Sécantes`, r`Parallèles distinctes`, r`Confondues`, r`Perpendiculaires`],
      answer: { type: "qcm", correct: [1] },
      hint: "Regarde si les coefficients (a ; b) sont proportionnels, puis compare les termes constants.",
      solution: r`Les coefficients $(a;b)$ sont proportionnels : $(-4;2) = -2 \times (2;-1)$. En revanche, $(-2) \times 1 = -2 \ne -5$. Les droites sont donc parallèles distinctes.`,
      difficulty: 2,
      skills: ["Parallélisme"],
    },
    {
      title: "Droite verticale",
      prompt: r`Que peut-on dire de la droite d'équation $x = 3$ ?`,
      type: "qcm",
      options: [r`Elle est horizontale.`, r`Elle est verticale et n'a pas de pente.`, r`Elle a pour pente $3$.`, r`Elle passe par l'origine.`],
      answer: { type: "qcm", correct: [1] },
      hint: "Tous ses points ont la même abscisse.",
      solution: r`La droite $x = 3$ est l'ensemble des points $(3;y)$. Elle est verticale et ne peut pas s'écrire sous la forme $y = mx+p$ : elle n'a pas de pente.`,
      difficulty: 1,
      skills: ["Équation réduite"],
    },
  ],
});

const ch8 = makeChapter("seconde", {
  id: "2nde-fonctions",
  number: 8,
  title: "Fonctions, image, antécédent et fonctions de référence",
  subtitle: "Lire une courbe, calculer une image, résoudre une équation",
  theme: "Analyse",
  trimester: 2,
  description:
    "Comprendre la notion de fonction et connaître par cœur les courbes des fonctions de référence : affine, carré, inverse, racine carrée, cube et valeur absolue.",
  objectives: [
    "Calculer une image et déterminer un antécédent",
    "Déterminer un ensemble de définition",
    "Reconnaître et tracer les fonctions de référence",
    "Résoudre graphiquement une équation ou une inéquation",
  ],
  course: [
    {
      title: "1. Notion de fonction",
      body: r`
Une **fonction** $f$ associe à chaque réel $x$ de son **ensemble de définition** $D_f$ un unique réel noté $f(x)$. On note $f : D_f \to \mathbb{R}$.

- $f(x)$ est l'**image** de $x$ par $f$.
- Un réel $y$ est un **antécédent** de $x$ par $f$ lorsque $f(y) = x$.

La **courbe représentative** $\mathcal{C}_f$ est l'ensemble des points $M(x;f(x))$ pour $x \in D_f$. Un point $M(a;b)$ appartient à $\mathcal{C}_f$ si et seulement si $b = f(a)$.

**Ensemble de définition.** On l'obtient en écartant les valeurs interdites : dénominateur nul, expression sous une racine carrée strictement négative.

**Exemple.** $f(x) = \frac{1}{x-2}$ est définie sur $\mathbb{R} \setminus \{2\}$ ; $g(x) = \sqrt{x-2}$ est définie sur $[2;+\infty[$.
`,
    },
    {
      title: "2. Les fonctions de référence",
      body: r`
- **Fonction affine** : $f(x) = ax+b$. Sa courbe est une droite de pente $a$. Si $a>0$, elle est croissante ; si $a<0$, décroissante ; si $a = 0$, constante.
- **Fonction carré** : $f(x) = x^2$, définie sur $\mathbb{R}$. Sa courbe est une parabole de sommet $O$, tournée vers le haut. Elle est paire : $f(-x) = f(x)$.
- **Fonction inverse** : $f(x) = \frac1x$, définie sur $\mathbb{R} \setminus \{0\}$. Sa courbe est une hyperbole. Elle est impaire : $f(-x) = -f(x)$.
- **Fonction racine carrée** : $f(x) = \sqrt x$, définie sur $[0;+\infty[$. Sa courbe est une demi-parabole d'axe horizontal.
- **Fonction cube** : $f(x) = x^3$, définie sur $\mathbb{R}$, impaire.
- **Valeur absolue** : $f(x) = |x|$, définie sur $\mathbb{R}$, paire ; sa courbe a la forme d'un « V » en $O$.
`,
    },
    {
      title: "3. Résolution graphique",
      body: r`
Résoudre graphiquement $f(x) = k$, c'est chercher les abscisses des points d'intersection de $\mathcal{C}_f$ avec la droite horizontale $y = k$. Les abscisses des points de $\mathcal{C}_f$ situés sous cette droite sont les solutions de $f(x) \le k$ ; celles des points situés au-dessus sont les solutions de $f(x) \ge k$.

De même, $f(x) = g(x)$ se lit aux intersections de $\mathcal{C}_f$ et $\mathcal{C}_g$ ; $f(x) < g(x)$ correspond aux endroits où $\mathcal{C}_f$ est **en dessous** de $\mathcal{C}_g$.

> **Méthode.** Pour résoudre $f(x) = k$ par le calcul, on résout l'équation algébrique en tenant compte de l'ensemble de définition.
`,
    },
  ],
  methods: [
    {
      title: "Calculer une image",
      body: r`
On remplace $x$ par la valeur donnée dans l'expression de $f$, en respectant les priorités opératoires.

**Exemple.** $f(x) = 2x^2-3$ : $f(-2) = 2 \times (-2)^2 - 3 = 8-3 = 5$.
`,
    },
    {
      title: "Déterminer un antécédent",
      body: r`
On résout l'équation $f(x) = y$. Une fonction peut avoir zéro, un ou plusieurs antécédents pour une valeur donnée.

**Exemple.** Antécédents de $9$ par $x \mapsto x^2$ : $x^2 = 9$, donc $x = 3$ ou $x = -3$.
`,
    },
    {
      title: "Déterminer un ensemble de définition",
      body: r`
- Dénominateur : on résout « dénominateur $\ne 0$ ».
- Racine carrée : on résout « expression sous la racine $\ge 0$ ».
- Les deux : on prend l'intersection des conditions.
`,
    },
  ],
  exercises: [
    {
      title: "Image d'un nombre",
      prompt: r`Soit $f(x) = 2x^2 - 3$. Calculer $f(-2)$.`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: r`$(-2)^2 = 4$ ; le signe moins est à l'intérieur du carré.`,
      solution: r`$f(-2) = 2 \times (-2)^2 - 3 = 2 \times 4 - 3 = 8 - 3 = 5$.`,
      difficulty: 1,
      skills: ["Image"],
    },
    {
      title: "Antécédents par la fonction carré",
      prompt: r`Quels sont les antécédents de $9$ par la fonction carré $x \mapsto x^2$ ?`,
      type: "qcm",
      options: [r`$3$ seulement`, r`$-3$ et $3$`, r`$81$`, r`$-3$ seulement`],
      answer: { type: "qcm", correct: [1] },
      hint: "Résous x² = 9 : il y a deux solutions.",
      solution: r`$x^2 = 9 \iff x = 3$ ou $x = -3$. Les antécédents de $9$ sont donc $-3$ et $3$.`,
      difficulty: 1,
      skills: ["Antécédent"],
    },
    {
      title: "Ensemble de définition",
      prompt: r`Quel est l'ensemble de définition de $f(x) = \sqrt{x-2}$ ?`,
      type: "qcm",
      options: [r`$[2\,;\,+\infty[$`, r`$]-2\,;\,+\infty[$`, r`$]-\infty\,;\,2]$`, r`$\mathbb{R}$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Sous une racine carrée, l'expression doit être positive ou nulle.",
      solution: r`On résout $x-2 \ge 0$, donc $x \ge 2$. L'ensemble de définition est $[2\,;\,+\infty[$.`,
      difficulty: 1,
      skills: ["Ensemble de définition"],
    },
    {
      title: "Résoudre f(x) = 11",
      prompt: r`Soit $f(x) = 3x - 4$. Quelle valeur de $x$ vérifie $f(x) = 11$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: "Résous 3x − 4 = 11.",
      solution: r`$3x - 4 = 11 \iff 3x = 15 \iff x = 5$.`,
      difficulty: 1,
      skills: ["Antécédent", "Équations"],
    },
    {
      title: "Fonction paire",
      prompt: r`Parmi ces fonctions, laquelle est paire ?`,
      type: "qcm",
      options: [r`$x \mapsto x^2$`, r`$x \mapsto x^3$`, r`$x \mapsto x+1$`, r`$x \mapsto \sqrt{x}$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Une fonction f est paire si f(−x) = f(x) pour tout x de son domaine.",
      solution: r`$(-x)^2 = x^2$ pour tout réel $x$ : la fonction carré est paire. La fonction cube est impaire, $x \mapsto x+1$ n'est ni paire ni impaire, et $\sqrt x$ n'est pas définie sur $\mathbb{R}$.`,
      difficulty: 1,
      skills: ["Parité", "Fonctions de référence"],
    },
    {
      title: "Courbe de la fonction inverse",
      prompt: "Quel est le nom de la courbe représentative de la fonction inverse ?",
      type: "short",
      answer: { type: "short", accepted: ["hyperbole"] },
      hint: "Ce n'est ni une parabole ni une droite.",
      solution: "La courbe de la fonction inverse $x \\mapsto \\frac1x$ est une hyperbole, composée de deux branches symétriques par rapport à l'origine.",
      difficulty: 1,
      skills: ["Fonctions de référence"],
    },
    {
      title: "Sens de variation d'une fonction de référence",
      prompt: r`Laquelle de ces fonctions est décroissante sur $]0\,;\,+\infty[$ ?`,
      type: "qcm",
      options: [r`$x \mapsto x^2$`, r`$x \mapsto \frac1x$`, r`$x \mapsto \sqrt x$`, r`$x \mapsto x^3$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Quand x augmente, que devient 1/x pour x > 0 ?",
      solution: r`Sur $]0\,;\,+\infty[$, si $0 < a < b$, alors $\frac1a > \frac1b$ : la fonction inverse est décroissante. Les fonctions carré, racine carrée et cube sont croissantes sur cet intervalle.`,
      difficulty: 1,
      skills: ["Fonctions de référence", "Variations"],
    },
  ],
});

const ch9 = makeChapter("seconde", {
  id: "2nde-variations",
  number: 9,
  title: "Variations, extremums et signe",
  subtitle: "Lire et justifier le comportement d'une fonction",
  theme: "Analyse",
  trimester: 3,
  description:
    "Étudier le sens de variation d'une fonction, dresser un tableau de variations, déterminer un extremum et résoudre des inéquations à l'aide d'un tableau de signes.",
  objectives: [
    "Traduire graphiquement croissance et décroissance",
    "Dresser un tableau de variations et repérer les extremums",
    "Comparer deux fonctions",
    "Résoudre une inéquation produit ou une inéquation simple",
  ],
  course: [
    {
      title: "1. Sens de variation",
      body: r`
Soit $f$ définie sur un intervalle $I$. On dit que $f$ est **croissante** sur $I$ si pour tous $a,b \in I$ :
$$a \le b \implies f(a) \le f(b).$$
Elle est **décroissante** sur $I$ si $a \le b \implies f(a) \ge f(b)$. Elle est **monotone** sur $I$ si elle est soit croissante, soit décroissante sur tout $I$.

**Méthode de démonstration.** Pour $a < b$ dans $I$, on étudie le signe de $f(b)-f(a)$. S'il est positif, $f$ est croissante ; s'il est négatif, $f$ est décroissante.

**Exemple.** Pour $f(x) = x^2$ et $0 \le a < b$ : $f(b)-f(a) = (b-a)(b+a) > 0$, donc $f$ est croissante sur $[0;+\infty[$. Sur $]-\infty;0]$, elle est décroissante.
`,
    },
    {
      title: "2. Tableau de variations et extremums",
      body: r`
Un **tableau de variations** résume le sens de variation de $f$ : une flèche montante signifie « croissante », une flèche descendante « décroissante ».

Un réel $M$ est un **maximum** de $f$ sur $I$ si $f(x) \le M$ pour tout $x \in I$, et s'il est atteint : $M = f(a)$ pour un certain $a \in I$. On définit de même un **minimum**.

**Fonctions de référence.**
- $x \mapsto x^2$ : décroissante sur $]-\infty;0]$, croissante sur $[0;+\infty[$ ; minimum $0$ en $0$.
- $x \mapsto \frac1x$ : décroissante sur $]-\infty;0[$ et sur $]0;+\infty[$ (mais pas sur sa réunion !).
- $x \mapsto \sqrt x$ et $x \mapsto x^3$ : croissantes sur leur ensemble de définition.
- $x \mapsto ax^2$ : si $a>0$, minimum en $0$ ; si $a<0$, maximum en $0$.
`,
    },
    {
      title: "3. Signe et résolution d'inéquations",
      body: r`
Le **signe** de $f(x)$ indique si la courbe est au-dessus ($f(x) > 0$) ou en dessous ($f(x) < 0$) de l'axe des abscisses.

Pour une fonction affine $f(x) = ax+b$ : elle s'annule en $-\frac ba$ ; si $a>0$, elle est négative avant et positive après ; si $a<0$, c'est l'inverse.

**Résolution graphique.**
- $f(x) \le k$ : abscisses des points de la courbe dont l'ordonnée est inférieure ou égale à $k$.
- $f(x) \le g(x)$ : abscisses des points où la courbe de $f$ est en dessous de celle de $g$.

**Exemple.** $x^2 \le 9 \iff x \in [-3;3]$ : la parabole est sous la droite $y = 9$ entre $-3$ et $3$.
`,
    },
  ],
  methods: [
    {
      title: "Dresser un tableau de variations",
      body: r`
1. Déterminer l'ensemble de définition.
2. Étudier le sens de variation sur chaque intervalle (démonstration avec $a<b$, ou fonction de référence).
3. Placer les valeurs remarquables (extremums) dans le tableau.
4. Conclure les extremums éventuels.
`,
    },
    {
      title: "Déterminer un extremum",
      body: r`
On met l'expression sous forme canonique ou on utilise les variations. Pour $f(x) = a(x-\alpha)^2 + \beta$ :
- si $a > 0$, $f$ admet un minimum égal à $\beta$ en $x = \alpha$ ;
- si $a < 0$, $f$ admet un maximum égal à $\beta$ en $x = \alpha$.
`,
    },
    {
      title: "Résoudre une inéquation produit",
      body: r`
1. Étudier le signe de chaque facteur (souvent affine).
2. Faire un tableau de signes avec les valeurs qui annulent chaque facteur, dans l'ordre croissant.
3. Appliquer la règle des signes.
4. Lire l'ensemble des solutions correspondant au signe demandé.
`,
    },
  ],
  exercises: [
    {
      title: "Variations de la fonction carré",
      prompt: r`Quel est le sens de variation de la fonction $x \mapsto x^2$ sur $\mathbb{R}$ ?`,
      type: "qcm",
      options: [
        r`Croissante sur $\mathbb{R}$`,
        r`Décroissante sur $\mathbb{R}$`,
        r`Décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$`,
        r`Croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,+\infty[$`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: "Regarde la parabole : elle descend puis elle monte.",
      solution: r`Sur $]-\infty;0]$, si $a<b\le 0$, alors $a^2 > b^2$ : la fonction est décroissante. Sur $[0;+\infty[$, elle est croissante.`,
      difficulty: 1,
      skills: ["Variations", "Fonctions de référence"],
    },
    {
      title: "Minimum d'une expression",
      prompt: r`Quel est le minimum de $f(x) = 2(x-1)^2 + 3$ sur $\mathbb{R}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3 },
      hint: r`$(x-1)^2 \ge 0$ pour tout réel x.`,
      solution: r`Pour tout réel $x$, $(x-1)^2 \ge 0$, donc $2(x-1)^2+3 \ge 3$. L'égalité est atteinte pour $x = 1$. Le minimum est donc $3$.`,
      difficulty: 1,
      skills: ["Extremums"],
    },
    {
      title: "Variations de la fonction inverse",
      prompt: r`Sur quel ensemble la fonction $x \mapsto \frac1x$ est-elle décroissante ?`,
      type: "qcm",
      options: [r`Sur $\mathbb{R}^*$`, r`Sur $]0\,;\,+\infty[$ seulement`, r`Sur $\mathbb{R}$`, r`Sur $]-\infty\,;\,0]$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Attention à la rupture en 0 : la fonction n'est pas monotone sur R* tout entier.",
      solution: r`La fonction inverse est décroissante sur $]-\infty;0[$ et sur $]0;+\infty[$. Elle n'est pas décroissante sur $\mathbb{R}^*$ : par exemple $-1 < 1$ mais $\frac1{-1} = -1 < 1 = \frac11$.`,
      difficulty: 2,
      skills: ["Variations", "Fonctions de référence"],
    },
    {
      title: "Inéquation carrée",
      prompt: r`Quel est l'ensemble des solutions de $x^2 \le 9$ ?`,
      type: "qcm",
      options: [r`$[-3\,;\,3]$`, r`$]-\infty\,;\,3]$`, r`$[0\,;\,3]$`, r`$[3\,;\,+\infty[$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Repère les abscisses pour lesquelles la parabole est sous la droite y = 9.",
      solution: r`$x^2 \le 9 \iff x^2 - 9 \le 0 \iff (x-3)(x+3) \le 0$. Le produit est négatif entre les racines, donc $S = [-3\,;\,3]$.`,
      difficulty: 2,
      skills: ["Inéquations", "Tableau de signes"],
    },
    {
      title: "Entiers solutions",
      prompt: r`Combien y a-t-il d'entiers relatifs $x$ tels que $(x-1)(x+3) < 0$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3 },
      hint: r`Le produit est négatif pour $-3 < x < 1$.`,
      solution: r`$(x-1)(x+3) < 0$ pour $x \in ]-3;1[$. Les entiers relatifs dans cet intervalle sont $-2$, $-1$ et $0$ : il y en a $3$.`,
      difficulty: 2,
      skills: ["Tableau de signes"],
    },
    {
      title: "Maximum d'une fonction",
      prompt: r`Quel est le maximum de $f(x) = -x^2 + 4$ sur $\mathbb{R}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4 },
      hint: r`$x^2 \ge 0$, donc $-x^2 \le 0$.`,
      solution: r`Pour tout réel $x$, $x^2 \ge 0$ donc $-x^2+4 \le 4$. L'égalité est atteinte en $x = 0$, donc le maximum vaut $4$.`,
      difficulty: 1,
      skills: ["Extremums"],
    },
    {
      title: "Comparer deux fonctions",
      prompt: r`Pour $x \in ]0\,;\,1[$, quelle inégalité est vraie ?`,
      type: "qcm",
      options: [r`$\frac1x < \frac1{x^2}$`, r`$\frac1x > \frac1{x^2}$`, r`$\frac1x = \frac1{x^2}$`, r`On ne peut pas savoir.`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Étudie le signe de $\frac1x - \frac1{x^2}$.`,
      solution: r`$\frac1x - \frac1{x^2} = \frac{x-1}{x^2}$. Pour $0 < x < 1$, $x-1 < 0$ et $x^2 > 0$, donc la différence est négative : $\frac1x < \frac1{x^2}$.`,
      difficulty: 3,
      skills: ["Comparaison", "Signe"],
    },
  ],
});

const ch10 = makeChapter("seconde", {
  id: "2nde-statistiques",
  number: 10,
  title: "Information chiffrée et statistiques",
  subtitle: "Pourcentages, évolutions et séries statistiques",
  theme: "Probabilités",
  trimester: 2,
  description:
    "Interpréter des pourcentages et des taux d'évolution, puis décrire une série statistique par sa moyenne, sa médiane, ses quartiles et son écart type.",
  objectives: [
    "Calculer une proportion, un taux d'évolution, un coefficient multiplicateur",
    "Enchaîner deux évolutions et calculer une évolution réciproque",
    "Calculer moyenne, médiane, quartiles et écart type",
    "Comparer deux séries statistiques",
  ],
  course: [
    {
      title: "1. Proportions et pourcentages",
      body: r`
Une **proportion** est un quotient $\frac{\text{effectif de la partie}}{\text{effectif total}}$. Un pourcentage est une proportion exprimée sur 100 : $p\% = \frac{p}{100}$.

**Évolution.** Augmenter une grandeur de $t\%$ revient à la multiplier par le **coefficient multiplicateur**
$$CM = 1 + \frac{t}{100}.$$
Une baisse de $t\%$ correspond à $CM = 1 - \frac{t}{100}$. Le taux d'évolution est $t = (CM-1) \times 100$ (en %).

**Évolutions successives.** Les coefficients multiplicateurs se multiplient : $CM_{\text{global}} = CM_1 \times CM_2$. Une hausse de $20\%$ suivie d'une baisse de $10\%$ donne $1{,}2 \times 0{,}9 = 1{,}08$, soit une hausse globale de $8\%$ (et non de $10\%$).

**Évolution réciproque.** Le coefficient réciproque est $\frac{1}{CM}$. Après une hausse de $25\%$ ($CM = 1{,}25$), il faut multiplier par $\frac{1}{1{,}25} = 0{,}8$, soit une baisse de $20\%$, pour revenir à la valeur initiale.
`,
    },
    {
      title: "2. Indicateurs de position",
      body: r`
Soit une série de $N$ valeurs.

- La **moyenne** est $\bar x = \frac{1}{N}\sum_{i=1}^{N} x_i$. Pour des valeurs avec effectifs, $\bar x = \frac{\sum n_i x_i}{\sum n_i}$.
- La **médiane** $Me$ partage la série ordonnée en deux moitiés : au moins $50\%$ des valeurs sont inférieures ou égales à $Me$ et au moins $50\%$ sont supérieures ou égales à $Me$.
- Le **premier quartile** $Q_1$ est la plus petite valeur de la série ordonnée telle qu'au moins $25\%$ des valeurs soient inférieures ou égales à $Q_1$. Le **troisième quartile** $Q_3$ vérifie la même propriété avec $75\%$.

**Exemple.** Série ordonnée : $3;7;8;12;15$. $N = 5$, la médiane est la 3e valeur : $Me = 8$. La moyenne vaut $\frac{3+7+8+12+15}{5} = 9$.
`,
    },
    {
      title: "3. Indicateurs de dispersion",
      body: r`
L'**étendue** est la différence entre la plus grande et la plus petite valeur : $\text{max} - \text{min}$.

L'**écart interquartile** est $Q_3 - Q_1$ : il mesure la dispersion du « cœur » de la série (50 % des valeurs centrales).

La **variance** d'une série de moyenne $\bar x$ est la moyenne des carrés des écarts à la moyenne :
$$V = \frac{1}{N}\sum_{i=1}^{N} (x_i - \bar x)^2 = \frac{1}{N}\sum_{i=1}^{N} x_i^2 - \bar x^2.$$
L'**écart type** est $\sigma = \sqrt{V}$. Plus $\sigma$ est grand, plus les valeurs sont dispersées autour de la moyenne.

**Comparer deux séries.** On compare d'abord les indicateurs de position (moyenne ou médiane), puis de dispersion (écart type ou écart interquartile). La médiane et l'écart interquartile sont peu sensibles aux valeurs extrêmes ; la moyenne et l'écart type le sont davantage.
`,
    },
  ],
  methods: [
    {
      title: "Calculer un taux d'évolution global",
      body: r`
1. Traduire chaque évolution par un coefficient multiplicateur.
2. Multiplier les coefficients.
3. Conclure : $t = (CM-1) \times 100$.

**Exemple.** $+20\%$ puis $-10\%$ : $CM = 1{,}2 \times 0{,}9 = 1{,}08$, donc $+8\%$.
`,
    },
    {
      title: "Déterminer médiane et quartiles",
      body: r`
1. Ordonner la série.
2. Repérer la médiane : valeur du milieu (ou moyenne des deux valeurs centrales si l'effectif est pair).
3. Pour $Q_1$, calculer $N/4$ et prendre la première valeur dont l'effectif cumulé atteint au moins $N/4$ (arrondi supérieur). Pour $Q_3$, même méthode avec $3N/4$.
`,
    },
    {
      title: "Calculer un écart type",
      body: r`
1. Calculer la moyenne $\bar x$.
2. Calculer les carrés des écarts à la moyenne, puis leur moyenne : c'est la variance $V$.
3. Prendre la racine carrée : $\sigma = \sqrt V$.
`,
    },
  ],
  exercises: [
    {
      title: "Coefficient multiplicateur global",
      prompt: r`Un prix augmente de $20\%$ puis diminue de $10\%$. Par quel coefficient multiplicateur global a-t-il été multiplié ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1.08, tolerance: 0.0005 },
      hint: "Multiplie 1,2 par 0,9.",
      solution: r`$CM = \left(1+\frac{20}{100}\right)\left(1-\frac{10}{100}\right) = 1{,}2 \times 0{,}9 = 1{,}08$. Le prix a globalement augmenté de $8\%$.`,
      difficulty: 1,
      skills: ["Évolutions successives"],
    },
    {
      title: "Appliquer un pourcentage",
      prompt: r`Un article coûte $80$ €. Après une augmentation de $15\%$, quel est son nouveau prix en euros ?`,
      type: "numeric",
      answer: { type: "numeric", value: 92 },
      hint: "Multiplie 80 par 1,15.",
      solution: r`$80 \times \left(1+\frac{15}{100}\right) = 80 \times 1{,}15 = 92$. Le nouveau prix est $92$ €.`,
      difficulty: 1,
      skills: ["Pourcentages"],
    },
    {
      title: "Évolution réciproque",
      prompt: r`Quel pourcentage de baisse permet de revenir à la valeur initiale après une hausse de $25\%$ ?`,
      type: "qcm",
      options: [r`$-25\%$`, r`$-20\%$`, r`$-30\%$`, r`$-25{,}5\%$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`Le coefficient réciproque de $1{,}25$ est $\frac{1}{1{,}25}$.`,
      solution: r`Le coefficient réciproque est $\frac{1}{1{,}25} = 0{,}8 = 1 - \frac{20}{100}$. Il faut donc une baisse de $20\%$.`,
      difficulty: 2,
      skills: ["Évolution réciproque"],
    },
    {
      title: "Médiane d'une série",
      prompt: "Quelle est la médiane de la série : 3 ; 7 ; 8 ; 12 ; 15 ?",
      type: "numeric",
      answer: { type: "numeric", value: 8 },
      hint: "La série est déjà ordonnée et comporte 5 valeurs : regarde la valeur du milieu.",
      solution: "La série comporte 5 valeurs ordonnées ; la médiane est la 3e valeur : $Me = 8$.",
      difficulty: 1,
      skills: ["Médiane"],
    },
    {
      title: "Moyenne pondérée",
      prompt: "Un élève obtient 12 coefficient 2, 15 coefficient 3 et 9 coefficient 1. Quelle est sa moyenne ?",
      type: "numeric",
      answer: { type: "numeric", value: 13, tolerance: 0.01 },
      hint: "Moyenne = somme (note × coefficient) / somme des coefficients.",
      solution: r`$\bar x = \frac{12 \times 2 + 15 \times 3 + 9 \times 1}{2+3+1} = \frac{24+45+9}{6} = \frac{78}{6} = 13$.`,
      difficulty: 1,
      skills: ["Moyenne"],
    },
    {
      title: "Effet d'une valeur égale à la moyenne",
      prompt: "On ajoute à une série une valeur égale à sa moyenne. Qu'est-ce qui est vrai ?",
      type: "qcm",
      options: [
        "La moyenne reste inchangée.",
        "La moyenne augmente toujours.",
        "La moyenne diminue toujours.",
        "L'écart type augmente toujours.",
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "La nouvelle moyenne est la moyenne de l'ancienne moyenne et de la valeur ajoutée.",
      solution: "Si la série a pour effectif $N$, de somme $N\\bar x$, et qu'on ajoute la valeur $\\bar x$, la nouvelle moyenne vaut $\\frac{N\\bar x + \\bar x}{N+1} = \\bar x$. La moyenne ne change pas.",
      difficulty: 2,
      skills: ["Moyenne"],
    },
    {
      title: "Interpréter un écart type",
      prompt: "Deux classes ont la même moyenne. La classe A a un écart type de 2, la classe B un écart type de 5. Que peut-on dire ?",
      type: "qcm",
      options: [
        "Les notes de la classe A sont plus dispersées.",
        "Les notes de la classe B sont plus dispersées autour de la moyenne.",
        "Les notes de la classe B sont toutes plus grandes.",
        "La classe A a une meilleure moyenne.",
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Plus l'écart type est grand, plus les valeurs s'écartent de la moyenne.",
      solution: "Les deux classes ont la même moyenne, mais l'écart type de B (5) est supérieur à celui de A (2) : les notes de B sont donc plus dispersées autour de la moyenne.",
      difficulty: 1,
      skills: ["Écart type"],
    },
  ],
});

const ch11 = makeChapter("seconde", {
  id: "2nde-probabilites",
  number: 11,
  title: "Probabilités conditionnelles et arbres pondérés",
  subtitle: "Calculer une probabilité « sachant que »",
  theme: "Probabilités",
  trimester: 3,
  description:
    "Découvrir la probabilité conditionnelle, représenter une expérience par un arbre pondéré, utiliser la formule des probabilités totales et tester l'indépendance.",
  objectives: [
    "Calculer une probabilité conditionnelle à partir d'un tableau ou d'un arbre",
    "Utiliser la formule des probabilités totales",
    "Reconnaître deux événements indépendants",
    "Interpréter un test de dépistage",
  ],
  course: [
    {
      title: "1. Probabilité d'un événement",
      body: r`
Une expérience aléatoire a pour univers $\Omega$ l'ensemble de ses issues. Une loi de probabilité associe à chaque issue une probabilité positive, de somme $1$. Pour tout événement $A$ :
$$0 \le P(A) \le 1, \qquad P(\overline{A}) = 1 - P(A), \qquad P(A \cup B) = P(A) + P(B) - P(A \cap B).$$

En situation d'**équiprobabilité** (dé à six faces, carte tirée au hasard...) :
$$P(A) = \frac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}}.$$

**Exemple.** Avec un dé équilibré, $P(\text{obtenir un nombre pair}) = \frac{3}{6} = \frac12$.
`,
    },
    {
      title: "2. Probabilités conditionnelles et arbres pondérés",
      body: r`
Pour deux événements $A$ et $B$ avec $P(A) > 0$, la **probabilité de $B$ sachant $A$** est
$$P_A(B) = \frac{P(A \cap B)}{P(A)}.$$
On en déduit $P(A \cap B) = P(A) \times P_A(B)$.

Un **arbre pondéré** représente une expérience en plusieurs étapes : sur chaque branche on écrit la probabilité de l'étape sachant que les précédentes sont réalisées. La probabilité d'un chemin est le produit des probabilités de ses branches. La somme des probabilités des branches issues d'un même nœud vaut $1$.

> **Formule des probabilités totales.** Si $A$ et $\overline A$ forment une partition de $\Omega$, alors
> $$P(B) = P(A \cap B) + P(\overline A \cap B) = P(A) P_A(B) + P(\overline A) P_{\overline A}(B).$$

**Exemple.** $P(A) = 0{,}6$, $P_A(B) = 0{,}2$, $P_{\overline A}(B) = 0{,}5$. Alors $P(B) = 0{,}6 \times 0{,}2 + 0{,}4 \times 0{,}5 = 0{,}12 + 0{,}20 = 0{,}32$.
`,
    },
    {
      title: "3. Indépendance et tableaux croisés",
      body: r`
Deux événements $A$ et $B$ sont **indépendants** si la réalisation de l'un ne modifie pas la probabilité de l'autre :
$$P(A \cap B) = P(A) \times P(B).$$
Lorsque $P(A) > 0$, cela équivaut à $P_A(B) = P(B)$, et lorsque $P(B) > 0$, à $P_B(A) = P(A)$.

**Ne pas confondre** indépendant et incompatible : deux événements incompatibles ($A \cap B = \varnothing$) ne sont en général pas indépendants.

Un **tableau croisé d'effectifs** permet de lire directement une probabilité conditionnelle : $P_A(B) = \frac{\text{effectif de } A \cap B}{\text{effectif de } A}$.

**Test de dépistage.** On note $M$ « la personne est malade » et $T^+$ « le test est positif ». La sensibilité est $P_M(T^+)$ et la spécificité est $P_{\overline M}(T^-)$. La valeur prédictive positive $P_{T^+}(M)$ se calcule avec la formule des probabilités totales : elle peut être faible même pour un bon test si la maladie est rare.
`,
    },
  ],
  methods: [
    {
      title: "Construire un arbre pondéré",
      body: r`
1. Découper l'expérience en étapes.
2. Pour chaque nœud, faire partir des branches dont les probabilités somment à 1.
3. Pondérer chaque branche par la probabilité conditionnelle correspondante.
4. Un événement est une réunion de chemins : on additionne les produits des chemins incompatibles.
`,
    },
    {
      title: "Calculer P(B) par la formule des probabilités totales",
      body: r`
On identifie une partition $A, \overline A$, puis on écrit :
$$P(B) = P(A \cap B) + P(\overline A \cap B).$$
On calcule chaque terme par un produit lu sur l'arbre, puis on additionne.
`,
    },
    {
      title: "Montrer que deux événements sont indépendants",
      body: r`
On calcule séparément $P(A \cap B)$ et $P(A) \times P(B)$, puis on compare. S'ils sont égaux, $A$ et $B$ sont indépendants ; sinon, ils ne le sont pas.
`,
    },
  ],
  exercises: [
    {
      title: "Probabilité conditionnelle",
      prompt: r`On donne $P(A) = 0{,}4$ et $P(A \cap B) = 0{,}12$. Calculer $P_A(B)$.`,
      type: "numeric",
      answer: { type: "numeric", value: 0.3, tolerance: 0.0005 },
      hint: r`$P_A(B) = \frac{P(A \cap B)}{P(A)}$.`,
      solution: r`$P_A(B) = \frac{P(A \cap B)}{P(A)} = \frac{0{,}12}{0{,}4} = 0{,}3$.`,
      difficulty: 1,
      skills: ["Probabilité conditionnelle"],
    },
    {
      title: "Probabilités totales sur un arbre",
      prompt: r`Dans un arbre pondéré, $P(A) = 0{,}6$, $P_A(B) = 0{,}2$ et $P_{\overline A}(B) = 0{,}5$. Calculer $P(B)$.`,
      type: "numeric",
      answer: { type: "numeric", value: 0.32, tolerance: 0.0005 },
      hint: r`$P(B) = P(A)P_A(B) + P(\overline A)P_{\overline A}(B)$.`,
      solution: r`$P(B) = 0{,}6 \times 0{,}2 + (1-0{,}6) \times 0{,}5 = 0{,}12 + 0{,}20 = 0{,}32$.`,
      difficulty: 2,
      skills: ["Probabilités totales", "Arbre pondéré"],
    },
    {
      title: "Événements indépendants",
      prompt: r`$A$ et $B$ sont indépendants, $P(A) = 0{,}5$ et $P(B) = 0{,}3$. Que vaut $P(A \cap B)$ ?`,
      type: "qcm",
      options: [r`$0{,}8$`, r`$0{,}15$`, r`$0{,}2$`, r`On ne peut pas savoir.`],
      answer: { type: "qcm", correct: [1] },
      hint: "Indépendants signifie que l'on multiplie les probabilités.",
      solution: r`$P(A \cap B) = P(A) \times P(B) = 0{,}5 \times 0{,}3 = 0{,}15$.`,
      difficulty: 1,
      skills: ["Indépendance"],
    },
    {
      title: "Lecture d'un tableau croisé",
      prompt: r`Dans un groupe de $100$ personnes, $60$ pratiquent la course à pied ($A$), $30$ pratiquent la natation ($B$), et $24$ pratiquent les deux. Quelle est la probabilité qu'une personne pratique la natation sachant qu'elle pratique la course à pied ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.4, tolerance: 0.0005 },
      hint: "Restreins-toi aux 60 coureurs : combien nagent parmi eux ?",
      solution: r`$P_A(B) = \frac{\text{effectif de } A \cap B}{\text{effectif de } A} = \frac{24}{60} = 0{,}4$.`,
      difficulty: 2,
      skills: ["Tableau croisé", "Probabilité conditionnelle"],
    },
    {
      title: "Valeur prédictive d'un test",
      prompt: r`Une maladie touche $1\%$ d'une population. Un test a une sensibilité de $90\%$ et une spécificité de $95\%$. Quelle est la probabilité qu'une personne testée positive soit réellement malade ?`,
      type: "qcm",
      options: [r`Environ $90\%$`, r`Environ $15{,}4\%$`, r`Environ $1\%$`, r`Environ $19{,}6\%$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`Calcule $P(T^+) = 0{,}01 \times 0{,}9 + 0{,}99 \times 0{,}05$, puis $P_{T^+}(M) = \frac{P(M \cap T^+)}{P(T^+)}$.`,
      solution: r`$P(M \cap T^+) = 0{,}01 \times 0{,}9 = 0{,}009$. De plus $P(T^+) = 0{,}009 + 0{,}99 \times 0{,}05 = 0{,}009 + 0{,}0495 = 0{,}0585$. Donc $P_{T^+}(M) = \frac{0{,}009}{0{,}0585} \approx 0{,}154$, soit environ $15{,}4\%$.`,
      difficulty: 3,
      skills: ["Probabilités totales", "Test de dépistage"],
    },
    {
      title: "Probabilité de l'intersection",
      prompt: r`On donne $P(A) = 0{,}7$, $P(B) = 0{,}5$ et $P(A \cup B) = 0{,}9$. Calculer $P(A \cap B)$.`,
      type: "numeric",
      answer: { type: "numeric", value: 0.3, tolerance: 0.0005 },
      hint: r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`,
      solution: r`$P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0{,}7 + 0{,}5 - 0{,}9 = 0{,}3$.`,
      difficulty: 2,
      skills: ["Formule des probabilités"],
    },
    {
      title: "Reconnaître l'indépendance",
      prompt: r`Si $P(A \cap B) = P(A) \times P(B)$, que peut-on dire de $A$ et $B$ ?`,
      type: "qcm",
      options: [r`Ils sont incompatibles.`, r`Ils sont indépendants.`, r`Ils sont complémentaires.`, r`Ils sont certains.`],
      answer: { type: "qcm", correct: [1] },
      hint: "C'est la définition même de l'indépendance.",
      solution: r`Par définition, $A$ et $B$ sont indépendants lorsque $P(A \cap B) = P(A) \times P(B)$.`,
      difficulty: 1,
      skills: ["Indépendance"],
    },
  ],
});

const ch12 = makeChapter("seconde", {
  id: "2nde-python",
  number: 12,
  title: "Algorithmique et programmation en Python",
  subtitle: "Variables, conditions, boucles et fonctions",
  theme: "Algorithmique",
  trimester: 3,
  description:
    "Lire, comprendre et écrire des programmes Python simples pour calculer, simuler et résoudre des problèmes mathématiques.",
  objectives: [
    "Distinguer types de données et instruction d'affectation",
    "Écrire une condition et une boucle",
    "Définir et appeler une fonction",
    "Simuler une expérience aléatoire et observer la loi des grands nombres",
  ],
  course: [
    {
      title: "1. Variables, types et affectation",
      body: r`
En Python, une **variable** est un nom associé à une valeur. Les types principaux sont :
- [[int]] : entier, par exemple $42$ ;
- [[float]] : nombre à virgule flottante, par exemple $3{,}14$ (on écrit un point : 3.14) ;
- [[bool]] : booléen, [[True]] ou [[False]] ;
- [[str]] : chaîne de caractères, entre guillemets.

L'**affectation** s'écrit avec le signe [[=]]. Elle n'a pas le sens du « égal mathématique » : [[x = x + 1]] augmente la valeur de [[x]] de $1$. Les opérateurs sont [[+]], [[-]], [[*]], [[/]], [[//]] (division entière), [[%]] (reste), [[**]] (puissance).

[code]
a = 7
b = 2
print(a // b)   # 3
print(a % b)    # 1
print(a / b)    # 3.5
[/code]

Pour demander une valeur à l'utilisateur, on utilise [[input()]], qui renvoie toujours une chaîne de caractères ; on la convertit avec [[int()]] ou [[float()]].
`,
    },
    {
      title: "2. Conditions et boucles",
      body: r`
Une **instruction conditionnelle** exécute un bloc seulement si une condition est vraie :

[code]
if x >= 0:
    y = x ** 2
else:
    y = -x
[/code]

Les opérateurs de comparaison sont [[==]], [[!=]], [[<]], [[<=]], [[>]], [[>=]]. On combine avec [[and]], [[or]], [[not]].

Une **boucle bornée** [[for]] répète un bloc un nombre connu de fois. [[range(n)]] parcourt $0,1,\dots,n-1$ ; [[range(1, n+1)]] parcourt $1,2,\dots,n$.

[code]
s = 0
for i in range(1, 6):
    s = s + i
print(s)   # 15
[/code]

Une **boucle non bornée** [[while]] répète un bloc tant qu'une condition est vraie. Elle doit toujours pouvoir s'arrêter :

[code]
k = 1
while k < 20:
    k = k * 2
print(k)   # 32
[/code]
`,
    },
    {
      title: "3. Fonctions et simulation",
      body: r`
Une **fonction** regroupe un bloc de code réutilisable. Elle prend des paramètres et renvoie une valeur avec [[return]].

[code]
def f(x):
    return x * x + 1

print(f(4))   # 17
[/code]

Le module [[random]] permet de simuler le hasard :
- [[random.randint(1, 6)]] renvoie un entier entre $1$ et $6$ inclus ;
- [[random.random()]] renvoie un réel de $[0;1[$.

**Loi des grands nombres.** Lorsqu'on répète un grand nombre de fois une expérience aléatoire, la fréquence d'apparition d'un événement se rapproche de sa probabilité. On peut l'observer en simulant, par exemple, $10\,000$ lancers de dé et en comptant les $6$.

[code]
import random

compteur = 0
for i in range(10000):
    if random.randint(1, 6) == 6:
        compteur = compteur + 1
print(compteur / 10000)
[/code]
`,
    },
  ],
  methods: [
    {
      title: "Lire un programme pas à pas",
      body: r`
1. Créer un tableau des variables et noter leur valeur au début.
2. Exécuter les instructions une par une, en respectant l'indentation des blocs.
3. Pour une boucle, compter les tours et mettre à jour le tableau à chaque tour.
4. Vérifier le résultat avec un petit jeu de valeurs.
`,
    },
    {
      title: "Traduire une condition mathématique en Python",
      body: r`
- « $x$ est compris entre $2$ et $5$, borne gauche incluse » : [[x >= 2 and x < 5]].
- « $x$ est pair » : [[x % 2 == 0]].
- « $x$ n'est pas nul » : [[x != 0]].
- « $x$ appartient à $[0;1]$ » : [[0 <= x <= 1]] (syntaxe Python autorisée).
`,
    },
    {
      title: "Écrire une fonction",
      body: r`
On commence par [[def nom(paramètres):]], suivi d'un bloc indenté qui se termine par [[return résultat]]. On teste ensuite la fonction sur quelques valeurs, dont des cas limites.
`,
    },
  ],
  exercises: [
    {
      title: "Boucle for",
      prompt: r`Que vaut la variable [[n]] à la fin de ce programme ?

[code]
n = 3
for i in range(4):
    n = n + i
[/code]`,
      type: "qcm",
      options: [r`$6$`, r`$9$`, r`$10$`, r`$3$`],
      answer: { type: "qcm", correct: [1] },
      hint: "range(4) parcourt 0, 1, 2, 3. Ajoute successivement ces valeurs à 3.",
      solution: r`$i$ prend successivement les valeurs $0,1,2,3$. Donc $n = 3+0+1+2+3 = 9$.`,
      difficulty: 1,
      skills: ["Boucle for"],
    },
    {
      title: "Boucle while",
      prompt: "Que vaut k à la fin de ce programme ?\n\n[code]\nk = 1\nwhile k < 20:\n    k = k * 2\n[/code]",
      type: "qcm",
      options: [r`$16$`, r`$20$`, r`$32$`, r`$64$`],
      answer: { type: "qcm", correct: [2] },
      hint: "Écris les valeurs successives de k : 1, 2, 4, 8, …",
      solution: r`$k$ prend successivement les valeurs $1, 2, 4, 8, 16$, puis $32$. La boucle s'arrête car $32 \ge 20$.`,
      difficulty: 1,
      skills: ["Boucle while"],
    },
    {
      title: "Appel de fonction",
      prompt: "On définit la fonction suivante :\n\n[code]\ndef f(x):\n    return x * x + 1\n[/code]\n\nQue vaut f(4) ?",
      type: "numeric",
      answer: { type: "numeric", value: 17 },
      hint: "Remplace x par 4 dans x * x + 1.",
      solution: r`$f(4) = 4 \times 4 + 1 = 17$.`,
      difficulty: 1,
      skills: ["Fonctions Python"],
    },
    {
      title: "Traduire un intervalle",
      prompt: r`Quelle condition Python traduit « $x \in [2\,;\,5[$ » ?`,
      type: "qcm",
      options: [
        "x > 2 and x < 5",
        "x >= 2 and x < 5",
        "x >= 2 or x < 5",
        "x > 2 and x <= 5",
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Le crochet est fermé en 2 et ouvert en 5.",
      solution: r`$x \in [2;5[$ signifie $x \ge 2$ et $x < 5$, soit en Python : x >= 2 and x < 5.`,
      difficulty: 1,
      skills: ["Conditions"],
    },
    {
      title: "Somme avec range",
      prompt: "Que vaut s à la fin de ce programme ?\n\n[code]\ns = 0\nfor i in range(1, 6):\n    s = s + i\n[/code]",
      type: "numeric",
      answer: { type: "numeric", value: 15 },
      hint: "range(1, 6) contient 1, 2, 3, 4, 5.",
      solution: r`$s = 1+2+3+4+5 = 15$.`,
      difficulty: 1,
      skills: ["Boucle for"],
    },
    {
      title: "Affichage",
      prompt: "Quelle fonction Python permet d'afficher une valeur à l'écran ?",
      type: "short",
      answer: { type: "short", accepted: ["print", "print()"] },
      hint: "C'est le premier mot de nombreux programmes d'exemple.",
      solution: "La fonction `print` affiche une valeur dans la console : `print(2 + 3)` affiche 5.",
      difficulty: 1,
      skills: ["Python"],
    },
    {
      title: "Tester la parité",
      prompt: "Quelle condition teste si la variable x est un entier pair ?",
      type: "qcm",
      options: ["x / 2 == 0", "x % 2 == 0", "x // 2 == 0", "x % 2 == 1"],
      answer: { type: "qcm", correct: [1] },
      hint: "% donne le reste de la division euclidienne.",
      solution: "Un entier x est pair si et seulement si le reste de sa division par 2 est nul, c'est-à-dire x % 2 == 0.",
      difficulty: 1,
      skills: ["Opérateurs", "Conditions"],
    },
  ],
});

const secondeExtras = { ...secondeExtrasA, ...secondeExtrasB };
const secondeGrandsLycees = { ...grandsLyceesSecondeA, ...grandsLyceesSecondeB };
const secondeBanque = { ...banqueSeconde1, ...banqueSeconde2, ...banqueSeconde3, ...banqueSeconde4 };
const coursSeconde = {
  ...coursSeconde1,
  ...coursSeconde1b,
  ...coursSeconde2,
  ...coursSeconde3,
  ...coursSeconde4,
  ...coursSeconde5,
  ...coursSeconde6,
};

export const secondeChapters: Chapter[] = [
  ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch9, ch10, ch11, ch12,
].map((chapter) =>
  enrichChapter(
    extendChapter(chapter, [
      ...(secondeExtras[chapter.id] ?? []),
      ...(secondeGrandsLycees[chapter.id] ?? []),
      ...(secondeBanque[chapter.id] ?? []),
    ]),
    coursSeconde[chapter.id],
  ),
);
