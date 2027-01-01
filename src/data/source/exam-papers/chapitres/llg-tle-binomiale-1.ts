import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Schéma de Bernoulli et loi binomiale n°1.
 * Tirage avec remise et premiers calculs, reconnaissance d'un schéma de
 * Bernoulli, dé à quatre lancers et gain algébrique.
 */
const exam: Exam = {
  id: "llg-tle-binomiale-1",
  levelId: "terminale",
  chapterId: "tle-binomiale",
  title: "Devoir type LLG / Henry-IV — Schéma de Bernoulli et loi binomiale (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : tirage avec remise et coefficients binomiaux, reconnaissance d'un schéma de Bernoulli, dé à quatre lancers et gain algébrique. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Loi binomiale",
    "Schéma de Bernoulli",
    "Espérance",
    "Variance",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Tirage avec remise et loi binomiale",
      statement: r`Une urne contient $4$ boules rouges et $6$ boules blanches, indiscernables au toucher. On tire successivement $4$ boules en remettant chaque fois la boule tirée dans l'urne, et on note $X$ le nombre de boules rouges obtenues.
Dans tout l'exercice, on admet que les tirages sont indépendants et on donne $\binom{4}{2}=6$ et $\binom{4}{3}=4$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$X$ suit la loi binomiale $\mathcal{B}\left(4\,;\,\dfrac{2}{5}\right)$.`,
            r`$E(X)=\dfrac{8}{5}$.`,
            r`$P(X=0)=\dfrac{81}{625}$.`,
            r`$V(X)=\dfrac{24}{25}$.`,
            r`$P(X\geqslant 1)=\dfrac{81}{625}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`À chaque tirage, l'urne est reconstituée à l'identique : les $4$ tirages sont donc des épreuves de Bernoulli identiques et indépendantes. Le succès est « obtenir une boule rouge », de probabilité $p=\dfrac{4}{10}=\dfrac{2}{5}$, et l'échec a pour probabilité $1-p=\dfrac{3}{5}$. La variable $X$ compte le nombre de succès en $4$ épreuves : $X$ suit donc la loi binomiale $\mathcal{B}\left(4\,;\,\dfrac{2}{5}\right)$. La proposition 1 est vraie.

Pour cette loi, $E(X)=np=4\times\dfrac{2}{5}=\dfrac{8}{5}$ : la proposition 2 est vraie. De plus,
$$V(X)=np(1-p)=4\times\dfrac{2}{5}\times\dfrac{3}{5}=\dfrac{24}{25},$$
donc la proposition 4 est vraie.

Calculons $P(X=0)$ : obtenir $0$ boule rouge signifie tirer $4$ boules blanches, de probabilité
$$P(X=0)=\binom{4}{0}\left(\dfrac{2}{5}\right)^0\left(\dfrac{3}{5}\right)^4=\dfrac{81}{625}.$$
La proposition 3 est vraie. Enfin, par événement contraire,
$$P(X\geqslant 1)=1-P(X=0)=1-\dfrac{81}{625}=\dfrac{544}{625}\neq\dfrac{81}{625},$$
donc la proposition 5 est fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Loi binomiale", "Schéma de Bernoulli", "Espérance", "Variance"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $P(X=2)$.`,
          answer: { type: "numeric", value: 216 / 625 },

          points: 1.75,
          solution: r`Comme $X$ suit $\mathcal{B}\left(4\,;\,\dfrac{2}{5}\right)$, pour tout entier $k$ tel que $0\leqslant k\leqslant 4$,
$$P(X=k)=\binom{4}{k}\left(\dfrac{2}{5}\right)^k\left(\dfrac{3}{5}\right)^{4-k}.$$
Pour $k=2$, on obtient
$$P(X=2)=\binom{4}{2}\left(\dfrac{2}{5}\right)^2\left(\dfrac{3}{5}\right)^2=6\times\dfrac{4}{25}\times\dfrac{9}{25}=\dfrac{6\times 36}{625}=\dfrac{216}{625}.$$
**Réponse :** $P(X=2)=\dfrac{216}{625}$ (soit $0{,}3456$).`,
          skills: ["Loi binomiale", "Coefficient binomial", "Probabilité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $P(X\geqslant 2)$.`,
          answer: { type: "numeric", value: 328 / 625 },
          points: 2,
          solution: r`L'événement $(X\geqslant 2)$ est le complémentaire de l'événement $(X\leqslant 1)=(X=0)\cup(X=1)$. Les événements $(X=0)$ et $(X=1)$ sont incompatibles, donc
$$P(X\geqslant 2)=1-P(X=0)-P(X=1).$$
On sait déjà que $P(X=0)=\dfrac{81}{625}$. D'autre part,
$$P(X=1)=\binom{4}{1}\left(\dfrac{2}{5}\right)^1\left(\dfrac{3}{5}\right)^3=4\times\dfrac{2}{5}\times\dfrac{27}{125}=\dfrac{216}{625}.$$
Ainsi,
$$P(X\geqslant 2)=1-\dfrac{81}{625}-\dfrac{216}{625}=\dfrac{625-297}{625}=\dfrac{328}{625}.$$
On peut vérifier que $P(X=2)=\dfrac{216}{625}$, $P(X=3)=\dfrac{4\times 8\times 3}{5^4}=\dfrac{96}{625}$ et $P(X=4)=\dfrac{16}{625}$, et que la somme $\dfrac{216+96+16}{625}=\dfrac{328}{625}$ redonne bien le même résultat.
**Réponse :** $P(X\geqslant 2)=\dfrac{328}{625}$ (soit $0{,}5248$).`,
          skills: ["Loi binomiale", "Événement contraire", "Probabilités"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Quelle est la valeur exacte de $V(X)$ ?`,
          options: [
            r`$\dfrac{24}{25}$`,
            r`$\dfrac{12}{25}$`,
            r`$\dfrac{36}{25}$`,
            r`$\dfrac{8}{5}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Pour une variable aléatoire $X$ suivant la loi binomiale $\mathcal{B}(n\,;\,p)$, la variance vaut $V(X)=np(1-p)$. Ici $n=4$ et $p=\dfrac{2}{5}$, donc $1-p=\dfrac{3}{5}$ et
$$V(X)=4\times\dfrac{2}{5}\times\dfrac{3}{5}=\dfrac{24}{25}=0{,}96.$$
La bonne réponse est donc la première proposition, $\dfrac{24}{25}$.

Les autres propositions sont fausses : $\dfrac{12}{25}$ est la moitié de la variance (erreur consistant à oublier un facteur $2$ dans $np$), $\dfrac{36}{25}$ correspondrait à $n(1-p)^2$ et non à $np(1-p)$, et $\dfrac{8}{5}$ est l'espérance $E(X)$ et non la variance. On vérifie d'ailleurs que $V(X)=E(X^2)-E(X)^2$ : $E(X^2)=np(1-p)+(np)^2=\dfrac{24}{25}+\dfrac{64}{25}=\dfrac{88}{25}$, d'où $V(X)=\dfrac{88}{25}-\dfrac{64}{25}=\dfrac{24}{25}$.`,
          skills: ["Loi binomiale", "Variance", "Formule de König"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Reconnaître un schéma de Bernoulli",
      statement: r`On rappelle qu'une variable aléatoire suit une loi binomiale lorsque l'on répète un nombre fixé de fois, de manière indépendante et dans des conditions identiques, une épreuve de Bernoulli, et que cette variable compte le nombre de succès obtenus.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Pour chacune des cinq situations suivantes, on introduit une variable aléatoire $X$. Parmi les propositions suivantes, lesquelles décrivent une situation où $X$ suit une loi binomiale ?`,
          options: [
            r`On tire simultanément $3$ boules d'une urne contenant $3$ boules rouges et $7$ boules blanches ; $X$ est le nombre de boules rouges tirées.`,
            r`On lance $5$ fois une pièce truquée donnant Pile avec la probabilité $\dfrac{1}{3}$ ; $X$ est le nombre de Pile obtenus.`,
            r`On lance un dé équilibré jusqu'à obtenir pour la première fois le résultat $6$ ; $X$ est le nombre de lancers effectués.`,
            r`Un standard reçoit $8$ appels ; chaque appel est un appel commercial avec la probabilité $0{,}2$, indépendamment des autres ; $X$ est le nombre d'appels commerciaux.`,
            r`Une urne contient $3$ boules rouges et $7$ boules blanches ; on y effectue $4$ tirages successifs en remettant chaque fois la boule tirée ; $X$ est le nombre de boules rouges obtenues.`,
          ],
          answer: { type: "multi", correct: [1, 3, 4] },
          points: 2,
          solution: r`Reprenons les quatre conditions d'un schéma de Bernoulli : un nombre $n$ d'épreuves fixé à l'avance, deux issues à chaque épreuve, des épreuves indépendantes et une même probabilité de succès $p$.

- **Situation 1 (fausse).** Les $3$ boules sont tirées simultanément (donc sans remise) : la composition de l'urne change à chaque tirage et les tirages ne sont pas indépendants. Si la première boule est rouge, il ne reste que $2$ rouges sur $9$ boules. $X$ ne suit pas une loi binomiale.
- **Situation 2 (vraie).** On répète $n=5$ fois la même épreuve de Bernoulli (succès : « Pile », de probabilité $p=\dfrac{1}{3}$). Les lancers sont indépendants et $X$ compte les succès : $X\sim\mathcal{B}\left(5\,;\,\dfrac{1}{3}\right)$.
- **Situation 3 (fausse).** Le nombre de lancers n'est pas fixé à l'avance : il dépend des résultats. Il s'agit d'une loi géométrique (hors programme), et non d'une loi binomiale.
- **Situation 4 (vraie).** Les $8$ appels donnent $8$ épreuves de Bernoulli identiques (succès : « appel commercial », de probabilité $p=0{,}2$), indépendantes, et $X$ compte le nombre de succès : $X\sim\mathcal{B}(8\,;\,0{,}2)$.
- **Situation 5 (vraie).** L'urne est remise dans son état initial après chaque tirage : les $4$ tirages sont identiques et indépendants, et $X$ compte les succès « boule rouge » de probabilité $\dfrac{3}{10}$. Ainsi $X\sim\mathcal{B}\left(4\,;\,\dfrac{3}{10}\right)$.

Les situations binomiales sont donc les situations 2, 4 et 5 (indices 1, 3 et 4).`,
          skills: ["Schéma de Bernoulli", "Loi binomiale", "Modélisation", "Indépendance"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`On reprend la situation 2 : on lance $5$ fois une pièce truquée donnant Pile avec la probabilité $\dfrac{1}{3}$, et $X$ désigne le nombre de Pile obtenus. Calculer $P(X=2)$.`,
          answer: { type: "numeric", value: 40 / 243 },
          points: 2,
          solution: r`On a $n=5$ et $p=\dfrac{1}{3}$, avec $1-p=\dfrac{2}{3}$. Pour $0\leqslant k\leqslant 5$,
$$P(X=k)=\binom{5}{k}\left(\dfrac{1}{3}\right)^k\left(\dfrac{2}{3}\right)^{5-k}.$$
Pour $k=2$, comme $\binom{5}{2}=\dfrac{5\times 4}{2}=10$,
$$P(X=2)=10\times\left(\dfrac{1}{3}\right)^2\times\left(\dfrac{2}{3}\right)^3=10\times\dfrac{1}{9}\times\dfrac{8}{27}=\dfrac{80}{243}.$$
Le résultat est bien compris entre $0$ et $1$ (environ $0{,}329$).
**Réponse :** $P(X=2)=\dfrac{80}{243}$.`,
          skills: ["Loi binomiale", "Coefficient binomial", "Probabilité"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Dans la même situation, calculer $P(X\geqslant 1)$.`,
          answer: { type: "numeric", value: 211 / 243 },
          points: 2,
          solution: r`L'événement $(X\geqslant 1)$ est le complémentaire de l'événement $(X=0)$ : « obtenir au moins un Pile » revient à exclure « n'obtenir aucun Pile ». Donc
$$P(X\geqslant 1)=1-P(X=0).$$
Or
$$P(X=0)=\binom{5}{0}\left(\dfrac{1}{3}\right)^0\left(\dfrac{2}{3}\right)^5=\left(\dfrac{2}{3}\right)^5=\dfrac{32}{243}.$$
Ainsi,
$$P(X\geqslant 1)=1-\dfrac{32}{243}=\dfrac{243-32}{243}=\dfrac{211}{243}.$$
Vérifions par un autre calcul : la somme des probabilités vaut $1$, et l'on peut aussi écrire directement $P(X\geqslant 1)$ comme la somme des termes pour $k=1,\ldots,5$. On obtient bien
$$P(X\geqslant 1)=\dfrac{211}{243}\approx 0{,}868.$$
**Réponse :** $P(X\geqslant 1)=\dfrac{211}{243}$.`,
          skills: ["Événement contraire", "Loi binomiale", "Calcul de probabilité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Quatre lancers de dé et gain algébrique",
      statement: r`On lance $4$ fois un dé équilibré ; les lancers sont supposés indépendants. Soit $X$ le nombre de fois où le dé donne le résultat $6$.
Un joueur propose le jeu suivant : il mise $2$ €, puis reçoit $3$ € pour chaque $6$ obtenu. Son gain algébrique, en euros, est donc
$$G=3X-2.$$
On rappelle que $\binom{4}{2}=6$ et $\binom{4}{1}=4$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes, laquelle est vraie ?`,
          options: [
            r`$X$ suit la loi binomiale $\mathcal{B}\left(4\,;\,\dfrac{1}{3}\right)$.`,
            r`$X$ suit la loi binomiale $\mathcal{B}\left(4\,;\,\dfrac{1}{6}\right)$.`,
            r`$X$ suit la loi binomiale $\mathcal{B}\left(6\,;\,\dfrac{1}{4}\right)$.`,
            r`$X$ suit une loi de Bernoulli de paramètre $\dfrac{1}{6}$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Chaque lancer est une épreuve de Bernoulli : le succès est « obtenir un $6$ », de probabilité $p=\dfrac{1}{6}$, l'échec est « ne pas obtenir $6$ », de probabilité $1-p=\dfrac{5}{6}$. Les $4$ lancers sont identiques et indépendants, et $X$ compte le nombre de succès. Ainsi
$$X\sim\mathcal{B}\left(4\,;\,\dfrac{1}{6}\right).$$
La proposition 2 est donc vraie.

Les autres sont fausses : le paramètre $p$ vaut $\dfrac{1}{6}$ et non $\dfrac{1}{3}$ (proposition 1), le nombre d'épreuves est $n=4$ et non $6$ (proposition 3), et une loi de Bernoulli $\mathcal{B}(p)$ correspond à une seule épreuve, alors qu'ici $X$ prend les valeurs $0,1,2,3,4$ (proposition 4).

La bonne réponse est la deuxième proposition.`,
          skills: ["Loi binomiale", "Schéma de Bernoulli", "Modélisation"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Dans ce même jeu, calculer $P(X=2)$.`,
          answer: { type: "numeric", value: 25 / 216 },
          points: 1.75,
          solution: r`Pour tout entier $k$ tel que $0\leqslant k\leqslant 4$,
$$P(X=k)=\binom{4}{k}\left(\dfrac{1}{6}\right)^k\left(\dfrac{5}{6}\right)^{4-k}.$$
En particulier, pour $k=2$,
$$P(X=2)=\binom{4}{2}\left(\dfrac{1}{6}\right)^2\left(\dfrac{5}{6}\right)^2=6\times\dfrac{1}{36}\times\dfrac{25}{36}=\dfrac{6\times 25}{1296}=\dfrac{150}{1296}=\dfrac{25}{216}.$$
**Réponse :** $P(X=2)=\dfrac{25}{216}$ (environ $0{,}1157$).`,
          skills: ["Loi binomiale", "Probabilité", "Simplification de fraction"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Montrer que $P(X\geqslant 1)=1-P(X=0)$, puis calculer $P(X\geqslant 1)$.`,
          answer: { type: "numeric", value: 671 / 1296 },
          points: 1.75,
          solution: r`L'événement $(X\geqslant 1)$ est le complémentaire de l'événement $(X=0)$ : « obtenir au moins un $6$ » est le contraire de « n'obtenir aucun $6$ ». Donc
$$P(X\geqslant 1)=1-P(X=0).$$
Or
$$P(X=0)=\left(\dfrac{5}{6}\right)^4=\dfrac{5^4}{6^4}=\dfrac{625}{1296}.$$
Par conséquent,
$$P(X\geqslant 1)=1-\dfrac{625}{1296}=\dfrac{1296-625}{1296}=\dfrac{671}{1296}.$$
**Réponse :** $P(X\geqslant 1)=\dfrac{671}{1296}$ (environ $0{,}5177$).`,
          skills: ["Événement contraire", "Loi binomiale", "Puissances"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Calculer l'espérance $E(G)$ du gain algébrique. Que peut-on en déduire pour l'organisation du jeu ?`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par l'espérance de $X$ : comme $X\sim\mathcal{B}\left(4\,;\,\dfrac{1}{6}\right)$,
$$E(X)=np=4\times\dfrac{1}{6}=\dfrac{2}{3}.$$
Par linéarité de l'espérance, $E(G)=E(3X-2)=3E(X)-2$, soit
$$E(G)=3\times\dfrac{2}{3}-2=2-2=0.$$
Le gain moyen est nul : le jeu est équitable, ni favorable ni défavorable au joueur en moyenne. Attention, cela ne signifie pas que le joueur ne gagne jamais : il gagne $1$ € s'il obtient un $6$, $4$ € s'il en obtient deux, etc., mais il perd $2$ € dans les autres cas, et ces gains et pertes se compensent en moyenne.
**Réponse :** $E(G)=0$.`,
          skills: ["Linéarité de l'espérance", "Loi binomiale", "Interprétation"],
        },
      ],
    },
  ],
};

export default exam;
