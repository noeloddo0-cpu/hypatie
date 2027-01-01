import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Schéma de Bernoulli et loi binomiale n°2.
 * Probabilités cumulées et recherche du mode, enquête et indicateurs,
 * jeu truqué et gain algébrique.
 */
const exam: Exam = {
  id: "llg-tle-binomiale-2",
  levelId: "terminale",
  chapterId: "tle-binomiale",
  title: "Devoir type LLG / Henry-IV — Schéma de Bernoulli et loi binomiale (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : probabilités cumulées et mode d'une loi binomiale, enquête et indicateurs de dispersion, jeu truqué et gain algébrique. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Loi binomiale",
    "Probabilités cumulées",
    "Mode",
    "Variance",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Probabilités cumulées et mode",
      statement: r`Une urne contient $2$ boules rouges et $3$ boules blanches, indiscernables au toucher. On effectue $5$ tirages successifs en remettant chaque fois la boule tirée dans l'urne, et on note $X$ le nombre de boules rouges obtenues. Les tirages sont supposés indépendants.
On rappelle que $\binom{5}{1}=5$, $\binom{5}{2}=10$ et $\binom{5}{3}=10$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $P(X=3)$.`,
          answer: { type: "numeric", value: 144 / 625 },
          points: 1.75,
          solution: r`Chaque tirage est une épreuve de Bernoulli de paramètre $p=\dfrac{2}{5}$ (succès : « boule rouge »), répétée $5$ fois de manière indépendante. Ainsi $X$ suit la loi binomiale $\mathcal{B}\left(5\,;\,\dfrac{2}{5}\right)$ et, pour $0\leqslant k\leqslant 5$,
$$P(X=k)=\binom{5}{k}\left(\dfrac{2}{5}\right)^k\left(\dfrac{3}{5}\right)^{5-k}.$$
Pour $k=3$ :
$$P(X=3)=\binom{5}{3}\left(\dfrac{2}{5}\right)^3\left(\dfrac{3}{5}\right)^2=10\times\dfrac{8}{125}\times\dfrac{9}{25}=\dfrac{720}{3125}=\dfrac{144}{625}.$$
**Réponse :** $P(X=3)=\dfrac{144}{625}$ (soit $0{,}2304$).`,
          skills: ["Loi binomiale", "Coefficient binomial", "Probabilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $P(X\leqslant 1)$, probabilité d'obtenir au plus une boule rouge.`,
          answer: { type: "numeric", value: 1053 / 3125 },
          points: 2,
          solution: r`Les événements $(X=0)$ et $(X=1)$ sont incompatibles, donc
$$P(X\leqslant 1)=P(X=0)+P(X=1).$$
Calculons chaque terme :
$$P(X=0)=\left(\dfrac{3}{5}\right)^5=\dfrac{243}{3125},$$
$$P(X=1)=\binom{5}{1}\left(\dfrac{2}{5}\right)\left(\dfrac{3}{5}\right)^4=5\times\dfrac{2}{5}\times\dfrac{81}{625}=2\times\dfrac{81}{625}=\dfrac{162}{625}=\dfrac{810}{3125}.$$
En additionnant :
$$P(X\leqslant 1)=\dfrac{243}{3125}+\dfrac{810}{3125}=\dfrac{1053}{3125}.$$
**Réponse :** $P(X\leqslant 1)=\dfrac{1053}{3125}$ (soit $0{,}33696$).`,
          skills: ["Loi binomiale", "Événements incompatibles", "Probabilités cumulées"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $P(2\leqslant X\leqslant 3)$.`,
          answer: { type: "numeric", value: 72 / 125 },
          points: 2,
          solution: r`Les événements $(X=2)$ et $(X=3)$ sont incompatibles, donc $P(2\leqslant X\leqslant 3)=P(X=2)+P(X=3)$. On connaît déjà $P(X=3)=\dfrac{144}{625}=\dfrac{720}{3125}$. Par ailleurs,
$$P(X=2)=\binom{5}{2}\left(\dfrac{2}{5}\right)^2\left(\dfrac{3}{5}\right)^3=10\times\dfrac{4}{25}\times\dfrac{27}{125}=\dfrac{1080}{3125}.$$
Ainsi,
$$P(2\leqslant X\leqslant 3)=\dfrac{1080}{3125}+\dfrac{720}{3125}=\dfrac{1800}{3125}=\dfrac{72}{125}.$$
En effet, en divisant numérateur et dénominateur par $25$, on obtient $\dfrac{1800}{3125}=\dfrac{72}{125}$.
**Réponse :** $P(2\leqslant X\leqslant 3)=\dfrac{72}{125}$ (soit $0{,}576$).`,
          skills: ["Loi binomiale", "Intervalle", "Probabilités"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Quelle valeur de $k$ rend la probabilité $P(X=k)$ maximale ?`,
          options: [
            r`$k=0$`,
            r`$k=1$`,
            r`$k=2$`,
            r`$k=3$`,
            r`$k=4$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.25,
          solution: r`Étudions le rapport de deux probabilités consécutives. Pour $0\leqslant k\leqslant 4$,
$$\dfrac{P(X=k+1)}{P(X=k)}=\dfrac{\binom{5}{k+1}}{\binom{5}{k}}\times\dfrac{p}{1-p}=\dfrac{5-k}{k+1}\times\dfrac{2}{3}.$$
Ce rapport est supérieur à $1$ si et seulement si $2(5-k)>3(k+1)$, c'est-à-dire $10-2k>3k+3$, soit $5k<7$, donc $k\leqslant 1$ (pour $k$ entier). Il est inférieur à $1$ pour $k\geqslant 2$. Explicitement :
- $P(X=1)/P(X=0)=\dfrac{5}{1}\times\dfrac{2}{3}=\dfrac{10}{3}>1$ ;
- $P(X=2)/P(X=1)=\dfrac{4}{2}\times\dfrac{2}{3}=\dfrac{4}{3}>1$ ;
- $P(X=3)/P(X=2)=\dfrac{3}{3}\times\dfrac{2}{3}=\dfrac{2}{3}<1$.

La suite des probabilités croît jusqu'à $k=2$ puis décroît : le maximum est atteint pour $k=2$. On peut le vérifier par le calcul : $P(X=2)=\dfrac{1080}{3125}=0{,}3456$, tandis que $P(X=1)=\dfrac{810}{3125}=0{,}2592$ et $P(X=3)=\dfrac{720}{3125}=0{,}2304$.

La bonne réponse est $k=2$ (troisième proposition).`,
          skills: ["Loi binomiale", "Mode", "Comparaison de probabilités"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Enquête et indicateurs de dispersion",
      statement: r`Dans une grande population, un caractère est présent chez $25\,\%$ des individus. On interroge $6$ personnes choisies indépendamment les unes des autres, et on note $X$ le nombre de personnes présentant ce caractère. On admet que $X$ suit la loi binomiale $\mathcal{B}\left(6\,;\,\dfrac{1}{4}\right)$.
On donne $\binom{6}{2}=15$ et $\binom{6}{3}=20$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer $P(X=0)$.`,
          answer: { type: "numeric", value: 729 / 4096 },
          points: 1.5,
          solution: r`Pour tout entier $k$ tel que $0\leqslant k\leqslant 6$,
$$P(X=k)=\binom{6}{k}\left(\dfrac{1}{4}\right)^k\left(\dfrac{3}{4}\right)^{6-k}.$$
Pour $k=0$, le coefficient binomial vaut $\binom{6}{0}=1$ et
$$P(X=0)=\left(\dfrac{3}{4}\right)^6=\dfrac{3^6}{4^6}=\dfrac{729}{4096}.$$
Interprétation : la probabilité qu'aucune des $6$ personnes interrogées ne présente le caractère vaut environ $0{,}1780$.
**Réponse :** $P(X=0)=\dfrac{729}{4096}$.`,
          skills: ["Loi binomiale", "Probabilité", "Puissances"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer la probabilité qu'au plus une personne interrogée présente le caractère, c'est-à-dire $P(X\leqslant 1)$.`,
          answer: { type: "numeric", value: 2187 / 4096 },
          points: 1.75,
          solution: r`Les événements $(X=0)$ et $(X=1)$ sont incompatibles, donc $P(X\leqslant 1)=P(X=0)+P(X=1)$. On a déjà $P(X=0)=\dfrac{729}{4096}$. D'autre part,
$$P(X=1)=\binom{6}{1}\left(\dfrac{1}{4}\right)\left(\dfrac{3}{4}\right)^5=6\times\dfrac{1}{4}\times\dfrac{243}{1024}=\dfrac{6\times 243}{4096}=\dfrac{1458}{4096}.$$
Ainsi,
$$P(X\leqslant 1)=\dfrac{729}{4096}+\dfrac{1458}{4096}=\dfrac{2187}{4096}.$$
On remarque que $2187=3^7$, ce qui est cohérent avec les puissances de $3$ apparues dans le calcul.
**Réponse :** $P(X\leqslant 1)=\dfrac{2187}{4096}$ (environ $0{,}5339$).`,
          skills: ["Loi binomiale", "Probabilités cumulées", "Événements incompatibles"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`En déduire $P(X\geqslant 2)$.`,
          answer: { type: "numeric", value: 1909 / 4096 },
          points: 1.5,
          solution: r`L'événement $(X\geqslant 2)$ est le complémentaire de l'événement $(X\leqslant 1)$ : en effet, $X$ prend ses valeurs dans $\{0\,;\,1\,;\,\dots\,;\,6\}$, et ne pas avoir $X\geqslant 2$ signifie avoir $X\leqslant 1$. Donc
$$P(X\geqslant 2)=1-P(X\leqslant 1)=1-\dfrac{2187}{4096}=\dfrac{4096-2187}{4096}=\dfrac{1909}{4096}.$$
**Réponse :** $P(X\geqslant 2)=\dfrac{1909}{4096}$ (environ $0{,}4661$).`,
          skills: ["Événement contraire", "Loi binomiale", "Probabilités cumulées"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes concernant la variable $X$, lesquelles sont vraies ?`,
          options: [
            r`$E(X)=\dfrac{3}{2}$`,
            r`$V(X)=\dfrac{9}{8}$`,
            r`$\sigma(X)=\dfrac{3\sqrt{2}}{4}$`,
            r`$P(X=3)=\dfrac{135}{1024}$`,
            r`$\sigma(X)=\dfrac{9}{8}$`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.75,
          solution: r`Pour $X\sim\mathcal{B}\left(6\,;\,\dfrac{1}{4}\right)$,
$$E(X)=np=6\times\dfrac{1}{4}=\dfrac{3}{2}, \qquad V(X)=np(1-p)=6\times\dfrac{1}{4}\times\dfrac{3}{4}=\dfrac{18}{16}=\dfrac{9}{8}.$$
Les propositions 1 et 2 sont vraies. L'écart type est la racine carrée de la variance :
$$\sigma(X)=\sqrt{\dfrac{9}{8}}=\dfrac{3}{2\sqrt{2}}=\dfrac{3\sqrt{2}}{4}.$$
La proposition 3 est vraie, et la proposition 5 est fausse : $\dfrac{9}{8}$ est la variance, pas l'écart type (on a $\sigma(X)\approx 1{,}06$ alors que $\dfrac{9}{8}=1{,}125$).

Calculons enfin $P(X=3)$ :
$$P(X=3)=\binom{6}{3}\left(\dfrac{1}{4}\right)^3\left(\dfrac{3}{4}\right)^3=20\times\dfrac{1}{64}\times\dfrac{27}{64}=\dfrac{540}{4096}=\dfrac{135}{1024}.$$
La proposition 4 est vraie.

Les propositions vraies sont donc les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Loi binomiale", "Espérance", "Variance", "Écart type", "Probabilité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Jeu truqué et gain algébrique",
      statement: r`On lance $4$ fois une pièce truquée donnant Pile avec la probabilité $\dfrac{1}{3}$ ; les lancers sont indépendants. Soit $X$ le nombre de Pile obtenus.
Un joueur mise $2$ € par lancer : pour chaque Pile obtenu il reçoit $5$ €, et pour chaque Face il ne reçoit rien. Son gain algébrique total, en euros, est noté $G$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Exprimer $G$ en fonction de $X$.`,
          answer: { type: "expression", expected: "5*x-8", variable: "x" },
          points: 1.5,
          solution: r`Le joueur effectue $4$ lancers et mise $2$ € à chacun, soit une mise totale de $4\times 2=8$ €. Il reçoit $5$ € pour chacun des $X$ Pile obtenus, soit un gain brut de $5X$ €, et rien pour les Faces. Son gain algébrique est donc
$$G=5X-8.$$
On peut aussi raisonner lancer par lancer : pour un Pile, le gain algébrique est $5-2=3$ € ; pour une Face, il est $0-2=-2$ €. Comme il y a $X$ Pile et $4-X$ Faces,
$$G=3X-2(4-X)=3X-8+2X=5X-8.$$
Les deux expressions coïncident bien. En notant $x$ la valeur prise par $X$, l'expression demandée est
$$G=5x-8.$$`,
          skills: ["Variable aléatoire", "Modélisation", "Expression littérale"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer $E(G)$.`,
          answer: { type: "numeric", value: -4 / 3 },
          points: 1.5,
          solution: r`La variable $X$ compte le nombre de Pile dans $4$ lancers indépendants d'une pièce donnant Pile avec la probabilité $\dfrac{1}{3}$ : $X$ suit donc la loi binomiale $\mathcal{B}\left(4\,;\,\dfrac{1}{3}\right)$. Son espérance vaut
$$E(X)=4\times\dfrac{1}{3}=\dfrac{4}{3}.$$
Par linéarité de l'espérance, avec $G=5X-8$,
$$E(G)=E(5X-8)=5E(X)-8=5\times\dfrac{4}{3}-8=\dfrac{20}{3}-\dfrac{24}{3}=-\dfrac{4}{3}.$$
**Réponse :** $E(G)=-\dfrac{4}{3}$ (environ $-1{,}33$ €). Le jeu est défavorable au joueur : il perd en moyenne environ $1{,}33$ € par partie.`,
          skills: ["Linéarité de l'espérance", "Loi binomiale", "Gain algébrique"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Quelle est la probabilité que le joueur ne perde pas d'argent, c'est-à-dire $P(G\geqslant 0)$ ?`,
          answer: { type: "numeric", value: 11 / 27 },
          points: 2,
          solution: r`D'après la question 9, $G=5X-8$. Or $X$ est un entier compris entre $0$ et $4$. Étudions le signe de $G$ selon la valeur de $X$ :
- si $X=0$, $G=-8<0$ ;
- si $X=1$, $G=5-8=-3<0$ ;
- si $X=2$, $G=10-8=2>0$ ;
- si $X=3$, $G=15-8=7>0$ ;
- si $X=4$, $G=20-8=12>0$.

Ainsi, $G\geqslant 0$ équivaut à $X\geqslant 2$. Comme $X\sim\mathcal{B}\left(4\,;\,\dfrac{1}{3}\right)$, calculons les probabilités :
$$P(X=2)=\binom{4}{2}\left(\dfrac{1}{3}\right)^2\left(\dfrac{2}{3}\right)^2=6\times\dfrac{1}{9}\times\dfrac{4}{9}=\dfrac{24}{81}=\dfrac{8}{27},$$
$$P(X=3)=\binom{4}{3}\left(\dfrac{1}{3}\right)^3\left(\dfrac{2}{3}\right)=4\times\dfrac{1}{27}\times\dfrac{2}{3}=\dfrac{8}{81},$$
$$P(X=4)=\left(\dfrac{1}{3}\right)^4=\dfrac{1}{81}.$$
Les événements $(X=2)$, $(X=3)$ et $(X=4)$ sont incompatibles, donc
$$P(G\geqslant 0)=P(X=2)+P(X=3)+P(X=4)=\dfrac{24}{81}+\dfrac{8}{81}+\dfrac{1}{81}=\dfrac{33}{81}=\dfrac{11}{27}.$$
On peut aussi passer par le complémentaire : $P(X\leqslant 1)=\dfrac{16}{81}+\dfrac{32}{81}=\dfrac{48}{81}=\dfrac{16}{27}$, d'où $P(X\geqslant 2)=1-\dfrac{16}{27}=\dfrac{11}{27}$.
**Réponse :** $P(G\geqslant 0)=\dfrac{11}{27}$ (environ $0{,}407$).`,
          skills: ["Loi binomiale", "Variable aléatoire", "Événements incompatibles", "Probabilité"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les propositions suivantes concernant le gain $G$, lesquelles sont vraies ?`,
          options: [
            r`$E(G)=-\dfrac{4}{3}$`,
            r`$V(G)=\dfrac{56}{9}$`,
            r`$\sigma(G)=\dfrac{10\sqrt{2}}{3}$`,
            r`Le jeu est favorable au joueur.`,
            r`$P(G\geqslant 0)=\dfrac{11}{27}$`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`Reprenons $G=5X-8$ avec $X\sim\mathcal{B}\left(4\,;\,\dfrac{1}{3}\right)$.

**Espérance.** On a $E(X)=\dfrac{4}{3}$, donc $E(G)=5\times\dfrac{4}{3}-8=\dfrac{20}{3}-\dfrac{24}{3}=-\dfrac{4}{3}$. La proposition 1 est vraie. Comme $E(G)<0$, le jeu est défavorable au joueur : la proposition 4 est fausse.

**Variance.** Pour $X\sim\mathcal{B}\left(4\,;\,\dfrac{1}{3}\right)$,
$$V(X)=np(1-p)=4\times\dfrac{1}{3}\times\dfrac{2}{3}=\dfrac{8}{9}.$$
Pour une transformation affine $G=5X-8$, la variance est multipliée par $5^2=25$ (la constante $-8$ ne change pas la dispersion) :
$$V(G)=25\,V(X)=25\times\dfrac{8}{9}=\dfrac{200}{9}.$$
La proposition 2 est donc fausse : $\dfrac{56}{9}$ s'obtiendrait en multipliant $V(X)$ par $7$ au lieu de $25$.

**Écart type.** $\sigma(G)=\sqrt{V(G)}=\sqrt{\dfrac{200}{9}}=\dfrac{10\sqrt{2}}{3}$. On retrouve ce résultat avec $\sigma(X)=\dfrac{2\sqrt{2}}{3}$ et $\sigma(G)=5\sigma(X)$. La proposition 3 est vraie.

**Probabilité.** À la question 11, on a établi $P(G\geqslant 0)=\dfrac{11}{27}$ : la proposition 5 est vraie.

Les propositions vraies sont les propositions 1, 3 et 5 (indices 0, 2 et 4).`,
          skills: ["Variance", "Écart type", "Transformation affine", "Loi binomiale"],
        },
      ],
    },
  ],
};

export default exam;
