import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Combinatoire et dénombrement n°5.
 * Anagrammes avec lettres répétées, binôme et sommes pondérées,
 * tirages avec et sans remise, dérangements (pour aller plus loin).
 */
const exam: Exam = {
  id: "llg-tle-combinatoire-5",
  levelId: "terminale",
  chapterId: "tle-combinatoire",
  title: "Devoir type LLG / Henry-IV — Combinatoire et dénombrement (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quinze questions notées séparément, type grands lycées (LLG, Henry-IV) : anagrammes avec lettres répétées, binôme et sommes pondérées, tirages avec et sans remise, dérangements et inclusion-exclusion. L'exercice 4 est un complément hors programme strict, classique des grands lycées, signalé « pour aller plus loin », sans bonus. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Dénombrement",
    "Binôme de Newton",
    "Probabilités",
    "Dérangements",
    "Hors programme (compléments)",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Anagrammes du mot BANANIER",
      statement: r`On considère le mot BANANIER, formé de huit lettres : deux A, deux N et quatre autres lettres distinctes B, I, E, R. Un anagramme de BANANIER est un mot de huit lettres obtenu en permutant ces huit lettres ; deux anagrammes sont distinctes si elles diffèrent par au moins une position. Les voyelles sont A, I et E.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Combien y a-t-il d'anagrammes distincts du mot BANANIER ?`,
          answer: { type: "numeric", value: 10080, tolerance: 0 },
          points: 1.25,
          solution: r`Si les huit lettres étaient toutes distinctes, il y aurait $8!$ permutations. Mais les deux lettres A sont identiques, ainsi que les deux lettres N.

Chaque anagramme distinct est obtenu $2!$ fois en échangeant les étiquettes des deux A, et $2!$ fois en échangeant les étiquettes des deux N. Il est donc compté $2!\times 2!=4$ fois parmi les $8!$ permutations des lettres étiquetées. Le nombre d'anagrammes distincts est donc
$$\frac{8!}{2!\,2!}=\frac{40\,320}{4}=10\,080.$$
On peut aussi choisir les positions des deux A ($\binom{8}{2}=28$ façons), puis les positions des deux N parmi les six positions restantes ($\binom{6}{2}=15$ façons), et enfin placer les quatre lettres distinctes B, I, E, R dans les quatre positions restantes ($4!=24$ façons) : $28\times 15\times 24=10\,080$.

Le nombre demandé est donc
$$10\,080.$$`,
          skills: ["Anagrammes", "Permutations avec répétition", "Dénombrement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien d'anagrammes de BANANIER commencent par la lettre B ?`,
          answer: { type: "numeric", value: 1260, tolerance: 0 },
          points: 1.25,
          solution: r`Si l'anagramme commence par B, il reste à placer les $7$ lettres A, A, N, N, I, E, R dans les $7$ positions restantes. Ces lettres présentent deux A identiques et deux N identiques.

Le nombre de mots obtenus est donc
$$\frac{7!}{2!\,2!}=\frac{5\,040}{4}=1\,260.$$
Ainsi, le nombre d'anagrammes de BANANIER commençant par B est
$$1\,260.$$`,
          skills: ["Anagrammes", "Permutations avec répétition"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien d'anagrammes de BANANIER contiennent les deux lettres A côte à côte ?`,
          answer: { type: "numeric", value: 2520, tolerance: 0 },
          points: 1.25,
          solution: r`Pour que les deux lettres A soient côte à côte, on les regroupe en un bloc [AA]. Comme les deux A sont identiques, l'ordre à l'intérieur du bloc est unique.

On permute alors les $7$ objets suivants : le bloc [AA], les deux lettres N identiques, et les quatre lettres distinctes B, I, E, R. Ces $7$ objets comportent une répétition (les deux N), donc le nombre de permutations distinctes est
$$\frac{7!}{2!}=\frac{5\,040}{2}=2\,520.$$
Le nombre d'anagrammes demandé est donc
$$2\,520.$$`,
          skills: ["Méthode du bloc", "Anagrammes", "Permutations avec répétition"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes concernant les anagrammes de BANANIER, lesquelles sont vraies ?`,
          options: [
            r`Le nombre total d'anagrammes de BANANIER est $10\,080$.`,
            r`Exactement $1\,260$ anagrammes de BANANIER commencent par la lettre B.`,
            r`Le nombre d'anagrammes de BANANIER où les deux lettres A sont côte à côte est $2\,520$.`,
            r`Le nombre d'anagrammes de BANANIER commençant par une voyelle est $2\,520$.`,
            r`Le nombre d'anagrammes de BANANIER où les quatre voyelles sont consécutives est $360$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.25,
          solution: r`Reprenons chaque proposition.

**Proposition 1 (indice 0).** Le nombre total d'anagrammes est $\dfrac{8!}{2!\,2!}=10\,080$ (question 1). La proposition est vraie.

**Proposition 2 (indice 1).** Si le mot commence par B, il reste $7$ lettres dont deux A et deux N identiques, soit $\dfrac{7!}{2!\,2!}=1\,260$ anagrammes (question 2). La proposition est vraie.

**Proposition 3 (indice 2).** En regroupant les deux A en un bloc, on permute $7$ objets dont deux N identiques, soit $\dfrac{7!}{2!}=2\,520$ anagrammes (question 3). La proposition est vraie.

**Proposition 4 (indice 3).** Comptons les anagrammes commençant par une voyelle, c'est-à-dire par A, I ou E.

- **Commencement par A** : il reste $7$ lettres A, N, N, B, I, E, R (deux N identiques), soit $\dfrac{7!}{2!}=2\,520$ anagrammes.
- **Commencement par I** : il reste $7$ lettres A, A, N, N, B, E, R (deux A et deux N identiques), soit $\dfrac{7!}{2!\,2!}=1\,260$ anagrammes.
- **Commencement par E** : de même, $\dfrac{7!}{2!\,2!}=1\,260$ anagrammes.

Par le principe additif, le total vaut
$$2\,520+1\,260+1\,260=5\,040,$$
et non $2\,520$. La proposition est fausse.

**Proposition 5 (indice 4).** Regroupons les quatre voyelles A, A, I, E en un bloc. À l'intérieur de ce bloc, les quatre voyelles peuvent être ordonnées de $\dfrac{4!}{2!}=12$ façons (deux A identiques). On permute ensuite les $5$ objets suivants : le bloc de voyelles et les quatre consonnes N, N, B, R (deux N identiques), ce qui donne $\dfrac{5!}{2!}=60$ permutations. Le nombre d'anagrammes correspondants est donc
$$12\times 60=720,$$
et non $360$. La proposition est fausse.

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Anagrammes", "Principe additif", "Méthode du bloc"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Binôme de Newton et sommes pondérées",
      statement: r`On rappelle la formule du binôme de Newton : pour tous réels $a,b$ et tout entier $n\geqslant 0$,
$$(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{\,n-k}.$$`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer la valeur exacte de
$$S=\sum_{k=0}^{8}\binom{8}{k}3^k.$$`,
          answer: { type: "numeric", value: 65536, tolerance: 0 },
          points: 1.25,
          solution: r`Appliquons la formule du binôme de Newton avec $a=3$, $b=1$ et $n=8$ :
$$(3+1)^8=\sum_{k=0}^{8}\binom{8}{k}3^k\times 1^{8-k}.$$
Comme $1^{8-k}=1$ pour tout $k$, le membre de droite est exactement $S$. Ainsi,
$$S=(3+1)^8=4^8.$$
Calculons $4^8$ :
$$4^2=16,\qquad 4^4=16^2=256,\qquad 4^8=256^2=65\,536.$$
La valeur exacte demandée est donc
$$S=65\,536.$$`,
          skills: ["Formule du binôme", "Sommes binomiales"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer le coefficient de $x^4$ dans le développement de $(2x^2-3)^5$.`,
          answer: { type: "numeric", value: -1080, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la formule du binôme de Newton, avec $a=2x^2$, $b=-3$ et $n=5$ :
$$(2x^2-3)^5=\sum_{k=0}^{5}\binom{5}{k}(2x^2)^k(-3)^{5-k}.$$
Le terme d'indice $k$ s'écrit
$$\binom{5}{k}\,2^k\,(-3)^{5-k}\,x^{2k}.$$
Son degré en $x$ est $2k$. Pour obtenir le coefficient de $x^4$, il faut donc $2k=4$, c'est-à-dire $k=2$.

Le coefficient de $x^4$ vaut alors
$$\binom{5}{2}\times 2^2\times(-3)^{5-2}=\binom{5}{2}\times 4\times(-27).$$
Or $\binom{5}{2}=10$, donc
$$10\times 4\times(-27)=40\times(-27)=-1\,080.$$
Le coefficient demandé est donc
$$-1\,080.$$`,
          skills: ["Formule du binôme", "Coefficient d'un terme"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Pour tout entier $n\geqslant 0$, simplifier la somme
$$A_n=\sum_{k=0}^{n}\binom{n}{k}2^{-k}$$
et donner son expression en fonction de la variable $n$.`,
          answer: { type: "expression", expected: "(3/2)^n", variable: "n" },
          points: 1.25,
          solution: r`Remarquons que $2^{-k}=\left(\dfrac{1}{2}\right)^k$. La formule du binôme de Newton, appliquée avec $a=\dfrac{1}{2}$, $b=1$ et $n$ entier naturel, donne
$$\left(\frac{1}{2}+1\right)^n=\sum_{k=0}^{n}\binom{n}{k}\left(\frac{1}{2}\right)^k 1^{n-k}.$$
Comme $1^{n-k}=1$, le membre de droite est exactement $A_n$. Ainsi, pour tout entier $n\geqslant 0$,
$$A_n=\left(\frac{3}{2}\right)^n.$$
Vérifions sur les premiers termes :
- $n=0$ : $A_0=1=\left(\dfrac{3}{2}\right)^0$ ;
- $n=1$ : $A_1=1+\dfrac{1}{2}=\dfrac{3}{2}$ ;
- $n=2$ : $A_2=1+2\times\dfrac{1}{2}+\dfrac{1}{4}=\dfrac{9}{4}=\left(\dfrac{3}{2}\right)^2$.

L'expression demandée est donc
$$A_n=\left(\frac{3}{2}\right)^n.$$`,
          skills: ["Formule du binôme", "Sommes binomiales", "Puissances"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes concernant le développement de $(2x-1)^5$ et ses coefficients, lesquelles sont vraies ?`,
          options: [
            r`Le coefficient de $x^5$ est $32$.`,
            r`Le coefficient de $x^4$ est $-80$.`,
            r`Le coefficient de $x^3$ est $80$.`,
            r`Le coefficient de $x^2$ est $40$.`,
            r`La somme de tous les coefficients du développement est $1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.25,
          solution: r`Développons $(2x-1)^5$ à l'aide de la formule du binôme :
$$(2x-1)^5=\sum_{k=0}^{5}\binom{5}{k}(2x)^k(-1)^{5-k}.$$
Le coefficient de $x^k$ est donc $c_k=\dbinom{5}{k}2^k(-1)^{5-k}$. Calculons les coefficients demandés :

- $k=5$ : $c_5=\dbinom{5}{5}2^5(-1)^0=1\times 32\times 1=32$. La proposition 1 (indice 0) est vraie.
- $k=4$ : $c_4=\dbinom{5}{4}2^4(-1)^1=5\times 16\times(-1)=-80$. La proposition 2 (indice 1) est vraie.
- $k=3$ : $c_3=\dbinom{5}{3}2^3(-1)^2=10\times 8\times 1=80$. La proposition 3 (indice 2) est vraie.
- $k=2$ : $c_2=\dbinom{5}{2}2^2(-1)^3=10\times 4\times(-1)=-40$, et non $40$. La proposition 4 (indice 3) est fausse.

La somme de tous les coefficients du développement s'obtient en évaluant le polynôme en $x=1$ :
$$(2\times 1-1)^5=1^5=1.$$
La proposition 5 (indice 4) est vraie.

Les propositions vraies sont donc les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Formule du binôme", "Coefficients", "Évaluation en 1"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Tirages avec et sans remise",
      statement: r`Une urne contient $10$ boules indiscernables au toucher : $4$ boules rouges et $6$ boules blanches. On effectue $3$ tirages successifs dans cette urne, selon deux protocoles différents :

- **protocole A (avec remise)** : après chaque tirage, on remet la boule tirée dans l'urne avant le tirage suivant ;
- **protocole B (sans remise)** : on tire simultanément $3$ boules de l'urne (ce qui revient à effectuer $3$ tirages successifs sans remise et à ne pas tenir compte de l'ordre).

Dans les deux cas, on suppose que tous les tirages sont équiprobables.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Selon le protocole A (avec remise), calculer la probabilité d'obtenir exactement deux boules rouges.`,
          answer: { type: "numeric", value: 36 / 125 },
          points: 1.5,
          solution: r`Avec remise, chaque tirage est indépendant des autres et la probabilité d'obtenir une boule rouge est à chaque fois $p=\dfrac{4}{10}=\dfrac{2}{5}$, celle d'obtenir une boule blanche étant $1-p=\dfrac{3}{5}$.

Le nombre de boules rouges obtenues en $3$ tirages suit donc la loi binomiale $\mathcal{B}\left(3\,;\,\dfrac{2}{5}\right)$. La probabilité d'obtenir exactement deux boules rouges vaut
$$\binom{3}{2}\left(\frac{2}{5}\right)^2\left(\frac{3}{5}\right)^1=3\times\frac{4}{25}\times\frac{3}{5}.$$
En calculant :
$$3\times\frac{4}{25}\times\frac{3}{5}=\frac{3\times 4\times 3}{125}=\frac{36}{125}=0{,}288.$$
On peut aussi détailler les trois dispositions possibles (rouge-rouge-blanche, rouge-blanche-rouge, blanche-rouge-rouge), chacune de probabilité $\dfrac{2}{5}\times\dfrac{2}{5}\times\dfrac{3}{5}=\dfrac{12}{125}$, d'où $3\times\dfrac{12}{125}=\dfrac{36}{125}$.

La probabilité demandée est donc
$$\frac{36}{125}=0{,}288.$$`,
          skills: ["Probabilités", "Tirages avec remise", "Loi binomiale"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Selon le protocole B (sans remise), calculer la probabilité d'obtenir exactement deux boules rouges et une boule blanche.`,
          answer: { type: "numeric", value: 0.3 },
          points: 1.75,
          solution: r`Sans remise, un tirage simultané de $3$ boules est un sous-ensemble de $3$ boules parmi les $10$ boules de l'urne. Tous les tirages sont équiprobables et il y en a
$$\binom{10}{3}=\frac{10\times 9\times 8}{3\times 2\times 1}=120.$$

Pour obtenir exactement deux boules rouges et une boule blanche, on choisit $2$ boules rouges parmi les $4$ boules rouges ($\binom{4}{2}=6$ façons) et $1$ boule blanche parmi les $6$ boules blanches ($\binom{6}{1}=6$ façons). Le nombre de tirages favorables est donc
$$\binom{4}{2}\times\binom{6}{1}=6\times 6=36.$$
La probabilité cherchée vaut donc
$$P=\frac{36}{120}=\frac{3}{10}=0{,}3.$$
La probabilité demandée est donc
$$\frac{3}{10}=0{,}3.$$`,
          skills: ["Probabilités", "Tirages sans remise", "Combinaisons"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les propositions suivantes comparant les protocoles A et B, lesquelles sont vraies ?`,
          options: [
            r`Selon le protocole A, la probabilité d'obtenir trois boules de la même couleur est $\dfrac{7}{25}$.`,
            r`Selon le protocole B, la probabilité d'obtenir trois boules rouges est $\dfrac{1}{30}$.`,
            r`Selon le protocole B, la probabilité d'obtenir au moins une boule rouge est $\dfrac{29}{30}$.`,
            r`Selon le protocole A, la probabilité d'obtenir au moins une boule rouge est $\dfrac{98}{125}$.`,
            r`Selon le protocole B, la probabilité d'obtenir exactement deux boules blanches est $\dfrac{1}{2}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 1.75,
          solution: r`Analysons chaque proposition.

**Proposition 1 (indice 0) : trois boules de la même couleur avec remise.** Les trois boules sont toutes rouges ou toutes blanches :
$$P(\text{tout rouge})=\left(\frac{2}{5}\right)^3=\frac{8}{125},\qquad P(\text{tout blanc})=\left(\frac{3}{5}\right)^3=\frac{27}{125}.$$
Ces événements sont disjoints, donc la probabilité vaut
$$\frac{8}{125}+\frac{27}{125}=\frac{35}{125}=\frac{7}{25}.$$
La proposition est vraie.

**Proposition 2 (indice 1) : trois boules rouges sans remise.** Il y a $\binom{10}{3}=120$ tirages équiprobables et $\binom{4}{3}=4$ tirages formés de trois boules rouges, donc
$$P(\text{trois rouges})=\frac{4}{120}=\frac{1}{30}.$$
La proposition est vraie.

**Proposition 3 (indice 2) : au moins une rouge sans remise.** L'événement contraire est « aucune boule rouge », c'est-à-dire « les trois boules sont blanches ». Il y a $\binom{6}{3}=20$ tirages sans boule rouge, donc
$$P(\text{au moins une rouge})=1-\frac{20}{120}=1-\frac{1}{6}=\frac{5}{6},$$
et non $\dfrac{29}{30}$. La proposition est fausse.

**Proposition 4 (indice 3) : au moins une rouge avec remise.** L'événement contraire est « les trois boules tirées sont blanches », de probabilité $\left(\dfrac{3}{5}\right)^3=\dfrac{27}{125}$. Donc
$$P(\text{au moins une rouge})=1-\frac{27}{125}=\frac{98}{125}.$$
La proposition est vraie.

**Proposition 5 (indice 4) : exactement deux blanches sans remise.** On choisit $2$ boules blanches parmi $6$ ($\binom{6}{2}=15$ façons) et $1$ boule rouge parmi $4$ ($4$ façons), soit $15\times 4=60$ tirages favorables. Ainsi
$$P(\text{exactement deux blanches})=\frac{60}{120}=\frac{1}{2}.$$
La proposition est vraie.

Les propositions vraies sont donc les propositions 1, 2, 4 et 5 (indices 0, 1, 3 et 4).`,
          skills: ["Probabilités", "Tirages avec et sans remise", "Événement contraire"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Pour aller plus loin (hors programme strict) : les dérangements",
      statement: r`Cet exercice est un complément hors programme strict, classique des grands lycées (dérangements, principe d'inclusion-exclusion), signalé « pour aller plus loin » ; il est noté comme les autres questions, sans aucun point bonus.

Soit $n$ un entier naturel non nul. On appelle **dérangement** de $\{1,2,\dots,n\}$ toute permutation $\sigma$ de cet ensemble telle que $\sigma(i)\neq i$ pour tout $i\in\{1,\dots,n\}$ : aucun élément n'est à sa place. On note $D_n$ le nombre de dérangements de $\{1,\dots,n\}$, avec la convention $D_0=1$ (la permutation vide).

On admet que, pour tout entier $n\geqslant 0$,
$$D_n=n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}.$$`,
      questions: [
        {
          id: "12",
          label: "12.",
          prompt: r`Calculer $D_3$ et $D_4$ (la réponse numérique attendue est la valeur de $D_4$).`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.25,
          solution: r`Appliquons la formule $D_n=n!\displaystyle\sum_{k=0}^{n}\frac{(-1)^k}{k!}$.

Pour $n=3$ :
$$D_3=3!\left(1-1+\frac{1}{2}-\frac{1}{6}\right)=6\left(\frac{1}{2}-\frac{1}{6}\right)=6\times\frac{2}{6}=2.$$
On peut vérifier directement : sur les $6$ permutations de $\{1,2,3\}$, seules $(2,3,1)$ et $(3,1,2)$ n'ont aucun point fixe.

Pour $n=4$ :
$$D_4=4!\left(1-1+\frac{1}{2}-\frac{1}{6}+\frac{1}{24}\right)=24\left(\frac{1}{2}-\frac{1}{6}+\frac{1}{24}\right).$$
Or $\dfrac{1}{2}=\dfrac{12}{24}$ et $\dfrac{1}{6}=\dfrac{4}{24}$, donc
$$D_4=24\times\frac{12-4+1}{24}=9.$$
Ainsi, $D_3=2$ et
$$D_4=9.$$`,
          skills: ["Dérangements", "Inclusion-exclusion", "Factorielle"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Calculer $D_5$.`,
          answer: { type: "numeric", value: 44, tolerance: 0 },
          points: 1.25,
          solution: r`Utilisons la formule admise avec $n=5$ :
$$D_5=5!\sum_{k=0}^{5}\frac{(-1)^k}{k!}=120\left(1-1+\frac{1}{2}-\frac{1}{6}+\frac{1}{24}-\frac{1}{120}\right).$$
Mettons la parenthèse au dénominateur $120$ :
$$1-1+\frac{1}{2}-\frac{1}{6}+\frac{1}{24}-\frac{1}{120}=\frac{60-20+5-1}{120}=\frac{44}{120}.$$
Ainsi,
$$D_5=120\times\frac{44}{120}=44.$$
On peut aussi utiliser la relation de récurrence $D_n=(n-1)(D_{n-1}+D_{n-2})$ pour $n\geqslant 2$, qui donne $D_5=4(D_4+D_3)=4(9+2)=44$.

La valeur demandée est donc
$$D_5=44.$$`,
          skills: ["Dérangements", "Calcul de somme", "Récurrence"],
        },
        {
          id: "14",
          label: "14.",
          prompt: r`Calculer $D_6$.`,
          answer: { type: "numeric", value: 265, tolerance: 0 },
          points: 1.25,
          solution: r`Utilisons la formule admise avec $n=6$ :
$$D_6=6!\sum_{k=0}^{6}\frac{(-1)^k}{k!}=720\left(1-1+\frac{1}{2}-\frac{1}{6}+\frac{1}{24}-\frac{1}{120}+\frac{1}{720}\right).$$
Mettons la parenthèse au dénominateur $720$ :
$$\frac{360-120+30-6+1}{720}=\frac{265}{720}.$$
En effet, $1-1=0$, puis $\dfrac{1}{2}=\dfrac{360}{720}$, $-\dfrac{1}{6}=-\dfrac{120}{720}$, $\dfrac{1}{24}=\dfrac{30}{720}$, $-\dfrac{1}{120}=-\dfrac{6}{720}$ et $\dfrac{1}{720}=\dfrac{1}{720}$, d'où
$$360-120+30-6+1=265.$$
Ainsi,
$$D_6=720\times\frac{265}{720}=265.$$
On peut vérifier avec la récurrence : $D_6=5(D_5+D_4)=5(44+9)=5\times 53=265$.

La valeur demandée est donc
$$D_6=265.$$`,
          skills: ["Dérangements", "Calcul de somme", "Récurrence"],
        },
        {
          id: "15",
          label: "15. (Pour aller plus loin — hors programme strict)",
          prompt: r`Pour aller plus loin (hors programme strict) : parmi les propositions suivantes concernant les dérangements $D_n$, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier $n\geqslant 1$, $D_n=n\,D_{n-1}+(-1)^n$.`,
            r`Pour tout entier $n\geqslant 2$, $D_n=(n-1)\left(D_{n-1}+D_{n-2}\right)$.`,
            r`Pour tout entier $n\geqslant 3$, $D_n$ est impair.`,
            r`Pour tout entier $n\geqslant 0$, $D_n=n!\left(1-\dfrac{1}{1!}+\dfrac{1}{2!}-\cdots+\dfrac{(-1)^n}{n!}\right)$.`,
            r`Pour tout entier $n\geqslant 1$, $D_n=n!-n\,D_{n-1}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.25,
          solution: r`Analysons chaque proposition.

**Proposition 1 (indice 0) : $D_n=nD_{n-1}+(-1)^n$.** D'après la formule admise,
$$D_n-nD_{n-1}=n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}-n\,(n-1)!\sum_{k=0}^{n-1}\frac{(-1)^k}{k!}.$$
Comme $n\,(n-1)!=n!$, les deux sommes se simplifient :
$$D_n-nD_{n-1}=n!\left(\sum_{k=0}^{n}\frac{(-1)^k}{k!}-\sum_{k=0}^{n-1}\frac{(-1)^k}{k!}\right)=n!\times\frac{(-1)^n}{n!}=(-1)^n.$$
Donc $D_n=nD_{n-1}+(-1)^n$. La proposition est vraie. (Vérification : $D_4=4\times 2+1=9$, $D_5=5\times 9-1=44$.)

**Proposition 2 (indice 1) : $D_n=(n-1)(D_{n-1}+D_{n-2})$.** Démontrons-la par un raisonnement combinatoire. Soit $\sigma$ un dérangement de $\{1,\dots,n\}$ et considérons l'image $j=\sigma(1)$ : comme $\sigma(1)\neq 1$, on a $j\in\{2,\dots,n\}$. Distinguons deux cas selon que $\sigma(j)=1$ ou non.

- **Premier cas : $\sigma(j)=1$.** Alors $1$ et $j$ sont échangés. Sur les $n-2$ autres éléments, $\sigma$ induit un dérangement de $\{1,\dots,n\}\setminus\{1,j\}$ : il y a $D_{n-2}$ façons. Pour chaque choix de $j$ ($n-1$ choix), on obtient $(n-1)D_{n-2}$ dérangements.
- **Second cas : $\sigma(j)\neq 1$.** Notons $k=\sigma^{-1}(1)$ l'unique antécédent de $1$ par $\sigma$. Comme $\sigma(j)\neq 1$, on a $k\neq j$. De plus $k\neq 1$ car $\sigma(1)=j\neq 1$. Supprimons $1$ du cycle de $\sigma$ : on définit une permutation $\tau$ de $\{2,\dots,n\}$ en posant $\tau(k)=j$ et $\tau(i)=\sigma(i)$ pour tout $i\in\{2,\dots,n\}\setminus\{k\}$. Vérifions que $\tau$ est un dérangement : $\tau(k)=j\neq k$, et pour $i\neq k$, $\tau(i)=\sigma(i)\neq i$ puisque $\sigma$ n'a aucun point fixe. Réciproquement, un dérangement $\tau$ de $\{2,\dots,n\}$ et le choix de $j$ déterminent $\sigma$ de façon unique : on pose $\sigma(1)=j$, $\sigma(k)=1$ où $k=\tau^{-1}(j)$ (on a $k\neq j$ car $\tau(j)\neq j$), et $\sigma(i)=\tau(i)$ sinon. On obtient ainsi une bijection avec les dérangements de $\{2,\dots,n\}$, au nombre de $D_{n-1}$. Pour chaque choix de $j$ ($n-1$ choix), cela donne $(n-1)D_{n-1}$ dérangements.

En additionnant les deux cas disjoints, on obtient
$$D_n=(n-1)(D_{n-1}+D_{n-2}).$$
La proposition est vraie. (Vérification : $D_5=4(9+2)=44$ et $D_6=5(44+9)=265$.)

**Proposition 3 (indice 2) : $D_n$ impair pour tout $n\geqslant 3$.** C'est faux : $D_3=2$ est pair, et $D_5=44$ est pair également.

**Proposition 4 (indice 3).** La formule $D_n=n!\displaystyle\sum_{k=0}^{n}\frac{(-1)^k}{k!}$ s'écrit aussi
$$D_n=n!\left(1-\frac{1}{1!}+\frac{1}{2!}-\cdots+\frac{(-1)^n}{n!}\right),$$
puisque $\dfrac{(-1)^0}{0!}=1$ et $\dfrac{(-1)^1}{1!}=-1$. La proposition est vraie.

**Proposition 5 (indice 4) : $D_n=n!-nD_{n-1}$.** D'après la proposition 1, on a $D_n=nD_{n-1}+(-1)^n$, donc
$$nD_{n-1}=D_n-(-1)^n.$$
En remplaçant dans l'expression proposée :
$$n!-nD_{n-1}=n!-D_n+(-1)^n.$$
Or $D_n$ est un nombre de permutations, donc $D_n\leqslant n!$, et $n!-D_n$ est le nombre de permutations de $\{1,\dots,n\}$ qui ont au moins un point fixe ; en particulier $n!-D_n>0$ dès que $n\geqslant 1$. Ainsi $n!-nD_{n-1}=n!-D_n+(-1)^n$ ne peut pas être égal à $D_n$ en général. Par exemple, pour $n=4$ : $D_4=9$ et
$$4!-4D_3=24-4\times 2=16\neq 9.$$
La proposition est fausse.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Dérangements", "Récurrence", "Double comptage", "Sommes"],
        },
      ],
    },
  ],
};

export default exam;
