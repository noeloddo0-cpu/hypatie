import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Schéma de Bernoulli et loi binomiale n°3.
 * Dé truqué et probabilité conditionnée par un paramètre, tirage avec et sans
 * remise, seuil et mode, série de tirs et expression littérale.
 */
const exam: Exam = {
  id: "llg-tle-binomiale-3",
  levelId: "terminale",
  chapterId: "tle-binomiale",
  title: "Devoir type LLG / Henry-IV — Schéma de Bernoulli et loi binomiale (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : dé truqué et paramètre, tirage avec et sans remise, seuil et mode d'une loi binomiale, série de tirs et expression littérale. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Loi binomiale",
    "Modélisation",
    "Mode",
    "Seuil",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Dé truqué et paramètre",
      statement: r`Un dé cubique est truqué de sorte que la face $6$ apparaisse avec la probabilité $p$, où $p\in\,]0\,;\,1[$, et que les cinq autres faces soient équiprobables.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer, en fonction de $p$, la probabilité d'obtenir le résultat $2$ ou le résultat $4$.`,
          answer: { type: "expression", expected: "2*(1-p)/5", variable: "p" },
          points: 1.5,
          solution: r`Notons $P(6)=p$ la probabilité de la face $6$. Les cinq autres faces ($1$, $2$, $3$, $4$ et $5$) sont équiprobables et la somme de leurs probabilités vaut $1-p$, puisque la somme des probabilités de toutes les faces vaut $1$. Chacune des cinq autres faces a donc pour probabilité
$$P(1)=P(2)=P(3)=P(4)=P(5)=\dfrac{1-p}{5}.$$
Les événements « obtenir $2$ » et « obtenir $4$ » sont incompatibles, donc
$$P(\{2\,;\,4\})=P(2)+P(4)=2\times\dfrac{1-p}{5}=\dfrac{2(1-p)}{5}.$$
En notant $p$ la variable, l'expression demandée est donc
$$\dfrac{2(1-p)}{5}.$$
Contrôle : pour $p=0$, on retrouve $\dfrac{2}{5}$, ce qui correspond bien à $2$ faces favorables sur $5$ ; pour $p=1$, la probabilité vaut $0$, ce qui est cohérent puisque la face $6$ est certaine.`,
          skills: ["Probabilités", "Équiprobabilité", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose désormais que $p=\dfrac{1}{2}$. On lance $5$ fois le dé, de manière indépendante, et on note $X$ le nombre de fois où le résultat est $2$ ou $4$. Calculer $V(X)$.`,
          answer: { type: "numeric", value: 4 / 5 },
          points: 1.75,
          solution: r`D'après la question 1, avec $p=\dfrac{1}{2}$, la probabilité d'obtenir $2$ ou $4$ à un lancer vaut
$$\dfrac{2\left(1-\dfrac{1}{2}\right)}{5}=\dfrac{2\times\dfrac{1}{2}}{5}=\dfrac{1}{5}.$$
Chaque lancer est donc une épreuve de Bernoulli de paramètre $p_0=\dfrac{1}{5}$ (succès : « obtenir $2$ ou $4$ »). Les $5$ lancers sont identiques et indépendants, et $X$ compte les succès : $X$ suit la loi binomiale $\mathcal{B}\left(5\,;\,\dfrac{1}{5}\right)$.

Sa variance vaut
$$V(X)=np_0(1-p_0)=5\times\dfrac{1}{5}\times\dfrac{4}{5}=\dfrac{4}{5}.$$
**Réponse :** $V(X)=\dfrac{4}{5}$, soit $0{,}8$.`,
          skills: ["Loi binomiale", "Variance", "Modélisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On conserve $p=\dfrac{1}{2}$. On lance maintenant $5$ fois le dé et on note $Y$ le nombre de fois où le résultat est $6$. Calculer $P(Y\geqslant 1)$.`,
          answer: { type: "numeric", value: 31 / 32 },
          points: 1.75,
          solution: r`Avec $p=\dfrac{1}{2}$, chaque lancer donne $6$ avec la probabilité $\dfrac{1}{2}$ : $Y$ suit donc la loi binomiale $\mathcal{B}\left(5\,;\,\dfrac{1}{2}\right)$. L'événement $(Y\geqslant 1)$ est le complémentaire de $(Y=0)$ : « obtenir au moins un $6$ » est le contraire de « n'obtenir aucun $6$ ». Donc
$$P(Y\geqslant 1)=1-P(Y=0)=1-\left(\dfrac{1}{2}\right)^5=1-\dfrac{1}{32}=\dfrac{31}{32}.$$
**Réponse :** $P(Y\geqslant 1)=\dfrac{31}{32}$ (soit $0{,}96875$).`,
          skills: ["Loi binomiale", "Événement contraire", "Probabilité"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Tirage avec et sans remise",
      statement: r`Une urne contient $3$ boules rouges et $7$ boules blanches, indiscernables au toucher. On tire $3$ boules de cette urne et on note $X$ le nombre de boules rouges obtenues.
On rappelle que $\binom{10}{3}=120$, $\binom{7}{3}=35$ et $\binom{3}{2}=3$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Avec remise, $X$ suit la loi binomiale $\mathcal{B}(3\,;\,0{,}3)$.`,
            r`Sans remise, $X$ ne suit pas une loi binomiale.`,
            r`Sans remise, $P(X=0)=\dfrac{7}{24}$.`,
            r`Avec remise, $P(X=0)=0{,}343$.`,
            r`Sans remise, les trois tirages sont indépendants.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`**Avec remise.** L'urne est reconstituée après chaque tirage : les $3$ tirages sont des épreuves de Bernoulli identiques et indépendantes, avec pour probabilité de succès $p=\dfrac{3}{10}=0{,}3$. Donc $X\sim\mathcal{B}(3\,;\,0{,}3)$ : la proposition 1 est vraie. On a alors
$$P(X=0)=(1-0{,}3)^3=0{,}7^3=0{,}343,$$
donc la proposition 4 est vraie.

**Sans remise.** Après un tirage, l'urne contient $2$ rouges et $7$ blanches sur $9$ boules : la probabilité d'obtenir une rouge au deuxième tirage sachant que le premier a donné une rouge vaut $\dfrac{2}{9}$, et non $\dfrac{3}{10}$. Les tirages ne sont pas indépendants : la proposition 5 est fausse, et $X$ ne suit pas une loi binomiale, donc la proposition 2 est vraie.

Calculons $P(X=0)$ sans remise. Obtenir $0$ boule rouge signifie tirer les $3$ boules parmi les $7$ boules blanches. Les tirages simultanés sont équiprobables, donc
$$P(X=0)=\dfrac{\binom{7}{3}}{\binom{10}{3}}=\dfrac{35}{120}=\dfrac{7}{24}.$$
La proposition 3 est vraie (et $\dfrac{7}{24}\approx 0{,}292\neq 0{,}343$, ce qui confirme la différence avec le modèle binomial).

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Loi binomiale", "Tirage sans remise", "Indépendance", "Combinaisons"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Dans le cas du tirage avec remise, calculer $P(X=2)$.`,
          answer: { type: "numeric", value: 189 / 1000 },
          points: 1.5,
          solution: r`Avec remise, $X\sim\mathcal{B}(3\,;\,0{,}3)$. Pour $k=2$,
$$P(X=2)=\binom{3}{2}\times 0{,}3^2\times 0{,}7^1=3\times 0{,}09\times 0{,}7=3\times 0{,}063=0{,}189.$$
En fraction, $0{,}189=\dfrac{189}{1000}$.
**Réponse :** $P(X=2)=0{,}189=\dfrac{189}{1000}$.`,
          skills: ["Loi binomiale", "Probabilité", "Tirage avec remise"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Dans le cas du tirage sans remise (les $3$ boules sont tirées simultanément), calculer $P(X=2)$.`,
          answer: { type: "numeric", value: 7 / 40 },
          points: 1.5,
          solution: r`Sans remise, tirer $3$ boules simultanément revient à choisir un sous-ensemble de $3$ boules parmi les $10$ boules de l'urne. Tous ces sous-ensembles sont équiprobables : il y en a $\binom{10}{3}=120$.

Pour obtenir exactement $2$ boules rouges, il faut choisir :
- les $2$ boules rouges parmi les $3$ boules rouges : $\binom{3}{2}=3$ choix ;
- la boule blanche restante parmi les $7$ boules blanches : $\binom{7}{1}=7$ choix.

Par le principe multiplicatif, il y a donc $3\times 7=21$ tirages favorables, et
$$P(X=2)=\dfrac{\binom{3}{2}\binom{7}{1}}{\binom{10}{3}}=\dfrac{3\times 7}{120}=\dfrac{21}{120}=\dfrac{7}{40}=0{,}175.$$
**Réponse :** $P(X=2)=\dfrac{7}{40}$. On remarque que $0{,}175\neq 0{,}189$ : le modèle sans remise donne une probabilité plus faible d'obtenir deux rouges, car tirer une rouge réduit la proportion de rouges restantes.`,
          skills: ["Tirage sans remise", "Combinaisons", "Principe multiplicatif", "Probabilité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Seuil et mode d'une loi binomiale",
      statement: r`Soit $p=\dfrac{1}{4}$. On répète $n$ fois, de manière indépendante, une épreuve de Bernoulli de paramètre $p$, et on note $X_n$ le nombre de succès obtenus.
On donne $(3/4)^{16}\approx 0{,}0100$ et $(3/4)^{17}\approx 0{,}0075$.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Pour $n=4$, calculer $P(X_4\geqslant 1)$.`,
          answer: { type: "numeric", value: 175 / 256 },
          points: 1.5,
          solution: r`La variable $X_4$ suit la loi binomiale $\mathcal{B}\left(4\,;\,\dfrac{1}{4}\right)$. L'événement $(X_4\geqslant 1)$ est le complémentaire de $(X_4=0)$ : « obtenir au moins un succès » est le contraire de « n'obtenir aucun succès ». Donc
$$P(X_4\geqslant 1)=1-P(X_4=0)=1-\left(1-\dfrac{1}{4}\right)^4=1-\left(\dfrac{3}{4}\right)^4.$$
Or $\left(\dfrac{3}{4}\right)^4=\dfrac{81}{256}$, d'où
$$P(X_4\geqslant 1)=1-\dfrac{81}{256}=\dfrac{175}{256}.$$
**Réponse :** $P(X_4\geqslant 1)=\dfrac{175}{256}$ (environ $0{,}6836$).`,
          skills: ["Loi binomiale", "Événement contraire", "Probabilité"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer le plus petit entier $n$ tel que $P(X_n\geqslant 1)>0{,}99$.`,
          answer: { type: "numeric", value: 17, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout entier $n\geqslant 1$, $X_n$ suit la loi binomiale $\mathcal{B}\left(n\,;\,\dfrac{1}{4}\right)$, donc
$$P(X_n\geqslant 1)=1-P(X_n=0)=1-\left(\dfrac{3}{4}\right)^n.$$
La condition $P(X_n\geqslant 1)>0{,}99$ équivaut à
$$1-\left(\dfrac{3}{4}\right)^n>0{,}99\iff \left(\dfrac{3}{4}\right)^n<0{,}01.$$
La suite $\left(\dfrac{3}{4}\right)^n$ est strictement décroissante (sa raison $\dfrac{3}{4}$ est comprise entre $0$ et $1$). D'après les valeurs données :
- pour $n=16$, $\left(\dfrac{3}{4}\right)^{16}\approx 0{,}0100>0{,}01$, donc $P(X_{16}\geqslant 1)<0{,}99$ ;
- pour $n=17$, $\left(\dfrac{3}{4}\right)^{17}\approx 0{,}0075<0{,}01$, donc $P(X_{17}\geqslant 1)>0{,}99$.

Le plus petit entier convenant est donc $n=17$.
**Réponse :** $n=17$. On peut vérifier par les logarithmes : $\left(\dfrac{3}{4}\right)^n<0{,}01\iff n>\dfrac{\ln 0{,}01}{\ln(3/4)}\approx 16{,}01$.`,
          skills: ["Loi binomiale", "Seuil", "Suite géométrique", "Logarithme"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour $n=4$, quelle valeur de $k$ rend la probabilité $P(X_4=k)$ maximale ?`,
          options: [
            r`$k=0$`,
            r`$k=1$`,
            r`$k=2$`,
            r`$k=3$`,
            r`$k=4$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2,
          solution: r`Pour $X_4\sim\mathcal{B}\left(4\,;\,\dfrac{1}{4}\right)$ et $0\leqslant k\leqslant 3$,
$$\dfrac{P(X_4=k+1)}{P(X_4=k)}=\dfrac{\binom{4}{k+1}}{\binom{4}{k}}\times\dfrac{p}{1-p}=\dfrac{4-k}{k+1}\times\dfrac{1}{3}.$$
Ce rapport est supérieur à $1$ si et seulement si $4-k>3(k+1)$, c'est-à-dire $4-k>3k+3$, soit $4k<1$, donc $k=0$ uniquement. Il est inférieur à $1$ pour $k\geqslant 1$. Ainsi :
$$P(X_4=0)<P(X_4=1)>P(X_4=2)>P(X_4=3)>P(X_4=4).$$
Vérifions par le calcul :
$$P(X_4=0)=\dfrac{81}{256},\quad P(X_4=1)=\dfrac{4\times 27}{256}=\dfrac{108}{256},\quad P(X_4=2)=\dfrac{6\times 9}{256}=\dfrac{54}{256},$$
$$P(X_4=3)=\dfrac{4\times 3}{256}=\dfrac{12}{256},\qquad P(X_4=4)=\dfrac{1}{256}.$$
Le maximum est bien atteint pour $k=1$ (valeur $\dfrac{108}{256}=\dfrac{27}{64}$). La bonne réponse est la deuxième proposition.`,
          skills: ["Loi binomiale", "Mode", "Comparaison de probabilités"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Série de tirs et expression littérale",
      statement: r`Un tireur atteint une cible avec la probabilité $\dfrac{3}{4}$ à chaque tir, indépendamment des autres tirs. Il effectue $4$ tirs et on note $X$ le nombre de tirs réussis.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Parmi les propositions suivantes concernant la variable $X$, lesquelles sont vraies ?`,
          options: [
            r`$X$ suit la loi binomiale $\mathcal{B}\left(4\,;\,\dfrac{3}{4}\right)$.`,
            r`$E(X)=3$.`,
            r`$V(X)=\dfrac{3}{4}$.`,
            r`$\sigma(X)=\dfrac{3}{2}$.`,
            r`$P(X=0)=\dfrac{1}{256}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.5,
          solution: r`Chaque tir est une épreuve de Bernoulli de paramètre $p=\dfrac{3}{4}$ (succès : « atteindre la cible »). Les $4$ tirs sont identiques et indépendants, et $X$ compte le nombre de succès : $X\sim\mathcal{B}\left(4\,;\,\dfrac{3}{4}\right)$. La proposition 1 est vraie.

On en déduit
$$E(X)=np=4\times\dfrac{3}{4}=3, \qquad V(X)=np(1-p)=4\times\dfrac{3}{4}\times\dfrac{1}{4}=\dfrac{3}{4}.$$
Les propositions 2 et 3 sont vraies. L'écart type vaut
$$\sigma(X)=\sqrt{V(X)}=\sqrt{\dfrac{3}{4}}=\dfrac{\sqrt{3}}{2}\approx 0{,}866,$$
et non $\dfrac{3}{2}$ : la proposition 4 est fausse (elle confond écart type et variance, ou oublie la racine carrée).

Enfin, rater les $4$ tirs a pour probabilité
$$P(X=0)=\left(1-\dfrac{3}{4}\right)^4=\left(\dfrac{1}{4}\right)^4=\dfrac{1}{256},$$
donc la proposition 5 est vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Loi binomiale", "Espérance", "Variance", "Écart type"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Calculer $P(X=2)$.`,
          answer: { type: "numeric", value: 27 / 128 },
          points: 1,
          solution: r`Pour $X\sim\mathcal{B}\left(4\,;\,\dfrac{3}{4}\right)$,
$$P(X=2)=\binom{4}{2}\left(\dfrac{3}{4}\right)^2\left(\dfrac{1}{4}\right)^2=6\times\dfrac{9}{16}\times\dfrac{1}{16}=\dfrac{54}{256}=\dfrac{27}{128}.$$
**Réponse :** $P(X=2)=\dfrac{27}{128}$ (environ $0{,}2109$).`,
          skills: ["Loi binomiale", "Probabilité", "Coefficient binomial"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Calculer $P(X\geqslant 3)$.`,
          answer: { type: "numeric", value: 189 / 256 },
          points: 1.25,
          solution: r`Les événements $(X=3)$ et $(X=4)$ sont incompatibles, donc
$$P(X\geqslant 3)=P(X=3)+P(X=4).$$
Calculons chaque terme :
$$P(X=3)=\binom{4}{3}\left(\dfrac{3}{4}\right)^3\left(\dfrac{1}{4}\right)=4\times\dfrac{27}{64}\times\dfrac{1}{4}=\dfrac{108}{256}=\dfrac{27}{64},$$
$$P(X=4)=\left(\dfrac{3}{4}\right)^4=\dfrac{81}{256}.$$
Ainsi,
$$P(X\geqslant 3)=\dfrac{108}{256}+\dfrac{81}{256}=\dfrac{189}{256}.$$
**Réponse :** $P(X\geqslant 3)=\dfrac{189}{256}$ (environ $0{,}7383$).`,
          skills: ["Loi binomiale", "Événements incompatibles", "Probabilité"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`On ne suppose plus que la probabilité de succès vaut $\dfrac{3}{4}$ : on note $p\in\,]0\,;\,1[$ cette probabilité, et $X$ le nombre de tirs réussis en $4$ tirs. Exprimer $P(X=0)$ en fonction de $p$.`,
          answer: { type: "expression", expected: "(1-p)^4", variable: "p" },
          points: 1.25,
          solution: r`Avec une probabilité de succès $p$, la probabilité d'échouer à un tir vaut $1-p$. Réussir $0$ tir en $4$ tirs signifie échouer aux $4$ tirs. Par indépendance des tirs, on multiplie les probabilités d'échec :
$$P(X=0)=(1-p)\times(1-p)\times(1-p)\times(1-p)=(1-p)^4.$$
On retrouve aussi ce résultat par la formule de la loi binomiale :
$$P(X=0)=\binom{4}{0}p^0(1-p)^4=(1-p)^4.$$
En notant $p$ la variable, l'expression demandée est donc
$$(1-p)^4.$$
Contrôle : pour $p=\dfrac{3}{4}$, on obtient $\left(\dfrac{1}{4}\right)^4=\dfrac{1}{256}$, ce qui correspond à la question 10.`,
          skills: ["Loi binomiale", "Expression littérale", "Indépendance"],
        },
      ],
    },
  ],
};

export default exam;
