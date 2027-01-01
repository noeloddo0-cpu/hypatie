import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Concentration et loi des grands nombres n°5.
 * Optimalité de Bienaymé–Tchebychev (lois à trois points), sondage universel
 * et cas limites, capteurs hétérogènes, événements rares (« pour aller plus loin »).
 */
const exam: Exam = {
  id: "llg-tle-concentration-5",
  levelId: "terminale",
  chapterId: "tle-concentration",
  title:
    "Devoir type LLG / Henry-IV — Concentration et loi des grands nombres (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : optimalité de l'inégalité de Bienaymé–Tchebychev et cas d'égalité, sondage universel et cas limites p = 0, p = 1 et p = 1/2, capteurs indépendants de lois différentes, événements rares avec une question pour aller plus loin. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Bienaymé-Tchebychev",
    "Optimalité",
    "Cas limites",
    "Événements rares",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Optimalité de l'inégalité de Bienaymé–Tchebychev",
      statement: r`Dans tout l'exercice, $\mu$ désigne un réel et $\sigma$ un réel strictement positif. On veut montrer que l'inégalité de Bienaymé–Tchebychev ne peut pas être améliorée en général. Pour tout réel $\delta\geqslant\sigma$, on considère une variable aléatoire $X_\delta$ prenant les valeurs $\mu-\delta$, $\mu$ et $\mu+\delta$ avec les probabilités respectives
$$\frac{\sigma^2}{2\delta^2},\qquad 1-\frac{\sigma^2}{\delta^2},\qquad \frac{\sigma^2}{2\delta^2}.$$
Comme $\delta\geqslant\sigma$, on a $0\leqslant\dfrac{\sigma^2}{\delta^2}\leqslant 1$, donc ces trois nombres sont bien des probabilités. On admet que $E(X_\delta)=\mu$ et $V(X_\delta)=\sigma^2$ (ces deux égalités peuvent être vérifiées par le calcul).`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On prend $\mu=10$, $\sigma^2=4$ et $\delta=3$. Calculer la probabilité $P(X_\delta=10)$.`,
          answer: { type: "numeric", value: 5 / 9 },
          points: 1.25,
          solution: r`On a $\sigma=2$ et $\delta=3\geqslant\sigma$, donc la construction s'applique. Les probabilités des trois valeurs $\mu-\delta=7$, $\mu=10$ et $\mu+\delta=13$ sont respectivement
$$\frac{\sigma^2}{2\delta^2}=\frac{4}{2\times 9}=\frac{2}{9},\qquad 1-\frac{\sigma^2}{\delta^2}=1-\frac{4}{9}=\frac{5}{9},\qquad \frac{\sigma^2}{2\delta^2}=\frac{2}{9}.$$
On vérifie que la somme vaut $\dfrac{2}{9}+\dfrac{5}{9}+\dfrac{2}{9}=1$. Ainsi,
$$P(X_\delta=10)=\frac{5}{9}\approx 0{,}556.$$
Vérifions les deux moments annoncés. D'une part,
$$E(X_\delta)=7\times\frac{2}{9}+10\times\frac{5}{9}+13\times\frac{2}{9}=\frac{14+50+26}{9}=\frac{90}{9}=10=\mu.$$
D'autre part,
$$E(X_\delta^2)=49\times\frac{2}{9}+100\times\frac{5}{9}+169\times\frac{2}{9}=\frac{98+500+338}{9}=\frac{936}{9}=104,$$
donc par la formule de König–Huygens,
$$V(X_\delta)=E(X_\delta^2)-\big(E(X_\delta)\big)^2=104-10^2=4=\sigma^2.$$
La probabilité demandée est donc bien $P(X_\delta=10)=\dfrac{5}{9}$.`,
          skills: ["Loi finie", "Espérance", "Variance"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les quatre justifications suivantes, laquelle prouve que $P\left(\left|X_\delta-\mu\right|\geqslant\delta\right)=\dfrac{\sigma^2}{\delta^2}$ pour tout $\delta\geqslant\sigma$ ?`,
          options: [
            r`Les valeurs de $X_\delta$ sont $\mu-\delta$, $\mu$ et $\mu+\delta$. L'événement $\left|X_\delta-\mu\right|\geqslant\delta$ est la réunion disjointe des événements $\{X_\delta=\mu-\delta\}$ et $\{X_\delta=\mu+\delta\}$, donc sa probabilité vaut $\dfrac{\sigma^2}{2\delta^2}+\dfrac{\sigma^2}{2\delta^2}=\dfrac{\sigma^2}{\delta^2}$.`,
            r`L'événement $\left|X_\delta-\mu\right|\geqslant\delta$ est l'événement $\{X_\delta=\mu\}$, de probabilité $1-\dfrac{\sigma^2}{\delta^2}$.`,
            r`En appliquant l'inégalité de Markov à la variable positive $\left|X_\delta-\mu\right|$ avec le seuil $\delta$, on obtient une égalité.`,
            r`L'événement $\left|X_\delta-\mu\right|\geqslant\delta$ est certain, donc sa probabilité vaut $1$, qui est égale à $\dfrac{\sigma^2}{\delta^2}$ puisque $\delta\geqslant\sigma$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons la distance à $\mu$ de chacune des trois valeurs prises par $X_\delta$ :
- si $X_\delta=\mu-\delta$, alors $\left|X_\delta-\mu\right|=\delta\geqslant\delta$ ;
- si $X_\delta=\mu$, alors $\left|X_\delta-\mu\right|=0<\delta$ car $\delta\geqslant\sigma>0$ ;
- si $X_\delta=\mu+\delta$, alors $\left|X_\delta-\mu\right|=\delta\geqslant\delta$.

L'événement $\left\{\left|X_\delta-\mu\right|\geqslant\delta\right\}$ est donc exactement la réunion des deux événements disjoints $\{X_\delta=\mu-\delta\}$ et $\{X_\delta=\mu+\delta\}$. Par additivité d'une probabilité,
$$P\left(\left|X_\delta-\mu\right|\geqslant\delta\right)=\frac{\sigma^2}{2\delta^2}+\frac{\sigma^2}{2\delta^2}=\frac{\sigma^2}{\delta^2}.$$
Comme $V(X_\delta)=\sigma^2$, on obtient $P\left(\left|X_\delta-\mu\right|\geqslant\delta\right)=\dfrac{V(X_\delta)}{\delta^2}$ : l'inégalité de Bienaymé–Tchebychev est une égalité pour $X_\delta$. La proposition 1 (indice 0) est correcte.

Examinons les autres propositions :
- la proposition 2 confond l'événement étudié avec $\{X_\delta=\mu\}$ : cette dernière probabilité vaut $1-\dfrac{\sigma^2}{\delta^2}$ et c'est celle de l'événement contraire $\left\{\left|X_\delta-\mu\right|<\delta\right\}$ ;
- la proposition 3 est fausse : Markov fournit une majoration $P\left(\left|X_\delta-\mu\right|\geqslant\delta\right)\leqslant\dfrac{E\left(\left|X_\delta-\mu\right|\right)}{\delta}$, sans égalité en général ;
- la proposition 4 est fausse : $P(X_\delta=\mu)=1-\dfrac{\sigma^2}{\delta^2}$ est strictement positif si $\delta>\sigma$, donc l'événement n'est pas certain (il l'est seulement lorsque $\delta=\sigma$, cas particulier où $1=\dfrac{\sigma^2}{\delta^2}$).

La bonne réponse est donc la proposition 1 (indice 0).`,
          skills: ["Bienaymé-Tchebychev", "Cas d'égalité", "Probabilité d'un événement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq affirmations suivantes sur l'optimalité de l'inégalité de Bienaymé–Tchebychev, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $\delta\geqslant\sigma$, il existe une variable aléatoire d'espérance $\mu$ et de variance $\sigma^2$ pour laquelle $P\left(\left|X-\mu\right|\geqslant\delta\right)=\dfrac{\sigma^2}{\delta^2}$ : c'est la variable $X_\delta$.`,
            r`Si $C(\sigma,\delta)$ est un nombre tel que $P\left(\left|X-\mu\right|\geqslant\delta\right)\leqslant C(\sigma,\delta)$ pour toute variable aléatoire $X$ d'espérance $\mu$ et de variance $\sigma^2$, alors $C(\sigma,\delta)\geqslant\dfrac{\sigma^2}{\delta^2}$ lorsque $\delta\geqslant\sigma$.`,
            r`Lorsque $0<\delta<\sigma$, le majorant $\dfrac{\sigma^2}{\delta^2}$ est strictement supérieur à $1$ : l'inégalité reste vraie mais ne fournit aucune information intéressante.`,
            r`La construction de $X_\delta$ reste valable lorsque $0<\delta<\sigma$, car $1-\dfrac{\sigma^2}{\delta^2}$ s'interprète alors comme une probabilité négative.`,
            r`L'inégalité de Bienaymé–Tchebychev est fausse lorsque $0<\delta<\sigma$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Reprenons chaque affirmation.

- **Affirmation 1.** C'est le résultat de la question 2 : pour $\delta\geqslant\sigma$, la variable $X_\delta$ est bien définie (ses trois probabilités sont positives ou nulles et de somme $1$), elle a pour espérance $\mu$ et pour variance $\sigma^2$, et $P\left(\left|X_\delta-\mu\right|\geqslant\delta\right)=\dfrac{\sigma^2}{\delta^2}$. Vraie.

- **Affirmation 2.** Si un nombre $C(\sigma,\delta)$ majore $P\left(\left|X-\mu\right|\geqslant\delta\right)$ pour **toute** variable $X$ d'espérance $\mu$ et de variance $\sigma^2$, il le majore en particulier pour $X=X_\delta$. On a donc $C(\sigma,\delta)\geqslant\dfrac{\sigma^2}{\delta^2}$. Vraie.

- **Affirmation 3.** Si $0<\delta<\sigma$, alors $\delta^2<\sigma^2$ donc $\dfrac{\sigma^2}{\delta^2}>1$. Or toute probabilité est inférieure ou égale à $1$. L'inégalité $P\left(\left|X-\mu\right|\geqslant\delta\right)\leqslant\dfrac{\sigma^2}{\delta^2}$ est donc vraie (les deux membres sont des nombres de $[0\,;\,1]$ ou le second dépasse $1$), mais elle ne dit rien de plus que $P\leqslant 1$. Vraie.

- **Affirmation 4.** Si $0<\delta<\sigma$, alors $\dfrac{\sigma^2}{\delta^2}>1$ donc $1-\dfrac{\sigma^2}{\delta^2}<0$. Un nombre strictement négatif n'est pas une probabilité : la construction de $X_\delta$ n'a plus de sens. Fausse.

- **Affirmation 5.** Démontrons l'inégalité pour tout réel $\delta>0$, sans condition liant $\delta$ et $\sigma$. La variable $(X-\mu)^2$ est positive ou nulle et d'espérance $E\big((X-\mu)^2\big)=V(X)=\sigma^2$. L'inégalité de Markov appliquée à $(X-\mu)^2$ avec le seuil $\delta^2>0$ donne
$$P\left((X-\mu)^2\geqslant\delta^2\right)\leqslant\frac{E\big((X-\mu)^2\big)}{\delta^2}=\frac{\sigma^2}{\delta^2}.$$
Or $(X-\mu)^2\geqslant\delta^2$ équivaut à $\left|X-\mu\right|\geqslant\delta$. Ainsi l'inégalité de Bienaymé–Tchebychev est vraie pour tout $\delta>0$, y compris lorsque $\delta<\sigma$. Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Bienaymé-Tchebychev", "Optimalité", "Démonstration", "Markov"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On prend $\mu=0$, $\sigma=2$ et $\delta=4$. D'après ce qui précède, quelle est la plus grande valeur possible de $P\left(\left|X\right|\geqslant 4\right)$ parmi toutes les variables aléatoires $X$ d'espérance $0$ et de variance $4$ ?`,
          answer: { type: "numeric", value: 0.25, tolerance: 0 },
          points: 1,
          solution: r`Soit $X$ une variable aléatoire d'espérance $\mu=0$ et de variance $\sigma^2=4$, donc d'écart type $\sigma=2$. Comme $\delta=4\geqslant\sigma=2$, l'inégalité de Bienaymé–Tchebychev donne
$$P\left(\left|X\right|\geqslant 4\right)=P\left(\left|X-\mu\right|\geqslant\delta\right)\leqslant\frac{\sigma^2}{\delta^2}=\frac{4}{4^2}=\frac{4}{16}=\frac14=0{,}25.$$
La question est de savoir si cette borne supérieure est atteinte. Considérons la variable $X_4=X_\delta$ prenant les valeurs $-4$, $0$ et $4$ avec les probabilités
$$\frac{\sigma^2}{2\delta^2}=\frac{4}{32}=\frac18,\qquad 1-\frac{\sigma^2}{\delta^2}=1-\frac14=\frac34,\qquad \frac18.$$
On vérifie que $E(X_4)=-4\times\dfrac18+0\times\dfrac34+4\times\dfrac18=0$ et que
$$V(X_4)=E(X_4^2)-0^2=16\times\frac18+0\times\frac34+16\times\frac18=2+2=4.$$
Pour cette variable, $P\left(\left|X_4\right|\geqslant 4\right)=P(X_4=-4)+P(X_4=4)=\dfrac18+\dfrac18=\dfrac14$.
La plus grande valeur possible de $P\left(\left|X\right|\geqslant 4\right)$ est donc exactement
$$\frac14=0{,}25.$$
Elle est atteinte par la loi à trois points décrite ci-dessus, ce qui illustre l'optimalité de la majoration.`,
          skills: ["Bienaymé-Tchebychev", "Optimalité", "Loi finie"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Sondage universel et cas limites",
      statement: r`Une association souhaite estimer la proportion $p\in[0\,;\,1]$ de ses adhérents favorables à un projet. Elle interroge $n$ adhérents choisis de façon indépendante, ce que l'on assimile à $n$ tirages avec remise dans une population très grande devant $n$. On note $X_n$ le nombre d'adhérents favorables dans l'échantillon et
$$F_n=\frac{X_n}{n}$$
la fréquence observée. Pour tout $p\in[0\,;\,1]$ et tout entier $n\geqslant 1$, on a
$$E(F_n)=p,\qquad V(F_n)=\frac{p(1-p)}{n},\qquad p(1-p)\leqslant\frac14.$$
L'inégalité de concentration donne donc, pour tout réel $\delta>0$,
$$P\left(\left|F_n-p\right|\geqslant\delta\right)\leqslant\frac{p(1-p)}{n\,\delta^2}\leqslant\frac{1}{4n\,\delta^2}.$$
L'objectif de l'exercice est d'étudier une exigence de précision et le comportement de cette majoration dans les cas limites $p=0$, $p=1$ et $p=\dfrac12$.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Pour $n\geqslant 1$ et $\delta>0$ fixés, parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`Si $p=0$, alors $F_n=0$ presque sûrement et $P\left(\left|F_n-p\right|\geqslant\delta\right)=0$, alors que le majorant universel $\dfrac{1}{4n\delta^2}$ est strictement positif : la majoration universelle n'est donc pas exacte en général.`,
            r`Si $p=1$, alors $F_n=1$ presque sûrement, $V(F_n)=0$ et l'inégalité de concentration donne $P\left(\left|F_n-1\right|\geqslant\delta\right)\leqslant 0$.`,
            r`La fonction $p\mapsto p(1-p)$ atteint son maximum $\dfrac14$ sur $[0\,;\,1]$ en $p=\dfrac12$, ce qui montre que le facteur $\dfrac14$ ne peut pas être diminué dans une majoration valable pour tout $p\in[0\,;\,1]$.`,
            r`Si $p=\dfrac14$, alors $p(1-p)=\dfrac14$ et la majoration universelle coïncide avec la majoration $\dfrac{p(1-p)}{n\delta^2}$.`,
            r`Si $p=\dfrac12$, alors $P\left(F_n=\dfrac12\right)$ tend vers $1$ lorsque $n$ tend vers $+\infty$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** Si $p=0$, chaque tirage donne un adhérent défavorable avec la probabilité $1$ : $X_n=0$ presque sûrement, donc $F_n=0$ presque sûrement. Comme $\delta>0$, l'événement $\left\{\left|F_n-p\right|\geqslant\delta\right\}=\left\{\left|F_n\right|\geqslant\delta\right\}$ est impossible et sa probabilité vaut $0$. Or le majorant universel $\dfrac{1}{4n\delta^2}$ est strictement positif. La majoration universelle n'est donc pas une valeur exacte. Vraie.

- **Affirmation 2.** Si $p=1$, chaque tirage donne un adhérent favorable avec la probabilité $1$ : $X_n=n$, donc $F_n=1$ presque sûrement. La formule $V(F_n)=\dfrac{p(1-p)}{n}$ donne bien $V(F_n)=0$, et l'inégalité de concentration donne $P\left(\left|F_n-1\right|\geqslant\delta\right)\leqslant 0$. L'événement est d'ailleurs impossible puisque $\left|1-1\right|=0<\delta$. Vraie.

- **Affirmation 3.** On a $p(1-p)=\dfrac14-\left(p-\dfrac12\right)^2\leqslant\dfrac14$, avec égalité si et seulement si $p=\dfrac12$. Lorsque $p=\dfrac12$, la variance de $F_n$ vaut $V(F_n)=\dfrac{1}{4n}$. Remplacer $\dfrac14$ par une constante $c<\dfrac14$ donnerait, pour $p=\dfrac12$ et $n$ assez grand, un majorant $\dfrac{c}{n\delta^2}$ strictement inférieur à $\dfrac{p(1-p)}{n\delta^2}=\dfrac{1}{4n\delta^2}$, donc invalide. Vraie.

- **Affirmation 4.** Si $p=\dfrac14$, alors $p(1-p)=\dfrac14\times\dfrac34=\dfrac{3}{16}\neq\dfrac14$. La majoration universelle $\dfrac{1}{4n\delta^2}$ est strictement supérieure à $\dfrac{p(1-p)}{n\delta^2}=\dfrac{3}{16n\delta^2}$. Fausse.

- **Affirmation 5.** Si $n$ est impair, $X_n$ est entier et $n/2$ n'est pas entier, donc $F_n$ ne peut pas valoir $\dfrac12$ et $P\left(F_n=\dfrac12\right)=0$. Si $n=2m$ est pair,
$$P\left(F_{2m}=\frac12\right)=P(X_{2m}=m)=\frac{\binom{2m}{m}}{2^{2m}}.$$
Or une majoration classique du coefficient binomial central (que l'on peut établir par récurrence) donne $\binom{2m}{m}\leqslant\dfrac{4^m}{\sqrt{3m+1}}$, donc
$$0\leqslant P\left(F_{2m}=\frac12\right)\leqslant\frac{1}{\sqrt{3m+1}}\xrightarrow[m\to+\infty]{}0.$$
Ainsi $P\left(F_n=\dfrac12\right)$ tend vers $0$, et non vers $1$ : à mesure que $n$ grandit, la fréquence se répartit sur des valeurs de plus en plus nombreuses autour de $\dfrac12$. Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Cas limites", "Proportion", "Majoration universelle", "Loi binomiale"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`On veut garantir, sans aucune hypothèse sur $p$, que
$$P\left(\left|F_n-p\right|\geqslant 0{,}03\right)\leqslant 0{,}05.$$
En utilisant la majoration universelle $\dfrac{1}{4n\delta^2}$, déterminer le plus petit entier naturel $n$ qui convient. Donner cet entier.`,
          answer: { type: "numeric", value: 5556, tolerance: 0 },
          points: 1.75,
          solution: r`Avec $\delta=0{,}03$, on a $\delta^2=0{,}0009$, et le majorant universel vaut
$$\frac{1}{4n\,\delta^2}=\frac{1}{4n\times 0{,}0009}=\frac{1}{0{,}0036\,n}.$$
Pour tout $p\in[0\,;\,1]$, l'inégalité de concentration donne donc
$$P\left(\left|F_n-p\right|\geqslant 0{,}03\right)\leqslant\frac{1}{0{,}0036\,n}.$$
Il suffit que ce majorant soit au plus égal à $0{,}05$ :
$$\frac{1}{0{,}0036\,n}\leqslant 0{,}05\iff 1\leqslant 0{,}05\times 0{,}0036\,n=0{,}00018\,n\iff n\geqslant\frac{1}{0{,}00018}.$$
Or
$$\frac{1}{0{,}00018}=\frac{100\,000}{18}=\frac{50\,000}{9}=5\,555{,}555\ldots$$
Le plus petit entier naturel qui vérifie l'inégalité est donc
$$n=5\,556.$$
Vérifions : pour $n=5\,556$, le majorant vaut $\dfrac{1}{4\times 5\,556\times 0{,}0009}=\dfrac{1}{20{,}0016}\approx 0{,}049996\leqslant 0{,}05$. Pour $n=5\,555$, il vaut $\dfrac{1}{4\times 5\,555\times 0{,}0009}=\dfrac{1}{19{,}998}\approx 0{,}050005>0{,}05$. Ainsi $5\,556$ adhérents suffisent à garantir la précision demandée pour toute valeur de $p$.`,
          skills: ["Majoration universelle", "Taille de l'échantillon", "Inéquation"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Parmi les quatre affirmations suivantes concernant la majoration universelle d'une fréquence, laquelle est vraie ?`,
          options: [
            r`Lorsque $p=\dfrac12$, on a $V(F_n)=\dfrac{1}{4n}$ : le majorant universel $\dfrac{1}{4n\delta^2}$ coïncide alors avec le majorant $\dfrac{p(1-p)}{n\delta^2}$, ce qui montre que le facteur $\dfrac14$ ne peut pas être remplacé par un facteur plus petit dans une majoration valable pour tout $p$.`,
            r`Lorsque $p=0$, l'inégalité de concentration fournit le majorant $\dfrac{1}{4n\delta^2}$, qui est le meilleur majorant possible pour cette valeur de $p$.`,
            r`À risque $\alpha$ fixé, la taille minimale $n\geqslant\dfrac{1}{4\alpha\delta^2}$ est proportionnelle à $\delta$.`,
            r`Le majorant universel $\dfrac{1}{4n\delta^2}$ tend vers $1$ lorsque $n$ tend vers $+\infty$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Examinons chaque affirmation.

- **Proposition 1.** Pour $p=\dfrac12$, on a $p(1-p)=\dfrac14$ et donc $V(F_n)=\dfrac{1}{4n}$. Le majorant $\dfrac{p(1-p)}{n\delta^2}$ vaut alors $\dfrac{1}{4n\delta^2}$, c'est-à-dire exactement le majorant universel. Si l'on remplaçait $\dfrac14$ par une constante $c<\dfrac14$, le majorant $\dfrac{c}{n\delta^2}$ serait strictement inférieur à la variance $\dfrac{1}{4n}$ divisée par $\delta^2$ lorsque $p=\dfrac12$ : la majoration ne serait plus valable pour tout $p$. Vraie.

- **Proposition 2.** Pour $p=0$, on a vu à la question 1 que $F_n=0$ presque sûrement, donc $P\left(\left|F_n-p\right|\geqslant\delta\right)=0$. Le meilleur majorant possible est $0$, et non $\dfrac{1}{4n\delta^2}>0$. Fausse.

- **Proposition 3.** La condition $\dfrac{1}{4n\delta^2}\leqslant\alpha$ équivaut à $n\geqslant\dfrac{1}{4\alpha\delta^2}$. La taille minimale est donc proportionnelle à $\dfrac{1}{\delta^2}$ et non à $\delta$ : si l'on divise $\delta$ par $2$, il faut multiplier $n$ par $4$. Fausse.

- **Proposition 4.** Pour $\delta>0$ fixé, $\dfrac{1}{4n\delta^2}\xrightarrow[n\to+\infty]{}0$, et non $1$. C'est d'ailleurs ce qui traduit la loi des grands nombres : la probabilité que $F_n$ s'écarte de $p$ de plus de $\delta$ tend vers $0$. Fausse.

La seule affirmation vraie est donc la proposition 1 (indice 0).`,
          skills: ["Majoration universelle", "Cas limites", "Loi des grands nombres"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Capteurs indépendants de lois différentes",
      statement: r`Un pont est équipé de $n$ capteurs de température numérotés de $1$ à $n$. Le $i$-ième capteur fournit une mesure $X_i$ d'espérance $\mu$ (la température réelle, commune à tous les capteurs) et de variance $\sigma_i^2$ vérifiant $0\leqslant\sigma_i^2\leqslant 4$. Les variables $X_1,\ldots,X_n$ sont indépendantes, mais leurs lois peuvent être différentes (les capteurs ne sont pas de même qualité). On pose
$$M_n=\frac{X_1+X_2+\cdots+X_n}{n}.$$
On admet que, pour des variables indépendantes (même de lois différentes),
$$V(X_1+\cdots+X_n)=V(X_1)+\cdots+V(X_n),$$
et que $E(M_n)=\mu$. L'objectif est d'étendre l'inégalité de concentration à ce cadre hétérogène.`,
      questions: [
        {
          id: "8",
          label: "1.",
          prompt: r`Montrer que $V(M_n)\leqslant\dfrac{4}{n}$ pour tout entier $n\geqslant 1$, puis donner l'expression de ce majorant en fonction de $n$. (Utiliser la variable $n$.)`,
          answer: { type: "expression", expected: "4/n", variable: "n" },
          points: 1.5,
          solution: r`La variable $M_n$ s'écrit $M_n=\dfrac{1}{n}\left(X_1+\cdots+X_n\right)$. Pour tout réel $a$ et toute variable $Y$, on a $V(aY)=a^2V(Y)$ ; avec $a=\dfrac1n$ et $Y=X_1+\cdots+X_n$, on obtient
$$V(M_n)=\frac{1}{n^2}V(X_1+\cdots+X_n).$$
Les variables $X_1,\ldots,X_n$ étant indépendantes, la variance de leur somme est la somme de leurs variances :
$$V(X_1+\cdots+X_n)=V(X_1)+\cdots+V(X_n)=\sigma_1^2+\cdots+\sigma_n^2.$$
Par hypothèse, chaque $\sigma_i^2$ est inférieur ou égal à $4$, donc
$$\sigma_1^2+\cdots+\sigma_n^2\leqslant \underbrace{4+4+\cdots+4}_{n\ \text{termes}}=4n.$$
En reportant dans l'expression de $V(M_n)$ et en utilisant $n>0$ :
$$V(M_n)=\frac{1}{n^2}\left(\sigma_1^2+\cdots+\sigma_n^2\right)\leqslant\frac{4n}{n^2}=\frac{4}{n}.$$
Ainsi, pour tout entier $n\geqslant 1$,
$$V(M_n)\leqslant\frac{4}{n}.$$
Le majorant demandé, en fonction de $n$, est donc $\dfrac{4}{n}$ (soit 4/n).`,
          skills: ["Variance d'une somme", "Indépendance", "Majoration"],
        },
        {
          id: "9",
          label: "2.",
          prompt: r`On suppose $n=800$. En utilisant le résultat de la question précédente et l'inégalité de Bienaymé–Tchebychev appliquée à $M_{800}$, majorer $P\left(\left|M_{800}-\mu\right|\geqslant 0{,}1\right)$. Donner ce majorant.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.5,
          solution: r`La variable $M_{800}$ a pour espérance $E(M_{800})=\mu$ (par linéarité de l'espérance). D'après la question 1 appliquée avec $n=800$,
$$V(M_{800})\leqslant\frac{4}{800}=\frac{1}{200}=0{,}005.$$
L'inégalité de Bienaymé–Tchebychev, valable pour toute variable aléatoire admettant une variance, donne pour tout réel $\delta>0$ :
$$P\left(\left|M_{800}-E(M_{800})\right|\geqslant\delta\right)\leqslant\frac{V(M_{800})}{\delta^2}.$$
Avec $\delta=0{,}1$, on a $\delta^2=0{,}01$, donc
$$P\left(\left|M_{800}-\mu\right|\geqslant 0{,}1\right)\leqslant\frac{V(M_{800})}{0{,}01}\leqslant\frac{0{,}005}{0{,}01}=\frac{1}{2}=0{,}5.$$
Le majorant demandé est donc
$$0{,}5.$$
Remarquons que l'on n'a utilisé ni l'égalité des lois des capteurs, ni une hypothèse de loi normale : seules la linéarité de l'espérance, l'additivité des variances de variables indépendantes et l'inégalité de Bienaymé–Tchebychev ont servi. Si tous les capteurs ont une variance égale à $4$, on a $V(M_{800})=0{,}005$ et la majoration est atteinte au niveau de la variance.`,
          skills: ["Bienaymé-Tchebychev", "Variance", "Majoration"],
        },
        {
          id: "10",
          label: "3.",
          prompt: r`On conserve l'exigence $\delta=0{,}1$ et l'on veut obtenir la majoration
$$P\left(\left|M_n-\mu\right|\geqslant 0{,}1\right)\leqslant 0{,}05.$$
D'après le majorant $\dfrac{4}{n\delta^2}$, déterminer le plus petit entier naturel $n$ qui convient. Donner cet entier.`,
          answer: { type: "numeric", value: 8000, tolerance: 0 },
          points: 1.5,
          solution: r`En appliquant l'inégalité de Bienaymé–Tchebychev à $M_n$ avec $\delta=0{,}1$ et le résultat de la question 1, on obtient pour tout entier $n\geqslant 1$ :
$$P\left(\left|M_n-\mu\right|\geqslant 0{,}1\right)\leqslant\frac{V(M_n)}{0{,}1^2}\leqslant\frac{4}{n\times 0{,}01}=\frac{400}{n}.$$
Il suffit donc que
$$\frac{400}{n}\leqslant 0{,}05=\frac{1}{20}.$$
Comme $n>0$, cette inéquation équivaut à
$$400\times 20\leqslant n\qquad\text{soit}\qquad n\geqslant 8\,000.$$
Le plus petit entier naturel qui convient est donc
$$n=8\,000.$$
Vérifions : pour $n=8\,000$, le majorant vaut $\dfrac{400}{8\,000}=0{,}05$. Pour $n=7\,999$, il vaut $\dfrac{400}{7\,999}\approx 0{,}050006>0{,}05$. Autrement dit, $8\,000$ capteurs suffisent, quelles que soient leurs qualités respectives, dès lors que la variance de chacun ne dépasse pas $4$.`,
          skills: ["Taille de l'échantillon", "Inéquation", "Bienaymé-Tchebychev"],
        },
        {
          id: "11",
          label: "4.",
          prompt: r`Pour $n\geqslant 2$, dans quel cas le majorant $\dfrac{4}{n}$ de $V(M_n)$ est-il atteint, c'est-à-dire $V(M_n)=\dfrac{4}{n}$ ?`,
          options: [
            r`Lorsque tous les capteurs ont la même variance égale à $4$ : $\sigma_i^2=4$ pour tout $i$.`,
            r`Lorsqu'un seul capteur a une variance égale à $4$ et que tous les autres ont une variance nulle.`,
            r`Lorsque tous les capteurs ont la même variance égale à $1$ : $\sigma_i^2=1$ pour tout $i$.`,
            r`Le majorant $\dfrac{4}{n}$ n'est jamais atteint.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`D'après la démonstration de la question 1,
$$V(M_n)=\frac{1}{n^2}\left(\sigma_1^2+\cdots+\sigma_n^2\right).$$
L'égalité $V(M_n)=\dfrac{4}{n}$ équivaut donc à
$$\frac{1}{n^2}\left(\sigma_1^2+\cdots+\sigma_n^2\right)=\frac{4}{n}\iff \sigma_1^2+\cdots+\sigma_n^2=4n.$$
Or chaque $\sigma_i^2$ vérifie $\sigma_i^2\leqslant 4$, donc $\sigma_1^2+\cdots+\sigma_n^2\leqslant 4n$, avec égalité si et seulement si chaque terme vaut exactement $4$, c'est-à-dire $\sigma_i^2=4$ pour tout $i$. La proposition 1 (indice 0) est correcte.

Examinons les autres :
- si un seul capteur a une variance égale à $4$ et tous les autres une variance nulle, alors $V(M_n)=\dfrac{4}{n^2}$, qui est strictement inférieur à $\dfrac{4}{n}$ pour $n\geqslant 2$ ;
- si tous les capteurs ont une variance égale à $1$, alors $V(M_n)=\dfrac{1}{n^2}\times n=\dfrac{1}{n}\neq\dfrac{4}{n}$ ;
- le majorant est donc bien atteint dans le premier cas.

La bonne réponse est la proposition 1 (indice 0).`,
          skills: ["Cas d'égalité", "Variance", "Majoration"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Pour aller plus loin : événements rares",
      statement: r`Un laboratoire contrôle la fabrication de disques optiques en très grande série. Chaque disque présente un défaut avec la probabilité $p$, indépendamment des autres disques, et l'on sait seulement que $p\leqslant 0{,}01$. On prélève $n$ disques au hasard, ce que l'on assimile à un tirage avec remise, et l'on note $F_n$ la fréquence des disques défectueux dans le prélèvement. On sait que
$$E(F_n)=p,\qquad V(F_n)=\frac{p(1-p)}{n},$$
et l'on cherche $n$ tel que
$$P\left(\left|F_n-p\right|\geqslant 0{,}005\right)\leqslant 0{,}05.$$
La difficulté est que $p$ est inconnu, mais contrairement à l'exercice 2, on dispose de l'information $p\leqslant 0{,}01$ : le défaut est un événement rare.`,
      questions: [
        {
          id: "12",
          label: "1.",
          prompt: r`Montrer que pour tout $p\in[0\,;\,0{,}01]$, on a $p(1-p)\leqslant 0{,}0099$, puis en déduire une expression, en fonction de $n$, d'un majorant de $P\left(\left|F_n-p\right|\geqslant 0{,}005\right)$ valable pour tout $p\in[0\,;\,0{,}01]$. (Utiliser la variable $n$.)`,
          answer: { type: "expression", expected: "396/n", variable: "n" },
          points: 1.25,
          solution: r`Commençons par majorer $p(1-p)$ sur $[0\,;\,0{,}01]$. Pour tous réels $a$ et $b$ tels que $0\leqslant a<b\leqslant\dfrac12$,
$$b(1-b)-a(1-a)=(b-a)-(b^2-a^2)=(b-a)\big(1-(a+b)\big)\geqslant 0,$$
car $b-a>0$ et $a+b<b+b\leqslant 1$. La fonction $p\mapsto p(1-p)$ est donc croissante sur $\left[0\,;\,\dfrac12\right]$. Comme $[0\,;\,0{,}01]\subset\left[0\,;\,\dfrac12\right]$, elle y atteint son maximum en $p=0{,}01$ :
$$p(1-p)\leqslant 0{,}01\times(1-0{,}01)=0{,}01\times 0{,}99=0{,}0099\qquad\text{pour tout }p\in[0\,;\,0{,}01].$$
On peut aussi écrire $p(1-p)=\dfrac14-\left(p-\dfrac12\right)^2$ et vérifier que $\dfrac14-\left(\dfrac{99}{200}\right)^2=0{,}0099$.

L'inégalité de concentration appliquée à $F_n$ avec $\delta=0{,}005$ donne, pour tout $n\geqslant 1$ et tout $p\in[0\,;\,0{,}01]$,
$$P\left(\left|F_n-p\right|\geqslant 0{,}005\right)\leqslant\frac{p(1-p)}{n\times 0{,}005^2}=\frac{p(1-p)}{0{,}000025\,n}\leqslant\frac{0{,}0099}{0{,}000025\,n}.$$
Or
$$\frac{0{,}0099}{0{,}000025}=\frac{9\,900}{25}=396.$$
Ainsi, pour tout $p\in[0\,;\,0{,}01]$,
$$P\left(\left|F_n-p\right|\geqslant 0{,}005\right)\leqslant\frac{396}{n}.$$
L'expression demandée est donc $\dfrac{396}{n}$ (soit 396/n).`,
          skills: ["Majoration", "Événements rares", "Inégalité de concentration"],
        },
        {
          id: "13",
          label: "2.",
          prompt: r`En déduire le plus petit entier naturel $n$ tel que $\dfrac{396}{n}\leqslant 0{,}05$. Donner cet entier.`,
          answer: { type: "numeric", value: 7920, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la question 1, pour tout entier $n\geqslant 1$ et tout $p\in[0\,;\,0{,}01]$,
$$P\left(\left|F_n-p\right|\geqslant 0{,}005\right)\leqslant\frac{396}{n}.$$
Il suffit donc de choisir $n$ tel que
$$\frac{396}{n}\leqslant 0{,}05=\frac{1}{20}.$$
Comme $n>0$, cette inéquation équivaut à
$$396\times 20\leqslant n,\qquad\text{c'est-à-dire}\qquad n\geqslant 7\,920.$$
Le plus petit entier naturel qui convient est donc
$$n=7\,920.$$
Vérifions : pour $n=7\,920$, le majorant vaut $\dfrac{396}{7\,920}=0{,}05$ exactement, donc $P\left(\left|F_n-p\right|\geqslant 0{,}005\right)\leqslant 0{,}05$ pour tout $p\in[0\,;\,0{,}01]$. Pour $n=7\,919$, le majorant vaut $\dfrac{396}{7\,919}\approx 0{,}050006>0{,}05$. Ainsi, en tenant compte de l'information $p\leqslant 0{,}01$, $7\,920$ disques suffisent à garantir le risque demandé.`,
          skills: ["Taille de l'échantillon", "Inéquation", "Événements rares"],
        },
        {
          id: "14",
          label: "4. Pour aller plus loin.",
          prompt: r`Pour aller plus loin : sans utiliser l'information $p\leqslant 0{,}01$, la majoration universelle $p(1-p)\leqslant\dfrac14$ conduirait à une taille minimale $n_u$ telle que $\dfrac{1}{4n_u\times 0{,}005^2}\leqslant 0{,}05$. Quel est le rapport $\dfrac{n_u}{7\,920}$ ?`,
          options: [
            r`$25$ exactement.`,
            r`$\dfrac{2\,500}{99}\approx 25{,}25$.`,
            r`$4$ exactement.`,
            r`$\dfrac{99}{2\,500}\approx 0{,}04$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.25,
          solution: r`Calculons d'abord $n_u$. Avec la majoration universelle $p(1-p)\leqslant\dfrac14$, l'inégalité de concentration donne
$$P\left(\left|F_n-p\right|\geqslant 0{,}005\right)\leqslant\frac{1}{4n\times 0{,}005^2}=\frac{1}{4n\times 0{,}000025}=\frac{1}{0{,}0001\,n}=\frac{10\,000}{n}.$$
Il faut donc que $\dfrac{10\,000}{n}\leqslant 0{,}05$, soit
$$n\geqslant\frac{10\,000}{0{,}05}=200\,000.$$
Ainsi $n_u=200\,000$. Le rapport demandé vaut
$$\frac{n_u}{7\,920}=\frac{200\,000}{7\,920}=\frac{20\,000}{792}=\frac{2\,500}{99}\approx 25{,}2525.$$
En effet, en divisant numérateur et dénominateur par $80$, on obtient $\dfrac{200\,000}{7\,920}=\dfrac{2\,500}{99}$, fraction irréductible car $99=9\times 11$ ne divise pas $2\,500$.

La bonne réponse est donc la proposition 2 (indice 1) : $\dfrac{2\,500}{99}\approx 25{,}25$.

Analysons les autres propositions :
- $25$ exactement est faux : le rapport exact est $\dfrac{2\,500}{99}$, qui n'est pas un entier (il vaut environ $25{,}25$) ;
- $4$ exactement est faux : le facteur $4$ correspondrait à une division du seul $1/4$ par $p(1-p)$, et encore $1/4$ divisé par $0{,}0099$ vaut environ $25{,}25$ et non $4$ ;
- $\dfrac{99}{2\,500}\approx 0{,}04$ est l'inverse du rapport cherché.

On retiendra que l'information « le défaut est rare » ($p\leqslant 0{,}01$) divise par plus de $25$ la taille d'échantillon nécessaire, car le majorant de la variance $p(1-p)$ passe de $\dfrac14=0{,}25$ à $0{,}0099$.`,
          skills: ["Événements rares", "Majoration universelle", "Comparaison"],
        },
      ],
    },
  ],
};

export default exam;
