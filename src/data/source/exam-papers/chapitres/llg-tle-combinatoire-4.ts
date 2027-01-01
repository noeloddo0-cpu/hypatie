import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Combinatoire et dénombrement n°4.
 * Files d'attente avec contraintes, réinvestissement de la loi binomiale
 * (schéma de Bernoulli), anagrammes du mot FORMULE et probabilités.
 */
const exam: Exam = {
  id: "llg-tle-combinatoire-4",
  levelId: "terminale",
  chapterId: "tle-combinatoire",
  title: "Devoir type LLG / Henry-IV — Combinatoire et dénombrement (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : files d'attente avec contraintes, réinvestissement de la loi binomiale et schéma de Bernoulli, anagrammes du mot FORMULE et probabilités. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Dénombrement",
    "Loi binomiale",
    "Probabilités",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Files d'attente",
      statement: r`Dix personnes, dont $4$ femmes et $6$ hommes, attendent devant un guichet. On appelle **file** toute disposition ordonnée de $5$ personnes distinctes choisies parmi ces $10$ personnes. Les personnes sont considérées comme distinctes.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Combien de files de $5$ personnes peut-on former avec ces $10$ personnes ?`,
          answer: { type: "numeric", value: 30240, tolerance: 0 },
          points: 1.5,
          solution: r`Une file de $5$ personnes est une liste ordonnée de $5$ personnes distinctes choisies parmi $10$ : c'est un arrangement de $5$ éléments parmi $10$.

On choisit la première personne de la file ($10$ possibilités), la deuxième ($9$ possibilités), la troisième ($8$), la quatrième ($7$) et la cinquième ($6$). Par le principe multiplicatif, le nombre de files est
$$A_{10}^{5}=10\times 9\times 8\times 7\times 6.$$
Calculons :
$$10\times 9=90,\qquad 8\times 7\times 6=336,\qquad 90\times 336=30\,240.$$
On peut aussi écrire
$$A_{10}^{5}=\frac{10!}{(10-5)!}=\frac{10!}{5!}=\frac{3\,628\,800}{120}=30\,240.$$
Le nombre de files demandé est donc
$$30\,240.$$`,
          skills: ["Arrangements", "Principe multiplicatif"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien de files de $5$ personnes contiennent exactement $2$ femmes et $3$ hommes ?`,
          answer: { type: "numeric", value: 14400, tolerance: 0 },
          points: 1.5,
          solution: r`Raisonnons par étapes successives.

1. **Choisir les positions des deux femmes** parmi les $5$ positions de la file : il y a $\binom{5}{2}=10$ choix.
2. **Placer les femmes** dans ces deux positions : on choisit $2$ femmes parmi $4$ et on les ordonne, soit $A_{4}^{2}=4\times 3=12$ possibilités.
3. **Placer les hommes** dans les trois positions restantes : on choisit $3$ hommes parmi $6$ et on les ordonne, soit $A_{6}^{3}=6\times 5\times 4=120$ possibilités.

Ces choix sont indépendants. Par le principe multiplicatif, le nombre de files contenant exactement $2$ femmes et $3$ hommes vaut
$$\binom{5}{2}\times A_{4}^{2}\times A_{6}^{3}=10\times 12\times 120=14\,400.$$
On peut vérifier par une autre méthode : choisir les $2$ femmes ($\binom{4}{2}=6$), les $3$ hommes ($\binom{6}{3}=20$), puis ordonner les $5$ personnes choisies ($5!=120$), soit $6\times 20\times 120=14\,400$.

Le nombre demandé est donc
$$14\,400.$$`,
          skills: ["Arrangements", "Combinaisons", "Principe multiplicatif"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien de files de $5$ personnes contiennent les $4$ femmes, celles-ci étant côte à côte ?`,
          answer: { type: "numeric", value: 288, tolerance: 0 },
          points: 1.5,
          solution: r`Une file de $5$ personnes contenant les $4$ femmes est nécessairement composée des $4$ femmes et d'un homme choisi parmi les $6$ hommes.

Pour que les $4$ femmes soient côte à côte, regroupons-les en un bloc. Le bloc contient les $4$ femmes, qui peuvent être ordonnées de $4!=24$ façons à l'intérieur du bloc.

Il faut ensuite choisir l'homme qui complète la file ($6$ choix), puis disposer les deux objets « bloc des femmes » et « homme » : il y a $2!=2$ ordres possibles (le bloc avant l'homme, ou l'homme avant le bloc).

Par le principe multiplicatif, le nombre de files cherché est
$$6\times 4!\times 2=6\times 24\times 2=288.$$
Le nombre demandé est donc
$$288.$$`,
          skills: ["Dénombrement", "Méthode du bloc", "Permutations"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On choisit une file de $5$ personnes au hasard, de façon équiprobable parmi toutes les files possibles. Quelle est la probabilité que cette file soit composée uniquement d'hommes ?`,
          options: [
            r`$\dfrac{1}{6}$`,
            r`$\dfrac{1}{21}$`,
            r`$\dfrac{1}{42}$`,
            r`$\dfrac{5}{42}$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Le nombre total de files de $5$ personnes est $A_{10}^{5}=30\,240$ (question 1).

Une file composée uniquement d'hommes est un arrangement de $5$ hommes parmi les $6$ hommes disponibles :
$$A_{6}^{5}=6\times 5\times 4\times 3\times 2=720.$$
Comme les files sont équiprobables, la probabilité cherchée est
$$P=\frac{A_{6}^{5}}{A_{10}^{5}}=\frac{720}{30\,240}.$$
Simplifions : en remarquant que $30\,240=720\times 42$ (en effet $720\times 40=28\,800$ et $720\times 2=1\,440$, donc $720\times 42=30\,240$), on obtient
$$P=\frac{1}{42}.$$
La bonne réponse est donc la troisième proposition : $\dfrac{1}{42}$ (indice 2).

*Autre méthode.* Pour que les $5$ personnes soient des hommes, il faut choisir $5$ hommes parmi $6$ ($\binom{6}{5}=6$ choix) et les ordonner ($5!=120$ façons), soit $720$ files favorables ; on retrouve le même calcul.`,
          skills: ["Probabilités", "Arrangements", "Équiprobabilité"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Réinvestissement : schéma de Bernoulli et loi binomiale",
      statement: r`Dans un jeu vidéo, chaque coffre ouvert contient une clé avec la probabilité $\dfrac{1}{4}$, indépendamment des autres coffres. Un joueur ouvre $6$ coffres. On note $X$ la variable aléatoire égale au nombre de clés obtenues à l'issue de ces $6$ ouvertures. Cet exercice réinvestit le chapitre « Schéma de Bernoulli et loi binomiale ».`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $X$ suit une loi binomiale et calculer $P(X=2)$.`,
          answer: { type: "numeric", value: 1215 / 4096 },
          points: 1.75,
          solution: r`Pour chaque coffre ouvert, l'expérience n'a que deux issues : « le coffre contient une clé » (succès), de probabilité $p=\dfrac{1}{4}$, et « le coffre ne contient pas de clé » (échec), de probabilité $1-p=\dfrac{3}{4}$. Chaque ouverture est donc une épreuve de Bernoulli de paramètre $p=\dfrac{1}{4}$.

Les $6$ ouvertures sont supposées indépendantes et réalisées dans les mêmes conditions : l'expérience est la répétition de $n=6$ épreuves de Bernoulli indépendantes de même paramètre $p=\dfrac{1}{4}$. La variable $X$ compte le nombre de succès, donc
$$X\sim\mathcal{B}\left(6\,;\,\frac{1}{4}\right).$$

Pour tout entier $k$ compris entre $0$ et $6$,
$$P(X=k)=\binom{6}{k}\left(\frac{1}{4}\right)^k\left(\frac{3}{4}\right)^{6-k}.$$
En particulier, pour $k=2$ :
$$P(X=2)=\binom{6}{2}\left(\frac{1}{4}\right)^2\left(\frac{3}{4}\right)^4=15\times\frac{1}{16}\times\frac{81}{256}=\frac{15\times 81}{4\,096}=\frac{1\,215}{4\,096}.$$
Ainsi,
$$P(X=2)=\frac{1\,215}{4\,096}\approx 0{,}2966.$$`,
          skills: ["Loi binomiale", "Schéma de Bernoulli", "Probabilité"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer la probabilité que le joueur obtienne au moins une clé, c'est-à-dire $P(X\geqslant 1)$.`,
          answer: { type: "numeric", value: 3367 / 4096 },
          points: 1.5,
          solution: r`L'événement « obtenir au moins une clé » est l'événement contraire de « n'obtenir aucune clé », c'est-à-dire $X=0$. On a donc
$$P(X\geqslant 1)=1-P(X=0).$$
Or, d'après la formule de la loi binomiale,
$$P(X=0)=\binom{6}{0}\left(\frac{1}{4}\right)^0\left(\frac{3}{4}\right)^{6}=\left(\frac{3}{4}\right)^6=\frac{3^6}{4^6}=\frac{729}{4\,096}.$$
Ainsi,
$$P(X\geqslant 1)=1-\frac{729}{4\,096}=\frac{4\,096-729}{4\,096}=\frac{3\,367}{4\,096}.$$
La probabilité demandée est donc
$$P(X\geqslant 1)=\frac{3\,367}{4\,096}\approx 0{,}8220.$$`,
          skills: ["Loi binomiale", "Événement contraire"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Calculer la variance $V(X)$ de $X$.`,
          answer: { type: "numeric", value: 9 / 8, tolerance: 0 },
          points: 1.5,
          solution: r`Pour une variable aléatoire $X$ suivant la loi binomiale de paramètres $n$ et $p$, on sait que
$$E(X)=n\,p\qquad\text{et}\qquad V(X)=n\,p\,(1-p).$$
Ici $n=6$ et $p=\dfrac{1}{4}$, donc $1-p=\dfrac{3}{4}$ et
$$V(X)=6\times\frac{1}{4}\times\frac{3}{4}=\frac{6\times 3}{16}=\frac{18}{16}=\frac{9}{8}.$$
Ainsi,
$$V(X)=\frac{9}{8}=1{,}125.$$
On peut vérifier que l'écart type est $\sigma(X)=\sqrt{\dfrac{9}{8}}=\dfrac{3}{2\sqrt{2}}=\dfrac{3\sqrt{2}}{4}\approx 1{,}061$, et que $E(X)=\dfrac{6}{4}=\dfrac{3}{2}$.`,
          skills: ["Loi binomiale", "Variance", "Espérance"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes concernant la variable $X$, lesquelles sont vraies ?`,
          options: [
            r`$X$ suit la loi binomiale $\mathcal{B}\left(6\,;\,\dfrac{1}{4}\right)$.`,
            r`$P(X=0)=\left(\dfrac{3}{4}\right)^6$.`,
            r`$E(X)=\dfrac{3}{2}$.`,
            r`$V(X)=\dfrac{27}{8}$.`,
            r`$P(X\leqslant 1)=\left(\dfrac{3}{4}\right)^6$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Reprenons chaque proposition.

**Proposition 1 (indice 0).** Les $6$ ouvertures sont des épreuves de Bernoulli indépendantes de paramètre $\dfrac{1}{4}$, et $X$ compte le nombre de succès : $X$ suit donc bien la loi binomiale $\mathcal{B}\left(6\,;\,\dfrac{1}{4}\right)$. La proposition est vraie.

**Proposition 2 (indice 1).** $P(X=0)$ est la probabilité d'obtenir $6$ échecs successifs :
$$P(X=0)=\left(\frac{3}{4}\right)^6=\frac{729}{4\,096}.$$
La proposition est vraie.

**Proposition 3 (indice 2).** L'espérance d'une loi binomiale $\mathcal{B}(n\,;\,p)$ est $E(X)=np$. Ici
$$E(X)=6\times\frac{1}{4}=\frac{6}{4}=\frac{3}{2}.$$
La proposition est vraie.

**Proposition 4 (indice 3).** La variance vaut
$$V(X)=np(1-p)=6\times\frac{1}{4}\times\frac{3}{4}=\frac{9}{8},$$
et non $\dfrac{27}{8}$. La proposition est fausse.

**Proposition 5 (indice 4).** L'événement $X\leqslant 1$ est la réunion disjointe des événements $X=0$ et $X=1$. Or
$$P(X=1)=\binom{6}{1}\left(\frac{1}{4}\right)\left(\frac{3}{4}\right)^5=6\times\frac{1}{4}\times\frac{243}{1\,024}=\frac{1\,458}{4\,096}.$$
Donc
$$P(X\leqslant 1)=P(X=0)+P(X=1)=\frac{729}{4\,096}+\frac{1\,458}{4\,096}=\frac{2\,187}{4\,096}=\frac{3^7}{4^6}.$$
Or $\left(\dfrac{3}{4}\right)^6=\dfrac{729}{4\,096}\neq\dfrac{2\,187}{4\,096}$. La proposition est fausse (elle oublie le cas $X=1$).

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Loi binomiale", "Espérance", "Variance", "Probabilités"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : anagrammes du mot FORMULE",
      statement: r`On considère le mot FORMULE, formé de $7$ lettres toutes distinctes : $3$ voyelles (O, U, E) et $4$ consonnes (F, R, M, L). Un anagramme de FORMULE est un mot de $7$ lettres obtenu en permutant ces lettres. On suppose que tous les anagrammes sont équiprobables lorsque l'on en choisit un au hasard.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Combien y a-t-il d'anagrammes du mot FORMULE ?`,
          answer: { type: "numeric", value: 5040, tolerance: 0 },
          points: 1.5,
          solution: r`Les $7$ lettres du mot FORMULE sont toutes distinctes. Un anagramme correspond donc à une permutation de ces $7$ lettres : il y en a
$$7!=7\times 6\times 5\times 4\times 3\times 2\times 1=5\,040.$$
En effet, on choisit la première lettre ($7$ possibilités), la deuxième ($6$ possibilités), et ainsi de suite jusqu'à la dernière ($1$ possibilité) ; le principe multiplicatif donne $7!$.

Le nombre d'anagrammes est donc
$$5\,040.$$`,
          skills: ["Permutations", "Anagrammes", "Factorielle"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Combien d'anagrammes de FORMULE commencent et se terminent par une voyelle ?`,
          answer: { type: "numeric", value: 720, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par placer la première et la dernière lettre, qui doivent être des voyelles distinctes choisies parmi les $3$ voyelles O, U, E.

- Pour la première lettre, il y a $3$ choix.
- Pour la dernière lettre, il reste $2$ choix (les voyelles étant toutes distinctes).

Il reste ensuite à placer les $5$ lettres non utilisées (les $4$ consonnes et la voyelle restante) dans les $5$ positions centrales : il y a $5!=120$ façons de les ordonner.

Par le principe multiplicatif, le nombre d'anagrammes commençant et se terminant par une voyelle est
$$3\times 2\times 5!=6\times 120=720.$$
Le nombre demandé est donc
$$720.$$`,
          skills: ["Arrangements", "Principe multiplicatif", "Anagrammes"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Combien d'anagrammes de FORMULE ont leurs voyelles et leurs consonnes qui alternent (c'est-à-dire aucune deux voyelles côte à côte et aucune deux consonnes côte à côte) ?`,
          answer: { type: "numeric", value: 144, tolerance: 0 },
          points: 1.5,
          solution: r`Un anagramme de $7$ lettres qui alterne voyelles et consonnes commence nécessairement par une consonne, car il y a $4$ consonnes et seulement $3$ voyelles.

En effet, si le mot commençait par une voyelle, la seule disposition alternée possible serait V C V C V C V, qui exige $4$ voyelles, ce qui est impossible ici. La disposition est donc forcément
$$\text{C V C V C V C}.$$
Il y a $4$ positions de consonnes, que l'on remplit avec les $4$ consonnes F, R, M, L dans n'importe quel ordre : $4!=24$ façons. Il y a $3$ positions de voyelles, que l'on remplit avec les $3$ voyelles O, U, E dans n'importe quel ordre : $3!=6$ façons.

Les choix des consonnes et des voyelles sont indépendants, donc le nombre d'anagrammes alternés est
$$4!\times 3!=24\times 6=144.$$
Le nombre demandé est donc
$$144.$$`,
          skills: ["Dénombrement", "Permutations", "Disposition alternée"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`On choisit un anagramme de FORMULE au hasard, de façon équiprobable. Quelle est la probabilité que ses voyelles et ses consonnes alternent ?`,
          answer: { type: "numeric", value: 1 / 35 },
          points: 1.5,
          solution: r`Le nombre total d'anagrammes est $7!=5\,040$ (question 9) et le nombre d'anagrammes dont les voyelles et les consonnes alternent est $144$ (question 11).

Les anagrammes étant équiprobables, la probabilité cherchée est
$$P=\frac{144}{5\,040}.$$
Simplifions cette fraction. On a $5\,040=144\times 35$ (en effet $144\times 30=4\,320$ et $144\times 5=720$, donc $144\times 35=5\,040$). Ainsi,
$$P=\frac{144}{5\,040}=\frac{1}{35}.$$
La probabilité demandée est donc
$$P=\frac{1}{35}\approx 0{,}0286.$$`,
          skills: ["Probabilités", "Équiprobabilité", "Anagrammes"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Parmi les propositions suivantes concernant les anagrammes de FORMULE, lesquelles sont vraies ?`,
          options: [
            r`Il y a $1\,440$ anagrammes commençant par une voyelle.`,
            r`Il y a $720$ anagrammes dont les trois voyelles sont consécutives.`,
            r`La probabilité que les trois voyelles soient consécutives vaut $\dfrac{1}{7}$.`,
            r`Il y a $120$ anagrammes commençant par F et se terminant par E.`,
            r`Il y a $288$ anagrammes dont les voyelles occupent les trois premières positions.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

**Proposition 1 (indice 0).** Un anagramme commençant par une voyelle se construit en choisissant la première lettre ($3$ choix parmi O, U, E), puis en ordonnant les $6$ lettres restantes ($6!=720$ façons). Il y en a donc
$$3\times 6!=3\times 720=2\,160,$$
et non $1\,440$. La proposition est fausse.

**Proposition 2 (indice 1).** Pour que les trois voyelles soient consécutives, on les regroupe en un bloc. À l'intérieur du bloc, les trois voyelles distinctes peuvent être ordonnées de $3!=6$ façons. On permute ensuite les $5$ objets suivants : le bloc de voyelles et les $4$ consonnes, ce qui donne $5!=120$ permutations. Le nombre d'anagrammes correspondants est donc
$$5!\times 3!=120\times 6=720.$$
La proposition est vraie.

**Proposition 3 (indice 2).** Sur les $5\,040$ anagrammes équiprobables, $720$ ont les trois voyelles consécutives, donc la probabilité vaut
$$\frac{720}{5\,040}=\frac{1}{7}.$$
La proposition est vraie.

**Proposition 4 (indice 3).** Si l'anagramme commence par F et se termine par E, les $5$ lettres restantes (O, U, R, M, L) occupent les $5$ positions centrales dans n'importe quel ordre : il y a $5!=120$ anagrammes de ce type. La proposition est vraie.

**Proposition 5 (indice 4).** Si les voyelles occupent les trois premières positions, on peut les ordonner de $3!=6$ façons, puis ordonner les $4$ consonnes dans les quatre dernières positions de $4!=24$ façons. Cela donne
$$3!\times 4!=6\times 24=144$$
anagrammes, et non $288$. La proposition est fausse.

Les propositions vraies sont donc les propositions 2, 3 et 4 (indices 1, 2 et 3).`,
          skills: ["Anagrammes", "Probabilités", "Méthode du bloc"],
        },
      ],
    },
  ],
};

export default exam;
