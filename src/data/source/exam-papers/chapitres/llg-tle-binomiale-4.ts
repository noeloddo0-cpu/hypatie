import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Schéma de Bernoulli et loi binomiale n°4.
 * Démonstration par récurrence de la formule binomiale et combinatoire,
 * tirage simultané (loi hypergéométrique) et espérance par indicatrices,
 * contrôle qualité et seuil.
 */
const exam: Exam = {
  id: "llg-tle-binomiale-4",
  levelId: "terminale",
  chapterId: "tle-binomiale",
  title: "Devoir type LLG / Henry-IV — Schéma de Bernoulli et loi binomiale (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : récurrence et relation de Pascal, combinatoire et tirage simultané, contrôle qualité et recherche d'un seuil. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Loi binomiale",
    "Récurrence",
    "Combinatoire",
    "Seuil",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Récurrence et formule de la loi binomiale",
      statement: r`Pour tout entier $n\geqslant 1$, on considère $n$ épreuves de Bernoulli identiques et indépendantes de paramètre $p\in\,]0\,;\,1[$, et on note $X_n$ le nombre total de succès. On admet que $X_n$ prend ses valeurs dans $\{0\,;\,1\,;\,\dots\,;\,n\}$.
L'objectif de cet exercice est de démontrer, par récurrence sur $n$, la formule
$$P(X_n=k)=\binom{n}{k}p^k(1-p)^{n-k}\qquad\text{pour tout }k\in\{0\,;\,\dots\,;\,n\}.$$
On rappelle la relation de Pascal : pour tous entiers $1\leqslant k\leqslant n$,
$$\binom{n}{k}+\binom{n}{k-1}=\binom{n+1}{k},$$
avec les conventions $\binom{n}{j}=0$ si $j<0$ ou $j>n$. On donne également $\binom{8}{5}=56$, $\binom{5}{3}=10$ et $\binom{5}{2}=10$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Dans la démonstration par récurrence, on sépare les cas selon l'issue de la $(n+1)$-ième épreuve :
$$P(X_{n+1}=k)=P(X_n=k)(1-p)+P(X_n=k-1)p.$$
Quelle relation permet alors de regrouper les deux termes en $\binom{n+1}{k}p^k(1-p)^{n+1-k}$ ?`,
          options: [
            r`La relation de Pascal : $\binom{n}{k}+\binom{n}{k-1}=\binom{n+1}{k}$.`,
            r`La symétrie des coefficients binomiaux : $\binom{n}{k}=\binom{n}{n-k}$.`,
            r`La formule $k\binom{n}{k}=n\binom{n-1}{k-1}$.`,
            r`La formule du binôme de Newton.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Détaillons le calcul. Supposons la formule vraie au rang $n$ et fixons $k\in\{0\,;\,\dots\,;\,n+1\}$. D'après la formule des probabilités totales appliquée à l'issue de la $(n+1)$-ième épreuve (succès avec la probabilité $p$, échec avec la probabilité $1-p$),
$$P(X_{n+1}=k)=P(X_n=k)(1-p)+P(X_n=k-1)p.$$
Par hypothèse de récurrence,
$$P(X_n=k)=\binom{n}{k}p^k(1-p)^{n-k},\qquad P(X_n=k-1)=\binom{n}{k-1}p^{k-1}(1-p)^{n+1-k},$$
avec les conventions rappelées. En reportant :
$$P(X_{n+1}=k)=\binom{n}{k}p^k(1-p)^{n+1-k}+\binom{n}{k-1}p^k(1-p)^{n+1-k}
=\left[\binom{n}{k}+\binom{n}{k-1}\right]p^k(1-p)^{n+1-k}.$$
C'est ici qu'intervient la relation de Pascal : $\binom{n}{k}+\binom{n}{k-1}=\binom{n+1}{k}$, d'où
$$P(X_{n+1}=k)=\binom{n+1}{k}p^k(1-p)^{n+1-k}.$$
La propriété est donc héréditaire, ce qui achève la récurrence (l'initialisation au rang $n=1$ est immédiate : $X_1\sim\mathcal{B}(1\,;\,p)$).

La bonne réponse est la première proposition. La symétrie et la formule du binôme de Newton sont vraies mais ne permettent pas ce regroupement ; la formule $k\binom{n}{k}=n\binom{n-1}{k-1}$ sert à calculer l'espérance, pas à établir la loi.`,
          skills: ["Récurrence", "Relation de Pascal", "Loi binomiale", "Probabilités totales"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien y a-t-il de suites de $8$ résultats (succès ou échecs) comportant exactement $5$ succès et $3$ échecs ? Autrement dit, donner la valeur de $\binom{8}{5}$.`,
          answer: { type: "numeric", value: 56, tolerance: 0 },
          points: 1.5,
          solution: r`Une telle suite est entièrement déterminée par le choix des $5$ rangs occupés par les succès parmi les $8$ rangs disponibles ; les $3$ rangs restants sont alors occupés par les échecs. Le nombre de ces suites est donc
$$\binom{8}{5}=\dfrac{8!}{5!\,3!}=\dfrac{8\times 7\times 6}{3\times 2\times 1}=\dfrac{336}{6}=56.$$
On peut aussi remarquer que $\binom{8}{5}=\binom{8}{3}=56$.
**Réponse :** il y a $56$ suites possibles, c'est-à-dire $\binom{8}{5}=56$.`,
          skills: ["Coefficient binomial", "Combinatoire", "Dénombrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour $p=\dfrac{1}{2}$ et $n=8$, calculer $P(X_8=5)$.`,
          answer: { type: "numeric", value: 7 / 32 },
          points: 2,
          solution: r`D'après la formule démontrée à la question 1, appliquée avec $n=8$, $k=5$ et $p=\dfrac{1}{2}$ (donc $1-p=\dfrac{1}{2}$) :
$$P(X_8=5)=\binom{8}{5}\left(\dfrac{1}{2}\right)^5\left(\dfrac{1}{2}\right)^3=\binom{8}{5}\left(\dfrac{1}{2}\right)^8.$$
Or $\binom{8}{5}=56$ et $\left(\dfrac{1}{2}\right)^8=\dfrac{1}{256}$, donc
$$P(X_8=5)=\dfrac{56}{256}=\dfrac{7}{32}.$$
**Réponse :** $P(X_8=5)=\dfrac{7}{32}$ (soit $0{,}21875$).`,
          skills: ["Loi binomiale", "Coefficient binomial", "Probabilité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour $p=\dfrac{1}{3}$ et $n=5$, calculer $P(X_5=3)$.`,
          answer: { type: "numeric", value: 40 / 243 },
          points: 2,
          solution: r`Avec $n=5$, $k=3$, $p=\dfrac{1}{3}$ et $1-p=\dfrac{2}{3}$ :
$$P(X_5=3)=\binom{5}{3}\left(\dfrac{1}{3}\right)^3\left(\dfrac{2}{3}\right)^2=10\times\dfrac{1}{27}\times\dfrac{4}{9}=\dfrac{40}{243}.$$
**Réponse :** $P(X_5=3)=\dfrac{40}{243}$ (environ $0{,}1646$).`,
          skills: ["Loi binomiale", "Probabilité", "Puissances"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Tirage simultané et espérance par indicatrices",
      statement: r`Une urne contient $12$ boules : $5$ boules rouges et $7$ boules bleues, indiscernables au toucher. On tire simultanément $4$ boules de l'urne, et on note $X$ le nombre de boules rouges obtenues.
On donne $\binom{12}{4}=495$, $\binom{5}{2}=10$, $\binom{7}{2}=21$, $\binom{7}{4}=35$ et $\binom{5}{4}=5$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Pourquoi la variable $X$ ne suit-elle pas une loi binomiale ?`,
          options: [
            r`Parce que les tirages sont sans remise : la composition de l'urne change après chaque tirage, donc les tirages ne sont pas indépendants et la probabilité d'obtenir une boule rouge varie.`,
            r`Parce que $X$ ne prend que des valeurs comprises entre $0$ et $4$.`,
            r`Parce que les boules rouges et les boules bleues ne sont pas équiprobables dans l'urne.`,
            r`Parce que le nombre de tirages n'est pas fixé à l'avance.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Rappelons les conditions d'un schéma de Bernoulli : un nombre d'épreuves fixé à l'avance, deux issues, des épreuves identiques et indépendantes.

Ici, le nombre de tirages est bien fixé ($4$) et chaque tirage a deux issues (rouge ou bleue). En revanche, les boules sont tirées simultanément, donc sans remise : si la première boule tirée est rouge, il ne reste que $4$ boules rouges sur $11$ boules, et la probabilité d'obtenir une boule rouge au tirage suivant vaut alors $\dfrac{4}{11}\neq\dfrac{5}{12}$. Les tirages ne sont pas indépendants et la probabilité de succès n'est pas constante : $X$ ne suit pas une loi binomiale. La bonne réponse est la première proposition.

Les autres propositions sont fausses : le nombre de valeurs de $X$ n'interdit pas une loi binomiale (par exemple $\mathcal{B}(4\,;\,p)$ prend aussi ses valeurs dans $\{0\,;\,\dots\,;\,4\}$) ; l'équiprobabilité des boules dans l'urne est justement ce qui permet de calculer les probabilités par les combinaisons ; et le nombre de tirages est fixé à l'avance.

$X$ suit en réalité la loi hypergéométrique, hors programme de Terminale, dont l'étude se fait par dénombrement.`,
          skills: ["Loi binomiale", "Tirage sans remise", "Indépendance", "Modélisation"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer $P(X=2)$.`,
          answer: { type: "numeric", value: 14 / 33 },
          points: 2,
          solution: r`Les tirages simultanés de $4$ boules parmi $12$ sont équiprobables : il y a $\binom{12}{4}=495$ tirages possibles.

Pour obtenir exactement $2$ boules rouges, il faut choisir :
- les $2$ boules rouges parmi les $5$ boules rouges : $\binom{5}{2}=10$ choix ;
- les $2$ boules bleues parmi les $7$ boules bleues : $\binom{7}{2}=21$ choix.

Par le principe multiplicatif, il y a $10\times 21=210$ tirages favorables, et
$$P(X=2)=\dfrac{\binom{5}{2}\binom{7}{2}}{\binom{12}{4}}=\dfrac{210}{495}=\dfrac{14}{33}.$$
**Réponse :** $P(X=2)=\dfrac{14}{33}$ (environ $0{,}4242$).`,
          skills: ["Tirage simultané", "Combinaisons", "Principe multiplicatif", "Probabilité"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Montrer que $E(X)=\dfrac{5}{3}$. On pourra écrire $X=I_1+I_2+I_3+I_4$, où $I_j$ est la variable qui vaut $1$ si la $j$-ième boule tirée est rouge et $0$ sinon, et utiliser la linéarité de l'espérance.`,
          answer: { type: "numeric", value: 5 / 3 },
          points: 1.5,
          solution: r`Imaginons que les $4$ boules soient tirées l'une après l'autre (le résultat final est le même que pour un tirage simultané). Pour $j\in\{1\,;\,2\,;\,3\,;\,4\}$, notons $I_j$ la variable qui vaut $1$ si la $j$-ième boule tirée est rouge et $0$ sinon. Alors $X=I_1+I_2+I_3+I_4$.

Par symétrie, la $j$-ième boule tirée a la même probabilité d'être rouge que n'importe quelle autre boule de l'urne, c'est-à-dire $\dfrac{5}{12}$ (on peut aussi le voir par un tirage équiprobable : chaque boule a la même chance d'occuper le $j$-ième rang). Ainsi, $I_j$ suit une loi de Bernoulli de paramètre $\dfrac{5}{12}$, donc
$$E(I_j)=\dfrac{5}{12}.$$
Par linéarité de l'espérance (qui ne demande aucune hypothèse d'indépendance),
$$E(X)=E(I_1)+E(I_2)+E(I_3)+E(I_4)=4\times\dfrac{5}{12}=\dfrac{5}{3}.$$
**Réponse :** $E(X)=\dfrac{5}{3}$ (environ $1{,}67$).`,
          skills: ["Linéarité de l'espérance", "Variables indicatrices", "Loi de Bernoulli"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Calculer $P(X\geqslant 1)$.`,
          answer: { type: "numeric", value: 92 / 99 },
          points: 1.5,
          solution: r`L'événement $(X\geqslant 1)$ est le complémentaire de $(X=0)$ : « obtenir au moins une boule rouge » est le contraire de « n'obtenir que des boules bleues ». Donc
$$P(X\geqslant 1)=1-P(X=0).$$
Or obtenir $0$ boule rouge signifie choisir les $4$ boules parmi les $7$ boules bleues :
$$P(X=0)=\dfrac{\binom{7}{4}}{\binom{12}{4}}=\dfrac{35}{495}=\dfrac{7}{99}.$$
Ainsi,
$$P(X\geqslant 1)=1-\dfrac{7}{99}=\dfrac{92}{99}.$$
**Réponse :** $P(X\geqslant 1)=\dfrac{92}{99}$ (environ $0{,}9293$).`,
          skills: ["Événement contraire", "Combinaisons", "Probabilité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Contrôle qualité et seuil",
      statement: r`Une entreprise fabrique des puces électroniques. Chaque puce présente un défaut avec la probabilité $0{,}04$, indépendamment des autres puces. On prélève $n$ puces dans la production, assimilée à un tirage avec remise, et on note $X_n$ le nombre de puces défectueuses.
On rappelle que pour $X\sim\mathcal{B}(n\,;\,p)$ et tout réel $\delta>0$, l'inégalité de Bienaymé-Tchebychev s'écrit
$$P\bigl(\lvert X-E(X)\rvert\geqslant\delta\bigr)\leqslant\frac{V(X)}{\delta^2}.$$`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Pour $n=50$, donner la valeur exacte de $E(X_{50})$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Répéter $50$ fois, de manière indépendante, le prélèvement d'une puce est un schéma de Bernoulli de paramètres $n=50$ et $p=0{,}04$ (succès : « la puce est défectueuse »). Donc $X_{50}$ suit la loi binomiale $\mathcal{B}(50\,;\,0{,}04)$, d'où
$$E(X_{50})=np=50\times 0{,}04=2.$$
En moyenne, sur $50$ puces prélevées, on observe $2$ puces défectueuses.
**Réponse :** $E(X_{50})=2$.`,
          skills: ["Loi binomiale", "Espérance", "Modélisation"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Pour $n=50$, calculer $P(X_{50}=0)$ et donner sa valeur arrondie à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 0.13, tolerance: 0.005 },
          points: 1.5,
          solution: r`Aucune des $50$ puces n'est défectueuse lorsque, à chaque prélèvement, la puce est conforme, ce qui a pour probabilité $1-0{,}04=0{,}96$. Par indépendance,
$$P(X_{50}=0)=\binom{50}{0}(0{,}04)^0(0{,}96)^{50}=0{,}96^{50}.$$
Le calcul donne $0{,}96^{50}\approx 0{,}12989$. En arrondissant à $10^{-2}$ près :
$$P(X_{50}=0)\approx 0{,}13.$$
**Réponse :** $P(X_{50}=0)\approx 0{,}13$. On vérifie que $0{,}96^{50}=e^{50\ln 0{,}96}$ avec $\ln 0{,}96\approx -0{,}04082$, d'où $50\ln 0{,}96\approx -2{,}041$ et $e^{-2{,}041}\approx 0{,}130$.`,
          skills: ["Loi binomiale", "Probabilité", "Arrondi", "Puissances"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer le plus petit entier $n$ tel que $P(X_n\geqslant 1)\geqslant 0{,}99$.`,
          answer: { type: "numeric", value: 113, tolerance: 0 },
          points: 1.75,
          solution: r`Pour tout entier $n\geqslant 1$, $X_n\sim\mathcal{B}(n\,;\,0{,}04)$, donc
$$P(X_n\geqslant 1)=1-P(X_n=0)=1-0{,}96^n.$$
La condition $P(X_n\geqslant 1)\geqslant 0{,}99$ équivaut à
$$1-0{,}96^n\geqslant 0{,}99\iff 0{,}96^n\leqslant 0{,}01.$$
Comme la fonction $\ln$ est strictement croissante et que $0{,}96<1$ (donc $\ln 0{,}96<0$), on a
$$0{,}96^n\leqslant 0{,}01\iff n\ln 0{,}96\leqslant\ln 0{,}01\iff n\geqslant\dfrac{\ln 0{,}01}{\ln 0{,}96}$$
(l'inégalité change de sens car on divise par $\ln 0{,}96<0$). Or
$$\dfrac{\ln 0{,}01}{\ln 0{,}96}\approx\dfrac{-4{,}6052}{-0{,}04082}\approx 112{,}81.$$
Le plus petit entier supérieur ou égal à $112{,}81$ est $n=113$.
Vérification : $0{,}96^{112}\approx 0{,}01035>0{,}01$ et $0{,}96^{113}\approx 0{,}00994\leqslant 0{,}01$.
**Réponse :** $n=113$.`,
          skills: ["Loi binomiale", "Seuil", "Logarithme", "Inéquation"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour $n=50$, on admet que $E(X_{50})=2$ et $V(X_{50})=1{,}92$. En utilisant l'inégalité de Bienaymé-Tchebychev rappelée dans l'énoncé, majorer la probabilité $P\bigl(\lvert X_{50}-2\rvert\geqslant 3\bigr)$. Donner la borne obtenue arrondie à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 0.21, tolerance: 0.005 },
          points: 1.75,
          solution: r`La variable $X_{50}$ suit $\mathcal{B}(50\,;\,0{,}04)$, donc $E(X_{50})=50\times 0{,}04=2$ et
$$V(X_{50})=np(1-p)=50\times 0{,}04\times 0{,}96=1{,}92.$$
L'inégalité de Bienaymé-Tchebychev, appliquée avec $\delta=3>0$, donne
$$P\bigl(\lvert X_{50}-2\rvert\geqslant 3\bigr)\leqslant\dfrac{V(X_{50})}{3^2}=\dfrac{1{,}92}{9}=\dfrac{192}{900}=\dfrac{16}{75}.$$
Or $\dfrac{16}{75}=0{,}2133\ldots$, donc, à $10^{-2}$ près,
$$P\bigl(\lvert X_{50}-2\rvert\geqslant 3\bigr)\leqslant 0{,}21.$$
**Réponse :** la probabilité est majorée par $\dfrac{16}{75}\approx 0{,}21$. Il s'agit bien d'une majoration et non d'une valeur exacte : la probabilité réelle est en fait nettement plus petite (environ $0{,}05$), l'inégalité de Bienaymé-Tchebychev étant volontairement grossière.`,
          skills: ["Inégalité de Bienaymé-Tchebychev", "Variance", "Majoration", "Arrondi"],
        },
      ],
    },
  ],
};

export default exam;
