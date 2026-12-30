import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-concentration (Concentration et loi des grands nombres). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-variables-aleatoires-p10-s6": [
    { title: r`Appliquer Markov avec $E(X)=6$ et $a=10$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=6$. Que vaut le majorant $\frac{E(X)}{a}$ donné par l'inégalité de Markov pour $P(X\ge 10)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 1 },
    { title: r`Hypothèse de positivité de l'inégalité de Markov`, prompt: r`Vrai ou faux : l'inégalité de Markov $P(X\ge a)\le\frac{E(X)}{a}$ s'applique à toute variable aléatoire $X$, même si elle prend des valeurs négatives.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Appliquer Markov avec $E(X)=12$ et $a=20$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=12$. Que vaut le majorant de Markov pour $P(X\ge 20)$ ?`, type: "qcm", options: [r`$0,4$`, r`$0,6$`, r`$0,8$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Appliquer Markov avec $E(X)=5$ et $a=25$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=5$. Que vaut le majorant $\frac{E(X)}{a}$ donné par l'inégalité de Markov pour $P(X\ge 25)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Expression du majorant de Markov`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles et $a>0$. Par quelle quantité l'inégalité de Markov majore-t-elle $P(X\ge a)$ ?`, type: "qcm", options: [r`$\frac{a}{E(X)}$`, r`$E(X)\times a$`, r`$\frac{E(X)}{a}$`, r`$1-\frac{E(X)}{a}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Appliquer Markov avec $E(X)=21$ et $a=30$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=21$. Que vaut le majorant de Markov pour $P(X\ge 30)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 2 },
    { title: r`Cas d'une espérance nulle`, prompt: r`Vrai ou faux : si $X$ est une variable aléatoire à valeurs positives ou nulles telle que $E(X)=0$, alors $P(X\ge a)=0$ pour tout $a>0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Plus petit $a$ pour un majorant $\le 0,25$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=15$. Quelle est la plus petite valeur de $a>0$ telle que le majorant de Markov de $P(X\ge a)$ soit inférieur ou égal à $0,25$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 2 },
    { title: r`Propriétés vraies de l'inégalité de Markov`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité de Markov s'applique aux variables qui prennent des valeurs positives ou nulles.`, r`Pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$.`, r`Le majorant $\frac{E(X)}{a}$ peut dépasser $1$, auquel cas il n'apporte rien par rapport à l'inégalité triviale $P(X\ge a)\le 1$.`, r`L'inégalité de Markov s'applique à toute variable aléatoire sans condition de signe.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Appliquer Markov avec $E(X)=4$ et $a=5$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=4$. Que vaut le majorant de Markov pour $P(X\ge 5)$ ?`, type: "qcm", options: [r`$0,2$`, r`$0,5$`, r`$1,25$`, r`$0,8$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Majorer la probabilité de dépasser $20$ défauts`, prompt: r`Une usine produit en moyenne $12$ défauts par jour. On note $X$ le nombre de défauts produits un jour donné, variable à valeurs positives ou nulles d'espérance $12$. Donner le majorant de Markov de $P(X\ge 20)$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Inégalité de Markov pour une loi binomiale`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale de paramètres $n$ et $p$, alors pour tout $a>0$, $P(X\ge a)\le\frac{np}{a}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Plus petit $a$ pour un majorant $\le 0,05$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=10$. Quelle est la plus petite valeur de $a>0$ telle que le majorant de Markov de $P(X\ge a)$ soit inférieur ou égal à $0,05$ ?`, type: "numeric", answer: { type: "numeric", value: 200 }, difficulty: 4 },
    { title: r`Affirmations vraies sur l'inégalité de Markov`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $X\ge 0$ et $a>0$, alors $P(X\ge a)\le\frac{E(X)}{a}$.`, r`Si $X\ge 0$ et $E(X)=50$, alors $P(X\ge 200)\le 0,25$.`, r`L'inégalité de Markov s'applique telle quelle à la variable $X-E(X)$ sans hypothèse supplémentaire.`, r`Si $X\ge 0$ et $E(X)=4$, alors $P(X\ge 8)\le 0,5$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Comparer la borne de Markov à la valeur exacte`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=30$. Quelle inégalité peut-on affirmer pour $P(X\ge 50)$ ?`, type: "qcm", options: [r`$P(X\ge 50)\le 0,6$`, r`$P(X\ge 50)\ge 0,6$`, r`$P(X\ge 50)\le 0,4$`, r`$P(X\ge 50)=0,6$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Majorant de Markov pour une variable à trois valeurs`, prompt: r`Soit $X$ la variable aléatoire qui prend les valeurs $0$, $2$ et $10$ avec les probabilités respectives $0,6$, $0,3$ et $0,1$. Que vaut le majorant de Markov de $P(X\ge 10)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 4 },
    { title: r`Exactitude de l'inégalité de Markov`, prompt: r`Vrai ou faux : l'inégalité de Markov donne toujours la valeur exacte de $P(X\ge a)$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 5 },
    { title: r`Plus petit $a$ pour un majorant $\le 0,05$ avec $E(X)=25$`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=25$. Quelle est la plus petite valeur de $a>0$ telle que l'inégalité de Markov garantisse $P(X\ge a)\le 0,05$ ?`, type: "numeric", answer: { type: "numeric", value: 500 }, difficulty: 5 },
    { title: r`Condition sur $a$ pour un majorant borné`, prompt: r`Soit $X$ une variable aléatoire à valeurs positives ou nulles telle que $E(X)=6$. Pour quelles valeurs de $a>0$ le majorant de Markov de $P(X\ge a)$ est-il inférieur ou égal à $0,3$ ?`, type: "qcm", options: [r`$a\le 20$`, r`$a\ge 0,05$`, r`$a\ge 20$`, r`$a\le 0,3$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur l'inégalité de Markov`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité de Markov exige que $X$ prenne des valeurs positives ou nulles.`, r`Pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$.`, r`Si $X$ suit la loi binomiale de paramètres $n=100$ et $p=0,5$, alors $P(X\ge 80)\le 0,625$.`, r`Si $X\ge 0$ et $E(X)=8$, alors l'inégalité de Markov donne $P(X\ge 2)\le 0,25$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p10-s7": [
    { title: r`Appliquer Tchebychev avec $E(X)=10$, $V(X)=4$ et $\delta=4$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=10$ et $V(X)=4$. Que vaut le majorant $\frac{V(X)}{\delta^2}$ donné par l'inégalité de Bienaymé-Tchebychev pour $P(|X-10|\ge 4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Validité de Tchebychev pour $P(|X-E(X)|\ge\delta)$`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$ d'espérance et de variance finies et tout $\delta>0$, on a $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$, sans condition de signe sur $X$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Appliquer Tchebychev avec $E(X)=50$, $V(X)=16$ et $\delta=8$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=50$ et $V(X)=16$. Que vaut le majorant de Bienaymé-Tchebychev pour $P(|X-50|\ge 8)$ ?`, type: "qcm", options: [r`$1$`, r`$0,5$`, r`$0,25$`, r`$0,0625$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Appliquer Tchebychev avec $E(X)=0$, $V(X)=20$ et $\delta=5$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=0$ et $V(X)=20$. Que vaut le majorant $\frac{V(X)}{\delta^2}$ donné par l'inégalité de Bienaymé-Tchebychev pour $P(|X|\ge 5)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Reconnaître l'inégalité de Bienaymé-Tchebychev`, prompt: r`Pour une variable aléatoire $X$ d'espérance et de variance finies et $\delta>0$, laquelle des inégalités suivantes est l'inégalité de Bienaymé-Tchebychev ?`, type: "qcm", options: [r`$P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta}$`, r`$P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$`, r`$P(|X-E(X)|\ge\delta)\ge\frac{V(X)}{\delta^2}$`, r`$P(|X-E(X)|\le\delta)\le\frac{V(X)}{\delta^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Minorer $P(|X-20|<6)$ avec $V(X)=36$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=20$ et $V(X)=36$. Que vaut la minoration $1-\frac{V(X)}{\delta^2}$ de $P(|X-20|<6)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Forme équivalente de l'inégalité de Tchebychev`, prompt: r`Vrai ou faux : pour tout réel $\delta>0$, on a $P(|X-E(X)|<\delta)\ge 1-\frac{V(X)}{\delta^2}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Appliquer Tchebychev avec $E(X)=10$, $V(X)=5$ et $\delta=5$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=10$ et $V(X)=5$. Que vaut le majorant de Bienaymé-Tchebychev pour $P(|X-10|\ge 5)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Propriétés vraies de l'inégalité de Tchebychev`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité de Bienaymé-Tchebychev s'applique à toute variable d'espérance et de variance finies.`, r`Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.`, r`Pour tout $\delta>0$, $P(|X-E(X)|<\delta)\ge 1-\frac{V(X)}{\delta^2}$.`, r`L'inégalité de Bienaymé-Tchebychev exige que $X$ prenne des valeurs positives ou nulles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Appliquer Tchebychev à une loi binomiale $n=100$, $p=0,5$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=100$ et $p=0,5$. Que vaut le majorant de Bienaymé-Tchebychev pour $P(|X-50|\ge 20)$ ?`, type: "qcm", options: [r`$0,25$`, r`$0,5$`, r`$0,125$`, r`$0,0625$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minorer $P(41\le X\le 59)$ pour $X\sim\mathcal{B}(100\,;\,0,5)$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=100$ et $p=0,5$. En utilisant l'inégalité de Bienaymé-Tchebychev, donner une minoration de $P(41\le X\le 59)$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Démonstration de Tchebychev par Markov`, prompt: r`Vrai ou faux : l'inégalité de Bienaymé-Tchebychev se déduit de l'inégalité de Markov appliquée à la variable $Y=(X-E(X))^2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Minorer $P(38<X<62)$ avec $E(X)=50$ et $V(X)=16$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=50$ et $V(X)=16$. Donner la minoration de $P(38<X<62)$ fournie par l'inégalité de Bienaymé-Tchebychev, arrondie à $10^{-4}$.`, type: "numeric", answer: { type: "numeric", value: 0.8889 }, difficulty: 4 },
    { title: r`Affirmations vraies sur Tchebychev`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité de Bienaymé-Tchebychev s'obtient en appliquant l'inégalité de Markov à $Y=(X-E(X))^2$.`, r`Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.`, r`Pour tout $\delta>0$, $P(|X-E(X)|<\delta)\ge\frac{V(X)}{\delta^2}$.`, r`Si $V(X)=100$ et $\delta=10$, le majorant $\frac{V(X)}{\delta^2}$ vaut $1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Minorer $P(180<X<220)$ pour $X\sim\mathcal{B}(400\,;\,0,5)$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=400$ et $p=0,5$. Que vaut la minoration de $P(180<X<220)$ fournie par l'inégalité de Bienaymé-Tchebychev ?`, type: "qcm", options: [r`$0,75$`, r`$0,25$`, r`$0,5$`, r`$0,9375$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Minorer $P(|X-300|<50)$ pour $X\sim\mathcal{B}(1000\,;\,0,3)$`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale de paramètres $n=1000$ et $p=0,3$. Que vaut la minoration de $P(|X-300|<50)$ fournie par l'inégalité de Bienaymé-Tchebychev ?`, type: "numeric", answer: { type: "numeric", value: 0.916 }, difficulty: 4 },
    { title: r`Minoration de $P(40<X<60)$ pour $X\sim\mathcal{B}(100\,;\,0,5)$`, prompt: r`Vrai ou faux : si $X$ suit la loi binomiale de paramètres $n=100$ et $p=0,5$, alors l'inégalité de Bienaymé-Tchebychev donne $P(40<X<60)\ge 0,75$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Plus petit $\delta$ pour un majorant $\le 0,25$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=10$ et $V(X)=9$. Quelle est la plus petite valeur entière de $\delta>0$ telle que le majorant $\frac{V(X)}{\delta^2}$ de $P(|X-10|\ge\delta)$ soit inférieur ou égal à $0,25$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Plus petit $\delta$ pour un majorant $\le 0,01$`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=100$ et $V(X)=25$. Quelle est la plus petite valeur de $\delta>0$ telle que le majorant $\frac{V(X)}{\delta^2}$ de $P(|X-100|\ge\delta)$ soit inférieur ou égal à $0,01$ ?`, type: "qcm", options: [r`$5$`, r`$25$`, r`$50$`, r`$2500$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur l'inégalité de Bienaymé-Tchebychev`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité de Bienaymé-Tchebychev est une conséquence de l'inégalité de Markov appliquée à $(X-E(X))^2$.`, r`Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.`, r`Si $V(X)=9$ et $\delta=3$, alors $P(|X-E(X)|\ge 3)\le 1$, ce qui n'apporte aucune information.`, r`L'inégalité de Bienaymé-Tchebychev donne une minoration de $P(|X-E(X)|\ge\delta)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p10-s8": [
    { title: r`Espérance de la fréquence $F_n$ pour $p=0,4$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$ la fréquence des succès. Pour $p=0,4$, que vaut $E(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Espérance de $F_n$ pour tout $n$ et tout $p$`, prompt: r`Vrai ou faux : pour tout entier $n\ge 1$ et tout $p\in[0;1]$, si $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, alors $E(F_n)=p$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Variance de $F_n$ pour $p=0,5$ et $n=100$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$ et $n=100$, que vaut $V(F_n)$ ?`, type: "qcm", options: [r`$0,25$`, r`$0,0025$`, r`$0,025$`, r`$25$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Variance de $F_n$ pour $p=0,3$ et $n=50$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,3$ et $n=50$, que vaut $V(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0042 }, difficulty: 1 },
    { title: r`Formule de la variance de $F_n$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. À quoi est égale $V(F_n)$ ?`, type: "qcm", options: [r`$\frac{p(1-p)}{n^2}$`, r`$np(1-p)$`, r`$\frac{p(1-p)}{n}$`, r`$\frac{p^2}{n}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majorant de Tchebychev pour $p=0,5$, $n=200$, $\varepsilon=0,1$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$, $n=200$ et $\varepsilon=0,1$, que vaut le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 2 },
    { title: r`Limite du majorant de Tchebychev`, prompt: r`Vrai ou faux : pour $p\in[0;1]$ et $\varepsilon>0$ fixés, la quantité $\frac{p(1-p)}{n\varepsilon^2}$ tend vers $0$ lorsque $n$ tend vers $+\infty$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Majorant de Tchebychev pour $p=0,2$, $n=500$, $\varepsilon=0,05$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,2$, $n=500$ et $\varepsilon=0,05$, que vaut le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.128 }, difficulty: 2 },
    { title: r`Propriétés vraies de la fréquence $F_n$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$E(F_n)=p$ pour tout $n\ge 1$.`, r`$V(F_n)=\frac{p(1-p)}{n}$ pour tout $n\ge 1$.`, r`Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)$ tend vers $0$ quand $n$ tend vers $+\infty$.`, r`$V(F_n)$ tend vers $p(1-p)$ quand $n$ tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Majorant de Tchebychev pour $p=0,5$, $n=400$, $\varepsilon=0,1$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$, $n=400$ et $\varepsilon=0,1$, que vaut le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ ?`, type: "qcm", options: [r`$0,25$`, r`$0,1$`, r`$0,025$`, r`$0,0625$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus petit $n$ pour un majorant $\le 0,05$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$ et $\varepsilon=0,1$, quelle est la plus petite valeur de $n$ telle que le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ soit inférieur ou égal à $0,05$ ?`, type: "numeric", answer: { type: "numeric", value: 500 }, difficulty: 3 },
    { title: r`Inégalité de Tchebychev pour la fréquence $F_n$`, prompt: r`Vrai ou faux : si $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, alors l'inégalité de Bienaymé-Tchebychev donne $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$ pour tout $\varepsilon>0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Plus petit $n$ pour un majorant $\le 0,01$ avec $p=0,4$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,4$ et $\varepsilon=0,05$, quelle est la plus petite valeur de $n$ telle que le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ soit inférieur ou égal à $0,01$ ?`, type: "numeric", answer: { type: "numeric", value: 9600 }, difficulty: 4 },
    { title: r`Propriétés de la loi faible des grands nombres`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$V(F_n)=\frac{p(1-p)}{n}$`, r`Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$.`, r`$V(F_n)$ tend vers $0$ quand $n$ tend vers $+\infty$.`, r`La loi faible des grands nombres affirme que $F_n=p$ pour tout $n$ assez grand.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Plus petit $n$ pour $p=0,5$, $\varepsilon=0,02$ et un majorant $\le 0,05$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$ et $\varepsilon=0,02$, quelle est la plus petite valeur de $n$ telle que le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ soit inférieur ou égal à $0,05$ ?`, type: "qcm", options: [r`$12500$`, r`$1250$`, r`$625$`, r`$25000$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Plus petit $n$ pour $p=0,3$, $\varepsilon=0,1$ et un majorant $\le 0,01$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,3$ et $\varepsilon=0,1$, quelle est la plus petite valeur de $n$ telle que le majorant $\frac{p(1-p)}{n\varepsilon^2}$ de $P(|F_n-p|\ge\varepsilon)$ soit inférieur ou égal à $0,01$ ?`, type: "numeric", answer: { type: "numeric", value: 2100 }, difficulty: 4 },
    { title: r`Stabilisation des fréquences`, prompt: r`Vrai ou faux : si $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, la loi faible des grands nombres justifie que la fréquence observée $F_n$ se stabilise autour de $p$ quand $n$ augmente.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Limite de $n\,V(F_n)$ pour $p=0,4$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,4$, que vaut $\lim_{n\to+\infty} n\,V(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.24 }, difficulty: 5 },
    { title: r`Inégalité obtenue pour $p=0,5$, $n=10000$, $\varepsilon=0,02$`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $p=0,5$, $n=10000$ et $\varepsilon=0,02$, quelle inégalité obtient-on par l'inégalité de Bienaymé-Tchebychev ?`, type: "qcm", options: [r`$P(|F_n-0,5|\ge 0,02)\ge 0,0625$`, r`$P(|F_n-0,5|\le 0,02)\le 0,0625$`, r`$P(|F_n-0,5|\ge 0,02)\le 0,0625$`, r`$P(|F_n-0,5|\ge 0,02)\le 0,9375$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Synthèse sur la loi faible des grands nombres`, prompt: r`Soit $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)$ tend vers $0$ quand $n$ tend vers $+\infty$.`, r`Cette convergence s'obtient en appliquant l'inégalité de Bienaymé-Tchebychev à $F_n$.`, r`Pour $p=0,5$ et $\varepsilon=0,1$, il suffit que $n\ge 2500$ pour que le majorant $\frac{p(1-p)}{n\varepsilon^2}$ soit inférieur ou égal à $0,001$.`, r`$E(F_n)=p$ pour tout $n\ge 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-concentration-moyenne-s0": [
    { title: r`Espérance de la moyenne d'échantillon`, prompt: r`Soit $X_1,\dots,X_n$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu$ et de variance $\sigma^2$. On pose $M_n=\dfrac{X_1+\cdots+X_n}{n}$. Quelle est la valeur de $E(M_n)$ ?`, type: "qcm", options: [r`$\mu$`, r`$n\mu$`, r`$\dfrac{\mu}{n}$`, r`$\dfrac{\sigma^2}{n}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance de la moyenne pour mu = 10`, prompt: r`Soit $X_1,\dots,X_{50}$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu=10$ et de variance $\sigma^2=4$. Quelle est la valeur de $E(M_{50})$ où $M_{50}=\dfrac{X_1+\cdots+X_{50}}{50}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Variance de la fréquence empirique pour p = 0,3`, prompt: r`Soit $F_{100}$ la fréquence empirique de succès dans un échantillon de taille $100$ d'une loi de Bernoulli de paramètre $p=0{,}3$. Quelle est la valeur de $V(F_{100})$ ?`, type: "short", answer: { type: "short", accepted: ["0.0021"] }, difficulty: 1 },
    { title: r`Variance de la moyenne pour sigma^2 = 16`, prompt: r`Soit $X_1,\dots,X_n$ des variables aléatoires indépendantes et de même loi, de variance $\sigma^2=16$. Exprimer $V(M_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "16/n", variable: "n" }, difficulty: 1 },
    { title: r`Écart type de la moyenne d'échantillon`, prompt: r`Soit $X_1,\dots,X_n$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu$ et de variance $\sigma^2$. Quelle est l'expression de l'écart type $\sigma(M_n)$ ?`, type: "qcm", options: [r`$\dfrac{\sigma}{n}$`, r`$\dfrac{\sigma}{\sqrt{n}}$`, r`$\dfrac{\sigma^2}{n}$`, r`$\dfrac{\sigma^2}{\sqrt{n}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Variance de la moyenne de 100 lancers de dé`, prompt: r`On lance $100$ fois un dé équilibré et on note $M_{100}$ la moyenne des résultats obtenus. Sachant que la variance d'un lancer vaut $\dfrac{35}{12}$, quelle est la valeur de $V(M_{100})$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0292, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Espérance et variance de la moyenne`, prompt: r`Soit $X_1,\dots,X_n$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu$ et de variance $\sigma^2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La linéarité de l'espérance donne $E(M_n)=\mu$ sans utiliser l'indépendance.`, r`L'additivité des variances utilisée pour $V(M_n)$ exige l'indépendance des $X_i$.`, r`$V(M_n)=\dfrac{\sigma^2}{n}$.`, r`$\sigma(M_n)=\dfrac{\sigma^2}{n}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Variance d'une fréquence empirique pour p = 0,2`, prompt: r`Soit $F_n$ la fréquence empirique de succès dans un échantillon de taille $n$ d'une loi de Bernoulli de paramètre $p=0{,}2$. Exprimer $V(F_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4/(25*n)", variable: "n" }, difficulty: 2 },
    { title: r`Diviser l'écart type de la moyenne par 2`, prompt: r`Pour diviser l'écart type $\sigma(M_n)$ par $2$, par quel nombre faut-il multiplier la taille $n$ de l'échantillon ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$\sqrt{2}$`, r`$8$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Écart type de la moyenne de 100 lancers de dé`, prompt: r`On lance $100$ fois un dé équilibré et on note $M_{100}$ la moyenne des résultats. Quelle est la valeur de $\sigma(M_{100})$, arrondie à $10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.171, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Écart type de la moyenne pour n = 25`, prompt: r`Soit $X_1,\dots,X_{25}$ des variables aléatoires indépendantes et de même loi, d'espérance $4$ et de variance $9$. Quelle est la valeur de $\sigma(M_{25})$ ?`, type: "short", answer: { type: "short", accepted: ["0.6"] }, difficulty: 3 },
    { title: r`Propriétés de la fréquence empirique`, prompt: r`Soit $X_1,\dots,X_n$ des variables aléatoires indépendantes de loi de Bernoulli de paramètre $p$ et $F_n=\dfrac{X_1+\cdots+X_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(F_n)=p$.`, r`$V(F_n)=\dfrac{p(1-p)}{n}$.`, r`$M_n$ est la fréquence empirique $F_n$.`, r`Pour diviser $\sigma(M_n)$ par $3$, il faut multiplier $n$ par $3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Écart type de la moyenne pour n = 25 et sigma = 10`, prompt: r`Soit $X_1,\dots,X_{25}$ des variables aléatoires indépendantes et de même loi, de variance $\sigma^2=100$. Quelle est la valeur de $\sigma(M_{25})$ ?`, type: "qcm", options: [r`$10$`, r`$0{,}4$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Variance de la moyenne pour n = 400 et sigma^2 = 25`, prompt: r`Soit $X_1,\dots,X_{400}$ des variables aléatoires indépendantes et de même loi, de variance $\sigma^2=25$. Quelle est la valeur de $V(M_{400})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 4 },
    { title: r`Écart type de la moyenne pour sigma^2 = 16`, prompt: r`Soit $X_1,\dots,X_n$ des variables aléatoires indépendantes et de même loi, de variance $\sigma^2=16$. Exprimer $\sigma(M_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4/sqrt(n)", variable: "n" }, difficulty: 4 },
    { title: r`Variance sans indépendance et pièges`, prompt: r`À propos de la variance de la moyenne d'échantillon, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $X_2=X_1$, alors $M_2=X_1$ et $V(M_2)=\sigma^2$.`, r`Pour des variables indépendantes, $V(M_n)=\dfrac{\sigma^2}{n}=\dfrac{1}{n^2}\times n\sigma^2$.`, r`$\sigma(M_n)$ diminue quand $n$ augmente.`, r`On peut écrire $V(M_n)=\dfrac{\sigma^2}{n^2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Écart type de la moyenne pour n = 16`, prompt: r`Soit $X_1,\dots,X_{16}$ des variables aléatoires indépendantes et de même loi, d'espérance $20$ et de variance $\sigma^2=36$. Quelle est la valeur de $\sigma(M_{16})$ ?`, type: "qcm", options: [r`$6$`, r`$2{,}25$`, r`$0{,}375$`, r`$1{,}5$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Taille pour diviser l'écart type par 5`, prompt: r`Pour diviser l'écart type $\sigma(M_n)$ par $5$, par quel nombre faut-il multiplier la taille $n$ de l'échantillon ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 5 },
    { title: r`Écart type de la moyenne de 400 lancers de dé`, prompt: r`On lance $400$ fois un dé équilibré et on note $M_{400}$ la moyenne des résultats. Quelle est la valeur de $\sigma(M_{400})$, arrondie à $10^{-3}$ ?`, type: "qcm", options: [r`$0{,}085$`, r`$0{,}171$`, r`$0{,}029$`, r`$0{,}121$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Variance d'une fréquence empirique pour p = 1/4`, prompt: r`Soit $F_n$ la fréquence empirique de succès dans un échantillon de taille $n$ d'une loi de Bernoulli de paramètre $p=\dfrac{1}{4}$. Exprimer $V(F_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3/(16*n)", variable: "n" }, difficulty: 6 },
  ],
  "tle-concentration-moyenne-s1": [
    { title: r`Énoncé de l'inégalité de concentration`, prompt: r`Soit $X_1,\dots,X_n$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu$ et de variance $\sigma^2$, et $M_n=\dfrac{X_1+\cdots+X_n}{n}$. Pour tout $\delta>0$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta^2}$`, r`$P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta}$`, r`$P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma}{n\delta^2}$`, r`$P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{n\delta^2}{\sigma^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Majoration pour mu = 5, sigma^2 = 9, n = 100`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n=100$ de variables indépendantes et de même loi, d'espérance $\mu=5$ et de variance $\sigma^2=9$. Quelle est la majoration de $P(\lvert M_{100}-5\rvert\ge1)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.09 }, difficulty: 1 },
    { title: r`Majoration pour sigma^2 = 4, n = 25, delta = 0,5`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n=25$ de variables indépendantes et de même loi, d'espérance $\mu=0$ et de variance $\sigma^2=4$. Quelle est la majoration de $P(\lvert M_{25}\rvert\ge0{,}5)$ donnée par l'inégalité de concentration ?`, type: "short", answer: { type: "short", accepted: ["0.64"] }, difficulty: 1 },
    { title: r`Majoration en fonction de n pour sigma^2 = 12 et delta = 2`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, de variance $\sigma^2=12$. Exprimer en fonction de $n$ la majoration de $P(\lvert M_n-\mu\rvert\ge2)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "3/n", variable: "n" }, difficulty: 1 },
    { title: r`Inégalité de Tchebychev appliquée à M_n`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$, d'espérance $\mu$ et de variance $V(M_n)$. Quelle inégalité obtient-on en appliquant l'inégalité de Bienaymé-Tchebychev à $M_n$ ?`, type: "qcm", options: [r`$P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{V(M_n)}{\delta}$`, r`$P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{V(M_n)}{\delta^2}$`, r`$P(\lvert M_n-\mu\rvert\ge\delta)\ge\dfrac{V(M_n)}{\delta^2}$`, r`$P(\lvert M_n-\mu\rvert\le\delta)\le\dfrac{V(M_n)}{\delta^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Majoration pour le dé équilibré avec n = 200`, prompt: r`On lance $200$ fois un dé équilibré et on note $M_{200}$ la moyenne des résultats. Sachant que $\mu=3{,}5$ et $\sigma^2=\dfrac{35}{12}$, quelle est la majoration de $P(\lvert M_{200}-3{,}5\rvert\ge0{,}5)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0583, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Propriétés de l'inégalité de concentration`, prompt: r`À propos de l'inégalité de concentration $P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta^2}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle ne suppose aucune hypothèse de loi normale.`, r`Pour $\delta$ fixé, le majorant $\dfrac{\sigma^2}{n\delta^2}$ tend vers $0$ quand $n\to+\infty$.`, r`Doubler $\delta$ divise le majorant par $4$.`, r`Elle donne la valeur exacte de $P(\lvert M_n-\mu\rvert\ge\delta)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Majoration en fonction de n pour sigma^2 = 1/4 et delta = 1/4`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, de variance $\sigma^2=\dfrac{1}{4}$. Exprimer en fonction de $n$ la majoration de $P(\lvert M_n-\mu\rvert\ge\frac{1}{4})$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "4/n", variable: "n" }, difficulty: 2 },
    { title: r`Valeur exacte du majorant pour le dé avec n = 200`, prompt: r`On lance $200$ fois un dé équilibré et on note $M_{200}$ la moyenne des résultats. Quelle est la valeur exacte du majorant $\dfrac{\sigma^2}{n\delta^2}$ pour $\delta=0{,}5$ ?`, type: "qcm", options: [r`$\dfrac{7}{60}$`, r`$\dfrac{7}{12}$`, r`$\dfrac{7}{120}$`, r`$\dfrac{35}{12}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Majoration pour mu = 10, sigma^2 = 16, n = 400`, prompt: r`Soit $M_{400}$ la moyenne d'un échantillon de taille $400$ de variables indépendantes et de même loi, d'espérance $\mu=10$ et de variance $\sigma^2=16$. Quelle est la majoration de $P(\lvert M_{400}-10\rvert\ge0{,}4)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Majoration pour sigma^2 = 8, n = 100, delta = 2`, prompt: r`Soit $M_{100}$ la moyenne d'un échantillon de taille $100$ de variables indépendantes et de même loi, d'espérance $\mu$ et de variance $\sigma^2=8$. Quelle est la majoration de $P(\lvert M_{100}-\mu\rvert\ge2)$ donnée par l'inégalité de concentration ?`, type: "short", answer: { type: "short", accepted: ["0.02"] }, difficulty: 3 },
    { title: r`Concentration et fréquence empirique`, prompt: r`À propos de l'inégalité de concentration, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $M_n$, $P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta^2}$ pour tout $\delta>0$.`, r`Le majorant $\dfrac{\sigma^2}{n\delta^2}$ est souvent très grossier.`, r`Pour une fréquence $F_n$, $P(\lvert F_n-p\rvert\ge\delta)\le\dfrac{p(1-p)}{n\delta^2}$.`, r`L'inégalité de concentration exige que les $X_i$ suivent une loi normale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Majoration pour mu = 20, sigma^2 = 9, n = 100`, prompt: r`Soit $M_{100}$ la moyenne d'un échantillon de taille $100$ de variables indépendantes et de même loi, d'espérance $\mu=20$ et de variance $\sigma^2=9$. Quelle est la majoration de $P(\lvert M_{100}-20\rvert\ge0{,}6)$ donnée par l'inégalité de concentration ?`, type: "qcm", options: [r`$0{,}09$`, r`$0{,}5$`, r`$0{,}025$`, r`$0{,}25$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Majoration pour sigma^2 = 20, n = 500, delta = 0,5`, prompt: r`Soit $M_{500}$ la moyenne d'un échantillon de taille $500$ de variables indépendantes et de même loi, d'espérance $\mu$ et de variance $\sigma^2=20$. Quelle est la majoration de $P(\lvert M_{500}-\mu\rvert\ge0{,}5)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 4 },
    { title: r`Majoration en fonction de n pour sigma^2 = 9 et delta = 3`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, de variance $\sigma^2=9$. Exprimer en fonction de $n$ la majoration de $P(\lvert M_n-\mu\rvert\ge3)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "1/n", variable: "n" }, difficulty: 4 },
    { title: r`Lecture de la majoration pour le dé avec n = 200`, prompt: r`On lance $200$ fois un dé équilibré et on note $M_{200}$ la moyenne des résultats ($\mu=3{,}5$, $\sigma^2=\frac{35}{12}$). Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le majorant de $P(\lvert M_{200}-3{,}5\rvert\ge0{,}5)$ vaut $\dfrac{7}{120}$.`, r`$P(\lvert M_{200}-3{,}5\rvert\ge0{,}5)\le0{,}058$ environ.`, r`La probabilité que la moyenne s'écarte de moins de $0{,}5$ de $3{,}5$ est au moins égale à $1-\dfrac{7}{120}\approx0{,}942$.`, r`On peut en déduire $P(\lvert M_{200}-3{,}5\rvert\ge0{,}5)=\dfrac{7}{120}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Majoration pour une fréquence avec p = 0,4, n = 400`, prompt: r`Soit $F_{400}$ la fréquence empirique de succès dans un échantillon de taille $400$ d'une loi de Bernoulli de paramètre $p=0{,}4$. Quelle est la majoration de $P(\lvert F_{400}-0{,}4\rvert\ge0{,}05)$ donnée par l'inégalité de concentration ?`, type: "qcm", options: [r`$0{,}24$`, r`$0{,}06$`, r`$0{,}48$`, r`$0{,}0024$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Majoration universelle pour une fréquence avec n = 1000`, prompt: r`Soit $F_{1000}$ la fréquence empirique de succès dans un échantillon de taille $1000$ d'une loi de Bernoulli de paramètre $p=\dfrac{1}{2}$. Quelle est la majoration de $P(\lvert F_{1000}-p\rvert\ge0{,}1)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 5 },
    { title: r`Majoration pour le dé avec n = 400 et delta = 0,25`, prompt: r`On lance $400$ fois un dé équilibré et on note $M_{400}$ la moyenne des résultats ($\mu=3{,}5$, $\sigma^2=\frac{35}{12}$). Quelle est la valeur exacte du majorant de $P(\lvert M_{400}-3{,}5\rvert\ge0{,}25)$ donné par l'inégalité de concentration ?`, type: "qcm", options: [r`$\dfrac{7}{120}$`, r`$\dfrac{7}{60}$`, r`$\dfrac{7}{30}$`, r`$\dfrac{35}{12}$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Majoration pour une fréquence avec p = 1/3 et delta = 1/3`, prompt: r`Soit $F_n$ la fréquence empirique de succès dans un échantillon de taille $n$ d'une loi de Bernoulli de paramètre $p=\dfrac{1}{3}$. Exprimer en fonction de $n$ la majoration de $P\left(\lvert F_n-\frac{1}{3}\rvert\ge\frac{1}{3}\right)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "2/n", variable: "n" }, difficulty: 6 },
  ],
  "tle-concentration-moyenne-s2": [
    { title: r`Énoncé de la loi faible des grands nombres`, prompt: r`Soit $X_1,\dots,X_n$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu$ et de variance $\sigma^2$, et $M_n=\dfrac{X_1+\cdots+X_n}{n}$. Pour tout $\delta>0$ fixé, quelle égalité traduit la loi faible des grands nombres ?`, type: "qcm", options: [r`$\lim_{n\to+\infty} P(\lvert M_n-\mu\rvert\ge\delta)=1$, car l'écart devient certain`, r`$\lim_{n\to+\infty} P(\lvert M_n-\mu\rvert\ge\delta)=0$`, r`$\lim_{n\to+\infty} P(\lvert M_n-\mu\rvert\ge\delta)=\delta$`, r`$P(\lvert M_n-\mu\rvert\ge\delta)=0$ pour tout entier $n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Majoration pour la pièce truquée avec n = 400`, prompt: r`Une pièce truquée donne « face » avec la probabilité $p=0{,}3$. On lance $400$ fois la pièce et on note $F_{400}$ la fréquence de « face ». Quelle est la majoration de $P(\lvert F_{400}-0{,}3\rvert\ge0{,}05)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.21 }, difficulty: 1 },
    { title: r`Majoration pour sigma^2 = 4, n = 100, delta = 0,5`, prompt: r`Soit $M_{100}$ la moyenne d'un échantillon de taille $100$ de variables indépendantes et de même loi, d'espérance $\mu$ et de variance $\sigma^2=4$. Quelle est la majoration de $P(\lvert M_{100}-\mu\rvert\ge0{,}5)$ donnée par l'inégalité de concentration ?`, type: "short", answer: { type: "short", accepted: ["0.16"] }, difficulty: 1 },
    { title: r`Majoration en fonction de n pour sigma^2 = 1/4 et delta = 1/2`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, de variance $\sigma^2=\dfrac{1}{4}$. Exprimer en fonction de $n$ la majoration de $P\left(\lvert M_n-\mu\rvert\ge\frac{1}{2}\right)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "1/n", variable: "n" }, difficulty: 1 },
    { title: r`Interprétation de la convergence en probabilité`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, d'espérance $\mu$. Que signifie l'affirmation « $M_n$ converge en probabilité vers $\mu$ » ?`, type: "qcm", options: [r`Pour $n\ge1\,000$, $M_n$ est exactement égale à $\mu$`, r`$M_n$ tend vers $+\infty$ quand $n\to+\infty$`, r`Pour tout $\delta>0$, la probabilité que $M_n$ s'écarte de $\mu$ d'au moins $\delta$ devient arbitrairement petite quand $n\to+\infty$`, r`$M_n$ converge vers $\mu$ pour chaque suite de résultats possible`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Probabilité garantie pour la pièce truquée avec n = 400`, prompt: r`Une pièce truquée donne « face » avec la probabilité $p=0{,}3$. On lance $400$ fois la pièce et on note $F_{400}$ la fréquence de « face ». L'inégalité de concentration donne $P(\lvert F_{400}-0{,}3\rvert\ge0{,}05)\le0{,}21$. Quelle valeur minimale peut-on en déduire pour $P(\lvert F_{400}-0{,}3\rvert<0{,}05)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.79 }, difficulty: 2 },
    { title: r`Portée du majorant de concentration`, prompt: r`À propos de la portée de la majoration $P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta^2}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Le majorant $\dfrac{\sigma^2}{n\delta^2}$ ne dépend de la loi que par sa variance $\sigma^2$.`, r`Le majorant fournit une garantie valable pour toute loi de variance $\sigma^2$.`, r`Le majorant est toujours égal à la probabilité exacte.`, r`Pour $\delta$ fixé, le majorant tend vers $0$ quand $n\to+\infty$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Majoration en fonction de n pour sigma^2 = 2 et delta = 1`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, de variance $\sigma^2=2$. Exprimer en fonction de $n$ la majoration de $P(\lvert M_n-\mu\rvert\ge1)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "2/n", variable: "n" }, difficulty: 2 },
    { title: r`Intervalle de confiance pour la fréquence`, prompt: r`Une pièce truquée donne « face » avec la probabilité $p=0{,}3$. On lance $400$ fois la pièce et on note $F_{400}$ la fréquence de « face ». L'inégalité de concentration montre que $P(\lvert F_{400}-0{,}3\rvert<0{,}05)\ge0{,}79$. Dans quel intervalle la fréquence observée se trouve-t-elle avec une probabilité au moins égale à $0{,}79$ ?`, type: "qcm", options: [r`$]0{,}20\,;\,0{,}40[$`, r`$]0{,}28\,;\,0{,}32[$`, r`$[0{,}2\,;\,0{,}3]$`, r`$]0{,}25\,;\,0{,}35[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Majoration universelle avec p = 0,5, n = 1000, delta = 0,1`, prompt: r`Soit $F_{1000}$ la fréquence empirique de succès dans un échantillon de taille $1\,000$ d'une loi de Bernoulli de paramètre $p=0{,}5$. Quelle est la majoration de $P(\lvert F_{1000}-p\rvert\ge0{,}1)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 3 },
    { title: r`Majoration pour sigma^2 = 9, n = 25, delta = 1`, prompt: r`Soit $M_{25}$ la moyenne d'un échantillon de taille $25$ de variables indépendantes et de même loi, d'espérance $\mu$ et de variance $\sigma^2=9$. Quelle est la majoration de $P(\lvert M_{25}-\mu\rvert\ge1)$ donnée par l'inégalité de concentration ?`, type: "short", answer: { type: "short", accepted: ["0.36"] }, difficulty: 3 },
    { title: r`Signification de la convergence en probabilité`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, d'espérance $\mu$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$M_n$ converge en probabilité vers $\mu$.`, r`Cela ne signifie pas que $M_n$ est exactement égale à $\mu$.`, r`Pour tout $\delta>0$, $P(\lvert M_n-\mu\rvert\ge\delta)$ tend vers $0$ quand $n\to+\infty$.`, r`Cela signifie que $M_n=\mu$ dès que $n\ge1\,000$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Majoration et valeur exacte pour la pièce truquée`, prompt: r`Une pièce truquée donne « face » avec la probabilité $p=0{,}3$. On lance $400$ fois la pièce et on note $F_{400}$ la fréquence de « face ». L'inégalité de concentration donne $P(\lvert F_{400}-0{,}3\rvert\ge0{,}05)\le0{,}21$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La probabilité exacte est très inférieure à $0{,}21$, qui n'est qu'une majoration prudente`, r`La probabilité exacte vaut $0{,}21$`, r`La majoration est fausse car elle est supérieure à la probabilité exacte`, r`La probabilité exacte est supérieure à $0{,}21$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Majoration pour une fréquence avec p = 0,4, n = 500`, prompt: r`Soit $F_{500}$ la fréquence empirique de succès dans un échantillon de taille $500$ d'une loi de Bernoulli de paramètre $p=0{,}4$. Quelle est la majoration de $P(\lvert F_{500}-0{,}4\rvert\ge0{,}05)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.192 }, difficulty: 4 },
    { title: r`Majoration en fonction de n pour p = 0,2 et delta = 0,2`, prompt: r`Soit $F_n$ la fréquence empirique de succès dans un échantillon de taille $n$ d'une loi de Bernoulli de paramètre $p=0{,}2$. Exprimer en fonction de $n$ la majoration de $P(\lvert F_n-0{,}2\rvert\ge0{,}2)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "4/n", variable: "n" }, difficulty: 4 },
    { title: r`Pièges de la majoration de concentration`, prompt: r`À propos de l'inégalité de concentration, quelles affirmations sont vraies ?`, type: "multi", options: [r`Une majoration grossière n'est pas fausse pour autant.`, r`L'inégalité de concentration minore $P(\lvert M_n-\mu\rvert<\delta)$ par $1-\dfrac{\sigma^2}{n\delta^2}$.`, r`Quand $\delta$ augmente, le majorant $\dfrac{\sigma^2}{n\delta^2}$ diminue.`, r`L'inégalité de concentration donne la valeur exacte de $P(\lvert M_n-\mu\rvert\ge\delta)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre minimal de lancers pour p = 0,5, delta = 0,1, alpha = 0,05`, prompt: r`Soit $F_n$ la fréquence empirique de succès dans un échantillon de taille $n$ d'une loi de Bernoulli de paramètre $p=0{,}5$. Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert F_n-0{,}5\rvert\ge0{,}1)\le0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 500 }, difficulty: 5 },
    { title: r`Nombre minimal de lancers pour p = 0,3, delta = 0,05, alpha = 0,05`, prompt: r`Une pièce truquée donne « face » avec la probabilité $p=0{,}3$. Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert F_n-0{,}3\rvert\ge0{,}05)\le0{,}05$ ?`, type: "qcm", options: [r`$840$`, r`$168$`, r`$1\,680$`, r`$420$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Effet de la multiplication de n et delta sur le majorant`, prompt: r`Dans le majorant $\dfrac{\sigma^2}{n\delta^2}$ de l'inégalité de concentration, on multiplie la taille $n$ de l'échantillon par $4$ et l'écart $\delta$ par $2$. Par quel nombre le majorant est-il divisé ?`, type: "qcm", options: [r`$4$`, r`$8$`, r`$2$`, r`$16$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Majoration en fonction de n pour p = 1/4 et delta = 1/4`, prompt: r`Soit $F_n$ la fréquence empirique de succès dans un échantillon de taille $n$ d'une loi de Bernoulli de paramètre $p=\dfrac{1}{4}$. Exprimer en fonction de $n$ la majoration de $P\left(\lvert F_n-\frac{1}{4}\rvert\ge\frac{1}{4}\right)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "3/n", variable: "n" }, difficulty: 6 },
  ],
  "tle-concentration-moyenne-s3": [
    { title: r`Condition suffisante sur la taille de l'échantillon`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, de variance $\sigma^2$. Pour garantir $P(\lvert M_n-\mu\rvert\ge\delta)\le\alpha$, quelle condition suffisante sur $n$ obtient-on avec l'inégalité de concentration ?`, type: "qcm", options: [r`$n\ge\dfrac{\sigma^2}{\alpha\delta}$`, r`$n\ge\dfrac{\sigma}{\alpha\delta^2}$`, r`$n\ge\dfrac{\sigma^2}{\alpha\delta^2}$`, r`$n\ge\dfrac{4}{\alpha\delta^2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Taille minimale pour sigma^2 = 9, alpha = 0,05, delta = 0,3`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, de variance $\sigma^2=9$. Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert M_n-\mu\rvert\ge0{,}3)\le0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 2000 }, difficulty: 1 },
    { title: r`Condition universelle pour delta = 0,1 et alpha = 0,05`, prompt: r`Pour une proportion inconnue $p$, on utilise la condition universelle $n\ge\dfrac{1}{4\alpha\delta^2}$. Quelle valeur minimale de $n$ obtient-on pour $\delta=0{,}1$ et $\alpha=0{,}05$ ?`, type: "short", answer: { type: "short", accepted: ["500"] }, difficulty: 1 },
    { title: r`Condition universelle en fonction du risque a`, prompt: r`Pour une proportion inconnue, on utilise la condition universelle $n\ge\dfrac{1}{4\alpha\delta^2}$. Pour $\delta=0{,}1$ et en notant $a$ le risque $\alpha$, exprimer en fonction de $a$ le second membre de cette condition.`, type: "expression", answer: { type: "expression", expected: "25/a", variable: "a" }, difficulty: 1 },
    { title: r`Origine de la condition universelle pour une proportion`, prompt: r`Pour une proportion inconnue $p$, la condition universelle $n\ge\dfrac{1}{4\alpha\delta^2}$ repose sur quelle inégalité ?`, type: "qcm", options: [r`$p(1-p)\ge\dfrac{1}{4}$ pour tout $p\in[0\,;\,1]$, avec égalité en $p=\frac{1}{2}$ et $p=0$`, r`$p(1-p)\le\dfrac{1}{4}$ pour tout $p\in[0\,;\,1]$, avec égalité en $p=\frac{1}{2}$`, r`$p(1-p)=\dfrac{1}{4}$ pour tout $p\in[0\,;\,1]$`, r`$p(1-p)\le1$ seulement pour $p\in[0{,}5\,;\,1]$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Taille minimale pour p = 0,4, delta = 0,05, alpha = 0,05`, prompt: r`Soit $F_n$ la fréquence empirique de succès dans un échantillon de taille $n$ d'une loi de Bernoulli de paramètre $p=0{,}4$. Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert F_n-0{,}4\rvert\ge0{,}05)\le0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 1920 }, difficulty: 2 },
    { title: r`Conditions suffisantes sur la taille de l'échantillon`, prompt: r`À propos du choix de la taille $n$ d'un échantillon pour garantir $P(\lvert M_n-\mu\rvert\ge\delta)\le\alpha$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Il suffit que $\dfrac{\sigma^2}{n\delta^2}\le\alpha$.`, r`Le plus petit entier $n$ vérifiant cette condition convient.`, r`Pour une proportion inconnue, la condition universelle est $n\ge\dfrac{1}{4\alpha\delta^2}$.`, r`La condition $n\ge\dfrac{\sigma^2}{\alpha\delta^2}$ est nécessaire et suffisante pour que $P(\lvert M_n-\mu\rvert\ge\delta)\le\alpha$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Condition universelle en fonction de la précision d`, prompt: r`Pour une proportion inconnue, on utilise la condition universelle $n\ge\dfrac{1}{4\alpha\delta^2}$ avec un risque $\alpha=0{,}05$. En notant $d$ la précision $\delta$, exprimer en fonction de $d$ le second membre de cette condition.`, type: "expression", answer: { type: "expression", expected: "5/d^2", variable: "d" }, difficulty: 2 },
    { title: r`Taille minimale pour le dé équilibré avec delta = 0,5 et alpha = 0,01`, prompt: r`On lance $n$ fois un dé équilibré et on note $M_n$ la moyenne des résultats ($\mu=3{,}5$, $\sigma^2=\frac{35}{12}$). Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert M_n-3{,}5\rvert\ge0{,}5)\le0{,}01$ ?`, type: "qcm", options: [r`$1\,166$`, r`$117$`, r`$1\,167$`, r`$350$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Condition universelle pour delta = 0,02 et alpha = 0,05`, prompt: r`Pour une proportion inconnue $p$, la condition universelle sur la taille de l'échantillon est $n\ge\dfrac{1}{4\alpha\delta^2}$. Quelle valeur minimale de $n$ obtient-on pour $\delta=0{,}02$ et $\alpha=0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 12500 }, difficulty: 3 },
    { title: r`Taille minimale pour sigma^2 = 12, delta = 0,5, alpha = 0,02`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, de variance $\sigma^2=12$. Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert M_n-\mu\rvert\ge0{,}5)\le0{,}02$ ?`, type: "short", answer: { type: "short", accepted: ["2400"] }, difficulty: 3 },
    { title: r`Pièges du calcul de la variance de la moyenne`, prompt: r`À propos du calcul de la variance de $M_n$ et du choix de la taille de l'échantillon, quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(M_n)=\dfrac{\sigma^2}{n}$ et non $\dfrac{\sigma^2}{n^2}$.`, r`On ne peut pas additionner les variances sans indépendance.`, r`Une majoration ne permet pas de conclure que $M_n$ est constante.`, r`Pour diviser $\delta$ par $2$, il faut multiplier $n$ par $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Condition suffisante mais pas nécessaire`, prompt: r`Pour une proportion $p=0{,}5$ et une précision $\delta=0{,}1$, on veut garantir $P(\lvert F_n-0{,}5\rvert\ge0{,}1)\le0{,}05$. L'inégalité de concentration conduit à la condition $n\ge500$. Que peut-on dire de cette condition ?`, type: "qcm", options: [r`Elle est nécessaire et suffisante`, r`Elle est nécessaire mais pas suffisante`, r`Elle est fausse car la probabilité exacte est supérieure à $0{,}05$`, r`Elle est suffisante mais pas nécessaire : la loi binomiale exacte donne un seuil bien plus petit`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Taille minimale pour le dé équilibré avec delta = 0,25 et alpha = 0,01`, prompt: r`On lance $n$ fois un dé équilibré et on note $M_n$ la moyenne des résultats ($\mu=3{,}5$, $\sigma^2=\frac{35}{12}$). Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert M_n-3{,}5\rvert\ge0{,}25)\le0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 4667 }, difficulty: 4 },
    { title: r`Seuil en fonction du risque a pour sigma^2 = 3 et delta = 0,5`, prompt: r`Soit $M_n$ la moyenne d'un échantillon de taille $n$ de variables indépendantes et de même loi, de variance $\sigma^2=3$. En notant $a$ le risque $\alpha$, exprimer en fonction de $a$ le seuil $\dfrac{\sigma^2}{\alpha\delta^2}$ pour $\delta=0{,}5$.`, type: "expression", answer: { type: "expression", expected: "12/a", variable: "a" }, difficulty: 4 },
    { title: r`Égalité et inégalité dans la condition sur n`, prompt: r`À propos de la condition $n\ge\dfrac{\sigma^2}{\alpha\delta^2}$ et de la majoration universelle pour une proportion, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour une proportion, l'égalité $p(1-p)=\dfrac{1}{4}$ est atteinte en $p=\dfrac{1}{2}$.`, r`Si $p=\dfrac{1}{2}$, la condition universelle coïncide avec la condition $n\ge\dfrac{\sigma^2}{\alpha\delta^2}$.`, r`Si $n\ge\dfrac{\sigma^2}{\alpha\delta^2}$, alors $P(\lvert M_n-\mu\rvert\ge\delta)\le\alpha$.`, r`Si $n=\dfrac{\sigma^2}{\alpha\delta^2}$, alors $P(\lvert M_n-\mu\rvert\ge\delta)=\alpha$ toujours.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Condition universelle pour delta = 0,01 et alpha = 0,05`, prompt: r`Pour une proportion inconnue $p$, la condition universelle sur la taille de l'échantillon est $n\ge\dfrac{1}{4\alpha\delta^2}$. Quelle valeur minimale de $n$ obtient-on pour $\delta=0{,}01$ et $\alpha=0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 50000 }, difficulty: 5 },
    { title: r`Taille minimale pour le dé équilibré avec delta = 0,2 et alpha = 0,05`, prompt: r`On lance $n$ fois un dé équilibré et on note $M_n$ la moyenne des résultats ($\mu=3{,}5$, $\sigma^2=\frac{35}{12}$). Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert M_n-3{,}5\rvert\ge0{,}2)\le0{,}05$ ?`, type: "qcm", options: [r`$1\,458$`, r`$1\,459$`, r`$2\,917$`, r`$1\,167$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Pourquoi la condition de concentration n'est pas nécessaire`, prompt: r`Pour une proportion $p=0{,}5$ et $\delta=0{,}1$, l'inégalité de concentration donne la condition suffisante $n\ge500$ pour que $P(\lvert F_n-0{,}5\rvert\ge0{,}1)\le0{,}05$. Pourquoi cette condition n'est-elle pas nécessaire ?`, type: "qcm", options: [r`Parce que l'inégalité de Tchebychev majore grossièrement la probabilité réelle, si bien que le seuil exact est plus petit`, r`Parce que l'inégalité de concentration est fausse pour les petites valeurs de $n$`, r`Parce que la loi binomiale ne s'applique jamais à une fréquence`, r`Parce que la condition universelle est toujours nécessaire`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Condition universelle en fonction du risque a pour p = 1/2 et delta = 0,05`, prompt: r`Pour une proportion inconnue, on utilise la condition universelle $n\ge\dfrac{1}{4\alpha\delta^2}$. Pour $\delta=0{,}05$ et en notant $a$ le risque $\alpha$, exprimer en fonction de $a$ le second membre de cette condition.`, type: "expression", answer: { type: "expression", expected: "100/a", variable: "a" }, difficulty: 6 },
  ],
  "tle-probabilites-p7-s0": [
    { title: r`Espérance de la fréquence $F_n$`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\dfrac{X_n}{n}$. Que vaut $E(F_n)$ ?`, type: "qcm", options: [r`$np$`, r`$p$`, r`$p(1-p)$`, r`$\dfrac{p}{n}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance de $X_n$`, prompt: r`Soit $X_n\sim\mathcal B(100\,;\,0{,}3)$. Calculer $E(X_n)$.`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 1 },
    { title: r`Variance de la fréquence`, prompt: r`Vrai ou faux : si $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\dfrac{X_n}{n}$, alors $V(F_n)=\dfrac{p(1-p)}{n}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Écart type de $F_n$ pour $n=400$`, prompt: r`Soit $X_n\sim\mathcal B(400\,;\,0{,}5)$ et $F_n=\dfrac{X_n}{n}$. Calculer $\sigma(F_n)$.`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 1 },
    { title: r`Variance de $X_n$`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$. Que vaut $V(X_n)$ ?`, type: "qcm", options: [r`$np$`, r`$p(1-p)$`, r`$np(1-p)$`, r`$n^2p(1-p)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Arrondi de $\sigma(F_n)$ pour $n=250$`, prompt: r`Soit $X_n\sim\mathcal B(250\,;\,0{,}4)$ et $F_n=\dfrac{X_n}{n}$. Donner une valeur approchée à $10^{-3}$ près de $\sigma(F_n)$.`, type: "numeric", answer: { type: "numeric", value: 0.031, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Variance de $F_n$`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\dfrac{X_n}{n}$. Que vaut $V(F_n)$ ?`, type: "qcm", options: [r`$\dfrac{p(1-p)}{n}$`, r`$\dfrac{p(1-p)}{n^2}$`, r`$p(1-p)$`, r`$np(1-p)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variance de $F_n$ pour $n=500$`, prompt: r`Soit $X_n\sim\mathcal B(500\,;\,0{,}62)$ et $F_n=\dfrac{X_n}{n}$. Calculer $V(F_n)$.`, type: "numeric", answer: { type: "numeric", value: 0.0004712 }, difficulty: 2 },
    { title: r`Expression de $\sigma(F_n)$ pour $p=\frac14$`, prompt: r`On suppose $p=\dfrac14$. Donner l'expression de l'écart type $\sigma(F_n)$ de $F_n=\dfrac{X_n}{n}$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "sqrt(3/(16*n))", variable: "n" }, difficulty: 3 },
    { title: r`Propriétés de $F_n$`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\dfrac{X_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(F_n)=p$.`, r`$V(F_n)=\dfrac{p(1-p)}{n}$.`, r`$0\le F_n\le1$.`, r`$V(2F_n)=2V(F_n)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Écart type de $F_n$ pour $n=100$`, prompt: r`Soit $X_n\sim\mathcal B(100\,;\,0{,}2)$ et $F_n=\dfrac{X_n}{n}$. Que vaut $\sigma(F_n)$ ?`, type: "qcm", options: [r`$0{,}16$`, r`$0{,}04$`, r`$0{,}0016$`, r`$0{,}2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Écart type pour $n=10\,000$`, prompt: r`Soit $X_n\sim\mathcal B(10\,000\,;\,0{,}5)$ et $F_n=\dfrac{X_n}{n}$. Calculer $\sigma(F_n)$.`, type: "numeric", answer: { type: "numeric", value: 0.005 }, difficulty: 3 },
    { title: r`Variance de $X_n$ connaissant $E(X_n)$`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,0{,}3)$ telle que $E(X_n)=12$. Calculer $V(X_n)$.`, type: "numeric", answer: { type: "numeric", value: 8.4 }, difficulty: 4 },
    { title: r`Valeurs caractéristiques pour $n=100$`, prompt: r`Soit $X_n\sim\mathcal B(100\,;\,0{,}5)$ et $F_n=\dfrac{X_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(F_n)=0{,}5$.`, r`$\sigma(F_n)=0{,}05$.`, r`$V(X_n)=25$.`, r`$\sigma(X_n)=25$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Effet d'un quadruplement de $n$`, prompt: r`Si l'on multiplie la taille $n$ de l'échantillon par $4$, l'écart type $\sigma(F_n)$ est :`, type: "qcm", options: [r`divisé par $2$`, r`divisé par $4$`, r`multiplié par $2$`, r`multiplié par $4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Retrouver $n$ connaissant $\sigma(F_n)$`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,0{,}5)$ et $F_n=\dfrac{X_n}{n}$ telle que $\sigma(F_n)=0{,}02$. Calculer $n$.`, type: "numeric", answer: { type: "numeric", value: 625 }, difficulty: 4 },
    { title: r`Variance maximale`, prompt: r`Pour $n$ fixé, pour quelle valeur de $p\in\,]0\,;\,1[$ la variance $V(F_n)$ est-elle maximale ?`, type: "qcm", options: [r`$p=0$`, r`$p=\dfrac12$`, r`$p=1$`, r`$p=\dfrac1n$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Arrondi de $\sigma(F_n)$ pour $n=144$`, prompt: r`Soit $X_n\sim\mathcal B\left(144\,;\,\dfrac13\right)$ et $F_n=\dfrac{X_n}{n}$. Donner une valeur approchée à $10^{-3}$ près de $\sigma(F_n)$.`, type: "numeric", answer: { type: "numeric", value: 0.039, tolerance: 0.0005 }, difficulty: 5 },
    { title: r`Caractéristiques de $X_n$ et $F_n$`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\dfrac{X_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(X_n)=np$.`, r`$\sigma(X_n)=\sqrt{np(1-p)}$.`, r`$F_n$ prend ses valeurs dans $\left\{0\,;\,\dfrac1n\,;\,\dots\,;\,1\right\}$.`, r`$V(F_n)=n\,V(X_n)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Écart type de $X_n$ pour $n=100$`, prompt: r`Soit $X_n\sim\mathcal B(100\,;\,0{,}3)$. Que vaut $\sigma(X_n)$ ?`, type: "qcm", options: [r`$\sqrt{21}$`, r`$21$`, r`$0{,}21$`, r`$2{,}1$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-probabilites-p7-s1": [
    { title: r`Interprétation de la loi des grands nombres`, prompt: r`Que signifie l'égalité $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert\ge\varepsilon\big)=0$ pour tout $\varepsilon>0$ ?`, type: "qcm", options: [r`$F_n$ est égale à $p$ à partir d'un certain rang.`, r`$F_n$ prend toujours la valeur $p$ quand $n$ est grand.`, r`La probabilité que $F_n$ s'écarte de $p$ de plus de $\varepsilon$ tend vers $0$.`, r`La moyenne des fréquences $F_n$ tend vers $p$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Écart type de $F_n$ pour $10\,000$ lancers`, prompt: r`On lance $10\,000$ fois une pièce équilibrée et on note $F_n$ la fréquence des « pile ». Calculer $\sigma(F_n)$.`, type: "numeric", answer: { type: "numeric", value: 0.005 }, difficulty: 1 },
    { title: r`Fréquence exactement égale à $p$`, prompt: r`Vrai ou faux : la loi des grands nombres affirme que, pour $n$ assez grand, la fréquence $F_n$ est égale à $p$ exactement. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Limite de $P(\lvert F_n-p\rvert\ge0{,}1)$`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\dfrac{X_n}{n}$. Que vaut $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert\ge0{,}1\big)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$p$`, r`$0{,}1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Écart type pour $n=100$ et $p=0{,}2$`, prompt: r`Soit $X_n\sim\mathcal B(100\,;\,0{,}2)$ et $F_n=\dfrac{X_n}{n}$. Calculer $\sigma(F_n)$.`, type: "numeric", answer: { type: "numeric", value: 0.04 }, difficulty: 2 },
    { title: r`Passage à l'événement contraire`, prompt: r`Si, pour tout $\varepsilon>0$, $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)$ tend vers $0$, alors $P\big(\lvert F_n-p\rvert<0{,}05\big)$ tend vers :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$0{,}05$`, r`$0{,}95$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Écart type pour $n=2500$ et $p=0{,}5$`, prompt: r`Soit $X_n\sim\mathcal B(2500\,;\,0{,}5)$ et $F_n=\dfrac{X_n}{n}$. Calculer $\sigma(F_n)$.`, type: "numeric", answer: { type: "numeric", value: 0.01 }, difficulty: 2 },
    { title: r`Formulations équivalentes de la loi des grands nombres`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $\varepsilon>0$, $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert\ge\varepsilon\big)=0$.`, r`Pour tout $\varepsilon>0$, $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert<\varepsilon\big)=1$.`, r`La suite $(F_n)$ converge en probabilité vers $p$.`, r`Pour tout $\varepsilon>0$, $F_n$ appartient à $[p-\varepsilon\,;\,p+\varepsilon]$ pour tout $n$ assez grand, avec certitude.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite de la variance de $F_n$`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\dfrac{X_n}{n}$. Que vaut $\displaystyle\lim_{n\to+\infty}V(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limite de $P(\lvert F_n-p\rvert<0{,}01)$`, prompt: r`Pour $\varepsilon=0{,}01$ fixé, que vaut $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert<0{,}01\big)$ ?`, type: "qcm", options: [r`$0$`, r`$0{,}01$`, r`$0{,}99$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Majoration de Bienaymé–Tchebychev`, prompt: r`Soit $X_n\sim\mathcal B(1000\,;\,0{,}3)$ et $F_n=\dfrac{X_n}{n}$. En utilisant l'inégalité de Bienaymé–Tchebychev, majorer $P\big(\lvert F_n-0{,}3\rvert\ge0{,}05\big)$ et donner ce majorant.`, type: "numeric", answer: { type: "numeric", value: 0.084 }, difficulty: 3 },
    { title: r`Majorant pour $n=500$, $p=0{,}4$ et $\varepsilon=0{,}1$`, prompt: r`Soit $X_n\sim\mathcal B(500\,;\,0{,}4)$ et $F_n=\dfrac{X_n}{n}$. Quel majorant de $P\big(\lvert F_n-0{,}4\rvert\ge0{,}1\big)$ obtient-on par l'inégalité de Bienaymé–Tchebychev ?`, type: "qcm", options: [r`$0{,}048$`, r`$0{,}096$`, r`$0{,}024$`, r`$0{,}12$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés de la majoration de Tchebychev`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\dfrac{X_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $\varepsilon>0$, $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\dfrac{p(1-p)}{n\varepsilon^2}$.`, r`Pour tout $p\in[0\,;\,1]$, $p(1-p)\le\dfrac14$.`, r`Pour tout $\varepsilon>0$, $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\dfrac{1}{4n\varepsilon^2}$.`, r`Cette majoration prouve que $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)$ est nulle pour $n$ assez grand.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Taille minimale pour $\varepsilon=0{,}1$`, prompt: r`En utilisant la majoration universelle $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\dfrac{1}{4n\varepsilon^2}$, déterminer le plus petit entier $n$ tel que $P\big(\lvert F_n-p\rvert\ge0{,}1\big)\le0{,}05$ quelle que soit la valeur de $p$.`, type: "numeric", answer: { type: "numeric", value: 500 }, difficulty: 4 },
    { title: r`Affirmation fausse sur la loi des grands nombres`, prompt: r`Parmi les affirmations suivantes, laquelle est fausse ?`, type: "qcm", options: [r`La loi des grands nombres concerne la probabilité d'un écart entre $F_n$ et $p$.`, r`Pour $\varepsilon=0{,}05$, $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert\ge0{,}05\big)=0$.`, r`La loi des grands nombres permet d'affirmer que $F_n\in[p-\varepsilon\,;\,p+\varepsilon]$ pour tout $n$ grand, avec certitude.`, r`Pour tout $\varepsilon>0$, $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert<\varepsilon\big)=1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Taille minimale pour $\varepsilon=0{,}05$ et une erreur de $1\,\%$`, prompt: r`En utilisant $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\dfrac{1}{4n\varepsilon^2}$, déterminer le plus petit entier $n$ tel que $P\big(\lvert F_n-p\rvert\ge0{,}05\big)\le0{,}01$ pour toute valeur de $p$.`, type: "numeric", answer: { type: "numeric", value: 10000 }, difficulty: 4 },
    { title: r`Majorant pour $n=10\,000$ et $\varepsilon=0{,}01$`, prompt: r`Soit $X_n\sim\mathcal B(10\,000\,;\,0{,}5)$ et $F_n=\dfrac{X_n}{n}$. Quel majorant de $P\big(\lvert F_n-0{,}5\rvert\ge0{,}01\big)$ donne l'inégalité de Bienaymé–Tchebychev ?`, type: "qcm", options: [r`$0{,}25$`, r`$0{,}05$`, r`$0{,}025$`, r`$0{,}5$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Traduction avec quantificateurs`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $\varepsilon>0$, il existe un entier $N$ tel que, pour tout $n\ge N$, $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\varepsilon$.`, r`Pour tout $\varepsilon>0$, $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert\ge\varepsilon\big)=0$.`, r`Il existe un entier $N$ tel que, pour tout $n\ge N$ et pour tout $\varepsilon>0$, $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)=0$.`, r`La convergence obtenue est une convergence en probabilité, et non une convergence certaine de chaque suite d'observations.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Taille minimale pour $p=0{,}4$ et $\varepsilon=0{,}02$`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,0{,}4)$ et $F_n=\dfrac{X_n}{n}$. En utilisant l'inégalité de Bienaymé–Tchebychev, déterminer le plus petit entier $n$ tel que $P\big(\lvert F_n-0{,}4\rvert\ge0{,}02\big)\le0{,}05$.`, type: "numeric", answer: { type: "numeric", value: 12000 }, difficulty: 6 },
    { title: r`Condition universelle pour $\varepsilon=0{,}02$`, prompt: r`Quelle valeur minimale de $n$ garantit $P\big(\lvert F_n-p\rvert\ge0{,}02\big)\le0{,}05$ pour toute valeur de $p\in[0\,;\,1]$, d'après la majoration universelle de Tchebychev ?`, type: "qcm", options: [r`$5000$`, r`$10\,000$`, r`$12\,500$`, r`$25\,000$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-probabilites-p9-s0": [
    { title: r`Code de quatre chiffres avec répétitions`, prompt: r`Combien de codes de $4$ chiffres peut-on former avec les chiffres de $0$ à $9$ si les répétitions sont autorisées ?`, type: "numeric", answer: { type: "numeric", value: 10000 }, difficulty: 1 },
    { title: r`Code de quatre chiffres distincts`, prompt: r`Combien de codes de $4$ chiffres distincts peut-on former avec les chiffres de $0$ à $9$ ?`, type: "qcm", options: [r`$10000$`, r`$5040$`, r`$210$`, r`$40$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Main de cartes et ordre`, prompt: r`Une main de $5$ cartes dans un jeu de $32$ cartes est-elle comptée par $A_{32}^5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Coefficient binomial dans la loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal B(4\,;\,0{,}2)$. Quelle est la valeur de $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1536 }, difficulty: 1 },
    { title: r`Formule de la loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal B(n\,;\,p)$. Pour $0\le k\le n$, $P(X=k)$ est égal à :`, type: "qcm", options: [r`$p^k(1-p)^{n-k}$`, r`$\binom nk p^k(1-p)^{n-k}$`, r`$\binom nk p^k$`, r`$\binom nk (1-p)^{n-k}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal B(5\,;\,0{,}3)$. Quelle est la valeur de $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.05 }, difficulty: 2 },
    { title: r`Espérance et variance binomiales`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal B(n\,;\,p)$. L'espérance $E(X)$ et la variance $V(X)$ valent :`, type: "qcm", options: [r`$E(X)=np$ et $V(X)=np(1-p)$`, r`$E(X)=np(1-p)$ et $V(X)=np$`, r`$E(X)=np$ et $V(X)=np^2$`, r`$E(X)=np$ et $V(X)=n^2p(1-p)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Tirages sans remise et indépendance`, prompt: r`Lors d'un tirage sans remise dans une urne contenant $n$ boules, les tirages successifs sont-ils indépendants ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Hypothèses du schéma de Bernoulli`, prompt: r`Cocher les hypothèses nécessaires pour écrire que $X$ suit la loi binomiale $\mathcal B(n\,;\,p)$.`, type: "multi", options: [r`on répète $n$ épreuves identiques`, r`chaque épreuve n'a que deux issues`, r`les épreuves sont indépendantes`, r`les tirages sont effectués sans remise`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variance d'une transformation affine`, prompt: r`Pour une variable aléatoire $X$ et des réels $a$ et $b$, $V(aX+b)$ est égal à :`, type: "qcm", options: [r`$aV(X)+b$`, r`$aV(X)$`, r`$a^2V(X)$`, r`$a^2V(X)+b$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Probabilité d'au moins un succès`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal B(4\,;\,0{,}2)$. Quelle est la valeur de $P(X\ge1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5904 }, difficulty: 3 },
    { title: r`Événement « au moins »`, prompt: r`Soit $X$ une variable aléatoire et $a$ un entier. Quelle égalité est correcte ?`, type: "qcm", options: [r`$P(X\ge a)=1-P(X\le a)$`, r`$P(X\ge a)=1-P(X\le a-1)$`, r`$P(X\ge a)=P(X\le a-1)$`, r`$P(X\ge a)=1-P(X\le a+1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Hypothèse de l'intervalle de fluctuation`, prompt: r`Dans un intervalle de fluctuation, la proportion $p$ est-elle supposée connue ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Pièges classiques en probabilités`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $\mathcal B(n\,;\,p)$, on a $E(X)=np$ et $V(X)=np(1-p)$`, r`pour $\mathcal B(n\,;\,p)$, on a $P(X\ge1)=1-(1-p)^n$`, r`la formule $P(A)=\frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$ exige que les issues soient équiprobables`, r`on a toujours $V(X+Y)=V(X)+V(Y)$ quelles que soient les variables $X$ et $Y$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Variance de deux fois une binomiale`, prompt: r`Soit $X$ une variable aléatoire qui suit la loi binomiale $\mathcal B(10\,;\,0{,}3)$. Quelle est la valeur de $V(2X)$ ?`, type: "numeric", answer: { type: "numeric", value: 8.4 }, difficulty: 4 },
    { title: r`Rayon de fluctuation pour 2500 échantillons`, prompt: r`Soit $p=0{,}5$ et $n=2500$. Quelle est la valeur du rayon $1{,}96\sqrt{\frac{p(1-p)}{n}}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0196 }, difficulty: 4 },
    { title: r`Centre de l'intervalle de confiance`, prompt: r`Un intervalle de confiance au niveau $95\,\%$ est centré en :`, type: "qcm", options: [r`la proportion $p$ supposée connue`, r`$0$`, r`$\frac12$`, r`la fréquence observée $f$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Interprétation d'un rejet de $H_0$`, prompt: r`Rejeter l'hypothèse $H_0$ au seuil de $5\,\%$ prouve-t-il que $H_0$ est fausse ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur les intervalles statistiques`, prompt: r`Cocher les affirmations vraies sur les intervalles de fluctuation et de confiance.`, type: "multi", options: [r`l'intervalle de fluctuation asymptotique s'utilise si $n\ge30$, $np\ge5$ et $n(1-p)\ge5$`, r`l'intervalle de confiance au niveau $95\,\%$ est centré en la fréquence observée $f$`, r`on a $1{,}96\times0{,}5=0{,}98\le1$, donc $1{,}96\sqrt{\frac{p(1-p)}{n}}\le\frac{1}{\sqrt n}$`, r`l'intervalle de fluctuation asymptotique est centré en la fréquence observée $f$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Rayon de fluctuation pour 400 échantillons`, prompt: r`Soit $p=0{,}5$ et $n=400$. Quelle est la valeur du rayon $1{,}96\sqrt{\frac{p(1-p)}{n}}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.049 }, difficulty: 6 },
  ],
  "tle-probabilites-p8-s0": [
    { title: r`Objet du problème de l'estimation`, prompt: r`Dans une population, on note $p$ la proportion d'un caractère et $f$ la fréquence observée dans un échantillon de taille $n$. Dans le problème de l'estimation, que cherche-t-on à déterminer ?`, type: "qcm", options: [r`La fréquence $f$ à partir de la proportion $p$ connue.`, r`La proportion $p$ inconnue à partir de la fréquence $f$ observée.`, r`La taille $n$ de l'échantillon à partir de la proportion $p$.`, r`La probabilité que la proportion $p$ soit aléatoire.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer une fréquence observée`, prompt: r`Un échantillon de taille $n=200$ contient $120$ individus présentant un caractère. Quelle est la fréquence observée $f$ de ce caractère, en écriture décimale ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 1 },
    { title: r`Vérifier une fréquence observée`, prompt: r`Lors d'un sondage portant sur $n=500$ personnes, $260$ déclarent voter pour un candidat. La fréquence observée $f$ est-elle égale à $0{,}52$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Vocabulaire de l'estimation`, prompt: r`Lesquelles des affirmations suivantes, portant sur une proportion $p$ et une fréquence observée $f$, sont vraies ?`, type: "multi", options: [r`Pour estimer une proportion inconnue $p$, on observe la fréquence $f$ d'un caractère dans un échantillon.`, r`La proportion $p$ d'une population est une grandeur fixe, en général inconnue.`, r`Avant le prélèvement de l'échantillon, la fréquence $F_n$ des individus présentant le caractère est aléatoire.`, r`L'intervalle de fluctuation se calcule directement à partir de $f$ sans connaître $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Pourquoi l'intervalle de fluctuation est inutilisable`, prompt: r`Lorsque la proportion $p$ est inconnue, pourquoi ne peut-on pas calculer directement l'intervalle de fluctuation ?`, type: "qcm", options: [r`Parce que la taille $n$ de l'échantillon est inconnue.`, r`Parce que la fréquence observée $f$ n'est jamais un nombre.`, r`Parce que le rayon de l'intervalle de fluctuation dépend de $p$, qui est inconnue.`, r`Parce que l'intervalle de fluctuation ne dépend que de $n$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Estimation ponctuelle d'une proportion`, prompt: r`Un institut interroge $n=400$ personnes choisies au hasard ; $f=0{,}35$ déclarent acheter un produit. Quelle valeur utilise-t-on comme estimation ponctuelle de la proportion $p$ de la population ?`, type: "qcm", options: [r`$f=0{,}35$`, r`$p=0{,}35$ exactement`, r`$n=400$`, r`$1-f=0{,}65$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Fréquence observée de pièces défectueuses`, prompt: r`Sur un échantillon de $250$ pièces, $15$ sont défectueuses. Quelle est la fréquence observée $f$ des pièces défectueuses dans cet échantillon ?`, type: "numeric", answer: { type: "numeric", value: 0.06 }, difficulty: 2 },
    { title: r`Intervalle de fluctuation sans p connue`, prompt: r`Une étude veut estimer la proportion $p$ de personnes satisfaites dans une population. Sur $n=80$ personnes, on observe $f=0{,}75$. La fréquence observée $f$ permet-elle de calculer l'intervalle de fluctuation au seuil de 95 % sans connaître $p$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Prédire ou estimer`, prompt: r`Lesquelles des affirmations suivantes, portant sur les rôles de $p$ et de $f$, sont vraies ?`, type: "multi", options: [r`Quand $p$ est connue, on prédit la fréquence $F_n$ d'un échantillon à venir.`, r`Quand $p$ est inconnue, on estime $p$ à partir d'une fréquence observée $f$.`, r`Estimer $p$, c'est affirmer que $p$ est exactement égale à la fréquence observée $f$.`, r`La fréquence observée sur un échantillon donne une information sur la proportion $p$ de la population.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Retrouver l'effectif à partir de la fréquence`, prompt: r`Une association interroge $1\,600$ adhérents ; la fréquence observée des adhérents favorables à une réforme est $f=0{,}42$. Combien d'adhérents interrogés sont favorables à la réforme ?`, type: "numeric", answer: { type: "numeric", value: 672 }, difficulty: 3 },
    { title: r`Interpréter un sondage électoral`, prompt: r`Un sondage sur $n=1\,000$ électeurs donne $520$ intentions de vote pour un candidat. Laquelle des affirmations suivantes traduit correctement le problème de l'estimation ?`, type: "qcm", options: [r`La proportion $p$ d'électeurs favorables est estimée par la fréquence observée $f=\dfrac{520}{1000}=0{,}52$.`, r`La proportion $p$ vaut exactement $0{,}52$.`, r`La fréquence observée $0{,}52$ est la proportion de toute la population.`, r`On ne peut rien dire de la proportion $p$ car elle est inconnue.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Retrouver l'effectif favorable`, prompt: r`Sur un échantillon de $n=600$ personnes, on compte $x$ personnes favorables à un projet. La fréquence observée est $f=0{,}45$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 270 }, difficulty: 3 },
    { title: r`Vérifier un effectif défectueux`, prompt: r`Sur $n=200$ produits prélevés, la fréquence observée des produits défectueux est $f=0{,}075$. Le nombre de produits défectueux de l'échantillon est-il égal à $15$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Effectif favorable dans une enquête`, prompt: r`Une enquête portant sur $n=1\,250$ personnes donne une fréquence observée de réponses favorables $f=0{,}384$. Combien de personnes ont répondu favorablement ?`, type: "numeric", answer: { type: "numeric", value: 480 }, difficulty: 4 },
    { title: r`Estimer une proportion dans une grande population`, prompt: r`On souhaite estimer la proportion $p$ de personnes ayant une caractéristique dans une population de $20\,000$ individus. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La proportion $p$ est un paramètre fixe de la population, même si elle est inconnue.`, r`La fréquence $f$ observée sur un échantillon dépend de l'échantillon prélevé.`, r`Si $f=0{,}3$ sur un échantillon de taille $500$, alors $p=0{,}3$ avec certitude.`, r`Estimer $p$, c'est proposer une valeur approchée de $p$ à partir des données de l'échantillon.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Nature de p et de la fréquence aléatoire`, prompt: r`Dans une population, $p$ est inconnue. Un échantillon de taille $n=500$ donne $f=0{,}48$. Un statisticien affirme que la fréquence $F_n$ est aléatoire, mais que $p$ ne l'est pas. Quelle affirmation est correcte ?`, type: "qcm", options: [r`$p$ est aléatoire et $F_n$ est fixe.`, r`$p$ et $F_n$ sont toutes deux fixes.`, r`$p$ est fixe et inconnue, tandis que $F_n$ est aléatoire avant le prélèvement.`, r`$p$ est fixe et $F_n$ est fixe.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Valeur exacte ou estimation`, prompt: r`Sur un échantillon de $n=400$ individus, la fréquence observée d'un caractère est $f=0{,}6$. Peut-on affirmer que la proportion $p$ dans la population vaut exactement $0{,}6$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Analyser un titre de presse`, prompt: r`Un journal titre que $54\,\%$ des personnes interrogées sont satisfaites ; le sondage porte sur $n=1\,000$ personnes. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La valeur $0{,}54$ est une fréquence observée sur l'échantillon, utilisée comme estimation de la proportion $p$ dans la population.`, r`La proportion $p$ dans toute la population est exactement $0{,}54$.`, r`Un autre échantillon de même taille pourrait donner une fréquence observée différente.`, r`L'estimation de $p$ repose sur l'hypothèse que l'échantillon est représentatif de la population.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Estimation ou valeur exacte`, prompt: r`Un échantillon de taille $n=250$ donne $f=0{,}36$, soit $90$ individus présentant un caractère. La valeur $0{,}36$ est-elle une estimation de $p$ ou la valeur exacte de $p$ ? Répondre estimation ou exacte.`, type: "short", answer: { type: "short", accepted: ["estimation"] }, difficulty: 6 },
    { title: r`Synthèse sur le problème de l'estimation`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'estimation d'une proportion $p$, sont vraies ?`, type: "multi", options: [r`L'intervalle de fluctuation au seuil de 95 % nécessite de connaître $p$.`, r`L'estimation d'une proportion inconnue $p$ utilise la fréquence $f$ observée dans un échantillon.`, r`Une fréquence observée $f$ est nécessairement égale à la proportion $p$ de la population.`, r`La proportion $p$ inconnue peut être estimée à partir d'un échantillon aléatoire.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-probabilites-p8-s1": [
    { title: r`Estimateur naturel d'une proportion`, prompt: r`Soit $X_n$ le nombre de succès dans un schéma de Bernoulli de paramètres $n$ et $p$, et $F_n=\dfrac{X_n}{n}$. Quel est l'estimateur naturel de la proportion $p$ ?`, type: "qcm", options: [r`$n$`, r`$X_n$`, r`$F_n=\dfrac{X_n}{n}$`, r`$p(1-p)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Espérance de la fréquence empirique`, prompt: r`On lance $n=100$ fois une pièce donnant pile avec probabilité $p=0{,}5$ et on note $F_{100}$ la fréquence des piles obtenue. Quelle est la valeur de $E(F_{100})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Estimateur sans biais`, prompt: r`La fréquence $F_n$ est-elle un estimateur sans biais de la proportion $p$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Espérance et variance de la fréquence`, prompt: r`Soit $F_n=\dfrac{X_n}{n}$ la fréquence des succès dans un schéma de Bernoulli de paramètres $n$ et $p$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(F_n)=p$.`, r`$V(F_n)=\dfrac{p(1-p)}{n}$.`, r`$F_n$ est un estimateur sans biais de $p$.`, r`$E(F_n)=np$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Variance pour une pièce équilibrée`, prompt: r`Pour $p=0{,}5$ et $n=100$, que vaut la variance $V(F_{100})$ de la fréquence des succès ?`, type: "qcm", options: [r`$0{,}0025$`, r`$0{,}25$`, r`$0{,}025$`, r`$0{,}05$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Maximum de la variance`, prompt: r`Pour quelle valeur de $p\in[0\,;\,1]$ la variance $V(F_n)=\dfrac{p(1-p)}{n}$ est-elle maximale ?`, type: "qcm", options: [r`$p=0$`, r`$p=0{,}25$`, r`$p=0{,}5$`, r`$p=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance avec une proportion donnée`, prompt: r`On donne $p=0{,}3$ et $n=200$. Quelle est la valeur de la variance $V(F_n)$ de la fréquence des succès ?`, type: "numeric", answer: { type: "numeric", value: 0.00105 }, difficulty: 2 },
    { title: r`Majoration de la variance`, prompt: r`Pour tout $p\in[0\,;\,1]$ et tout $n\geq1$, a-t-on $V(F_n)\leq\dfrac{1}{4n}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de l'écart type de la fréquence`, prompt: r`Soit $F_n$ la fréquence des succès dans un schéma de Bernoulli de paramètres $n$ et $p$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $p\in[0\,;\,1]$, on a $p(1-p)\leq\dfrac14$.`, r`L'écart type de $F_n$ est $\sqrt{\dfrac{p(1-p)}{n}}$.`, r`L'écart type de $F_n$ est au plus $\dfrac{1}{2\sqrt n}$.`, r`La variance de $F_n$ augmente quand $n$ augmente.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Écart type pour une pièce équilibrée`, prompt: r`Pour $p=0{,}5$ et $n=400$, quelle est la valeur de l'écart type $\sigma(F_n)$ de la fréquence des succès ?`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 3 },
    { title: r`Espérance et variance du nombre de succès`, prompt: r`On considère $X_n\sim\mathcal{B}(n,p)$ et $F_n=\dfrac{X_n}{n}$. Quelle relation est vraie ?`, type: "qcm", options: [r`$E(X_n)=p$ et $V(X_n)=\dfrac{p(1-p)}{n}$`, r`$E(X_n)=np$ et $V(X_n)=np(1-p)$`, r`$E(X_n)=np$ et $V(X_n)=n^2p(1-p)$`, r`$E(X_n)=n$ et $V(X_n)=p(1-p)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Variance pour une proportion de quarante pour cent`, prompt: r`Pour $n=600$ et $p=0{,}4$, quelle est la valeur de la variance $V(F_n)$ de la fréquence des succès ?`, type: "numeric", answer: { type: "numeric", value: 0.0004 }, difficulty: 3 },
    { title: r`Majoration de l'écart type pour cent tirages`, prompt: r`Pour $n=100$, l'écart type de $F_n$ est-il toujours inférieur ou égal à $0{,}05$, quelle que soit la valeur de $p$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Écart type maximal pour une grande taille`, prompt: r`Pour $n=2\,500$, quelle est la valeur maximale de l'écart type $\sigma(F_n)$ de la fréquence des succès, lorsque $p$ varie dans $[0\,;\,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 0.01 }, difficulty: 4 },
    { title: r`Propriétés de l'estimateur fréquence`, prompt: r`Soit $F_n$ la fréquence des succès dans un schéma de Bernoulli de paramètres $n$ et $p$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$F_n$ est un estimateur sans biais de $p$ car $E(F_n)=p$.`, r`Quand $n$ augmente, la variance de $F_n$ diminue.`, r`Pour $n=100$ et $p=0{,}5$, l'écart type de $F_n$ vaut $0{,}05$.`, r`L'estimateur $F_n$ est biaisé car $F_n$ dépend de l'échantillon.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Taille pour un écart type au plus un centième`, prompt: r`On veut que l'écart type de $F_n$ soit au plus $0{,}01$ pour toute valeur de $p\in[0\,;\,1]$. Quelle condition sur $n$ est suffisante ?`, type: "qcm", options: [r`$n\geq25$`, r`$n\geq250$`, r`$n\geq100$`, r`$n\geq2\,500$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Définition d'un estimateur sans biais`, prompt: r`Un estimateur $\widehat p$ de $p$ est dit sans biais si $E(\widehat p)=p$. La fréquence $F_n$ est-elle un estimateur sans biais de $p$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Calculs pour cent tirages équilibrés`, prompt: r`Pour $n=100$ et $p=0{,}5$, on note $F_{100}$ la fréquence des succès. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(F_{100})=0{,}5$.`, r`$V(F_{100})=0{,}25$.`, r`L'écart type de $F_{100}$ vaut $0{,}05$.`, r`$V(F_{100})=\dfrac{1}{400}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Majoration de l'écart type pour cinquante tirages`, prompt: r`Pour $n=50$ et $p=0{,}5$, l'écart type de $F_n$ est-il inférieur ou égal à $0{,}1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur l'estimateur fréquence`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'estimateur $F_n=\dfrac{X_n}{n}$, sont vraies ?`, type: "multi", options: [r`$F_n$ prend ses valeurs dans $[0\,;\,1]$.`, r`$E(F_n)=p$ pour tout $n\geq1$.`, r`$V(F_n)=\dfrac{p(1-p)}{n}$ tend vers $0$ quand $n$ tend vers $+\infty$, à $p$ fixé.`, r`Pour $n=10$ et $p=0{,}5$, $V(F_n)=0{,}25$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-probabilites-p8-s2": [
    { title: r`Définition de l'intervalle de confiance au niveau 95 %`, prompt: r`Un échantillon de taille $n$ donne une fréquence observée $f$. Quel est l'intervalle de confiance au niveau 95 % ?`, type: "qcm", options: [r`$\left[f-\dfrac{1}{n}\,;\,f+\dfrac{1}{n}\right]$`, r`$\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$`, r`$\left[p-\dfrac{1}{\sqrt n}\,;\,p+\dfrac{1}{\sqrt n}\right]$`, r`$\left[f-\dfrac{1{,}96}{\sqrt n}\,;\,f+\dfrac{1{,}96}{\sqrt n}\right]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Demi-largeur pour cent observations`, prompt: r`Pour $n=100$ et $f=0{,}5$, quelle est la demi-largeur $\dfrac{1}{\sqrt n}$ de l'intervalle de confiance au niveau 95 % ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 1 },
    { title: r`Centre de l'intervalle de confiance`, prompt: r`L'intervalle de confiance au niveau 95 % $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ est-il centré en la fréquence observée $f$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Caractéristiques de l'intervalle de confiance`, prompt: r`Pour un échantillon de taille $n$ et une fréquence observée $f$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'intervalle de confiance au niveau 95 % est $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$.`, r`Sa demi-largeur vaut $\dfrac{1}{\sqrt n}$.`, r`Sa longueur vaut $\dfrac{2}{\sqrt n}$.`, r`Son centre est la proportion $p$ inconnue.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intervalle de confiance pour quatre cents observations`, prompt: r`Pour $n=400$ et $f=0{,}6$, quel est l'intervalle de confiance au niveau 95 % ?`, type: "qcm", options: [r`$[0{,}55\,;\,0{,}65]$`, r`$[0{,}58\,;\,0{,}62]$`, r`$[0{,}56\,;\,0{,}64]$`, r`$[0{,}4\,;\,0{,}8]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intervalle de confiance pour deux mille cinq cents observations`, prompt: r`Pour $n=2\,500$ et $f=0{,}52$, quel est l'intervalle de confiance au niveau 95 % ?`, type: "qcm", options: [r`$[0{,}48\,;\,0{,}56]$`, r`$[0{,}51\,;\,0{,}53]$`, r`$[0{,}50\,;\,0{,}54]$`, r`$[0{,}49\,;\,0{,}55]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Borne supérieure de l'intervalle de confiance`, prompt: r`Pour $n=100$ et $f=0{,}37$, quelle est la borne supérieure de l'intervalle de confiance au niveau 95 % ?`, type: "numeric", answer: { type: "numeric", value: 0.47 }, difficulty: 2 },
    { title: r`Vérifier un intervalle de confiance`, prompt: r`Pour $n=1\,600$ et $f=0{,}5$, l'intervalle de confiance au niveau 95 % est-il $[0{,}4875\,;\,0{,}5125]$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Intervalle aléatoire et intervalle observé`, prompt: r`Dans les conditions d'un schéma de Bernoulli, on note $F_n$ la fréquence aléatoire et $f$ la fréquence observée. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'intervalle aléatoire $\left[F_n-\dfrac{1}{\sqrt n}\,;\,F_n+\dfrac{1}{\sqrt n}\right]$ contient $p$ avec une probabilité au moins égale à $0{,}95$ pour $n$ assez grand.`, r`L'intervalle observé $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ a pour centre $f$.`, r`La demi-largeur de l'intervalle de confiance dépend de la fréquence observée $f$.`, r`Le niveau de confiance approximatif de l'intervalle simplifié est $95\,\%$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Borne inférieure de l'intervalle de confiance`, prompt: r`Pour $n=400$ et $f=0{,}3$, quelle est la borne inférieure de l'intervalle de confiance au niveau 95 % ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Approximation de la demi-largeur pour mille observations`, prompt: r`Pour $n=1\,000$ et $f=0{,}52$, laquelle des valeurs suivantes est la meilleure approximation de la demi-largeur $\dfrac{1}{\sqrt n}$ de l'intervalle de confiance au niveau 95 % ?`, type: "qcm", options: [r`$0{,}01$`, r`$0{,}05$`, r`$0{,}1$`, r`$0{,}0316$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Longueur de l'intervalle de confiance`, prompt: r`Pour $n=2\,500$ et $f=0{,}52$, quelle est la longueur de l'intervalle de confiance au niveau 95 % ?`, type: "numeric", answer: { type: "numeric", value: 0.04 }, difficulty: 3 },
    { title: r`La longueur dépend-elle de f ?`, prompt: r`Un intervalle de confiance au niveau 95 % s'écrit $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. Sa longueur dépend-elle de la fréquence observée $f$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Borne supérieure pour soixante-douze pour cent`, prompt: r`Pour $n=400$ et $f=0{,}72$, quelle est la borne supérieure de l'intervalle de confiance au niveau 95 % ?`, type: "numeric", answer: { type: "numeric", value: 0.77 }, difficulty: 4 },
    { title: r`Intervalle de confiance pour deux mille cinq cents observations, synthèse`, prompt: r`Un échantillon de taille $n=2\,500$ donne une fréquence observée $f=0{,}52$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La demi-largeur de l'intervalle de confiance au niveau 95 % vaut $0{,}02$.`, r`L'intervalle de confiance au niveau 95 % est $[0{,}50\,;\,0{,}54]$.`, r`La longueur de cet intervalle vaut $0{,}04$.`, r`La proportion $p$ a une probabilité de $0{,}95$ d'appartenir à $[0{,}50\,;\,0{,}54]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intervalle de confiance pour cent observations`, prompt: r`Pour $n=100$ et $f=0{,}42$, quel est l'intervalle de confiance au niveau 95 % ?`, type: "qcm", options: [r`$[0{,}41\,;\,0{,}43]$`, r`$[0{,}32\,;\,0{,}52]$`, r`$[0{,}37\,;\,0{,}47]$`, r`$[0{,}22\,;\,0{,}62]$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Vérifier un intervalle de confiance pour quatre cents observations`, prompt: r`Pour $n=400$ et $f=0{,}3$, l'intervalle de confiance au niveau 95 % est-il $[0{,}25\,;\,0{,}35]$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Propriétés de l'intervalle de confiance`, prompt: r`Soit un intervalle de confiance au niveau 95 % obtenu à partir d'un échantillon de taille $n$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La demi-largeur de l'intervalle est $\dfrac{1}{\sqrt n}$.`, r`Avant l'échantillonnage, l'intervalle aléatoire $\left[F_n-\dfrac{1}{\sqrt n}\,;\,F_n+\dfrac{1}{\sqrt n}\right]$ contient $p$ avec une probabilité au moins égale à $0{,}95$ pour $n$ assez grand.`, r`L'intervalle de confiance simplifié est exactement de niveau $95\,\%$ pour tout $n$.`, r`Augmenter $n$ divise la demi-largeur par $\sqrt 2$ lorsque $n$ est multiplié par $2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Intervalle de confiance contenu dans zéro un`, prompt: r`Pour $n=100$ et $f=0{,}105$, l'intervalle de confiance au niveau 95 % $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ est-il entièrement contenu dans $[0\,;\,1]$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur l'intervalle de confiance au niveau 95 %`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'intervalle de confiance au niveau 95 %, sont vraies ?`, type: "multi", options: [r`Pour un échantillon de taille $n$ et de fréquence observée $f$, il s'écrit $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$.`, r`Sa demi-largeur est d'autant plus petite que $n$ est grand.`, r`Il est centré en la proportion inconnue $p$.`, r`Pour $n=100$ et $f=0{,}6$, il vaut $[0{,}5\,;\,0{,}7]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-probabilites-p8-s3": [
    { title: r`Signification du niveau de confiance 95 %`, prompt: r`Que signifie le niveau de confiance de $95\,\%$ d'un intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ ?`, type: "qcm", options: [r`Si l'on répétait un très grand nombre de fois le prélèvement d'un échantillon de taille $n$, environ $95\,\%$ des intervalles obtenus contiendraient $p$.`, r`La proportion $p$ a une probabilité de $0{,}95$ d'appartenir à l'intervalle particulier obtenu.`, r`Environ $95\,\%$ des individus de l'échantillon présentent le caractère étudié.`, r`L'intervalle contient exactement $95\,\%$ des valeurs possibles de $p$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Borne supérieure pour mille observations`, prompt: r`On donne $n=1\,000$, $f=0{,}52$ et $\sqrt{1\,000}\approx31{,}623$. Quelle est une valeur approchée à $10^{-3}$ près de la borne supérieure de l'intervalle de confiance au niveau 95 % ?`, type: "numeric", answer: { type: "numeric", value: 0.552 }, difficulty: 1 },
    { title: r`Nature de la proportion p`, prompt: r`La proportion inconnue $p$ d'une population est-elle un nombre fixe, non aléatoire ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Support de l'aléa dans un intervalle de confiance`, prompt: r`Lesquelles des affirmations suivantes, portant sur un intervalle de confiance de niveau 95 %, sont vraies ?`, type: "multi", options: [r`$p$ est un nombre fixe, inconnu.`, r`L'aléa porte sur l'échantillon, donc sur la fréquence $F_n$ et sur l'intervalle de confiance construit avant le prélèvement.`, r`L'intervalle de confiance particulier obtenu sur un échantillon observé est aléatoire.`, r`Le niveau de confiance $95\,\%$ signifie que $p$ a une probabilité $0{,}95$ d'appartenir à l'intervalle particulier obtenu.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Intervalle de confiance pour quatre cents observations`, prompt: r`Pour $n=400$ et $f=0{,}6$, quel est l'intervalle de confiance au niveau 95 % ?`, type: "qcm", options: [r`$[0{,}5\,;\,0{,}7]$`, r`$[0{,}575\,;\,0{,}625]$`, r`$[0{,}55\,;\,0{,}65]$`, r`$[0{,}4\,;\,0{,}8]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rédaction correcte d'une conclusion`, prompt: r`Un intervalle de confiance au niveau 95 % vaut $[0{,}55\,;\,0{,}65]$. Quelle rédaction est correcte ?`, type: "qcm", options: [r`La probabilité que $p$ appartienne à $[0{,}55\,;\,0{,}65]$ est égale à $0{,}95$.`, r`On peut estimer $p$ avec un niveau de confiance de $95\,\%$ par l'intervalle $[0{,}55\,;\,0{,}65]$.`, r`$p$ est égale à $0{,}6$ avec une probabilité de $0{,}95$.`, r`Il y a $95\,\%$ de chances que la fréquence observée $f$ soit dans $[0{,}55\,;\,0{,}65]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Borne supérieure pour huit cents observations`, prompt: r`On donne $n=800$, $f=0{,}46$ et $\sqrt{800}\approx28{,}284$. Quelle est une valeur approchée à $10^{-4}$ près de la borne supérieure de l'intervalle de confiance au niveau 95 % ?`, type: "numeric", answer: { type: "numeric", value: 0.4954 }, difficulty: 2 },
    { title: r`Intervalle contenant un demi`, prompt: r`Pour $n=1\,000$ et $f=0{,}52$, l'intervalle de confiance est approximativement $[0{,}488\,;\,0{,}552]$. Cet intervalle permet-il de conclure que $p>0{,}5$ au niveau de confiance 95 % ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Interpréter un intervalle contenant un demi`, prompt: r`Pour $n=1\,000$ et $f=0{,}52$, on obtient l'intervalle de confiance $IC\approx[0{,}4884\,;\,0{,}5516]$ au niveau 95 %. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'intervalle contient $0{,}5$.`, r`On peut affirmer que $p>0{,}5$ avec un niveau de confiance de $95\,\%$.`, r`La demi-largeur de l'intervalle vaut environ $0{,}0316$.`, r`À ce niveau de confiance, on ne peut pas trancher entre $p<0{,}5$ et $p>0{,}5$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Borne inférieure pour seize cents observations`, prompt: r`Pour $n=1\,600$ et $f=0{,}71$, quelle est la borne inférieure de l'intervalle de confiance au niveau 95 % ?`, type: "numeric", answer: { type: "numeric", value: 0.685 }, difficulty: 3 },
    { title: r`Répétition de l'échantillonnage`, prompt: r`On répète un très grand nombre de fois le prélèvement d'un échantillon de taille $n$ et l'on calcule à chaque fois l'intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. Que peut-on dire ?`, type: "qcm", options: [r`Tous les intervalles obtenus sont identiques.`, r`Environ $5\,\%$ des intervalles obtenus contiennent $p$.`, r`Chaque intervalle contient $p$ avec une probabilité de $0{,}95$.`, r`Environ $95\,\%$ des intervalles obtenus contiennent $p$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Borne inférieure pour huit cents observations`, prompt: r`On donne $n=800$, $f=0{,}46$ et $\sqrt{800}\approx28{,}284$. Quelle est une valeur approchée à $10^{-4}$ près de la borne inférieure de l'intervalle de confiance au niveau 95 % ?`, type: "numeric", answer: { type: "numeric", value: 0.4246 }, difficulty: 3 },
    { title: r`Conclure sous un demi pour huit cents observations`, prompt: r`Pour $n=800$ et $f=0{,}46$, l'intervalle de confiance au niveau 95 % est approximativement $[0{,}4246\,;\,0{,}4954]$. Au niveau de confiance 95 %, peut-on conclure que $p<0{,}5$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Longueur de l'intervalle pour neuf cents observations`, prompt: r`Quelle est la longueur, à $10^{-4}$ près, de l'intervalle de confiance au niveau 95 % construit pour $n=900$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0667 }, difficulty: 4 },
    { title: r`Interpréter un intervalle entièrement inférieur à un demi`, prompt: r`Pour $n=800$ et $f=0{,}46$, on obtient l'intervalle de confiance $IC\approx[0{,}4246\,;\,0{,}4954]$ au niveau 95 %. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'intervalle est entièrement inférieur à $0{,}5$.`, r`Au niveau de confiance $95\,\%$, on peut conclure que $p<0{,}5$.`, r`L'intervalle contient $0{,}5$, donc on ne peut pas trancher.`, r`L'hypothèse $p=0{,}5$ serait rejetée au seuil de $5\,\%$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Critique d'une rédaction probabiliste incorrecte`, prompt: r`Un statisticien affirme : « La probabilité que la proportion inconnue $p$ soit dans l'intervalle $[0{,}55\,;\,0{,}65]$ est de $0{,}95$. » Quelle est la critique correcte ?`, type: "qcm", options: [r`La critique est correcte : c'est la définition du niveau de confiance.`, r`Il confond $p$, nombre fixe, avec une variable aléatoire : le niveau de confiance porte sur la méthode, pas sur l'intervalle particulier.`, r`L'intervalle devrait être centré en $p$ et non en $f$.`, r`La probabilité vaut $0{,}05$ et non $0{,}95$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Probabilité et intervalle particulier`, prompt: r`Pour un intervalle de confiance particulier $[0{,}55\,;\,0{,}65]$ obtenu au niveau 95 %, peut-on dire que $p$ a une probabilité de $0{,}95$ d'appartenir à cet intervalle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur l'interprétation`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'interprétation d'un intervalle de confiance au niveau 95 %, sont vraies ?`, type: "multi", options: [r`$p$ est un nombre fixe, inconnu, qui n'est pas aléatoire.`, r`Pour un intervalle particulier $[0{,}55\,;\,0{,}65]$, la probabilité que $p$ y soit est $0{,}95$.`, r`Si l'on répétait un très grand nombre de fois le prélèvement d'un échantillon de taille $n$, environ $95\,\%$ des intervalles obtenus contiendraient $p$.`, r`L'aléa porte sur l'échantillon et sur l'intervalle $IC$ construit avant le prélèvement.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Conclure au-dessus d'un demi pour mille observations`, prompt: r`Un intervalle de confiance au niveau 95 % pour $n=1\,000$ et $f=0{,}54$ est approximativement $[0{,}508\,;\,0{,}572]$. Peut-on conclure que $p>0{,}5$ avec un niveau de confiance de 95 % ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Rédactions acceptables d'un intervalle de confiance`, prompt: r`Pour $n=1\,000$ et $f=0{,}52$, on obtient l'intervalle de confiance $[0{,}488\,;\,0{,}552]$ au niveau 95 %. Lesquelles des rédactions suivantes sont correctes ?`, type: "multi", options: [r`On peut estimer $p$ avec un niveau de confiance de $95\,\%$ par l'intervalle $[0{,}488\,;\,0{,}552]$.`, r`À ce niveau de confiance, on ne peut pas trancher entre $p<0{,}5$ et $p>0{,}5$.`, r`L'intervalle est centré en la fréquence observée $f=0{,}52$.`, r`$p$ a une probabilité de $0{,}95$ d'appartenir à $[0{,}488\,;\,0{,}552]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-probabilites-p8-s4": [
    { title: r`Condition sur la taille pour une demi-largeur donnée`, prompt: r`On veut que la demi-largeur de l'intervalle de confiance au niveau 95 % soit inférieure ou égale à $d>0$. Quelle condition sur la taille $n$ de l'échantillon faut-il imposer ?`, type: "qcm", options: [r`$n\geq\dfrac{1}{d^2}$`, r`$n\geq\dfrac{1}{d}$`, r`$n\geq\dfrac{2}{d}$`, r`$n\geq\dfrac{1}{2d}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Taille minimale pour une marge de cinq points`, prompt: r`Quelle est la plus petite taille entière $n$ de l'échantillon permettant une demi-largeur $\dfrac{1}{\sqrt n}$ inférieure ou égale à $0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 400 }, difficulty: 1 },
    { title: r`Demi-largeur et fréquence observée`, prompt: r`La demi-largeur $\dfrac{1}{\sqrt n}$ de l'intervalle de confiance au niveau 95 % dépend-elle de la fréquence observée $f$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Propriétés de la demi-largeur`, prompt: r`Lesquelles des affirmations suivantes, portant sur la demi-largeur de l'intervalle de confiance au niveau 95 %, sont vraies ?`, type: "multi", options: [r`La demi-largeur de l'intervalle de confiance au niveau 95 % vaut $\dfrac{1}{\sqrt n}$.`, r`Pour une demi-largeur au plus $d$, il faut $n\geq\dfrac{1}{d^2}$.`, r`Pour $d=0{,}02$, la taille minimale est $n=2\,500$.`, r`Pour $d=0{,}05$, la taille minimale est $n=200$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Taille minimale pour une marge de un point`, prompt: r`Quelle est la plus petite taille entière $n$ de l'échantillon permettant une demi-largeur $\dfrac{1}{\sqrt n}$ inférieure ou égale à $0{,}01$ ?`, type: "qcm", options: [r`$n\geq100$`, r`$n\geq1\,000$`, r`$n\geq10\,000$`, r`$n\geq20\,000$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Effet d'une division de la marge par deux`, prompt: r`On divise la demi-largeur $d$ de l'intervalle de confiance par $2$. Par quel facteur faut-il multiplier la taille $n$ de l'échantillon pour conserver la même précision ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$\sqrt2$`, r`$8$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Taille minimale pour quatre centièmes`, prompt: r`Quelle est la plus petite taille entière $n$ de l'échantillon permettant une demi-largeur $\dfrac{1}{\sqrt n}$ inférieure ou égale à $0{,}04$ ?`, type: "numeric", answer: { type: "numeric", value: 625 }, difficulty: 2 },
    { title: r`Doubler la taille suffit-il`, prompt: r`Pour diviser la demi-largeur $\dfrac{1}{\sqrt n}$ d'un intervalle de confiance par $2$, suffit-il de multiplier la taille de l'échantillon par $2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Demi-largeur et échantillonnage`, prompt: r`Lesquelles des affirmations suivantes, portant sur la demi-largeur $\dfrac{1}{\sqrt n}$, sont vraies ?`, type: "multi", options: [r`La demi-largeur $\dfrac{1}{\sqrt n}$ ne dépend pas de la fréquence observée $f$.`, r`Multiplier $n$ par $2$ divise la demi-largeur par $2$.`, r`Pour $n=100$, la demi-largeur vaut $0{,}1$.`, r`Pour $n=400$, la demi-largeur vaut $0{,}05$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Taille minimale pour deux pour cent et demi`, prompt: r`Quelle est la plus petite taille entière $n$ de l'échantillon permettant une demi-largeur $\dfrac{1}{\sqrt n}$ inférieure ou égale à $0{,}025$ ?`, type: "numeric", answer: { type: "numeric", value: 1600 }, difficulty: 3 },
    { title: r`Taille minimale pour une marge de trois points`, prompt: r`On veut une demi-largeur $\dfrac{1}{\sqrt n}$ inférieure ou égale à $0{,}03$. Quelle est la plus petite taille entière $n$ de l'échantillon ?`, type: "qcm", options: [r`$n\geq1\,000$`, r`$n\geq1\,111$`, r`$n\geq34$`, r`$n\geq1\,112$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Taille minimale pour une marge de 1,5 point`, prompt: r`On veut une demi-largeur $\dfrac{1}{\sqrt n}$ inférieure ou égale à $0{,}015$. Quelle est la plus petite taille entière $n$ de l'échantillon ?`, type: "numeric", answer: { type: "numeric", value: 4445 }, difficulty: 3 },
    { title: r`Précision pour neuf cents observations`, prompt: r`Pour $n=900$, la demi-largeur $\dfrac{1}{\sqrt n}$ vaut $\dfrac{1}{30}$. Est-elle inférieure ou égale à $0{,}035$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inégalité stricte sur la demi-largeur`, prompt: r`Quelle est la plus petite taille entière $n$ de l'échantillon pour que la demi-largeur $\dfrac{1}{\sqrt n}$ soit strictement inférieure à $0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 401 }, difficulty: 4 },
    { title: r`Améliorer la précision d'un sondage`, prompt: r`Un sondage sur $n=1\,000$ personnes donne une fréquence observée $f=0{,}52$, donc une demi-largeur d'environ $0{,}0316$. On souhaite une demi-largeur inférieure ou égale à $0{,}02$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La demi-largeur actuelle est d'environ $0{,}0316$.`, r`Il faut une taille $n\geq2\,500$ pour une demi-largeur au plus $0{,}02$.`, r`Il suffit de doubler la taille de l'échantillon pour obtenir une demi-largeur au plus $0{,}02$.`, r`Passer à $n=2\,500$ divise la demi-largeur par environ $1{,}58$ par rapport à $n=1\,000$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Taille minimale pour une marge de un demi point`, prompt: r`Quelle est la plus petite taille entière $n$ de l'échantillon permettant une demi-largeur $\dfrac{1}{\sqrt n}$ inférieure ou égale à $0{,}005$ ?`, type: "qcm", options: [r`$n\geq40\,000$`, r`$n\geq20\,000$`, r`$n\geq4\,000$`, r`$n\geq2\,000$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Mille observations suffisent-elles`, prompt: r`Avec un échantillon de taille $n=1\,000$, peut-on obtenir une demi-largeur $\dfrac{1}{\sqrt n}$ inférieure ou égale à $0{,}02$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Effet d'une division de la marge par trois`, prompt: r`Lesquelles des affirmations suivantes, portant sur la demi-largeur $\dfrac{1}{\sqrt n}$ de l'intervalle de confiance, sont vraies ?`, type: "multi", options: [r`La demi-largeur $\dfrac{1}{\sqrt n}$ ne dépend pas de la fréquence observée $f$.`, r`Pour diviser la demi-largeur par $3$, il faut multiplier la taille de l'échantillon par $3$.`, r`Pour diviser la demi-largeur par $3$, il faut multiplier la taille de l'échantillon par $9$.`, r`Pour $d=0{,}01$, il faut $n\geq10\,000$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Précision pour seize cents observations`, prompt: r`Un échantillon de taille $n=1\,600$ permet-il une demi-largeur $\dfrac{1}{\sqrt n}$ inférieure ou égale à $0{,}025$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur la précision d'un sondage`, prompt: r`Lesquelles des affirmations suivantes, portant sur la précision de l'intervalle de confiance au niveau 95 %, sont vraies ?`, type: "multi", options: [r`Pour une demi-largeur au plus $d$, la condition s'écrit $\dfrac{1}{\sqrt n}\leq d$, c'est-à-dire $n\geq\dfrac{1}{d^2}$.`, r`La demi-largeur de l'intervalle de confiance au niveau 95 % est indépendante de la fréquence observée $f$.`, r`Diviser la marge d'erreur par $2$ oblige à multiplier la taille de l'échantillon par $4$.`, r`Pour $d=0{,}05$, la taille minimale est $n=200$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-probabilites-p8-s5": [
    { title: r`Condition d'échantillonnage pour un intervalle de confiance`, prompt: r`Quelle condition l'échantillon doit-il satisfaire pour que l'intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ ait un sens ?`, type: "qcm", options: [r`L'échantillon doit être aléatoire et représentatif de la population.`, r`L'échantillon doit être constitué de volontaires.`, r`L'échantillon doit être de taille au plus $30$.`, r`L'échantillon doit être prélevé uniquement parmi les proches de l'enquêteur.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer nf pour deux cents observations`, prompt: r`On donne $n=200$ et $f=0{,}04$. Quelle est la valeur de $nf$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Fiabilité d'un échantillon de volontaires`, prompt: r`Un échantillon constitué de volontaires, de taille $n$ assez grande, permet-il d'obtenir un intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ fiable sur toute la population ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Conditions de validité de l'intervalle de confiance`, prompt: r`Lesquelles des conditions suivantes sont nécessaires à la validité de l'intervalle de confiance simplifié ?`, type: "multi", options: [r`L'échantillon doit être aléatoire et représentatif de la population.`, r`Les tirages peuvent être modélisés par un schéma de Bernoulli (indépendants, même probabilité $p$).`, r`La taille $n$ doit être suffisamment grande pour que l'approximation normale s'applique.`, r`Un échantillon non aléatoire de grande taille donne un intervalle de confiance fiable.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Conditions usuelles d'approximation normale`, prompt: r`Parmi les conditions usuelles suivantes, laquelle permet l'application de l'approximation normale ?`, type: "qcm", options: [r`$n\geq5$, $nf\geq30$ et $n(1-f)\geq30$`, r`$n\leq30$, $nf\geq5$ et $n(1-f)\geq5$`, r`$n\geq30$, $nf\geq5$ et $n(1-f)\geq5$`, r`$n\geq30$, $nf\leq5$ et $n(1-f)\leq5$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Pourquoi un échantillon de volontaires trompe`, prompt: r`Pourquoi un échantillon de volontaires peut-il donner un intervalle de confiance court mais faux ?`, type: "qcm", options: [r`Parce que la formule $\dfrac{1}{\sqrt n}$ est fausse.`, r`Parce que le biais de sélection n'est pas corrigé par la taille de l'échantillon.`, r`Parce que les volontaires sont toujours trop nombreux.`, r`Parce que l'intervalle de confiance n'existe pas pour les volontaires.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer n moins nf`, prompt: r`On donne $n=80$ et $f=0{,}92$. Quelle est la valeur de $n(1-f)$ ?`, type: "numeric", answer: { type: "numeric", value: 6.4 }, difficulty: 2 },
    { title: r`Condition sur la taille de l'échantillon`, prompt: r`Un échantillon de taille $n=25$ avec $f=0{,}5$ satisfait-il la condition usuelle $n\geq30$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Tirage sans remise et conditions usuelles`, prompt: r`Lesquelles des affirmations suivantes, portant sur les conditions de validité, sont vraies ?`, type: "multi", options: [r`Un tirage sans remise dans une population très grande devant $n$ peut être assimilé à un tirage avec remise.`, r`Si la population est petite devant $n$, les tirages sans remise sont indépendants.`, r`Pour $n=100$ et $f=0{,}04$, on a $nf=4<5$ : la condition usuelle sur $nf$ n'est pas satisfaite.`, r`La condition $n(1-f)\geq5$ s'écrit aussi $n-nf\geq5$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Calculer n moins nf pour cent vingt observations`, prompt: r`On donne $n=120$ et $f=0{,}94$. Quelle est la valeur de $n(1-f)$ ?`, type: "numeric", answer: { type: "numeric", value: 7.2 }, difficulty: 3 },
    { title: r`Sondage auprès de volontaires`, prompt: r`Un sondage est réalisé auprès de $n=2\,000$ internautes volontaires ; $f=0{,}7$ se déclarent satisfaits. La demi-largeur vaut environ $0{,}022$. Que peut-on dire ?`, type: "qcm", options: [r`L'intervalle de confiance est fiable car $n$ est grand.`, r`L'intervalle de confiance est fiable car sa demi-largeur est petite.`, r`L'échantillon est représentatif car $n\geq30$.`, r`L'intervalle peut être très éloigné de la vérité à cause du biais de sélection, que $n$ ne corrige pas.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Écart entre un intervalle biaisé et la vérité`, prompt: r`Un échantillon non aléatoire de $n=2\,500$ volontaires donne $f=0{,}6$, donc un intervalle affiché $[0{,}58\,;\,0{,}62]$. En réalité, la proportion dans la population vaut $p=0{,}40$. Quel est l'écart entre la borne inférieure $0{,}58$ et $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.18 }, difficulty: 3 },
    { title: r`Vérifier les conditions usuelles pour soixante observations`, prompt: r`Un échantillon aléatoire de taille $n=60$ donne $f=0{,}5$. Les trois conditions usuelles $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$ sont-elles satisfaites ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calculer n moins nf pour cent cinquante observations`, prompt: r`On donne $n=150$ et $f=0{,}96$. Quelle est la valeur de $n(1-f)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Niveau de confiance et biais de sélection`, prompt: r`Lesquelles des affirmations suivantes, portant sur les limites de l'intervalle de confiance, sont vraies ?`, type: "multi", options: [r`Augmenter le niveau de confiance de $95\,\%$ à $99\,\%$ élargit l'intervalle à taille d'échantillon fixée.`, r`Le niveau de $95\,\%$ avec le rayon $\dfrac{1}{\sqrt n}$ est un compromis classique entre précision et confiance.`, r`Augmenter le niveau de confiance à $99\,\%$ rétrécit l'intervalle.`, r`La taille de l'échantillon ne corrige pas un biais de sélection.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Pourquoi un tout petit échantillon ne convient pas`, prompt: r`On prélève un échantillon de taille $n=10$ avec $f=0{,}4$. Pourquoi l'intervalle de confiance simplifié n'est-il pas valable ?`, type: "qcm", options: [r`Car $n=10<30$ : l'approximation normale ne s'applique pas.`, r`Car $f=0{,}4$ est trop grand.`, r`Car la demi-largeur $\dfrac{1}{\sqrt{10}}$ est nulle.`, r`Car la formule n'est valable que pour $n\geq10\,000$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Caractère rare et conditions usuelles`, prompt: r`Pour $n=1\,000$ et $f=0{,}004$, les conditions usuelles $nf\geq5$ et $n(1-f)\geq5$ sont-elles toutes deux satisfaites ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Fiabilité d'un sondage en ligne`, prompt: r`Un sondage en ligne recueille $n=5\,000$ réponses de volontaires et annonce un intervalle de confiance au niveau 95 % de demi-largeur $0{,}014$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Le faible rayon ne garantit pas la fiabilité de l'estimation si l'échantillon n'est pas aléatoire.`, r`La grande taille $n=5\,000$ corrige le biais de sélection.`, r`L'intervalle annoncé suppose que les répondants sont représentatifs de la population.`, r`Un biais de sélection peut rendre l'intervalle très éloigné de la vérité malgré sa petite largeur.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Vérifier les conditions usuelles pour cinquante observations`, prompt: r`Un échantillon aléatoire de taille $n=50$ donne $f=0{,}1$. Les trois conditions usuelles $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$ sont-elles satisfaites ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur les conditions de validité`, prompt: r`Lesquelles des affirmations suivantes, portant sur les conditions de validité de l'intervalle de confiance, sont vraies ?`, type: "multi", options: [r`L'intervalle de confiance simplifié suppose un échantillon aléatoire et représentatif.`, r`Si la population est très grande devant $n$, un tirage sans remise peut être assimilé à un tirage avec remise.`, r`Les conditions usuelles d'approximation sont $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$.`, r`Un échantillon de volontaires de très grande taille donne une estimation sans biais.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-probabilites-p8-s6": [
    { title: r`Quel intervalle quand p est connue`, prompt: r`Quel intervalle utilise-t-on lorsque la proportion $p$ est connue et que l'on veut prévoir la fréquence d'un échantillon à venir ?`, type: "qcm", options: [r`L'intervalle de fluctuation, centré en $p$, de rayon $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$.`, r`L'intervalle de confiance, centré en $f$, de rayon $\dfrac{1}{\sqrt n}$.`, r`L'intervalle de confiance, centré en $p$, de rayon $\dfrac{1}{\sqrt n}$.`, r`L'intervalle de fluctuation, centré en $f$, de rayon $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rayon de confiance pour quatre cents observations`, prompt: r`Pour $n=400$, quelle est la valeur du rayon $\dfrac{1}{\sqrt n}$ de l'intervalle de confiance au niveau 95 % ?`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 1 },
    { title: r`Centre de l'intervalle de fluctuation`, prompt: r`L'intervalle de fluctuation au seuil de 95 % d'une fréquence $F_n$ est-il centré en la fréquence observée $f$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Rôles respectifs des deux intervalles`, prompt: r`Lesquelles des affirmations suivantes, comparant intervalle de fluctuation et intervalle de confiance, sont vraies ?`, type: "multi", options: [r`L'intervalle de fluctuation sert à prévoir la fréquence $F_n$ d'un échantillon à venir lorsque $p$ est connue.`, r`L'intervalle de confiance sert à estimer $p$ inconnue à partir de la fréquence observée $f$.`, r`L'intervalle de fluctuation est centré en $p$ et l'intervalle de confiance est centré en $f$.`, r`L'intervalle de confiance est centré en $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Rayon de l'intervalle de confiance au niveau 95 %`, prompt: r`Quel est le rayon de l'intervalle de confiance au niveau 95 % construit à partir d'une fréquence observée $f$ sur un échantillon de taille $n$ ?`, type: "qcm", options: [r`$\dfrac{p(1-p)}{\sqrt n}$`, r`$1{,}96\sqrt{\dfrac{p(1-p)}{n}}$`, r`$\dfrac{1}{\sqrt n}$`, r`$\dfrac{1}{n}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Passer de p connue à p inconnue`, prompt: r`Que change le fait de ne pas connaître la proportion $p$ lorsque l'on veut estimer cette proportion ?`, type: "qcm", options: [r`On utilise toujours l'intervalle de fluctuation, avec le rayon $\dfrac{1}{\sqrt n}$.`, r`On remplace l'intervalle de fluctuation centré en $p$ par l'intervalle de confiance centré en la fréquence observée $f$.`, r`On remplace l'intervalle de confiance par l'intervalle de fluctuation.`, r`Les deux intervalles ont le même centre.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rayon de fluctuation pour quatre cents observations équilibrées`, prompt: r`Pour $n=400$ et $p=0{,}5$, quelle est la valeur du rayon de fluctuation $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.049 }, difficulty: 2 },
    { title: r`Fluctuation sans p connue`, prompt: r`Peut-on calculer l'intervalle de fluctuation $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$ sans connaître la proportion $p$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Comparer les rayons des deux intervalles`, prompt: r`Lesquelles des affirmations suivantes, portant sur les rayons et les centres des intervalles de fluctuation et de confiance, sont vraies ?`, type: "multi", options: [r`Les deux intervalles se rétrécissent comme $\dfrac{1}{\sqrt n}$ quand $n$ augmente.`, r`Le rayon de l'intervalle de confiance au niveau 95 % dépend de $p$.`, r`Le rayon de l'intervalle de fluctuation dépend de $p$ et de $n$.`, r`Le centre de l'intervalle de fluctuation est $p$, celui de l'intervalle de confiance est $f$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Rayon de fluctuation pour cent observations équilibrées`, prompt: r`Pour $n=100$ et $p=0{,}5$, quelle est la valeur du rayon de fluctuation $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.098 }, difficulty: 3 },
    { title: r`Choisir le bon intervalle pour tester une valeur`, prompt: r`Un statisticien observe $f=0{,}62$ sur un échantillon de taille $n=400$ et veut savoir si la proportion $p$ diffère de $0{,}5$. Peut-il utiliser l'intervalle de fluctuation au seuil de 5 % ?`, type: "qcm", options: [r`Oui, car $n=400$ est grand.`, r`Oui, car $f=0{,}62$ est proche de $0{,}5$.`, r`Oui, en remplaçant $p$ par $f$ dans le rayon.`, r`Non, car l'intervalle de fluctuation exige de connaître $p$ ; on peut construire un intervalle de confiance à partir de $f$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Rayon de fluctuation pour neuf cents observations`, prompt: r`Pour $n=900$ et $p=0{,}2$, quelle est la valeur du rayon de fluctuation $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$, arrondie à $10^{-4}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.0261 }, difficulty: 3 },
    { title: r`Comparer fluctuation et confiance pour quatre cents observations`, prompt: r`Pour $n=400$ et $p=0{,}5$, le rayon de fluctuation $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$ vaut $0{,}049$. Est-il inférieur ou égal au rayon de confiance $\dfrac{1}{\sqrt n}=0{,}05$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Différence des rayons pour cent observations`, prompt: r`Pour $n=100$, le rayon de l'intervalle de confiance au niveau 95 % vaut $0{,}1$ et, pour $p=0{,}5$, le rayon de fluctuation vaut $0{,}098$. Quelle est la différence entre ces deux rayons, à $10^{-3}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.002 }, difficulty: 4 },
    { title: r`Prévoir ou estimer`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'usage des intervalles de fluctuation et de confiance, sont vraies ?`, type: "multi", options: [r`Quand $p$ est connue, on prédit la fréquence $F_n$ d'un échantillon à venir par un intervalle de fluctuation.`, r`Quand $p$ est inconnue, on estime $p$ par un intervalle de confiance centré en $f$.`, r`L'intervalle de fluctuation est centré en $f$.`, r`Les deux intervalles se rétrécissent comme $\dfrac{1}{\sqrt n}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Comparaison des rayons pour cent observations équilibrées`, prompt: r`Pour $n=100$ et $p=0{,}5$, le rayon de fluctuation vaut $0{,}098$ et le rayon de confiance vaut $0{,}1$. Que peut-on dire ?`, type: "qcm", options: [r`Les deux rayons sont proches car $1{,}96\sqrt{\dfrac{p(1-p)}{n}}\leq\dfrac{1}{\sqrt n}$ pour tout $p$, avec quasi-égalité pour $p=0{,}5$.`, r`Le rayon de fluctuation est toujours supérieur au rayon de confiance.`, r`Les deux rayons sont toujours exactement égaux.`, r`Le rayon de confiance dépend de $p$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Égalité exacte des rayons`, prompt: r`À taille $n$ fixée et pour $p=0{,}5$, les rayons $\dfrac{1}{\sqrt n}$ et $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$ sont-ils exactement égaux ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Corriger une confusion entre fluctuation et confiance`, prompt: r`Un élève affirme : « Pour estimer $p$, j'utilise l'intervalle de fluctuation car je connais $f$. » Lesquelles des corrections suivantes sont vraies ?`, type: "multi", options: [r`L'intervalle de fluctuation s'utilise quand $p$ est connue, pas quand on veut l'estimer.`, r`L'intervalle de fluctuation peut se calculer à partir de $f$ en remplaçant $p$ par $f$ dans le rayon.`, r`Pour estimer $p$, on utilise l'intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$.`, r`L'intervalle de confiance est centré en $f$, contrairement à l'intervalle de fluctuation centré en $p$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Comparaison des rayons pour mille observations équilibrées`, prompt: r`Pour $n=1\,000$ et $p=0{,}5$, le rayon de fluctuation vaut $1{,}96\sqrt{\dfrac{0{,}25}{1\,000}}\approx0{,}0310$ et le rayon de confiance vaut $0{,}0316$. Le rayon de fluctuation est-il inférieur au rayon de confiance ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse fluctuation et confiance`, prompt: r`Lesquelles des affirmations suivantes, résumant les différences entre intervalle de fluctuation et intervalle de confiance, sont vraies ?`, type: "multi", options: [r`L'intervalle de fluctuation est centré en $p$ et son rayon fait intervenir $\sqrt{\dfrac{p(1-p)}{n}}$.`, r`L'intervalle de confiance au niveau 95 % est centré en $f$ et son rayon vaut $\dfrac{1}{\sqrt n}$.`, r`L'intervalle de fluctuation sert à prévoir $F_n$ quand $p$ est connue ; l'intervalle de confiance sert à estimer $p$ quand elle est inconnue.`, r`L'intervalle de confiance se calcule sans la fréquence observée $f$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s10": [
    { title: r`Espérance d'une loi binomiale`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$. L'espérance $E(X)$ est égale à :`, type: "qcm", options: [r`$np(1-p)$`, r`$np$`, r`$n(1-p)$`, r`$p^n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Espérance de $\mathcal B(12\,;\,0{,}25)$`, prompt: r`Soit $X\sim\mathcal B(12\,;\,0{,}25)$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Linéarité de l'espérance`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$ admettant une espérance, on a $E(2X+3)=2E(X)+3$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Variance de $\mathcal B(10\,;\,0{,}3)$`, prompt: r`Soit $X\sim\mathcal B(10\,;\,0{,}3)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2.1 }, difficulty: 1 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$. La variance $V(X)$ est égale à :`, type: "qcm", options: [r`$np$`, r`$np^2$`, r`$np(1-p)$`, r`$n^2p(1-p)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Espérance de $\mathcal B(20\,;\,0{,}4)$`, prompt: r`Soit $X\sim\mathcal B(20\,;\,0{,}4)$. Que vaut $E(X)$ ?`, type: "qcm", options: [r`$8$`, r`$4{,}8$`, r`$12$`, r`$3{,}2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variance de $\mathcal B(8\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal B(8\,;\,0{,}5)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Effet d'un changement d'échelle`, prompt: r`Vrai ou faux : pour tout réel $a$ et toute variable aléatoire $X$, on a $V(aX)=aV(X)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Écart-type de $\mathcal B(18\,;\,1/3)$`, prompt: r`Soit $X\sim\mathcal B(18\,;\,\frac{1}{3})$. Que vaut l'écart-type $\sigma(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Espérance, variance et écart-type pour $\mathcal B(10\,;\,0{,}5)$`, prompt: r`Soit $X\sim\mathcal B(10\,;\,0{,}5)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`L'espérance de $X$ vaut $5$.`, r`La variance de $X$ vaut $2{,}5$.`, r`L'écart-type de $X$ vaut $2{,}5$.`, r`$E(X^2)=27{,}5$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Couple espérance-variance pour $\mathcal B(30\,;\,0{,}2)$`, prompt: r`Soit $X\sim\mathcal B(30\,;\,0{,}2)$. Le couple $(E(X)\,;\,V(X))$ est égal à :`, type: "qcm", options: [r`$(6\,;\,6)$`, r`$(4{,}8\,;\,6)$`, r`$(6\,;\,4{,}8)$`, r`$(6\,;\,24)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Retrouver $n$ à partir de $E(X)$ et $V(X)$`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ telle que $E(X)=12$ et $V(X)=7{,}2$. Quelle est la valeur de l'entier $n$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 3 },
    { title: r`Formule de $E(X^2)$`, prompt: r`Vrai ou faux : pour $X\sim\mathcal B(n\,;\,p)$, on a $E(X^2)=np(1-p)+n^2p^2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Majoration de Bienaymé-Tchebychev`, prompt: r`On rappelle l'inégalité de Bienaymé-Tchebychev : pour $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$. Soit $X\sim\mathcal B(100\,;\,0{,}5)$. Quelle majoration obtient-on pour $P(|X-50|\ge20)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 4 },
    { title: r`Propriétés de $\mathcal B(16\,;\,0{,}25)$`, prompt: r`Soit $X\sim\mathcal B(16\,;\,0{,}25)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$E(X)=4$`, r`$V(X)=3$`, r`$\sigma(X)=3$`, r`$P(|X-4|\ge4)\le\frac{3}{16}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Concentration autour de l'espérance pour $\mathcal B(50\,;\,0{,}2)$`, prompt: r`On rappelle que $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$ pour $\delta>0$. Soit $X\sim\mathcal B(50\,;\,0{,}2)$. Quelle majoration obtient-on pour $P(|X-10|\ge10)$ ?`, type: "qcm", options: [r`$0{,}16$`, r`$0{,}8$`, r`$0{,}04$`, r`$0{,}08$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Retrouver $n$ à partir de l'écart-type`, prompt: r`Soit $X\sim\mathcal B(n\,;\,p)$ telle que $E(X)=20$ et $\sigma(X)=2$. Quelle est la valeur de l'entier $n$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 5 },
    { title: r`Inégalité de concentration`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$ d'espérance $E(X)$ et d'écart-type $\sigma(X)$, et pour tout réel $\delta>0$, on a $P(|X-E(X)|\ge\delta)\le\frac{\sigma(X)^2}{\delta^2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Plus petit seuil pour une concentration de $95$ pour cent`, prompt: r`Soit $X\sim\mathcal B(200\,;\,0{,}3)$. On utilise la majoration $P(|X-60|\ge\delta)\le\frac{42}{\delta^2}$ valable pour tout $\delta>0$. Quelle est la plus petite valeur entière de $\delta$ pour laquelle cette majoration est inférieure ou égale à $0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 29 }, difficulty: 6 },
    { title: r`Propriétés de $\mathcal B(100\,;\,0{,}4)$`, prompt: r`Soit $X\sim\mathcal B(100\,;\,0{,}4)$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$E(X)=40$`, r`$V(X)=24$`, r`$\sigma(X)=24$`, r`$P(|X-40|\ge20)\le0{,}06$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s11": [
    { title: r`Énoncé de l'inégalité de Markov`, prompt: r`Soit $Z$ une variable aléatoire positive d'espérance finie et $a>0$. L'inégalité de Markov affirme que :`, type: "qcm", options: [r`$P(Z\ge a)\ge\frac{E(Z)}{a}$`, r`$P(Z\ge a)\le aE(Z)$`, r`$P(Z\ge a)\le\frac{E(Z)}{a}$`, r`$P(Z\ge a)\le\frac{a}{E(Z)}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Application numérique directe`, prompt: r`Soit $Z$ une variable aléatoire positive d'espérance $E(Z)=3$. Quelle majoration l'inégalité de Markov donne-t-elle pour $P(Z\ge6)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Hypothèses de Markov`, prompt: r`Vrai ou faux : l'inégalité $P(Z\ge a)\le\frac{E(Z)}{a}$ s'applique à toute variable aléatoire $Z$ positive d'espérance finie et à tout réel $a>0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Majoration pour une variable à trois valeurs`, prompt: r`Soit $Z$ la variable aléatoire qui prend les valeurs $0$, $5$ et $10$ avec les probabilités respectives $0{,}7$, $0{,}2$ et $0{,}1$. Quelle majoration l'inégalité de Markov donne-t-elle pour $P(Z\ge5)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Inégalité point par point`, prompt: r`Dans la démonstration de l'inégalité de Markov, quelle inégalité vérifiée pour chaque issue $\omega$ utilise-t-on ?`, type: "qcm", options: [r`$Z\le a\,\mathbf 1_{\{Z\ge a\}}$`, r`$Z=a\,\mathbf 1_{\{Z\ge a\}}$`, r`$Z\ge a$ pour toute issue`, r`$Z\ge a\,\mathbf 1_{\{Z\ge a\}}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Quand la majoration est non triviale`, prompt: r`On suppose $E(Z)>0$. L'inégalité de Markov fournit une majoration non triviale, c'est-à-dire strictement inférieure à $1$, de $P(Z\ge a)$ lorsque :`, type: "qcm", options: [r`$a>E(Z)$`, r`$a<E(Z)$`, r`$a=0$`, r`$a<0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Markov pour une loi binomiale`, prompt: r`Soit $X\sim\mathcal B(100\,;\,0{,}3)$. Quelle majoration l'inégalité de Markov donne-t-elle pour $P(X\ge60)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Nécessité de la positivité`, prompt: r`Vrai ou faux : l'inégalité $P(Z\ge a)\le\frac{E(Z)}{a}$ reste vraie pour tout $a>0$ si l'on suppose seulement $Z\ge-5$ au lieu de $Z\ge0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Atteindre une majoration donnée`, prompt: r`Soit $Z$ une variable aléatoire positive d'espérance $E(Z)=10$. Quelle est la plus petite valeur réelle de $a>0$ pour laquelle la majoration $P(Z\ge a)\le\frac{10}{a}$ soit inférieure ou égale à $0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 200 }, difficulty: 3 },
    { title: r`Utiliser Markov avec $E(Z)=4$`, prompt: r`Soit $Z$ une variable aléatoire positive d'espérance $E(Z)=4$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(Z\ge8)\le0{,}5$`, r`$P(Z\ge2)\le0{,}5$`, r`$P(Z\ge16)\le0{,}25$`, r`L'inégalité de Markov donne $P(Z\ge1)\le4$, ce qui est trivial.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Passage à l'espérance dans la démonstration`, prompt: r`Dans la démonstration de l'inégalité de Markov, on part de $Z\ge a\,\mathbf 1_{\{Z\ge a\}}$. En prenant l'espérance, on obtient :`, type: "qcm", options: [r`$E(Z)\le aP(Z\ge a)$`, r`$E(Z)\ge aP(Z\ge a)$`, r`$E(Z)\ge P(Z\ge a)$`, r`$E(Z)=aP(Z\ge a)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Absences dans une classe`, prompt: r`Dans un lycée, chaque élève a une probabilité $0{,}2$ d'être absent un jour donné, indépendamment des autres. Une classe compte $30$ élèves. En utilisant l'inégalité de Markov, quelle majoration obtient-on pour la probabilité qu'au moins $12$ élèves soient absents ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Markov appliqué au carré`, prompt: r`Vrai ou faux : si $Z\ge0$ et $a>0$, l'inégalité de Markov appliquée à $Z^2$ avec le seuil $a^2$ donne $P(Z\ge a)\le\frac{E(Z^2)}{a^2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Majoration par le moment d'ordre deux`, prompt: r`Soit $Z$ une variable aléatoire positive telle que $E(Z^2)=20$. En appliquant l'inégalité de Markov à $Z^2$ avec le seuil $a^2$ pour $a=5$, quelle majoration obtient-on pour $P(Z\ge5)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 4 },
    { title: r`Utiliser Markov avec $E(Z)=6$`, prompt: r`Soit $Z$ une variable aléatoire positive d'espérance $E(Z)=6$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(Z\ge6)\le1$`, r`$P(Z\ge12)\le0{,}5$`, r`$P(Z\ge4)\le1{,}5$`, r`$P(Z\ge2)\le0{,}5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cas d'égalité dans Markov`, prompt: r`Soit $Z\ge0$ d'espérance finie et $a>0$. L'inégalité $P(Z\ge a)\le\frac{E(Z)}{a}$ est une égalité si et seulement si :`, type: "qcm", options: [r`$Z$ est constante égale à $a$`, r`$Z$ ne prend que les valeurs $0$ et $a$ (presque sûrement)`, r`$Z$ ne prend que les valeurs $0$ et $1$`, r`$Z$ est d'espérance nulle`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Comparer Markov sur $Z$ et sur $Z^2$`, prompt: r`Soit $Z$ une variable aléatoire positive telle que $E(Z)=8$ et $E(Z^2)=80$. Quelle est la plus petite valeur entière de $a>0$ pour laquelle la majoration issue de Markov appliquée à $Z^2$ est strictement plus petite que celle issue de Markov appliquée à $Z$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 5 },
    { title: r`Optimalité de la majoration`, prompt: r`Vrai ou faux : pour tous réels $0<m\le a$, il existe une variable aléatoire $Z\ge0$ telle que $E(Z)=m$ et $P(Z\ge a)=\frac{m}{a}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Probabilité maximale sous contrainte de support`, prompt: r`Soit $Z$ une variable aléatoire positive d'espérance $E(Z)=9$ prenant ses valeurs dans $\{0\,;\,3\,;\,12\}$. Quelle est la valeur maximale possible de $P(Z\ge12)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 6 },
    { title: r`Affirmations pour $E(Z)=12$`, prompt: r`Soit $Z$ une variable aléatoire positive d'espérance $E(Z)=12$ prenant ses valeurs dans $\{0\,;\,6\,;\,24\}$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$P(Z\ge24)\le\frac{1}{2}$`, r`$P(Z\ge6)\le2$`, r`$P(Z\ge24)=\frac{1}{2}$ est possible.`, r`$P(Z\ge6)\le\frac{1}{2}$ est toujours vraie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s12": [
    { title: r`Énoncé de l'inégalité de Bienaymé–Tchebychev`, prompt: r`Pour une variable aléatoire finie $X$ et un réel $t>0$, quelle inégalité est l'inégalité de Bienaymé–Tchebychev ?`, type: "qcm", options: [r`$P(|X-E(X)|\ge t)\le \frac{V(X)}{t^2}$`, r`$P(|X-E(X)|\ge t)\le \frac{V(X)}{t}$`, r`$P(|X-E(X)|\ge t)\le \frac{t^2}{V(X)}$`, r`$P(|X-E(X)|\ge t)\ge \frac{V(X)}{t^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Majorer une probabilité par Tchebychev`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=10$ et $V(X)=4$. D'après l'inégalité de Bienaymé–Tchebychev, majorer $P(|X-10|\ge 4)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Variable auxiliaire dans la démonstration`, prompt: r`Dans la démonstration de l'inégalité de Bienaymé–Tchebychev, on applique l'inégalité de Markov à une variable $Z$ avec un seuil $a$. Quels sont $Z$ et $a$ ?`, type: "qcm", options: [r`$Z=X-E(X)$ et $a=t$`, r`$Z=(X-E(X))^2$ et $a=t$`, r`$Z=(X-E(X))^2$ et $a=t^2$`, r`$Z=|X-E(X)|$ et $a=t^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Propriétés de base de l'inégalité de Tchebychev`, prompt: r`Quelles affirmations sur l'inégalité de Bienaymé–Tchebychev sont vraies ?`, type: "multi", options: [r`Elle s'applique à toute variable aléatoire finie $X$`, r`Elle est valable pour tout réel $t>0$`, r`Elle s'obtient en appliquant l'inégalité de Markov à $Z=(X-E(X))^2$`, r`Elle fournit une minoration de $P(|X-E(X)|\ge t)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Soit $X$ une variable aléatoire de loi binomiale $\mathcal B(20\,;\,0{,}3)$. Calculer la variance $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 4.2 }, difficulty: 2 },
    { title: r`Variance de la fréquence empirique`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Que vaut $V(F_n)$ ?`, type: "qcm", options: [r`$p(1-p)$`, r`$\frac{p(1-p)}{n}$`, r`$np(1-p)$`, r`$\frac{p(1-p)}{n^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Borne de Tchebychev pour une fréquence`, prompt: r`Soit $X\sim\mathcal B(100\,;\,0{,}2)$ et $F=\frac{X}{100}$. En utilisant l'inégalité de Bienaymé–Tchebychev, majorer $P(|F-0{,}2|\ge 0{,}1)$.`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 2 },
    { title: r`Affirmations sur la fréquence empirique`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(F_n)=p$`, r`$V(F_n)=\frac{p(1-p)}{n}$`, r`$p(1-p)\le\frac14$`, r`$P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Borne universelle de Tchebychev`, prompt: r`Soit $F_n$ la fréquence empirique associée à $n=1000$ épreuves de Bernoulli de paramètre $p$. En utilisant la majoration universelle $P(|F_n-p|\ge\varepsilon)\le\frac{1}{4n\varepsilon^2}$, majorer $P(|F_n-p|\ge 0{,}1)$.`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 3 },
    { title: r`Maximum de p(1-p)`, prompt: r`Pour $p\in[0\,;\,1]$, quelle est la valeur maximale de $p(1-p)$ ?`, type: "short", answer: { type: "short", accepted: ["1/4"] }, difficulty: 3 },
    { title: r`Borne de Tchebychev dans la loi des grands nombres`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$. Pour $\varepsilon>0$, quelle majoration de $P(|F_n-p|\ge\varepsilon)$ donne l'inégalité de Bienaymé–Tchebychev ?`, type: "qcm", options: [r`$\frac{p(1-p)}{n\varepsilon}$`, r`$\frac{1}{4n\varepsilon}$`, r`$\frac{p(1-p)}{n^2\varepsilon^2}$`, r`$\frac{p(1-p)}{n\varepsilon^2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Seuil de n pour la loi des grands nombres`, prompt: r`On veut garantir $P(|F_n-p|\ge 0{,}1)\le 0{,}05$ pour tout $p\in[0\,;\,1]$, en utilisant la borne $\frac{1}{4n\varepsilon^2}$. Quel est le plus petit entier $n$ qui convient ?`, type: "numeric", answer: { type: "numeric", value: 500 }, difficulty: 3 },
    { title: r`Étapes de la démonstration de la loi des grands nombres`, prompt: r`Dans la démonstration de la loi faible des grands nombres par l'inégalité de Bienaymé–Tchebychev, quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(F_n)=\frac{V(X_n)}{n^2}=\frac{p(1-p)}{n}$`, r`Pour $\varepsilon>0$ fixé, $\frac{1}{4n\varepsilon^2}$ tend vers $0$ quand $n\to+\infty$`, r`On en déduit que $P(|F_n-p|\ge\varepsilon)$ tend vers $0$ quand $n\to+\infty$`, r`Pour $n$ fixé, la borne $\frac{1}{4n\varepsilon^2}$ tend vers $0$ quand $\varepsilon\to 0^+$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Tchebychev pour une loi uniforme discrète`, prompt: r`Soit $X$ une variable aléatoire uniforme sur $\{1\,;\,2\,;\,3\,;\,4\}$. Calculer $V(X)$, puis majorer $P(|X-E(X)|\ge 2)$ par l'inégalité de Bienaymé–Tchebychev.`, type: "numeric", answer: { type: "numeric", value: 0.3125 }, difficulty: 4 },
    { title: r`Majoration ou minoration`, prompt: r`L'inégalité de Bienaymé–Tchebychev donne-t-elle une majoration ou une minoration de $P(|X-E(X)|\ge t)$ ?`, type: "short", answer: { type: "short", accepted: ["majoration"] }, difficulty: 4 },
    { title: r`Application numérique de Tchebychev`, prompt: r`Soit $X_{400}\sim\mathcal B(400\,;\,0{,}5)$ et $F_{400}=\frac{X_{400}}{400}$. Quelle valeur obtient-on pour la borne $\frac{1}{4n\varepsilon^2}$ avec $n=400$ et $\varepsilon=0{,}05$ ?`, type: "qcm", options: [r`$0{,}25$`, r`$0{,}05$`, r`$0{,}5$`, r`$0{,}0025$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Cas d'égalité dans l'inégalité de Tchebychev`, prompt: r`Soit $X$ une variable aléatoire telle que $P(X=0)=\frac12$ et $P(X=4)=\frac12$. Pour quelle valeur de $t>0$ l'inégalité de Bienaymé–Tchebychev est-elle une égalité ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Bilan de la démonstration de la loi des grands nombres`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $X_n\sim\mathcal B(n\,;\,p)$, on a $V(X_n)=np(1-p)$`, r`L'inégalité de Tchebychev appliquée à $F_n$ donne $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$`, r`Comme $p(1-p)\le\frac14$, on obtient $P(|F_n-p|\ge\varepsilon)\le\frac{1}{4n\varepsilon^2}$`, r`Pour $\varepsilon=0{,}1$ et $n=100$, la borne $\frac{1}{4n\varepsilon^2}$ vaut $0{,}025$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Inégalité des moments`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=0$, $V(X)=1$ et $E(|X|^3)=2$. En appliquant l'inégalité de Markov à $|X|^3$, majorer $P(|X|\ge 2)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
    { title: r`Inégalité utilisée dans la démonstration`, prompt: r`Quelle inégalité applique-t-on à $Z=(X-E(X))^2$ pour démontrer l'inégalité de Bienaymé–Tchebychev ?`, type: "short", answer: { type: "short", accepted: ["Markov", "inégalité de Markov"] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s13": [
    { title: r`Condition pour garantir une erreur de 0,05`, prompt: r`Pour garantir $P(|F_n-p|\ge\varepsilon)\le 0{,}05$ à l'aide de la borne de Tchebychev $\frac{1}{4n\varepsilon^2}$, il suffit que :`, type: "qcm", options: [r`$n\ge \frac{5}{\varepsilon^2}$`, r`$n\ge \frac{1}{4\varepsilon^2}$`, r`$n\ge \frac{5}{\varepsilon}$`, r`$n\le \frac{5}{\varepsilon^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Seuil de n pour une précision de 0,1`, prompt: r`Pour garantir $P(|F_n-p|\ge\varepsilon)\le 0{,}05$ par la borne de Tchebychev, on utilise le seuil $n\ge\frac{5}{\varepsilon^2}$. Quel est le plus petit entier $n$ qui convient pour $\varepsilon=0{,}1$ ?`, type: "numeric", answer: { type: "numeric", value: 500 }, difficulty: 1 },
    { title: r`Borne universelle de Tchebychev`, prompt: r`Pour $F_n=\frac{X_n}{n}$ avec $X_n\sim\mathcal B(n\,;\,p)$, quelle borne universelle l'inégalité de Bienaymé–Tchebychev donne-t-elle pour $P(|F_n-p|\ge\varepsilon)$ ?`, type: "qcm", options: [r`$\frac{p(1-p)}{n\varepsilon}$`, r`$\frac{1}{4n\varepsilon}$`, r`$\frac{1}{4n\varepsilon^2}$`, r`$\frac{1}{4n^2\varepsilon^2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Qualités de la majoration de Tchebychev`, prompt: r`Quelles affirmations sur la majoration de Tchebychev $\frac{1}{4n\varepsilon^2}$ sont vraies ?`, type: "multi", options: [r`La majoration de Tchebychev est explicite : elle ne demande aucune approximation`, r`Elle est valable pour tout $p\in[0\,;\,1]$`, r`Elle est souvent très pessimiste par rapport à la valeur réelle`, r`Elle donne la valeur exacte de $P(|F_n-p|\ge\varepsilon)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Seuil de n pour une précision de 0,02`, prompt: r`Pour garantir $P(|F_n-p|\ge\varepsilon)\le 0{,}05$ par la borne de Tchebychev, on utilise le seuil $n\ge\frac{5}{\varepsilon^2}$. Calculer ce seuil pour $\varepsilon=0{,}02$.`, type: "numeric", answer: { type: "numeric", value: 12500 }, difficulty: 2 },
    { title: r`Ordre de grandeur pour une précision de 0,01`, prompt: r`Pour garantir $P(|F_n-p|\ge 0{,}01)\le 0{,}05$ par la borne de Tchebychev, quel ordre de grandeur de $n$ suffit ?`, type: "qcm", options: [r`$500$`, r`$50\,000$`, r`$5\,000$`, r`$500\,000$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Seuil de n pour une précision de 0,05`, prompt: r`Pour garantir $P(|F_n-p|\ge\varepsilon)\le 0{,}05$ par la borne de Tchebychev, on utilise le seuil $n\ge\frac{5}{\varepsilon^2}$. Quel est le plus petit entier $n$ qui convient pour $\varepsilon=0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 2000 }, difficulty: 2 },
    { title: r`Valeurs de n qui garantissent la borne`, prompt: r`Pour $\varepsilon=0{,}1$, quelles valeurs de $n$ garantissent $P(|F_n-p|\ge 0{,}1)\le 0{,}05$ par la borne de Tchebychev $\frac{1}{4n\varepsilon^2}$ ?`, type: "multi", options: [r`$n=400$`, r`$n=500$`, r`$n=1000$`, r`$n=2000$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Borne de Tchebychev pour n égal 10 000`, prompt: r`Calculer la borne de Tchebychev $\frac{1}{4n\varepsilon^2}$ pour $n=10\,000$ et $\varepsilon=0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Coefficient du seuil pour un risque de 0,05`, prompt: r`Pour garantir $P(|F_n-p|\ge\varepsilon)\le 0{,}05$, la borne de Tchebychev conduit à $n\ge\frac{a}{\varepsilon^2}$. Que vaut le nombre $a$ ?`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 3 },
    { title: r`Condition générale pour un risque alpha`, prompt: r`Pour $\alpha\in\,]0\,;\,1[$, à quelle condition sur $n$ la borne $\frac{1}{4n\varepsilon^2}$ est-elle inférieure ou égale à $\alpha$ ?`, type: "qcm", options: [r`$n\ge \frac{1}{4\alpha\varepsilon}$`, r`$n\ge \frac{\alpha}{4\varepsilon^2}$`, r`$n\ge \frac{4\alpha}{\varepsilon^2}$`, r`$n\ge \frac{1}{4\alpha\varepsilon^2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Seuil de n pour un risque de 0,01`, prompt: r`Pour garantir $P(|F_n-p|\ge\varepsilon)\le\alpha$ par la borne de Tchebychev, il suffit que $n\ge\frac{1}{4\alpha\varepsilon^2}$. Quel est le plus petit entier $n$ qui convient pour $\alpha=0{,}01$ et $\varepsilon=0{,}1$ ?`, type: "numeric", answer: { type: "numeric", value: 2500 }, difficulty: 3 },
    { title: r`Tchebychev face à la valeur réelle`, prompt: r`Pour $n=10\,000$, $p=0{,}5$ et $\varepsilon=0{,}01$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La borne de Tchebychev vaut $0{,}25$`, r`La valeur réelle $P(|F_n-p|\ge 0{,}01)$ vaut environ $0{,}0455$`, r`La borne de Tchebychev est très pessimiste : elle est plus de cinq fois supérieure à la valeur réelle`, r`La valeur réelle dépasse la borne de Tchebychev`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Quotient borne sur valeur réelle`, prompt: r`Pour $n=10\,000$, $p=0{,}5$ et $\varepsilon=0{,}01$, la borne de Tchebychev vaut $0{,}25$ et la valeur réelle approchée vaut $0{,}0455$. Calculer le quotient $\frac{0{,}25}{0{,}0455}$ et donner sa partie entière.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Comparaison de la borne et de la valeur réelle`, prompt: r`Pour $n=10\,000$, $p=0{,}5$ et $\varepsilon=0{,}01$, la borne de Tchebychev vaut $0{,}25$ et la valeur réelle vaut environ $0{,}0455$. La borne de Tchebychev est-elle plus grande ou plus petite que la valeur réelle ?`, type: "short", answer: { type: "short", accepted: ["plus grande"] }, difficulty: 4 },
    { title: r`Précision garantie pour n égal 10 000`, prompt: r`Pour $n=10\,000$, à quelle condition sur $\varepsilon>0$ la borne $\frac{1}{4n\varepsilon^2}$ est-elle inférieure ou égale à $0{,}05$ ?`, type: "qcm", options: [r`$\varepsilon\ge\frac{1}{\sqrt{2000}}$`, r`$\varepsilon\ge\frac{1}{2000}$`, r`$\varepsilon\ge\frac{1}{\sqrt{200}}$`, r`$\varepsilon\ge\frac{1}{40}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Seuil de n pour un risque de 0,01 et une précision de 0,02`, prompt: r`Pour garantir $P(|F_n-p|\ge\varepsilon)\le\alpha$ par la borne de Tchebychev, il suffit que $n\ge\frac{1}{4\alpha\varepsilon^2}$. Quel est le plus petit entier $n$ qui convient pour $\alpha=0{,}01$ et $\varepsilon=0{,}02$ ?`, type: "numeric", answer: { type: "numeric", value: 62500 }, difficulty: 5 },
    { title: r`Synthèse sur l'ordre de grandeur`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $\varepsilon=0{,}01$, la borne de Tchebychev garantit $P(|F_n-p|\ge 0{,}01)\le 0{,}05$ dès que $n\ge 50\,000$`, r`Pour $n=10\,000$, $p=0{,}5$ et $\varepsilon=0{,}01$, la borne de Tchebychev vaut $0{,}25$`, r`La valeur réelle $P(|F_n-p|\ge 0{,}01)$ pour $n=10\,000$ et $p=0{,}5$ est d'environ $0{,}0455$`, r`La borne de Tchebychev est toujours plus petite que la valeur réelle`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Seuil de n pour une borne de 0,001`, prompt: r`Soit $X_n\sim\mathcal B(n\,;\,p)$. On veut que la borne de Tchebychev $\frac{1}{4n\varepsilon^2}$ soit inférieure ou égale à $10^{-3}$ avec $\varepsilon=0{,}1$. Quel est le plus petit entier $n$ ?`, type: "numeric", answer: { type: "numeric", value: 25000 }, difficulty: 6 },
    { title: r`n égal 10 000 suffit-il pour 0,01`, prompt: r`Pour $\varepsilon=0{,}01$, la borne de Tchebychev impose $n\ge 50\,000$. Le nombre $n=10\,000$ suffit-il pour garantir $P(|F_n-p|\ge 0{,}01)\le 0{,}05$ par cette borne ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s14": [
    { title: r`Énoncé de l'inégalité de Hoeffding`, prompt: r`Soit $Y_1,\dots,Y_n$ des variables de Bernoulli indépendantes de même paramètre $p$, $X_n=Y_1+\cdots+Y_n$ et $F_n=\frac{X_n}{n}$. Pour tout $\varepsilon>0$, l'inégalité de Hoeffding affirme que :`, type: "qcm", options: [r`$P(|F_n-p|\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$`, r`$P(|F_n-p|\ge\varepsilon)\le e^{-2n\varepsilon^2}$`, r`$P(|F_n-p|\ge\varepsilon)\le 2e^{-n\varepsilon^2}$`, r`$P(|F_n-p|\ge\varepsilon)\le \frac{1}{4n\varepsilon^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Exposant de la borne de Hoeffding`, prompt: r`Dans la borne de Hoeffding $2e^{-2n\varepsilon^2}$, calculer $2n\varepsilon^2$ pour $n=50$ et $\varepsilon=0{,}1$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Expression de la fonction phi`, prompt: r`Dans la démonstration de l'inégalité de Hoeffding, on pose $\varphi_p(t)=\ln\left((1-p)e^{-pt}+pe^{(1-p)t}\right)$. Quelle expression égale à $\varphi_p(t)$ obtient-on en factorisant par $e^{-pt}$ ?`, type: "qcm", options: [r`$\ln((1-p)e^{pt}+pe^{(1-p)t})$`, r`$(1-p)e^{-pt}+pe^{(1-p)t}$`, r`$-pt+\ln(1-p+pe^t)$`, r`$-pt+\ln(1-p+p e^{-t})$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Propriétés de l'inégalité de Hoeffding`, prompt: r`Quelles affirmations sur l'inégalité de Hoeffding sont vraies ?`, type: "multi", options: [r`L'inégalité de Hoeffding s'applique à une somme de variables de Bernoulli indépendantes de même paramètre $p$`, r`Elle est valable pour tout $\varepsilon>0$`, r`Elle fait intervenir une décroissance exponentielle en $n$`, r`Elle est au programme de Terminale`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Variance d'une variable de Bernoulli`, prompt: r`Soit $Y$ une variable aléatoire de Bernoulli de paramètre $p=0{,}3$. Calculer la variance $V(Y)$.`, type: "numeric", answer: { type: "numeric", value: 0.21 }, difficulty: 2 },
    { title: r`Espérance de l'exponentielle de S n`, prompt: r`Dans la démonstration de l'inégalité de Hoeffding, on pose $S_n=\sum_{i=1}^{n}(Y_i-p)$. Que vaut $E(e^{tS_n})$ ?`, type: "qcm", options: [r`$\left((1-p)e^{pt}+pe^{(1-p)t}\right)^n$`, r`$\left((1-p)e^{-pt}+pe^{(1-p)t}\right)^n$`, r`$n\left((1-p)e^{-pt}+pe^{(1-p)t}\right)$`, r`$\left((1-p)e^{-pt}+pe^{pt}\right)^n$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Maximum de la dérivée seconde de phi`, prompt: r`Dans la démonstration, on montre que $\varphi_p''(t)=u(t)(1-u(t))$ avec $u(t)\in\,]0\,;\,1[$. Quelle est la valeur maximale de $\varphi_p''(t)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Égalités et inégalités de la démonstration`, prompt: r`Quelles affirmations sont vraies dans la démonstration de l'inégalité de Hoeffding ?`, type: "multi", options: [r`$\varphi_p(0)=0$`, r`$\varphi_p'(0)=0$`, r`$\varphi_p(t)\le\frac{t^2}{8}$`, r`$\varphi_p''(t)\ge\frac14$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Exposant pour n égal 100 et epsilon égal 0,2`, prompt: r`Pour $n=100$ et $\varepsilon=0{,}2$, calculer l'exposant $2n\varepsilon^2$ qui apparaît dans la borne de Hoeffding $2e^{-2n\varepsilon^2}$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Limite de la borne de Hoeffding`, prompt: r`Dans l'inégalité de Hoeffding, la probabilité est majorée par $2e^{-2n\varepsilon^2}$. Ce membre de droite tend-il vers $0$ quand $n\to+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Choix optimal du paramètre t`, prompt: r`Dans la démonstration, on obtient $P(S_n\ge a)\le e^{-ta+nt^2/8}$. Quelle valeur de $t$ minimise l'exposant $-ta+\frac{nt^2}{8}$ ?`, type: "qcm", options: [r`$t=\frac{a}{n}$`, r`$t=\frac{2a}{n}$`, r`$t=\frac{n}{4a}$`, r`$t=\frac{4a}{n}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculer le paramètre t optimal`, prompt: r`Quelle valeur de $t$ annule la dérivée de l'exposant $-ta+\frac{nt^2}{8}$ lorsque $a=2$ et $n=8$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Fin de la démonstration de Hoeffding`, prompt: r`Quelles affirmations sont vraies à la fin de la démonstration de l'inégalité de Hoeffding ?`, type: "multi", options: [r`En remplaçant chaque $Y_i$ par $1-Y_i$, on obtient $P(S_n\le -a)\le e^{-2a^2/n}$`, r`$P(|S_n|\ge a)=P(S_n\ge a)+P(S_n\le -a)$`, r`En prenant $a=n\varepsilon$, on obtient $P(|F_n-p|\ge\varepsilon)\le2e^{-2n\varepsilon^2}$`, r`L'inégalité de Hoeffding décroît comme $\frac{1}{n}$ quand $n\to+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur numérique de la borne de Hoeffding`, prompt: r`Pour $n=100$ et $\varepsilon=0{,}1$, la borne de Hoeffding vaut $2e^{-2}$. Donner sa valeur arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 0.27, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Type de décroissance de la borne de Hoeffding`, prompt: r`Quelle décroissance en $n$ l'inégalité de Hoeffding donne-t-elle : polynomiale ou exponentielle ?`, type: "short", answer: { type: "short", accepted: ["exponentielle"] }, difficulty: 4 },
    { title: r`Borne de Hoeffding pour n égal 100 et epsilon égal 0,2`, prompt: r`Pour $n=100$ et $\varepsilon=0{,}2$, quelle valeur approche le mieux la borne de Hoeffding $2e^{-2n\varepsilon^2}$ ?`, type: "qcm", options: [r`$2e^{-8}\approx0{,}00067$`, r`$2e^{-4}\approx0{,}0366$`, r`$e^{-8}\approx0{,}00034$`, r`$2e^{-2}\approx0{,}2707$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Seuil de n pour la borne de Hoeffding`, prompt: r`Pour $\varepsilon=0{,}1$, quel est le plus petit entier $n$ tel que $2e^{-2n\varepsilon^2}\le0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 185 }, difficulty: 5 },
    { title: r`Étapes clés de la démonstration de Hoeffding`, prompt: r`Quelles affirmations sont vraies dans la démonstration de l'inégalité de Hoeffding ?`, type: "multi", options: [r`L'indépendance des $Y_i$ permet d'écrire $E(e^{tS_n})=\prod_{i=1}^{n}E(e^{t(Y_i-p)})$`, r`On a $E(e^{t(Y_i-p)})=(1-p)e^{-pt}+pe^{(1-p)t}$`, r`L'inégalité de Markov appliquée à $e^{tS_n}$ donne $P(S_n\ge a)\le e^{-ta}E(e^{tS_n})$`, r`Le choix optimal de $t$ est $t=\frac{n}{4a}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Écart entre Hoeffding et Tchebychev`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, la borne de Tchebychev vaut $0{,}25$ et celle de Hoeffding vaut $2e^{-2}$. Calculer la différence $2e^{-2}-0{,}25$, arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 0.02, tolerance: 0.005 }, difficulty: 6 },
    { title: r`Inégalité appliquée à l'exponentielle`, prompt: r`Dans la démonstration de l'inégalité de Hoeffding, quelle inégalité applique-t-on à la variable positive $e^{tS_n}$ ?`, type: "short", answer: { type: "short", accepted: ["Markov", "inégalité de Markov"] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s15": [
    { title: r`Borne de Tchebychev pour epsilon égal 0,1`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, quelle est la borne de Tchebychev $\frac{1}{4n\varepsilon^2}$ ?`, type: "qcm", options: [r`$0{,}25$`, r`$0{,}05$`, r`$0{,}0625$`, r`$0{,}2707$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Borne de Tchebychev pour epsilon égal 0,2`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, calculer la borne de Tchebychev $\frac{1}{4n\varepsilon^2}$.`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 1 },
    { title: r`Borne de Hoeffding pour epsilon égal 0,1`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, quelle est la borne de Hoeffding $2e^{-2n\varepsilon^2}$ ?`, type: "qcm", options: [r`$e^{-2}\approx0{,}1353$`, r`$2e^{-1}\approx0{,}7358$`, r`$2e^{-2}\approx0{,}2707$`, r`$2e^{-8}\approx0{,}00067$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Trois valeurs pour epsilon égal 0,1`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La borne de Tchebychev vaut $0{,}25$`, r`La borne de Hoeffding vaut $2e^{-2}\approx0{,}2707$`, r`La valeur exacte vaut environ $0{,}0569$`, r`La valeur exacte est supérieure à la borne de Tchebychev`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur exacte pour une loi binomiale`, prompt: r`Soit $X\sim\mathcal B(4\,;\,0{,}5)$. Calculer la probabilité exacte $P(|X-2|\ge 2)$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 2 },
    { title: r`Borne la plus fine pour epsilon égal 0,2`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, laquelle des deux bornes de Tchebychev et de Hoeffding est la plus petite ?`, type: "qcm", options: [r`La borne de Tchebychev, qui vaut $0{,}0625$`, r`La borne de Hoeffding, qui vaut $2e^{-8}\approx0{,}00067$`, r`Les deux bornes sont égales`, r`La borne de Hoeffding, qui vaut $2e^{-2}\approx0{,}2707$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Probabilité d'une queue de la loi binomiale`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, la valeur exacte vaut $P(|X_n-50|\ge20)=2P(X_n\ge70)\approx0{,}0000785$. Calculer $P(X_n\ge70)\times10^5$, arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 3.93, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Trois valeurs pour epsilon égal 0,2`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La borne de Tchebychev vaut $0{,}0625$`, r`La borne de Hoeffding vaut $2e^{-8}\approx0{,}00067$`, r`La valeur exacte vaut environ $0{,}0000785$`, r`La borne de Tchebychev est plus petite que celle de Hoeffding`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calculer n epsilon au carré`, prompt: r`Pour $n=100$ et $\varepsilon=0{,}2$, calculer le produit $n\varepsilon^2$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Tchebychev contre Hoeffding pour epsilon égal 0,1`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, la borne de Tchebychev est-elle plus petite que celle de Hoeffding ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Rapport des deux bornes pour epsilon égal 0,2`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, par quel facteur (environ) la borne de Hoeffding est-elle plus petite que celle de Tchebychev ?`, type: "qcm", options: [r`$2$`, r`$10$`, r`$1000$`, r`$100$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Quotient exact Tchebychev sur Hoeffding`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, calculer le quotient $\frac{0{,}0625}{2e^{-8}}$ et l'arrondir à l'unité.`, type: "numeric", answer: { type: "numeric", value: 93 }, difficulty: 3 },
    { title: r`Comparaison des trois valeurs pour epsilon égal 0,1`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La valeur exacte $0{,}0569$ est inférieure à la borne de Tchebychev $0{,}25$`, r`La valeur exacte $0{,}0569$ est inférieure à la borne de Hoeffding $0{,}2707$`, r`Pour $\varepsilon=0{,}1$, la borne de Tchebychev est plus fine que celle de Hoeffding`, r`Pour $\varepsilon=0{,}1$, la borne de Hoeffding est plus fine que celle de Tchebychev`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Quotient Tchebychev sur valeur exacte`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, la borne de Tchebychev vaut $0{,}25$ et la valeur exacte vaut $0{,}0569$. Calculer le quotient $\frac{0{,}25}{0{,}0569}$, arrondi au dixième.`, type: "numeric", answer: { type: "numeric", value: 4.4, tolerance: 0.05 }, difficulty: 4 },
    { title: r`Quelle borne est la plus fine pour epsilon égal 0,2`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, quelle inégalité donne la borne la plus fine : Tchebychev ou Hoeffding ?`, type: "short", answer: { type: "short", accepted: ["Hoeffding"] }, difficulty: 4 },
    { title: r`Effet de l'augmentation de epsilon`, prompt: r`Pour $n=100$ et $p=0{,}5$, que se passe-t-il pour les deux bornes quand $\varepsilon$ passe de $0{,}1$ à $0{,}2$ ?`, type: "qcm", options: [r`Les deux bornes diminuent, et Hoeffding devient beaucoup plus petite que Tchebychev`, r`Les deux bornes augmentent`, r`La borne de Tchebychev diminue mais celle de Hoeffding augmente`, r`Les deux bornes restent constantes`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Première valeur où Hoeffding devient plus fine`, prompt: r`Pour $n=100$ et $p=0{,}5$, pour quelle valeur de $\varepsilon$ parmi $0{,}05$, $0{,}1$, $0{,}15$ et $0{,}2$ la borne de Hoeffding devient-elle pour la première fois plus petite que celle de Tchebychev ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 5 },
    { title: r`Rôle des inégalités de concentration`, prompt: r`Quelles affirmations sur les inégalités de concentration sont vraies ?`, type: "multi", options: [r`L'inégalité de Markov s'applique à une variable positive`, r`L'inégalité de Bienaymé–Tchebychev décroît comme $\frac{1}{n}$ en fonction de $n$`, r`L'inégalité de Hoeffding décroît exponentiellement en $n$`, r`Les inégalités de concentration donnent la valeur exacte d'une probabilité`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Quotient Hoeffding sur valeur exacte`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, la borne de Hoeffding vaut $0{,}00067$ et la valeur exacte vaut environ $0{,}0000785$. Calculer le quotient $\frac{0{,}00067}{0{,}0000785}$, arrondi à l'unité.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
    { title: r`Position de la valeur exacte`, prompt: r`Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, la valeur exacte $0{,}0000785$ est-elle supérieure ou inférieure à la borne de Hoeffding $0{,}00067$ ?`, type: "short", answer: { type: "short", accepted: ["inférieure"] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s21": [
    { title: r`Qualité d'un échantillon pour généraliser un sondage`, prompt: r`Quel type d'échantillon permet de généraliser les résultats d'un sondage à toute la population ?`, type: "qcm", options: [r`Un échantillon de convenance.`, r`Un échantillon aléatoire.`, r`Un échantillon de volontaires.`, r`Un échantillon choisi par le sondeur.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Fréquence observée sur deux cents simulations`, prompt: r`On simule $200$ fois une expérience de Bernoulli et l'on observe $50$ succès. Quelle est la fréquence observée $f$ des succès ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Convergence de la fréquence simulée`, prompt: r`Lorsque le nombre $n$ de simulations augmente, la fréquence observée $F_n$ se rapproche-t-elle de la probabilité théorique $p$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Étapes d'une simulation probabiliste`, prompt: r`Quelles étapes sont nécessaires pour mener une simulation probabiliste et l'exploiter ?`, type: "multi", options: [r`Choisir un modèle probabiliste adapté à l'expérience.`, r`Répéter l'expérience simulée un grand nombre de fois.`, r`Comparer la fréquence simulée à la probabilité théorique ou à un intervalle de fluctuation.`, r`Conclure à partir d'une seule répétition sans modèle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Rayon de l'intervalle de confiance pour mille vingt-quatre individus`, prompt: r`Un échantillon aléatoire de taille $n=1024$ donne une fréquence observée $f$. Quelle est la valeur du rayon $\frac{1}{\sqrt n}$ de l'intervalle de confiance au niveau $95\,\%$ du programme ?`, type: "numeric", answer: { type: "numeric", value: 0.03125 }, difficulty: 2 },
    { title: r`Intervalle de confiance d'une simulation de quatre cents tirages`, prompt: r`Une simulation de $n=400$ répétitions donne une fréquence observée $f=0{,}62$. L'intervalle de confiance au niveau $95\,\%$ du programme est :`, type: "qcm", options: [r`$\left[0{,}57\,;\,0{,}67\right]$`, r`$\left[0{,}52\,;\,0{,}72\right]$`, r`$\left[0{,}61\,;\,0{,}63\right]$`, r`$\left[0{,}60\,;\,0{,}64\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Fréquence de succès pour cinq cents simulations`, prompt: r`On réalise $500$ simulations d'une expérience de Bernoulli et l'on compte $80$ succès. Quelle est la fréquence observée $f$ des succès ?`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 2 },
    { title: r`Compatibilité d'une fréquence simulée avec le modèle`, prompt: r`On simule $n=1000$ répétitions d'une expérience de Bernoulli de paramètre $p=0{,}3$ et l'on observe une fréquence $f=0{,}48$. Cette fréquence appartient-elle à l'intervalle de fluctuation $\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Variabilité de la fréquence observée d'un échantillon à l'autre`, prompt: r`On prélève plusieurs échantillons de même taille $n$ dans une même population de proportion $p$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La fréquence observée $F_n$ varie d'un échantillon à l'autre.`, r`La fréquence observée $F_n$ prend ses valeurs autour de $p$.`, r`La fréquence observée $F_n$ est toujours exactement égale à $p$.`, r`L'écart type de $F_n$ diminue lorsque la taille $n$ augmente.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Nombre de simulations pour un rayon de zéro virgule zéro un`, prompt: r`Quelle est la plus petite taille $n$ d'un échantillon pour laquelle le rayon $\frac{1}{\sqrt n}$ de l'intervalle de confiance du programme est inférieur ou égal à $0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 10000 }, difficulty: 3 },
    { title: r`Taille minimale pour une marge d'erreur de trois pour cent`, prompt: r`Un sondeur souhaite que le rayon $\frac{1}{\sqrt n}$ de son intervalle de confiance au niveau $95\,\%$ soit inférieur ou égal à $0{,}03$. Quelle est la taille minimale $n$ de l'échantillon ?`, type: "qcm", options: [r`$n=1000$`, r`$n=1111$`, r`$n=1112$`, r`$n=2500$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre minimal de succès dépassant la borne supérieure`, prompt: r`On simule $n=2500$ répétitions d'une expérience de Bernoulli de paramètre $p=0{,}6$. Quelle est la plus petite valeur de $X_n$ pour laquelle la fréquence observée $F_n=\frac{X_n}{n}$ dépasse la borne supérieure $p+\frac{1}{\sqrt n}$ de l'intervalle de fluctuation du programme ?`, type: "numeric", answer: { type: "numeric", value: 1551 }, difficulty: 3 },
    { title: r`Sondage, biais et échantillon aléatoire`, prompt: r`À propos des sondages et des biais d'échantillonnage, quelles affirmations sont vraies ?`, type: "multi", options: [r`Un échantillon de volontaires peut être biaisé.`, r`Interroger seulement les personnes faciles à joindre expose à un biais de sélection.`, r`Un intervalle de confiance corrige un biais de sélection.`, r`Un échantillon aléatoire est nécessaire pour appliquer la formule de l'intervalle de confiance.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Simulation de dix mille lancers et fréquence observée`, prompt: r`On simule $n=10\,000$ lancers d'une pièce équilibrée, donc $p=0{,}5$, et l'on observe une fréquence de pile $f=0{,}512$. Cette fréquence appartient-elle à l'intervalle de fluctuation $\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Taille d'un échantillon simulé à partir de son intervalle de confiance`, prompt: r`Une simulation de $n$ répétitions fournit une fréquence observée $f=0{,}40$ et l'intervalle de confiance $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ vaut $[0{,}38\,;\,0{,}42]$. Quelle est la taille $n$ de l'échantillon simulé ?`, type: "numeric", answer: { type: "numeric", value: 2500 }, difficulty: 4 },
    { title: r`Nouvelle taille pour diviser le rayon par deux`, prompt: r`Un sondage réalisé sur $n=1000$ personnes donne un intervalle de confiance de rayon $\frac{1}{\sqrt{1000}}$. Quelle taille $n'$ faut-il pour que le rayon soit divisé par $2$ ?`, type: "qcm", options: [r`$n'=2000$`, r`$n'=4000$`, r`$n'=8000$`, r`$n'=10\,000$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Taille minimale pour un rayon de zéro virgule zéro zéro cinq`, prompt: r`Quelle est la plus petite taille $n$ d'échantillon pour laquelle le rayon $\frac{1}{\sqrt n}$ de l'intervalle de confiance du programme est inférieur ou égal à $0{,}005$ ?`, type: "numeric", answer: { type: "numeric", value: 40000 }, difficulty: 5 },
    { title: r`Interprétation d'une simulation de dix mille lancers de dé`, prompt: r`On simule $n=10\,000$ lancers d'un dé équilibré et l'on observe une fréquence de six $f=0{,}1712$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La fréquence observée $f$ est proche de la probabilité théorique $p=\frac16\approx0{,}1667$.`, r`La fréquence $f$ appartient à l'intervalle de fluctuation $\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$.`, r`On peut conclure avec certitude que le dé est truqué.`, r`La fréquence simulée est exactement égale à $\frac16$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Compatibilité d'une fréquence simulée de zéro virgule cinq cent quarante-huit`, prompt: r`On simule $n=2500$ répétitions d'une expérience de Bernoulli de paramètre $p=0{,}5$ et l'on observe une fréquence $f=0{,}548$. La proportion $p$ appartient-elle à l'intervalle de confiance $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Nombre de personnes supplémentaires pour diviser le rayon par deux`, prompt: r`Un institut a sondé $n=2500$ personnes. Pour diviser par $2$ le rayon $\frac{1}{\sqrt n}$ de son intervalle de confiance, combien de personnes supplémentaires doit-il interroger ?`, type: "qcm", options: [r`$2500$`, r`$5000$`, r`$7500$`, r`$10\,000$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s22": [
    { title: r`Définition d'une population`, prompt: r`Une population est :`, type: "qcm", options: [r`Un ensemble fini ou infini d'individus sur lesquels on étudie un caractère.`, r`Un ensemble qui est toujours fini et qui contient exactement les $n$ individus de l'échantillon prélevé.`, r`L'ensemble des échantillons successifs prélevés dans la population.`, r`Le nombre total de succès observés dans l'échantillon prélevé.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Proportion de succès dans une population de deux cents individus`, prompt: r`Une population compte $N=200$ individus, dont $K=50$ présentent le caractère étudié. Quelle est la proportion $p=\frac{K}{N}$ de succès dans la population ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Statistique calculée sur l'échantillon`, prompt: r`La fréquence observée $F_n=\frac{X_n}{n}$ est-elle une statistique calculée sur l'échantillon ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Notations d'un échantillonnage`, prompt: r`À propos des notations utilisées pour décrire un échantillonnage, quelles affirmations sont vraies ?`, type: "multi", options: [r`La proportion de succès dans la population est notée $p$.`, r`La taille de l'échantillon est notée $n$.`, r`Le nombre de succès dans l'échantillon est noté $X_n$.`, r`La fréquence observée dans l'échantillon est notée $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Nombre de succès pour une fréquence de zéro virgule trois`, prompt: r`Un échantillon de taille $n=250$ donne une fréquence observée $F_n=0{,}3$. Quel est le nombre de succès $X_n$ observés dans cet échantillon ?`, type: "numeric", answer: { type: "numeric", value: 75 }, difficulty: 2 },
    { title: r`Calcul de la fréquence observée`, prompt: r`Sur un échantillon de taille $n=400$, on observe $X_n=92$ succès. La fréquence observée $F_n$ vaut :`, type: "qcm", options: [r`$0{,}92$`, r`$0{,}23$`, r`$0{,}48$`, r`$0{,}023$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Proportion dans une population de mille deux cents individus`, prompt: r`Dans une population de $N=1200$ individus, on compte $K=360$ succès. Quelle est la proportion $p$ de succès dans cette population ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Fréquence observée et proportion`, prompt: r`Une population a une proportion de succès $p=0{,}4$. Un échantillon de taille $n=100$ donne $X_n=37$ succès. La fréquence observée $F_n=\frac{X_n}{n}$ est-elle égale à $0{,}37$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Statistiques observées sur un échantillon`, prompt: r`Quelles affirmations sont vraies à propos des statistiques observées sur un échantillon ?`, type: "multi", options: [r`La fréquence observée $F_n$ est égale à $\frac{X_n}{n}$.`, r`Le nombre de succès $X_n$ est un entier compris entre $0$ et $n$.`, r`La fréquence observée $F_n$ est toujours égale à la proportion $p$ de la population.`, r`La fréquence observée $F_n$ varie d'un échantillon à l'autre.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Taille d'échantillon pour trente-six succès`, prompt: r`Un échantillon donne $X_n=36$ succès et une fréquence observée $F_n=0{,}15$. Quelle est la taille $n$ de cet échantillon ?`, type: "numeric", answer: { type: "numeric", value: 240 }, difficulty: 3 },
    { title: r`Comparaison de deux échantillons de même taille`, prompt: r`Une population a une proportion $p=0{,}5$. Deux échantillons de taille $n=100$ donnent des fréquences observées $F_1=0{,}44$ et $F_2=0{,}57$. Que peut-on dire ?`, type: "qcm", options: [r`$F_1$ et $F_2$ sont égales car les échantillons ont la même taille.`, r`$F_1$ et $F_2$ sont toutes deux égales à $p$.`, r`Ce sont deux réalisations différentes de la même variable $F_n$.`, r`La fréquence la plus grande est nécessairement la plus proche de $p$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Variance de la fréquence observée pour cinq cents individus`, prompt: r`Dans le modèle de tirages indépendants, quelle est la variance de la fréquence observée $F_n$ pour $n=500$ et $p=0{,}4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.00048 }, difficulty: 3 },
    { title: r`Espérance et variance de la fréquence observée`, prompt: r`Dans le modèle de tirages indépendants d'une expérience de Bernoulli de paramètre $p$, quelles affirmations sont vraies à propos de $F_n=\frac{X_n}{n}$ ?`, type: "multi", options: [r`L'espérance de $F_n$ est égale à $p$.`, r`La variance de $F_n$ vaut $\frac{p(1-p)}{n}$.`, r`L'écart type de $F_n$ diminue lorsque $n$ augmente.`, r`L'espérance de $F_n$ vaut $np$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Stabilité de la fréquence observée quand la taille augmente`, prompt: r`À proportion $p$ fixée, l'écart type de la fréquence observée $F_n$, égal à $\sqrt{\frac{p(1-p)}{n}}$, diminue-t-il lorsque la taille $n$ de l'échantillon augmente ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Écart type de la fréquence observée pour mille six cents individus`, prompt: r`Dans le modèle de tirages indépendants, quel est l'écart type de la fréquence observée $F_n$ pour $n=1600$ et $p=0{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0125 }, difficulty: 4 },
    { title: r`Taille minimale pour un écart type de zéro virgule zéro un`, prompt: r`Dans le modèle de tirages indépendants avec $p=0{,}5$, quelle est la plus petite taille $n$ de l'échantillon pour laquelle l'écart type de $F_n$ est inférieur ou égal à $0{,}01$ ?`, type: "qcm", options: [r`$n=1000$`, r`$n=1600$`, r`$n=5000$`, r`$n=2500$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Espérance du nombre de succès pour deux mille cinq cents individus`, prompt: r`Une population compte $N=2500$ individus, dont $K=600$ succès. On prélève un échantillon de taille $n=200$ dans le modèle de tirages indépendants. Quelle est l'espérance de $X_n$ ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 5 },
    { title: r`Effet de la taille de l'échantillon sur la fréquence observée`, prompt: r`Dans le modèle de tirages indépendants, avec une proportion $p=0{,}3$ fixée, quelles affirmations sont vraies ?`, type: "multi", options: [r`L'espérance de $F_n$ reste égale à $0{,}3$ quelle que soit la taille $n$.`, r`La variance de $F_n$ est divisée par $2$ lorsque la taille $n$ est multipliée par $2$.`, r`L'écart type de $F_n$ est divisé par $2$ lorsque la taille $n$ est multipliée par $4$.`, r`La variance de $F_n$ est multipliée par $2$ lorsque la taille $n$ est multipliée par $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Écart type de la fréquence observée pour neuf cents individus`, prompt: r`Une population a une proportion $p=0{,}6$. Dans le modèle de tirages indépendants, avec $n=900$, l'écart type de $F_n$ vaut $\sqrt{\frac{0{,}6\times0{,}4}{900}}$. Cet écart type est-il égal à $0{,}02$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Comparaison des écarts types de deux échantillons`, prompt: r`Pour une même population de proportion $p=0{,}5$, on considère deux échantillons indépendants de tailles respectives $n_1=100$ et $n_2=400$. Que peut-on dire des écarts types de $F_{n_1}$ et $F_{n_2}$ ?`, type: "qcm", options: [r`L'écart type de $F_{n_2}$ est la moitié de celui de $F_{n_1}$.`, r`L'écart type de $F_{n_2}$ est le quart de celui de $F_{n_1}$.`, r`Les deux écarts types sont égaux.`, r`L'écart type de $F_{n_1}$ est la moitié de celui de $F_{n_2}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s23": [
    { title: r`Loi du tirage avec remise`, prompt: r`Lorsque l'on prélève un échantillon de taille $n$ par tirages avec remise (ou tirages indépendants) dans une population de proportion $p$, la loi de $X_n$ est :`, type: "qcm", options: [r`La loi binomiale $\mathcal B(n\,;\,p)$.`, r`La loi hypergéométrique de paramètres $N$, $K$ et $n$.`, r`La loi uniforme sur $\{0\,;\,\dots\,;\,n\}$.`, r`La loi de Bernoulli de paramètre $p$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance de X_n pour un tirage sans remise`, prompt: r`Dans une population de $N=50$ individus dont $K=20$ succès, on prélève sans remise un échantillon de taille $n=5$. Quelle est l'espérance $E(X_n)$ du nombre de succès ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Modèle exact avec remise`, prompt: r`Lorsque chaque individu est remis en place avant le tirage suivant, le modèle du schéma de Bernoulli $X_n\sim\mathcal B(n\,;\,p)$ est-il exact ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Caractéristiques du tirage avec remise`, prompt: r`Quelles affirmations sont vraies à propos d'un tirage avec remise (ou de tirages indépendants et identiques) ?`, type: "multi", options: [r`Chaque tirage est indépendant du précédent.`, r`La probabilité de succès reste égale à $p$ à chaque tirage.`, r`La loi de $X_n$ est la loi binomiale $\mathcal B(n\,;\,p)$.`, r`La loi de $X_n$ est la loi hypergéométrique.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Probabilité hypergéométrique pour cinq individus`, prompt: r`Dans une population de $N=5$ individus dont $K=2$ succès, on prélève sans remise un échantillon de taille $n=2$. Quelle est la probabilité d'obtenir exactement $X_2=1$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 2 },
    { title: r`Loi du tirage sans remise`, prompt: r`Lorsque l'on prélève un échantillon de taille $n$ par tirages sans remise dans une population finie de $N$ individus dont $K$ succès, la loi de $X_n$ est :`, type: "qcm", options: [r`La loi binomiale $\mathcal B(n\,;\,p)$.`, r`La loi hypergéométrique de paramètres $N$, $K$ et $n$.`, r`La loi de Bernoulli de paramètre $p=\frac KN$.`, r`La loi normale centrée réduite, qui ne dépend ni de $N$, ni de $K$, ni de $n$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Probabilité hypergéométrique pour l'exemple du cours`, prompt: r`Dans une population de $N=10$ individus dont $K=3$ succès, on prélève sans remise un échantillon de taille $n=4$. Quelle est la probabilité d'obtenir exactement $X_4=2$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Comparaison hypergéométrique et binomiale`, prompt: r`Dans l'exemple $N=10$, $K=3$, $n=4$, la probabilité $P(X_4=2)$ vaut $0{,}3$ pour la loi hypergéométrique et $0{,}2646$ pour la loi binomiale $\mathcal B(4\,;\,0{,}3)$. La probabilité hypergéométrique est-elle supérieure à la probabilité binomiale ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la loi hypergéométrique`, prompt: r`À propos de la loi hypergéométrique d'un tirage sans remise, quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(X_n=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$.`, r`$E(X_n)=n\frac KN=np$.`, r`$V(X_n)=np(1-p)\frac{N-n}{N-1}$.`, r`$V(X_n)=np(1-p)$ pour tout tirage sans remise.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité hypergéométrique pour dix individus`, prompt: r`Dans une population de $N=10$ individus dont $K=4$ succès, on prélève sans remise un échantillon de taille $n=3$. Quelle est la probabilité d'obtenir exactement $X_3=2$ succès ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 3 },
    { title: r`Facteur correctif de la variance hypergéométrique`, prompt: r`Pour un tirage sans remise dans une population de taille $N$, le facteur correctif $\frac{N-n}{N-1}$ de la variance est :`, type: "qcm", options: [r`Toujours strictement supérieur à $1$.`, r`Inférieur ou égal à $1$, donc moins dispersé que le modèle binomial.`, r`Égal à $n$ pour tout $n$.`, r`Indépendant de la taille $n$ de l'échantillon prélevé, donc toujours égal à $1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Variance hypergéométrique pour vingt-cinq individus`, prompt: r`Dans une population de $N=25$ individus dont $K=10$ succès, on prélève sans remise un échantillon de taille $n=5$. Quelle est la variance $V(X_n)$ du nombre de succès ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Approximation binomiale du tirage sans remise`, prompt: r`À propos de l'approximation de la loi hypergéométrique par la loi binomiale, quelles affirmations sont vraies ?`, type: "multi", options: [r`Lorsque $N\ge10n$, le facteur correctif $\frac{N-n}{N-1}$ est voisin de $1$.`, r`Lorsque $N\ge10n$, la loi hypergéométrique peut être approchée par la loi binomiale $\mathcal B(n\,;\,p)$.`, r`L'approximation est exacte pour toute population finie.`, r`Le facteur correctif est toujours strictement supérieur à $1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Facteur correctif pour une population de mille individus`, prompt: r`Pour une population de $N=1000$ individus et un échantillon de taille $n=50$, le facteur correctif $\frac{N-n}{N-1}$ est-il supérieur à $0{,}9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Facteur correctif pour cent un individus`, prompt: r`Pour une population de $N=101$ individus et un échantillon de taille $n=11$, que vaut le facteur correctif $\frac{N-n}{N-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.9 }, difficulty: 4 },
    { title: r`Cas où l'approximation binomiale est justifiée`, prompt: r`Dans lequel des cas suivants le tirage sans remise peut-il être approché par un tirage avec remise selon la règle $N\ge10n$ ?`, type: "qcm", options: [r`$N=40$ et $n=5$`, r`$N=80$ et $n=9$`, r`$N=150$ et $n=15$`, r`$N=300$ et $n=40$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Écart entre variance hypergéométrique et variance binomiale`, prompt: r`Dans une population de $N=16$ individus dont $K=8$ succès, on prélève sans remise un échantillon de taille $n=4$. De combien la variance hypergéométrique $V(X_n)=np(1-p)\frac{N-n}{N-1}$ est-elle inférieure à la variance binomiale $np(1-p)$ de même $n$ et de même $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 5 },
    { title: r`Comparaison des deux modèles d'échantillonnage`, prompt: r`Pour une même population de proportion $p$ et une même taille $n$, quelles affirmations sont vraies en comparant le tirage avec remise et le tirage sans remise ?`, type: "multi", options: [r`L'espérance de $X_n$ est la même dans les deux modèles et vaut $np$.`, r`La variance est plus petite dans le modèle sans remise que dans le modèle avec remise lorsque $n>1$.`, r`Le facteur correctif $\frac{N-n}{N-1}$ est inférieur à $1$ lorsque $n>1$.`, r`La loi hypergéométrique et la loi binomiale coïncident exactement pour toute population finie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Approximation par la loi binomiale pour vingt mille individus`, prompt: r`Un échantillon de taille $n=200$ est prélevé sans remise dans une population de $N=20\,000$ individus. La condition $N\ge10n$ permettant d'approcher la loi hypergéométrique par la loi binomiale est-elle vérifiée ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Comparaison des probabilités hypergéométrique et binomiale`, prompt: r`Dans une population de $N=10$ individus dont $K=3$ succès, on prélève sans remise un échantillon de taille $n=4$. On compare $P(X_4=2)$ pour la loi hypergéométrique et pour la loi binomiale $\mathcal B(4\,;\,0{,}3)$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La probabilité hypergéométrique vaut $0{,}3$, la probabilité binomiale vaut $0{,}2646$, donc la loi hypergéométrique donne une probabilité plus grande.`, r`La probabilité hypergéométrique vaut $0{,}2646$, la probabilité binomiale vaut $0{,}3$.`, r`Les deux probabilités sont égales à $0{,}3$.`, r`La probabilité hypergéométrique est nulle.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s24": [
    { title: r`Demi-largeur d'un intervalle`, prompt: r`Un échantillon aléatoire de taille $n=400$ donne une fréquence $f=0,52$. Que vaut la demi-largeur $\frac{1}{\sqrt n}$ de l'intervalle de confiance ?`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 1 },
    { title: r`Échantillon de convenance`, prompt: r`Vrai ou faux : un échantillon de convenance permet d'estimer sans biais une proportion $p$ de la population.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Condition de validité de la formule`, prompt: r`Un intervalle de confiance calculé par $f\pm\frac{1}{\sqrt n}$ est valable en principe si :`, type: "qcm", options: [r`l'échantillon est aléatoire et les tirages sont indépendants ou la population est très grande devant $n$.`, r`l'échantillon est choisi parmi des volontaires.`, r`les non-réponses sont toutes ignorées sans discussion.`, r`la population est entièrement contenue dans l'échantillon.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Borne inférieure d'un intervalle`, prompt: r`Pour $n=2500$ et $f=0,48$, que vaut la borne inférieure de l'intervalle $f\pm\frac{1}{\sqrt n}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.46 }, difficulty: 1 },
    { title: r`Reconnaître un sondage stratifié`, prompt: r`Comment appelle-t-on un sondage où l'on divise la population en catégories et où l'on tire un échantillon dans chaque catégorie ?`, type: "qcm", options: [r`Un échantillon de convenance.`, r`Un sondage aléatoire simple.`, r`Un sondage stratifié.`, r`Un sondage par volontaires.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Taille minimale pour une marge de $0,04$`, prompt: r`Quelle est la plus petite taille entière $n$ telle que $\frac{1}{\sqrt n}\le 0,04$ ?`, type: "numeric", answer: { type: "numeric", value: 625 }, difficulty: 2 },
    { title: r`Non-réponses et biais`, prompt: r`Vrai ou faux : les non-réponses peuvent introduire un biais que l'intervalle $f\pm\frac{1}{\sqrt n}$ ne mesure pas.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Sondage en ligne non contrôlé`, prompt: r`Un journal interroge uniquement les internautes qui visitent son site pour estimer l'opinion de toute la population. Quel est le problème principal ?`, type: "qcm", options: [r`Le calcul de $f\pm\frac{1}{\sqrt n}$ est impossible dès que $n>1000$.`, r`La population est toujours trop grande devant l'échantillon.`, r`Les tirages sont trop indépendants les uns des autres.`, r`L'échantillon n'est pas aléatoire et présente un biais de sélection.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Rayon pour $n=1600$`, prompt: r`Un échantillon aléatoire de taille $n=1600$ donne une fréquence $f=0,63$. Que vaut le rayon $\frac{1}{\sqrt n}$ de l'intervalle de confiance ?`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 3 },
    { title: r`Principes des sondages`, prompt: r`Parmi les affirmations suivantes sur les sondages, lesquelles sont vraies ?`, type: "multi", options: [r`Un échantillon aléatoire simple nécessite une liste exhaustive de la population.`, r`Un échantillon stratifié tire dans chaque catégorie de la population.`, r`La formule $f\pm\frac{1}{\sqrt n}$ corrige automatiquement un biais de sélection.`, r`Les non-réponses peuvent être une source de biais.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Taille minimale pour une marge de $0,02$`, prompt: r`Quelle est la plus petite taille entière $n$ telle que $\frac{1}{\sqrt n}\le 0,02$ ?`, type: "numeric", answer: { type: "numeric", value: 2500 }, difficulty: 3 },
    { title: r`Population très grande`, prompt: r`Vrai ou faux : si la population est très grande devant $n$, on peut appliquer la formule $f\pm\frac{1}{\sqrt n}$ à un échantillon aléatoire simple.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Non-réponses dans un échantillon aléatoire`, prompt: r`On interroge un échantillon aléatoire de $1000$ personnes ; $30\%$ ne répondent pas. On calcule un intervalle de confiance sur les seuls répondants. Que peut-on dire ?`, type: "qcm", options: [r`L'intervalle est exact, car les répondants sont nécessairement représentatifs.`, r`L'intervalle ne tient pas compte du biais potentiel dû aux non-réponses.`, r`Les non-réponses diminuent automatiquement la marge d'erreur.`, r`Il suffit de multiplier $n$ par $2$ pour supprimer ce biais.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Retrouver la taille de l'échantillon`, prompt: r`Un sondage aléatoire simple de taille $n$ donne une fréquence $f=0,35$ et un rayon $\frac{1}{\sqrt n}=0,05$. Quelle est la valeur de $n$ ?`, type: "numeric", answer: { type: "numeric", value: 400 }, difficulty: 4 },
    { title: r`Situations à biais de sélection`, prompt: r`Parmi les situations suivantes, lesquelles produisent un biais de sélection ?`, type: "multi", options: [r`Interroger les internautes volontaires d'un site pour estimer l'opinion de toute la population.`, r`Tirer au sort des individus sur une liste exhaustive de la population.`, r`Interroger les premiers passants d'une rue commerçante pour décrire toute la ville.`, r`Interroger uniquement les clients d'un magasin pour estimer l'avis de tous les habitants.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Longueur totale strictement bornée`, prompt: r`Pour que l'intervalle $f\pm\frac{1}{\sqrt n}$ ait une longueur totale strictement inférieure à $0,05$, quelle est la plus petite taille entière $n$ ?`, type: "numeric", answer: { type: "numeric", value: 1601 }, difficulty: 4 },
    { title: r`Validité malgré un grand échantillon`, prompt: r`Vrai ou faux : le calcul d'un intervalle $f\pm\frac{1}{\sqrt n}$ reste valable si l'échantillon est choisi parmi les volontaires d'un site web, à condition que $n\ge 1000$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 5 },
    { title: r`Interpréter un intervalle de confiance`, prompt: r`Un sondage aléatoire simple de $1000$ personnes donne $52\%$ d'avis favorables, avec une marge d'environ $3,2$ points. Lequel des énoncés suivants est correct ?`, type: "qcm", options: [r`La marge d'erreur est nulle, car l'échantillon est aléatoire.`, r`La marge d'erreur mesure seulement le biais de sélection.`, r`Sous les hypothèses du modèle aléatoire, l'intervalle $[48,8\%\,;\,55,2\%]$ est un intervalle de confiance de niveau $95\%$ pour la proportion dans la population.`, r`Pour diviser la marge par $2$, il suffit de multiplier $n$ par $2$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Rayon avec réponses exploitables`, prompt: r`Un échantillon aléatoire de $2500$ personnes est tiré ; $1600$ répondent. En supposant les répondants comparables aux non-répondants, quel rayon $\frac{1}{\sqrt n}$ utilise-t-on en prenant $n=1600$ ?`, type: "numeric", answer: { type: "numeric", value: 0.025 }, difficulty: 6 },
    { title: r`Bilan sur la qualité d'un sondage`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour diviser par $2$ la demi-largeur $\frac{1}{\sqrt n}$, il faut multiplier $n$ par $4$.`, r`Un sondage stratifié peut reposer sur un tirage aléatoire dans chaque strate.`, r`La formule $f\pm\frac{1}{\sqrt n}$ permet de corriger un échantillon de convenance.`, r`Les non-réponses sont une source possible de biais.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s25": [
    { title: r`Probabilité de succès simulée`, prompt: r`Un générateur fournit $U$ réparti uniformément sur $[0\,;\,1[$. On déclare le succès lorsque $U<0,35$. Que vaut la probabilité de succès ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 1 },
    { title: r`Règle de décision du succès`, prompt: r`Vrai ou faux : pour simuler une épreuve de Bernoulli de paramètre $p$, on déclare le succès lorsque $U\ge p$, où $U$ est tiré uniformément dans $[0\,;\,1[$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Rôle de la variable $X$`, prompt: r`Dans l'algorithme qui simule un schéma de Bernoulli de paramètres $n$ et $p$, que représente la variable $X$ à la fin de la boucle ?`, type: "qcm", options: [r`Le nombre d'échecs.`, r`Le nombre de succès.`, r`La dernière valeur de $U$.`, r`Le nombre d'épreuves $n$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité d'échec simulée`, prompt: r`On simule une épreuve de Bernoulli en déclarant le succès lorsque $U<0,7$, avec $U$ uniforme sur $[0\,;\,1[$. Que vaut la probabilité d'échec ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Estimer $P(X\ge 60)$ par simulation`, prompt: r`Pour estimer $P(X\ge 60)$ avec $X\sim\mathcal B(100\,;\,0,5)$ par simulation, que fait-on ?`, type: "qcm", options: [r`On calcule exactement un coefficient binomial sans simuler.`, r`On tire une seule valeur de $X$ et on conclut.`, r`On remplace $p$ par $60$ dans l'algorithme.`, r`On répète $N$ simulations et on compte la fréquence des cas où $X\ge 60$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Écart type d'une fréquence simulée`, prompt: r`On estime une probabilité par la fréquence observée sur $N=2500$ simulations indépendantes. Si la probabilité vaut $p=0,5$, que vaut $\sqrt{\frac{p(1-p)}{N}}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.01 }, difficulty: 2 },
    { title: r`Portée épistémologique d'une simulation`, prompt: r`Vrai ou faux : une simulation de $N$ essais fournit une démonstration rigoureuse d'une probabilité.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Majoration de l'écart type`, prompt: r`Pour $N=10\,000$ simulations, par quelle valeur $\frac{1}{2\sqrt N}$ l'écart type $\sqrt{\frac{p(1-p)}{N}}$ est-il majoré ?`, type: "qcm", options: [r`$0,005$`, r`$0,01$`, r`$0,0005$`, r`$0,05$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Rayon d'un intervalle simulé`, prompt: r`On estime une probabilité par la fréquence obtenue sur $N=400$ simulations. Que vaut le rayon $\frac{1}{\sqrt N}$ de l'intervalle de confiance à $95\%$ ?`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 3 },
    { title: r`Apports et limites de la simulation`, prompt: r`Parmi les affirmations suivantes sur la simulation, lesquelles sont vraies ?`, type: "multi", options: [r`Elle permet de conjecturer une probabilité.`, r`Elle permet de contrôler un modèle ou un calcul.`, r`Elle remplace toujours une démonstration.`, r`Elle permet d'étudier des phénomènes trop compliqués pour un calcul exact.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Nombre de simulations pour un rayon de $0,01$`, prompt: r`Quelle est la plus petite taille entière $N$ telle que le rayon $\frac{1}{\sqrt N}$ de l'intervalle de confiance simulé soit au plus $0,01$ ?`, type: "numeric", answer: { type: "numeric", value: 10000 }, difficulty: 3 },
    { title: r`Majoration à $N=10\,000$`, prompt: r`Vrai ou faux : avec $N=10\,000$ simulations, la majoration $\sqrt{\frac{p(1-p)}{N}}\le\frac{1}{2\sqrt N}$ donne un écart type au plus $0,005$ pour la fréquence simulée.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Intervalle de confiance simulé`, prompt: r`On répète $N=10\,000$ simulations et la fréquence observée de l'événement est $\hat f=0,028$. Quel intervalle de confiance à $95\%$ obtient-on par la formule $\hat f\pm\frac{1}{\sqrt N}$ ?`, type: "qcm", options: [r`$[0,008\,;\,0,048]$`, r`$[0,027\,;\,0,029]$`, r`$[0,018\,;\,0,038]$`, r`$[0,020\,;\,0,036]$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Probabilité exacte pour un petit schéma`, prompt: r`On simule $X\sim\mathcal B(2\,;\,0,3)$ en comptant les succès de deux épreuves indépendantes. Quelle probabilité exacte le modèle attribue-t-il à l'événement $X=2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.09 }, difficulty: 4 },
    { title: r`Générateurs pseudo-aléatoires`, prompt: r`Parmi les affirmations suivantes sur les générateurs pseudo-aléatoires, lesquelles sont vraies ?`, type: "multi", options: [r`Un générateur pseudo-aléatoire est déterministe.`, r`Fixer une graine rend une simulation reproductible.`, r`Les nombres produits sont réellement indépendants au sens physique.`, r`Les générateurs réels peuvent être contrôlés par des tests statistiques.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Rayon simulé au plus $0,0025$`, prompt: r`Quelle est la plus petite taille entière $N$ telle que le rayon $\frac{1}{\sqrt N}$ de l'intervalle de confiance simulé soit au plus $0,0025$ ?`, type: "numeric", answer: { type: "numeric", value: 160000 }, difficulty: 4 },
    { title: r`Calcul exact contre simulation`, prompt: r`Vrai ou faux : pour de petits $n$, on préfère le calcul exact avec les coefficients binomiaux plutôt qu'une estimation simulée de $P(X=k)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Formule de l'intervalle simulé`, prompt: r`On estime une probabilité par une fréquence simulée $\hat f$ sur $N$ répétitions indépendantes. Quel intervalle de confiance de niveau $95\%$ utilise-t-on ?`, type: "qcm", options: [r`$\left[\hat f-\frac{1}{N}\,;\,\hat f+\frac{1}{N}\right]$`, r`$\left[\hat f-\frac{1}{\sqrt N}\,;\,\hat f+\frac{1}{\sqrt N}\right]$`, r`$\left[\hat f-\sqrt N\,;\,\hat f+\sqrt N\right]$`, r`$\left[\hat f-\frac{1}{2\sqrt N}\,;\,\hat f+\frac{1}{2\sqrt N}\right]$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Borne supérieure d'un intervalle simulé`, prompt: r`Sur $N=2500$ simulations indépendantes, la fréquence observée d'un événement vaut $\hat f=0,062$. Que vaut la borne supérieure de l'intervalle de confiance à $95\%$ $\hat f\pm\frac{1}{\sqrt N}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.082 }, difficulty: 6 },
    { title: r`Bilan sur la simulation`, prompt: r`Parmi les affirmations suivantes sur la simulation, lesquelles sont vraies ?`, type: "multi", options: [r`La simulation permet de conjecturer une probabilité ou de contrôler un modèle.`, r`Une valeur simulée est approchée et dépend du générateur.`, r`Augmenter $N$ rend la simulation infaillible et dispense de toute démonstration.`, r`Fixer une graine permet de rendre une simulation reproductible.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s26": [
    { title: r`Espérance d'une fréquence`, prompt: r`On estime une probabilité $p=0,3$ par la fréquence observée $F_n$ sur $n$ tirages indépendants. Que vaut $E(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Écrire le modèle`, prompt: r`Vrai ou faux : avant tout calcul d'une probabilité $P(A)$, il faut écrire le modèle : univers, hypothèses et loi de la variable $X$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Contrôler une probabilité`, prompt: r`Après un calcul, on obtient $P(A)=1,08$. Que doit-on faire ?`, type: "qcm", options: [r`L'accepter, car toute valeur proche de $1$ est possible.`, r`Vérifier le modèle et les calculs, car une probabilité doit appartenir à $[0\,;\,1]$.`, r`La remplacer par $1,08-1=0,08$.`, r`La multiplier par $100$ pour obtenir un pourcentage.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Majoration de l'écart type`, prompt: r`Pour $n=100$, que vaut la majoration $\frac{1}{2\sqrt n}$ de l'écart type d'une fréquence ?`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 1 },
    { title: r`Effet d'un quadruplement de $n$`, prompt: r`Pour un échantillon aléatoire de taille $n$, que devient le rayon $\frac{1}{\sqrt n}$ lorsqu'on remplace $n$ par $4n$ ?`, type: "qcm", options: [r`Il est multiplié par $2$.`, r`Il est inchangé.`, r`Il est divisé par $2$.`, r`Il est divisé par $4$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Espérance d'une loi binomiale`, prompt: r`Soit $X\sim\mathcal B(80\,;\,0,25)$. Que vaut $E(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Redémontrer la variance`, prompt: r`Vrai ou faux : pour $X\sim\mathcal B(n\,;\,p)$, la variance $V(X)$ peut être retrouvée par les variables indicatrices ou par calcul direct, sans utiliser l'additivité de la variance.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Dénombrer la loi binomiale`, prompt: r`Quel argument de dénombrement permet d'établir $P(X=k)=\binom nk p^k(1-p)^{n-k}$ pour $X\sim\mathcal B(n\,;\,p)$ ?`, type: "qcm", options: [r`On choisit les $k$ épreuves qui donnent un succès, ce qui donne $\binom nk$ issues de probabilité $p^k(1-p)^{n-k}$.`, r`On ajoute $k$ à $n$ puis on divise par $p$.`, r`On utilise l'espérance $np$ et on remplace $k$ par $np$.`, r`On remarque que toutes les issues ont la même probabilité $p$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Variance d'une loi binomiale`, prompt: r`Soit $X\sim\mathcal B(100\,;\,0,1)$. Que vaut $V(X)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Les trois réflexes`, prompt: r`Parmi les affirmations suivantes sur les bons réflexes en probabilités, lesquelles sont vraies ?`, type: "multi", options: [r`Écrire le modèle avant tout calcul.`, r`Savoir redémontrer les formules utilisées.`, r`Vérifier l'ordre de grandeur du résultat.`, r`Se fier au premier résultat numérique sans contrôle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité binomiale exacte`, prompt: r`Soit $X\sim\mathcal B(3\,;\,0,2)$. Que vaut $P(X=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.096 }, difficulty: 3 },
    { title: r`Majoration uniforme de l'écart type`, prompt: r`Vrai ou faux : la majoration $p(1-p)\le\frac14$ permet d'obtenir $\sqrt{\frac{p(1-p)}{N}}\le\frac{1}{2\sqrt N}$ pour toute proportion $p$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Diagnostiquer une fréquence aberrante`, prompt: r`On simule $N=400$ fois une expérience dont la probabilité de succès est $p=0,2$, et on observe une fréquence $\hat f=0,9$. Quel diagnostic est le plus pertinent ?`, type: "qcm", options: [r`C'est normal, car une fréquence simulée est toujours comprise entre $0$ et $1$.`, r`C'est trop éloigné de l'espérance $p=0,2$ pour un écart type majoré par $0,025$ : il faut vérifier le modèle ou les calculs.`, r`Il faut seulement augmenter $N$ pour rendre $\hat f$ proche de $0,9$.`, r`La fréquence simulée doit toujours être supérieure à $p$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Retrouver $n$ à partir d'un intervalle`, prompt: r`Un intervalle de confiance à $95\%$ de la forme $f\pm\frac{1}{\sqrt n}$ est $[0,45\,;\,0,55]$. Quelle est la valeur de $n$ ?`, type: "numeric", answer: { type: "numeric", value: 400 }, difficulty: 4 },
    { title: r`Contrôles d'ordre de grandeur`, prompt: r`Parmi les vérifications suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`Une probabilité calculée doit appartenir à $[0\,;\,1]$.`, r`L'espérance d'une fréquence $F_n$ vaut $p$.`, r`Le rayon $\frac{1}{\sqrt n}$ augmente lorsque $n$ augmente.`, r`Pour $n=400$, le rayon $\frac{1}{\sqrt n}$ vaut $0,05$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Modèle, puis variance d'une transformation`, prompt: r`Soit $X\sim\mathcal B(n\,;\,0,2)$ telle que $E(X)=12$, et $Y=2X+1$. Que vaut $V(Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 38.4 }, difficulty: 4 },
    { title: r`Redémontrer l'espérance par les indicatrices`, prompt: r`Vrai ou faux : la formule $E(X)=np$ pour $X\sim\mathcal B(n\,;\,p)$ peut se redémontrer en écrivant $X$ comme somme de $n$ variables indicatrices de Bernoulli indépendantes.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Choisir la bonne majoration`, prompt: r`Pour majorer l'écart type $\sigma(F_n)$ d'une fréquence sur $n$ tirages, laquelle des démarches est correcte ?`, type: "qcm", options: [r`On utilise $p(1-p)\ge\frac14$, d'où $\sigma(F_n)\ge\frac{1}{2\sqrt n}$.`, r`On remplace $\sigma(F_n)$ par $n$, car $n$ est grand.`, r`On majore par $1$, car toute probabilité est au plus $1$ et cela suffit.`, r`On utilise $p(1-p)\le\frac14$, d'où $\sigma(F_n)\le\frac{1}{2\sqrt n}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Taille pour un rayon au plus $0,005$`, prompt: r`Quelle est la plus petite taille entière $n$ telle que le rayon $\frac{1}{\sqrt n}$ d'un intervalle de confiance soit au plus $0,005$ ?`, type: "numeric", answer: { type: "numeric", value: 40000 }, difficulty: 6 },
    { title: r`Synthèse des trois réflexes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Avant de calculer, il faut préciser l'univers et la loi de la variable.`, r`Après un calcul, il faut vérifier qu'une probabilité appartient à $[0\,;\,1]$.`, r`La majoration $p(1-p)\le\frac14$ sert à majorer l'écart type d'une fréquence.`, r`Le rayon $\frac{1}{\sqrt n}$ diminue lorsque $n$ diminue.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-concentration-marche-s0": [
    { title: r`Espérance d'un pas de la marche`, prompt: r`Un mobile se déplace sur $\mathbb Z$ : à chaque étape, il fait $+1$ avec la probabilité $p\in\,]0\,;\,1[$ et $-1$ avec la probabilité $q=1-p$. Soit $X_k$ le déplacement de la $k$-ième étape. Quelle est la valeur de $E(X_k)$ ?`, type: "qcm", options: [r`$1-2p$`, r`$p(1-p)$`, r`$2p-1$`, r`$4p(1-p)$, car chaque pas vaut $\pm1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Variance de la position pour p = 0,7 et n = 10`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}7$, on note $S_n$ la position après $n$ étapes. Quelle est la valeur de $V(S_{10})$ ?`, type: "numeric", answer: { type: "numeric", value: 8.4 }, difficulty: 1 },
    { title: r`Espérance de la position pour p = 0,6 et n = 50`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, on note $S_n$ la position après $n$ étapes. Quelle est la valeur de $E(S_{50})$ ?`, type: "short", answer: { type: "short", accepted: ["10"] }, difficulty: 1 },
    { title: r`Variance de la position pour p = 1/4 en fonction de n`, prompt: r`Dans une marche aléatoire de paramètre $p=\dfrac{1}{4}$, on note $S_n$ la position après $n$ étapes. Exprimer $V(S_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*n/4", variable: "n" }, difficulty: 1 },
    { title: r`Variance d'un pas de la marche`, prompt: r`Un mobile se déplace sur $\mathbb Z$ : à chaque étape, il fait $+1$ avec la probabilité $p$ et $-1$ avec la probabilité $1-p$. Quelle est la variance $V(X_k)$ d'un pas ?`, type: "qcm", options: [r`$p(1-p)$`, r`$4p(1-p)$`, r`$(2p-1)^2$`, r`$2p(1-p)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Écart type de la position symétrique pour n = 100`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), on note $S_n$ la position après $n$ étapes. Quelle est la valeur de l'écart type $\sigma(S_{100})$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Propriétés de la position S_n`, prompt: r`Dans une marche aléatoire de paramètre $p$, on note $S_n$ la position après $n$ étapes et $N_n$ le nombre de pas $+1$ parmi ces $n$ étapes. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$S_n$ a la même parité que $n$.`, r`$S_n=2N_n-n$ avec $N_n\sim\mathcal B(n\,;\,p)$.`, r`$-n\le S_n\le n$.`, r`$S_n$ suit une loi binomiale de paramètres $n$ et $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Écart type symétrique en fonction de n`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), on note $S_n$ la position après $n$ étapes. Exprimer l'écart type $\sigma(S_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "sqrt(n)", variable: "n" }, difficulty: 2 },
    { title: r`Probabilité de retour à l'origine après 4 étapes symétriques`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), quelle est la probabilité que le mobile soit revenu à l'origine après $4$ étapes, c'est-à-dire $P(S_4=0)$ ?`, type: "qcm", options: [r`$\dfrac{1}{16}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{1}{4}$`, r`$\dfrac{3}{8}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Probabilité de retour à l'origine après 6 étapes symétriques`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), quelle est la probabilité $P(S_6=0)$ que le mobile soit revenu à l'origine après $6$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.3125 }, difficulty: 3 },
    { title: r`Retour à l'origine pour p = 0,6 après 4 étapes`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, quelle est la probabilité que le mobile soit revenu à l'origine après $4$ étapes, c'est-à-dire $P(S_4=0)$ ?`, type: "short", answer: { type: "short", accepted: ["0.3456"] }, difficulty: 3 },
    { title: r`Formules de retour à l'origine`, prompt: r`Dans une marche aléatoire sur $\mathbb Z$ de paramètre $p$, on note $q=1-p$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour la marche symétrique, $P(S_{2m}=0)=\binom{2m}{m}2^{-2m}$.`, r`Pour $p\ne\frac{1}{2}$, $P(S_{2m}=0)=\binom{2m}{m}(pq)^m$.`, r`Pour la marche symétrique, $P(S_{2m+1}=0)=0$.`, r`Pour la marche symétrique, $P(S_{2m}=0)$ tend vers $1$ quand $m\to+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Espérance et variance de S_40 pour p = 0,6`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, on note $S_{40}$ la position après $40$ étapes. Quelles sont les valeurs de $E(S_{40})$ et de $V(S_{40})$ ?`, type: "qcm", options: [r`$E(S_{40})=8$ et $V(S_{40})=38{,}4$`, r`$E(S_{40})=8$ et $V(S_{40})=9{,}6$`, r`$E(S_{40})=16$ et $V(S_{40})=38{,}4$`, r`$E(S_{40})=4$ et $V(S_{40})=9{,}6$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Probabilité de retour à l'origine pour p = 0,6 après 10 étapes`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, quelle est la probabilité $P(S_{10}=0)$, arrondie à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2007, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Variance de la position pour p = 1/3 en fonction de n`, prompt: r`Dans une marche aléatoire de paramètre $p=\dfrac{1}{3}$, on note $S_n$ la position après $n$ étapes. Exprimer $V(S_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "8*n/9", variable: "n" }, difficulty: 4 },
    { title: r`Propriétés de la marche symétrique`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), on note $S_n$ la position après $n$ étapes. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(S_n)=0$.`, r`$V(S_n)=n$.`, r`$\sigma(S_n)=\sqrt{n}$ augmente avec $n$.`, r`$S_n$ reste bornée quand $n$ grandit.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre d'étapes pour un écart type d'au moins 50`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), quel est le plus petit nombre d'étapes $n$ tel que l'écart type $\sigma(S_n)$ soit supérieur ou égal à $50$ ?`, type: "numeric", answer: { type: "numeric", value: 2500 }, difficulty: 5 },
    { title: r`Probabilité de retour à l'origine après 20 étapes symétriques`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), quelle est la probabilité $P(S_{20}=0)$, arrondie à $10^{-3}$ ?`, type: "qcm", options: [r`$0{,}246$`, r`$0{,}176$`, r`$0{,}125$`, r`$0{,}352$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Espérance, variance et écart type pour p = 1/4`, prompt: r`Dans une marche aléatoire de paramètre $p=\dfrac{1}{4}$, on note $S_n$ la position après $n$ étapes. Quelle affirmation est vraie pour tout $n\ge1$ ?`, type: "qcm", options: [r`$E(S_n)=-\dfrac{n}{2}$ et $V(S_n)=\dfrac{3n}{16}$`, r`$E(S_n)=\dfrac{n}{2}$ et $V(S_n)=\dfrac{3n}{4}$`, r`$E(S_n)=-\dfrac{n}{2}$ et $V(S_n)=\dfrac{3n}{4}$`, r`$E(S_n)=-\dfrac{n}{2}$ et $\sigma(S_n)=\dfrac{3n}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Écart type de la position pour p = 1/4 en fonction de n`, prompt: r`Dans une marche aléatoire de paramètre $p=\dfrac{1}{4}$, on note $S_n$ la position après $n$ étapes. Exprimer l'écart type $\sigma(S_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "sqrt(3*n)/2", variable: "n" }, difficulty: 6 },
  ],
  "tle-concentration-marche-s1": [
    { title: r`Espérance de la vitesse moyenne M_n`, prompt: r`Dans une marche aléatoire de paramètre $p\in\,]0\,;\,1[$ sur $\mathbb Z$, on note $S_n$ la position après $n$ étapes et $M_n=\dfrac{S_n}{n}$ la vitesse moyenne. Quelle est la valeur de $E(M_n)$ ?`, type: "qcm", options: [r`$2p-1$`, r`$n(2p-1)$`, r`$p$`, r`$2p(1-p)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Variance de M_n pour p = 0,6 et n = 400`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Quelle est la valeur de $V(M_{400})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0024 }, difficulty: 1 },
    { title: r`Espérance de M_100 pour p = 0,7`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}7$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Quelle est la valeur de $E(M_{100})$ ?`, type: "short", answer: { type: "short", accepted: ["0.4"] }, difficulty: 1 },
    { title: r`Variance de M_n pour p = 1/4 en fonction de n`, prompt: r`Dans une marche aléatoire de paramètre $p=\dfrac{1}{4}$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Exprimer $V(M_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3/(4*n)", variable: "n" }, difficulty: 1 },
    { title: r`Majorant de concentration pour la vitesse moyenne`, prompt: r`Dans une marche aléatoire de paramètre $p$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Pour tout $\delta>0$, quelle majoration donne l'inégalité de concentration appliquée à $M_n$ ?`, type: "qcm", options: [r`$P(\lvert M_n-(2p-1)\rvert\ge\delta)\le\dfrac{4p(1-p)}{n\delta}$`, r`$P(\lvert M_n-(2p-1)\rvert\ge\delta)\le\dfrac{4p(1-p)}{n\delta^2}$`, r`$P(\lvert M_n-(2p-1)\rvert\ge\delta)\le\dfrac{4p(1-p)}{n^2\delta^2}$`, r`$P(\lvert M_n-(2p-1)\rvert\ge\delta)\le\dfrac{p(1-p)}{n\delta^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Majorant pour p = 0,6, n = 1000, delta = 0,1`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Quelle est la majoration de $P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}1)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.096 }, difficulty: 2 },
    { title: r`Comparer les dispersions de S_n et de M_n`, prompt: r`Dans une marche aléatoire de paramètre $p$, on note $S_n$ la position après $n$ étapes et $M_n=\dfrac{S_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(S_n)=4np(1-p)$ augmente avec $n$.`, r`$V(M_n)=\dfrac{4p(1-p)}{n}$ diminue quand $n$ augmente.`, r`$E(M_n)=2p-1$.`, r`$E(S_n)=0$ pour tout $p\in\,]0\,;\,1[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Variance de M_n pour p = 1/2 en fonction de n`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Exprimer $V(M_n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/n", variable: "n" }, difficulty: 2 },
    { title: r`Probabilité garantie pour p = 0,6, n = 1000, delta = 0,1`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, on note $M_{1\,000}=\dfrac{S_{1\,000}}{1\,000}$. L'inégalité de concentration donne $P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}1)\le0{,}096$. Quelle valeur minimale peut-on en déduire pour $P(\lvert M_{1\,000}-0{,}2\rvert<0{,}1)$ ?`, type: "qcm", options: [r`$0{,}096$`, r`$0{,}95$`, r`$0{,}48$`, r`$0{,}904$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Majorant pour p = 0,5, n = 1000, delta = 0,1`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Quelle est la majoration de $P(\lvert M_{1\,000}\rvert\ge0{,}1)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 3 },
    { title: r`Majorant pour p = 0,6, n = 1000, delta = 0,2`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Quelle est la majoration de $P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}2)$ donnée par l'inégalité de concentration ?`, type: "short", answer: { type: "short", accepted: ["0.024"] }, difficulty: 3 },
    { title: r`Concentration de la vitesse moyenne et fluctuations de S_n`, prompt: r`Dans une marche aléatoire de paramètre $p$, on note $S_n$ la position après $n$ étapes et $M_n=\dfrac{S_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$M_n$ se concentre autour de $2p-1$ quand $n$ augmente.`, r`Pour $p=\frac{1}{2}$, $E(S_n)=0$ mais $\sigma(S_n)=\sqrt{n}$ augmente avec $n$.`, r`Pour $p=\frac{1}{2}$, $S_n$ ne reste pas petit quand $n$ grandit.`, r`$M_n$ reste proche de $2p-1$ pour chaque trajectoire.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Traduire l'événement en termes de N_1000 (delta = 0,1)`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, on note $N_n$ le nombre de pas $+1$ parmi $n$ étapes et $S_n=2N_n-n$. L'événement $\left\lvert\dfrac{S_{1\,000}}{1\,000}-0{,}2\right\rvert<0{,}1$ équivaut à :`, type: "qcm", options: [r`$500<N_{1\,000}<700$`, r`$450<N_{1\,000}<550$`, r`$550<N_{1\,000}<650$`, r`$600<N_{1\,000}<700$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Taille minimale pour p = 0,6, delta = 0,1, alpha = 0,05`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, on note $M_n=\dfrac{S_n}{n}$. Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert M_n-0{,}2\rvert\ge0{,}1)\le0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 1920 }, difficulty: 4 },
    { title: r`Majorant en fonction de n pour p = 1/3 et delta = 1/2`, prompt: r`Dans une marche aléatoire de paramètre $p=\dfrac{1}{3}$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Exprimer en fonction de $n$ la majoration de $P\left(\left\lvert M_n-\frac{1}{3}\right\rvert\ge\frac{1}{2}\right)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "32/(9*n)", variable: "n" }, difficulty: 4 },
    { title: r`Pièges de la concentration pour la marche aléatoire`, prompt: r`À propos de l'étude de $S_n$ et de $M_n=\dfrac{S_n}{n}$ dans une marche aléatoire, quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(S_n)=nV(X_1)$ augmente avec $n$.`, r`$V(M_n)=\dfrac{V(X_1)}{n}$ diminue quand $n$ augmente.`, r`Pour majorer un écart de $S_n$, on peut écrire $S_n=nM_n$ et remplacer le seuil par $\delta/n$.`, r`$E(S_n)=0$ implique que la marche symétrique reste près de l'origine.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Taille minimale pour p = 1/4, delta = 0,1, alpha = 0,01`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}25$, on note $M_n=\dfrac{S_n}{n}$. Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert M_n+0{,}5\rvert\ge0{,}1)\le0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 7500 }, difficulty: 5 },
    { title: r`Traduire l'événement en termes de N_1000 (delta = 0,2)`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, on note $N_n$ le nombre de pas $+1$ parmi $n$ étapes et $S_n=2N_n-n$. L'événement $\left\lvert\dfrac{S_{1\,000}}{1\,000}-0{,}2\right\rvert<0{,}2$ équivaut à :`, type: "qcm", options: [r`$500<N_{1\,000}<700$`, r`$550<N_{1\,000}<650$`, r`$400<N_{1\,000}<600$`, r`$700<N_{1\,000}<900$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Condition universelle pour un paramètre p inconnu`, prompt: r`Dans une marche aléatoire de paramètre $p\in\,]0\,;\,1[$ inconnu, on veut garantir $P(\lvert M_n-(2p-1)\rvert\ge0{,}1)\le0{,}01$ où $M_n=\dfrac{S_n}{n}$. En majorant $4p(1-p)$ par $1$, quelle condition suffisante sur $n$ obtient-on ?`, type: "qcm", options: [r`$n\ge1\,000$`, r`$n\ge10\,000$`, r`$n\ge2\,500$`, r`$n\ge100\,000$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Majorant en fonction de n pour p = 1/5 et delta = 1/2`, prompt: r`Dans une marche aléatoire de paramètre $p=\dfrac{1}{5}$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Exprimer en fonction de $n$ la majoration de $P\left(\left\lvert M_n+\frac{3}{5}\right\rvert\ge\frac{1}{2}\right)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "64/(25*n)", variable: "n" }, difficulty: 6 },
  ],
  "tle-concentration-marche-s2": [
    { title: r`Limite de la probabilité d'écart de la vitesse moyenne`, prompt: r`Dans une marche aléatoire de paramètre $p\in\,]0\,;\,1[$ sur $\mathbb Z$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Pour tout $\delta>0$ fixé, quelle est la limite de $P(\lvert M_n-(2p-1)\rvert\ge\delta)$ quand $n\to+\infty$ ?`, type: "qcm", options: [r`$0$`, r`$2p-1$`, r`$+\infty$`, r`$1$, car la fréquence se stabilise`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Majorant pour p = 0,7, n = 500, delta = 0,1`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}7$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Quelle est la majoration de $P(\lvert M_{500}-0{,}4\rvert\ge0{,}1)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.168 }, difficulty: 1 },
    { title: r`Fréquence des pas +1 lorsque S_n/n = 0,1`, prompt: r`Dans une marche aléatoire, on note $S_n$ la position après $n$ étapes et $N_n$ le nombre de pas $+1$. On sait que $\dfrac{N_n}{n}=\dfrac{1}{2}+\dfrac{S_n}{2n}$. Si $\dfrac{S_n}{n}=0{,}1$, que vaut $\dfrac{N_n}{n}$ ?`, type: "short", answer: { type: "short", accepted: ["0.55"] }, difficulty: 1 },
    { title: r`Majorant en fonction de n pour p = 1/2 et delta = 1/2`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Exprimer en fonction de $n$ la majoration de $P\left(\lvert M_n\rvert\ge\frac{1}{2}\right)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "4/n", variable: "n" }, difficulty: 1 },
    { title: r`Signification de la convergence de N_n/n vers p`, prompt: r`Dans une marche aléatoire de paramètre $p$, on note $N_n$ le nombre de pas $+1$ parmi $n$ étapes. Que signifie l'affirmation « $\dfrac{N_n}{n}$ converge en probabilité vers $p$ » ?`, type: "qcm", options: [r`Pour tout $\delta>0$, $P\left(\left\lvert\frac{N_n}{n}-p\right\rvert\ge\delta\right)$ tend vers $0$ quand $n\to+\infty$`, r`$\frac{N_n}{n}=p$ pour tout entier $n$`, r`La suite $\frac{N_n}{n}$ tend vers $p$ pour chaque trajectoire`, r`$N_n$ tend vers $+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Majorant pour p = 0,6, n = 1000, delta = 0,05`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}6$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Quelle est la majoration de $P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}05)$ donnée par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.384 }, difficulty: 2 },
    { title: r`Lecture probabiliste de la convergence`, prompt: r`Dans une marche aléatoire de paramètre $p$, on note $S_n$ la position après $n$ étapes et $M_n=\dfrac{S_n}{n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La convergence de $M_n$ vers $2p-1$ est une affirmation sur des probabilités, pas sur chaque trajectoire.`, r`Elle ne dit pas que $S_n$ tend vers $0$.`, r`Elle exprime que la proportion de pas dans chaque direction se stabilise lorsque $n$ est grand.`, r`Elle signifie que la marche symétrique reste près de l'origine.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Majorant en fonction de n pour p = 1/4 et delta = 1/2`, prompt: r`Dans une marche aléatoire de paramètre $p=\dfrac{1}{4}$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Exprimer en fonction de $n$ la majoration de $P\left(\left\lvert M_n+\frac{1}{2}\right\rvert\ge\frac{1}{2}\right)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "3/n", variable: "n" }, difficulty: 2 },
    { title: r`Vitesse moyenne lorsque N_n/n = 0,58`, prompt: r`Dans une marche aléatoire, on note $S_n$ la position après $n$ étapes et $N_n$ le nombre de pas $+1$. On sait que $\dfrac{N_n}{n}=\dfrac{1}{2}+\dfrac{S_n}{2n}$. Si $\dfrac{N_n}{n}=0{,}58$, que vaut $\dfrac{S_n}{n}$ ?`, type: "qcm", options: [r`$0{,}08$`, r`$0{,}32$`, r`$0{,}16$`, r`$0{,}58$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Majorant pour la position S_1000 avec p = 0,7`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}7$, on note $S_n$ la position après $n$ étapes. Sachant que $E(S_{1\,000})=400$, quelle est la majoration de $P(\lvert S_{1\,000}-400\rvert\ge100)$ obtenue par l'inégalité de concentration ?`, type: "numeric", answer: { type: "numeric", value: 0.084 }, difficulty: 3 },
    { title: r`Majorant pour p = 0,7, n = 500, delta = 0,2`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}7$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Quelle est la majoration de $P(\lvert M_{500}-0{,}4\rvert\ge0{,}2)$ donnée par l'inégalité de concentration ?`, type: "short", answer: { type: "short", accepted: ["0.042"] }, difficulty: 3 },
    { title: r`Méthode d'étude d'une marche aléatoire`, prompt: r`À propos de la méthode d'étude d'une marche aléatoire, quelles affirmations sont vraies ?`, type: "multi", options: [r`On identifie la loi d'un pas, puis on calcule $E(X_k)=2p-1$ et $V(X_k)=4p(1-p)$.`, r`On écrit $S_n=\sum_{k=1}^n X_k$ puis $M_n=\dfrac{S_n}{n}$, et on calcule $E(M_n)$ et $V(M_n)$.`, r`Pour majorer un écart de $M_n$, on applique l'inégalité de concentration avec un seuil $\delta$ exprimé en pas par étape.`, r`Pour majorer un écart de $S_n$, on applique l'inégalité de concentration à $S_n$ directement avec le seuil $\delta$ sans le diviser par $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Encadrement de N_1000 pour p = 0,3 et delta = 0,1`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}3$, on note $N_n$ le nombre de pas $+1$ parmi $n$ étapes et $S_n=2N_n-n$. L'événement $\left\lvert\dfrac{S_{1\,000}}{1\,000}+0{,}4\right\rvert<0{,}1$ équivaut à :`, type: "qcm", options: [r`$300<N_{1\,000}<400$`, r`$200<N_{1\,000}<300$`, r`$350<N_{1\,000}<450$`, r`$250<N_{1\,000}<350$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Taille minimale pour p = 0,75, delta = 0,1, alpha = 0,05`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}75$, on note $M_n=\dfrac{S_n}{n}$. Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert M_n-0{,}5\rvert\ge0{,}1)\le0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 1500 }, difficulty: 4 },
    { title: r`Majorant en fonction de n pour p = 1/6 et delta = 1/3`, prompt: r`Dans une marche aléatoire de paramètre $p=\dfrac{1}{6}$, on note $M_n=\dfrac{S_n}{n}$ la vitesse moyenne après $n$ étapes. Exprimer en fonction de $n$ la majoration de $P\left(\left\lvert M_n+\frac{2}{3}\right\rvert\ge\frac{1}{3}\right)$ donnée par l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "5/n", variable: "n" }, difficulty: 4 },
    { title: r`Pièges de la marche aléatoire`, prompt: r`À propos de l'étude de la marche aléatoire et de sa concentration, quelles affirmations sont vraies ?`, type: "multi", options: [r`$V(S_n)=nV(X_1)$ croît avec $n$, tandis que $V(M_n)=\dfrac{V(X_1)}{n}$ décroît.`, r`Pour $p=\frac{1}{2}$, $E(S_n)=0$ n'implique pas que $S_n$ reste près de l'origine.`, r`L'indépendance des pas est indispensable à l'additivité des variances.`, r`On peut appliquer l'inégalité de concentration à $S_n$ sans diviser le seuil par $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Taille minimale pour p = 0,8, delta = 0,05, alpha = 0,01`, prompt: r`Dans une marche aléatoire de paramètre $p=0{,}8$, on note $M_n=\dfrac{S_n}{n}$. Quel est le plus petit entier $n$ tel que l'inégalité de concentration garantisse $P(\lvert M_n-0{,}6\rvert\ge0{,}05)\le0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 25600 }, difficulty: 5 },
    { title: r`Condition universelle pour la fréquence des pas +1`, prompt: r`Dans une marche aléatoire de paramètre $p\in\,]0\,;\,1[$ inconnu, on note $N_n$ le nombre de pas $+1$ parmi $n$ étapes. On veut garantir $P\left(\left\lvert\dfrac{N_n}{n}-p\right\rvert\ge0{,}05\right)\le0{,}05$. En écrivant $\dfrac{N_n}{n}=\dfrac{1}{2}+\dfrac{S_n}{2n}$ et en majorant $4p(1-p)\le1$, quelle condition suffisante sur $n$ obtient-on ?`, type: "qcm", options: [r`$n\ge500$`, r`$n\ge2\,000$`, r`$n\ge8\,000$`, r`$n\ge100$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Comportement de la position symétrique`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), on note $S_n$ la position après $n$ étapes. Que peut-on dire de $S_n$ quand $n$ grandit ?`, type: "qcm", options: [r`$S_n$ tend vers $0$ en probabilité`, r`$S_n$ reste bornée quand $n$ grandit`, r`$S_n$ a un écart type $\sqrt{n}$ qui grandit, même si $S_n/n$ se concentre autour de $0$`, r`$S_n$ tend vers $+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Majorant de la fréquence N_n/n pour p = 1/2 et delta = 1/8`, prompt: r`Dans une marche aléatoire symétrique ($p=\frac{1}{2}$), on note $N_n$ le nombre de pas $+1$ parmi $n$ étapes. Exprimer en fonction de $n$ la majoration de $P\left(\left\lvert\dfrac{N_n}{n}-\frac{1}{2}\right\rvert\ge\frac{1}{8}\right)$ obtenue avec l'inégalité de concentration.`, type: "expression", answer: { type: "expression", expected: "16/n", variable: "n" }, difficulty: 6 },
  ],
  "tle-probabilites-p11-s6": [
    { title: r`Application numérique de Vandermonde`, prompt: r`Que vaut $\displaystyle\sum_{k=0}^{2}\binom3k\binom{2}{2-k}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Formule de la crosse de hockey`, prompt: r`Pour $0\le k\le n$, la somme $\displaystyle\sum_{j=k}^{n}\binom jk$ est égale à :`, type: "qcm", options: [r`$\binom n{k+1}$`, r`$\binom{n+1}{k}$`, r`$\binom{n+1}{k+1}$`, r`$\binom nk$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Inégalité de Markov`, prompt: r`Vrai ou faux : si $Z\ge 0$ et $a>0$, l'inégalité de Markov donne $P(Z\ge a)\le\dfrac{E(Z)}{a}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Trois inégalités probabilistes`, prompt: r`Lesquelles des inégalités suivantes sont vraies sous leurs hypothèses usuelles ?`, type: "multi", options: [r`$P(Z\ge a)\le\dfrac{E(Z)}{a}$ pour $Z\ge 0$ et $a>0$`, r`$P(\lvert X-E(X)\rvert\ge t)\le\dfrac{V(X)}{t^2}$ pour $t>0$`, r`$P(\lvert F_n-p\rvert\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$ pour $\varepsilon>0$`, r`$P(Z\ge a)\le\dfrac{a}{E(Z)}$ pour $Z\ge 0$ et $a>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Exposant de Hoeffding`, prompt: r`Dans la majoration de Hoeffding $2e^{-2n\varepsilon^2}$, que vaut l'exposant $2n\varepsilon^2$ (sans le signe moins) pour $n=100$ et $\varepsilon=0{,}1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Somme télescopique de coefficients binomiaux`, prompt: r`Que vaut $\displaystyle\sum_{j=2}^{5}\binom j2$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Formule d'inclusion-exclusion pour trois ensembles`, prompt: r`Pour trois ensembles finis $A$, $B$ et $C$, le cardinal de $A\cup B\cup C$ est donné par :`, type: "qcm", options: [r`$\lvert A\rvert+\lvert B\rvert+\lvert C\rvert-\lvert A\cap B\rvert-\lvert A\cap C\rvert-\lvert B\cap C\rvert+\lvert A\cap B\cap C\rvert$`, r`$\lvert A\rvert+\lvert B\rvert+\lvert C\rvert-\lvert A\cap B\rvert-\lvert A\cap C\rvert-\lvert B\cap C\rvert-\lvert A\cap B\cap C\rvert$`, r`$\lvert A\rvert+\lvert B\rvert+\lvert C\rvert-\lvert A\cap B\rvert-\lvert A\cap C\rvert-\lvert B\cap C\rvert$`, r`$\lvert A\rvert+\lvert B\rvert+\lvert C\rvert+\lvert A\cap B\rvert+\lvert A\cap C\rvert+\lvert B\cap C\rvert-\lvert A\cap B\cap C\rvert$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Hypothèse de positivité de Markov`, prompt: r`Vrai ou faux : l'inégalité de Markov $P(Z\ge a)\le\dfrac{E(Z)}{a}$ s'applique à toute variable aléatoire $Z$, même si $Z$ prend des valeurs négatives. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Majorations par Bienaymé–Tchebychev`, prompt: r`Une variable aléatoire $X$ vérifie $V(X)=4$. Lesquelles des majorations suivantes sont vraies ?`, type: "multi", options: [r`$P(\lvert X-E(X)\rvert\ge 4)\le\dfrac14$`, r`$P(\lvert X-E(X)\rvert\ge 2)\le 1$`, r`$P(\lvert X-E(X)\rvert\ge 8)\le\dfrac1{16}$`, r`$P(\lvert X-E(X)\rvert\ge 4)\le\dfrac18$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Majoration de Markov pour $E(Z)=5$`, prompt: r`Une variable aléatoire $Z$ vérifie $Z\ge 0$ et $E(Z)=5$. Quelle majoration de $P(Z\ge 20)$ donne l'inégalité de Markov ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Application numérique de Vandermonde`, prompt: r`Que vaut $\displaystyle\sum_{k=0}^{3}\binom5k\binom4{3-k}$ ?`, type: "numeric", answer: { type: "numeric", value: 84 }, difficulty: 3 },
    { title: r`Inclusion-exclusion dans un groupe`, prompt: r`Dans un groupe de $40$ personnes, $25$ pratiquent le tennis, $20$ le basket et $10$ les deux. En utilisant $\lvert A\cup B\rvert=\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$, combien pratiquent au moins l'un des deux sports ?`, type: "qcm", options: [r`$45$`, r`$30$`, r`$25$`, r`$35$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Formule de Bienaymé–Tchebychev`, prompt: r`Vrai ou faux : l'inégalité de Bienaymé–Tchebychev s'écrit $P(\lvert X-E(X)\rvert\ge t)\le\dfrac{V(X)}{t}$ pour $t>0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Inégalités pour une fréquence`, prompt: r`Pour une fréquence $F_n$ associée à une proportion $p$ et pour $\varepsilon>0$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P(\lvert F_n-p\rvert\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$`, r`$P(\lvert F_n-p\rvert\ge\varepsilon)\le\dfrac{p(1-p)}{n\varepsilon^2}$`, r`$E(F_n)=p$`, r`$P(\lvert F_n-p\rvert\ge\varepsilon)\le 2e^{-2n\varepsilon}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Majoration de Tchebychev pour une fréquence`, prompt: r`Une fréquence $F_n$ est associée à $p=0{,}2$ dans un échantillon de taille $n=50$. En appliquant l'inégalité de Bienaymé–Tchebychev, quelle majoration obtient-on pour $P(\lvert F_n-0{,}2\rvert\ge 0{,}1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.32 }, difficulty: 4 },
    { title: r`Double comptage des poignées de main`, prompt: r`Dans une assemblée de $15$ personnes, chacune serre la main de toutes les autres. En comptant de deux façons, on obtient $15\times 14$ pointages, chaque poignée étant comptée deux fois. Combien de poignées de main y a-t-il ?`, type: "numeric", answer: { type: "numeric", value: 105 }, difficulty: 4 },
    { title: r`Somme de coefficients binomiaux`, prompt: r`Que vaut $\displaystyle\sum_{j=3}^{7}\binom j3$ ?`, type: "qcm", options: [r`$35$`, r`$70$`, r`$56$`, r`$28$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Minoration par le contraire`, prompt: r`Une variable aléatoire $X$ vérifie $E(X)=10$ et $V(X)=4$. Quelle minoration l'inégalité de Bienaymé–Tchebychev donne-t-elle pour $P(\lvert X-10\rvert<6)$ ?`, type: "qcm", options: [r`$\dfrac19$`, r`$\dfrac49$`, r`$\dfrac89$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Double comptage des paires`, prompt: r`Vrai ou faux : en comptant de deux façons les paires d'éléments d'un ensemble de $n$ éléments, on obtient $\binom n2=\dfrac{n(n-1)}2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 6 },
    { title: r`Identités de dénombrement`, prompt: r`Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$\displaystyle\sum_{k=0}^{n}\binom rk\binom s{n-k}=\binom{r+s}{n}$`, r`$\displaystyle\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$`, r`$\lvert A\cup B\rvert=\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$`, r`$\displaystyle\sum_{k=0}^{n}\binom rk\binom s{n-k}=\binom{r+s}{n+1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-variables-aleatoires-p11-s6": [
    { title: r`Espérance d'une somme`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires telles que $E(X)=3$ et $E(Y)=5$. Que vaut $E(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Linéarité de l'espérance`, prompt: r`Lesquelles des égalités suivantes sont vraies pour toutes variables aléatoires $X$ et $Y$ ?`, type: "qcm", options: [r`$E(XY)=E(X)E(Y)$`, r`$V(X+Y)=V(X)+V(Y)$`, r`$E(X+Y)=E(X)+E(Y)$`, r`$E(X+Y)=E(X)E(Y)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Linéarité sans hypothèse d'indépendance`, prompt: r`Vrai ou faux : pour toutes variables aléatoires $X$ et $Y$, on a $E(X+Y)=E(X)+E(Y)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Exploiter l'indépendance de deux variables`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=2$, $E(Y)=5$, $V(X)=3$ et $V(Y)=4$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E(XY)=10$`, r`$V(X+Y)=7$`, r`$E(X+Y)=7$`, r`$E(XY)=7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Variance d'une somme de variables indépendantes`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $V(X)=2$ et $V(Y)=6$. Que vaut $V(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Comparer espérance d'un produit et espérance d'une somme`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=4$ et $E(Y)=3$. Que vaut $E(XY)-E(X+Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Appliquer l'inégalité de Markov`, prompt: r`Soit $X$ une variable aléatoire telle que $X\ge 0$ et $E(X)=6$. L'inégalité de Markov donne $P(X\ge 10)\le m$. Que vaut $m$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$1{,}5$`, r`$0{,}6$`, r`$\frac{2}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Variance d'une somme sous indépendance`, prompt: r`Vrai ou faux : si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Conditions et application de Markov`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'inégalité de Markov s'applique lorsque $X\ge 0$.`, r`Pour $X\ge 0$ et $a>0$, on a $P(X\ge a)\le \frac{E(X)}{a}$.`, r`Pour $X\ge 0$ et $a>0$, on a $P(X\ge a)\ge \frac{E(X)}{a}$.`, r`Si $X\ge 0$, $E(X)=10$ et $a=20$, alors $P(X\ge 20)\le 0{,}5$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Majorant de Bienaymé-Tchebychev`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=10$ et $V(X)=4$. Pour $\delta=4$, que vaut le majorant $\frac{V(X)}{\delta^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Inégalité de la loi faible des grands nombres`, prompt: r`Soit $X_n$ une variable aléatoire de loi binomiale $\mathcal{B}(n\,;\,p)$ et $\varepsilon>0$. Quelle inégalité fournit la loi faible des grands nombres pour $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)$ ?`, type: "qcm", options: [r`$P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$`, r`$P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n^2\varepsilon}$`, r`$P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{n\varepsilon^2}{p(1-p)}$`, r`$P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)\varepsilon^2}{n}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Inégalité de Bienaymé-Tchebychev`, prompt: r`Vrai ou faux : pour toute variable aléatoire $X$ et tout réel $\delta>0$, on a $P\left(\lvert X-E(X)\rvert\ge \delta\right)\le \frac{V(X)}{\delta^2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Les deux formes de Bienaymé-Tchebychev`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$`, r`$P\bigl(\lvert X-E(X)\rvert<\delta\bigr)\ge 1-\frac{V(X)}{\delta^2}$`, r`Si $V(X)=1$ et $\delta=2$, alors $P\bigl(\lvert X-E(X)\rvert\ge 2\bigr)\le \frac14$.`, r`Si $V(X)=1$ et $\delta=2$, alors $P\bigl(\lvert X-E(X)\rvert<2\bigr)\le \frac14$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Loi faible des grands nombres avec des valeurs`, prompt: r`Soit $X_{100}$ une variable aléatoire de loi binomiale $\mathcal{B}(100\,;\,0{,}5)$. La loi faible des grands nombres majore $P\left(\left\lvert\frac{X_{100}}{100}-0{,}5\right\rvert\ge 0{,}2\right)$ par $b$. Que vaut $10000b$ ?`, type: "numeric", answer: { type: "numeric", value: 625 }, difficulty: 4 },
    { title: r`Markov avec un seuil élevé`, prompt: r`Soit $X$ une variable aléatoire telle que $X\ge 0$ et $E(X)=12$. L'inégalité de Markov donne $P(X\ge 30)\le m$. Que vaut $m$ ?`, type: "qcm", options: [r`$2{,}5$`, r`$0{,}6$`, r`$1{,}2$`, r`$0{,}4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Borne inférieure de Bienaymé-Tchebychev`, prompt: r`Soit $X$ une variable aléatoire telle que $E(X)=5$ et $V(X)=4$. Que vaut $100\times\left(1-\frac{V(X)}{\delta^2}\right)$ pour $\delta=4$ ?`, type: "numeric", answer: { type: "numeric", value: 75 }, difficulty: 4 },
    { title: r`Indépendance et espérance d'un produit`, prompt: r`Soit $X$ et $Y$ deux variables aléatoires indépendantes telles que $E(X)=3$, $E(Y)=4$, $V(X)=2$ et $V(Y)=5$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$E(XY)=12$`, r`$V(X+Y)=3$`, r`$E(X+Y)=12$`, r`$V(XY)=10$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Espérance d'un produit sous indépendance`, prompt: r`Vrai ou faux : si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Propriétés de la moyenne empirique`, prompt: r`Soit $X_n$ une variable aléatoire de loi binomiale $\mathcal{B}(n\,;\,p)$ avec $n\ge 1$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$E\left(\frac{X_n}{n}\right)=p$`, r`$V\left(\frac{X_n}{n}\right)=\frac{p(1-p)}{n}$`, r`Pour tout $\varepsilon>0$, $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$.`, r`La loi faible des grands nombres affirme que $\frac{X_n}{n}=p$ pour tout $n\ge 1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Cas limite de l'inégalité de Markov`, prompt: r`Soit $X$ une variable aléatoire telle que $X\ge 0$ et $E(X)=0$. Que peut-on affirmer ?`, type: "qcm", options: [r`Rien, car l'inégalité de Markov exige $a<E(X)$.`, r`Pour tout $a>0$, $P(X\ge a)=0$, donc $X=0$ avec la probabilité $1$.`, r`$E(X)=0$ n'apporte aucune information sur la loi de $X$.`, r`Pour tout $a>0$, $P(X\ge a)\ge \frac{E(X)}{a}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-probabilites-p7-s2": [
    { title: r`Espérance et variance de $Z_n$`, prompt: r`Pour $X_n\sim\mathcal B(n\,;\,p)$, on pose $Z_n=\dfrac{X_n-np}{\sqrt{np(1-p)}}$. Que valent $E(Z_n)$ et $V(Z_n)$ ?`, type: "qcm", options: [r`$E(Z_n)=0$ et $V(Z_n)=0$`, r`$E(Z_n)=0$ et $V(Z_n)=1$`, r`$E(Z_n)=1$ et $V(Z_n)=0$`, r`$E(Z_n)=p$ et $V(Z_n)=p(1-p)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Écart type de $X_n$ pour $n=100$ et $p=0{,}5$`, prompt: r`Soit $X_n\sim\mathcal B(100\,;\,0{,}5)$. Calculer $\sigma(X_n)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Loi exacte de $Z_n$`, prompt: r`Vrai ou faux : pour tout entier $n\ge1$, la variable $Z_n=\dfrac{X_n-np}{\sqrt{np(1-p)}}$ suit exactement la loi normale centrée réduite. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Quantile à $95\,\%$`, prompt: r`Quel réel $u$ vérifie $P(-u\le Z\le u)\approx0{,}95$ pour $Z\sim\mathcal N(0\,;\,1)$ ?`, type: "qcm", options: [r`$1{,}96$`, r`$1{,}645$`, r`$2{,}576$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Écart type de $X_n$ pour $n=400$ et $p=0{,}5$`, prompt: r`Soit $X_n\sim\mathcal B(400\,;\,0{,}5)$. Calculer $\sigma(X_n)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Écriture de $Z_n$ avec $F_n$`, prompt: r`Avec $F_n=\dfrac{X_n}{n}$, laquelle des expressions suivantes est égale à $Z_n=\dfrac{X_n-np}{\sqrt{np(1-p)}}$ ?`, type: "qcm", options: [r`$\dfrac{F_n-p}{p(1-p)/n}$`, r`$\dfrac{F_n-p}{\sqrt{np(1-p)}}$`, r`$\dfrac{F_n-p}{\sqrt{p(1-p)/n}}$`, r`$\dfrac{F_n-np}{\sqrt{p(1-p)/n}}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Arrondi de $\sigma(X_n)$ pour $n=400$, $p=0{,}4$`, prompt: r`Soit $X_n\sim\mathcal B(400\,;\,0{,}4)$. Donner une valeur approchée à $10^{-3}$ près de $\sigma(X_n)$.`, type: "numeric", answer: { type: "numeric", value: 9.798, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Probabilité associée à $1{,}645$`, prompt: r`Pour $Z\sim\mathcal N(0\,;\,1)$, que vaut approximativement $P(-1{,}645\le Z\le1{,}645)$ ?`, type: "qcm", options: [r`$0{,}95$`, r`$0{,}99$`, r`$0{,}68$`, r`$0{,}90$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Propriétés de $Z_n$`, prompt: r`Pour $X_n\sim\mathcal B(n\,;\,p)$ et $Z_n=\dfrac{X_n-np}{\sqrt{np(1-p)}}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$E(Z_n)=0$.`, r`$V(Z_n)=1$.`, r`$Z_n=\dfrac{F_n-p}{\sqrt{p(1-p)/n}}$.`, r`Pour tout $n$, $X_n$ suit exactement la loi normale $\mathcal N(np\,;\,np(1-p))$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Arrondi de $\sigma(X_n)$ pour $n=1000$, $p=0{,}3$`, prompt: r`Soit $X_n\sim\mathcal B(1000\,;\,0{,}3)$. Donner une valeur approchée à $10^{-3}$ près de $\sigma(X_n)$.`, type: "numeric", answer: { type: "numeric", value: 14.491, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Quantile à $90\,\%$`, prompt: r`Donner le réel $u>0$ tel que $P(-u\le Z\le u)\approx0{,}90$ pour $Z\sim\mathcal N(0\,;\,1)$, à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.645, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Paramètres de $X_n$ pour $n=500$, $p=0{,}2$`, prompt: r`Soit $X_n\sim\mathcal B(500\,;\,0{,}2)$. Quels sont l'espérance et l'écart type de $X_n$ ?`, type: "qcm", options: [r`$E(X_n)=100$ et $\sigma(X_n)=80$`, r`$E(X_n)=100$ et $\sigma(X_n)=\sqrt{80}$`, r`$E(X_n)=100$ et $\sigma(X_n)=\sqrt{100}$`, r`$E(X_n)=\sqrt{100}$ et $\sigma(X_n)=80$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Probabilité associée à $1{,}96$`, prompt: r`Pour $Z\sim\mathcal N(0\,;\,1)$, donner la valeur approchée de $P(-1{,}96\le Z\le1{,}96)$.`, type: "numeric", answer: { type: "numeric", value: 0.95 }, difficulty: 4 },
    { title: r`Quantiles de la loi normale centrée réduite`, prompt: r`Pour $Z\sim\mathcal N(0\,;\,1)$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$P(-1{,}96\le Z\le1{,}96)\approx0{,}95$.`, r`$P(-1{,}645\le Z\le1{,}645)\approx0{,}90$.`, r`$P(-2{,}576\le Z\le2{,}576)\approx0{,}99$.`, r`$P(-2\le Z\le2)\approx0{,}99$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Énoncé de l'approximation normale`, prompt: r`Parmi les affirmations suivantes, laquelle décrit correctement le théorème de Moivre–Laplace ?`, type: "qcm", options: [r`Pour tout $n\ge1$, $Z_n$ suit exactement la loi normale centrée réduite.`, r`Pour $n$ assez grand, $X_n$ suit exactement la loi normale $\mathcal N(np\,;\,np(1-p))$.`, r`Pour $n$ assez grand, la loi de $Z_n$ est proche de la loi normale centrée réduite.`, r`$Z_n$ tend vers $0$ quand $n$ tend vers $+\infty$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Probabilité approchée pour $F_n$ avec $n=400$`, prompt: r`Soit $F_n$ la fréquence des succès dans un schéma de Bernoulli avec $n=400$ et $p=0{,}5$. En utilisant le théorème de Moivre–Laplace, donner une valeur approchée de $P\big(\lvert F_n-0{,}5\rvert\le0{,}049\big)$.`, type: "numeric", answer: { type: "numeric", value: 0.95 }, difficulty: 4 },
    { title: r`Intervalle approché pour $X_n$`, prompt: r`Soit $X_n\sim\mathcal B(1000\,;\,0{,}3)$. En utilisant l'approximation normale, lequel des intervalles centrés en $np$ contient $X_n$ avec une probabilité d'environ $0{,}95$ ?`, type: "qcm", options: [r`$[271{,}6\,;\,328{,}4]$`, r`$[285{,}5\,;\,314{,}5]$`, r`$[271{,}6\,;\,314{,}5]$`, r`$[243\,;\,357]$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Qualité de l'approximation normale`, prompt: r`Parmi les affirmations suivantes sur l'approximation normale, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $p$ fixé dans $]0\,;\,1[$, l'approximation est en général d'autant meilleure que $n$ est grand.`, r`Si $p$ est très proche de $0$ ou de $1$, l'approximation normale est généralement peu fiable pour un $n$ modéré.`, r`Le théorème de Moivre–Laplace est un résultat asymptotique, valable quand $n$ tend vers $+\infty$.`, r`L'approximation normale donne une valeur exacte de $P(a\le Z_n\le b)$ pour chaque $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Borne supérieure d'un intervalle approché`, prompt: r`Soit $X_n\sim\mathcal B(2500\,;\,0{,}5)$. En utilisant l'approximation normale et le quantile $1{,}96$, déterminer la borne supérieure de l'intervalle centré en $np$ de probabilité d'environ $0{,}95$.`, type: "numeric", answer: { type: "numeric", value: 1299 }, difficulty: 6 },
    { title: r`Comparaison de deux tailles d'échantillon`, prompt: r`Pour $p=0{,}5$, on compare l'approximation normale avec $n=100$ et avec $n=10\,000$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`L'approximation normale est moins précise pour $n=10\,000$ que pour $n=100$.`, r`L'approximation normale est plus précise pour $n=10\,000$ que pour $n=100$.`, r`La loi de $Z_n$ n'est jamais proche de la loi normale centrée réduite.`, r`$Z_n$ tend vers $1$ quand $n$ tend vers $+\infty$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-probabilites-p7-s3": [
    { title: r`Rayon de l'intervalle au seuil $95\,\%$`, prompt: r`Soit $F_n$ la fréquence des succès dans un schéma de Bernoulli de paramètres $n$ et $p$. Quel est le rayon de l'intervalle de fluctuation asymptotique de $F_n$ au seuil $95\,\%$ ?`, type: "qcm", options: [r`$1{,}96\sqrt{\dfrac{p(1-p)}{n}}$`, r`$1{,}96\sqrt{\dfrac{p(1-p)}{n^2}}$`, r`$1{,}96\dfrac{p(1-p)}{n}$`, r`$1{,}645\sqrt{\dfrac{p(1-p)}{n}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rayon pour $p=0{,}5$ et $n=100$`, prompt: r`Calculer le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}5$ et $n=100$.`, type: "numeric", answer: { type: "numeric", value: 0.098 }, difficulty: 1 },
    { title: r`Connaissance de $p$`, prompt: r`Vrai ou faux : l'intervalle de fluctuation asymptotique au seuil $1-\alpha$ n'a de sens que si la proportion $p$ est connue. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Valeur de $u_\alpha$ au seuil $95\,\%$`, prompt: r`Pour $Z\sim\mathcal N(0\,;\,1)$, quel réel $u_\alpha$ vérifie $P(-u_\alpha\le Z\le u_\alpha)=0{,}95$ à $10^{-2}$ près ?`, type: "qcm", options: [r`$1{,}645$`, r`$1{,}96$`, r`$2{,}576$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rayon pour $p=0{,}4$ et $n=100$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près du rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}4$ et $n=100$.`, type: "numeric", answer: { type: "numeric", value: 0.096, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Intervalle pour $p=0{,}5$ et $n=400$`, prompt: r`Quel est l'intervalle de fluctuation asymptotique au seuil $95\,\%$ de $F_n$ pour $p=0{,}5$ et $n=400$ ?`, type: "qcm", options: [r`$[0{,}402\,;\,0{,}598]$`, r`$[0{,}480\,;\,0{,}520]$`, r`$[0{,}451\,;\,0{,}549]$`, r`$[0{,}401\,;\,0{,}599]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rayon pour $p=0{,}2$ et $n=100$`, prompt: r`Calculer le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}2$ et $n=100$.`, type: "numeric", answer: { type: "numeric", value: 0.0784 }, difficulty: 2 },
    { title: r`Propriétés de l'intervalle de fluctuation`, prompt: r`Soit $I_n$ l'intervalle de fluctuation asymptotique de $F_n$ au seuil $1-\alpha$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$I_n$ est centré en $p$.`, r`$u_\alpha$ est défini par $P(-u_\alpha\le Z\le u_\alpha)=1-\alpha$ pour $Z\sim\mathcal N(0\,;\,1)$.`, r`Au seuil $95\,\%$, $u_\alpha=1{,}96$.`, r`$I_n$ est centré en la fréquence observée $f$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Borne inférieure pour $p=0{,}3$ et $n=500$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de la borne inférieure de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}3$ et $n=500$.`, type: "numeric", answer: { type: "numeric", value: 0.26, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Effet du seuil de confiance`, prompt: r`Pour $p$ et $n$ fixés, que se passe-t-il pour l'intervalle de fluctuation asymptotique lorsque le seuil $1-\alpha$ augmente ?`, type: "qcm", options: [r`Il devient plus étroit.`, r`Il devient plus large.`, r`Il garde la même largeur.`, r`Il n'est plus centré en $p$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Borne supérieure pour $p=0{,}25$ et $n=100$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de la borne supérieure de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}25$ et $n=100$.`, type: "numeric", answer: { type: "numeric", value: 0.335, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Caractérisation de l'appartenance à $I_n$`, prompt: r`Avec $Z_n=\dfrac{F_n-p}{\sqrt{p(1-p)/n}}$, à quelle condition $F_n$ appartient-elle à l'intervalle de fluctuation asymptotique $I_n$ au seuil $1-\alpha$ ?`, type: "qcm", options: [r`$Z_n=0$`, r`$\lvert Z_n\rvert\le u_\alpha$`, r`$F_n=p$`, r`$\lvert Z_n\rvert\ge u_\alpha$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Rayon pour $p=0{,}5$ et $n=2500$`, prompt: r`Calculer le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}5$ et $n=2500$.`, type: "numeric", answer: { type: "numeric", value: 0.0196 }, difficulty: 4 },
    { title: r`Justification de l'intervalle`, prompt: r`Soit $I_n$ l'intervalle de fluctuation asymptotique de $F_n$ au seuil $1-\alpha$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F_n\in I_n$ équivaut à $\lvert F_n-p\rvert\le u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$.`, r`$F_n\in I_n$ équivaut à $\lvert Z_n\rvert\le u_\alpha$.`, r`$\displaystyle\lim_{n\to+\infty}P(F_n\in I_n)=1-\alpha$.`, r`$P(F_n\in I_n)=1-\alpha$ exactement pour tout $n\ge1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dépendance du rayon`, prompt: r`Parmi les affirmations suivantes sur le rayon de l'intervalle de fluctuation asymptotique, laquelle est vraie ?`, type: "qcm", options: [r`Il ne dépend pas de $p$.`, r`Il dépend de $p$ et diminue comme $\dfrac{1}{\sqrt n}$ quand $n$ augmente.`, r`Il augmente proportionnellement à $n$.`, r`Il vaut toujours $\dfrac{1{,}96}{n}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Borne inférieure pour $p=0{,}6$ et $n=1000$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de la borne inférieure de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}6$ et $n=1000$.`, type: "numeric", answer: { type: "numeric", value: 0.57, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Intervalle au seuil $90\,\%$ pour $p=0{,}5$ et $n=400$`, prompt: r`Quel est l'intervalle de fluctuation asymptotique au seuil $90\,\%$ de $F_n$ pour $p=0{,}5$ et $n=400$ ?`, type: "qcm", options: [r`$[0{,}451\,;\,0{,}549]$`, r`$[0{,}480\,;\,0{,}520]$`, r`$[0{,}459\,;\,0{,}541]$`, r`$[0{,}418\,;\,0{,}582]$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Statut asymptotique de l'intervalle`, prompt: r`Quelles affirmations sur l'intervalle de fluctuation asymptotique $I_n$ au seuil $1-\alpha$ sont vraies ?`, type: "multi", options: [r`C'est une approximation valable pour $n$ assez grand.`, r`Sa construction utilise la proportion $p$, qui doit être connue.`, r`Au seuil $95\,\%$, la probabilité que $F_n\in I_n$ tend vers $0{,}95$ quand $n\to+\infty$.`, r`Il garantit que $F_n\in I_n$ avec certitude pour tout $n$ assez grand.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Rayon au seuil $99\,\%$ pour $p=0{,}5$ et $n=100$`, prompt: r`Calculer le rayon de l'intervalle de fluctuation asymptotique au seuil $99\,\%$ pour $p=0{,}5$ et $n=100$.`, type: "numeric", answer: { type: "numeric", value: 0.1288 }, difficulty: 6 },
    { title: r`Comparaison de deux seuils`, prompt: r`Pour $p$ et $n$ fixés, on note $I_{95}$ et $I_{99}$ les intervalles de fluctuation asymptotiques aux seuils $95\,\%$ et $99\,\%$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$I_{99}$ est plus étroit que $I_{95}$.`, r`$I_{99}$ et $I_{95}$ ont le même rayon.`, r`$I_{99}$ est centré en une autre valeur que $I_{95}$.`, r`$I_{99}$ est plus large que $I_{95}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-probabilites-p7-s4": [
    { title: r`Conditions usuelles d'approximation normale`, prompt: r`Quelles conditions usuelles permettent d'utiliser l'intervalle de fluctuation asymptotique d'une fréquence $F_n$ ?`, type: "qcm", options: [r`$n\ge30$, $np\ge5$ et $n(1-p)\ge5$`, r`$n\ge5$, $np\ge30$ et $n(1-p)\ge30$`, r`$n\ge30$, $np\ge30$ et $n(1-p)\ge30$`, r`$n\ge100$, $np\ge5$ et $n(1-p)\ge5$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul de $np$ pour $n=100$ et $p=0{,}2$`, prompt: r`Soit $n=100$ et $p=0{,}2$. Calculer $np$.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Conditions pour $n=20$ et $p=0{,}5$`, prompt: r`Vrai ou faux : pour $n=20$ et $p=0{,}5$, les trois conditions usuelles $n\ge30$, $np\ge5$ et $n(1-p)\ge5$ sont vérifiées. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Conditions pour $n=200$ et $p=0{,}05$`, prompt: r`Soit $n=200$ et $p=0{,}05$. Lesquelles des situations suivantes est vraie ?`, type: "qcm", options: [r`Les trois conditions usuelles sont vérifiées.`, r`La condition $np\ge5$ n'est pas vérifiée.`, r`La condition $n\ge30$ n'est pas vérifiée.`, r`La condition $n(1-p)\ge5$ n'est pas vérifiée.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul de $np$ pour $n=500$ et $p=0{,}02$`, prompt: r`Soit $n=500$ et $p=0{,}02$. Calculer $np$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Condition non vérifiée pour $n=40$ et $p=0{,}1$`, prompt: r`Soit $n=40$ et $p=0{,}1$. Laquelle des trois conditions usuelles n'est pas vérifiée ?`, type: "qcm", options: [r`$n\ge30$`, r`$np\ge5$`, r`$n(1-p)\ge5$`, r`Les trois conditions sont vérifiées.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Taille minimale pour $p=0{,}1$`, prompt: r`Déterminer le plus petit entier $n$ tel que les conditions usuelles $n\ge30$, $np\ge5$ et $n(1-p)\ge5$ soient vérifiées pour $p=0{,}1$.`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 2 },
    { title: r`Condition non vérifiée pour $n=20$ et $p=0{,}6$`, prompt: r`Soit $n=20$ et $p=0{,}6$. Laquelle des trois conditions usuelles n'est pas vérifiée ?`, type: "qcm", options: [r`$np\ge5$`, r`$n(1-p)\ge5$`, r`$n\ge30$`, r`Aucune : les trois conditions sont vérifiées.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vérification de conditions`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $n=100$ et $p=0{,}05$, les conditions usuelles sont vérifiées.`, r`Pour $n=100$ et $p=0{,}01$, les conditions usuelles sont vérifiées.`, r`Pour $n=25$ et $p=0{,}5$, les conditions usuelles ne sont pas vérifiées.`, r`Si les conditions usuelles ne sont pas vérifiées, on peut revenir à la loi binomiale exacte.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Taille minimale pour $p=0{,}2$`, prompt: r`Déterminer le plus petit entier $n$ tel que les conditions usuelles soient vérifiées pour $p=0{,}2$.`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 3 },
    { title: r`Taille minimale pour $p=0{,}04$`, prompt: r`Déterminer le plus petit entier $n$ tel que les conditions usuelles $n\ge30$, $np\ge5$ et $n(1-p)\ge5$ soient vérifiées pour $p=0{,}04$.`, type: "numeric", answer: { type: "numeric", value: 125 }, difficulty: 3 },
    { title: r`Conditions pour $n=60$ et $p=0{,}9$`, prompt: r`Soit $n=60$ et $p=0{,}9$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La condition $np\ge5$ n'est pas vérifiée.`, r`La condition $n(1-p)\ge5$ n'est pas vérifiée.`, r`La condition $n\ge30$ n'est pas vérifiée.`, r`Les trois conditions usuelles sont vérifiées.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Taille minimale pour $p=0{,}05$`, prompt: r`Pour $p=0{,}05$, déterminer le plus petit entier $n$ tel que les conditions usuelles soient vérifiées.`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 4 },
    { title: r`Couples $(n\,;\,p)$ vérifiant les conditions`, prompt: r`Pour lesquels des couples suivants les conditions usuelles sont-elles vérifiées ?`, type: "multi", options: [r`$n=200$ et $p=0{,}02$`, r`$n=300$ et $p=0{,}02$`, r`$n=40$ et $p=0{,}2$`, r`$n=50$ et $p=0{,}8$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Taille minimale pour $p=0{,}5$`, prompt: r`Pour $p=0{,}5$, quel est le plus petit entier $n$ tel que les conditions usuelles soient vérifiées ?`, type: "qcm", options: [r`$n=10$`, r`$n=30$`, r`$n=50$`, r`$n=100$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Taille minimale pour $p=0{,}03$`, prompt: r`Pour $p=0{,}03$, déterminer le plus petit entier $n$ tel que les conditions usuelles soient vérifiées.`, type: "numeric", answer: { type: "numeric", value: 167 }, difficulty: 4 },
    { title: r`Cas $n=250$ et $p=0{,}015$`, prompt: r`Soit $n=250$ et $p=0{,}015$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La condition $n\ge30$ n'est pas vérifiée.`, r`La condition $n(1-p)\ge5$ n'est pas vérifiée.`, r`La condition $np\ge5$ n'est pas vérifiée.`, r`Les trois conditions usuelles sont vérifiées.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Interprétation des conditions`, prompt: r`Parmi les affirmations suivantes sur les conditions usuelles, lesquelles sont vraies ?`, type: "multi", options: [r`La condition $np\ge5$ signifie qu'on attend au moins $5$ succès en moyenne.`, r`La condition $n(1-p)\ge5$ signifie qu'on attend au moins $5$ échecs en moyenne.`, r`Si les conditions ne sont pas vérifiées, on revient à la loi binomiale exacte (calculatrice ou tableau).`, r`Les conditions usuelles sont nécessaires et suffisantes pour que l'approximation normale soit exacte.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Taille minimale pour $p=0{,}12$`, prompt: r`Pour $p=0{,}12$, déterminer le plus petit entier $n$ tel que les conditions usuelles soient vérifiées.`, type: "numeric", answer: { type: "numeric", value: 42 }, difficulty: 6 },
    { title: r`Taille minimale pour $p=0{,}96$`, prompt: r`Pour $p=0{,}96$, quel est le plus petit entier $n$ tel que les conditions usuelles $n\ge30$, $np\ge5$ et $n(1-p)\ge5$ soient vérifiées ?`, type: "qcm", options: [r`$n=30$`, r`$n=125$`, r`$n=167$`, r`$n=500$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-probabilites-p7-s5": [
    { title: r`Décision lorsque $f\in I_n$`, prompt: r`On teste $H_0$ : « la proportion vaut $p$ » au seuil de $5\,\%$. Si la fréquence observée $f$ appartient à l'intervalle de fluctuation asymptotique $I_n$ au seuil $95\,\%$, que fait-on ?`, type: "qcm", options: [r`On ne rejette pas $H_0$.`, r`On rejette $H_0$.`, r`On affirme que $H_0$ est vraie avec certitude.`, r`On doit nécessairement refaire l'échantillon.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Fréquence observée pour $86$ succès sur $200$`, prompt: r`Sur un échantillon de taille $n=200$, on observe $86$ succès. Calculer la fréquence observée $f$.`, type: "numeric", answer: { type: "numeric", value: 0.43 }, difficulty: 1 },
    { title: r`Décision lorsque $f\notin I_n$`, prompt: r`Vrai ou faux : dans un test au seuil de $5\,\%$, si la fréquence observée $f$ n'appartient pas à l'intervalle de fluctuation asymptotique $I_n$ au seuil $95\,\%$, on rejette $H_0$ au seuil de $5\,\%$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Interprétation du seuil de $5\,\%$`, prompt: r`Que signifie le seuil de $5\,\%$ dans un test où $H_0$ est : « la proportion vraie est $p$ » ?`, type: "qcm", options: [r`La probabilité que $H_0$ soit vraie vaut $5\,\%$.`, r`Si $H_0$ est vraie, la probabilité de rejeter $H_0$ à tort vaut environ $5\,\%$.`, r`La probabilité de ne pas rejeter $H_0$ alors qu'elle est fausse vaut $5\,\%$.`, r`La fréquence observée appartient à $I_n$ avec une probabilité de $5\,\%$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Fréquence observée pour $240$ succès sur $400$`, prompt: r`Sur un échantillon de taille $n=400$, on observe $240$ succès. Calculer la fréquence observée $f$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 2 },
    { title: r`Rayon pour $p=0{,}4$ et $n=200$`, prompt: r`Pour tester $H_0$ : $p=0{,}4$ avec $n=200$, on calcule l'intervalle de fluctuation asymptotique au seuil $95\,\%$. Donner une valeur approchée à $10^{-4}$ près de son rayon.`, type: "qcm", options: [r`$0{,}0339$`, r`$0{,}0679$`, r`$0{,}1358$`, r`$0{,}0400$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Borne inférieure pour $p=0{,}4$ et $n=200$`, prompt: r`Pour $p=0{,}4$ et $n=200$, donner une valeur approchée à $10^{-3}$ près de la borne inférieure de l'intervalle de fluctuation asymptotique au seuil $95\,\%$.`, type: "numeric", answer: { type: "numeric", value: 0.332, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Intervalle pour $p=0{,}5$ et $n=100$`, prompt: r`Quel est l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}5$ et $n=100$ ?`, type: "qcm", options: [r`$[0{,}451\,;\,0{,}549]$`, r`$[0{,}380\,;\,0{,}620]$`, r`$[0{,}420\,;\,0{,}580]$`, r`$[0{,}402\,;\,0{,}598]$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Étapes de la prise de décision`, prompt: r`Parmi les affirmations suivantes sur la méthode de prise de décision au seuil de $5\,\%$, lesquelles sont vraies ?`, type: "multi", options: [r`On calcule d'abord la fréquence observée $f=\dfrac{\text{nombre de succès}}{n}$.`, r`On vérifie les conditions $n\ge30$, $np\ge5$ et $n(1-p)\ge5$.`, r`On calcule l'intervalle de fluctuation asymptotique $I_n$ au seuil $95\,\%$ sous l'hypothèse $H_0$.`, r`Si $f\in I_n$, on a prouvé que $H_0$ est vraie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Conséquence d'un rejet`, prompt: r`Dans un test au seuil de $5\,\%$, si la fréquence observée $f$ n'appartient pas à $I_n$, que peut-on conclure ?`, type: "qcm", options: [r`$H_0$ est vraie avec certitude.`, r`On ne rejette pas $H_0$.`, r`On rejette $H_0$ au seuil de $5\,\%$.`, r`On a prouvé que $H_0$ est fausse avec certitude.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Rayon pour $p=0{,}5$ et $n=400$`, prompt: r`Calculer le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}5$ et $n=400$.`, type: "numeric", answer: { type: "numeric", value: 0.049 }, difficulty: 3 },
    { title: r`Décision pour $240$ « pile » sur $400$ lancers`, prompt: r`On teste l'hypothèse qu'une pièce est équilibrée ($p=0{,}5$) avec $n=400$ lancers. On observe $240$ « pile ». Que conclut-on au seuil de $5\,\%$ ?`, type: "qcm", options: [r`On rejette $H_0$ au seuil de $5\,\%$.`, r`On ne rejette pas $H_0$.`, r`On démontre que $H_0$ est vraie.`, r`L'échantillon est trop petit pour conclure.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Borne supérieure pour $p=0{,}3$ et $n=500$`, prompt: r`Pour $p=0{,}3$ et $n=500$, donner une valeur approchée à $10^{-3}$ près de la borne supérieure de l'intervalle de fluctuation asymptotique au seuil $95\,\%$.`, type: "numeric", answer: { type: "numeric", value: 0.34, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Lecture d'une décision`, prompt: r`Dans un test au seuil de $5\,\%$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f\in I_n$, la valeur $p$ est compatible avec l'échantillon observé.`, r`Si $f\in I_n$, cela prouve que $H_0$ est vraie.`, r`Si $f\notin I_n$, on rejette $H_0$ au seuil de $5\,\%$.`, r`Sous $H_0$, la probabilité de rejeter $H_0$ à tort vaut environ $5\,\%$ pour $n$ assez grand.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Risque de deuxième espèce`, prompt: r`Que désigne le risque de deuxième espèce dans un test statistique ?`, type: "qcm", options: [r`Rejeter $H_0$ alors que $H_0$ est vraie.`, r`Ne pas rejeter $H_0$ alors que $H_0$ est vraie.`, r`Ne pas rejeter $H_0$ alors que $H_0$ est fausse.`, r`Calculer une fréquence observée trop petite.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre minimal de succès pour rejeter $H_0$`, prompt: r`On teste $H_0$ : $p=0{,}4$ avec $n=200$ au seuil de $5\,\%$. On observe un nombre de succès supérieur à $np$. Quel est le plus petit nombre de succès à partir duquel on rejette $H_0$ ?`, type: "numeric", answer: { type: "numeric", value: 94 }, difficulty: 4 },
    { title: r`Conclusion après non-rejet`, prompt: r`Pour $p=0{,}4$ et $n=200$, on observe $86$ succès. L'intervalle de fluctuation asymptotique au seuil $95\,\%$ est $[0{,}332\,;\,0{,}468]$ à $10^{-3}$ près. Que peut-on conclure ?`, type: "qcm", options: [r`$H_0$ est vraie avec certitude.`, r`La proportion vraie est exactement $0{,}4$.`, r`La valeur $p=0{,}4$ est compatible avec l'échantillon : on ne rejette pas $H_0$ au seuil de $5\,\%$.`, r`On rejette $H_0$ au seuil de $5\,\%$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Risques et conclusion d'un test`, prompt: r`Parmi les affirmations suivantes sur la prise de décision au seuil de $5\,\%$, lesquelles sont vraies ?`, type: "multi", options: [r`Rejeter $H_0$ signifie que l'écart observé entre $f$ et $p$ est peu probable sous $H_0$.`, r`Sous $H_0$, la probabilité de rejeter $H_0$ à tort tend vers $5\,\%$ quand $n$ tend vers $+\infty$.`, r`Ne pas rejeter $H_0$ prouve que $H_0$ est vraie.`, r`Ne pas rejeter $H_0$ alors qu'elle est fausse est le risque de deuxième espèce.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Nombre minimal de succès pour $n=1000$`, prompt: r`On teste $H_0$ : $p=0{,}5$ avec $n=1000$ au seuil de $5\,\%$. On observe un nombre de succès supérieur à $np$. Quel est le plus petit nombre de succès à partir duquel on rejette $H_0$ ?`, type: "numeric", answer: { type: "numeric", value: 531 }, difficulty: 6 },
    { title: r`Décision pour $190$ « pile » sur $400$ lancers`, prompt: r`On teste l'hypothèse qu'une pièce est équilibrée avec $n=400$ lancers. On observe $190$ « pile ». L'intervalle de fluctuation asymptotique au seuil $95\,\%$ est $[0{,}451\,;\,0{,}549]$. Que conclut-on au seuil de $5\,\%$ ?`, type: "qcm", options: [r`On rejette $H_0$ au seuil de $5\,\%$.`, r`La pièce est nécessairement déséquilibrée.`, r`L'échantillon est trop petit pour appliquer la méthode.`, r`On ne rejette pas $H_0$ au seuil de $5\,\%$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-probabilites-p7-s6": [
    { title: r`Effet d'un quadruplement de $n$ sur le rayon`, prompt: r`Pour $p$ fixé, on multiplie la taille $n$ de l'échantillon par $4$. Par quel facteur le rayon de l'intervalle de fluctuation asymptotique est-il divisé ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$8$`, r`$16$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rayon pour $p=0{,}5$ et $n=100$`, prompt: r`Calculer le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}5$ et $n=100$.`, type: "numeric", answer: { type: "numeric", value: 0.098 }, difficulty: 1 },
    { title: r`Proportionnalité à $1/\sqrt n$`, prompt: r`Vrai ou faux : à $p$ fixé, le rayon de l'intervalle de fluctuation asymptotique est proportionnel à $\dfrac{1}{\sqrt n}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Diviser le rayon par $2$`, prompt: r`Pour $p$ fixé, par quel nombre faut-il multiplier la taille $n$ de l'échantillon pour diviser le rayon de l'intervalle de fluctuation asymptotique par $2$ ?`, type: "qcm", options: [r`$2$`, r`$8$`, r`$4$`, r`$16$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Rayon pour $p=0{,}5$ et $n=2500$`, prompt: r`Calculer le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ pour $p=0{,}5$ et $n=2500$.`, type: "numeric", answer: { type: "numeric", value: 0.0196 }, difficulty: 2 },
    { title: r`Effet d'une multiplication de $n$ par $9$`, prompt: r`Pour $p$ fixé, on multiplie la taille $n$ de l'échantillon par $9$. Par quel facteur le rayon de l'intervalle de fluctuation asymptotique est-il divisé ?`, type: "qcm", options: [r`$9$`, r`$3$`, r`$81$`, r`$1{,}5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Taille minimale pour un rayon de $0{,}05$`, prompt: r`Pour $p=0{,}5$, déterminer le plus petit entier $n$ tel que le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ soit inférieur ou égal à $0{,}05$.`, type: "numeric", answer: { type: "numeric", value: 385 }, difficulty: 2 },
    { title: r`Rayon après passage de $400$ à $1600$ observations`, prompt: r`Pour $p=0{,}5$, le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ vaut $0{,}049$ pour $n=400$. Que vaut-il pour $n=1600$ ?`, type: "qcm", options: [r`$0{,}0245$`, r`$0{,}049$`, r`$0{,}01225$`, r`$0{,}098$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés du rayon`, prompt: r`Pour l'intervalle de fluctuation asymptotique au seuil $95\,\%$, quelles affirmations sont vraies ?`, type: "multi", options: [r`À $p$ fixé, le rayon est proportionnel à $\dfrac{1}{\sqrt n}$.`, r`Multiplier $n$ par $4$ divise le rayon par $2$.`, r`Multiplier $n$ par $9$ divise le rayon par $3$.`, r`Le rayon ne dépend pas de $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Taille minimale pour un rayon de $0{,}02$`, prompt: r`Pour $p=0{,}5$, déterminer le plus petit entier $n$ tel que le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ soit inférieur ou égal à $0{,}02$.`, type: "numeric", answer: { type: "numeric", value: 2401 }, difficulty: 3 },
    { title: r`Taille minimale pour $p=0{,}3$ et un rayon de $0{,}02$`, prompt: r`Pour $p=0{,}3$, déterminer le plus petit entier $n$ tel que le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ soit inférieur ou égal à $0{,}02$.`, type: "numeric", answer: { type: "numeric", value: 2017 }, difficulty: 3 },
    { title: r`Rayon pour $p=0{,}5$ et $n=10\,000$`, prompt: r`Pour $p=0{,}5$ et $n=10\,000$, que vaut le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ ?`, type: "qcm", options: [r`$0{,}0049$`, r`$0{,}0196$`, r`$0{,}049$`, r`$0{,}0098$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Taille minimale pour $p=0{,}4$ et un rayon de $0{,}03$`, prompt: r`Pour $p=0{,}4$, déterminer le plus petit entier $n$ tel que le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ soit inférieur ou égal à $0{,}03$.`, type: "numeric", answer: { type: "numeric", value: 1025 }, difficulty: 4 },
    { title: r`Effet de la taille sur la précision`, prompt: r`Parmi les affirmations suivantes sur le rayon $r_n$ de l'intervalle de fluctuation asymptotique, lesquelles sont vraies ?`, type: "multi", options: [r`À $p$ fixé, $r_n$ diminue quand $n$ augmente.`, r`Pour diviser $r_n$ par $3$, il faut multiplier $n$ par $9$.`, r`Pour diviser $r_n$ par $2$, il faut multiplier $n$ par $4$.`, r`Quand $n$ est multiplié par $2$, $r_n$ est divisé par $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Taille minimale pour un rayon de $0{,}01$`, prompt: r`Pour $p=0{,}5$, quel est le plus petit entier $n$ tel que le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ soit inférieur ou égal à $0{,}01$ ?`, type: "qcm", options: [r`$2401$`, r`$4802$`, r`$9604$`, r`$10\,000$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Taille minimale pour $p=0{,}6$ et un rayon de $0{,}02$`, prompt: r`Pour $p=0{,}6$, déterminer le plus petit entier $n$ tel que le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ soit inférieur ou égal à $0{,}02$.`, type: "numeric", answer: { type: "numeric", value: 2305 }, difficulty: 4 },
    { title: r`Effet d'une multiplication de $n$ par $2{,}25$`, prompt: r`Pour $p$ fixé, on multiplie la taille $n$ de l'échantillon par $2{,}25$. Par quel facteur le rayon de l'intervalle de fluctuation asymptotique est-il divisé ?`, type: "qcm", options: [r`$1{,}5$`, r`$2$`, r`$2{,}25$`, r`$1{,}25$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Comportement asymptotique du rayon`, prompt: r`Parmi les affirmations suivantes sur le rayon $r_n$ de l'intervalle de fluctuation asymptotique au seuil $95\,\%$, lesquelles sont vraies ?`, type: "multi", options: [r`À $p$ fixé, $r_n$ tend vers $0$ quand $n$ tend vers $+\infty$.`, r`Augmenter $n$ permet d'obtenir un intervalle arbitrairement précis.`, r`Le rayon dépend de $p$ par le facteur $\sqrt{p(1-p)}$.`, r`Le rayon diminue proportionnellement à $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Taille minimale pour un rayon de $0{,}005$`, prompt: r`Pour $p=0{,}5$, déterminer le plus petit entier $n$ tel que le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ soit inférieur ou égal à $0{,}005$.`, type: "numeric", answer: { type: "numeric", value: 38416 }, difficulty: 6 },
    { title: r`Rayon pour $p=0{,}5$ et $n=2401$`, prompt: r`Pour $p=0{,}5$ et $n=2401$, que vaut le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ ?`, type: "qcm", options: [r`$0{,}01$`, r`$0{,}02$`, r`$0{,}04$`, r`$0{,}05$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s16": [
    { title: r`Quantile bilatéral au niveau 0,95`, prompt: r`Pour la loi normale centrée réduite $Z$, quel réel $u$ vérifie $P(-u\le Z\le u)=0{,}95$ ?`, type: "qcm", options: [r`$1{,}960$`, r`$1{,}645$`, r`$2{,}576$`, r`$0{,}95$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rayon de l'intervalle de fluctuation pour n égal 400`, prompt: r`Pour $n=400$, $p=0{,}5$ et $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$), calculer le rayon $u_\alpha\sqrt{\frac{p(1-p)}{n}}$ de l'intervalle de fluctuation asymptotique.`, type: "numeric", answer: { type: "numeric", value: 0.049 }, difficulty: 1 },
    { title: r`Quantile bilatéral au niveau 0,99`, prompt: r`Pour la loi normale centrée réduite $Z$, quel réel $u$ vérifie $P(-u\le Z\le u)=0{,}99$ ?`, type: "qcm", options: [r`$1{,}645$`, r`$1{,}960$`, r`$2{,}576$`, r`$2{,}330$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Propriétés des quantiles bilatéraux`, prompt: r`Quelles affirmations sur les quantiles bilatéraux $u_\alpha$ de la loi normale centrée réduite sont vraies ?`, type: "multi", options: [r`$u_\alpha$ est défini par $P(-u_\alpha\le Z\le u_\alpha)=1-\alpha$`, r`pour le niveau $0{,}95$, $u_\alpha\approx1{,}960$`, r`$u_\alpha$ augmente quand le niveau $1-\alpha$ augmente`, r`$u_\alpha$ est toujours négatif`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de u au niveau 0,90`, prompt: r`Pour la loi normale centrée réduite $Z$, donner la valeur usuelle du réel $u$ tel que $P(-u\le Z\le u)=0{,}90$.`, type: "numeric", answer: { type: "numeric", value: 1.645 }, difficulty: 2 },
    { title: r`Condition d'approximation normale`, prompt: r`Quelle condition usuelle garantit une bonne approximation de la loi binomiale par la loi normale ?`, type: "qcm", options: [r`$n\ge 30$ seulement`, r`$np\ge 5$ et $n(1-p)\ge 5$`, r`$p\ge 0{,}5$`, r`$np\le 5$ et $n(1-p)\le 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rayon de l'intervalle de fluctuation pour n égal 2 500`, prompt: r`Pour $n=2\,500$, $p=0{,}5$ et $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$), calculer le rayon $u_\alpha\sqrt{\frac{p(1-p)}{n}}$ de l'intervalle de fluctuation asymptotique.`, type: "numeric", answer: { type: "numeric", value: 0.0196 }, difficulty: 2 },
    { title: r`Théorème de Moivre–Laplace`, prompt: r`Quelles affirmations sur le théorème de Moivre–Laplace sont vraies ?`, type: "multi", options: [r`$P(F_n\in I_n)=1-\alpha+o(1)$`, r`le niveau réel de $I_n$ tend vers $1-\alpha$ quand $n\to+\infty$`, r`pour $n$ fini, $P(F_n\in I_n)$ n'est pas exactement $1-\alpha$ en général`, r`$P(F_n\in I_n)=1-\alpha$ exactement pour tout $n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Rayon majoré pour n égal 400`, prompt: r`Pour $\alpha=0{,}05$, le rayon majoré est $\frac{u_\alpha}{2\sqrt n}\le\frac{1}{\sqrt n}$. Calculer $\frac{1}{\sqrt n}$ pour $n=400$.`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 3 },
    { title: r`Valeur usuelle de u au niveau 0,95`, prompt: r`Pour la loi normale centrée réduite $Z$, donner la valeur usuelle du réel $u$ tel que $P(-u\le Z\le u)=0{,}95$.`, type: "short", answer: { type: "short", accepted: ["1,96"] }, difficulty: 3 },
    { title: r`Expression de l'intervalle de fluctuation asymptotique`, prompt: r`Au seuil $1-\alpha$, quel est l'intervalle de fluctuation asymptotique $I_n$ de la fréquence $F_n=\frac{X_n}{n}$ ?`, type: "qcm", options: [r`$[p - \frac{u_\alpha}{2\sqrt n}\,;\,p + \frac{u_\alpha}{2\sqrt n}]$`, r`$[p - u_\alpha\sqrt{\frac{p(1-p)}{n^2}}\,;\,p + u_\alpha\sqrt{\frac{p(1-p)}{n^2}}]$`, r`$[p - u_\alpha\sqrt{\frac{p(1-p)}{n}}\,;\,p]$`, r`$[p - u_\alpha\sqrt{\frac{p(1-p)}{n}}\,;\,p + u_\alpha\sqrt{\frac{p(1-p)}{n}}]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Borne supérieure de l'intervalle de fluctuation`, prompt: r`Pour $n=2\,500$, $p=0{,}5$ et $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$), calculer la borne supérieure de l'intervalle de fluctuation asymptotique $I_n$.`, type: "numeric", answer: { type: "numeric", value: 0.5196 }, difficulty: 3 },
    { title: r`Intervalle de confiance de Wald`, prompt: r`Quelles affirmations sur l'intervalle de confiance asymptotique $IC_n(\alpha)$ de Wald sont vraies ?`, type: "multi", options: [r`$IC_n(\alpha)=\left[f - u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f + u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$`, r`le rayon est estimé par $u_\alpha\sqrt{\frac{f(1-f)}{n}}$`, r`pour $\alpha=0{,}05$, le rayon majoré $\frac{u_\alpha}{2\sqrt n}$ vaut au plus $\frac{1}{\sqrt n}$`, r`l'intervalle $IC_n(\alpha)$ est centré en $p$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Rayon estimé de l'intervalle de confiance`, prompt: r`Pour $n=625$, $f=0{,}5$ et $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$), calculer le rayon estimé $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ de l'intervalle de confiance de Wald.`, type: "numeric", answer: { type: "numeric", value: 0.0392 }, difficulty: 4 },
    { title: r`Rayon majoré et rayon 1 sur racine de n`, prompt: r`Pour $\alpha=0{,}05$, le rayon majoré $\frac{u_\alpha}{2\sqrt n}$ est-il inférieur ou égal à $\frac{1}{\sqrt n}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Intervalle de confiance pour n égal 100`, prompt: r`Pour $n=100$, $f=0{,}5$ et $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$), quel est l'intervalle de confiance asymptotique de Wald ?`, type: "qcm", options: [r`$[0{,}402\,;\,0{,}598]$`, r`$[0{,}451\,;\,0{,}549]$`, r`$[0{,}480\,;\,0{,}520]$`, r`$[0{,}304\,;\,0{,}696]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Taille d'échantillon pour un rayon de 0,02`, prompt: r`Pour $\alpha=0{,}05$ et $f=0{,}5$, quel est le plus petit entier $n$ tel que le rayon estimé $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ soit inférieur ou égal à $0{,}02$ ?`, type: "numeric", answer: { type: "numeric", value: 2401 }, difficulty: 5 },
    { title: r`Convergence et dualité`, prompt: r`Quelles affirmations sur la justification de l'intervalle de confiance de Wald sont vraies ?`, type: "multi", options: [r`$F_n(1-F_n)$ converge en probabilité vers $p(1-p)$`, r`la fonction $x\mapsto x(1-x)$ est continue sur $[0\,;\,1]$`, r`$P(p\in IC_n(\alpha))\to1-\alpha$ quand $n\to+\infty$`, r`la justification complète de $IC_n(\alpha)$ est au programme de Terminale`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Rayon majoré pour n égal 10 000`, prompt: r`Pour $\alpha=0{,}05$, le rayon majoré est $\frac{u_\alpha}{2\sqrt n}\le\frac{1}{\sqrt n}$. Calculer $\frac{1}{\sqrt n}$ pour $n=10\,000$.`, type: "numeric", answer: { type: "numeric", value: 0.01 }, difficulty: 6 },
    { title: r`Le rayon estimé peut-il dépasser le rayon majoré`, prompt: r`Pour $\alpha=0{,}05$, le rayon estimé $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ peut-il dépasser le rayon majoré $\frac{1}{\sqrt n}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s17": [
    { title: r`Définition de l'intervalle de confiance de Wald`, prompt: r`Au niveau $1-\alpha$, quel intervalle est l'intervalle de confiance asymptotique de Wald fondé sur la fréquence observée $f$ ?`, type: "qcm", options: [r`$\left[f - u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f + u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$`, r`$\left[p - u_\alpha\sqrt{\frac{p(1-p)}{n}}\,;\,p + u_\alpha\sqrt{\frac{p(1-p)}{n}}\right]$`, r`$\left[f - \frac{u_\alpha}{2\sqrt n}\,;\,f + \frac{u_\alpha}{2\sqrt n}\right]$`, r`$\left[f - u_\alpha\sqrt{\frac{f(1-f)}{n^2}}\,;\,f + u_\alpha\sqrt{\frac{f(1-f)}{n^2}}\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rayon de l'intervalle de confiance pour n égal 100`, prompt: r`Pour $n=100$, $f=0{,}5$ et $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$), calculer le rayon $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ de l'intervalle de confiance de Wald.`, type: "numeric", answer: { type: "numeric", value: 0.098 }, difficulty: 1 },
    { title: r`Limite en probabilité de F n fois 1 moins F n`, prompt: r`Quand $n\to+\infty$, vers quelle valeur la variable $F_n(1-F_n)$ converge-t-elle en probabilité ?`, type: "qcm", options: [r`$0$`, r`$p$`, r`$p(1-p)$`, r`$\frac14$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Propriétés de l'intervalle de confiance de Wald`, prompt: r`Quelles affirmations sur l'intervalle de confiance asymptotique $IC_n(\alpha)$ de Wald sont vraies ?`, type: "multi", options: [r`$IC_n(\alpha)$ est centré en la fréquence observée $f$`, r`son rayon est $u_\alpha\sqrt{\frac{f(1-f)}{n}}$`, r`$P(p\in IC_n(\alpha))\to1-\alpha$ quand $n\to+\infty$`, r`$IC_n(\alpha)$ est centré en $p$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Calcul de f fois 1 moins f`, prompt: r`Calculer $f(1-f)$ pour $f=0{,}4$.`, type: "numeric", answer: { type: "numeric", value: 0.24 }, difficulty: 2 },
    { title: r`Propriété de la fonction x fois 1 moins x`, prompt: r`Dans la preuve de la convergence en probabilité de $F_n(1-F_n)$ vers $p(1-p)$, quelle propriété de la fonction $x\mapsto x(1-x)$ utilise-t-on ?`, type: "qcm", options: [r`elle est croissante sur $[0\,;\,1]$`, r`elle est continue sur $[0\,;\,1]$`, r`elle est paire`, r`elle est strictement convexe`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rayon de l'intervalle de confiance pour n égal 2 500`, prompt: r`Pour $n=2\,500$, $f=0{,}5$ et $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$), calculer le rayon $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ de l'intervalle de confiance de Wald.`, type: "numeric", answer: { type: "numeric", value: 0.0196 }, difficulty: 2 },
    { title: r`Convergence en probabilité de F n fois 1 moins F n`, prompt: r`Quelles affirmations sont vraies dans la preuve de la convergence en probabilité de $F_n(1-F_n)$ vers $p(1-p)$ ?`, type: "multi", options: [r`$x\mapsto x(1-x)$ est continue sur $[0\,;\,1]$`, r`par la loi des grands nombres, $P(|F_n-p|>\delta)\to0$ pour tout $\delta>0$`, r`sur l'événement $|F_n-p|\le\delta$, la continuité donne $|F_n(1-F_n)-p(1-p)|\le\eta$ pour $\delta$ assez petit`, r`$F_n(1-F_n)$ converge en probabilité vers $\frac14$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Borne supérieure de l'intervalle de confiance`, prompt: r`Pour $n=100$, $f=0{,}5$ et $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$), calculer la borne supérieure de l'intervalle de confiance de Wald.`, type: "numeric", answer: { type: "numeric", value: 0.598 }, difficulty: 3 },
    { title: r`Valeur usuelle de u au niveau 0,95`, prompt: r`Pour le niveau de confiance $0{,}95$, donner la valeur usuelle du réel $u_\alpha$ tel que $P(-u_\alpha\le Z\le u_\alpha)=0{,}95$ pour $Z$ de loi normale centrée réduite.`, type: "short", answer: { type: "short", accepted: ["1,96"] }, difficulty: 3 },
    { title: r`Rayon estimé contre rayon majoré`, prompt: r`Pour $\alpha=0{,}05$, pourquoi peut-on remplacer le rayon majoré $\frac{u_\alpha}{2\sqrt n}$ par le rayon estimé $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ ?`, type: "qcm", options: [r`parce que $f(1-f)\ge\frac14$ pour tout $f\in[0\,;\,1]$`, r`parce que le rayon estimé est toujours plus grand que le rayon majoré`, r`parce que $f$ est égal à $p$`, r`parce que $f(1-f)\le\frac14$, donc le rayon estimé est plus petit et plus précis que le rayon majoré`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Rayon de l'intervalle de confiance pour n égal 1 600`, prompt: r`Pour $n=1\,600$, $f=0{,}5$ et $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$), calculer le rayon $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ de l'intervalle de confiance de Wald.`, type: "numeric", answer: { type: "numeric", value: 0.0245 }, difficulty: 3 },
    { title: r`Dualité entre fluctuation et confiance`, prompt: r`Quelles affirmations sur la dualité entre intervalle de fluctuation et intervalle de confiance sont vraies ?`, type: "multi", options: [r`l'intervalle de fluctuation asymptotique est centré en $p$`, r`l'intervalle de confiance de Wald est centré en la fréquence observée $f$`, r`le rayon de l'intervalle de confiance peut être estimé par $u_\alpha\sqrt{\frac{f(1-f)}{n}}$`, r`l'intervalle de confiance de Wald est centré en $p$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Rayon majoré pour n égal 400`, prompt: r`Pour $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$) et $n=400$, calculer le rayon majoré $\frac{u_\alpha}{2\sqrt n}$.`, type: "numeric", answer: { type: "numeric", value: 0.049 }, difficulty: 4 },
    { title: r`Rayon estimé et rayon majoré`, prompt: r`Pour $\alpha=0{,}05$, le rayon estimé $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ est-il toujours inférieur ou égal au rayon majoré $\frac{u_\alpha}{2\sqrt n}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Intervalle de confiance pour n égal 400 et f égal 0,25`, prompt: r`Pour $n=400$, $f=0{,}25$ et $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$), quel est l'intervalle de confiance asymptotique de Wald, bornes arrondies au millième ?`, type: "qcm", options: [r`$[0{,}208\,;\,0{,}292]$`, r`$[0{,}214\,;\,0{,}286]$`, r`$[0{,}250\,;\,0{,}250]$`, r`$[0{,}165\,;\,0{,}335]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Taille d'échantillon pour un rayon de 0,05`, prompt: r`Pour $\alpha=0{,}05$ et $f=0{,}5$, quel est le plus petit entier $n$ tel que le rayon estimé $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ soit inférieur ou égal à $0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 385 }, difficulty: 5 },
    { title: r`Justification de l'intervalle de confiance de Wald`, prompt: r`Quelles affirmations sont vraies dans la justification de l'intervalle de confiance de Wald ?`, type: "multi", options: [r`$F_n$ prend ses valeurs dans $[0\,;\,1]$`, r`$F_n(1-F_n)$ converge en probabilité vers $p(1-p)$`, r`la justification complète fait appel au théorème de Slutsky, hors programme`, r`la convergence de $F_n(1-F_n)$ vers $p(1-p)$ est une convergence en loi`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Rayon majoré pour n égal 10 000`, prompt: r`Pour $\alpha=0{,}05$ (donc $u_\alpha=1{,}96$) et $n=10\,000$, calculer le rayon majoré $\frac{u_\alpha}{2\sqrt n}$.`, type: "numeric", answer: { type: "numeric", value: 0.0098 }, difficulty: 6 },
    { title: r`Centre de l'intervalle de confiance de Wald`, prompt: r`L'intervalle de confiance de Wald est-il centré en $p$ ou en $f$ ? Répondre par la lettre $p$ ou la lettre $f$.`, type: "short", answer: { type: "short", accepted: ["f"] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s18": [
    { title: r`Intervalle de confiance au niveau 95 pour cent du programme`, prompt: r`On observe une fréquence $f$ sur un échantillon de taille $n$. L'intervalle de confiance au niveau $95\,\%$ du programme est :`, type: "qcm", options: [r`$\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$`, r`$\left[f-\frac{1}{n}\,;\,f+\frac{1}{n}\right]$`, r`$\left[f-\frac{1{,}96}{\sqrt n}\,;\,f+\frac{1{,}96}{\sqrt n}\right]$`, r`$\left[f-\frac{2}{\sqrt n}\,;\,f+\frac{2}{\sqrt n}\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Borne inférieure pour une fréquence de zéro virgule quarante-deux`, prompt: r`Un échantillon de taille $n=100$ donne une fréquence observée $f=0{,}42$. Quelle est la borne inférieure de l'intervalle de confiance au niveau $95\,\%$ du programme ?`, type: "numeric", answer: { type: "numeric", value: 0.32 }, difficulty: 1 },
    { title: r`Coïncidence avec l'intervalle de fluctuation retourné`, prompt: r`L'intervalle de confiance au niveau $95\,\%$ du programme, $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$, coïncide-t-il avec l'intervalle de fluctuation du programme retourné ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de l'intervalle de confiance du programme`, prompt: r`Soit $f$ la fréquence observée sur un échantillon de taille $n$. Quelles affirmations sont vraies à propos de l'intervalle de confiance $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ ?`, type: "multi", options: [r`Il est centré en la fréquence observée $f$.`, r`Son rayon vaut $\frac{1}{\sqrt n}$.`, r`Il est utilisable sans connaître la proportion $p$ de la population.`, r`Il exige de connaître la proportion $p$ de la population.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Borne supérieure pour une fréquence de zéro virgule cinquante-cinq`, prompt: r`Un échantillon de taille $n=400$ donne une fréquence observée $f=0{,}55$. Quelle est la borne supérieure de l'intervalle de confiance au niveau $95\,\%$ du programme ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 2 },
    { title: r`Origine de la constante un dans le rayon`, prompt: r`La constante $1$ du rayon $\frac{1}{\sqrt n}$ de l'intervalle de confiance du programme vient de :`, type: "qcm", options: [r`la valeur exacte $1{,}96$.`, r`la majoration $1{,}96\times\frac12=0{,}98\le1$.`, r`l'égalité $2\times\frac12=1$ sans lien avec $1{,}96$.`, r`la majoration $\frac{0{,}98}{\sqrt n}\ge1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rayon pour un échantillon de deux mille cinq cents`, prompt: r`Quel est le rayon $\frac{1}{\sqrt n}$ de l'intervalle de confiance du programme pour un échantillon de taille $n=2500$ ?`, type: "numeric", answer: { type: "numeric", value: 0.02 }, difficulty: 2 },
    { title: r`Équivalence entre fluctuation et confiance`, prompt: r`Pour une fréquence $F_n$ et une proportion $p$, l'événement $p\in\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ est-il équivalent à $F_n\in\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Lien entre intervalle de fluctuation et intervalle de confiance`, prompt: r`Quelles affirmations sont vraies à propos du lien entre intervalle de fluctuation et intervalle de confiance au niveau $95\,\%$ du programme ?`, type: "multi", options: [r`$p\in\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ équivaut à $F_n\in\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$.`, r`L'intervalle de confiance du programme est l'intervalle de fluctuation du programme retourné.`, r`Le rayon $\frac{1}{\sqrt n}$ ne dépend pas de $p$.`, r`Le rayon $\frac{1}{\sqrt n}$ dépend de la valeur inconnue de $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Taille d'échantillon pour un rayon de zéro virgule zéro cinq`, prompt: r`Un intervalle de confiance au niveau $95\,\%$ du programme a pour rayon $0{,}05$. Quelle est la taille $n$ de l'échantillon ?`, type: "numeric", answer: { type: "numeric", value: 400 }, difficulty: 3 },
    { title: r`Intervalle de confiance pour mille sondés`, prompt: r`Un sondage portant sur $n=1000$ personnes donne une fréquence $f=0{,}52$. L'intervalle de confiance au niveau $95\,\%$ du programme, avec arrondi à $10^{-4}$, est :`, type: "qcm", options: [r`$[0{,}4684\,;\,0{,}5716]$`, r`$[0{,}50\,;\,0{,}54]$`, r`$[0{,}4884\,;\,0{,}5516]$`, r`$[0{,}4884\,;\,0{,}52]$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Taille minimale pour un rayon inférieur ou égal à un centième`, prompt: r`Quelle est la plus petite taille $n$ d'échantillon pour laquelle le rayon $\frac{1}{\sqrt n}$ de l'intervalle de confiance du programme est inférieur ou égal à $0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 10000 }, difficulty: 3 },
    { title: r`Probabilité de couverture de l'intervalle de confiance`, prompt: r`Soit $F_n$ la fréquence de succès dans un échantillon de taille $n$ et $p$ la proportion inconnue dans la population. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'événement $p\in\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ a la même probabilité que $F_n\in\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$.`, r`Pour $n$ assez grand, la probabilité que $p$ appartienne à $\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ est au moins proche de $0{,}95$.`, r`Le rayon $\frac{1}{\sqrt n}$ ne dépend pas de $p$.`, r`L'intervalle $\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ dépend de $p$, qu'il faut donc connaître.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Rayon de zéro virgule zéro deux et taille minimale`, prompt: r`Pour obtenir un intervalle de confiance du programme de rayon inférieur ou égal à $0{,}02$, suffit-il que $n\ge2500$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Borne supérieure pour mille six cents sondés`, prompt: r`Un échantillon de taille $n=1600$ donne une fréquence observée $f=0{,}35$. Quelle est la borne supérieure de l'intervalle de confiance au niveau $95\,\%$ du programme ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 4 },
    { title: r`Intervalle de confiance pour une fréquence de zéro virgule zéro trois`, prompt: r`Un échantillon de taille $n=100$ donne une fréquence observée $f=0{,}03$. L'intervalle de confiance $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ du programme est :`, type: "qcm", options: [r`$[-0{,}07\,;\,0{,}03]$`, r`$[0\,;\,0{,}13]$`, r`$[0{,}02\,;\,0{,}04]$`, r`$[-0{,}07\,;\,0{,}13]$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Taille minimale pour un rayon de zéro virgule zéro zéro cinq`, prompt: r`Quelle est la plus petite taille $n$ d'échantillon pour laquelle le rayon $\frac{1}{\sqrt n}$ de l'intervalle de confiance du programme est inférieur ou égal à $0{,}005$ ?`, type: "numeric", answer: { type: "numeric", value: 40000 }, difficulty: 5 },
    { title: r`Intervalle de confiance pour deux mille cinq cents sondés`, prompt: r`Un sondage portant sur $n=2500$ personnes donne une fréquence $f=0{,}44$. On considère l'intervalle de confiance $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ du programme. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'intervalle de confiance est $[0{,}42\,;\,0{,}46]$.`, r`Le rayon de l'intervalle vaut $0{,}02$.`, r`La longueur de l'intervalle vaut $0{,}04$.`, r`L'intervalle de confiance est $[0{,}43\,;\,0{,}45]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Effet d'une multiplication de la taille par quatre`, prompt: r`Si la taille $n$ de l'échantillon est multipliée par $4$, le rayon $\frac{1}{\sqrt n}$ de l'intervalle de confiance du programme est-il divisé par $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Comparaison des rayons de deux sondages`, prompt: r`Deux sondages de même taille $n=900$ donnent respectivement des fréquences $f_1=0{,}50$ et $f_2=0{,}30$. Que peut-on dire des rayons de leurs intervalles de confiance au niveau $95\,\%$ du programme ?`, type: "qcm", options: [r`Le rayon du premier sondage est strictement plus grand que celui du second.`, r`Le rayon du premier sondage est strictement plus petit que celui du second.`, r`Les deux rayons sont égaux à $\frac{1}{30}$.`, r`Il est impossible de comparer les deux rayons sans connaître $p$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s19": [
    { title: r`Rayon asymptotique majoré pour un niveau quelconque`, prompt: r`Pour un niveau de confiance $1-\alpha$ fixé, le rayon asymptotique majoré de l'intervalle de confiance, obtenu en utilisant $p(1-p)\le\frac14$, est :`, type: "qcm", options: [r`$\frac{u_\alpha}{2\sqrt n}$`, r`$\frac{u_\alpha}{\sqrt n}$`, r`$\frac{u_\alpha}{4\sqrt n}$`, r`$\frac{1}{\sqrt n}$ pour tout niveau $1-\alpha$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient du rayon majoré au niveau 95 pour cent`, prompt: r`Au niveau de confiance $95\,\%$, on a $u_\alpha\approx1{,}96$. Que vaut le coefficient $\frac{u_\alpha}{2}$ du rayon majoré $\frac{u_\alpha}{2\sqrt n}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.98 }, difficulty: 1 },
    { title: r`Comparaison du rayon majoré à un sur racine de n`, prompt: r`Au niveau de confiance $95\,\%$, le rayon majoré $\frac{0{,}98}{\sqrt n}$ est-il inférieur ou égal à $\frac{1}{\sqrt n}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés du rayon majoré`, prompt: r`À propos du rayon asymptotique majoré $\frac{u_\alpha}{2\sqrt n}$ au niveau de confiance $1-\alpha$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Il s'obtient en majorant $\sqrt{p(1-p)}$ par $\frac12$.`, r`On utilise l'inégalité $p(1-p)\le\frac14$ pour tout $p\in[0\,;\,1]$.`, r`Au niveau $95\,\%$, il vaut $\frac{0{,}98}{\sqrt n}\le\frac{1}{\sqrt n}$.`, r`Au niveau $99\,\%$, il vaut encore $\frac{0{,}98}{\sqrt n}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Coefficient du rayon majoré au niveau 99 pour cent`, prompt: r`Au niveau de confiance $99\,\%$, on a $u_\alpha\approx2{,}576$. Que vaut le coefficient $\frac{u_\alpha}{2}$ du rayon majoré ?`, type: "numeric", answer: { type: "numeric", value: 1.288 }, difficulty: 2 },
    { title: r`Rayon majoré au niveau 99 pour cent`, prompt: r`Pour un niveau de confiance de $99\,\%$, le rayon asymptotique majoré $\frac{u_\alpha}{2\sqrt n}$ est :`, type: "qcm", options: [r`$\frac{0{,}98}{\sqrt n}$`, r`$\frac{1{,}288}{\sqrt n}$`, r`$\frac{2{,}576}{\sqrt n}$`, r`$\frac{1}{\sqrt n}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rayon majoré au niveau 99 pour cent pour dix mille individus`, prompt: r`Quel est le rayon asymptotique majoré $\frac{1{,}288}{\sqrt n}$ au niveau de confiance $99\,\%$ pour un échantillon de taille $n=10\,000$ ?`, type: "numeric", answer: { type: "numeric", value: 0.01288 }, difficulty: 2 },
    { title: r`Effet d'un rayon divisé par deux sur la taille`, prompt: r`À niveau de confiance fixé, pour diviser le rayon majoré $\frac{u_\alpha}{2\sqrt n}$ par $2$, faut-il multiplier la taille $n$ de l'échantillon par $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Précision et niveau de confiance`, prompt: r`Quelles affirmations sont vraies à propos de la précision et du niveau de confiance ?`, type: "multi", options: [r`À niveau fixé, diviser le rayon par $2$ coûte un facteur $4$ sur la taille de l'échantillon.`, r`Augmenter le niveau de confiance augmente la valeur de $u_\alpha$.`, r`Pour garder la même précision en augmentant le niveau de confiance, il faut augmenter $n$.`, r`Augmenter le niveau de confiance permet de diminuer $n$ à précision égale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Rayon majoré au niveau 95 pour cent pour deux mille cinq cents individus`, prompt: r`Quel est le rayon asymptotique majoré $\frac{0{,}98}{\sqrt n}$ au niveau de confiance $95\,\%$ pour un échantillon de taille $n=2500$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0196 }, difficulty: 3 },
    { title: r`Taille minimale pour un rayon majoré de zéro virgule zéro zéro neuf huit`, prompt: r`Au niveau de confiance $95\,\%$, quelle est la plus petite taille $n$ d'échantillon pour laquelle le rayon majoré $\frac{0{,}98}{\sqrt n}$ est inférieur ou égal à $0{,}0098$ ?`, type: "qcm", options: [r`$n=1000$`, r`$n=2500$`, r`$n=10\,000$`, r`$n=40\,000$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Rayon majoré au niveau 99 pour cent pour six mille quatre cents individus`, prompt: r`Quel est le rayon asymptotique majoré $\frac{1{,}288}{\sqrt n}$ au niveau de confiance $99\,\%$ pour un échantillon de taille $n=6400$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0161 }, difficulty: 3 },
    { title: r`Comparaison des niveaux 95 et 99 pour cent`, prompt: r`Pour un échantillon de taille $n=2500$, on compare les rayons majorés au niveau $95\,\%$ et au niveau $99\,\%$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le rayon majoré au niveau $95\,\%$ vaut $0{,}0196$.`, r`Le rayon majoré au niveau $99\,\%$ vaut $0{,}02576$.`, r`À taille égale, le rayon majoré au niveau $99\,\%$ est plus grand que celui du niveau $95\,\%$.`, r`À taille égale, le rayon majoré au niveau $95\,\%$ est plus grand que celui du niveau $99\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Effet d'un niveau de confiance plus élevé sur le rayon`, prompt: r`À taille $n$ fixée, passer du niveau de confiance $95\,\%$ au niveau $99\,\%$ augmente-t-il le rayon majoré $\frac{u_\alpha}{2\sqrt n}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Facteur sur la taille pour diviser le rayon par deux`, prompt: r`À niveau de confiance $1-\alpha$ fixé, par quel facteur faut-il multiplier la taille $n$ de l'échantillon pour diviser par $2$ le rayon majoré $\frac{u_\alpha}{2\sqrt n}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Nouvelle taille pour un rayon divisé par deux au niveau 95 pour cent`, prompt: r`Au niveau de confiance $95\,\%$, un échantillon de taille $n=2401$ donne un rayon majoré de $0{,}02$. Quelle taille faut-il pour obtenir un rayon majoré de $0{,}01$ au même niveau de confiance ?`, type: "qcm", options: [r`$4802$`, r`$2401$`, r`$19\,208$`, r`$9604$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Rayon majoré au niveau 99 pour cent pour cent soixante mille individus`, prompt: r`Quel est le rayon asymptotique majoré $\frac{1{,}288}{\sqrt n}$ au niveau de confiance $99\,\%$ pour un échantillon de taille $n=160\,000$ ?`, type: "numeric", answer: { type: "numeric", value: 0.00322 }, difficulty: 5 },
    { title: r`Division par deux du rayon pour un échantillon de mille six cents individus`, prompt: r`Au niveau de confiance $95\,\%$, un échantillon de taille $n=1600$ donne un rayon majoré de $0{,}0245$. On souhaite diviser ce rayon par $2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La nouvelle taille nécessaire est $n=6400$.`, r`Il faut multiplier la taille de l'échantillon par $4$.`, r`Le rayon initial vaut bien $0{,}0245$.`, r`Il suffit de multiplier la taille de l'échantillon par $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Niveau 99 pour cent et taille nécessaire à précision égale`, prompt: r`Pour un même rayon majoré, le niveau de confiance $99\,\%$ exige-t-il une taille d'échantillon plus grande que le niveau de confiance $95\,\%$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Rapport des tailles nécessaires au niveau 99 et au niveau 95 pour cent`, prompt: r`À rayon majoré fixé, le rapport $\frac{n_{99}}{n_{95}}$ des tailles d'échantillon nécessaires aux niveaux $99\,\%$ et $95\,\%$ vaut environ :`, type: "qcm", options: [r`$1$`, r`$1{,}73$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-probabilites-p10-s20": [
    { title: r`Faiblesse de l'intervalle de Wald`, prompt: r`Quelle est la principale faiblesse de l'intervalle de Wald $\left[f-u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f+u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$ ?`, type: "qcm", options: [r`Lorsque $f$ est proche de $0$ ou de $1$, il peut être trop étroit.`, r`Il est toujours trop large, quelle que soit la valeur de $f$.`, r`Il ne dépend ni de $f$ ni de $n$.`, r`Il exige de connaître la proportion $p$ de la population.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rayon de Wald pour une fréquence de zéro virgule zéro deux`, prompt: r`Pour $n=100$ et $f=0{,}02$, quel est le rayon de l'intervalle de Wald au niveau $95\,\%$, égal à $1{,}96\sqrt{\frac{f(1-f)}{n}}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.02744 }, difficulty: 1 },
    { title: r`Dépassement des bornes zéro et un par l'intervalle de Wald`, prompt: r`L'intervalle de Wald $\left[f-u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f+u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$ peut-il dépasser $[0\,;\,1]$ lorsque $f$ est proche de $0$ ou de $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Défauts de l'intervalle de Wald`, prompt: r`Quels défauts peut présenter l'intervalle de Wald lorsque $f$ est proche de $0$ ou de $1$ ?`, type: "multi", options: [r`Il peut être trop étroit car $f(1-f)$ devient très petit.`, r`Il peut dépasser $[0\,;\,1]$.`, r`Il ne corrige pas un biais de sélection.`, r`Il corrige automatiquement les biais d'échantillonnage.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Rayon de Wald pour une fréquence de zéro virgule cinq`, prompt: r`Pour $n=100$ et $f=0{,}5$, quel est le rayon de l'intervalle de Wald au niveau $95\,\%$, égal à $1{,}96\sqrt{\frac{f(1-f)}{n}}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.098 }, difficulty: 2 },
    { title: r`Alternative prudente à l'intervalle de Wald`, prompt: r`Lorsque $f$ est proche de $0$ ou de $1$, quelle alternative à l'intervalle de Wald est plus prudente ?`, type: "qcm", options: [r`L'intervalle $\left[f-\frac{1}{n}\,;\,f+\frac{1}{n}\right]$`, r`L'intervalle $\left[f-\frac{1}{2\sqrt n}\,;\,f+\frac{1}{2\sqrt n}\right]$`, r`L'intervalle simplifié $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$`, r`L'intervalle $\left[f-\frac{1{,}96f}{n}\,;\,f+\frac{1{,}96f}{n}\right]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rayon simplifié pour une fréquence de zéro virgule zéro deux`, prompt: r`Pour $n=100$, quel est le rayon de l'intervalle simplifié $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 2 },
    { title: r`Prudence de l'intervalle simplifié`, prompt: r`Lorsque $f$ est proche de $0$, l'intervalle simplifié $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ est-il plus prudent que l'intervalle de Wald ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Comparaison de Wald et de l'intervalle simplifié`, prompt: r`Lorsque $f$ est proche de $0$ ou de $1$, quelles affirmations sont vraies ?`, type: "multi", options: [r`L'intervalle de Wald peut être trop étroit.`, r`La quantité $f(1-f)$ est petite lorsque $f$ est proche de $0$ ou de $1$.`, r`L'intervalle simplifié $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ est plus prudent que l'intervalle de Wald.`, r`L'intervalle de Wald est toujours plus prudent que l'intervalle simplifié.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Borne inférieure de Wald pour une fréquence de zéro virgule zéro deux`, prompt: r`Pour $n=100$ et $f=0{,}02$, le rayon de l'intervalle de Wald au niveau $95\,\%$ vaut $0{,}02744$. Quelle est la borne inférieure de cet intervalle ?`, type: "numeric", answer: { type: "numeric", value: -0.00744 }, difficulty: 3 },
    { title: r`Rayon de Wald pour quatre cents individus et une fréquence de zéro virgule cinq`, prompt: r`Pour $n=400$ et $f=0{,}5$, le rayon de l'intervalle de Wald au niveau $95\,\%$ est :`, type: "qcm", options: [r`$0{,}025$`, r`$0{,}049$`, r`$0{,}05$`, r`$0{,}098$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Borne supérieure de Wald pour quatre cents individus`, prompt: r`Pour $n=400$ et $f=0{,}5$, le rayon de l'intervalle de Wald au niveau $95\,\%$ vaut $0{,}049$. Quelle est la borne supérieure de cet intervalle ?`, type: "numeric", answer: { type: "numeric", value: 0.549 }, difficulty: 3 },
    { title: r`Comparaison chiffrée de Wald et du simplifié`, prompt: r`Pour $n=100$ et $f=0{,}02$, on compare l'intervalle de Wald au niveau $95\,\%$ et l'intervalle simplifié $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le rayon de l'intervalle de Wald vaut $0{,}02744$.`, r`Le rayon de l'intervalle simplifié vaut $0{,}1$.`, r`Le rayon simplifié est plus grand que le rayon de Wald, donc plus prudent.`, r`Le rayon de Wald est plus grand que le rayon simplifié.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Comparaison des rayons de Wald et simplifié pour une fréquence de zéro virgule cinq`, prompt: r`Pour $n=100$ et $f=0{,}5$, le rayon de l'intervalle de Wald au niveau $95\,\%$ est-il inférieur au rayon simplifié $\frac{1}{\sqrt n}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Borne supérieure de Wald pour une fréquence de zéro virgule quatre-vingt-dix-huit`, prompt: r`Pour $n=100$ et $f=0{,}98$, le rayon de l'intervalle de Wald au niveau $95\,\%$ vaut $0{,}02744$. Quelle est la borne supérieure de cet intervalle ?`, type: "numeric", answer: { type: "numeric", value: 1.00744 }, difficulty: 4 },
    { title: r`Diagnostic de l'intervalle de Wald pour une fréquence de zéro virgule zéro deux`, prompt: r`Un sondage portant sur $n=100$ personnes donne une fréquence $f=0{,}02$. Que peut-on dire de l'intervalle de Wald au niveau $95\,\%$ ?`, type: "qcm", options: [r`Il est entièrement contenu dans $[0\,;\,1]$.`, r`Il dépasse $[0\,;\,1]$ par sa borne inférieure et il est très étroit.`, r`Il vaut exactement $[0\,;\,0{,}04]$.`, r`Il est plus large que l'intervalle simplifié $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Rayon de Wald pour une fréquence de zéro virgule zéro un`, prompt: r`Pour $n=2500$ et $f=0{,}01$, donner une valeur arrondie à $10^{-4}$ du rayon de l'intervalle de Wald au niveau $95\,\%$, égal à $1{,}96\sqrt{\frac{f(1-f)}{n}}$.`, type: "numeric", answer: { type: "numeric", value: 0.0039 }, difficulty: 5 },
    { title: r`Ce qu'un intervalle de confiance ne corrige pas`, prompt: r`Quelles affirmations sont vraies à propos de ce qu'un intervalle de confiance permet ou ne permet pas de corriger ?`, type: "multi", options: [r`Un intervalle de confiance ne corrige pas un biais de sélection.`, r`Un intervalle de confiance ne corrige pas un échantillon non aléatoire.`, r`La formule $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ corrige tous les biais d'échantillonnage.`, r`Un intervalle de confiance suppose un échantillon aléatoire.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Biais de sélection et échantillon non aléatoire`, prompt: r`Un intervalle de confiance $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ calculé sur un échantillon non aléatoire corrige-t-il le biais de sélection ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Pourquoi Wald est trompeur pour une fréquence de zéro virgule zéro un`, prompt: r`Pourquoi l'intervalle de Wald est-il trompeur lorsque $n=100$ et $f=0{,}01$ ?`, type: "qcm", options: [r`Car $f(1-f)$ est proche de $\frac14$, donc le rayon est trop large.`, r`Car l'intervalle est toujours égal à $[0\,;\,1]$.`, r`Car son rayon ne dépend pas de $n$.`, r`Car $f(1-f)$ est très petit, donc le rayon est très étroit et l'intervalle peut dépasser $[0\,;\,1]$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-probabilites-p11-s4": [
    { title: r`Espérance de la fréquence empirique`, prompt: r`Dans un échantillon de taille $n=50$, on observe une fréquence $F_n$ associée à une proportion $p=0{,}3$. Que vaut $E(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Variance de la fréquence empirique`, prompt: r`Soit $F_n$ la fréquence d'apparition d'un événement de probabilité $p$ dans un échantillon de taille $n$. Que vaut $V(F_n)$ ?`, type: "qcm", options: [r`$\dfrac{p(1-p)}{n}$`, r`$p(1-p)$`, r`$\sqrt{\dfrac{p(1-p)}{n}}$`, r`$np(1-p)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Espérance de $F_n$`, prompt: r`Vrai ou faux : pour toute proportion $p\in[0\,;\,1]$ et tout échantillon de taille $n$, on a $E(F_n)=p$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Formules de la fréquence $F_n$`, prompt: r`Soit $X_n$ le nombre de succès dans un échantillon de taille $n$ et $F_n=\frac{X_n}{n}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$F_n=\dfrac{X_n}{n}$`, r`$E(F_n)=p$`, r`$V(F_n)=\dfrac{p(1-p)}{n}$`, r`$\sigma(F_n)=\dfrac{p(1-p)}{n}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Écart type de $F_n$ pour $p=\frac12$`, prompt: r`On considère une fréquence $F_n$ associée à $p=0{,}5$ dans un échantillon de taille $n=100$. Que vaut $\sigma(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 2 },
    { title: r`Demi-largeur de l'intervalle de fluctuation`, prompt: r`Pour $p=0{,}2$ et $n=64$, les conditions usuelles sont vérifiées. Quelle est la demi-largeur de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ ?`, type: "numeric", answer: { type: "numeric", value: 0.098 }, difficulty: 2 },
    { title: r`Conditions d'utilisation de l'intervalle de fluctuation`, prompt: r`Dans laquelle des situations suivantes peut-on utiliser l'intervalle de fluctuation asymptotique au seuil $95\,\%$ ?`, type: "qcm", options: [r`$n=20$ et $p=0{,}5$`, r`$n=100$ et $p=0{,}04$`, r`$n=100$ et $p=0{,}3$`, r`$n=40$ et $p=0{,}95$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Interprétation d'une fréquence hors intervalle`, prompt: r`Vrai ou faux : si une fréquence observée $f$ n'appartient pas à l'intervalle de fluctuation asymptotique $I_n$ au seuil $95\,\%$, on ne rejette pas l'hypothèse $p$ au seuil de $5\,\%$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Règles de décision`, prompt: r`Dans un test d'hypothèse sur une proportion $p$ au seuil de $5\,\%$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f\in I_n$, on ne rejette pas l'hypothèse $p$.`, r`Si $f\notin I_n$, on rejette l'hypothèse $p$.`, r`L'intervalle $I_n$ est centré en $p$.`, r`L'intervalle $I_n$ est centré en $f$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Lecture de la table normale centrée réduite`, prompt: r`Si $Z$ suit approximativement la loi normale centrée réduite, que vaut approximativement $P(|Z|\le 1{,}645)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.9 }, difficulty: 3 },
    { title: r`Borne supérieure de l'intervalle de fluctuation`, prompt: r`Pour $p=0{,}5$ et $n=400$, les conditions usuelles sont vérifiées. Quelle est la borne supérieure de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ ?`, type: "numeric", answer: { type: "numeric", value: 0.549 }, difficulty: 3 },
    { title: r`Décision à partir d'une fréquence observée`, prompt: r`Pour $p=0{,}5$ et $n=100$, l'intervalle de fluctuation asymptotique au seuil $95\,\%$ est $[0{,}402\,;\,0{,}598]$. On observe une fréquence $f=0{,}62$. Que conclut-on au seuil de $5\,\%$ ?`, type: "qcm", options: [r`On ne rejette pas l'hypothèse $p$.`, r`La fréquence $f$ appartient à l'intervalle de fluctuation.`, r`On ne peut pas conclure car $n<30$.`, r`On rejette l'hypothèse $p$ au seuil de $5\,\%$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Centre de l'intervalle de fluctuation`, prompt: r`Vrai ou faux : l'intervalle de fluctuation asymptotique au seuil $95\,\%$ est centré en $p$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Formules de fluctuation asymptotique`, prompt: r`Lesquelles des formules suivantes sont vraies ?`, type: "multi", options: [r`$E(F_n)=p$`, r`$V(F_n)=\dfrac{p(1-p)}{n}$`, r`$I_n=\left[p-1{,}96\sqrt{\dfrac{p(1-p)}{n}}\,;\,p+1{,}96\sqrt{\dfrac{p(1-p)}{n}}\right]$`, r`$P(\lvert Z\rvert\le 1{,}645)\approx 0{,}95$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Variance de $F_n$ pour $p=0{,}4$`, prompt: r`On considère une fréquence $F_n$ associée à $p=0{,}4$ dans un échantillon de taille $n=200$. Que vaut $V(F_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0012 }, difficulty: 4 },
    { title: r`Intervalle de fluctuation pour $p=0{,}2$`, prompt: r`Pour $p=0{,}2$ et $n=100$, les conditions usuelles sont vérifiées. Quel est l'intervalle de fluctuation asymptotique au seuil $95\,\%$ ?`, type: "qcm", options: [r`$[0{,}16\,;\,0{,}24]$`, r`$[0{,}1216\,;\,0{,}2784]$`, r`$[0{,}098\,;\,0{,}302]$`, r`$[0{,}2\,;\,0{,}2784]$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Taille minimale pour une demi-largeur donnée`, prompt: r`Pour $p=0{,}5$, on veut que la demi-largeur de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ soit inférieure ou égale à $0{,}02$. Parmi les valeurs suivantes, quelle est la plus petite taille $n$ qui convient ?`, type: "qcm", options: [r`$2000$`, r`$2400$`, r`$2401$`, r`$2500$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Loi des grands nombres`, prompt: r`Vrai ou faux : pour tout $\varepsilon>0$, la loi des grands nombres affirme que $P(\lvert F_n-p\rvert\ge\varepsilon)$ tend vers $0$ quand $n$ tend vers $+\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Test sur la proportion $p=0{,}6$`, prompt: r`Une enseigne affirme que $p=0{,}6$. Sur un échantillon de $400$ clients, la fréquence observée est $f=0{,}52$ ; l'intervalle de fluctuation asymptotique au seuil $95\,\%$ vaut approximativement $[0{,}552\,;\,0{,}648]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fréquence observée vaut $f=0{,}52$.`, r`La fréquence $f$ n'appartient pas à $I_n$.`, r`On rejette l'hypothèse $p=0{,}6$ au seuil de $5\,\%$.`, r`On ne rejette pas l'hypothèse $p=0{,}6$ au seuil de $5\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Taille minimale pour une borne inférieure`, prompt: r`Pour $p=0{,}5$, on veut que la borne inférieure de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ soit supérieure ou égale à $0{,}45$. Quelle est la plus petite valeur entière de $n$ qui convient ?`, type: "numeric", answer: { type: "numeric", value: 385 }, difficulty: 6 },
  ],
  "tle-probabilites-p11-s5": [
    { title: r`Demi-largeur d'un intervalle de confiance`, prompt: r`Pour un échantillon de taille $n=100$, quelle est la demi-largeur de l'intervalle de confiance au niveau $95\,\%$ pour une proportion inconnue ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 1 },
    { title: r`Formule de l'intervalle de confiance`, prompt: r`Soit $f$ la fréquence observée dans un échantillon de taille $n$. L'intervalle de confiance au niveau $95\,\%$ pour une proportion inconnue $p$ est :`, type: "qcm", options: [r`$\left[f-\dfrac1n\,;\,f+\dfrac1n\right]$`, r`$\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$`, r`$\left[p-\dfrac1{\sqrt n}\,;\,p+\dfrac1{\sqrt n}\right]$`, r`$\left[f-\sqrt n\,;\,f+\sqrt n\right]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Centre de l'intervalle de confiance`, prompt: r`Vrai ou faux : l'intervalle de confiance au niveau $95\,\%$ pour une proportion inconnue est centré en la fréquence observée $f$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Propriétés de l'intervalle de confiance`, prompt: r`Pour une fréquence observée $f$ dans un échantillon de taille $n$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$IC=\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$`, r`La demi-largeur vaut $\dfrac1{\sqrt n}$.`, r`L'intervalle $IC$ est centré en $f$.`, r`L'intervalle $IC$ est centré en $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Fréquence observée dans un échantillon`, prompt: r`Sur un échantillon de taille $n=200$, on observe $40$ succès. Quelle est la fréquence observée $f$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Borne inférieure d'un intervalle de confiance`, prompt: r`Sur un échantillon de taille $n=400$, on observe une fréquence $f=0{,}35$. Quelle est la borne inférieure de l'intervalle de confiance au niveau $95\,\%$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Centre de l'intervalle quand $p$ est inconnue`, prompt: r`L'intervalle de confiance au niveau $95\,\%$ d'une proportion inconnue $p$, calculé à partir d'un échantillon de fréquence observée $f$, est centré en :`, type: "qcm", options: [r`$f$`, r`$p$`, r`$\dfrac12$`, r`$n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Interprétation du niveau de confiance`, prompt: r`Vrai ou faux : un intervalle de confiance au niveau $95\,\%$ contient toujours la proportion inconnue $p$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Fluctuation ou confiance`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $p$ est connue, on utilise un intervalle de fluctuation centré en $p$.`, r`Si $p$ est inconnue, on utilise un intervalle de confiance centré en $f$.`, r`La demi-largeur de l'intervalle de confiance vaut $\dfrac1{\sqrt n}$.`, r`L'intervalle de confiance est centré en $p$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Taille minimale pour une demi-largeur de $0{,}05$`, prompt: r`Quelle est la plus petite taille d'échantillon $n$ pour laquelle la demi-largeur de l'intervalle de confiance au niveau $95\,\%$ est inférieure ou égale à $0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 400 }, difficulty: 3 },
    { title: r`Taille minimale pour une demi-largeur de $0{,}02$`, prompt: r`Quelle est la plus petite taille d'échantillon $n$ pour laquelle la demi-largeur de l'intervalle de confiance au niveau $95\,\%$ est inférieure ou égale à $0{,}02$ ?`, type: "numeric", answer: { type: "numeric", value: 2500 }, difficulty: 3 },
    { title: r`Intervalle de confiance pour $f=0{,}44$ et $n=225$`, prompt: r`Sur un échantillon de taille $n=225$, on observe une fréquence $f=0{,}44$. Quel est l'intervalle de confiance au niveau $95\,\%$ ?`, type: "qcm", options: [r`$[0{,}440\,;\,0{,}507]$`, r`$[0{,}428\,;\,0{,}452]$`, r`$[0{,}373\,;\,0{,}507]$`, r`$[0{,}307\,;\,0{,}573]$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Effet d'un quadruplement de la taille`, prompt: r`Vrai ou faux : pour diviser par $2$ la demi-largeur d'un intervalle de confiance, il faut multiplier la taille de l'échantillon par $4$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Répétition de cent échantillons`, prompt: r`On calcule un intervalle de confiance au niveau $95\,\%$ à partir de $100$ échantillons indépendants de même taille. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Environ $95$ des intervalles contiennent la proportion $p$.`, r`Chaque intervalle est centré en la fréquence observée $f$.`, r`La demi-largeur de chaque intervalle vaut $\dfrac1{\sqrt n}$.`, r`On est certain que $p$ appartient à chacun des intervalles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Borne supérieure pour $f=0{,}5$ et $n=2500$`, prompt: r`Sur un échantillon de taille $n=2500$, on observe une fréquence $f=0{,}5$. Quelle est la borne supérieure de l'intervalle de confiance au niveau $95\,\%$ ?`, type: "numeric", answer: { type: "numeric", value: 0.52 }, difficulty: 4 },
    { title: r`Taille minimale pour une demi-largeur de $0{,}01$`, prompt: r`Parmi les tailles suivantes, laquelle est la plus petite à garantir une demi-largeur d'intervalle de confiance au niveau $95\,\%$ inférieure ou égale à $0{,}01$ ?`, type: "qcm", options: [r`$100$`, r`$1000$`, r`$10000$`, r`$100000$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Diviser la demi-largeur par $3$`, prompt: r`Par quel nombre faut-il multiplier la taille $n$ de l'échantillon pour diviser par $3$ la demi-largeur de l'intervalle de confiance au niveau $95\,\%$ ?`, type: "qcm", options: [r`$3$`, r`$6$`, r`$27$`, r`$9$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Condition sur la taille pour une demi-largeur donnée`, prompt: r`Vrai ou faux : pour que la demi-largeur de l'intervalle de confiance au niveau $95\,\%$ soit inférieure ou égale à $d$, il faut et il suffit que $n\le\dfrac{1}{d^2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Synthèse pour $120$ succès sur $400$`, prompt: r`Sur un échantillon de taille $n=400$, on observe $120$ succès. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fréquence observée vaut $f=0{,}3$.`, r`La demi-largeur de l'intervalle de confiance au niveau $95\,\%$ vaut $0{,}05$.`, r`L'intervalle de confiance au niveau $95\,\%$ est $[0{,}25\,;\,0{,}35]$.`, r`L'intervalle de confiance au niveau $95\,\%$ est $[0{,}25\,;\,0{,}30]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Taille pour une longueur d'intervalle donnée`, prompt: r`Un intervalle de confiance au niveau $95\,\%$ a pour longueur $0{,}05$. Quelle est la taille $n$ de l'échantillon ?`, type: "numeric", answer: { type: "numeric", value: 1600 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-variables-aleatoires-p10-s6": [
    r`**Étape 1 — Rappeler l'inégalité de Markov.**
Si $X$ prend des valeurs positives ou nulles et si $a>0$, alors $P(X\ge a)\le\frac{E(X)}{a}$.

**Étape 2 — Appliquer avec $E(X)=6$ et $a=10$.**
On obtient
$$P(X\ge 10)\le\frac{6}{10}=0,6.$$

**Étape 3 — Interpréter.**
La borne $0,6$ est bien comprise entre $0$ et $1$. Elle est valable pour toute loi de $X$ vérifiant les hypothèses, mais elle n'est pas nécessairement atteinte : la probabilité exacte peut être plus petite.

> **Conclusion.** Le majorant de Markov vaut $\boxed{0.6}$.`,
    r`**Étape 1 — Énoncer les hypothèses.**
L'inégalité de Markov $P(X\ge a)\le\frac{E(X)}{a}$ suppose que $X$ prend uniquement des valeurs positives ou nulles, et $a>0$.

**Étape 2 — Donner un contre-exemple.**
Soit $X$ qui prend les valeurs $1$ et $-100$ avec la probabilité $\frac12$ chacune. Alors $E(X)=\frac{1-100}{2}=-49,5$ et $P(X\ge 1)=\frac12$.

**Étape 3 — Vérifier que l'inégalité échoue.**
On aurait $\frac12\le -49,5$, ce qui est faux. L'affirmation est donc fausse : sans positivité, l'inégalité ne s'applique pas.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Appliquer l'inégalité de Markov.**
Comme $X\ge 0$ et $a=20>0$, on a $P(X\ge 20)\le\frac{E(X)}{20}$.

**Étape 2 — Calculer.**
On obtient
$$\frac{E(X)}{20}=\frac{12}{20}=0,6.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,4$ est $1-0,6$, $0,8$ ne correspond pas au quotient et $1$ est la borne triviale. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $0,6$ ».`,
    r`**Étape 1 — Écrire l'inégalité de Markov.**
Pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$.

**Étape 2 — Calculer avec $E(X)=5$ et $a=25$.**
On obtient
$$P(X\ge 25)\le\frac{5}{25}=0,2.$$

**Étape 3 — Interpréter.**
La borne $0,2$ est plus petite que $1$, donc elle est informative. Elle est cohérente avec la positivité : une variable positive d'espérance $5$ ne peut pas dépasser $25$ souvent.

> **Conclusion.** Le majorant vaut $\boxed{0.2}$.`,
    r`**Étape 1 — Énoncer l'inégalité de Markov.**
Pour toute variable $X$ à valeurs positives ou nulles et tout réel $a>0$, on a $P(X\ge a)\le\frac{E(X)}{a}$.

**Étape 2 — Identifier la quantité demandée.**
Le majorant de $P(X\ge a)$ est donc $\frac{E(X)}{a}$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donne l'inverse $\frac{a}{E(X)}$, la proposition B donne le produit $E(X)\times a$ et la proposition D donne $1-\frac{E(X)}{a}$, qui est une autre quantité. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{E(X)}{a}$ ».`,
    r`**Étape 1 — Appliquer l'inégalité de Markov.**
Comme $X\ge 0$ et $a=30>0$, on a $P(X\ge 30)\le\frac{E(X)}{30}$.

**Étape 2 — Calculer.**
On obtient
$$\frac{E(X)}{30}=\frac{21}{30}=\frac{7}{10}=0,7.$$

**Étape 3 — Vérifier.**
La valeur $0,7$ est comprise entre $0$ et $1$, donc la borne est exploitable telle quelle. On peut aussi l'écrire $P(X\ge 30)\le 70\%$. La borne est d'autant plus petite que $a$ est grand : ici $\frac{21}{30}=0,7$ alors que pour $a=42$ on obtiendrait $0,5$.

> **Conclusion.** Le majorant vaut $\boxed{0.7}$.`,
    r`**Étape 1 — Appliquer Markov avec $E(X)=0$.**
Pour tout $a>0$, l'inégalité de Markov donne $P(X\ge a)\le\frac{E(X)}{a}=\frac{0}{a}=0$.

**Étape 2 — Conclure par positivité.**
Une probabilité étant positive ou nulle, on a $P(X\ge a)=0$.

**Étape 3 — Interpréter.**
Si $X\ge 0$ et $E(X)=0$, la masse de probabilité est concentrée en $0$ : la variable $X$ est nulle presque sûrement. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la condition sur le majorant.**
On veut $\frac{E(X)}{a}\le 0,25$, c'est-à-dire $\frac{15}{a}\le 0,25$.

**Étape 2 — Résoudre l'inéquation.**
Comme $a>0$, on peut multiplier par $a$ : $15\le 0,25\,a$, soit $a\ge\frac{15}{0,25}=60$.

**Étape 3 — Conclure.**
La plus petite valeur possible est donc $a=60$. Pour $a=60$, le majorant vaut $\frac{15}{60}=0,25$, ce qui convient.

> **Conclusion.** La plus petite valeur est $a=\boxed{60}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'inégalité de Markov s'applique aux variables $X\ge 0$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$. Vraie.
C : avec $E(X)=10$ et $a=5$, le majorant vaut $\frac{10}{5}=2>1$, ce qui est plus faible que $P(X\ge a)\le 1$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : sans positivité, l'inégalité est fausse, comme le montre une variable prenant $1$ et $-100$ avec la probabilité $\frac12$ chacune. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Markov s'applique aux variables qui prennent des valeurs positives ou nulles. », la proposition B : « Pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$. » et la proposition C : « Le majorant $\frac{E(X)}{a}$ peut dépasser $1$, auquel cas il n'apporte rien par rapport à l'inégalité triviale $P(X\ge a)\le 1$. ».`,
    r`**Étape 1 — Appliquer l'inégalité de Markov.**
Comme $X\ge 0$ et $a=5>0$, on a $P(X\ge 5)\le\frac{E(X)}{5}$.

**Étape 2 — Calculer.**
On obtient
$$\frac{E(X)}{5}=\frac{4}{5}=0,8.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,2$ est $1-0,8$, $0,5$ correspondrait à $E(X)=2,5$ et $1,25$ est l'inverse $\frac{a}{E(X)}$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $0,8$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$X$ est le nombre de défauts, donc $X$ prend des valeurs positives ou nulles, et $E(X)=12$.

**Étape 2 — Appliquer l'inégalité de Markov.**
Pour $a=20>0$,
$$P(X\ge 20)\le\frac{E(X)}{20}=\frac{12}{20}=0,6.$$

**Étape 3 — Interpréter.**
La probabilité que l'usine produise au moins $20$ défauts en un jour est majorée par $0,6$, sans aucune information sur la loi de $X$.

> **Conclusion.** Le majorant de Markov vaut $\boxed{0.6}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
Si $X$ suit la loi binomiale de paramètres $n$ et $p$, alors $X$ prend les valeurs $0,1,\ldots,n$, donc $X\ge 0$, et $E(X)=np$.

**Étape 2 — Appliquer Markov.**
Pour tout $a>0$, l'inégalité de Markov donne
$$P(X\ge a)\le\frac{E(X)}{a}=\frac{np}{a}.$$

**Étape 3 — Conclure.**
L'inégalité annoncée est donc vraie pour toute loi binomiale et tout $a>0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la condition sur le majorant.**
On veut $\frac{E(X)}{a}\le 0,05$, c'est-à-dire $\frac{10}{a}\le 0,05$.

**Étape 2 — Résoudre l'inéquation.**
Comme $a>0$, on obtient $10\le 0,05\,a$, soit $a\ge\frac{10}{0,05}=200$.

**Étape 3 — Conclure.**
La plus petite valeur est $a=200$. Pour $a=200$, le majorant vaut $\frac{10}{200}=0,05$, ce qui garantit $P(X\ge 200)\le 0,05$.

> **Conclusion.** La plus petite valeur est $a=\boxed{200}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : c'est l'inégalité de Markov elle-même, pour $X\ge 0$ et $a>0$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : $P(X\ge 200)\le\frac{50}{200}=0,25$. Vraie.
D : $P(X\ge 8)\le\frac{4}{8}=0,5$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : la variable $X-E(X)$ n'est pas positive ou nulle, car elle prend des valeurs négatives. Prenons $X$ qui vaut $0$ et $10$ avec la probabilité $\frac12$ : $E(X)=5$ et $P(X-E(X)\ge 1)=\frac12$, alors que $\frac{E(X-E(X))}{1}=0$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $X\ge 0$ et $a>0$, alors $P(X\ge a)\le\frac{E(X)}{a}$. », la proposition B : « Si $X\ge 0$ et $E(X)=50$, alors $P(X\ge 200)\le 0,25$. » et la proposition D : « Si $X\ge 0$ et $E(X)=4$, alors $P(X\ge 8)\le 0,5$. ».`,
    r`**Étape 1 — Appliquer l'inégalité de Markov.**
Comme $X\ge 0$ et $a=50>0$, on a
$$P(X\ge 50)\le\frac{E(X)}{50}=\frac{30}{50}=0,6.$$

**Étape 2 — Analyser les autres propositions.**
La proposition B inverse le sens de l'inégalité, la proposition C donne $1-0,6=0,4$, qui n'est pas fourni par Markov, et la proposition D affirme une égalité que rien ne justifie.

**Étape 3 — Conclure.**
Seule l'inégalité $P(X\ge 50)\le 0,6$ est garantie. La proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $P(X\ge 50)\le 0,6$ ».`,
    r`**Étape 1 — Calculer $E(X)$.**
On a
$$E(X)=0\times 0,6+2\times 0,3+10\times 0,1=0+0,6+1=1,6.$$

**Étape 2 — Appliquer Markov.**
Comme $X\ge 0$ et $a=10$,
$$P(X\ge 10)\le\frac{E(X)}{10}=\frac{1,6}{10}=0,16.$$

**Étape 3 — Comparer à la valeur exacte.**
Ici $P(X\ge 10)=P(X=10)=0,1$. On a bien $0,1\le 0,16$ : l'inégalité de Markov est vérifiée, mais elle n'est pas une égalité.

> **Conclusion.** Le majorant de Markov vaut $\boxed{0.16}$.`,
    r`**Étape 1 — Rappeler la nature de l'inégalité de Markov.**
L'inégalité de Markov $P(X\ge a)\le\frac{E(X)}{a}$ fournit seulement un majorant de $P(X\ge a)$, pas sa valeur exacte.

**Étape 2 — Donner un contre-exemple.**
Soit $X\sim\mathcal{B}(100\,;\,0,5)$. Alors $E(X)=50$ et Markov donne $P(X\ge 80)\le\frac{50}{80}=0,625$, alors que la valeur exacte de $P(X\ge 80)$ est de l'ordre de $10^{-9}$.

**Étape 3 — Conclure.**
La borne est donc très grossière et n'est pas égale à la probabilité : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la condition.**
On veut que l'inégalité de Markov garantisse $P(X\ge a)\le 0,05$, ce qui est acquis dès que $\frac{E(X)}{a}\le 0,05$.

**Étape 2 — Résoudre.**
Avec $E(X)=25$, on a $\frac{25}{a}\le 0,05$, donc, comme $a>0$, $a\ge\frac{25}{0,05}=500$.

**Étape 3 — Conclure.**
La plus petite valeur est $a=500$. Pour cette valeur, le majorant vaut exactement $\frac{25}{500}=0,05$.

> **Conclusion.** La plus petite valeur est $a=\boxed{500}$.`,
    r`**Étape 1 — Écrire l'inégalité à résoudre.**
Le majorant de Markov de $P(X\ge a)$ est $\frac{E(X)}{a}=\frac{6}{a}$. On veut $\frac{6}{a}\le 0,3$.

**Étape 2 — Résoudre pour $a>0$.**
En multipliant par $a>0$ puis en divisant par $0,3$, on obtient $6\le 0,3\,a$, soit $a\ge\frac{6}{0,3}=20$.

**Étape 3 — Choisir la proposition.**
Les valeurs de $a$ qui conviennent sont donc les réels $a\ge 20$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $a\ge 20$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'inégalité de Markov exige $X\ge 0$, sinon elle est fausse. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$. Vraie.
C : pour $X\sim\mathcal{B}(100\,;\,0,5)$, $E(X)=50$, donc $P(X\ge 80)\le\frac{50}{80}=0,625$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : avec $E(X)=8$ et $a=2$, le majorant de Markov vaut $\frac{8}{2}=4$, et non $0,25$ ; l'inégalité $P(X\ge 2)\le 4$ n'apprend rien. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Markov exige que $X$ prenne des valeurs positives ou nulles. », la proposition B : « Pour $X\ge 0$ et $a>0$, $P(X\ge a)\le\frac{E(X)}{a}$. » et la proposition C : « Si $X$ suit la loi binomiale de paramètres $n=100$ et $p=0,5$, alors $P(X\ge 80)\le 0,625$. ».`,
  ],
  "1re-variables-aleatoires-p10-s7": [
    r`**Étape 1 — Rappeler l'inégalité de Bienaymé-Tchebychev.**
Pour tout réel $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.

**Étape 2 — Appliquer avec $V(X)=4$ et $\delta=4$.**
On obtient
$$P(|X-10|\ge 4)\le\frac{4}{4^2}=\frac{4}{16}=0,25.$$

**Étape 3 — Interpréter.**
La borne $0,25$ est bien comprise entre $0$ et $1$. Elle signifie que la probabilité que $X$ s'écarte de sa moyenne $10$ d'au moins $4$ est majorée par $0,25$.

> **Conclusion.** Le majorant vaut $\boxed{0.25}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Pour toute variable aléatoire $X$ d'espérance et de variance finies et tout réel $\delta>0$, on a $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.

**Étape 2 — Justifier l'absence de condition de signe.**
La démonstration applique l'inégalité de Markov à $Y=(X-E(X))^2$, qui est positive ou nulle. C'est $Y$ qui doit être positive, pas $X$ : la variable $X$ elle-même peut prendre des valeurs négatives.

**Étape 3 — Conclure.**
L'affirmation est donc vraie : contrairement à Markov, Tchebychev ne demande aucune condition de signe sur $X$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer l'inégalité de Bienaymé-Tchebychev.**
Comme $E(X)=50$, $\delta=8>0$ et $V(X)=16$, on a
$$P(|X-50|\ge 8)\le\frac{16}{8^2}=\frac{16}{64}=0,25.$$

**Étape 2 — Éliminer les autres valeurs.**
La valeur $1$ est $16/16$ (on aurait divisé par $\delta$ au lieu de $\delta^2$), $0,5$ ne correspond pas au calcul et $0,0625$ est $16/256$, soit $\frac{V(X)}{\delta^3}$. Seule la proposition C correspond.

**Étape 3 — Conclure.**
Le majorant est $0,25$, comme annoncé par la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0,25$ ».`,
    r`**Étape 1 — Écrire le majorant.**
L'inégalité de Bienaymé-Tchebychev donne $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.

**Étape 2 — Calculer avec $V(X)=20$ et $\delta=5$.**
On obtient
$$P(|X|\ge 5)\le\frac{20}{5^2}=\frac{20}{25}=0,8.$$

**Étape 3 — Interpréter.**
La borne $0,8$ est inférieure à $1$, donc l'inégalité est informative : la probabilité que $X$ s'écarte de $0$ d'au moins $5$ est majorée par $0,8$, soit $80\%$.

> **Conclusion.** Le majorant vaut $\boxed{0.8}$.`,
    r`**Étape 1 — Énoncer l'inégalité de Bienaymé-Tchebychev.**
Pour toute variable $X$ d'espérance et de variance finies et tout $\delta>0$,
$$P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}.$$

**Étape 2 — Éliminer les autres propositions.**
La proposition A divise par $\delta$ au lieu de $\delta^2$, la proposition C inverse le sens de l'inégalité (elle donnerait une minoration de l'événement rare) et la proposition D porte sur l'événement contraire avec le mauvais sens.

**Étape 3 — Conclure.**
Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$ ».`,
    r`**Étape 1 — Utiliser la forme équivalente de Tchebychev.**
L'événement contraire de $|X-20|\ge 6$ est $|X-20|<6$, donc
$$P(|X-20|<6)\ge 1-\frac{V(X)}{\delta^2}.$$

**Étape 2 — Calculer avec $V(X)=36$ et $\delta=6$.**
On obtient
$$1-\frac{36}{6^2}=1-\frac{36}{36}=0.$$

**Étape 3 — Interpréter.**
La minoration vaut $0$, ce qui est trivial puisque toute probabilité est positive ou nulle. Avec $\delta=12$, on obtiendrait $1-\frac{36}{144}=0,75$, ce qui serait informatif.

> **Conclusion.** La minoration vaut $\boxed{0}$.`,
    r`**Étape 1 — Appliquer l'inégalité de Tchebychev.**
Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$.

**Étape 2 — Passer à l'événement contraire.**
Les événements $|X-E(X)|\ge\delta$ et $|X-E(X)|<\delta$ sont contraires, donc la probabilité du second vaut $1$ moins celle du premier, d'où
$$P(|X-E(X)|<\delta)\ge 1-\frac{V(X)}{\delta^2}.$$

**Étape 3 — Conclure.**
L'égalité annoncée est vraie pour tout réel $\delta>0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer Tchebychev.**
Avec $E(X)=10$, $V(X)=5$ et $\delta=5>0$,
$$P(|X-10|\ge 5)\le\frac{5}{5^2}=\frac{5}{25}=0,2.$$

**Étape 2 — Conclure.**
Le majorant vaut $0,2$, soit $20\%$. On peut en déduire aussi
$$P(|X-10|<5)\ge 1-0,2=0,8.$$

**Étape 3 — Vérifier.**
La valeur $0,2$ est bien dans l'intervalle $[0;1]$, et le majorant diminue quand $\delta$ augmente : c'est cohérent avec le fait que l'événement $|X-10|\ge\delta$ devient plus rare.

> **Conclusion.** Le majorant vaut $\boxed{0.2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : le théorème de Bienaymé-Tchebychev s'applique à toute variable d'espérance et de variance finies, sans condition de signe. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$. Vraie.
C : c'est la forme équivalente obtenue par passage à l'événement contraire. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : c'est Markov, et non Tchebychev, qui exige $X\ge 0$ ; Tchebychev applique Markov à $(X-E(X))^2$, qui est toujours positive. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Bienaymé-Tchebychev s'applique à toute variable d'espérance et de variance finies. », la proposition B : « Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$. » et la proposition C : « Pour tout $\delta>0$, $P(|X-E(X)|<\delta)\ge 1-\frac{V(X)}{\delta^2}$. ».`,
    r`**Étape 1 — Calculer l'espérance et la variance de $X$.**
Pour $X\sim\mathcal{B}(100\,;\,0,5)$, on a $E(X)=100\times 0,5=50$ et $V(X)=100\times 0,5\times 0,5=25$.

**Étape 2 — Appliquer Tchebychev avec $\delta=20$.**
On obtient
$$P(|X-50|\ge 20)\le\frac{25}{20^2}=\frac{25}{400}=0,0625.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,25$ est $\frac{V(X)}{100}$, $0,5$ ne correspond pas au calcul et $0,125$ est $\frac{25}{200}$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $0,0625$ ».`,
    r`**Étape 1 — Identifier l'événement.**
Comme $X$ est entier, $41\le X\le 59$ équivaut à $|X-50|<10$ (en effet $|X-50|\ge 10$ signifierait $X\le 40$ ou $X\ge 60$).

**Étape 2 — Appliquer la forme équivalente de Tchebychev.**
Pour $X\sim\mathcal{B}(100\,;\,0,5)$, on a $V(X)=25$ et $\delta=10$, donc
$$P(|X-50|<10)\ge 1-\frac{25}{10^2}=1-\frac{25}{100}=0,75.$$

**Étape 3 — Conclure.**
Ainsi $P(41\le X\le 59)\ge 0,75$. La valeur exacte est proche de $0,943$, donc la minoration est valide mais grossière.

> **Conclusion.** On a $P(41\le X\le 59)\ge\boxed{0.75}$.`,
    r`**Étape 1 — Poser $Y=(X-E(X))^2$.**
La variable $Y$ est positive ou nulle, et son espérance vaut $E(Y)=V(X)$ par la formule de König-Huygens.

**Étape 2 — Appliquer Markov à $Y$.**
Pour $a=\delta^2>0$,
$$P\bigl(Y\ge\delta^2\bigr)\le\frac{E(Y)}{\delta^2}=\frac{V(X)}{\delta^2}.$$

**Étape 3 — Reconnaître l'événement.**
On a $Y\ge\delta^2$ si et seulement si $|X-E(X)|\ge\delta$. On retrouve donc exactement l'inégalité de Bienaymé-Tchebychev. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier $\delta$.**
L'événement $38<X<62$ s'écrit $|X-50|<12$, donc $\delta=12$.

**Étape 2 — Appliquer Tchebychev.**
Avec $V(X)=16$ et $\delta=12$,
$$P(38<X<62)=P(|X-50|<12)\ge 1-\frac{16}{12^2}=1-\frac{16}{144}=1-\frac19=\frac89\approx 0,8889.$$

**Étape 3 — Conclure.**
La minoration est $0,8889$ à $10^{-4}$ près. La probabilité d'être à plus de $12$ de la moyenne est majorée par $\frac19$.

> **Conclusion.** On a $P(38<X<62)\ge\boxed{0.8889}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en posant $Y=(X-E(X))^2\ge 0$ et $E(Y)=V(X)$, Markov donne $P(Y\ge\delta^2)\le\frac{V(X)}{\delta^2}$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : c'est l'inégalité de Bienaymé-Tchebychev. Vraie.
D : $\frac{V(X)}{\delta^2}=\frac{100}{10^2}=\frac{100}{100}=1$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : la forme correcte est $P(|X-E(X)|<\delta)\ge 1-\frac{V(X)}{\delta^2}$, avec le $1$ et le signe $\ge$. Ici la majoration par $\frac{V(X)}{\delta^2}$ n'a pas de sens. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Bienaymé-Tchebychev s'obtient en appliquant l'inégalité de Markov à $Y=(X-E(X))^2$. », la proposition B : « Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$. » et la proposition D : « Si $V(X)=100$ et $\delta=10$, le majorant $\frac{V(X)}{\delta^2}$ vaut $1$. ».`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Pour $X\sim\mathcal{B}(400\,;\,0,5)$, on a $E(X)=200$ et $V(X)=400\times 0,5\times 0,5=100$.

**Étape 2 — Identifier $\delta$ et appliquer Tchebychev.**
L'événement $180<X<220$ s'écrit $|X-200|<20$, donc $\delta=20$ et
$$P(180<X<220)\ge 1-\frac{100}{20^2}=1-\frac{100}{400}=1-0,25=0,75.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,25$ est le majorant de l'événement contraire, $0,5$ ne correspond pas au calcul et $0,9375$ correspondrait à $\delta=40$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $0,75$ ».`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Pour $X\sim\mathcal{B}(1000\,;\,0,3)$, on a $E(X)=1000\times 0,3=300$ et
$$V(X)=1000\times 0,3\times 0,7=210.$$

**Étape 2 — Appliquer Tchebychev avec $\delta=50$.**
On obtient
$$P(|X-300|<50)\ge 1-\frac{210}{50^2}=1-\frac{210}{2500}=1-0,084=0,916.$$

**Étape 3 — Conclure.**
La minoration vaut $0,916$, c'est-à-dire $91,6\%$ : la probabilité que $X$ soit à moins de $50$ de son espérance $300$ est au moins $0,916$.

> **Conclusion.** On a $P(|X-300|<50)\ge\boxed{0.916}$.`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Pour $X\sim\mathcal{B}(100\,;\,0,5)$, on a $E(X)=50$ et $V(X)=100\times 0,25=25$.

**Étape 2 — Identifier $\delta$.**
L'événement $40<X<60$ s'écrit $|X-50|<10$, donc $\delta=10$.

**Étape 3 — Appliquer Tchebychev.**
On obtient
$$P(40<X<60)=P(|X-50|<10)\ge 1-\frac{25}{10^2}=1-0,25=0,75.$$
L'inégalité annoncée est donc vraie ; la valeur exacte de cette probabilité est d'ailleurs très supérieure à $0,75$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer Tchebychev.**
On a $P(|X-10|\ge\delta)\le\frac{V(X)}{\delta^2}=\frac{9}{\delta^2}$. On veut $\frac{9}{\delta^2}\le 0,25$.

**Étape 2 — Résoudre l'inéquation.**
Comme $\delta>0$, on obtient $\delta^2\ge\frac{9}{0,25}=36$, donc $\delta\ge 6$.

**Étape 3 — Conclure.**
La plus petite valeur entière est $\delta=6$. Pour $\delta=6$, le majorant vaut $\frac{9}{36}=0,25$ ; pour $\delta=5$, il vaut $\frac{9}{25}=0,36>0,25$.

> **Conclusion.** La plus petite valeur est $\delta=\boxed{6}$.`,
    r`**Étape 1 — Appliquer Tchebychev.**
On a $P(|X-100|\ge\delta)\le\frac{V(X)}{\delta^2}=\frac{25}{\delta^2}$. On veut $\frac{25}{\delta^2}\le 0,01$.

**Étape 2 — Résoudre.**
Comme $\delta>0$, on obtient $\delta^2\ge\frac{25}{0,01}=2500$, donc $\delta\ge 50$.

**Étape 3 — Choisir la proposition.**
La plus petite valeur est $\delta=50$, déjà proposée en C. Les valeurs $5$ et $25$ donnent des majorants trop grands ($1$ et $0,04$) et $2500$ est la valeur de $\delta^2$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $50$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en posant $Y=(X-E(X))^2\ge 0$, l'inégalité de Markov donne $P(Y\ge\delta^2)\le\frac{V(X)}{\delta^2}$, ce qui est Tchebychev. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : c'est l'inégalité de Bienaymé-Tchebychev. Vraie.
C : $\frac{V(X)}{\delta^2}=\frac{9}{9}=1$, donc Tchebychev donne $P(|X-E(X)|\ge 3)\le 1$, ce qui est déjà vrai pour toute probabilité. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : Tchebychev majore $P(|X-E(X)|\ge\delta)$ et minore $P(|X-E(X)|<\delta)$ ; l'affirmation inverse les rôles. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Bienaymé-Tchebychev est une conséquence de l'inégalité de Markov appliquée à $(X-E(X))^2$. », la proposition B : « Pour tout $\delta>0$, $P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}$. » et la proposition C : « Si $V(X)=9$ et $\delta=3$, alors $P(|X-E(X)|\ge 3)\le 1$, ce qui n'apporte aucune information. ».`,
  ],
  "1re-variables-aleatoires-p10-s8": [
    r`**Étape 1 — Écrire $F_n$ et utiliser la linéarité.**
On a $F_n=\frac{X_n}{n}$ et $E(X_n)=np$. Par linéarité de l'espérance, $E(F_n)=\frac{1}{n}E(X_n)$.

**Étape 2 — Calculer.**
On obtient
$$E(F_n)=\frac{1}{n}\times np=p=0,4.$$

**Étape 3 — Interpréter.**
La fréquence $F_n$ est une proportion, et son espérance est la proportion théorique $p$. Le résultat est indépendant de $n$.

> **Conclusion.** On a $E(F_n)=\boxed{0.4}$.`,
    r`**Étape 1 — Calculer $E(F_n)$.**
On a $E(X_n)=np$. Par linéarité,
$$E(F_n)=E\left(\frac{X_n}{n}\right)=\frac{1}{n}E(X_n)=\frac{np}{n}=p.$$

**Étape 2 — Vérifier le raisonnement.**
Ce calcul est valable pour tout entier $n\ge 1$ et tout $p\in[0;1]$, et ne demande aucune indépendance supplémentaire puisque la linéarité de l'espérance est toujours vraie.

**Étape 3 — Conclure.**
L'égalité $E(F_n)=p$ est donc vraie. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $V(F_n)$.**
Pour $F_n=\frac{X_n}{n}$ et $X_n\sim\mathcal{B}(n\,;\,p)$, on a $V(X_n)=np(1-p)$ et $V(F_n)=\frac{1}{n^2}V(X_n)=\frac{p(1-p)}{n}$.

**Étape 2 — Appliquer avec $p=0,5$ et $n=100$.**
On obtient
$$V(F_n)=\frac{0,5\times 0,5}{100}=\frac{0,25}{100}=0,0025.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,25$ est $p(1-p)$, $0,025$ est $\frac{p(1-p)}{10}$ et $25$ est $V(X_n)$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $0,0025$ ».`,
    r`**Étape 1 — Rappeler la formule de la variance de $F_n$.**
Si $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, alors $V(F_n)=\frac{p(1-p)}{n}$.

**Étape 2 — Calculer avec $p=0,3$ et $n=50$.**
On a $p(1-p)=0,3\times 0,7=0,21$, donc
$$V(F_n)=\frac{0,21}{50}=0,0042.$$

**Étape 3 — Contrôler.**
La variance de $F_n$ est positive et diminue quand $n$ augmente : $V(X_n)=np(1-p)=10,5$ et $V(F_n)=\frac{10,5}{50^2}=\frac{10,5}{2500}=0,0042$.

> **Conclusion.** On a $V(F_n)=\boxed{0.0042}$.`,
    r`**Étape 1 — Écrire la variance de $X_n$.**
Pour $X_n\sim\mathcal{B}(n\,;\,p)$, on a $V(X_n)=np(1-p)$.

**Étape 2 — Utiliser $V(aX)=a^2V(X)$ avec $a=\frac{1}{n}$.**
On obtient
$$V(F_n)=V\left(\frac{X_n}{n}\right)=\frac{1}{n^2}V(X_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A oublie un facteur $n$, la proposition B est $V(X_n)$ et la proposition D remplace $1-p$ par $p$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{p(1-p)}{n}$ ».`,
    r`**Étape 1 — Écrire l'inégalité de Tchebychev pour $F_n$.**
Comme $E(F_n)=p$ et $V(F_n)=\frac{p(1-p)}{n}$, on a
$$P(|F_n-p|\ge\varepsilon)\le\frac{V(F_n)}{\varepsilon^2}=\frac{p(1-p)}{n\varepsilon^2}.$$

**Étape 2 — Remplacer par les valeurs.**
Avec $p=0,5$, $n=200$ et $\varepsilon=0,1$,
$$\frac{p(1-p)}{n\varepsilon^2}=\frac{0,25}{200\times 0,01}=\frac{0,25}{2}=0,125.$$

**Étape 3 — Conclure.**
Le majorant vaut $0,125$, donc $P(|F_{200}-0,5|\ge 0,1)\le 0,125$.

> **Conclusion.** Le majorant vaut $\boxed{0.125}$.`,
    r`**Étape 1 — Analyser l'expression.**
Pour $p\in[0;1]$ et $\varepsilon>0$ fixés, le numérateur $p(1-p)$ et le dénominateur $\varepsilon^2$ sont des constantes, et le seul terme qui dépend de $n$ est $\frac{1}{n}$.

**Étape 2 — Passer à la limite.**
Or $\lim_{n\to+\infty}\frac{1}{n}=0$, donc
$$\lim_{n\to+\infty}\frac{p(1-p)}{n\varepsilon^2}=\frac{p(1-p)}{\varepsilon^2}\times 0=0.$$

**Étape 3 — Conclure.**
La quantité tend bien vers $0$ quand $n$ tend vers $+\infty$ : c'est ce qui donne la loi faible des grands nombres. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire le majorant.**
Pour $F_n=\frac{X_n}{n}$ avec $X_n\sim\mathcal{B}(n\,;\,p)$, l'inégalité de Tchebychev donne $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$.

**Étape 2 — Calculer avec $p=0,2$, $n=500$ et $\varepsilon=0,05$.**
On a $p(1-p)=0,16$ et $\varepsilon^2=0,0025$, donc
$$\frac{p(1-p)}{n\varepsilon^2}=\frac{0,16}{500\times 0,0025}=\frac{0,16}{1,25}=0,128.$$

**Étape 3 — Conclure.**
Le majorant vaut $0,128$. On peut aussi écrire $P(|F_{500}-0,2|\ge 0,05)\le 0,128$.

> **Conclusion.** Le majorant vaut $\boxed{0.128}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $E(F_n)=E\left(\frac{X_n}{n}\right)=\frac{np}{n}=p$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : $V(F_n)=\frac{1}{n^2}V(X_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : par Tchebychev, $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$, qui tend vers $0$ quand $n$ tend vers $+\infty$. Vraie.
D : $V(F_n)=\frac{p(1-p)}{n}$ tend vers $0$ et non vers $p(1-p)$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(F_n)=p$ pour tout $n\ge 1$. », la proposition B : « $V(F_n)=\frac{p(1-p)}{n}$ pour tout $n\ge 1$. » et la proposition C : « Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)$ tend vers $0$ quand $n$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Écrire l'inégalité de Tchebychev.**
On a $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$.

**Étape 2 — Remplacer par les valeurs.**
Avec $p=0,5$, $n=400$ et $\varepsilon=0,1$,
$$\frac{p(1-p)}{n\varepsilon^2}=\frac{0,25}{400\times 0,01}=\frac{0,25}{4}=0,0625.$$

**Étape 3 — Éliminer les autres valeurs.**
La valeur $0,25$ est $p(1-p)$, $0,1$ est $\varepsilon$ et $0,025$ correspondrait à $n=1000$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $0,0625$ ».`,
    r`**Étape 1 — Écrire l'inéquation.**
On veut $\frac{p(1-p)}{n\varepsilon^2}\le 0,05$. Avec $p=0,5$ et $\varepsilon=0,1$, cela donne
$$\frac{0,25}{n\times 0,01}\le 0,05, \quad \text{soit} \quad \frac{25}{n}\le 0,05.$$

**Étape 2 — Résoudre.**
Comme $n>0$, on obtient $25\le 0,05\,n$, soit $n\ge\frac{25}{0,05}=500$.

**Étape 3 — Conclure.**
La plus petite valeur entière est $n=500$. Pour $n=500$, le majorant vaut exactement $\frac{0,25}{500\times 0,01}=0,05$.

> **Conclusion.** La plus petite valeur est $n=\boxed{500}$.`,
    r`**Étape 1 — Calculer l'espérance et la variance de $F_n$.**
Pour $F_n=\frac{X_n}{n}$ avec $X_n\sim\mathcal{B}(n\,;\,p)$, on a $E(F_n)=p$ et $V(F_n)=\frac{p(1-p)}{n}$.

**Étape 2 — Appliquer Tchebychev.**
Pour tout $\varepsilon>0$,
$$P(|F_n-p|\ge\varepsilon)\le\frac{V(F_n)}{\varepsilon^2}=\frac{p(1-p)}{n\varepsilon^2}.$$

**Étape 3 — Conclure.**
L'inégalité annoncée est donc vraie pour tout $\varepsilon>0$ et tout $n\ge 1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire l'inéquation.**
On veut $\frac{p(1-p)}{n\varepsilon^2}\le 0,01$. Avec $p=0,4$ et $\varepsilon=0,05$, on a $p(1-p)=0,24$ et $\varepsilon^2=0,0025$, donc
$$\frac{0,24}{0,0025\,n}\le 0,01, \quad \text{soit} \quad \frac{96}{n}\le 0,01.$$

**Étape 2 — Résoudre.**
Comme $n>0$, on obtient $96\le 0,01\,n$, soit $n\ge\frac{96}{0,01}=9600$.

**Étape 3 — Conclure.**
La plus petite valeur est $n=9600$. Pour cette valeur, le majorant vaut $\frac{0,24}{9600\times 0,0025}=\frac{0,24}{24}=0,01$.

> **Conclusion.** La plus petite valeur est $n=\boxed{9600}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $V(F_n)=\frac{1}{n^2}V(X_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : c'est l'inégalité de Bienaymé-Tchebychev appliquée à $F_n$, d'espérance $p$ et de variance $\frac{p(1-p)}{n}$. Vraie.
C : $\frac{p(1-p)}{n}$ tend vers $0$ quand $n$ tend vers $+\infty$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la loi faible des grands nombres est une convergence en probabilité : elle affirme que $P(|F_n-p|\ge\varepsilon)$ tend vers $0$, et non que $F_n$ est exactement égale à $p$ pour $n$ assez grand. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V(F_n)=\frac{p(1-p)}{n}$ », la proposition B : « Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$. » et la proposition C : « $V(F_n)$ tend vers $0$ quand $n$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Écrire l'inéquation.**
On veut $\frac{p(1-p)}{n\varepsilon^2}\le 0,05$. Avec $p=0,5$ et $\varepsilon=0,02$, on a $p(1-p)=0,25$ et $\varepsilon^2=0,0004$, donc
$$\frac{0,25}{0,0004\,n}\le 0,05, \quad \text{soit} \quad \frac{625}{n}\le 0,05.$$

**Étape 2 — Résoudre.**
Comme $n>0$, on obtient $625\le 0,05\,n$, soit $n\ge\frac{625}{0,05}=12500$.

**Étape 3 — Choisir la proposition.**
La plus petite valeur est $n=12500$, proposée en A. Les valeurs $1250$ et $625$ sont trop petites et $25000$ donne un majorant plus petit que nécessaire. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $12500$ ».`,
    r`**Étape 1 — Écrire l'inéquation.**
On veut $\frac{p(1-p)}{n\varepsilon^2}\le 0,01$. Avec $p=0,3$ et $\varepsilon=0,1$, on a $p(1-p)=0,21$ et $\varepsilon^2=0,01$, donc
$$\frac{0,21}{0,01\,n}\le 0,01, \quad \text{soit} \quad \frac{21}{n}\le 0,01.$$

**Étape 2 — Résoudre.**
Comme $n>0$, on obtient $21\le 0,01\,n$, soit $n\ge\frac{21}{0,01}=2100$.

**Étape 3 — Conclure.**
La plus petite valeur est $n=2100$. Pour cette valeur, le majorant vaut $\frac{0,21}{2100\times 0,01}=\frac{0,21}{21}=0,01$.

> **Conclusion.** La plus petite valeur est $n=\boxed{2100}$.`,
    r`**Étape 1 — Rappeler l'inégalité de Tchebychev pour $F_n$.**
Pour $F_n=\frac{X_n}{n}$, on a $E(F_n)=p$ et $V(F_n)=\frac{p(1-p)}{n}$, donc pour tout $\varepsilon>0$,
$$P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}.$$

**Étape 2 — Passer à la limite.**
Pour $\varepsilon>0$ fixé, le membre de droite tend vers $0$ quand $n$ tend vers $+\infty$. La probabilité que la fréquence $F_n$ s'écarte de $p$ de plus de $\varepsilon$ devient donc arbitrairement petite.

**Étape 3 — Conclure.**
C'est exactement l'idée de stabilisation des fréquences autour de $p$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $V(F_n)$.**
Pour $X_n\sim\mathcal{B}(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, on a
$$V(F_n)=\frac{p(1-p)}{n}.$$

**Étape 2 — Multiplier par $n$.**
On obtient $n\,V(F_n)=p(1-p)$, quantité indépendante de $n$.

**Étape 3 — Calculer la limite.**
Avec $p=0,4$, $p(1-p)=0,4\times 0,6=0,24$. La suite $n\,V(F_n)$ est donc constante égale à $0,24$, et sa limite vaut $0,24$.

> **Conclusion.** On a $\lim_{n\to+\infty}n\,V(F_n)=\boxed{0.24}$.`,
    r`**Étape 1 — Calculer le majorant.**
Pour $p=0,5$, $n=10000$ et $\varepsilon=0,02$, on a
$$\frac{p(1-p)}{n\varepsilon^2}=\frac{0,25}{10000\times 0,0004}=\frac{0,25}{4}=0,0625.$$

**Étape 2 — Écrire l'inégalité de Tchebychev.**
On obtient donc
$$P(|F_n-0,5|\ge 0,02)\le 0,0625.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A inverse le sens, la proposition B porte sur l'événement contraire avec le mauvais sens et la proposition D donne $1-0,0625=0,9375$, qui est la minoration de l'événement contraire. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $P(|F_n-0,5|\ge 0,02)\le 0,0625$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $\varepsilon>0$ fixé, $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$, qui tend vers $0$ quand $n$ tend vers $+\infty$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : c'est le raisonnement de la loi faible des grands nombres : Tchebychev appliqué à $F_n$ donne la majoration, puis la limite. Vraie.
D : $E(F_n)=\frac{E(X_n)}{n}=\frac{np}{n}=p$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : pour $p=0,5$, $\varepsilon=0,1$ et $n=2500$, le majorant vaut $\frac{0,25}{2500\times 0,01}=\frac{0,25}{25}=0,01$, et non $0,001$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)$ tend vers $0$ quand $n$ tend vers $+\infty$. », la proposition B : « Cette convergence s'obtient en appliquant l'inégalité de Bienaymé-Tchebychev à $F_n$. » et la proposition D : « $E(F_n)=p$ pour tout $n\ge 1$. ».`,
  ],
  "tle-concentration-moyenne-s0": [
    r`**Étape 1 — Appliquer la linéarité de l'espérance.**
$M_n=\dfrac{1}{n}(X_1+\cdots+X_n)$, donc $E(M_n)=\dfrac{1}{n}\big(E(X_1)+\cdots+E(X_n)\big)$.
**Étape 2 — Calculer.**
Comme les $X_i$ ont tous pour espérance $\mu$, on obtient $E(M_n)=\dfrac{1}{n}\times n\mu=\mu$. L'indépendance n'intervient pas dans ce calcul.
**Étape 3 — Écarter les distracteurs.**
La proposition B est $E(X_1+\cdots+X_n)=n\mu$ ; la proposition C est $\frac{\mu}{n}$ ; la proposition D est la variance $V(M_n)=\frac{\sigma^2}{n}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\mu$ ».`,
    r`**Étape 1 — Identifier l'espérance d'un échantillon.**
Les variables $X_i$ sont indépendantes et de même loi, d'espérance $\mu=10$. La moyenne $M_{50}$ est la moyenne de ces $50$ variables.
**Étape 2 — Appliquer la formule.**
$E(M_{50})=\mu=10$ : la moyenne d'échantillon est centrée sur l'espérance de la loi, quelle que soit la taille de l'échantillon.
**Étape 3 — Contrôler.**
Ni la taille $n=50$ ni la variance $\sigma^2=4$ n'interviennent dans l'espérance : elles n'ont pas d'effet sur $E(M_{50})$, qui reste égale à $10$.

> **Conclusion.** On obtient $E(M_{50})=\boxed{10}$.`,
    r`**Étape 1 — Reconnaître une fréquence empirique.**
$F_{100}$ est la moyenne de $100$ variables de Bernoulli indépendantes de paramètre $p=0{,}3$ : c'est un cas particulier de moyenne d'échantillon.
**Étape 2 — Appliquer la formule de la variance.**
$V(F_{100})=\dfrac{p(1-p)}{n}=\dfrac{0{,}3\times0{,}7}{100}=\dfrac{0{,}21}{100}=0{,}0021$.
**Étape 3 — Contrôler.**
L'écart type vaut $\sigma(F_{100})=\sqrt{0{,}0021}\approx0{,}0458$, ce qui est raisonnable pour une fréquence sur $100$ lancers autour de $p=0{,}3$.

> **Conclusion.** On obtient $V(F_{100})=\boxed{0{,}0021}$, donc la réponse est « 0.0021 ».`,
    r`**Étape 1 — Appliquer la formule de la variance.**
Pour des variables indépendantes et de même loi de variance $\sigma^2$ : $V(M_n)=\dfrac{\sigma^2}{n}$.
**Étape 2 — Remplacer sigma^2 par 16.**
$V(M_n)=\dfrac{16}{n}$.
**Étape 3 — Contrôler.**
Pour $n=4$, on obtient $V(M_4)=4$, soit $\sigma(M_4)=2$ : la variance d'une moyenne de $4$ variables est bien divisée par $4$. Pour $n=16$, $V(M_{16})=1$.

> **Conclusion.** On obtient $V(M_n)=\boxed{\dfrac{16}{n}}$, soit [code]16/n[/code].`,
    r`**Étape 1 — Calculer la variance de M_n.**
Pour des variables indépendantes et de même loi : $V(M_n)=\dfrac{1}{n^2}\times n\sigma^2=\dfrac{\sigma^2}{n}$.
**Étape 2 — Prendre la racine carrée.**
L'écart type est la racine carrée de la variance : $\sigma(M_n)=\sqrt{\dfrac{\sigma^2}{n}}=\dfrac{\sigma}{\sqrt{n}}$ (car $\sigma>0$ et $n>0$), proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A divise par $n$ au lieu de $\sqrt{n}$ ; la proposition C est la variance $V(M_n)$ ; la proposition D mélange $\sigma^2$ et $\sqrt{n}$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{\sigma}{\sqrt{n}}$ ».`,
    r`**Étape 1 — Identifier sigma^2 et n.**
Pour un dé équilibré, $\sigma^2=\dfrac{35}{12}$ et l'échantillon compte $n=100$ lancers.
**Étape 2 — Appliquer la formule.**
$V(M_{100})=\dfrac{\sigma^2}{n}=\dfrac{35/12}{100}=\dfrac{35}{1\,200}=\dfrac{7}{240}\approx0{,}029\,17$.
**Étape 3 — Arrondir.**
À $10^{-4}$ près, on obtient $0{,}0292$. On vérifie que l'écart type vaut environ $\sqrt{0{,}0292}\approx0{,}171$, bien plus petit que l'écart type d'un lancer isolé ($\approx1{,}708$).

> **Conclusion.** On obtient $V(M_{100})\approx\boxed{0.0292}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $E(M_n)=\frac{1}{n}\sum E(X_i)=\mu$ par linéarité, sans indépendance : A est vraie. Pour B : $V(M_n)=\frac{1}{n^2}\sum V(X_i)$ n'est vraie que si les $X_i$ sont indépendantes : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour C : avec l'indépendance, $V(M_n)=\frac{1}{n^2}\times n\sigma^2=\frac{\sigma^2}{n}$ : C est vraie. Pour D : $\sigma(M_n)=\sqrt{V(M_n)}=\frac{\sigma}{\sqrt{n}}$ et non $\frac{\sigma^2}{n}$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire la variance d'une fréquence.**
Pour une loi de Bernoulli de paramètre $p$, $V(F_n)=\dfrac{p(1-p)}{n}$.
**Étape 2 — Remplacer p par 0,2.**
$p(1-p)=0{,}2\times0{,}8=0{,}16$, donc $V(F_n)=\dfrac{0{,}16}{n}$.
**Étape 3 — Écrire avec une fraction et contrôler.**
$0{,}16=\frac{16}{100}=\frac{4}{25}$, donc $V(F_n)=\frac{4}{25n}$. Pour $n=100$, on obtient $\frac{4}{2\,500}=0{,}0016$, ce qui correspond à $\frac{0{,}16}{100}$.

> **Conclusion.** On obtient $V(F_n)=\boxed{\dfrac{4}{25n}}$, soit [code]4/(25*n)[/code].`,
    r`**Étape 1 — Écrire l'écart type.**
$\sigma(M_n)=\dfrac{\sigma}{\sqrt{n}}$ où $\sigma$ est l'écart type d'une seule variable.
**Étape 2 — Chercher le facteur multiplicatif.**
Si on remplace $n$ par $kn$, le nouvel écart type vaut $\dfrac{\sigma}{\sqrt{kn}}=\dfrac{1}{\sqrt{k}}\times\dfrac{\sigma}{\sqrt{n}}$. On veut $\dfrac{1}{\sqrt{k}}=\dfrac{1}{2}$, soit $\sqrt{k}=2$ et $k=4$, proposition B.
**Étape 3 — Écarter les distracteurs.**
Les propositions A et D multiplient $n$ par $2$ ou $8$ et divisent l'écart type par $\sqrt{2}$ ou $\sqrt{8}$ ; la proposition C divise par $\sqrt[4]{2}$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Identifier sigma et n.**
Pour un dé équilibré, $\sigma=\sqrt{\dfrac{35}{12}}\approx1{,}7078$. Ici $n=100$.
**Étape 2 — Appliquer la formule.**
$\sigma(M_{100})=\dfrac{\sigma}{\sqrt{100}}=\dfrac{1{,}7078}{10}\approx0{,}170\,78$.
**Étape 3 — Arrondir et contrôler.**
À $10^{-3}$ près, on obtient $0{,}171$. On vérifie que $\sigma(M_{100})^2\approx0{,}0292$, ce qui correspond bien à $V(M_{100})=\frac{35}{1\,200}\approx0{,}0292$.

> **Conclusion.** On obtient $\sigma(M_{100})\approx\boxed{0.171}$.`,
    r`**Étape 1 — Identifier sigma et n.**
La variance d'une variable est $\sigma^2=9$, donc $\sigma=3$. L'échantillon compte $n=25$ variables.
**Étape 2 — Appliquer la formule.**
$\sigma(M_{25})=\dfrac{\sigma}{\sqrt{25}}=\dfrac{3}{5}=0{,}6$.
**Étape 3 — Contrôler.**
La variance vaut alors $V(M_{25})=\frac{9}{25}=0{,}36$, et $\sqrt{0{,}36}=0{,}6$. Le résultat est cohérent.

> **Conclusion.** On obtient $\sigma(M_{25})=\boxed{0{,}6}$, donc la réponse est « 0.6 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $F_n=\frac{1}{n}\sum X_i$ avec $E(X_i)=p$, donc $E(F_n)=p$ : A est vraie. Pour B : les $X_i$ sont indépendantes de variance $p(1-p)$, donc $V(F_n)=\frac{p(1-p)}{n}$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour C : la moyenne d'un échantillon de Bernoulli est bien la fréquence empirique des succès : C est vraie. Pour D : $\sigma(M_n)=\frac{\sigma}{\sqrt{n}}$ ; pour diviser par $3$, il faut multiplier $n$ par $9$, et non par $3$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier sigma et n.**
La variance d'une variable est $\sigma^2=100$, donc $\sigma=10$. L'échantillon compte $n=25$ variables.
**Étape 2 — Calculer l'écart type.**
$\sigma(M_{25})=\dfrac{\sigma}{\sqrt{25}}=\dfrac{10}{5}=2$, proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $\sigma$ ; la proposition B est $\frac{2}{5}$ ; la proposition D est la variance $V(M_{25})=\frac{100}{25}=4$. Seule C donne l'écart type.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Identifier sigma^2 et n.**
Ici la variance d'une variable isolée est $\sigma^2=25$ et la taille de l'échantillon est $n=400$.
**Étape 2 — Appliquer la formule.**
Pour des variables indépendantes et de même loi, $V(M_{400})=\dfrac{\sigma^2}{n}=\dfrac{25}{400}=\dfrac{1}{16}=0{,}0625$.
**Étape 3 — Contrôler.**
L'écart type vaut $\sigma(M_{400})=\sqrt{0{,}0625}=0{,}25$, ce qui correspond aussi à $\frac{\sigma}{\sqrt{n}}=\frac{5}{20}=0{,}25$. Les deux calculs concordent, et la dispersion de la moyenne est bien réduite d'un facteur $20$ par rapport à celle d'une variable isolée.

> **Conclusion.** On obtient $V(M_{400})=\boxed{0.0625}$.`,
    r`**Étape 1 — Calculer sigma.**
La variance vaut $\sigma^2=16$, donc $\sigma=\sqrt{16}=4$.
**Étape 2 — Appliquer la formule de l'écart type.**
$\sigma(M_n)=\dfrac{\sigma}{\sqrt{n}}=\dfrac{4}{\sqrt{n}}$.
**Étape 3 — Contrôler.**
Pour $n=4$, on obtient $\frac{4}{2}=2$, et la variance correspondante vaut $\frac{16}{4}=4$, dont la racine carrée est $2$. Pour $n=16$, $\sigma(M_{16})=1$.

> **Conclusion.** On obtient $\sigma(M_n)=\boxed{\dfrac{4}{\sqrt{n}}}$, soit [code]4/sqrt(n)[/code].`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $X_2=X_1$, alors $M_2=\frac{X_1+X_2}{2}=X_1$, donc $V(M_2)=V(X_1)=\sigma^2$ et non $\frac{\sigma^2}{2}$ : A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
Pour des variables indépendantes, $V(M_n)=\frac{1}{n^2}\times n\sigma^2=\frac{\sigma^2}{n}$ : B est vraie. Comme $\sigma(M_n)=\frac{\sigma}{\sqrt{n}}$ et que $\sqrt{n}$ augmente avec $n$, l'écart type diminue : C est vraie.
**Étape 3 — Vérifier la proposition D.**
$V(M_n)=\frac{\sigma^2}{n}$ et non $\frac{\sigma^2}{n^2}$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier sigma et n.**
La variance vaut $\sigma^2=36$, donc $\sigma=6$. L'échantillon compte $n=16$ variables.
**Étape 2 — Calculer l'écart type.**
$\sigma(M_{16})=\dfrac{\sigma}{\sqrt{16}}=\dfrac{6}{4}=1{,}5$, proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $\sigma$ ; la proposition B est la variance $V(M_{16})=\frac{36}{16}=2{,}25$ ; la proposition C est $\frac{6}{16}$. Seule D donne l'écart type.

> **Conclusion.** La bonne réponse est la proposition D : « $1{,}5$ ».`,
    r`**Étape 1 — Écrire l'écart type.**
$\sigma(M_n)=\dfrac{\sigma}{\sqrt{n}}$. Si on multiplie $n$ par un nombre $k$, le nouvel écart type vaut $\dfrac{\sigma}{\sqrt{kn}}=\dfrac{\sigma}{\sqrt{k}\sqrt{n}}$.
**Étape 2 — Résoudre.**
On veut $\dfrac{\sigma}{\sqrt{k}\sqrt{n}}=\dfrac{1}{5}\times\dfrac{\sigma}{\sqrt{n}}$, soit $\sqrt{k}=5$, donc $k=25$.
**Étape 3 — Contrôler.**
Avec $n=25$, $\sigma(M_{25})=\frac{\sigma}{5}$. Pour diviser l'écart type par $2$, on multiplie par $4$ ; pour le diviser par $5$, on multiplie par $5^2=25$.

> **Conclusion.** Il faut multiplier la taille par $\boxed{25}$.`,
    r`**Étape 1 — Calculer l'écart type d'un lancer.**
Pour un dé équilibré, $\sigma=\sqrt{\dfrac{35}{12}}\approx1{,}7078$.
**Étape 2 — Appliquer la formule pour n = 400.**
$\sigma(M_{400})=\dfrac{\sigma}{\sqrt{400}}=\dfrac{1{,}7078}{20}\approx0{,}085\,39$, soit $0{,}085$ à $10^{-3}$ près, proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B est $\sigma(M_{100})\approx0{,}171$ ; la proposition C est $V(M_{100})\approx0{,}029$ ; la proposition D est $\sigma(M_{200})\approx0{,}121$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}085$ ».`,
    r`**Étape 1 — Écrire la variance de la fréquence.**
Pour une loi de Bernoulli de paramètre $p=\frac{1}{4}$ : $V(F_n)=\dfrac{p(1-p)}{n}$.
**Étape 2 — Calculer p(1-p).**
$p(1-p)=\frac{1}{4}\times\frac{3}{4}=\frac{3}{16}$, donc $V(F_n)=\dfrac{3}{16n}$.
**Étape 3 — Contrôler.**
Pour $n=16$, on obtient $V(F_{16})=\frac{3}{256}\approx0{,}0117$, ce qui correspond à $\frac{0{,}1875}{16}$. Pour $n=1$, on retrouve la variance $p(1-p)=\frac{3}{16}$.

> **Conclusion.** On obtient $V(F_n)=\boxed{\dfrac{3}{16n}}$, soit [code]3/(16*n)[/code].`,
  ],
  "tle-concentration-moyenne-s1": [
    r`**Étape 1 — Reconnaître l'inégalité de concentration.**
Pour $M_n=\frac{1}{n}\sum X_i$, on a $E(M_n)=\mu$ et $V(M_n)=\frac{\sigma^2}{n}$. L'inégalité de Bienaymé-Tchebychev donne $P(\lvert M_n-\mu\rvert\ge\delta)\le\frac{V(M_n)}{\delta^2}=\frac{\sigma^2}{n\delta^2}$ : c'est la proposition A.
**Étape 2 — Comparer les distracteurs.**
La proposition B oublie le carré de $\delta$ ; la proposition C oublie la racine carrée de la variance ; la proposition D inverse le quotient et dépasse souvent $1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta^2}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $\sigma^2=9$, $n=100$ et $\delta=1$, donc $\delta^2=1$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{100}-5\rvert\ge1)\le\dfrac{\sigma^2}{n\delta^2}=\dfrac{9}{100\times1}=0{,}09$.
**Étape 3 — Contrôler.**
La majoration $0{,}09$ est bien comprise entre $0$ et $1$. On peut aussi vérifier que $V(M_{100})=\frac{9}{100}=0{,}09$ ; quand $\delta=1$, le majorant est exactement la variance de $M_{100}$.

> **Conclusion.** On obtient $P(\lvert M_{100}-5\rvert\ge1)\le\boxed{0.09}$.`,
    r`**Étape 1 — Calculer le carré de delta.**
Ici $\sigma^2=4$, $n=25$ et $\delta=0{,}5$, donc $\delta^2=0{,}25$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{25}\rvert\ge0{,}5)\le\dfrac{4}{25\times0{,}25}=\dfrac{4}{6{,}25}=0{,}64$.
**Étape 3 — Contrôler.**
La majoration $0{,}64$ est bien entre $0$ et $1$. On retrouve aussi le calcul par la variance : $V(M_{25})=\frac{4}{25}=0{,}16$ et $\frac{0{,}16}{(0{,}5)^2}=\frac{0{,}16}{0{,}25}=0{,}64$.

> **Conclusion.** On obtient $P(\lvert M_{25}\rvert\ge0{,}5)\le\boxed{0{,}64}$, donc la réponse est « 0.64 ».`,
    r`**Étape 1 — Appliquer l'inégalité de concentration.**
Pour tout $\delta>0$ : $P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta^2}$.
**Étape 2 — Remplacer sigma^2 et delta.**
Ici $\sigma^2=12$ et $\delta=2$, donc $\delta^2=4$ et le majorant vaut $\dfrac{12}{4n}=\dfrac{3}{n}$.
**Étape 3 — Contrôler.**
Pour $n=3$, on obtient $1$ (majoration triviale) ; pour $n=30$, on obtient $0{,}1$ ; pour $n=300$, $0{,}01$. Le majorant diminue bien quand la taille de l'échantillon augmente.

> **Conclusion.** On obtient $P(\lvert M_n-\mu\rvert\ge2)\le\boxed{\dfrac{3}{n}}$, soit [code]3/n[/code].`,
    r`**Étape 1 — Énoncer l'inégalité de Bienaymé-Tchebychev.**
Pour une variable $Y$ d'espérance $m$ et de variance $V(Y)$, et pour tout $\delta>0$ : $P(\lvert Y-m\rvert\ge\delta)\le\dfrac{V(Y)}{\delta^2}$.
**Étape 2 — Appliquer à Y = M_n.**
Ici $E(M_n)=\mu$ et $V(M_n)=\frac{\sigma^2}{n}$, donc $P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{V(M_n)}{\delta^2}$ : c'est la proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie le carré de $\delta$ ; la proposition C donne une minoration ; la proposition D inverse l'événement. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{V(M_n)}{\delta^2}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $M_{200}$ : $\sigma^2=\frac{35}{12}$, $n=200$ et $\delta=0{,}5$, donc $\delta^2=0{,}25$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{200}-3{,}5\rvert\ge0{,}5)\le\dfrac{35/12}{200\times0{,}25}=\dfrac{35}{12\times50}=\dfrac{35}{600}=\dfrac{7}{120}$.
**Étape 3 — Arrondir.**
$\frac{7}{120}\approx0{,}058\,33$, soit $0{,}0583$ à $10^{-4}$ près. La probabilité que la moyenne de $200$ lancers s'écarte d'au moins $0{,}5$ de $3{,}5$ est donc majorée par environ $5{,}83\,\%$.

> **Conclusion.** On obtient $P(\lvert M_{200}-3{,}5\rvert\ge0{,}5)\le\boxed{0.0583}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'inégalité de concentration vient de Tchebychev et n'utilise que l'espérance et la variance : aucune hypothèse de loi normale n'est nécessaire, A est vraie. Pour $\delta$ fixé, $\frac{\sigma^2}{n\delta^2}\to0$ quand $n\to+\infty$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Le majorant contient $\delta^2$ au dénominateur : en remplaçant $\delta$ par $2\delta$, il est divisé par $4$, donc C est vraie. Une majoration ne donne pas la valeur exacte de la probabilité : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire le majorant.**
L'inégalité de concentration donne $P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta^2}$ avec $\sigma^2=\frac{1}{4}$ et $\delta=\frac{1}{4}$.
**Étape 2 — Calculer.**
$\delta^2=\frac{1}{16}$, donc $\dfrac{\sigma^2}{n\delta^2}=\dfrac{1/4}{n/16}=\dfrac{1}{4}\times\dfrac{16}{n}=\dfrac{4}{n}$.
**Étape 3 — Contrôler.**
Pour $n=4$, le majorant vaut $1$ ; pour $n=40$, il vaut $0{,}1$ ; pour $n=400$, $0{,}01$. Il tend bien vers $0$ quand $n$ augmente.

> **Conclusion.** On obtient $P\left(\lvert M_n-\mu\rvert\ge\frac{1}{4}\right)\le\boxed{\dfrac{4}{n}}$, soit [code]4/n[/code].`,
    r`**Étape 1 — Appliquer la formule du majorant.**
Le majorant est $\dfrac{\sigma^2}{n\delta^2}$ avec $\sigma^2=\frac{35}{12}$, $n=200$ et $\delta=\frac{1}{2}$.
**Étape 2 — Calculer.**
$\delta^2=\frac{1}{4}$, donc $n\delta^2=200\times\frac{1}{4}=50$ et $\dfrac{\sigma^2}{n\delta^2}=\dfrac{35/12}{50}=\dfrac{35}{600}=\dfrac{7}{120}$ : proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A est le double du bon résultat ; la proposition B est $\frac{7}{12}$ ; la proposition D est la variance d'un lancer. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{7}{120}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=400$, $\delta=0{,}4$ et $\sigma^2=16$, donc $\delta^2=0{,}16$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{400}-10\rvert\ge0{,}4)\le\dfrac{16}{400\times0{,}16}=\dfrac{16}{64}=0{,}25$.
**Étape 3 — Contrôler.**
On a $V(M_{400})=\frac{16}{400}=0{,}04$ et $\frac{V(M_{400})}{\delta^2}=\frac{0{,}04}{0{,}16}=0{,}25$. La probabilité que la moyenne s'écarte d'au moins $0{,}4$ de $10$ est donc majorée par $25\,\%$.

> **Conclusion.** On obtient $P(\lvert M_{400}-10\rvert\ge0{,}4)\le\boxed{0.25}$.`,
    r`**Étape 1 — Calculer le carré de delta.**
Ici $\sigma^2=8$, $n=100$ et $\delta=2$, donc $\delta^2=4$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{100}-\mu\rvert\ge2)\le\dfrac{8}{100\times4}=\dfrac{8}{400}=0{,}02$.
**Étape 3 — Contrôler.**
La variance de la moyenne vaut $V(M_{100})=\frac{8}{100}=0{,}08$, et $\frac{0{,}08}{4}=0{,}02$. La majoration est bien comprise entre $0$ et $1$ et elle est petite, ce qui traduit la concentration de la moyenne autour de $\mu$.

> **Conclusion.** On obtient $P(\lvert M_{100}-\mu\rvert\ge2)\le\boxed{0{,}02}$, donc la réponse est « 0.02 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : c'est l'énoncé même de l'inégalité de concentration : A est vraie. Pour B : le majorant ne dépend que de $\sigma^2$, il est valable pour toute loi de variance $\sigma^2$ et néglige la forme réelle de la distribution : il est donc souvent très supérieur à la probabilité exacte. B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour une fréquence $F_n$, $\mu=p$ et $\sigma^2=p(1-p)$, donc $P(\lvert F_n-p\rvert\ge\delta)\le\frac{p(1-p)}{n\delta^2}$ : C est vraie. Aucune hypothèse de loi normale n'est nécessaire, seule l'existence d'une variance finie compte : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=100$, $\delta=0{,}6$ et $\sigma^2=9$, donc $\delta^2=0{,}36$.
**Étape 2 — Calculer le majorant.**
$\dfrac{\sigma^2}{n\delta^2}=\dfrac{9}{100\times0{,}36}=\dfrac{9}{36}=0{,}25$, proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $0{,}09$, qui est $V(M_{100})=\frac{9}{100}$ ; la proposition B est $0{,}5$ ; la proposition C divise par $10$ de trop. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}25$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=500$, $\delta=0{,}5$ et $\sigma^2=20$, donc $\delta^2=0{,}25$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{500}-\mu\rvert\ge0{,}5)\le\dfrac{20}{500\times0{,}25}=\dfrac{20}{125}=0{,}16$.
**Étape 3 — Contrôler.**
On vérifie que $V(M_{500})=\frac{20}{500}=0{,}04$ et $\frac{0{,}04}{0{,}25}=0{,}16$. La majoration est cohérente et inférieure à $1$.

> **Conclusion.** On obtient $P(\lvert M_{500}-\mu\rvert\ge0{,}5)\le\boxed{0.16}$.`,
    r`**Étape 1 — Appliquer l'inégalité de concentration.**
$P(\lvert M_n-\mu\rvert\ge3)\le\dfrac{\sigma^2}{n\delta^2}$ avec $\sigma^2=9$ et $\delta=3$.
**Étape 2 — Calculer.**
$\delta^2=9$, donc le majorant vaut $\dfrac{9}{9n}=\dfrac{1}{n}$.
**Étape 3 — Contrôler.**
Pour $n=10$, le majorant vaut $0{,}1$ ; pour $n=100$, il vaut $0{,}01$. Pour $n=1$, on obtient $1$ : avec une seule observation, l'inégalité de concentration ne donne aucune information utile, ce qui est normal.

> **Conclusion.** On obtient $P(\lvert M_n-\mu\rvert\ge3)\le\boxed{\dfrac{1}{n}}$, soit [code]1/n[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le majorant vaut $\frac{\sigma^2}{n\delta^2}=\frac{35/12}{200\times0{,}25}=\frac{35}{600}=\frac{7}{120}$ : A est vraie. Or $\frac{7}{120}\approx0{,}058\,33$, donc $P(\lvert M_{200}-3{,}5\rvert\ge0{,}5)\le0{,}058$ environ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
L'événement $\lvert M_{200}-3{,}5\rvert<0{,}5$ est le contraire de $\lvert M_{200}-3{,}5\rvert\ge0{,}5$, donc sa probabilité vaut au moins $1-\frac{7}{120}=\frac{113}{120}\approx0{,}942$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
La majoration fournit une inégalité et non une égalité : on ne peut pas conclure que la probabilité vaut exactement $\frac{7}{120}$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer la variance d'une variable de Bernoulli.**
Pour $p=0{,}4$, on a $\sigma^2=p(1-p)=0{,}4\times0{,}6=0{,}24$.
**Étape 2 — Appliquer l'inégalité de concentration.**
Avec $n=400$ et $\delta=0{,}05$, donc $\delta^2=0{,}0025$ : $P(\lvert F_{400}-0{,}4\rvert\ge0{,}05)\le\dfrac{0{,}24}{400\times0{,}0025}=\dfrac{0{,}24}{1}=0{,}24$, proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B divise par $4$ de trop ; la proposition C double le bon résultat ; la proposition D oublie un facteur $100$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}24$ ».`,
    r`**Étape 1 — Identifier la variance.**
Pour $p=\frac{1}{2}$, $p(1-p)=\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
Avec $n=1\,000$ et $\delta=0{,}1$, donc $\delta^2=0{,}01$ : $P(\lvert F_{1000}-p\rvert\ge0{,}1)\le\dfrac{1/4}{1\,000\times0{,}01}=\dfrac{1}{40}=0{,}025$.
**Étape 3 — Contrôler.**
On retrouve aussi la majoration universelle $\frac{1}{4n\delta^2}=\frac{1}{4\times1\,000\times0{,}01}=0{,}025$. La probabilité d'un écart d'au moins $0{,}1$ est donc majorée par $2{,}5\,\%$.

> **Conclusion.** On obtient $P(\lvert F_{1000}-p\rvert\ge0{,}1)\le\boxed{0.025}$.`,
    r`**Étape 1 — Calculer le carré de delta.**
Ici $\delta=0{,}25$, donc $\delta^2=0{,}0625=\frac{1}{16}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$n\delta^2=400\times\frac{1}{16}=25$, donc le majorant vaut $\dfrac{35/12}{25}=\dfrac{35}{300}=\dfrac{7}{60}$, proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A correspond à $\delta=0{,}5$ ; la proposition C est le double ; la proposition D est la variance d'un lancer. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{7}{60}$ ».`,
    r`**Étape 1 — Calculer la variance p(1-p).**
Pour $p=\frac{1}{3}$, on a $p(1-p)=\frac{1}{3}\times\frac{2}{3}=\frac{2}{9}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P\left(\lvert F_n-\frac{1}{3}\rvert\ge\frac{1}{3}\right)\le\dfrac{2/9}{n\times(1/3)^2}=\dfrac{2/9}{n/9}=\dfrac{2}{n}$.
**Étape 3 — Contrôler.**
Pour $n=10$, le majorant vaut $0{,}2$ ; pour $n=200$, il vaut $0{,}01$. Il tend bien vers $0$ quand $n$ devient grand, ce qui illustre la loi faible des grands nombres pour la fréquence.

> **Conclusion.** On obtient $P\left(\lvert F_n-\frac{1}{3}\rvert\ge\frac{1}{3}\right)\le\boxed{\dfrac{2}{n}}$, soit [code]2/n[/code].`,
  ],
  "tle-concentration-moyenne-s2": [
    r`**Étape 1 — Appliquer l'inégalité de concentration.**
Pour $M_n=\frac{1}{n}\sum X_i$, on a $E(M_n)=\mu$ et $V(M_n)=\frac{\sigma^2}{n}$, donc pour tout $\delta>0$ : $0\le P(\lvert M_n-\mu\rvert\ge\delta)\le\frac{\sigma^2}{n\delta^2}$.
**Étape 2 — Passer à la limite.**
Pour $\delta$ fixé, $\frac{\sigma^2}{n\delta^2}\to0$ quand $n\to+\infty$. Par le théorème des gendarmes, $P(\lvert M_n-\mu\rvert\ge\delta)\to0$. C'est la proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A affirme le contraire ; la proposition C donne une limite $\delta$ qui n'a pas de sens ; la proposition D prétend que la probabilité est nulle pour tout $n$, ce qui est faux en général.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{n\to+\infty} P(\lvert M_n-\mu\rvert\ge\delta)=0$ ».`,
    r`**Étape 1 — Identifier la variance d'une variable de Bernoulli.**
Chaque lancer donne « face » avec la probabilité $p=0{,}3$ : c'est une loi de Bernoulli d'espérance $0{,}3$ et de variance $\sigma^2=p(1-p)=0{,}3\times0{,}7=0{,}21$.
**Étape 2 — Appliquer l'inégalité de concentration.**
Avec $n=400$ et $\delta=0{,}05$, donc $\delta^2=0{,}0025$ : $P(\lvert F_{400}-0{,}3\rvert\ge0{,}05)\le\dfrac{0{,}21}{400\times0{,}0025}=\dfrac{0{,}21}{1}=0{,}21$.
**Étape 3 — Contrôler.**
On retrouve aussi le calcul par la variance de la fréquence : $V(F_{400})=\frac{0{,}21}{400}=0{,}000525$ et $\frac{0{,}000525}{0{,}0025}=0{,}21$.

> **Conclusion.** On obtient $P(\lvert F_{400}-0{,}3\rvert\ge0{,}05)\le\boxed{0.21}$.`,
    r`**Étape 1 — Calculer le carré de delta.**
Ici $\sigma^2=4$, $n=100$ et $\delta=0{,}5$, donc $\delta^2=0{,}25$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{100}-\mu\rvert\ge0{,}5)\le\dfrac{\sigma^2}{n\delta^2}=\dfrac{4}{100\times0{,}25}=\dfrac{4}{25}=0{,}16$.
**Étape 3 — Contrôler.**
La variance de la moyenne vaut $V(M_{100})=\frac{4}{100}=0{,}04$, et $\frac{0{,}04}{0{,}25}=0{,}16$. La majoration est bien comprise entre $0$ et $1$.

> **Conclusion.** On obtient $P(\lvert M_{100}-\mu\rvert\ge0{,}5)\le\boxed{0{,}16}$, donc la réponse est « 0.16 ».`,
    r`**Étape 1 — Écrire le majorant.**
L'inégalité de concentration donne $P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta^2}$ avec $\sigma^2=\frac{1}{4}$ et $\delta=\frac{1}{2}$.
**Étape 2 — Calculer.**
$\delta^2=\frac{1}{4}$, donc $\dfrac{\sigma^2}{n\delta^2}=\dfrac{1/4}{n/4}=\dfrac{1}{n}$.
**Étape 3 — Contrôler.**
Pour $n=1$, le majorant vaut $1$ ; pour $n=10$, il vaut $0{,}1$ ; pour $n=100$, $0{,}01$. Il tend bien vers $0$ quand la taille de l'échantillon augmente.

> **Conclusion.** On obtient $P\left(\lvert M_n-\mu\rvert\ge\frac{1}{2}\right)\le\boxed{\dfrac{1}{n}}$, soit [code]1/n[/code].`,
    r`**Étape 1 — Relier convergence en probabilité et inégalité de concentration.**
L'inégalité de concentration donne $P(\lvert M_n-\mu\rvert\ge\delta)\le\frac{\sigma^2}{n\delta^2}$ pour tout $\delta>0$.
**Étape 2 — Interpréter la limite.**
Pour $\delta$ fixé, le majorant tend vers $0$ : la probabilité que $M_n$ s'écarte de $\mu$ d'au moins $\delta$ devient aussi petite que l'on veut quand $n$ devient grand. C'est la proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A est fausse : $M_n$ est une variable aléatoire, pas une constante égale à $\mu$ dès $n\ge1\,000$. La proposition B est absurde puisque $E(M_n)=\mu$. La proposition D confond convergence en probabilité et convergence certaine de chaque suite de résultats.

> **Conclusion.** La bonne réponse est la proposition C : « Pour tout $\delta>0$, la probabilité que $M_n$ s'écarte de $\mu$ d'au moins $\delta$ devient arbitrairement petite quand $n\to+\infty$ ».`,
    r`**Étape 1 — Passer à l'événement contraire.**
Les événements $\lvert F_{400}-0{,}3\rvert<0{,}05$ et $\lvert F_{400}-0{,}3\rvert\ge0{,}05$ sont contraires, donc $P(\lvert F_{400}-0{,}3\rvert<0{,}05)=1-P(\lvert F_{400}-0{,}3\rvert\ge0{,}05)$.
**Étape 2 — Utiliser la majoration.**
Comme $P(\lvert F_{400}-0{,}3\rvert\ge0{,}05)\le0{,}21$, on obtient $P(\lvert F_{400}-0{,}3\rvert<0{,}05)\ge1-0{,}21=0{,}79$.
**Étape 3 — Contrôler.**
La fréquence observée se trouve dans $]0{,}25\,;\,0{,}35[$ avec une probabilité au moins égale à $0{,}79$. La minoration $0{,}79$ est bien comprise entre $0$ et $1$.

> **Conclusion.** On obtient $P(\lvert F_{400}-0{,}3\rvert<0{,}05)\ge\boxed{0.79}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le majorant $\frac{\sigma^2}{n\delta^2}$ ne fait intervenir la loi qu'à travers son espérance (par le centrage) et sa variance $\sigma^2$ : A est vraie. Il est donc valable pour toute loi de même variance $\sigma^2$, sans hypothèse de loi normale : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Le majorant ne coïncide avec la probabilité exacte que dans des cas très particuliers : il est souvent très supérieur, donc C est fausse. Pour $\delta$ fixé, $\frac{\sigma^2}{n\delta^2}$ tend vers $0$ quand $n\to+\infty$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Appliquer l'inégalité de concentration.**
$P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta^2}$ avec $\sigma^2=2$ et $\delta=1$.
**Étape 2 — Calculer.**
Comme $\delta^2=1$, le majorant vaut $\dfrac{2}{n}$.
**Étape 3 — Contrôler.**
Pour $n=2$, le majorant vaut $1$ ; pour $n=20$, il vaut $0{,}1$ ; pour $n=200$, $0{,}01$. La décroissance en $\frac{1}{n}$ est cohérente avec la loi faible des grands nombres.

> **Conclusion.** On obtient $P(\lvert M_n-\mu\rvert\ge1)\le\boxed{\dfrac{2}{n}}$, soit [code]2/n[/code].`,
    r`**Étape 1 — Traduire l'inégalité en encadrement.**
Dire que $\lvert F_{400}-0{,}3\rvert<0{,}05$ équivaut à $-0{,}05<F_{400}-0{,}3<0{,}05$, c'est-à-dire $0{,}25<F_{400}<0{,}35$.
**Étape 2 — Identifier l'intervalle.**
La fréquence observée appartient donc à l'intervalle $]0{,}25\,;\,0{,}35[$ avec une probabilité au moins égale à $0{,}79$, proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A correspond à $\delta=0{,}1$ ; la proposition B à $\delta=0{,}02$ ; la proposition C est un intervalle trop étroit et mal centré. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $]0{,}25\,;\,0{,}35[$ ».`,
    r`**Étape 1 — Identifier la variance d'une variable de Bernoulli.**
Pour $p=0{,}5$, on a $\sigma^2=p(1-p)=0{,}5\times0{,}5=0{,}25=\frac{1}{4}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
Avec $n=1\,000$ et $\delta=0{,}1$, donc $\delta^2=0{,}01$ : $P(\lvert F_{1000}-0{,}5\rvert\ge0{,}1)\le\dfrac{0{,}25}{1\,000\times0{,}01}=\dfrac{0{,}25}{10}=0{,}025$.
**Étape 3 — Contrôler.**
On retrouve la majoration universelle $\frac{1}{4n\delta^2}=\frac{1}{4\times1\,000\times0{,}01}=0{,}025$. La probabilité d'un écart d'au moins $0{,}1$ est donc majorée par $2{,}5\,\%$.

> **Conclusion.** On obtient $P(\lvert F_{1000}-0{,}5\rvert\ge0{,}1)\le\boxed{0{,}025}$.`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $\sigma^2=9$, $n=25$ et $\delta=1$, donc $\delta^2=1$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{25}-\mu\rvert\ge1)\le\dfrac{\sigma^2}{n\delta^2}=\dfrac{9}{25\times1}=0{,}36$.
**Étape 3 — Contrôler.**
La variance de la moyenne vaut $V(M_{25})=\frac{9}{25}=0{,}36$, et comme $\delta=1$, le majorant est exactement cette variance. L'écart type vaut $\sigma(M_{25})=\frac{3}{5}=0{,}6$, ce qui est cohérent.

> **Conclusion.** On obtient $P(\lvert M_{25}-\mu\rvert\ge1)\le\boxed{0{,}36}$, donc la réponse est « 0.36 ».`,
    r`**Étape 1 — Vérifier les propositions A et C.**
L'inégalité de concentration donne $P(\lvert M_n-\mu\rvert\ge\delta)\le\frac{\sigma^2}{n\delta^2}\to0$ pour $\delta$ fixé : $M_n$ converge donc en probabilité vers $\mu$, A est vraie, et C est vraie.
**Étape 2 — Vérifier les propositions B et D.**
La convergence en probabilité signifie que la probabilité d'un écart d'au moins $\delta$ devient petite ; elle n'affirme pas que $M_n$ est exactement égale à $\mu$, ce qui est d'ailleurs faux en général : B est vraie. Elle ne donne pas de rang $n$ à partir duquel $M_n=\mu$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier la nature de l'inégalité.**
L'inégalité de concentration affirme $P(\lvert F_{400}-0{,}3\rvert\ge0{,}05)\le0{,}21$ : c'est une majoration, c'est-à-dire une garantie valable pour toute loi de variance $p(1-p)$, pas le calcul de la probabilité exacte.
**Étape 2 — Confronter à la valeur exacte.**
Le calcul exact par la loi binomiale donnerait une probabilité très inférieure à $0{,}21$. Le majorant est donc prudent : il surestime la probabilité. La proposition A est vraie.
**Étape 3 — Écarter les distracteurs.**
La proposition B confond majoration et valeur exacte ; la proposition C est absurde, une majoration valide étant précisément supérieure ou égale à la probabilité exacte ; la proposition D contredit la majoration.

> **Conclusion.** La bonne réponse est la proposition A : « La probabilité exacte est très inférieure à $0{,}21$, qui n'est qu'une majoration prudente ».`,
    r`**Étape 1 — Calculer la variance d'une variable de Bernoulli.**
Pour $p=0{,}4$, on a $\sigma^2=p(1-p)=0{,}4\times0{,}6=0{,}24$.
**Étape 2 — Appliquer l'inégalité de concentration.**
Avec $n=500$ et $\delta=0{,}05$, donc $\delta^2=0{,}0025$ : $P(\lvert F_{500}-0{,}4\rvert\ge0{,}05)\le\dfrac{0{,}24}{500\times0{,}0025}=\dfrac{0{,}24}{1{,}25}=0{,}192$.
**Étape 3 — Contrôler.**
La variance de la fréquence vaut $V(F_{500})=\frac{0{,}24}{500}=0{,}00048$, et $\frac{0{,}00048}{0{,}0025}=0{,}192$. La majoration est bien comprise entre $0$ et $1$.

> **Conclusion.** On obtient $P(\lvert F_{500}-0{,}4\rvert\ge0{,}05)\le\boxed{0{,}192}$.`,
    r`**Étape 1 — Calculer la variance de la fréquence.**
Pour une loi de Bernoulli de paramètre $p=0{,}2$, $p(1-p)=0{,}2\times0{,}8=0{,}16=\frac{4}{25}$. Donc $V(F_n)=\frac{4}{25n}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
Avec $\delta=0{,}2$, $\delta^2=0{,}04=\frac{1}{25}$, donc $P(\lvert F_n-0{,}2\rvert\ge0{,}2)\le\dfrac{4/(25n)}{1/25}=\dfrac{4}{n}$.
**Étape 3 — Contrôler.**
Pour $n=4$, le majorant vaut $1$ ; pour $n=40$, $0{,}1$ ; pour $n=400$, $0{,}01$. La majoration tend bien vers $0$ quand $n\to+\infty$.

> **Conclusion.** On obtient $P(\lvert F_n-0{,}2\rvert\ge0{,}2)\le\boxed{\dfrac{4}{n}}$, soit [code]4/n[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Une majoration n'affirme pas l'égalité : elle reste vraie même si elle est très supérieure à la probabilité exacte, donc A est vraie. L'événement $\lvert M_n-\mu\rvert<\delta$ étant le contraire de $\lvert M_n-\mu\rvert\ge\delta$, on a $P(\lvert M_n-\mu\rvert<\delta)=1-P(\lvert M_n-\mu\rvert\ge\delta)\ge1-\frac{\sigma^2}{n\delta^2}$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Le majorant $\frac{\sigma^2}{n\delta^2}$ contient $\delta^2$ au dénominateur : il diminue quand $\delta$ augmente, donc C est vraie. Il ne donne pas la valeur exacte de la probabilité, seulement une borne supérieure : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire la condition sur n.**
Pour $F_n$ de paramètre $p=0{,}5$, on a $\sigma^2=p(1-p)=0{,}25$. L'inégalité de concentration garantit $P(\lvert F_n-0{,}5\rvert\ge0{,}1)\le0{,}05$ dès que $\dfrac{0{,}25}{n\times0{,}1^2}\le0{,}05$.
**Étape 2 — Résoudre l'inéquation.**
Comme $0{,}1^2=0{,}01$, la condition devient $\dfrac{0{,}25}{0{,}01n}\le0{,}05$, soit $\dfrac{25}{n}\le0{,}05$, c'est-à-dire $n\ge\dfrac{25}{0{,}05}=500$.
**Étape 3 — Contrôler.**
Pour $n=500$, le majorant vaut $\frac{0{,}25}{500\times0{,}01}=\frac{0{,}25}{5}=0{,}05$. Pour $n=499$, il vaut $\frac{0{,}25}{4{,}99}\approx0{,}0501>0{,}05$ : $500$ est bien le plus petit entier convenable.

> **Conclusion.** Il faut au moins $n=\boxed{500}$ lancers.`,
    r`**Étape 1 — Écrire la condition sur n.**
Pour $p=0{,}3$, on a $\sigma^2=p(1-p)=0{,}3\times0{,}7=0{,}21$. On veut $\dfrac{0{,}21}{n\times0{,}05^2}\le0{,}05$.
**Étape 2 — Résoudre l'inéquation.**
Comme $0{,}05^2=0{,}0025$, la condition devient $\dfrac{0{,}21}{0{,}0025n}\le0{,}05$, soit $\dfrac{84}{n}\le0{,}05$, c'est-à-dire $n\ge\dfrac{84}{0{,}05}=1\,680$. C'est la proposition C.
**Étape 3 — Contrôler et écarter les distracteurs.**
Pour $n=1\,680$, le majorant vaut $\frac{0{,}21}{1\,680\times0{,}0025}=\frac{0{,}21}{4{,}2}=0{,}05$. La proposition A est la moitié du bon résultat ; la proposition B oublie un facteur $10$ ; la proposition D correspond à un risque de $0{,}2$.

> **Conclusion.** La bonne réponse est la proposition C : « $1\,680$ ».`,
    r`**Étape 1 — Écrire le nouveau majorant.**
Le majorant initial est $\dfrac{\sigma^2}{n\delta^2}$. Après multiplication de $n$ par $4$ et de $\delta$ par $2$, il devient $\dfrac{\sigma^2}{(4n)\times(2\delta)^2}$.
**Étape 2 — Simplifier.**
$(2\delta)^2=4\delta^2$, donc le nouveau majorant vaut $\dfrac{\sigma^2}{4n\times4\delta^2}=\dfrac{1}{16}\times\dfrac{\sigma^2}{n\delta^2}$ : il est divisé par $16$, proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie l'effet du carré sur $\delta$ ; la proposition B ne tient compte que de $\delta$ ; la proposition C oublie l'effet de $n$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $16$ ».`,
    r`**Étape 1 — Calculer la variance p(1-p).**
Pour $p=\frac{1}{4}$, on a $p(1-p)=\frac{1}{4}\times\frac{3}{4}=\frac{3}{16}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
Avec $\delta=\frac{1}{4}$, $\delta^2=\frac{1}{16}$, donc $P\left(\lvert F_n-\frac{1}{4}\rvert\ge\frac{1}{4}\right)\le\dfrac{3/16}{n\times(1/16)}=\dfrac{3}{n}$.
**Étape 3 — Contrôler.**
Pour $n=3$, le majorant vaut $1$ ; pour $n=30$, $0{,}1$ ; pour $n=300$, $0{,}01$. La majoration tend bien vers $0$ quand $n$ augmente, ce qui illustre la convergence en probabilité de la fréquence vers $p$.

> **Conclusion.** On obtient $P\left(\lvert F_n-\frac{1}{4}\rvert\ge\frac{1}{4}\right)\le\boxed{\dfrac{3}{n}}$, soit [code]3/n[/code].`,
  ],
  "tle-concentration-moyenne-s3": [
    r`**Étape 1 — Écrire l'inégalité de concentration.**
Pour tout $\delta>0$, $P(\lvert M_n-\mu\rvert\ge\delta)\le\dfrac{\sigma^2}{n\delta^2}$.
**Étape 2 — Imposer la condition suffisante.**
Pour garantir que cette probabilité soit majorée par $\alpha$, il suffit que $\dfrac{\sigma^2}{n\delta^2}\le\alpha$. Tous les termes étant strictement positifs, cela équivaut à $n\ge\dfrac{\sigma^2}{\alpha\delta^2}$, proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie le carré de $\delta$ ; la proposition B utilise $\sigma$ au lieu de $\sigma^2$ ; la proposition D correspond seulement à la majoration universelle d'une proportion, avec $\sigma^2\le\frac{1}{4}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $n\ge\dfrac{\sigma^2}{\alpha\delta^2}$ ».`,
    r`**Étape 1 — Écrire la condition sur n.**
Ici $\sigma^2=9$, $\delta=0{,}3$ et $\alpha=0{,}05$. L'inégalité de concentration garantit $P(\lvert M_n-\mu\rvert\ge0{,}3)\le0{,}05$ dès que $\dfrac{9}{n\times0{,}3^2}\le0{,}05$.
**Étape 2 — Résoudre l'inéquation.**
Comme $0{,}3^2=0{,}09$, on obtient $\dfrac{9}{0{,}09n}=\dfrac{100}{n}\le0{,}05$, soit $n\ge\dfrac{100}{0{,}05}=2\,000$.
**Étape 3 — Contrôler.**
Pour $n=2\,000$, le majorant vaut $\frac{9}{2\,000\times0{,}09}=\frac{9}{180}=0{,}05$. Pour $n=1\,999$, il vaut $\frac{100}{1\,999}\approx0{,}05003>0{,}05$ : $2\,000$ est bien le plus petit entier convenable.

> **Conclusion.** Il faut au moins $n=\boxed{2000}$ observations.`,
    r`**Étape 1 — Appliquer la condition universelle.**
Pour une proportion inconnue, on utilise $n\ge\dfrac{1}{4\alpha\delta^2}$ avec $\alpha=0{,}05$ et $\delta=0{,}1$.
**Étape 2 — Calculer.**
$4\alpha\delta^2=4\times0{,}05\times0{,}1^2=0{,}2\times0{,}01=0{,}002$, donc $n\ge\dfrac{1}{0{,}002}=500$.
**Étape 3 — Contrôler.**
Pour $n=500$, la condition universelle donne le majorant $\frac{1}{4\times500\times0{,}01}=\frac{1}{20}=0{,}05$ : la garantie $P(\lvert F_n-p\rvert\ge0{,}1)\le0{,}05$ est bien assurée, quelle que soit la proportion $p$ inconnue.

> **Conclusion.** Il faut au moins $n=\boxed{500}$, donc la réponse est « 500 ».`,
    r`**Étape 1 — Écrire le second membre.**
La condition universelle est $n\ge\dfrac{1}{4\alpha\delta^2}$. Ici $\delta=0{,}1$ et $\alpha=a$.
**Étape 2 — Simplifier.**
$\delta^2=0{,}01$, donc $4\alpha\delta^2=4\times a\times0{,}01=0{,}04a$, et $\dfrac{1}{4\alpha\delta^2}=\dfrac{1}{0{,}04a}=\dfrac{25}{a}$.
**Étape 3 — Contrôler.**
Pour $a=0{,}05$, on obtient $\frac{25}{0{,}05}=500$, ce qui correspond au cas $\alpha=0{,}05$ et $\delta=0{,}1$. Pour $a=0{,}01$, le seuil monte à $2\,500$, ce qui est cohérent : un risque plus faible exige davantage d'observations.

> **Conclusion.** On obtient $n\ge\boxed{\dfrac{25}{a}}$, soit [code]25/a[/code].`,
    r`**Étape 1 — Rappeler la variance d'une variable de Bernoulli.**
Pour une variable de Bernoulli de paramètre $p$, la variance est $\sigma^2=p(1-p)$.
**Étape 2 — Majorer p(1-p).**
La fonction $p\mapsto p(1-p)$ est un trinôme du second degré, maximal en $p=\frac{1}{2}$ où il vaut $\frac{1}{4}$. Donc $p(1-p)\le\frac{1}{4}$ pour tout $p\in[0\,;\,1]$, avec égalité en $p=\frac{1}{2}$ : proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A renverse l'inégalité et donne une égalité fausse en $p=0$ ; la proposition C est fausse sauf en $p=\frac{1}{2}$ ; la proposition D est arbitraire. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $p(1-p)\le\dfrac{1}{4}$ pour tout $p\in[0\,;\,1]$, avec égalité en $p=\frac{1}{2}$ ».`,
    r`**Étape 1 — Calculer la variance d'une variable de Bernoulli.**
Pour $p=0{,}4$, on a $\sigma^2=p(1-p)=0{,}4\times0{,}6=0{,}24$.
**Étape 2 — Écrire la condition sur n.**
Avec $\delta=0{,}05$ et $\alpha=0{,}05$ : $\dfrac{0{,}24}{n\times0{,}05^2}\le0{,}05$, c'est-à-dire $\dfrac{0{,}24}{0{,}0025n}\le0{,}05$.
**Étape 3 — Résoudre et contrôler.**
Comme $\frac{0{,}24}{0{,}0025}=96$, on obtient $\dfrac{96}{n}\le0{,}05$, soit $n\ge\dfrac{96}{0{,}05}=1\,920$. Pour $n=1\,920$, le majorant vaut $\frac{96}{1\,920}=0{,}05$, ce qui convient.

> **Conclusion.** Il faut au moins $n=\boxed{1920}$ observations.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'inégalité de concentration donne $P(\lvert M_n-\mu\rvert\ge\delta)\le\frac{\sigma^2}{n\delta^2}$. Pour garantir que cette probabilité soit au plus $\alpha$, il suffit donc que $\frac{\sigma^2}{n\delta^2}\le\alpha$ : A est vraie. $n$ devant être un entier, le plus petit entier vérifiant cette inégalité convient : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour une proportion, $\sigma^2=p(1-p)\le\frac{1}{4}$, d'où $n\ge\frac{1}{4\alpha\delta^2}$ : C est vraie. Mais la condition est seulement suffisante : l'inégalité de Tchebychev peut être très grossière, donc D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire la condition universelle.**
Pour une proportion inconnue, $n\ge\dfrac{1}{4\alpha\delta^2}$, avec $\alpha=0{,}05$ et $\delta=d$.
**Étape 2 — Simplifier.**
$4\alpha\delta^2=4\times0{,}05\times d^2=0{,}2d^2$, donc $\dfrac{1}{4\alpha\delta^2}=\dfrac{1}{0{,}2d^2}=\dfrac{5}{d^2}$.
**Étape 3 — Contrôler.**
Pour $d=0{,}1$, on obtient $\frac{5}{0{,}01}=500$ ; pour $d=0{,}2$, on obtient $\frac{5}{0{,}04}=125$. Diviser la précision par $2$ multiplie bien le seuil par $4$, ce qui est cohérent avec la présence de $\delta^2$.

> **Conclusion.** On obtient $n\ge\boxed{\dfrac{5}{d^2}}$, soit [code]5/d^2[/code].`,
    r`**Étape 1 — Écrire la condition sur n.**
Pour le dé équilibré, $\sigma^2=\frac{35}{12}$. Avec $\delta=0{,}5$ et $\alpha=0{,}01$, il suffit que $\dfrac{35/12}{n\times0{,}5^2}\le0{,}01$.
**Étape 2 — Résoudre l'inéquation.**
Comme $0{,}5^2=0{,}25$ et $0{,}01\times0{,}25=0{,}0025$, on obtient $n\ge\dfrac{35/12}{0{,}0025}=\dfrac{35}{12}\times400=\dfrac{14\,000}{12}\approx1\,166{,}7$.
**Étape 3 — Prendre le plus petit entier et écarter les distracteurs.**
Le plus petit entier convenable est $1\,167$, proposition C. La proposition A est l'arrondi par défaut qui ne convient pas ($1-(0{,}5)^2$ mis à part, le majorant y dépasse $0{,}01$) ; la proposition B oublie un facteur $10$ ; la proposition D est arbitraire.

> **Conclusion.** La bonne réponse est la proposition C : « $1\,167$ ».`,
    r`**Étape 1 — Appliquer la condition universelle.**
Pour une proportion inconnue : $n\ge\dfrac{1}{4\alpha\delta^2}$ avec $\alpha=0{,}05$ et $\delta=0{,}02$.
**Étape 2 — Calculer.**
$\delta^2=0{,}0004$, donc $4\alpha\delta^2=4\times0{,}05\times0{,}0004=0{,}2\times0{,}0004=0{,}00008$.
**Étape 3 — Conclure et contrôler.**
$n\ge\dfrac{1}{0{,}00008}=12\,500$. Pour $n=12\,500$, le majorant universel vaut $\frac{1}{4\times12\,500\times0{,}0004}=\frac{1}{20}=0{,}05$. La garantie est valable pour toute proportion $p$, sans la connaître.

> **Conclusion.** Il faut au moins $n=\boxed{12500}$ observations.`,
    r`**Étape 1 — Écrire la condition sur n.**
Ici $\sigma^2=12$, $\delta=0{,}5$ et $\alpha=0{,}02$. Il suffit que $\dfrac{12}{n\times0{,}5^2}\le0{,}02$.
**Étape 2 — Résoudre.**
Comme $0{,}5^2=0{,}25$, on a $\dfrac{12}{0{,}25n}=\dfrac{48}{n}\le0{,}02$, donc $n\ge\dfrac{48}{0{,}02}=2\,400$.
**Étape 3 — Contrôler.**
Pour $n=2\,400$, le majorant vaut $\frac{48}{2\,400}=0{,}02$. Pour $n=2\,399$, il vaut $\frac{48}{2\,399}\approx0{,}02001>0{,}02$ : le seuil est bien $2\,400$.

> **Conclusion.** Il faut au moins $n=\boxed{2400}$, donc la réponse est « 2400 ».`,
    r`**Étape 1 — Vérifier la première proposition.**
$M_n=\frac{1}{n}(X_1+\cdots+X_n)$, donc $V(M_n)=\frac{1}{n^2}\times n\sigma^2=\frac{\sigma^2}{n}$ (sous indépendance) : A est vraie.
**Étape 2 — Vérifier les deux suivantes.**
$V(X+Y)=V(X)+V(Y)$ n'est vrai que si $X$ et $Y$ sont indépendantes : sans indépendance, $V(M_n)$ n'est pas $\frac{\sigma^2}{n}$, donc B est vraie. Une majoration de probabilité ne dit rien sur le fait que la variable soit constante : C est vraie.
**Étape 3 — Vérifier la dernière.**
Le majorant contient $\delta^2$ : diviser $\delta$ par $2$ divise le majorant par $4$, et il faut donc multiplier $n$ par $4$ pour conserver la même garantie, pas par $2$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Retrouver la condition de concentration.**
Pour $p=0{,}5$, $\sigma^2=p(1-p)=0{,}25$. La condition $n\ge\frac{\sigma^2}{\alpha\delta^2}$ donne $n\ge\frac{0{,}25}{0{,}05\times0{,}01}=\frac{0{,}25}{0{,}0005}=500$.
**Étape 2 — Distinguer suffisant et nécessaire.**
Cette condition garantit la conclusion, elle est donc suffisante. Mais l'inégalité de concentration provient de Tchebychev, qui majore très grossièrement la probabilité réelle : le calcul exact par la loi binomiale montre que la probabilité $P(\lvert F_n-0{,}5\rvert\ge0{,}1)$ est déjà inférieure à $0{,}05$ pour des valeurs de $n$ nettement plus petites que $500$. La condition n'est donc pas nécessaire : proposition D.
**Étape 3 — Écarter les distracteurs.**
Les propositions A, B et C sont fausses : la condition n'est ni nécessaire ni suffisante au sens de l'équivalence, et l'inégalité de concentration est valable pour tout $n\ge1$.

> **Conclusion.** La bonne réponse est la proposition D : « Elle est suffisante mais pas nécessaire : la loi binomiale exacte donne un seuil bien plus petit ».`,
    r`**Étape 1 — Écrire la condition sur n.**
Pour le dé équilibré, $\sigma^2=\frac{35}{12}$. Avec $\delta=0{,}25$ et $\alpha=0{,}01$, il suffit que $\dfrac{35/12}{n\times0{,}25^2}\le0{,}01$.
**Étape 2 — Résoudre l'inéquation.**
$0{,}25^2=0{,}0625$ et $0{,}01\times0{,}0625=0{,}000625$, donc $n\ge\dfrac{35/12}{0{,}000625}=\dfrac{35}{12}\times1\,600=\dfrac{56\,000}{12}\approx4\,666{,}7$.
**Étape 3 — Prendre le plus petit entier et contrôler.**
Le plus petit entier convenable est $n=4\,667$. Pour $n=4\,667$, le majorant vaut environ $0{,}009\,999<0{,}01$, tandis que pour $n=4\,666$ il vaut environ $0{,}010\,002>0{,}01$.

> **Conclusion.** Il faut au moins $n=\boxed{4667}$ lancers.`,
    r`**Étape 1 — Écrire le seuil.**
Le seuil est $\dfrac{\sigma^2}{\alpha\delta^2}$ avec $\sigma^2=3$, $\alpha=a$ et $\delta=0{,}5$.
**Étape 2 — Simplifier.**
$\delta^2=0{,}25$, donc $\alpha\delta^2=0{,}25a$ et $\dfrac{3}{0{,}25a}=\dfrac{12}{a}$.
**Étape 3 — Contrôler.**
Pour $a=0{,}05$, on obtient $\frac{12}{0{,}05}=240$, ce qui correspond à $\frac{3}{0{,}05\times0{,}25}=\frac{3}{0{,}0125}=240$. Pour $a=0{,}01$, le seuil vaut $1\,200$ : diminuer le risque augmente la taille nécessaire.

> **Conclusion.** On obtient $n\ge\boxed{\dfrac{12}{a}}$, soit [code]12/a[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le trinôme $p(1-p)$ atteint son maximum $\frac{1}{4}$ en $p=\frac{1}{2}$ : A est vraie. Si $p=\frac{1}{2}$, alors $\sigma^2=p(1-p)=\frac{1}{4}$ et la condition $n\ge\frac{1}{4\alpha\delta^2}$ est exactement $n\ge\frac{\sigma^2}{\alpha\delta^2}$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Si $n\ge\frac{\sigma^2}{\alpha\delta^2}$, alors $\frac{\sigma^2}{n\delta^2}\le\alpha$ et l'inégalité de concentration donne $P(\lvert M_n-\mu\rvert\ge\delta)\le\alpha$ : C est vraie. En revanche, atteindre l'égalité des majorants ne signifie pas que la probabilité exacte vaut $\alpha$ : elle est seulement majorée par $\alpha$, et généralement strictement inférieure. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire la condition universelle.**
Pour une proportion inconnue : $n\ge\dfrac{1}{4\alpha\delta^2}$ avec $\alpha=0{,}05$ et $\delta=0{,}01$.
**Étape 2 — Calculer.**
$\delta^2=0{,}0001$, donc $4\alpha\delta^2=4\times0{,}05\times0{,}0001=0{,}2\times0{,}0001=0{,}00002$.
**Étape 3 — Conclure et contrôler.**
$n\ge\dfrac{1}{0{,}00002}=50\,000$. Pour $n=50\,000$, le majorant universel vaut $\frac{1}{4\times50\,000\times0{,}0001}=\frac{1}{20}=0{,}05$. Obtenir une précision de $0{,}01$ sur une proportion inconnue exige donc au moins $50\,000$ observations avec cette méthode.

> **Conclusion.** Il faut au moins $n=\boxed{50000}$ observations.`,
    r`**Étape 1 — Écrire la condition sur n.**
Pour le dé équilibré, $\sigma^2=\frac{35}{12}$. Avec $\delta=0{,}2$ et $\alpha=0{,}05$, il suffit que $\dfrac{35/12}{n\times0{,}2^2}\le0{,}05$.
**Étape 2 — Résoudre l'inéquation.**
$0{,}2^2=0{,}04$ et $0{,}05\times0{,}04=0{,}002$, donc $n\ge\dfrac{35/12}{0{,}002}=\dfrac{35}{12}\times500=\dfrac{17\,500}{12}\approx1\,458{,}3$.
**Étape 3 — Prendre le plus petit entier et écarter les distracteurs.**
Le plus petit entier convenable est $1\,459$, proposition B. La proposition A est l'arrondi par défaut qui ne garantit pas la majoration ; la proposition C double le seuil ; la proposition D correspond à $\delta=0{,}5$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1\,459$ ».`,
    r`**Étape 1 — Rappeler l'origine de la condition.**
L'inégalité de concentration est un cas particulier de l'inégalité de Bienaymé-Tchebychev : $P(\lvert M_n-\mu\rvert\ge\delta)\le\frac{V(M_n)}{\delta^2}=\frac{\sigma^2}{n\delta^2}$.
**Étape 2 — Expliquer la grossièreté de la majoration.**
Cette inégalité est valable pour toute loi de variance $\sigma^2$ et ne tient compte que de la variance : elle majore donc très largement la probabilité réelle dans la plupart des cas. Pour $p=0{,}5$ et $\delta=0{,}1$, la probabilité exacte calculée par la loi binomiale est déjà inférieure à $0{,}05$ pour des valeurs de $n$ bien plus petites que $500$. La condition de concentration est donc suffisante mais pas nécessaire : proposition A.
**Étape 3 — Écarter les distracteurs.**
L'inégalité de concentration est vraie pour tout $n\ge1$ (B fausse), la loi binomiale s'applique parfaitement à une fréquence (C fausse) et la condition universelle n'est pas nécessaire (D fausse).

> **Conclusion.** La bonne réponse est la proposition A : « Parce que l'inégalité de Tchebychev majore grossièrement la probabilité réelle, si bien que le seuil exact est plus petit ».`,
    r`**Étape 1 — Écrire le second membre.**
La condition universelle est $n\ge\dfrac{1}{4\alpha\delta^2}$. Ici $\delta=0{,}05$ et $\alpha=a$.
**Étape 2 — Simplifier.**
$\delta^2=0{,}0025$, donc $4\alpha\delta^2=4\times a\times0{,}0025=0{,}01a$, et $\dfrac{1}{4\alpha\delta^2}=\dfrac{1}{0{,}01a}=\dfrac{100}{a}$.
**Étape 3 — Contrôler.**
Pour $a=0{,}05$, on obtient $\frac{100}{0{,}05}=2\,000$, ce qui correspond à $\frac{1}{4\times0{,}05\times0{,}0025}=\frac{1}{0{,}0005}=2\,000$. Pour $a=0{,}01$, le seuil passe à $10\,000$.

> **Conclusion.** On obtient $n\ge\boxed{\dfrac{100}{a}}$, soit [code]100/a[/code].`,
  ],
  "tle-probabilites-p7-s0": [
    r`**Étape 1 — Exprimer $X_n$.** 
On a $X_n\sim\mathcal B(n\,;\,p)$, donc $E(X_n)=np$.

**Étape 2 — Utiliser la linéarité de l'espérance.** 
Comme $F_n=\frac{1}{n}X_n$ :
$$E(F_n)=E\left(\frac{X_n}{n}\right)=\frac{1}{n}E(X_n)=\frac{np}{n}=p.$$

**Étape 3 — Conclure.** 
La fréquence $F_n$ est une variable aléatoire d'espérance $p$ : elle est « centrée » autour de la proportion théorique. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $p$ ».`,
    r`**Étape 1 — Reconnaître la loi.** 
$X_n$ suit la loi binomiale de paramètres $n=100$ et $p=0{,}3$.

**Étape 2 — Appliquer la formule de l'espérance.** 
Pour $X_n\sim\mathcal B(n\,;\,p)$ :
$$E(X_n)=np=100\times0{,}3=30.$$

**Étape 3 — Interpréter.** 
En répétant l'expérience $100$ fois, on attend en moyenne $30$ succès. La fréquence moyenne correspondante vaut $\frac{30}{100}=0{,}3=p$.

> **Conclusion.** On a $E(X_n)=\boxed{30}$.`,
    r`**Étape 1 — Utiliser les propriétés de la variance.** 
Pour $F_n=\frac{1}{n}X_n$, la variance est multipliée par $\left(\frac1n\right)^2$ :
$$V(F_n)=V\left(\frac{X_n}{n}\right)=\frac{1}{n^2}V(X_n).$$

**Étape 2 — Remplacer $V(X_n)$.** 
Comme $X_n\sim\mathcal B(n\,;\,p)$, on a $V(X_n)=np(1-p)$. Donc :
$$V(F_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}.$$

**Étape 3 — Conclure.** 
La formule annoncée est exacte : $V(F_n)=\frac{p(1-p)}{n}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la variance de $F_n$.** 
On a $p=0{,}5$ et $n=400$, donc :
$$V(F_n)=\frac{p(1-p)}{n}=\frac{0{,}5\times0{,}5}{400}=\frac{0{,}25}{400}=0{,}000625.$$

**Étape 2 — Prendre la racine carrée.** 
$$\sigma(F_n)=\sqrt{0{,}000625}=0{,}025.$$

**Étape 3 — Vérifier.** 
On pouvait aussi écrire $\sigma(F_n)=\frac{\sqrt{0{,}25}}{\sqrt{400}}=\frac{0{,}5}{20}=0{,}025$. Le résultat est confirmé.

> **Conclusion.** On a $\sigma(F_n)=\boxed{0.025}$.`,
    r`**Étape 1 — Rappeler la loi.** 
Si $X_n\sim\mathcal B(n\,;\,p)$, alors $X_n$ est la somme de $n$ variables de Bernoulli indépendantes de paramètre $p$.

**Étape 2 — Variance.** 
La variance d'une somme de variables indépendantes est la somme des variances, donc :
$$V(X_n)=np(1-p).$$

**Étape 3 — Conclure.** 
La proposition C est correcte. L'erreur $n^2p(1-p)$ confond variance de $X_n$ et variance de $F_n=\frac{X_n}{n}$, qui vaut $\frac{p(1-p)}{n}$.

> **Conclusion.** La bonne réponse est la proposition C : « $np(1-p)$ ».`,
    r`**Étape 1 — Calculer $p(1-p)$.** 
Avec $p=0{,}4$ :
$$p(1-p)=0{,}4\times0{,}6=0{,}24.$$

**Étape 2 — Diviser par $n$.** 
$$V(F_n)=\frac{0{,}24}{250}=0{,}00096.$$

**Étape 3 — Prendre la racine et arrondir.** 
$$\sigma(F_n)=\sqrt{0{,}00096}\approx0{,}030984.$$
À $10^{-3}$ près, on obtient $0{,}031$. On vérifie que $\sigma(F_n)$ est bien de l'ordre de $\frac{1}{\sqrt n}$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.031}$.`,
    r`**Étape 1 — Utiliser la variance de $X_n$.** 
On sait que $V(X_n)=np(1-p)$ pour $X_n\sim\mathcal B(n\,;\,p)$.

**Étape 2 — Passer à $F_n$.** 
Comme $F_n=\frac{X_n}{n}$, on a :
$$V(F_n)=V\left(\frac{X_n}{n}\right)=\frac{1}{n^2}V(X_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}.$$

**Étape 3 — Conclure.** 
La proposition A est correcte. La proposition B est l'erreur classique consistant à oublier de diviser par $n^2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{p(1-p)}{n}$ ».`,
    r`**Étape 1 — Calculer $p(1-p)$.** 
Avec $p=0{,}62$ :
$$p(1-p)=0{,}62\times0{,}38=0{,}2356.$$

**Étape 2 — Diviser par $n$.** 
$$V(F_n)=\frac{p(1-p)}{n}=\frac{0{,}2356}{500}=0{,}0004712.$$

**Étape 3 — Vérifier.** 
On peut aussi calculer $V(X_n)=500\times0{,}2356=117{,}8$, puis diviser par $500^2=250\,000$ : $\frac{117{,}8}{250\,000}=0{,}0004712$. Le résultat est confirmé.

> **Conclusion.** On a $V(F_n)=\boxed{0.0004712}$.`,
    r`**Étape 1 — Calculer $V(F_n)$.** 
On a $V(F_n)=\frac{p(1-p)}{n}$ avec $p=\frac14$, donc $p(1-p)=\frac14\times\frac34=\frac3{16}$.

**Étape 2 — Prendre la racine carrée.** 
L'écart type est la racine carrée de la variance :
$$\sigma(F_n)=\sqrt{\frac{3/16}{n}}=\sqrt{\frac{3}{16n}}.$$

**Étape 3 — Écrire l'expression.** 
On peut aussi écrire $\sigma(F_n)=\frac{\sqrt3}{4\sqrt n}$. La forme attendue en écriture machine, avec $n$ comme variable, est $sqrt(3/(16*n))$.

> **Conclusion.** L'expression est $\boxed{\sqrt{\dfrac{3}{16n}}}$, soit $sqrt(3/(16*n))$.`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $E(F_n)=\frac1nE(X_n)=\frac{np}{n}=p$. A est vraie.
- B : $V(F_n)=\frac{1}{n^2}V(X_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$. B est vraie.

**Étape 2 — Vérifier C.** 
$X_n$ est un nombre de succès compris entre $0$ et $n$, donc $0\le X_n\le n$ et en divisant par $n>0$ : $0\le F_n\le1$. C est vraie.

**Étape 3 — Éliminer D.** 
On a $V(2F_n)=2^2V(F_n)=4V(F_n)$, et non $2V(F_n)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(F_n)=p$. », la proposition B : « $V(F_n)=\dfrac{p(1-p)}{n}$. » et la proposition C : « $0\le F_n\le1$. ».`,
    r`**Étape 1 — Calculer $p(1-p)$.** 
Avec $p=0{,}2$ :
$$p(1-p)=0{,}2\times0{,}8=0{,}16.$$

**Étape 2 — Diviser par $n$ et prendre la racine.** 
$$V(F_n)=\frac{0{,}16}{100}=0{,}0016,\qquad \sigma(F_n)=\sqrt{0{,}0016}=0{,}04.$$

**Étape 3 — Conclure.** 
La proposition B est correcte. On peut vérifier que $\sigma(X_n)=\sqrt{100\times0{,}16}=4$ et que $\sigma(F_n)=\frac{\sigma(X_n)}{n}=\frac{4}{100}=0{,}04$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}04$ ».`,
    r`**Étape 1 — Calculer $p(1-p)$.** 
Pour $p=0{,}5$ : $p(1-p)=0{,}25$.

**Étape 2 — Diviser par $n$.** 
$$V(F_n)=\frac{0{,}25}{10\,000}=0{,}000025.$$

**Étape 3 — Prendre la racine carrée.** 
$$\sigma(F_n)=\sqrt{0{,}000025}=0{,}005.$$
On pouvait aussi écrire $\sigma(F_n)=\frac{0{,}5}{\sqrt{10\,000}}=\frac{0{,}5}{100}=0{,}005$. C'est la valeur citée dans le cours pour $10\,000$ lancers.

> **Conclusion.** On a $\sigma(F_n)=\boxed{0.005}$.`,
    r`**Étape 1 — Retrouver $n$.** 
On a $E(X_n)=np$, donc :
$$n=\frac{E(X_n)}{p}=\frac{12}{0{,}3}=40.$$

**Étape 2 — Calculer $V(X_n)$.** 
Pour $X_n\sim\mathcal B(40\,;\,0{,}3)$ :
$$V(X_n)=np(1-p)=40\times0{,}3\times0{,}7=40\times0{,}21=8{,}4.$$

**Étape 3 — Vérifier.** 
On peut aussi écrire $V(X_n)=E(X_n)\times(1-p)=12\times0{,}7=8{,}4$. Le résultat est cohérent : la variance est bien inférieure à l'espérance, ce qui est normal car $1-p=0{,}7<1$ et $n=40$ limite l'étendue des valeurs prises par $X_n$.

> **Conclusion.** On a $V(X_n)=\boxed{8.4}$.`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $E(F_n)=p=0{,}5$. A est vraie.
- B : $\sigma(F_n)=\sqrt{\frac{0{,}25}{100}}=\sqrt{0{,}0025}=0{,}05$. B est vraie.

**Étape 2 — Vérifier C.** 
$V(X_n)=np(1-p)=100\times0{,}5\times0{,}5=25$. C est vraie.

**Étape 3 — Éliminer D.** 
On a $\sigma(X_n)=\sqrt{V(X_n)}=\sqrt{25}=5$, et non $25$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(F_n)=0{,}5$. », la proposition B : « $\sigma(F_n)=0{,}05$. » et la proposition C : « $V(X_n)=25$. ».`,
    r`**Étape 1 — Écrire $\sigma(F_n)$.** 
On a $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$.

**Étape 2 — Remplacer $n$ par $4n$.** 
$$\sigma_{4n}=\sqrt{\frac{p(1-p)}{4n}}=\frac{1}{\sqrt4}\sqrt{\frac{p(1-p)}{n}}=\frac12\sigma(F_n).$$

**Étape 3 — Conclure.** 
L'écart type est donc divisé par $2$. La proposition A est correcte. Le rayon de l'intervalle de fluctuation, qui est proportionnel à $\sigma(F_n)$, est lui aussi divisé par $2$. Autrement dit, pour rendre l'intervalle deux fois plus précis, il faut quatre fois plus d'observations.

> **Conclusion.** La bonne réponse est la proposition A : « divisé par $2$ ».`,
    r`**Étape 1 — Écrire l'équation.** 
On a $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$ avec $p=0{,}5$, donc :
$$\sqrt{\frac{0{,}25}{n}}=0{,}02.$$

**Étape 2 — Élever au carré.** 
$$\frac{0{,}25}{n}=0{,}0004,$$
donc :
$$n=\frac{0{,}25}{0{,}0004}=625.$$

**Étape 3 — Vérifier.** 
Pour $n=625$ : $\sigma(F_n)=\frac{0{,}5}{\sqrt{625}}=\frac{0{,}5}{25}=0{,}02$. Le résultat est confirmé. Comme $n$ doit être un entier, on vérifie que $625=25^2$ est bien un carré parfait, ce qui rend le calcul de $\sqrt n$ immédiat.

> **Conclusion.** On a $n=\boxed{625}$.`,
    r`**Étape 1 — Exprimer $V(F_n)$.** 
On a $V(F_n)=\frac{1}{n}p(1-p)$ pour $p\in\,]0\,;\,1[$.

**Étape 2 — Étudier la fonction $p\mapsto p(1-p)$.** 
La fonction $p\mapsto p-p^2$ a pour dérivée $1-2p$, qui s'annule en $p=\frac12$. Elle est croissante sur $[0\,;\,\frac12]$ et décroissante sur $[\frac12\,;\,1]$, donc elle atteint son maximum en $p=\frac12$.

**Étape 3 — Conclure.** 
La variance $V(F_n)$ est donc maximale pour $p=\frac12$, où elle vaut $\frac{1}{4n}$. La proposition B est correcte : c'est le cas où l'incertitude sur la fréquence est la plus grande, car la situation est la plus « incertaine » avec autant de chances de succès que d'échec.

> **Conclusion.** La bonne réponse est la proposition B : « $p=\dfrac12$ ».`,
    r`**Étape 1 — Calculer $p(1-p)$.** 
Pour $p=\frac13$ :
$$p(1-p)=\frac13\times\frac23=\frac29.$$

**Étape 2 — Diviser par $n=144$.** 
$$V(F_n)=\frac{2/9}{144}=\frac{2}{1296}=\frac{1}{648}.$$

**Étape 3 — Prendre la racine et arrondir.** 
$$\sigma(F_n)=\frac{1}{\sqrt{648}}\approx0{,}039284.$$
À $10^{-3}$ près, on obtient $0{,}039$. Le calcul direct $p(1-p)=\frac29$ puis $V(F_n)=\frac{1}{648}$ montre que l'écart type est de l'ordre de $0{,}04$, ce qui reste petit pour un échantillon de $144$ observations.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.039}$.`,
    r`**Étape 1 — Vérifier A.** 
Pour $X_n\sim\mathcal B(n\,;\,p)$, $E(X_n)=np$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : $V(X_n)=np(1-p)$, donc $\sigma(X_n)=\sqrt{np(1-p)}$. B est vraie.
- C : $X_n$ compte les succès, donc prend les valeurs $0,1,\dots,n$ ; en divisant par $n$, $F_n$ prend les valeurs $\frac{k}{n}$ pour $k=0,\dots,n$. C est vraie.

**Étape 3 — Éliminer D.** 
On a $V(F_n)=\frac{1}{n^2}V(X_n)=\frac{V(X_n)}{n^2}$, et non $nV(X_n)$. D est fausse. En résumé, $F_n$ est obtenue en divisant $X_n$ par $n$ : son espérance est divisée par $n$ et sa variance par $n^2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X_n)=np$. », la proposition B : « $\sigma(X_n)=\sqrt{np(1-p)}$. » et la proposition C : « $F_n$ prend ses valeurs dans $\left\{0\,;\,\dfrac1n\,;\,\dots\,;\,1\right\}$. ».`,
    r`**Étape 1 — Calculer $V(X_n)$.** 
Pour $n=100$ et $p=0{,}3$ :
$$V(X_n)=np(1-p)=100\times0{,}3\times0{,}7=21.$$

**Étape 2 — Prendre la racine carrée.** 
$$\sigma(X_n)=\sqrt{21}\approx4{,}583.$$

**Étape 3 — Conclure.** 
La proposition A est correcte. On peut vérifier que $\sigma(F_n)=\frac{\sigma(X_n)}{100}\approx0{,}0458$, cohérent avec $\sqrt{\frac{0{,}21}{100}}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{21}$ ».`,
  ],
  "tle-probabilites-p7-s1": [
    r`**Étape 1 — Lire l'événement considéré.** 
L'événement $\{\lvert F_n-p\rvert\ge\varepsilon\}$ signifie que la fréquence observée $F_n$ s'écarte de la probabilité $p$ d'au moins $\varepsilon$.

**Étape 2 — Interpréter la limite.** 
La loi des grands nombres affirme que, pour tout $\varepsilon>0$ fixé, la probabilité de cet événement tend vers $0$ quand $n$ tend vers $+\infty$. Autrement dit, $P(\lvert F_n-p\rvert<\varepsilon)$ tend vers $1$.

**Étape 3 — Éliminer les autres lectures.** 
Elle ne dit pas que $F_n$ est exactement égale à $p$, ni que $F_n$ prend toujours la valeur $p$. Elle exprime une stabilisation en probabilité de la fréquence autour de $p$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « La probabilité que $F_n$ s'écarte de $p$ de plus de $\varepsilon$ tend vers $0$. ».`,
    r`**Étape 1 — Identifier les paramètres.** 
On a $n=10\,000$ lancers indépendants et $p=\frac12$ pour une pièce équilibrée. La fréquence $F_n$ vérifie :
$$V(F_n)=\frac{p(1-p)}{n}=\frac{\frac12\times\frac12}{10\,000}.$$

**Étape 2 — Calculer la variance.** 
$$V(F_n)=\frac{0{,}25}{10\,000}=0{,}000025.$$

**Étape 3 — Prendre la racine carrée.** 
$$\sigma(F_n)=\sqrt{0{,}000025}=0{,}005.$$
On pouvait aussi écrire $\sigma(F_n)=\frac{0{,}5}{\sqrt{10\,000}}=\frac{0{,}5}{100}=0{,}005$. Ainsi, sur $10\,000$ lancers, la fréquence observée est très probablement proche de $0{,}5$.

> **Conclusion.** On a $\sigma(F_n)=\boxed{0.005}$.`,
    r`**Étape 1 — Distinguer valeur exacte et probabilité.** 
La loi des grands nombres est un énoncé de probabilités : elle décrit la probabilité que $F_n$ s'écarte de $p$ de plus de $\varepsilon$. Elle ne dit jamais que $F_n$ est obligatoirement égale à $p$.

**Étape 2 — Justifier par un exemple.** 
Pour $n$ grand et $p=0{,}5$, il reste parfaitement possible d'obtenir $F_n=0{,}51$ ou $F_n=0{,}49$ : ces valeurs sont proches de $p$ sans être égales à $p$. La loi affirme seulement que la probabilité d'un grand écart tend vers $0$.

**Étape 3 — Conclure.** 
L'affirmation « $F_n$ est égale à $p$ exactement pour tout $n$ assez grand » est donc fausse. La réponse est « faux ».

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Appliquer la loi des grands nombres.** 
Pour tout réel $\varepsilon>0$, on a :
$$\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert\ge\varepsilon\big)=0.$$

**Étape 2 — Remplacer $\varepsilon$ par $0{,}1$.** 
Ici $\varepsilon=0{,}1>0$, donc :
$$\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert\ge0{,}1\big)=0.$$

**Étape 3 — Conclure.** 
La probabilité de s'écarter de $p$ de plus de $0{,}1$ devient négligeable quand le nombre d'expériences devient grand. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Écrire la variance de $F_n$.** 
Pour $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$ :
$$V(F_n)=\frac{p(1-p)}{n}=\frac{0{,}2\times0{,}8}{100}.$$

**Étape 2 — Calculer.** 
$$V(F_n)=\frac{0{,}16}{100}=0{,}0016.$$

**Étape 3 — Prendre la racine carrée.** 
$$\sigma(F_n)=\sqrt{0{,}0016}=0{,}04.$$
On peut vérifier que $\sigma(X_n)=\sqrt{100\times0{,}16}=4$, puis diviser par $n=100$ pour obtenir $0{,}04$.

> **Conclusion.** On a $\sigma(F_n)=\boxed{0.04}$.`,
    r`**Étape 1 — Utiliser l'événement contraire.** 
Les événements $\{\lvert F_n-p\rvert\ge0{,}05\}$ et $\{\lvert F_n-p\rvert<0{,}05\}$ sont contraires. Donc :
$$P\big(\lvert F_n-p\rvert<0{,}05\big)=1-P\big(\lvert F_n-p\rvert\ge0{,}05\big).$$

**Étape 2 — Passer à la limite.** 
Comme $P(\lvert F_n-p\rvert\ge0{,}05)$ tend vers $0$ par la loi des grands nombres, on obtient :
$$\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert<0{,}05\big)=1-0=1.$$

**Étape 3 — Conclure.** 
La probabilité d'être à moins de $0{,}05$ de $p$ tend vers $1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Calculer $p(1-p)$.** 
Avec $p=0{,}5$ :
$$p(1-p)=0{,}5\times0{,}5=0{,}25.$$

**Étape 2 — Diviser par $n=2500$.** 
$$V(F_n)=\frac{0{,}25}{2500}=0{,}0001.$$

**Étape 3 — Prendre la racine carrée.** 
$$\sigma(F_n)=\sqrt{0{,}0001}=0{,}01.$$
On vérifie aussi que $\sigma(F_n)=\frac{0{,}5}{\sqrt{2500}}=\frac{0{,}5}{50}=0{,}01$. L'écart type diminue bien quand la taille de l'échantillon augmente.

> **Conclusion.** On a $\sigma(F_n)=\boxed{0.01}$.`,
    r`**Étape 1 — Vérifier A.** 
L'énoncé même de la loi des grands nombres donne, pour tout $\varepsilon>0$, $\lim_{n\to+\infty}P(\lvert F_n-p\rvert\ge\varepsilon)=0$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : l'événement $\{\lvert F_n-p\rvert<\varepsilon\}$ est le contraire de $\{\lvert F_n-p\rvert\ge\varepsilon\}$, donc sa probabilité tend vers $1-0=1$. B est vraie.
- C : la convergence en probabilité de $F_n$ vers $p$ signifie exactement que $P(\lvert F_n-p\rvert\ge\varepsilon)\to0$ pour tout $\varepsilon>0$. C est vraie.

**Étape 3 — Éliminer D.** 
La loi ne donne aucune certitude sur un échantillon particulier : pour $n$ grand, il reste une probabilité non nulle de sortir de l'intervalle, même si elle devient très petite. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $\varepsilon>0$, $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert\ge\varepsilon\big)=0$. », la proposition B : « Pour tout $\varepsilon>0$, $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert<\varepsilon\big)=1$. » et la proposition C : « La suite $(F_n)$ converge en probabilité vers $p$. ».`,
    r`**Étape 1 — Exprimer la variance.** 
Pour tout $n\ge1$, on a :
$$V(F_n)=\frac{p(1-p)}{n}.$$

**Étape 2 — Étudier la limite.** 
Le numérateur $p(1-p)$ est une constante réelle indépendante de $n$, tandis que le dénominateur $n$ tend vers $+\infty$. Donc :
$$\lim_{n\to+\infty}\frac{p(1-p)}{n}=0.$$

**Étape 3 — Conclure.** 
La variance de $F_n$ tend vers $0$, ce qui traduit la concentration de la fréquence autour de $p$. On peut remarquer que $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$ tend aussi vers $0$.

> **Conclusion.** La limite vaut $\boxed{0}$.`,
    r`**Étape 1 — Écrire l'événement contraire.** 
Pour $\varepsilon=0{,}01$ :
$$P\big(\lvert F_n-p\rvert<0{,}01\big)=1-P\big(\lvert F_n-p\rvert\ge0{,}01\big).$$

**Étape 2 — Appliquer la loi des grands nombres.** 
Comme $0{,}01>0$, le second terme tend vers $0$ quand $n\to+\infty$. Donc :
$$\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert<0{,}01\big)=1.$$

**Étape 3 — Conclure.** 
La probabilité d'observer une fréquence dans $]p-0{,}01\,;\,p+0{,}01[$ tend vers $1$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Appliquer l'inégalité de Bienaymé–Tchebychev.** 
Pour la variable $F_n$, d'espérance $p$ et de variance $\frac{p(1-p)}{n}$, on a pour tout $\varepsilon>0$ :
$$P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\frac{V(F_n)}{\varepsilon^2}=\frac{p(1-p)}{n\varepsilon^2}.$$

**Étape 2 — Remplacer les valeurs.** 
Avec $n=1000$, $p=0{,}3$ et $\varepsilon=0{,}05$ :
$$\frac{p(1-p)}{n\varepsilon^2}=\frac{0{,}3\times0{,}7}{1000\times0{,}05^2}.$$

**Étape 3 — Calculer.** 
$$0{,}3\times0{,}7=0{,}21,\qquad 1000\times0{,}0025=2{,}5,$$
donc :
$$\frac{0{,}21}{2{,}5}=0{,}084.$$
Ainsi $P(\lvert F_n-0{,}3\rvert\ge0{,}05)\le0{,}084$.

> **Conclusion.** Le majorant vaut $\boxed{0.084}$.`,
    r`**Étape 1 — Écrire la majoration.** 
Par l'inégalité de Bienaymé–Tchebychev :
$$P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\frac{p(1-p)}{n\varepsilon^2}.$$

**Étape 2 — Remplacer $n=500$, $p=0{,}4$ et $\varepsilon=0{,}1$.** 
$$p(1-p)=0{,}4\times0{,}6=0{,}24,$$
et :
$$\frac{0{,}24}{500\times0{,}1^2}=\frac{0{,}24}{500\times0{,}01}=\frac{0{,}24}{5}.$$

**Étape 3 — Calculer et conclure.** 
$$\frac{0{,}24}{5}=0{,}048.$$
La proposition A est correcte. On remarque que le majorant est bien un nombre positif inférieur à $1$, ce qui est cohérent avec une probabilité.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}048$ ».`,
    r`**Étape 1 — Vérifier A.** 
L'inégalité de Bienaymé–Tchebychev appliquée à $F_n$, d'espérance $p$ et de variance $\frac{p(1-p)}{n}$, donne :
$$P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\frac{p(1-p)}{n\varepsilon^2}.$$
A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : $p(1-p)=\frac14-\left(p-\frac12\right)^2\le\frac14$ pour tout $p\in[0\,;\,1]$. B est vraie.
- C : en combinant A et B, on obtient $P(\lvert F_n-p\rvert\ge\varepsilon)\le\frac{1}{4n\varepsilon^2}$. C est vraie.

**Étape 3 — Éliminer D.** 
La majoration tend vers $0$ quand $n\to+\infty$, mais elle n'est jamais nulle pour $n$ fini : elle ne permet pas d'affirmer que la probabilité est exactement nulle. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $\varepsilon>0$, $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\dfrac{p(1-p)}{n\varepsilon^2}$. », la proposition B : « Pour tout $p\in[0\,;\,1]$, $p(1-p)\le\dfrac14$. » et la proposition C : « Pour tout $\varepsilon>0$, $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\dfrac{1}{4n\varepsilon^2}$. ».`,
    r`**Étape 1 — Écrire l'inégalité à satisfaire.** 
On veut :
$$P\big(\lvert F_n-p\rvert\ge0{,}1\big)\le0{,}05$$
pour toute valeur de $p$. On utilise la majoration universelle :
$$P\big(\lvert F_n-p\rvert\ge0{,}1\big)\le\frac{1}{4n\times0{,}1^2}.$$

**Étape 2 — Résoudre l'inégalité.** 
Il suffit que :
$$\frac{1}{4n\times0{,}01}\le0{,}05,$$
c'est-à-dire :
$$\frac{1}{0{,}04n}\le0{,}05.$$
En passant à l'inverse (les deux membres sont positifs) :
$$0{,}04n\ge\frac{1}{0{,}05}=20,$$
donc :
$$n\ge\frac{20}{0{,}04}=500.$$

**Étape 3 — Conclure.** 
Le plus petit entier convenable est $n=500$. Pour $n=500$, la majoration vaut exactement $0{,}05$.

> **Conclusion.** On a $n=\boxed{500}$.`,
    r`**Étape 1 — Vérifier A et B.** 
- A : la loi des grands nombres est bien un énoncé sur la probabilité d'un écart entre $F_n$ et $p$. A est vraie.
- B : c'est exactement la loi des grands nombres avec $\varepsilon=0{,}05$. B est vraie.

**Étape 2 — Vérifier D.** 
Pour tout $\varepsilon>0$, $P(\lvert F_n-p\rvert<\varepsilon)=1-P(\lvert F_n-p\rvert\ge\varepsilon)$ tend vers $1$. D est vraie.

**Étape 3 — Éliminer C.** 
La loi des grands nombres ne fournit pas de certitude : elle dit seulement que la probabilité de sortir de $[p-\varepsilon\,;\,p+\varepsilon]$ tend vers $0$. Pour un $n$ fini, un écart reste possible. C est donc l'affirmation fausse.

> **Conclusion.** La bonne réponse est la proposition C : « La loi des grands nombres permet d'affirmer que $F_n\in[p-\varepsilon\,;\,p+\varepsilon]$ pour tout $n$ grand, avec certitude. ».`,
    r`**Étape 1 — Écrire la condition.** 
On veut $P(\lvert F_n-p\rvert\ge0{,}05)\le0{,}01$ pour tout $p$. La majoration universelle donne :
$$P\big(\lvert F_n-p\rvert\ge0{,}05\big)\le\frac{1}{4n\times0{,}05^2}.$$

**Étape 2 — Résoudre.** 
Or $0{,}05^2=0{,}0025$, donc :
$$\frac{1}{4n\times0{,}0025}=\frac{1}{0{,}01n}.$$
Il suffit que $\frac{1}{0{,}01n}\le0{,}01$, soit $0{,}01n\ge100$, c'est-à-dire :
$$n\ge\frac{100}{0{,}01}=10\,000.$$

**Étape 3 — Conclure.** 
Le plus petit entier qui garantit la majoration est $n=10\,000$. Pour cette valeur, $\frac{1}{4\times10\,000\times0{,}0025}=0{,}01$.

> **Conclusion.** On a $n=\boxed{10000}$.`,
    r`**Étape 1 — Appliquer Tchebychev.** 
Pour $n=10\,000$, $p=0{,}5$ et $\varepsilon=0{,}01$ :
$$P\big(\lvert F_n-0{,}5\rvert\ge0{,}01\big)\le\frac{p(1-p)}{n\varepsilon^2}.$$

**Étape 2 — Calculer le quotient.** 
Le numérateur vaut $0{,}5\times0{,}5=0{,}25$ et le dénominateur vaut :
$$10\,000\times0{,}01^2=10\,000\times0{,}0001=1.$$

**Étape 3 — Conclure.** 
Le majorant est donc $\frac{0{,}25}{1}=0{,}25$. La proposition A est correcte. Ce majorant est assez grossier : il ne dit pas que la probabilité vaut $0{,}25$, seulement qu'elle ne la dépasse pas.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}25$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
- A : si une suite $a_n$ tend vers $0$, alors pour tout $\varepsilon>0$ il existe $N$ tel que $a_n\le\varepsilon$ pour $n\ge N$. En posant $a_n=P(\lvert F_n-p\rvert\ge\varepsilon)$, on obtient A. A est vraie.
- B : c'est la définition de la loi des grands nombres. B est vraie.

**Étape 2 — Éliminer C.** 
C échange l'ordre des quantificateurs : elle affirme l'existence d'un $N$ commun à tous les $\varepsilon>0$, ce qui imposerait une probabilité nulle d'écart non nul, et donc $F_n=p$ presque sûrement pour $n\ge N$. Ce n'est pas ce qu'affirme la loi. C est fausse.

**Étape 3 — Vérifier D.** 
La loi des grands nombres est une convergence en probabilité : elle ne garantit pas que, pour une expérience donnée, la suite des fréquences converge au sens habituel. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $\varepsilon>0$, il existe un entier $N$ tel que, pour tout $n\ge N$, $P\big(\lvert F_n-p\rvert\ge\varepsilon\big)\le\varepsilon$. », la proposition B : « Pour tout $\varepsilon>0$, $\displaystyle\lim_{n\to+\infty}P\big(\lvert F_n-p\rvert\ge\varepsilon\big)=0$. » et la proposition D : « La convergence obtenue est une convergence en probabilité, et non une convergence certaine de chaque suite d'observations. ».`,
    r`**Étape 1 — Écrire la majoration.** 
Pour $p=0{,}4$ et $\varepsilon=0{,}02$ :
$$P\big(\lvert F_n-0{,}4\rvert\ge0{,}02\big)\le\frac{0{,}4\times0{,}6}{n\times0{,}02^2}.$$

**Étape 2 — Simplifier.** 
Le numérateur vaut $0{,}24$ et $0{,}02^2=0{,}0004$, donc :
$$\frac{0{,}24}{0{,}0004n}=\frac{600}{n}.$$
Il suffit que $\frac{600}{n}\le0{,}05$, c'est-à-dire :
$$n\ge\frac{600}{0{,}05}=12\,000.$$

**Étape 3 — Conclure.** 
Le plus petit entier convenable est $n=12\,000$. Vérifions : $\frac{0{,}24}{12\,000\times0{,}0004}=\frac{0{,}24}{4{,}8}=0{,}05$.

> **Conclusion.** On a $n=\boxed{12000}$.`,
    r`**Étape 1 — Prendre la majoration indépendante de $p$.** 
Pour toute valeur de $p$, on a $p(1-p)\le\frac14$, donc :
$$P\big(\lvert F_n-p\rvert\ge0{,}02\big)\le\frac{1}{4n\times0{,}02^2}.$$

**Étape 2 — Résoudre l'inégalité.** 
On veut $\frac{1}{4n\times0{,}0004}\le0{,}05$, soit :
$$\frac{1}{0{,}0016n}\le0{,}05.$$
Ainsi $0{,}0016n\ge20$, donc :
$$n\ge\frac{20}{0{,}0016}=12\,500.$$

**Étape 3 — Conclure.** 
La plus petite valeur entière est $n=12\,500$. Pour cette valeur, la majoration universelle vaut exactement $0{,}05$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $12\,500$ ».`,
  ],
  "tle-probabilites-p9-s0": [
    r`**Étape 1 — Poser les deux questions du dénombrement.**
Un code de 4 chiffres tient compte de l'ordre et les répétitions sont autorisées. Il s'agit donc d'une $4$-liste de l'ensemble des 10 chiffres de 0 à 9.

**Étape 2 — Appliquer la formule des $k$-listes.**
Pour chaque position, il y a 10 choix indépendants, donc le nombre de codes est $10^4=10\times10\times10\times10=10000$.

**Étape 3 — Conclure.**
La valeur cherchée est 10000.

> **Conclusion.** La valeur cherchée est $\boxed{10000}$.`,
    r`**Étape 1 — Poser les deux questions du dénombrement.**
Un code de 4 chiffres distincts tient compte de l'ordre et interdit les répétitions. Il s'agit donc d'un arrangement de 4 éléments parmi 10.

**Étape 2 — Calculer et comparer.**
On obtient $A_{10}^4=10\times9\times8\times7=5040$, ce qui correspond à la proposition B. La proposition A vaut $10^4=10000$ et autorise les répétitions, la proposition C vaut $\binom{10}{4}=210$ et ne tient pas compte de l'ordre, la proposition D vaut $40=4\times10$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $5040$ ».`,
    r`**Étape 1 — Identifier la nature du choix.**
Une main de 5 cartes dans un jeu de 32 cartes est une partie de cardinal 5 : l'ordre dans lequel les cartes sont reçues n'intervient pas.

**Étape 2 — Comparer les deux nombres.**
Le nombre de mains est $\binom{32}{5}=\frac{A_{32}^5}{5!}=201\,376$. L'arrangement $A_{32}^5=32\times31\times30\times29\times28$ compte chaque main $5!$ fois, une fois pour chaque ordre possible des 5 cartes. Il ne faut donc pas utiliser $A_{32}^5$.

**Étape 3 — Conclure.**
Une main de 5 cartes n'est pas comptée par $A_{32}^5$, la réponse est négative.

> **Conclusion.** La réponse est « non » : une main de $5$ cartes est comptée par $\binom{32}{5}$ et non par $A_{32}^5$.`,
    r`**Étape 1 — Écrire la formule de la loi binomiale.**
Pour $X$ qui suit $\mathcal B(4\,;\,0{,}2)$, on a $P(X=2)=\binom42\times0{,}2^2\times0{,}8^2$, car il faut choisir 2 épreuves parmi 4.

**Étape 2 — Calculer.**
On a $\binom42=6$, $0{,}2^2=0{,}04$ et $0{,}8^2=0{,}64$. Donc $P(X=2)=6\times0{,}04\times0{,}64=0{,}24\times0{,}64=0{,}1536$. Oublier le coefficient binomial donnerait $0{,}0256$, qui est faux.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}1536$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}1536}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour $X$ qui suit $\mathcal B(n\,;\,p)$, la probabilité d'obtenir exactement $k$ succès est $P(X=k)=\binom nk p^k(1-p)^{n-k}$. Cela correspond à la proposition B.

**Étape 2 — Expliquer pourquoi les autres sont fausses.**
La proposition A oublie le coefficient binomial $\binom nk$ qui compte les positions des succès. La proposition C oublie le facteur $(1-p)^{n-k}$ qui compte les échecs. La proposition D oublie le facteur $p^k$ qui compte les succès.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom nk p^k(1-p)^{n-k}$ ».`,
    r`**Étape 1 — Rappeler la formule de la variance.**
Pour $X$ qui suit $\mathcal B(n\,;\,p)$, on a $V(X)=np(1-p)$. Ici $n=5$ et $p=0{,}3$, donc $1-p=0{,}7$.

**Étape 2 — Calculer.**
On obtient $V(X)=5\times0{,}3\times0{,}7=1{,}5\times0{,}7=1{,}05$. On peut vérifier que l'espérance vaut $E(X)=np=5\times0{,}3=1{,}5$, qui est bien différente de la variance.

**Étape 3 — Conclure.**
La valeur cherchée est $1{,}05$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}05}$.`,
    r`**Étape 1 — Rappeler les formules.**
Pour $X$ qui suit $\mathcal B(n\,;\,p)$, on a $E(X)=np$ et $V(X)=np(1-p)$. Cela correspond à la proposition A.

**Étape 2 — Écarter les autres propositions.**
La proposition B échange l'espérance et la variance. La proposition C donne $V(X)=np^2$, ce qui oublie le facteur $(1-p)$. La proposition D donne $n^2p(1-p)$, avec un $n$ en trop au carré. On vérifie sur $n=5$ et $p=0{,}3$ : $E(X)=1{,}5$ et $V(X)=5\times0{,}3\times0{,}7=1{,}05$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $E(X)=np$ et $V(X)=np(1-p)$ ».`,
    r`**Étape 1 — Analyser un tirage sans remise.**
Dans une urne, si l'on tire une boule sans la remettre, la composition de l'urne change après le premier tirage. La probabilité de succès au deuxième tirage dépend donc du résultat du premier.

**Étape 2 — Vérifier sur un exemple.**
Une urne contient 3 boules rouges et 2 boules bleues. La probabilité de tirer une rouge au premier tirage est $\frac35=0{,}6$. Au second tirage sans remise, elle vaut $\frac24=0{,}5$ si la première était rouge, et $\frac34=0{,}75$ sinon : les tirages ne sont pas indépendants.

**Étape 3 — Conclure.**
Les tirages sans remise ne sont pas indépendants, la réponse est négative.

> **Conclusion.** La réponse est « non » : lors d'un tirage sans remise, les tirages successifs ne sont pas indépendants.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : il faut répéter $n$ épreuves identiques. B est vraie : chaque épreuve n'a que deux issues, le succès et l'échec. C est vraie : les épreuves doivent être indépendantes pour que la probabilité de succès reste égale à $p$.

**Étape 2 — Réfuter D.**
D est fausse : des tirages sans remise ne sont pas indépendants, car la composition de l'urne change après chaque tirage. Le schéma de Bernoulli ne s'applique donc pas sans remise.

**Étape 3 — Conclure.**
Les hypothèses A, B et C sont nécessaires, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « on répète $n$ épreuves identiques », la proposition B : « chaque épreuve n'a que deux issues » et la proposition C : « les épreuves sont indépendantes ».`,
    r`**Étape 1 — Rappeler l'effet d'une transformation affine.**
Pour tous réels $a$ et $b$, on a $V(aX+b)=a^2V(X)$. L'ajout de la constante $b$ ne modifie pas la dispersion, et la multiplication par $a$ multiplie la variance par $a^2$.

**Étape 2 — Identifier la proposition.**
Cette formule correspond à la proposition C. La proposition A est fausse car $b$ n'intervient pas dans la variance. La proposition B oublie le carré sur $a$, et la proposition D ajoute $b$ à tort.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $V(aX+b)=a^2V(X)$ ».`,
    r`**Étape 1 — Passer par le complémentaire.**
L'événement contraire de $X\ge1$ est $X=0$. Donc $P(X\ge1)=1-P(X=0)$.

**Étape 2 — Calculer.**
Pour $X$ qui suit $\mathcal B(4\,;\,0{,}2)$, on a $P(X=0)=\binom40\times0{,}2^0\times0{,}8^4=0{,}8^4=0{,}4096$. Donc $P(X\ge1)=1-0{,}4096=0{,}5904$. On retient la formule $P(X\ge1)=1-(1-p)^n$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}5904$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5904}$.`,
    r`**Étape 1 — Traduire l'événement contraire.**
L'événement contraire de $X\ge a$ est $X<a$, c'est-à-dire $X\le a-1$ puisque $X$ prend des valeurs entières. Donc $P(X\ge a)=1-P(X\le a-1)$.

**Étape 2 — Identifier la proposition.**
Cette égalité correspond à la proposition B. La proposition A retire $P(X\le a)$ et oublie donc le cas $X=a$ ; la proposition C n'est pas une probabilité complémentaire ; la proposition D retire un événement trop grand.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $P(X\ge a)=1-P(X\le a-1)$ ».`,
    r`**Étape 1 — Distinguer les deux intervalles.**
Un intervalle de fluctuation s'utilise lorsque la proportion $p$ est supposée connue : on compare la fréquence observée à cette valeur de référence. Un intervalle de confiance sert au contraire à estimer une proportion $p$ inconnue.

**Étape 2 — Appliquer au cas de l'intervalle de fluctuation.**
Dans un intervalle de fluctuation, la proportion $p$ est donc donnée par l'énoncé ou par l'hypothèse testée. Elle est supposée connue avant l'observation de l'échantillon.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : dans un intervalle de fluctuation, la proportion $p$ est supposée connue.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $\mathcal B(n\,;\,p)$, on a $E(X)=np$ et $V(X)=np(1-p)$. B est vraie : $P(X\ge1)=1-P(X=0)=1-(1-p)^n$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : la formule $P(A)=\frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$ suppose que toutes les issues ont la même probabilité ; un dé truqué le montre bien. D est fausse : on a $V(X+Y)=V(X)+V(Y)$ seulement lorsque $X$ et $Y$ sont indépendantes.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $\mathcal B(n\,;\,p)$, on a $E(X)=np$ et $V(X)=np(1-p)$ », la proposition B : « pour $\mathcal B(n\,;\,p)$, on a $P(X\ge1)=1-(1-p)^n$ » et la proposition C : « la formule $P(A)=\frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$ exige que les issues soient équiprobables ».`,
    r`**Étape 1 — Calculer la variance de $X$.**
Pour $X$ qui suit $\mathcal B(10\,;\,0{,}3)$, on a $V(X)=np(1-p)=10\times0{,}3\times0{,}7=2{,}1$.

**Étape 2 — Utiliser la transformation affine.**
On sait que $V(aX+b)=a^2V(X)$. Ici $a=2$ et $b=0$, donc $V(2X)=2^2V(X)=4\times2{,}1=8{,}4$. On peut vérifier que l'écart type de $2X$ vaut $2\sqrt{2{,}1}$, ce qui est cohérent avec la multiplication par $|a|=2$.

**Étape 3 — Conclure.**
La valeur cherchée est $8{,}4$.

> **Conclusion.** La valeur cherchée est $\boxed{8{,}4}$.`,
    r`**Étape 1 — Remplacer $p$ et $n$ dans le rayon.**
Pour $p=0{,}5$, on a $p(1-p)=0{,}5\times0{,}5=0{,}25$. Le rayon vaut donc $1{,}96\sqrt{\frac{0{,}25}{2500}}$.

**Étape 2 — Calculer avec précision.**
On a $\sqrt{\frac{0{,}25}{2500}}=\frac{0{,}5}{50}=0{,}01$. Le rayon vaut donc $1{,}96\times0{,}01=0{,}0196$. On peut aussi écrire $1{,}96\times0{,}5=0{,}98$, puis $\frac{0{,}98}{50}=0{,}0196$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}0196$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}0196}$.`,
    r`**Étape 1 — Rappeler la définition de l'intervalle de confiance.**
L'intervalle de confiance au niveau $95\,\%$ est construit à partir de la fréquence observée $f$ dans un échantillon : il a pour centre $f$.

**Étape 2 — Identifier la proposition.**
Cet intervalle est centré en la fréquence observée $f$, ce qui correspond à la proposition D. C'est l'intervalle de fluctuation, et non l'intervalle de confiance, qui est centré en la proportion $p$ connue. Les propositions B et C ne correspondent à aucun centrage correct.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « la fréquence observée $f$ ».`,
    r`**Étape 1 — Comprendre la conclusion d'un test.**
Rejeter $H_0$ au seuil de $5\,\%$ signifie que, si $H_0$ était vraie, un échantillon aussi éloigné de l'hypothèse aurait une probabilité inférieure ou égale à $5\,\%$ d'être observé.

**Étape 2 — Interpréter avec prudence.**
Cela ne prouve pas que $H_0$ est fausse : un événement de probabilité faible peut se produire. On dit seulement que les données observées sont incompatibles avec $H_0$ au seuil de $5\,\%$. Sans rejet, on ne conclut pas non plus que $H_0$ est vraie.

**Étape 3 — Conclure.**
Rejeter $H_0$ ne prouve pas qu'elle est fausse, la réponse est négative.

> **Conclusion.** La réponse est « non » : rejeter $H_0$ au seuil de $5\,\%$ ne prouve pas que $H_0$ est fausse.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : l'intervalle de fluctuation asymptotique exige les conditions $n\ge30$, $np\ge5$ et $n(1-p)\ge5$. B est vraie : l'intervalle de confiance au niveau $95\,\%$ est centré en la fréquence observée $f$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : comme $p(1-p)\le\frac14$ et $1{,}96\times0{,}5=0{,}98\le1$, on obtient $1{,}96\sqrt{\frac{p(1-p)}{n}}\le\frac{0{,}98}{\sqrt n}\le\frac{1}{\sqrt n}$. D est fausse : l'intervalle de fluctuation est centré en $p$, pas en $f$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'intervalle de fluctuation asymptotique s'utilise si $n\ge30$, $np\ge5$ et $n(1-p)\ge5$ », la proposition B : « l'intervalle de confiance au niveau $95\,\%$ est centré en la fréquence observée $f$ » et la proposition C : « on a $1{,}96\times0{,}5=0{,}98\le1$, donc $1{,}96\sqrt{\frac{p(1-p)}{n}}\le\frac{1}{\sqrt n}$ ».`,
    r`**Étape 1 — Remplacer $p$ et $n$ dans le rayon.**
Pour $p=0{,}5$, on a $p(1-p)=0{,}25$. Le rayon vaut donc $1{,}96\sqrt{\frac{0{,}25}{400}}$.

**Étape 2 — Calculer avec précision.**
On a $\sqrt{\frac{0{,}25}{400}}=\frac{0{,}5}{20}=0{,}025$. Le rayon vaut donc $1{,}96\times0{,}025=0{,}049$. On peut aussi écrire $1{,}96\times0{,}5=0{,}98$, puis $\frac{0{,}98}{20}=0{,}049$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}049$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}049}$.`,
  ],
  "tle-probabilites-p8-s0": [
    r`**Étape 1 — Distinguer les deux situations.**\nQuand la proportion $p$ est connue, on peut prévoir la fréquence $F_n$ d'un échantillon à venir : c'est le problème de la fluctuation. Ici, la proportion $p$ de la population est inconnue et l'on dispose seulement d'une fréquence $f$ observée sur un échantillon de taille $n$.

**Étape 2 — Identifier le problème de l'estimation.**\nLe problème de l'estimation consiste précisément à utiliser la fréquence observée $f$ pour proposer une valeur approchée de la proportion inconnue $p$. La proposition B décrit correctement cette démarche.

**Étape 3 — Éliminer les autres propositions.**\nLa proposition A décrit le problème inverse de la fluctuation, la proposition C porte sur la taille de l'échantillon et non sur $p$, et la proposition D est absurde car $p$ est un paramètre fixe. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « La proportion $p$ inconnue à partir de la fréquence $f$ observée. ».`,
    r`**Étape 1 — Rappeler la définition de la fréquence observée.**\nDans un échantillon de taille $n$, la fréquence observée d'un caractère est le quotient du nombre d'individus présentant ce caractère par la taille de l'échantillon : $f=\dfrac{\text{effectif}}{n}$.

**Étape 2 — Calculer.**\nIci l'effectif est $120$ et la taille de l'échantillon vaut $n=200$. On obtient $f=\dfrac{120}{200}=\dfrac{6}{10}=0{,}6$.

**Étape 3 — Interpréter.**\nDans cet échantillon, $60\,\%$ des individus présentent le caractère. Cette valeur $0{,}6$ est une estimation ponctuelle de la proportion inconnue $p$ dans la population.

> **Conclusion.** La valeur demandée est $f=\boxed{0{,}6}$.`,
    r`**Étape 1 — Calculer la fréquence observée.**\nLa fréquence observée vaut $f=\dfrac{\text{effectif favorable}}{n}=\dfrac{260}{500}$.

**Étape 2 — Simplifier le quotient.**\nOn a $\dfrac{260}{500}=\dfrac{26}{50}=\dfrac{52}{100}=0{,}52$. La fréquence observée est donc bien égale à $0{,}52$.

**Étape 3 — Conclure.**\nLa valeur annoncée dans l'énoncé correspond exactement au calcul effectué.

> **Conclusion.** La réponse est « oui » : $f=\dfrac{260}{500}=0{,}52$.`,
    r`**Étape 1 — Vérifier A et B.**\nPour estimer une proportion inconnue $p$, on prélève un échantillon et l'on observe la fréquence $f$ du caractère : A est vraie. La proportion $p$ est une caractéristique fixe de la population, que l'on cherche à connaître : B est vraie.

**Étape 2 — Vérifier C.**\nAvant le prélèvement, le nombre de succès $X_n$ suit une loi binomiale et la fréquence $F_n=\dfrac{X_n}{n}$ est une variable aléatoire : C est vraie.

**Étape 3 — Réfuter D.**\nL'intervalle de fluctuation au seuil de 95 % a pour rayon $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$ : il dépend de $p$, précisément inconnue dans le problème de l'estimation. On ne peut donc pas le calculer directement à partir de $f$ : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour estimer une proportion inconnue $p$, on observe la fréquence $f$ d'un caractère dans un échantillon. », la proposition B : « La proportion $p$ d'une population est une grandeur fixe, en général inconnue. » et la proposition C : « Avant le prélèvement de l'échantillon, la fréquence $F_n$ des individus présentant le caractère est aléatoire. ».`,
    r`**Étape 1 — Rappeler la forme de l'intervalle de fluctuation.**\nAu seuil de 95 %, l'intervalle de fluctuation de la fréquence $F_n$ est centré en $p$ et a pour rayon $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$. Le rayon fait intervenir la proportion $p$ elle-même.

**Étape 2 — Identifier l'obstacle.**\nDans le problème de l'estimation, $p$ est inconnue : on ne peut donc pas calculer $p(1-p)$ ni le rayon de l'intervalle de fluctuation. C'est la raison pour laquelle on utilise un autre outil, l'intervalle de confiance, construit à partir de la fréquence observée $f$.

**Étape 3 — Éliminer les autres propositions.**\nLa taille $n$ est en général connue, la fréquence observée $f$ est un nombre compris entre $0$ et $1$, et l'intervalle de fluctuation ne dépend pas que de $n$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que le rayon de l'intervalle de fluctuation dépend de $p$, qui est inconnue. ».`,
    r`**Étape 1 — Distinguer la fréquence observée et la proportion inconnue.**\nLa valeur $f=0{,}35$ est calculée sur l'échantillon de $400$ personnes : c'est une donnée observée. La proportion $p$ de la population, elle, reste inconnue.

**Étape 2 — Identifier l'estimation ponctuelle.**\nDans le problème de l'estimation, on utilise la fréquence observée $f$ comme estimation ponctuelle de $p$. On écrit donc que $f=0{,}35$ estime $p$, sans affirmer que $p$ vaut exactement $0{,}35$.

**Étape 3 — Éliminer les autres propositions.**\nLa proposition B confond estimation et valeur exacte, la proposition C donne la taille de l'échantillon et non une estimation de $p$, et la proposition D donne la fréquence complémentaire. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $f=0{,}35$ ».`,
    r`**Étape 1 — Identifier l'effectif et la taille de l'échantillon.**\nSur les $250$ pièces prélevées, $15$ sont défectueuses. L'effectif du caractère « pièce défectueuse » est donc $15$ et la taille de l'échantillon vaut $n=250$.

**Étape 2 — Calculer la fréquence observée.**\nOn obtient $f=\dfrac{15}{250}$. En multipliant numérateur et dénominateur par $4$, on trouve $f=\dfrac{60}{1000}=0{,}06$.

**Étape 3 — Interpréter.**\nDans cet échantillon, $6\,\%$ des pièces sont défectueuses. Cette fréquence observée $0{,}06$ servira d'estimation ponctuelle de la proportion inconnue $p$ de pièces défectueuses dans la production.

> **Conclusion.** La valeur demandée est $f=\boxed{0{,}06}$.`,
    r`**Étape 1 — Rappeler ce que nécessite un intervalle de fluctuation.**\nUn intervalle de fluctuation au seuil de 95 % est construit autour de la proportion $p$ connue et utilise le rayon $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$. Il permet de prévoir la fréquence $F_n$ d'un échantillon à venir.

**Étape 2 — Répondre dans le contexte de l'énoncé.**\nIci, la proportion $p$ est inconnue : on ne dispose que de la fréquence observée $f=0{,}75$ sur $n=80$ personnes. Sans valeur de $p$, le rayon de l'intervalle de fluctuation ne peut pas être calculé.

**Étape 3 — Conclure.**\nLa fréquence observée $f$ permet d'estimer $p$ ou de construire un intervalle de confiance, mais elle ne permet pas de calculer l'intervalle de fluctuation au seuil de 95 % sans connaître $p$.

> **Conclusion.** La réponse est « non » : l'intervalle de fluctuation dépend de la proportion inconnue $p$ et ne peut pas être calculé à partir de la seule fréquence observée $f=0{,}75$.`,
    r`**Étape 1 — Vérifier A et B.**\nLorsque $p$ est connue, l'intervalle de fluctuation permet de prévoir la fréquence $F_n$ d'un échantillon à venir : A est vraie. Lorsque $p$ est inconnue, on estime cette proportion à partir de la fréquence observée $f$ : B est vraie.

**Étape 2 — Réfuter C.**\nLa fréquence observée $f$ varie d'un échantillon à un autre : elle est une estimation de $p$, pas une valeur exacte. Écrire $p=f$ reviendrait à nier la variabilité d'échantillonnage : C est fausse.

**Étape 3 — Vérifier D.**\nLa fréquence observée sur un échantillon représentatif donne une information sur la proportion $p$ de la population : c'est le fondement de l'estimation. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Quand $p$ est connue, on prédit la fréquence $F_n$ d'un échantillon à venir. », la proposition B : « Quand $p$ est inconnue, on estime $p$ à partir d'une fréquence observée $f$. » et la proposition D : « La fréquence observée sur un échantillon donne une information sur la proportion $p$ de la population. ».`,
    r`**Étape 1 — Relier effectif, taille et fréquence.**\nLa fréquence observée est le quotient de l'effectif favorable par la taille de l'échantillon : $f=\dfrac{\text{effectif}}{n}$. On en déduit $\text{effectif}=n\times f$.

**Étape 2 — Calculer l'effectif.**\nIci $n=1\,600$ et $f=0{,}42$. On obtient $1\,600\times0{,}42=1\,600\times\dfrac{42}{100}=16\times42=672$.

**Étape 3 — Vérifier.**\nOn contrôle que $\dfrac{672}{1\,600}=0{,}42$. Le nombre d'adhérents favorables à la réforme est donc bien $672$.

> **Conclusion.** La valeur demandée est $\boxed{672}$ adhérents favorables.`,
    r`**Étape 1 — Calculer la fréquence observée.**\nSur $n=1\,000$ électeurs interrogés, $520$ déclarent une intention de vote favorable. La fréquence observée vaut $f=\dfrac{520}{1\,000}=0{,}52$.

**Étape 2 — Interpréter dans le cadre de l'estimation.**\nLa proportion $p$ d'électeurs favorables dans toute la population est inconnue. La fréquence observée $f=0{,}52$ est utilisée comme estimation de $p$ : elle ne donne pas la valeur exacte de $p$.

**Étape 3 — Éliminer les autres propositions.**\nLes propositions B et C confondent fréquence observée et proportion exacte de la population. La proposition D est fausse car une fréquence observée apporte bien une information sur $p$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « La proportion $p$ d'électeurs favorables est estimée par la fréquence observée $f=\dfrac{520}{1000}=0{,}52$. ».`,
    r`**Étape 1 — Relier la fréquence à l'effectif.**\nLa fréquence observée vérifie $f=\dfrac{x}{n}$, où $x$ est le nombre de personnes favorables et $n$ la taille de l'échantillon. On en déduit $x=n\times f$.

**Étape 2 — Calculer.**\nIci $n=600$ et $f=0{,}45$. On obtient $x=600\times0{,}45=600\times\dfrac{45}{100}=6\times45=270$.

**Étape 3 — Vérifier.**\nOn contrôle que $\dfrac{270}{600}=\dfrac{27}{60}=0{,}45$. La valeur de $x$ est donc bien $270$.

> **Conclusion.** La valeur demandée est $x=\boxed{270}$.`,
    r`**Étape 1 — Calculer l'effectif à partir de la fréquence.**\nLa fréquence observée des produits défectueux est $f=0{,}075$ pour un échantillon de taille $n=200$. L'effectif défectueux vaut donc $n\times f=200\times0{,}075$.

**Étape 2 — Effectuer le calcul.**\nOn a $200\times0{,}075=200\times\dfrac{7{,}5}{100}=2\times7{,}5=15$. L'échantillon contient donc bien $15$ produits défectueux.

**Étape 3 — Conclure.**\nLa valeur annoncée dans l'énoncé correspond au calcul effectué.

> **Conclusion.** La réponse est « oui » : $200\times0{,}075=15$, donc l'échantillon contient $15$ produits défectueux.`,
    r`**Étape 1 — Relier la fréquence à l'effectif.**\nLa fréquence observée des réponses favorables est $f=\dfrac{\text{effectif favorable}}{n}$. Ici $n=1\,250$ et $f=0{,}384$, donc l'effectif favorable vaut $1\,250\times0{,}384$.

**Étape 2 — Calculer.**\nOn écrit $1\,250\times0{,}384=1\,250\times\dfrac{384}{1\,000}=\dfrac{1\,250}{1\,000}\times384=1{,}25\times384=480$.

**Étape 3 — Vérifier.**\nOn contrôle que $\dfrac{480}{1\,250}=0{,}384$. Le nombre de personnes ayant répondu favorablement est donc $480$.

> **Conclusion.** La valeur demandée est $\boxed{480}$ personnes ayant répondu favorablement.`,
    r`**Étape 1 — Vérifier A et B.**\nLa proportion $p$ est un paramètre de la population : elle a une valeur fixe, bien qu'inconnue : A est vraie. La fréquence observée $f$ dépend de l'échantillon prélevé, donc deux échantillons peuvent donner deux fréquences différentes : B est vraie.

**Étape 2 — Réfuter C.**\nSur un échantillon de taille $500$, la fréquence $f=0{,}3$ permet seulement d'estimer $p$. La proportion $p$ n'est pas pour autant égale à $0{,}3$ avec certitude, car un autre échantillon donnerait une autre fréquence : C est fausse.

**Étape 3 — Vérifier D.**\nEstimer $p$, c'est proposer une valeur approchée de cette proportion à partir des données observées sur l'échantillon : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La proportion $p$ est un paramètre fixe de la population, même si elle est inconnue. », la proposition B : « La fréquence $f$ observée sur un échantillon dépend de l'échantillon prélevé. » et la proposition D : « Estimer $p$, c'est proposer une valeur approchée de $p$ à partir des données de l'échantillon. ».`,
    r`**Étape 1 — Identifier la nature de p.**\nLa proportion $p$ est un paramètre de la population : c'est un nombre fixe, qui existe indépendamment de l'échantillon, mais qui reste inconnu. Il n'est donc pas aléatoire.

**Étape 2 — Identifier la nature de la fréquence.**\nAvant le prélèvement de l'échantillon, le nombre de succès $X_n$ suit une loi binomiale de paramètres $n$ et $p$. La fréquence $F_n=\dfrac{X_n}{n}$ est donc une variable aléatoire. La valeur observée $f=0{,}48$ est une réalisation particulière de $F_n$.

**Étape 3 — Éliminer les autres propositions.**\nLes propositions A, B et D attribuent à $p$ ou à $F_n$ une nature incorrecte. La proposition C est la seule qui distingue correctement le paramètre fixe inconnu $p$ et la variable aléatoire $F_n$.

> **Conclusion.** La bonne réponse est la proposition C : « $p$ est fixe et inconnue, tandis que $F_n$ est aléatoire avant le prélèvement. ».`,
    r`**Étape 1 — Rappeler ce qu'est une fréquence observée.**\nLa fréquence observée $f=0{,}6$ est calculée sur l'échantillon de $400$ individus. Elle dépend de l'échantillon prélevé : un autre échantillon de même taille pourrait donner une fréquence différente.

**Étape 2 — Distinguer estimation et valeur exacte.**\nLa proportion $p$ de la population est un nombre fixe mais inconnu. La fréquence observée $f$ fournit une estimation de $p$, pas sa valeur exacte. Affirmer que $p=0{,}6$ exactement confondrait le résultat d'un échantillon avec le paramètre de la population.

**Étape 3 — Conclure.**\nOn ne peut donc pas affirmer que la proportion $p$ vaut exactement $0{,}6$.

> **Conclusion.** La réponse est « non » : $f=0{,}6$ est une estimation de $p$ obtenue sur un échantillon, pas la valeur exacte de la proportion dans la population.`,
    r`**Étape 1 — Vérifier A.**\nLa fréquence observée $f=\dfrac{540}{1\,000}=0{,}54$ est calculée sur l'échantillon. Elle est utilisée comme estimation de la proportion inconnue $p$ dans la population : A est vraie.

**Étape 2 — Réfuter B et vérifier C.**\nLa proportion $p$ de la population n'est pas nécessairement égale à $0{,}54$ : le sondage ne fournit qu'une estimation. B est fausse. Un autre échantillon de même taille $n=1\,000$ peut donner une autre fréquence observée, à cause de la variabilité d'échantillonnage : C est vraie.

**Étape 3 — Vérifier D.**\nL'estimation de $p$ à partir de la fréquence observée n'a de sens que si l'échantillon est aléatoire et représentatif de la population : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La valeur $0{,}54$ est une fréquence observée sur l'échantillon, utilisée comme estimation de la proportion $p$ dans la population. », la proposition C : « Un autre échantillon de même taille pourrait donner une fréquence observée différente. » et la proposition D : « L'estimation de $p$ repose sur l'hypothèse que l'échantillon est représentatif de la population. ».`,
    r`**Étape 1 — Calculer la fréquence observée.**\nSur $n=250$ individus, $90$ présentent le caractère. La fréquence observée vaut $f=\dfrac{90}{250}=\dfrac{36}{100}=0{,}36$.

**Étape 2 — Distinguer estimation et valeur exacte.**\nLa valeur $0{,}36$ est issue de l'échantillon : elle constitue une estimation de la proportion $p$ dans la population. La proportion $p$ reste un paramètre fixe inconnu, qui n'est pas déterminé exactement par cet échantillon.

**Étape 3 — Conclure.**\nLa valeur $0{,}36$ est donc une estimation de $p$, et non la valeur exacte de $p$.

> **Conclusion.** La réponse est « estimation » : $f=\dfrac{90}{250}=0{,}36$ est la fréquence observée sur l'échantillon, utilisée comme estimation de la proportion inconnue $p$.`,
    r`**Étape 1 — Vérifier A et B.**\nL'intervalle de fluctuation au seuil de 95 % est centré en $p$ et a pour rayon $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$ : il nécessite de connaître $p$, donc A est vraie. Pour estimer une proportion inconnue $p$, on utilise la fréquence observée $f$ dans un échantillon : B est vraie.

**Étape 2 — Réfuter C.**\nLa fréquence observée $f$ est une estimation de $p$ et non une valeur nécessairement égale à $p$ : un autre échantillon donnerait une autre fréquence. C est fausse.

**Étape 3 — Vérifier D.**\nLa proportion inconnue $p$ peut être estimée à partir d'un échantillon aléatoire, dont la fréquence observée fournit une estimation ponctuelle : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'intervalle de fluctuation au seuil de 95 % nécessite de connaître $p$. », la proposition B : « L'estimation d'une proportion inconnue $p$ utilise la fréquence $f$ observée dans un échantillon. » et la proposition D : « La proportion $p$ inconnue peut être estimée à partir d'un échantillon aléatoire. ».`,
  ],
  "tle-probabilites-p8-s1": [
    r`**Étape 1 — Rappeler la loi de $X_n$.**\nDans un schéma de Bernoulli de paramètres $n$ et $p$, le nombre de succès $X_n$ suit la loi binomiale $\mathcal{B}(n,p)$. On sait que $E(X_n)=np$.

**Étape 2 — Construire l'estimateur naturel.**\nPour estimer la proportion $p$ à partir du nombre de succès, on rapporte ce nombre à la taille de l'échantillon : on pose $F_n=\dfrac{X_n}{n}$. Par linéarité de l'espérance, $E(F_n)=\dfrac{E(X_n)}{n}=\dfrac{np}{n}=p$.

**Étape 3 — Éliminer les autres propositions.**\nLa taille $n$ n'est pas une estimation de $p$, le nombre de succès $X_n$ dépend de $n$ et ne varie pas entre $0$ et $1$, et $p(1-p)$ est un facteur de variance. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $F_n=\dfrac{X_n}{n}$ ».`,
    r`**Étape 1 — Identifier la fréquence aléatoire.**\nLe nombre de piles $X_{100}$ suit la loi binomiale $\mathcal{B}(100\,;\,0{,}5)$. La fréquence des piles est $F_{100}=\dfrac{X_{100}}{100}$.

**Étape 2 — Utiliser l'espérance.**\nOn sait que $E(X_{100})=100\times0{,}5=50$. Donc $E(F_{100})=\dfrac{E(X_{100})}{100}=\dfrac{50}{100}=0{,}5$. Plus directement, $E(F_n)=p=0{,}5$.

**Étape 3 — Interpréter.**\nEn répétant un très grand nombre de fois l'expérience de $100$ lancers, la fréquence moyenne des piles tend vers $0{,}5$.

> **Conclusion.** La valeur demandée est $E(F_{100})=\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer l'espérance de la fréquence.**\nLe nombre de succès $X_n$ suit la loi binomiale $\mathcal{B}(n,p)$, donc $E(X_n)=np$. La fréquence est $F_n=\dfrac{X_n}{n}$, d'où $E(F_n)=\dfrac{E(X_n)}{n}=\dfrac{np}{n}=p$.

**Étape 2 — Interpréter la définition du biais.**\nUn estimateur $\widehat p$ est sans biais si son espérance est égale au paramètre à estimer : $E(\widehat p)=p$. Ici $E(F_n)=p$, donc l'estimateur $F_n$ est sans biais.

**Étape 3 — Conclure.**\nLa fréquence $F_n$ est bien un estimateur sans biais de la proportion $p$.

> **Conclusion.** La réponse est « oui » : $E(F_n)=\dfrac{E(X_n)}{n}=\dfrac{np}{n}=p$, donc $F_n$ est un estimateur sans biais de $p$.`,
    r`**Étape 1 — Vérifier A et B.**\nOn a $E(X_n)=np$, donc $E(F_n)=\dfrac{np}{n}=p$ : A est vraie. Pour la variance, $V(X_n)=np(1-p)$, donc $V(F_n)=V\left(\dfrac{X_n}{n}\right)=\dfrac{V(X_n)}{n^2}=\dfrac{np(1-p)}{n^2}=\dfrac{p(1-p)}{n}$ : B est vraie.

**Étape 2 — Vérifier C.**\nL'égalité $E(F_n)=p$ signifie précisément que $F_n$ est un estimateur sans biais de $p$ : C est vraie.

**Étape 3 — Réfuter D.**\nLa valeur $np$ est l'espérance de $X_n$, et non celle de $F_n$ : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(F_n)=p$. », la proposition B : « $V(F_n)=\dfrac{p(1-p)}{n}$. » et la proposition C : « $F_n$ est un estimateur sans biais de $p$. ».`,
    r`**Étape 1 — Utiliser la formule de la variance.**\nLa fréquence $F_n=\dfrac{X_n}{n}$ a pour variance $V(F_n)=\dfrac{p(1-p)}{n}$. Ici $p=0{,}5$ et $n=100$.

**Étape 2 — Calculer.**\nOn a $p(1-p)=0{,}5\times0{,}5=0{,}25$, donc $V(F_{100})=\dfrac{0{,}25}{100}=0{,}0025$.

**Étape 3 — Éliminer les autres propositions.**\nLa valeur $0{,}25$ est $p(1-p)$ et non la variance, $0{,}025$ correspond à une division par $10$ au lieu de $100$, et $0{,}05$ est l'écart type $\sqrt{0{,}0025}$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}0025$ ».`,
    r`**Étape 1 — Étudier le produit $p(1-p)$.**\nLa variance $V(F_n)=\dfrac{p(1-p)}{n}$ est maximale lorsque $p(1-p)$ l'est, puisque $n$ est fixé. Écrivons $p(1-p)=\dfrac14-\left(p-\dfrac12\right)^2$.

**Étape 2 — Identifier le maximum.**\nLe carré $\left(p-\dfrac12\right)^2$ est minimal, donc nul, lorsque $p=\dfrac12$. Alors $p(1-p)=\dfrac14$, qui est la valeur maximale possible.

**Étape 3 — Éliminer les autres propositions.**\nPour $p=0$ ou $p=1$, le produit $p(1-p)$ est nul. Pour $p=0{,}25$, il vaut $0{,}25\times0{,}75=0{,}1875<0{,}25$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $p=0{,}5$ ».`,
    r`**Étape 1 — Calculer $p(1-p)$.**\nPour $p=0{,}3$, on a $1-p=0{,}7$, donc $p(1-p)=0{,}3\times0{,}7=0{,}21$.

**Étape 2 — Diviser par la taille de l'échantillon.**\nLa variance de la fréquence est $V(F_n)=\dfrac{p(1-p)}{n}$. Avec $n=200$, on obtient $V(F_n)=\dfrac{0{,}21}{200}=0{,}00105$.

**Étape 3 — Vérifier l'ordre de grandeur.**\nComme $p(1-p)\leq0{,}25$, la variance est au plus $\dfrac{0{,}25}{200}=0{,}00125$ : la valeur $0{,}00105$ est cohérente.

> **Conclusion.** La valeur demandée est $V(F_n)=\boxed{0{,}00105}$.`,
    r`**Étape 1 — Majorer $p(1-p)$.**\nPour tout réel $p$, on a $p(1-p)=\dfrac14-\left(p-\dfrac12\right)^2\leq\dfrac14$, car un carré est positif ou nul. L'égalité a lieu pour $p=\dfrac12$.

**Étape 2 — Diviser par $n$.**\nLa variance de $F_n$ vaut $V(F_n)=\dfrac{p(1-p)}{n}$. Comme $n>0$ et $p(1-p)\leq\dfrac14$, on obtient $V(F_n)\leq\dfrac{1}{4n}$.

**Étape 3 — Conclure.**\nLa majoration demandée est vraie pour tout $p\in[0\,;\,1]$ et tout $n\geq1$.

> **Conclusion.** La réponse est « oui » : $p(1-p)=\dfrac14-\left(p-\dfrac12\right)^2\leq\dfrac14$, donc $V(F_n)=\dfrac{p(1-p)}{n}\leq\dfrac{1}{4n}$.`,
    r`**Étape 1 — Vérifier A.**\nOn a $p(1-p)=\dfrac14-\left(p-\dfrac12\right)^2\leq\dfrac14$ pour tout $p\in[0\,;\,1]$ : A est vraie.

**Étape 2 — Vérifier B et C.**\nL'écart type est la racine carrée de la variance : $\sigma(F_n)=\sqrt{\dfrac{p(1-p)}{n}}$ : B est vraie. Comme $p(1-p)\leq\dfrac14$, on a $\sigma(F_n)\leq\sqrt{\dfrac{1}{4n}}=\dfrac{1}{2\sqrt n}$ : C est vraie.

**Étape 3 — Réfuter D.**\nLa variance $V(F_n)=\dfrac{p(1-p)}{n}$ diminue quand $n$ augmente, car le dénominateur augmente à numérateur fixé : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $p\in[0\,;\,1]$, on a $p(1-p)\leq\dfrac14$. », la proposition B : « L'écart type de $F_n$ est $\sqrt{\dfrac{p(1-p)}{n}}$. » et la proposition C : « L'écart type de $F_n$ est au plus $\dfrac{1}{2\sqrt n}$. ».`,
    r`**Étape 1 — Calculer la variance.**\nPour $p=0{,}5$ et $n=400$, on a $p(1-p)=0{,}25$, donc $V(F_{400})=\dfrac{0{,}25}{400}=0{,}000625$.

**Étape 2 — Prendre la racine carrée.**\nL'écart type est $\sigma(F_{400})=\sqrt{0{,}000625}$. On vérifie que $0{,}025^2=0{,}000625$, donc $\sigma(F_{400})=0{,}025$.

**Étape 3 — Vérifier avec la majoration.**\nLa majoration universelle donne $\sigma(F_{400})\leq\dfrac{1}{2\sqrt{400}}=\dfrac{1}{40}=0{,}025$. Ici $p=0{,}5$ réalise le cas d'égalité.

> **Conclusion.** La valeur demandée est $\sigma(F_{400})=\boxed{0{,}025}$.`,
    r`**Étape 1 — Rappeler les formules de la loi binomiale.**\nSi $X_n\sim\mathcal{B}(n,p)$, alors $X_n$ compte le nombre de succès dans $n$ épreuves de Bernoulli indépendantes de paramètre $p$. On a $E(X_n)=np$ et $V(X_n)=np(1-p)$.

**Étape 2 — Comparer avec les autres propositions.**\nLa proposition A donne les formules de $F_n=\dfrac{X_n}{n}$ et non celles de $X_n$. La proposition C multiplie la variance par $n^2$ au lieu de $n$, et la proposition D donne $E(X_n)=n$, ce qui ne dépend pas de $p$.

**Étape 3 — Conclure.**\nLa seule relation correcte est $E(X_n)=np$ et $V(X_n)=np(1-p)$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $E(X_n)=np$ et $V(X_n)=np(1-p)$ ».`,
    r`**Étape 1 — Calculer $p(1-p)$.**\nPour $p=0{,}4$, on a $1-p=0{,}6$, donc $p(1-p)=0{,}4\times0{,}6=0{,}24$.

**Étape 2 — Diviser par $n$.**\nLa variance de la fréquence est $V(F_n)=\dfrac{p(1-p)}{n}$. Avec $n=600$, on obtient $V(F_n)=\dfrac{0{,}24}{600}=0{,}0004$.

**Étape 3 — Vérifier.**\nOn peut écrire $0{,}0004=\dfrac{4}{10\,000}=\dfrac{24}{60\,000}=\dfrac{0{,}24}{600}$. Le résultat est cohérent avec la majoration $V(F_n)\leq\dfrac{1}{4\times600}\approx0{,}000417$.

> **Conclusion.** La valeur demandée est $V(F_n)=\boxed{0{,}0004}$.`,
    r`**Étape 1 — Utiliser la majoration de l'écart type.**\nPour tout $p\in[0\,;\,1]$, on a $V(F_n)=\dfrac{p(1-p)}{n}\leq\dfrac{1}{4n}$, donc $\sigma(F_n)\leq\dfrac{1}{2\sqrt n}$.

**Étape 2 — Remplacer $n$ par $100$.**\nPour $n=100$, on obtient $\sigma(F_{100})\leq\dfrac{1}{2\sqrt{100}}=\dfrac{1}{2\times10}=\dfrac{1}{20}=0{,}05$.

**Étape 3 — Conclure.**\nL'écart type de $F_{100}$ est donc bien inférieur ou égal à $0{,}05$ pour toute valeur de $p\in[0\,;\,1]$.

> **Conclusion.** La réponse est « oui » : $\sigma(F_n)\leq\dfrac{1}{2\sqrt{100}}=\dfrac{1}{20}=0{,}05$ pour tout $p\in[0\,;\,1]$.`,
    r`**Étape 1 — Identifier la valeur maximale de l'écart type.**\nL'écart type $\sigma(F_n)=\sqrt{\dfrac{p(1-p)}{n}}$ est maximal lorsque $p(1-p)$ est maximal, c'est-à-dire pour $p=\dfrac12$. Sa valeur maximale est alors $\sqrt{\dfrac{1/4}{n}}=\dfrac{1}{2\sqrt n}$.

**Étape 2 — Calculer pour $n=2\,500$.**\nOn a $\sqrt{2\,500}=50$, donc la valeur maximale vaut $\dfrac{1}{2\times50}=\dfrac{1}{100}=0{,}01$.

**Étape 3 — Conclure.**\nL'écart type de $F_{2\,500}$ est donc toujours inférieur ou égal à $0{,}01$, avec égalité pour $p=0{,}5$.

> **Conclusion.** La valeur maximale demandée est $\boxed{0{,}01}$.`,
    r`**Étape 1 — Vérifier A et B.**\nOn a $E(F_n)=p$, donc $F_n$ est un estimateur sans biais de $p$ : A est vraie. La variance $V(F_n)=\dfrac{p(1-p)}{n}$ diminue quand $n$ augmente, car on divise un numérateur fixe par un dénominateur croissant : B est vraie.

**Étape 2 — Vérifier C.**\nPour $n=100$ et $p=0{,}5$, on a $V(F_{100})=\dfrac{0{,}25}{100}=0{,}0025$. L'écart type vaut $\sqrt{0{,}0025}=0{,}05$ : C est vraie.

**Étape 3 — Réfuter D.**\nLe fait que $F_n$ dépende de l'échantillon n'implique aucun biais : le biais se mesure par $E(F_n)-p$, qui vaut $0$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F_n$ est un estimateur sans biais de $p$ car $E(F_n)=p$. », la proposition B : « Quand $n$ augmente, la variance de $F_n$ diminue. » et la proposition C : « Pour $n=100$ et $p=0{,}5$, l'écart type de $F_n$ vaut $0{,}05$. ».`,
    r`**Étape 1 — Majorer l'écart type.**\nPour tout $p\in[0\,;\,1]$, on a $\sigma(F_n)\leq\dfrac{1}{2\sqrt n}$. Pour que ce majorant soit au plus $0{,}01$, il suffit que $\dfrac{1}{2\sqrt n}\leq0{,}01$.

**Étape 2 — Résoudre l'inégalité.**\nOn a $\dfrac{1}{2\sqrt n}\leq0{,}01$ si et seulement si $2\sqrt n\geq100$, c'est-à-dire $\sqrt n\geq50$, puis $n\geq2\,500$.

**Étape 3 — Vérifier les autres propositions.**\nPour $n=100$, le majorant vaut $0{,}05$ ; pour $n=250$, il vaut environ $0{,}0316$ ; pour $n=25$, il vaut $0{,}1$. Seule la condition $n\geq2\,500$ convient. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $n\geq2\,500$ ».`,
    r`**Étape 1 — Calculer l'espérance de $F_n$.**\nLe nombre de succès $X_n$ suit la loi binomiale $\mathcal{B}(n,p)$, donc $E(X_n)=np$. La fréquence $F_n=\dfrac{X_n}{n}$ vérifie $E(F_n)=\dfrac{E(X_n)}{n}=\dfrac{np}{n}=p$.

**Étape 2 — Appliquer la définition du biais.**\nUn estimateur $\widehat p$ est sans biais si $E(\widehat p)=p$. Ici l'estimateur $\widehat p=F_n$ vérifie bien $E(F_n)=p$ : il est donc sans biais.

**Étape 3 — Conclure.**\nLa fréquence $F_n$ est un estimateur sans biais de $p$, même si chaque valeur observée de $F_n$ peut différer de $p$.

> **Conclusion.** La réponse est « oui » : $E(F_n)=\dfrac{E(X_n)}{n}=\dfrac{np}{n}=p$, donc $F_n$ est un estimateur sans biais de $p$.`,
    r`**Étape 1 — Vérifier A et réfuter B.**\nOn a $E(F_{100})=p=0{,}5$ : A est vraie. Pour la variance, $V(F_{100})=\dfrac{p(1-p)}{100}=\dfrac{0{,}25}{100}=0{,}0025$, et non $0{,}25$ : B est fausse.

**Étape 2 — Vérifier C et D.**\nL'écart type vaut $\sigma(F_{100})=\sqrt{0{,}0025}=0{,}05$ : C est vraie. Enfin $0{,}0025=\dfrac{25}{10\,000}=\dfrac{1}{400}$, donc $V(F_{100})=\dfrac{1}{400}$ : D est vraie.

**Étape 3 — Conclure.**\nLes affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(F_{100})=0{,}5$. », la proposition C : « L'écart type de $F_{100}$ vaut $0{,}05$. » et la proposition D : « $V(F_{100})=\dfrac{1}{400}$. ».`,
    r`**Étape 1 — Calculer la variance.**\nPour $n=50$ et $p=0{,}5$, on a $V(F_{50})=\dfrac{p(1-p)}{n}=\dfrac{0{,}25}{50}=0{,}005$.

**Étape 2 — Majorer l'écart type.**\nOn peut utiliser la majoration universelle $\sigma(F_n)\leq\dfrac{1}{2\sqrt n}$. Pour $n=50$, on obtient $\sigma(F_{50})\leq\dfrac{1}{2\sqrt{50}}$. Comme $\sqrt{50}>7$, on a $2\sqrt{50}>14$, donc $\dfrac{1}{2\sqrt{50}}<\dfrac{1}{14}<0{,}1$.

**Étape 3 — Conclure.**\nL'écart type est bien inférieur ou égal à $0{,}1$ (il vaut environ $0{,}0707$).

> **Conclusion.** La réponse est « oui » : $\sigma(F_{50})=\sqrt{0{,}005}\approx0{,}0707\leq0{,}1$.`,
    r`**Étape 1 — Vérifier A et B.**\nLe nombre de succès vérifie $0\leq X_n\leq n$, donc en divisant par $n>0$, on obtient $0\leq F_n\leq1$ : A est vraie. De plus $E(F_n)=p$ pour tout $n\geq1$ : B est vraie.

**Étape 2 — Vérifier C.**\nÀ $p$ fixé, $p(1-p)$ est une constante et $V(F_n)=\dfrac{p(1-p)}{n}$ tend vers $0$ quand $n$ tend vers $+\infty$ : C est vraie.

**Étape 3 — Réfuter D.**\nPour $n=10$ et $p=0{,}5$, on a $V(F_{10})=\dfrac{0{,}25}{10}=0{,}025$, et non $0{,}25$ : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F_n$ prend ses valeurs dans $[0\,;\,1]$. », la proposition B : « $E(F_n)=p$ pour tout $n\geq1$. » et la proposition C : « $V(F_n)=\dfrac{p(1-p)}{n}$ tend vers $0$ quand $n$ tend vers $+\infty$, à $p$ fixé. ».`,
  ],
  "tle-probabilites-p8-s2": [
    r`**Étape 1 — Rappeler la définition.**
Pour un échantillon de taille $n$ dans les conditions d'un schéma de Bernoulli, de fréquence observée $f$, l'intervalle de confiance au niveau (approximatif) 95 % est l'intervalle $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$.

**Étape 2 — Comparer avec les autres propositions.**
La proposition A utilise $\dfrac1n$ au lieu de $\dfrac{1}{\sqrt n}$ : elle est fausse. La proposition C est centrée en $p$, qui est inconnue : elle ne peut pas être calculée à partir de l'échantillon. La proposition D utilise un rayon $\dfrac{1{,}96}{\sqrt n}$, beaucoup trop grand pour l'intervalle de confiance simplifié.

**Étape 3 — Conclure.**
La seule expression correcte est celle de la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ ».`,
    r`**Étape 1 — Identifier la formule de la demi-largeur.**
La demi-largeur de l'intervalle de confiance au niveau 95 % vaut $\dfrac{1}{\sqrt n}$. Ici $n=100$, donc $\sqrt n=\sqrt{100}=10$.

**Étape 2 — Calculer.**
On obtient $\dfrac{1}{\sqrt{100}}=\dfrac{1}{10}=0{,}1$. L'intervalle de confiance serait ici $[0{,}5-0{,}1\,;\,0{,}5+0{,}1]=[0{,}4\,;\,0{,}6]$.

**Étape 3 — Conclure.**
La demi-largeur demandée est $0{,}1$.

> **Conclusion.** La valeur demandée est $\dfrac{1}{\sqrt{100}}=\boxed{0{,}1}$.`,
    r`**Étape 1 — Écrire l'intervalle de confiance.**
L'intervalle de confiance au niveau 95 % est $IC=\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$.

**Étape 2 — Identifier le centre.**
Le milieu des bornes vaut $\dfrac{1}{2}\left(f-\dfrac{1}{\sqrt n}+f+\dfrac{1}{\sqrt n}\right)=\dfrac{1}{2}\times2f=f$. L'intervalle est donc symétrique autour de $f$.

**Étape 3 — Conclure.**
L'intervalle de confiance est bien centré en la fréquence observée $f$, et non en la proportion inconnue $p$.

> **Conclusion.** La réponse est « oui » : $IC=\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ est centré en $f$.`,
    r`**Étape 1 — Vérifier A, B et C.**
Par définition, $IC=\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ : A est vraie. La demi-largeur est la différence entre la borne supérieure et le centre : $\dfrac{1}{\sqrt n}$ : B est vraie. La longueur est la différence des bornes : $\left(f+\dfrac{1}{\sqrt n}\right)-\left(f-\dfrac{1}{\sqrt n}\right)=\dfrac{2}{\sqrt n}$ : C est vraie.

**Étape 2 — Réfuter D.**
Le centre de l'intervalle de confiance est la fréquence observée $f$, et non la proportion inconnue $p$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'intervalle de confiance au niveau 95 % est $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. », la proposition B : « Sa demi-largeur vaut $\dfrac{1}{\sqrt n}$. » et la proposition C : « Sa longueur vaut $\dfrac{2}{\sqrt n}$. ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=400$, on a $\sqrt{400}=20$, donc la demi-largeur vaut $\dfrac{1}{\sqrt{400}}=\dfrac{1}{20}=0{,}05$.

**Étape 2 — Construire l'intervalle.**
La fréquence observée est $f=0{,}6$. Les bornes sont $0{,}6-0{,}05=0{,}55$ et $0{,}6+0{,}05=0{,}65$. L'intervalle de confiance au niveau 95 % est donc $[0{,}55\,;\,0{,}65]$.

**Étape 3 — Éliminer les autres propositions.**
Les intervalles $[0{,}58\,;\,0{,}62]$ et $[0{,}56\,;\,0{,}64]$ ont des demi-largeurs trop petites, et $[0{,}4\,;\,0{,}8]$ est beaucoup trop large. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $[0{,}55\,;\,0{,}65]$ ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=2\,500$, on a $\sqrt{2\,500}=50$, donc $\dfrac{1}{\sqrt n}=\dfrac{1}{50}=0{,}02$.

**Étape 2 — Construire l'intervalle.**
Avec $f=0{,}52$, les bornes sont $0{,}52-0{,}02=0{,}50$ et $0{,}52+0{,}02=0{,}54$. L'intervalle de confiance au niveau 95 % est donc $[0{,}50\,;\,0{,}54]$.

**Étape 3 — Éliminer les autres propositions.**
L'intervalle $[0{,}48\,;\,0{,}56]$ a une demi-largeur $0{,}04$, $[0{,}51\,;\,0{,}53]$ a une demi-largeur $0{,}01$ et $[0{,}49\,;\,0{,}55]$ a une demi-largeur $0{,}03$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $[0{,}50\,;\,0{,}54]$ ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=100$, on a $\sqrt n=10$, donc la demi-largeur de l'intervalle de confiance au niveau 95 % vaut $\dfrac{1}{\sqrt{100}}=\dfrac{1}{10}=0{,}1$.

**Étape 2 — Calculer la borne supérieure.**
La borne supérieure est $f+\dfrac{1}{\sqrt n}$. Avec $f=0{,}37$, elle vaut $0{,}37+0{,}1=0{,}47$.

**Étape 3 — Conclure.**
L'intervalle de confiance est $[0{,}27\,;\,0{,}47]$, dont la borne supérieure est bien $0{,}47$.

> **Conclusion.** La valeur demandée est $f+\dfrac{1}{\sqrt n}=\boxed{0{,}47}$.`,
    r`**Étape 1 — Calculer la demi-largeur exacte.**
Pour $n=1\,600$, on a $\sqrt{1\,600}=40$, donc $\dfrac{1}{\sqrt n}=\dfrac{1}{40}=0{,}025$.

**Étape 2 — Construire l'intervalle de confiance.**
Avec $f=0{,}5$, les bornes sont $0{,}5-0{,}025=0{,}475$ et $0{,}5+0{,}025=0{,}525$. L'intervalle de confiance au niveau 95 % est donc $[0{,}475\,;\,0{,}525]$.

**Étape 3 — Comparer à la valeur proposée.**
L'intervalle $[0{,}4875\,;\,0{,}5125]$ a pour demi-largeur $0{,}0125$, ce qui ne correspond pas à $\dfrac{1}{\sqrt{1\,600}}$. La valeur proposée est donc incorrecte.

> **Conclusion.** La réponse est « non » : $d(IC)=\dfrac{1}{\sqrt{1\,600}}=0{,}025$, donc l'intervalle est $[0{,}475\,;\,0{,}525]$ et non $[0{,}4875\,;\,0{,}5125]$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n$ assez grand, le théorème de Moivre–Laplace et la majoration $\sqrt{p(1-p)}\leq\dfrac12$ donnent $P\left(p\in\left[F_n-\dfrac{1}{\sqrt n}\,;\,F_n+\dfrac{1}{\sqrt n}\right]\right)\geq0{,}95$ : A est vraie. L'intervalle observé est centré en $f$ : B est vraie.

**Étape 2 — Réfuter C.**
La demi-largeur de l'intervalle de confiance vaut $\dfrac{1}{\sqrt n}$ : elle dépend uniquement de la taille $n$ de l'échantillon, et non de la fréquence observée $f$. C est fausse.

**Étape 3 — Vérifier D.**
L'intervalle construit est l'intervalle de confiance au niveau (approximatif) 95 % : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'intervalle aléatoire $\left[F_n-\dfrac{1}{\sqrt n}\,;\,F_n+\dfrac{1}{\sqrt n}\right]$ contient $p$ avec une probabilité au moins égale à $0{,}95$ pour $n$ assez grand. », la proposition B : « L'intervalle observé $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ a pour centre $f$. » et la proposition D : « Le niveau de confiance approximatif de l'intervalle simplifié est $95\,\%$. ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=400$, on a $\sqrt n=20$, donc $\dfrac{1}{\sqrt n}=\dfrac{1}{20}=0{,}05$.

**Étape 2 — Calculer la borne inférieure.**
La borne inférieure de l'intervalle de confiance au niveau 95 % est $f-\dfrac{1}{\sqrt n}$. Avec $f=0{,}3$, elle vaut $0{,}3-0{,}05=0{,}25$.

**Étape 3 — Conclure.**
L'intervalle de confiance est $[0{,}25\,;\,0{,}35]$, dont la borne inférieure est bien $0{,}25$.

> **Conclusion.** La valeur demandée est $f-\dfrac{1}{\sqrt n}=\boxed{0{,}25}$.`,
    r`**Étape 1 — Identifier la quantité à calculer.**
La demi-largeur de l'intervalle de confiance au niveau 95 % vaut $\dfrac{1}{\sqrt n}$. Ici $n=1\,000$, donc il faut calculer $\dfrac{1}{\sqrt{1\,000}}$.

**Étape 2 — Encadrer la racine carrée.**
On sait que $31^2=961$ et $32^2=1\,024$, donc $31<\sqrt{1\,000}<32$. Ainsi $\dfrac{1}{32}<\dfrac{1}{\sqrt{1\,000}}<\dfrac{1}{31}$, soit environ $0{,}03125<0{,}0316<0{,}03226$.

**Étape 3 — Conclure.**
La meilleure approximation proposée est $0{,}0316$. Les valeurs $0{,}01$, $0{,}05$ et $0{,}1$ sont très éloignées du résultat. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}0316$ ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=2\,500$, on a $\sqrt{2\,500}=50$, donc la demi-largeur vaut $\dfrac{1}{\sqrt n}=\dfrac{1}{50}=0{,}02$.

**Étape 2 — Calculer la longueur.**
L'intervalle de confiance au niveau 95 % est $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. Sa longueur vaut donc $\dfrac{2}{\sqrt n}=2\times0{,}02=0{,}04$.

**Étape 3 — Vérifier.**
Avec $f=0{,}52$, l'intervalle est $[0{,}50\,;\,0{,}54]$ et sa longueur est $0{,}54-0{,}50=0{,}04$, ce qui confirme le résultat.

> **Conclusion.** La longueur demandée est $\dfrac{2}{\sqrt{2\,500}}=\boxed{0{,}04}$.`,
    r`**Étape 1 — Exprimer la longueur de l'intervalle.**
L'intervalle de confiance au niveau 95 % est $IC=\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. Sa longueur vaut $\left(f+\dfrac{1}{\sqrt n}\right)-\left(f-\dfrac{1}{\sqrt n}\right)=\dfrac{2}{\sqrt n}$.

**Étape 2 — Étudier la dépendance en $f$.**
Dans l'expression $\dfrac{2}{\sqrt n}$, la fréquence observée $f$ n'apparaît pas : la longueur dépend uniquement de la taille $n$ de l'échantillon.

**Étape 3 — Conclure.**
La longueur de l'intervalle de confiance ne dépend pas de la fréquence observée $f$.

> **Conclusion.** La réponse est « non » : la longueur vaut $\dfrac{2}{\sqrt n}$ et ne dépend que de $n$, pas de $f$.`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=400$, on a $\sqrt{400}=20$, donc la demi-largeur de l'intervalle de confiance au niveau 95 % vaut $\dfrac{1}{20}=0{,}05$.

**Étape 2 — Calculer la borne supérieure.**
La borne supérieure est $f+\dfrac{1}{\sqrt n}$. Avec $f=0{,}72$, on obtient $0{,}72+0{,}05=0{,}77$.

**Étape 3 — Conclure.**
L'intervalle de confiance est $[0{,}67\,;\,0{,}77]$, dont la borne supérieure est $0{,}77$.

> **Conclusion.** La valeur demandée est $f+\dfrac{1}{\sqrt n}=\boxed{0{,}77}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n=2\,500$, on a $\sqrt{2\,500}=50$, donc la demi-largeur vaut $\dfrac{1}{50}=0{,}02$ : A est vraie. Avec $f=0{,}52$, les bornes sont $0{,}52-0{,}02=0{,}50$ et $0{,}52+0{,}02=0{,}54$ : l'intervalle est $[0{,}50\,;\,0{,}54]$, donc B est vraie.

**Étape 2 — Vérifier C.**
La longueur de l'intervalle vaut la différence des bornes : $0{,}54-0{,}50=0{,}04$ : C est vraie.

**Étape 3 — Réfuter D.**
La proportion $p$ est un nombre fixe, pas une variable aléatoire : une fois l'intervalle $[0{,}50\,;\,0{,}54]$ calculé, $p$ y appartient ou n'y appartient pas. On ne peut pas dire que $p$ a une probabilité $0{,}95$ d'appartenir à cet intervalle particulier. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La demi-largeur de l'intervalle de confiance au niveau 95 % vaut $0{,}02$. », la proposition B : « L'intervalle de confiance au niveau 95 % est $[0{,}50\,;\,0{,}54]$. » et la proposition C : « La longueur de cet intervalle vaut $0{,}04$. ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=100$, on a $\sqrt n=10$, donc la demi-largeur vaut $\dfrac{1}{\sqrt{100}}=\dfrac{1}{10}=0{,}1$.

**Étape 2 — Construire l'intervalle.**
Avec $f=0{,}42$, les bornes sont $0{,}42-0{,}1=0{,}32$ et $0{,}42+0{,}1=0{,}52$. L'intervalle de confiance au niveau 95 % est donc $[0{,}32\,;\,0{,}52]$.

**Étape 3 — Éliminer les autres propositions.**
L'intervalle $[0{,}41\,;\,0{,}43]$ est centré en $0{,}42$ mais a une demi-largeur $0{,}01$, $[0{,}37\,;\,0{,}47]$ a une demi-largeur $0{,}05$ et $[0{,}22\,;\,0{,}62]$ une demi-largeur $0{,}2$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $[0{,}32\,;\,0{,}52]$ ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=400$, on a $\sqrt{400}=20$, donc $\dfrac{1}{\sqrt n}=\dfrac{1}{20}=0{,}05$.

**Étape 2 — Construire l'intervalle de confiance.**
Avec $f=0{,}3$, les bornes sont $0{,}3-0{,}05=0{,}25$ et $0{,}3+0{,}05=0{,}35$. L'intervalle de confiance au niveau 95 % est donc $[0{,}25\,;\,0{,}35]$.

**Étape 3 — Comparer à l'intervalle proposé.**
L'intervalle $[0{,}25\,;\,0{,}35]$ a bien pour centre $0{,}3$ et pour demi-largeur $0{,}05$ : il correspond exactement au calcul.

> **Conclusion.** La réponse est « oui » : pour $n=400$ et $f=0{,}3$, $d(IC)=\dfrac{1}{\sqrt{400}}=0{,}05$, donc l'intervalle de confiance au niveau 95 % est $[0{,}25\,;\,0{,}35]$.`,
    r`**Étape 1 — Vérifier A et B.**
La demi-largeur de l'intervalle de confiance est $\dfrac{1}{\sqrt n}$ : A est vraie. Pour $n$ assez grand, l'intervalle aléatoire $\left[F_n-\dfrac{1}{\sqrt n}\,;\,F_n+\dfrac{1}{\sqrt n}\right]$ contient $p$ avec une probabilité au moins égale à $0{,}95$ : B est vraie.

**Étape 2 — Réfuter C.**
Le niveau de confiance de l'intervalle simplifié est seulement approché : il résulte de l'inégalité $P\left(p\in\left[F_n-\dfrac{1}{\sqrt n}\,;\,F_n+\dfrac{1}{\sqrt n}\right]\right)\geq0{,}95$ valable pour $n$ assez grand, et non d'une égalité exacte pour tout $n$. C est fausse.

**Étape 3 — Vérifier D.**
Si l'on remplace $n$ par $2n$, la demi-largeur devient $\dfrac{1}{\sqrt{2n}}=\dfrac{1}{\sqrt2}\times\dfrac{1}{\sqrt n}$ : elle est donc divisée par $\sqrt2$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La demi-largeur de l'intervalle est $\dfrac{1}{\sqrt n}$. », la proposition B : « Avant l'échantillonnage, l'intervalle aléatoire $\left[F_n-\dfrac{1}{\sqrt n}\,;\,F_n+\dfrac{1}{\sqrt n}\right]$ contient $p$ avec une probabilité au moins égale à $0{,}95$ pour $n$ assez grand. » et la proposition D : « Augmenter $n$ divise la demi-largeur par $\sqrt 2$ lorsque $n$ est multiplié par $2$. ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=100$, on a $\sqrt n=10$, donc la demi-largeur vaut $\dfrac{1}{\sqrt{100}}=\dfrac{1}{10}=0{,}1$.

**Étape 2 — Construire l'intervalle de confiance.**
Avec $f=0{,}105$, les bornes sont $0{,}105-0{,}1=0{,}005$ et $0{,}105+0{,}1=0{,}205$. L'intervalle de confiance au niveau 95 % est donc $[0{,}005\,;\,0{,}205]$.

**Étape 3 — Vérifier l'inclusion dans $[0\,;\,1]$.**
On a $0{,}005\geq0$ et $0{,}205\leq1$ : l'intervalle $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ est bien entièrement contenu dans $[0\,;\,1]$.

> **Conclusion.** La réponse est « oui » : l'intervalle de confiance vaut $[0{,}005\,;\,0{,}205]$, qui est bien contenu dans $[0\,;\,1]$.`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, l'intervalle de confiance au niveau 95 % est $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ : A est vraie. Sa demi-largeur vaut $\dfrac{1}{\sqrt n}$, qui diminue quand $n$ augmente : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
Le centre de l'intervalle est la fréquence observée $f$, et non la proportion inconnue $p$ : C est fausse. Pour $n=100$ et $f=0{,}6$, on a $\sqrt n=10$, donc une demi-largeur de $0{,}1$ et un intervalle $[0{,}6-0{,}1\,;\,0{,}6+0{,}1]=[0{,}5\,;\,0{,}7]$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour un échantillon de taille $n$ et de fréquence observée $f$, il s'écrit $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. », la proposition B : « Sa demi-largeur est d'autant plus petite que $n$ est grand. » et la proposition D : « Pour $n=100$ et $f=0{,}6$, il vaut $[0{,}5\,;\,0{,}7]$. ».`,
  ],
  "tle-probabilites-p8-s3": [
    r`**Étape 1 — Distinguer le paramètre et l'échantillon.**
La proportion $p$ est un nombre fixe, inconnu : elle ne varie pas d'un échantillon à l'autre. En revanche, la fréquence $F_n$ dépend de l'échantillon prélevé, et l'intervalle $\left[F_n-\dfrac{1}{\sqrt n}\,;\,F_n+\dfrac{1}{\sqrt n}\right]$ est aléatoire avant le prélèvement.

**Étape 2 — Interpréter le niveau de confiance.**
Dire « niveau 95 % », c'est dire que si l'on répétait un très grand nombre de fois le prélèvement d'un échantillon de taille $n$ dans les mêmes conditions, environ $95\,\%$ des intervalles ainsi calculés contiendraient $p$. La proposition A traduit exactement cette interprétation.

**Étape 3 — Éliminer les autres propositions.**
La proposition B attribue une probabilité à un événement portant sur le nombre fixe $p$ pour un intervalle déjà calculé : c'est incorrect. La proposition C décrit la fréquence observée dans l'échantillon, et non le niveau de confiance. La proposition D confond intervalle de confiance et ensemble des valeurs possibles de $p$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Si l'on répétait un très grand nombre de fois le prélèvement d'un échantillon de taille $n$, environ $95\,\%$ des intervalles obtenus contiendraient $p$. ».`,
    r`**Étape 1 — Écrire l'intervalle de confiance.**
Pour $n=1\,000$ et $f=0{,}52$, l'intervalle de confiance au niveau 95 % est $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. La borne supérieure est donc $f+\dfrac{1}{\sqrt n}$.

**Étape 2 — Calculer la demi-largeur.**
On a $\dfrac{1}{\sqrt{1\,000}}\approx\dfrac{1}{31{,}623}\approx0{,}03162$.

**Étape 3 — Calculer la borne supérieure.**
La borne supérieure vaut $0{,}52+0{,}03162=0{,}55162$, soit $0{,}552$ à $10^{-3}$ près. L'intervalle est approximativement $[0{,}488\,;\,0{,}552]$.

> **Conclusion.** La borne supérieure demandée est $f+\dfrac{1}{\sqrt{1\,000}}\approx\boxed{0{,}552}$.`,
    r`**Étape 1 — Identifier la nature de p.**
La proportion $p$ est une caractéristique de la population : c'est un nombre fixe, qui existe indépendamment de tout échantillon. Le fait qu'elle soit inconnue ne la rend pas aléatoire.

**Étape 2 — Localiser l'aléa.**
L'aléa provient du choix de l'échantillon : avant le prélèvement, la fréquence $F_n$ est une variable aléatoire, et c'est elle qui rend l'intervalle de confiance aléatoire.

**Étape 3 — Conclure.**
La proportion $p$ n'est pas aléatoire : c'est un nombre fixe, que l'on cherche à estimer.

> **Conclusion.** La réponse est « oui » : la proportion inconnue $p$ est un nombre fixe, non aléatoire ; l'aléa porte sur la fréquence $F_n$ et sur l'intervalle construit avant le prélèvement.`,
    r`**Étape 1 — Vérifier A et B.**
$p$ est un paramètre fixe de la population, même s'il est inconnu : A est vraie. L'aléa réside dans l'échantillonnage : la fréquence $F_n$ est aléatoire avant le prélèvement, donc l'intervalle de confiance $\left[F_n-\dfrac{1}{\sqrt n}\,;\,F_n+\dfrac{1}{\sqrt n}\right]$ l'est aussi : B est vraie.

**Étape 2 — Réfuter C.**
Une fois l'échantillon prélevé et la fréquence observée $f$ calculée, l'intervalle $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ est un intervalle fixe, déterminé : il n'est plus aléatoire. C est fausse.

**Étape 3 — Réfuter D.**
$p$ étant un nombre fixe, soit il appartient à l'intervalle particulier obtenu, soit il n'y appartient pas. Le niveau $95\,\%$ qualifie la méthode de construction, pas la probabilité d'appartenance de $p$ à un intervalle déjà calculé. D est fausse. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $p$ est un nombre fixe, inconnu. » et la proposition B : « L'aléa porte sur l'échantillon, donc sur la fréquence $F_n$ et sur l'intervalle de confiance construit avant le prélèvement. ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=400$, on a $\sqrt{400}=20$, donc $\dfrac{1}{\sqrt n}=\dfrac{1}{20}=0{,}05$.

**Étape 2 — Construire l'intervalle.**
Avec $f=0{,}6$, les bornes sont $0{,}6-0{,}05=0{,}55$ et $0{,}6+0{,}05=0{,}65$. L'intervalle de confiance au niveau 95 % est donc $[0{,}55\,;\,0{,}65]$.

**Étape 3 — Éliminer les autres propositions.**
L'intervalle $[0{,}5\,;\,0{,}7]$ a une demi-largeur $0{,}1$, $[0{,}575\,;\,0{,}625]$ a une demi-largeur $0{,}025$ et $[0{,}4\,;\,0{,}8]$ est beaucoup trop large. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $[0{,}55\,;\,0{,}65]$ ».`,
    r`**Étape 1 — Identifier la nature de $p$ et de l'intervalle.**
La proportion $p$ est un nombre fixe, inconnu, qui n'est pas aléatoire. L'intervalle $[0{,}55\,;\,0{,}65]$ est un intervalle particulier, déjà calculé : il contient $p$ ou ne le contient pas.

**Étape 2 — Distinguer les deux rédactions.**
On ne peut donc pas écrire que $p$ a une probabilité $0{,}95$ d'appartenir à cet intervalle précis : les propositions A et C sont fausses. La rédaction correcte consiste à dire que l'on estime $p$ avec un niveau de confiance de $95\,\%$ par l'intervalle $[0{,}55\,;\,0{,}65]$, ce qui décrit la méthode employée.

**Étape 3 — Réfuter D.**
La fréquence observée $f=0{,}6$ est le centre de l'intervalle, donc elle y appartient toujours : la proposition D n'a pas de sens. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « On peut estimer $p$ avec un niveau de confiance de $95\,\%$ par l'intervalle $[0{,}55\,;\,0{,}65]$. ».`,
    r`**Étape 1 — Écrire la borne supérieure.**
Pour $n=800$ et $f=0{,}46$, l'intervalle de confiance au niveau 95 % est $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. Sa borne supérieure est $f+\dfrac{1}{\sqrt n}$.

**Étape 2 — Calculer la demi-largeur.**
On donne $\sqrt{800}\approx28{,}284$, donc $\dfrac{1}{\sqrt{800}}\approx\dfrac{1}{28{,}284}\approx0{,}03536$.

**Étape 3 — Calculer la borne supérieure.**
On obtient $0{,}46+0{,}03536=0{,}49536$, soit $0{,}4954$ à $10^{-4}$ près. L'intervalle est approximativement $[0{,}4246\,;\,0{,}4954]$.

> **Conclusion.** La borne supérieure demandée est $f+\dfrac{1}{\sqrt{800}}\approx\boxed{0{,}4954}$.`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=1\,000$, on a $\sqrt{1\,000}\approx31{,}623$, donc $\dfrac{1}{\sqrt{1\,000}}\approx0{,}03162$. L'intervalle de confiance est donc approximativement $[0{,}52-0{,}0316\,;\,0{,}52+0{,}0316]=[0{,}4884\,;\,0{,}5516]$.

**Étape 2 — Situer $0{,}5$ par rapport à l'intervalle.**
On a $0{,}4884<0{,}5<0{,}5516$ : la valeur $0{,}5$ appartient à l'intervalle de confiance.

**Étape 3 — Conclure.**
L'intervalle contient $0{,}5$ : les valeurs $p=0{,}5$ et des valeurs voisines sont compatibles avec l'échantillon observé. On ne peut donc pas conclure que $p>0{,}5$ au niveau de confiance 95 %.

> **Conclusion.** La réponse est « non » : l'intervalle $[0{,}488\,;\,0{,}552]$ contient $0{,}5$, donc on ne peut pas conclure que $p>0{,}5$.`,
    r`**Étape 1 — Vérifier A, C et D.**
L'intervalle $[0{,}4884\,;\,0{,}5516]$ vérifie $0{,}4884<0{,}5<0{,}5516$ : il contient $0{,}5$, donc A est vraie. Sa demi-largeur est $\dfrac{1}{\sqrt{1\,000}}\approx0{,}0316$ : C est vraie. Puisque $0{,}5$ appartient à l'intervalle, les valeurs $p$ inférieures et supérieures à $0{,}5$ restent compatibles avec l'échantillon : on ne peut pas trancher, donc D est vraie.

**Étape 2 — Réfuter B.**
L'intervalle contient $0{,}5$, ce qui interdit précisément de conclure que $p>0{,}5$ au niveau de confiance 95 %. B est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'intervalle contient $0{,}5$. », la proposition C : « La demi-largeur de l'intervalle vaut environ $0{,}0316$. » et la proposition D : « À ce niveau de confiance, on ne peut pas trancher entre $p<0{,}5$ et $p>0{,}5$. ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=1\,600$, on a $\sqrt{1\,600}=40$, donc $\dfrac{1}{\sqrt n}=\dfrac{1}{40}=0{,}025$.

**Étape 2 — Calculer la borne inférieure.**
La borne inférieure de l'intervalle de confiance au niveau 95 % est $f-\dfrac{1}{\sqrt n}$. Avec $f=0{,}71$, elle vaut $0{,}71-0{,}025=0{,}685$.

**Étape 3 — Conclure.**
L'intervalle de confiance est $[0{,}685\,;\,0{,}735]$ : comme il est entièrement supérieur à $0{,}5$, on pourrait conclure ici que $p>0{,}5$ au niveau de confiance 95 %.

> **Conclusion.** La borne inférieure demandée est $f-\dfrac{1}{\sqrt{1\,600}}=\boxed{0{,}685}$.`,
    r`**Étape 1 — Interpréter la répétition des prélèvements.**
Si l'on répète un très grand nombre de fois le prélèvement d'un échantillon de taille $n$ dans les mêmes conditions, chaque échantillon donne une fréquence observée $f$ différente et donc un intervalle de confiance différent. Les intervalles ne sont pas tous identiques.

**Étape 2 — Appliquer la signification du niveau 95 %.**
Le niveau de confiance de $95\,\%$ signifie que la méthode de construction produit des intervalles qui contiennent $p$ dans environ $95\,\%$ des cas. Sur un très grand nombre de répétitions, environ $95\,\%$ des intervalles obtenus contiennent donc $p$, et environ $5\,\%$ ne le contiennent pas.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse car $f$ varie, la proposition B inverse les proportions $95\,\%$ et $5\,\%$, et la proposition C attribue à tort une probabilité au contenu d'un intervalle particulier. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « Environ $95\,\%$ des intervalles obtenus contiennent $p$. ».`,
    r`**Étape 1 — Écrire la borne inférieure.**
Pour $n=800$ et $f=0{,}46$, la borne inférieure de l'intervalle de confiance au niveau 95 % est $f-\dfrac{1}{\sqrt n}$.

**Étape 2 — Calculer la demi-largeur.**
Avec $\sqrt{800}\approx28{,}284$, on obtient $\dfrac{1}{\sqrt{800}}\approx\dfrac{1}{28{,}284}\approx0{,}03536$.

**Étape 3 — Calculer la borne inférieure.**
La borne inférieure vaut $0{,}46-0{,}03536=0{,}42464$, soit $0{,}4246$ à $10^{-4}$ près. L'intervalle est approximativement $[0{,}4246\,;\,0{,}4954]$.

> **Conclusion.** La borne inférieure demandée est $f-\dfrac{1}{\sqrt{800}}\approx\boxed{0{,}4246}$.`,
    r`**Étape 1 — Construire l'intervalle de confiance.**
Pour $n=800$ et $f=0{,}46$, on a $\sqrt{800}\approx28{,}284$, donc $\dfrac{1}{\sqrt{800}}\approx0{,}03536$. L'intervalle de confiance au niveau 95 % est approximativement $[0{,}46-0{,}0354\,;\,0{,}46+0{,}0354]=[0{,}4246\,;\,0{,}4954]$.

**Étape 2 — Comparer l'intervalle à la valeur $0{,}5$.**
On a $0{,}4954<0{,}5$ : la valeur $0{,}5$ n'appartient pas à l'intervalle de confiance, et l'intervalle est entièrement situé sous $0{,}5$.

**Étape 3 — Conclure.**
Au niveau de confiance 95 %, les valeurs de $p$ compatibles avec l'échantillon sont toutes inférieures à $0{,}5$ : on peut donc conclure que $p<0{,}5$.

> **Conclusion.** La réponse est « oui » : l'intervalle $[0{,}4246\,;\,0{,}4954]$ est entièrement inférieur à $0{,}5$, donc on peut conclure que $p<0{,}5$ au niveau de confiance 95 %.`,
    r`**Étape 1 — Exprimer la longueur de l'intervalle.**
L'intervalle de confiance au niveau 95 % est $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. Sa longueur vaut $\left(f+\dfrac{1}{\sqrt n}\right)-\left(f-\dfrac{1}{\sqrt n}\right)=\dfrac{2}{\sqrt n}$.

**Étape 2 — Calculer pour $n=900$.**
On a $\sqrt{900}=30$, donc la longueur vaut $\dfrac{2}{30}=\dfrac{1}{15}\approx0{,}06667$.

**Étape 3 — Arrondir.**
À $10^{-4}$ près, la longueur est $0{,}0667$. On vérifie que la demi-largeur vaut $\dfrac{1}{30}\approx0{,}0333$, le double donnant bien $0{,}0667$.

> **Conclusion.** La longueur demandée est $\dfrac{2}{\sqrt{900}}=\dfrac{1}{15}\approx\boxed{0{,}0667}$.`,
    r`**Étape 1 — Vérifier A et B.**
L'intervalle $[0{,}4246\,;\,0{,}4954]$ a une borne supérieure $0{,}4954<0{,}5$ : il est entièrement inférieur à $0{,}5$, donc A est vraie. Toutes les valeurs compatibles avec l'échantillon étant inférieures à $0{,}5$, on peut conclure que $p<0{,}5$ au niveau de confiance 95 % : B est vraie.

**Étape 2 — Réfuter C.**
On a $0{,}4954<0{,}5$, donc l'intervalle ne contient pas $0{,}5$ : la proposition C est fausse.

**Étape 3 — Vérifier D.**
Si l'on testait l'hypothèse $p=0{,}5$, la valeur $0{,}5$ serait en dehors de l'intervalle de confiance à $95\,\%$ : cette hypothèse serait rejetée au seuil de $5\,\%$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'intervalle est entièrement inférieur à $0{,}5$. », la proposition B : « Au niveau de confiance $95\,\%$, on peut conclure que $p<0{,}5$. » et la proposition D : « L'hypothèse $p=0{,}5$ serait rejetée au seuil de $5\,\%$. ».`,
    r`**Étape 1 — Identifier la confusion.**
Le statisticien écrit « la probabilité que $p$ soit dans l'intervalle est $0{,}95$ ». Or $p$ est un nombre fixe, inconnu : il n'est pas aléatoire. Une fois l'intervalle $[0{,}55\,;\,0{,}65]$ calculé, $p$ y est ou n'y est pas ; il n'y a pas de probabilité attachée à cet événement.

**Étape 2 — Formuler la critique correcte.**
Le niveau de confiance de $95\,\%$ qualifie la méthode de construction : sur un grand nombre de répétitions de l'échantillonnage, environ $95\,\%$ des intervalles obtenus contiendraient $p$. La proposition B énonce correctement cette critique.

**Étape 3 — Éliminer les autres propositions.**
La proposition A valide l'erreur, la proposition C propose un intervalle centré en $p$, ce qui est impossible puisque $p$ est inconnue, et la proposition D remplace arbitrairement $0{,}95$ par $0{,}05$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Il confond $p$, nombre fixe, avec une variable aléatoire : le niveau de confiance porte sur la méthode, pas sur l'intervalle particulier. ».`,
    r`**Étape 1 — Situer l'aléa.**
Avant le prélèvement, la fréquence $F_n$ est aléatoire et l'intervalle $\left[F_n-\dfrac{1}{\sqrt n}\,;\,F_n+\dfrac{1}{\sqrt n}\right]$ l'est aussi. Après le prélèvement, l'intervalle $[0{,}55\,;\,0{,}65]$ est un intervalle fixe, entièrement déterminé.

**Étape 2 — Situer $p$.**
La proportion $p$ est un nombre fixe, inconnu. Pour cet intervalle particulier, $p$ y appartient ou n'y appartient pas : on ne peut pas lui attribuer une probabilité de $0{,}95$.

**Étape 3 — Conclure.**
Dire que « $p$ a une probabilité de $0{,}95$ d'appartenir à $[0{,}55\,;\,0{,}65]$ » est une formulation incorrecte : le niveau de confiance porte sur la méthode, pas sur l'intervalle particulier.

> **Conclusion.** La réponse est « non » : $p$ est un nombre fixe ; pour l'intervalle particulier $[0{,}55\,;\,0{,}65]$, on ne peut pas dire que $p$ a une probabilité de $0{,}95$ d'y appartenir.`,
    r`**Étape 1 — Vérifier A.**
La proportion $p$ est un paramètre fixe de la population : elle n'est pas aléatoire, même si elle est inconnue. A est vraie.

**Étape 2 — Réfuter B.**
Pour un intervalle particulier $[0{,}55\,;\,0{,}65]$, $p$ est un nombre fixe : il y est ou n'y est pas. Écrire que la probabilité que $p$ y soit vaut $0{,}95$ revient à traiter $p$ comme une variable aléatoire. B est fausse.

**Étape 3 — Vérifier C et D.**
En répétant un très grand nombre de fois le prélèvement d'un échantillon de taille $n$, environ $95\,\%$ des intervalles obtenus contiendraient $p$ : c'est la signification du niveau de confiance, donc C est vraie. L'aléa porte sur l'échantillon et sur l'intervalle $IC$ construit avant le prélèvement, donc D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $p$ est un nombre fixe, inconnu, qui n'est pas aléatoire. », la proposition C : « Si l'on répétait un très grand nombre de fois le prélèvement d'un échantillon de taille $n$, environ $95\,\%$ des intervalles obtenus contiendraient $p$. » et la proposition D : « L'aléa porte sur l'échantillon et sur l'intervalle $IC$ construit avant le prélèvement. ».`,
    r`**Étape 1 — Construire l'intervalle de confiance.**
Pour $n=1\,000$ et $f=0{,}54$, on a $\sqrt{1\,000}\approx31{,}623$, donc $\dfrac{1}{\sqrt{1\,000}}\approx0{,}03162$. L'intervalle de confiance est approximativement $[0{,}54-0{,}0316\,;\,0{,}54+0{,}0316]=[0{,}5084\,;\,0{,}5716]$, soit $[0{,}508\,;\,0{,}572]$ à $10^{-3}$ près.

**Étape 2 — Comparer l'intervalle à la valeur $0{,}5$.**
On a $0{,}508>0{,}5$ : l'intervalle est entièrement situé au-dessus de $0{,}5$, donc $0{,}5$ n'y appartient pas.

**Étape 3 — Conclure.**
Toutes les valeurs de $p$ compatibles avec l'échantillon au niveau de confiance 95 % sont supérieures à $0{,}5$ : on peut donc conclure que $p>0{,}5$.

> **Conclusion.** La réponse est « oui » : l'intervalle $[0{,}508\,;\,0{,}572]$ est entièrement supérieur à $0{,}5$, donc on peut conclure que $p>0{,}5$ au niveau de confiance 95 %.`,
    r`**Étape 1 — Vérifier A, B et C.**
La rédaction « on peut estimer $p$ avec un niveau de confiance de $95\,\%$ par l'intervalle $[0{,}488\,;\,0{,}552]$ » est correcte : elle décrit la démarche d'estimation sans attribuer de probabilité à $p$. A est vraie. L'intervalle contient $0{,}5$, donc on ne peut pas trancher entre $p<0{,}5$ et $p>0{,}5$ : B est vraie. Le centre de l'intervalle est $\dfrac{0{,}488+0{,}552}{2}=0{,}52=f$ : C est vraie.

**Étape 2 — Réfuter D.**
Affirmer que $p$ a une probabilité de $0{,}95$ d'appartenir à l'intervalle $[0{,}488\,;\,0{,}552]$ revient à considérer $p$ comme aléatoire. Or $p$ est un nombre fixe : pour cet intervalle particulier, il y est ou n'y est pas. D est fausse.

**Étape 3 — Conclure.**
Les rédactions correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On peut estimer $p$ avec un niveau de confiance de $95\,\%$ par l'intervalle $[0{,}488\,;\,0{,}552]$. », la proposition B : « À ce niveau de confiance, on ne peut pas trancher entre $p<0{,}5$ et $p>0{,}5$. » et la proposition C : « L'intervalle est centré en la fréquence observée $f=0{,}52$. ».`,
  ],
  "tle-probabilites-p8-s4": [
    r`**Étape 1 — Écrire la condition de précision.**
La demi-largeur de l'intervalle de confiance au niveau 95 % vaut $\dfrac{1}{\sqrt n}$. On veut qu'elle soit inférieure ou égale à $d$, ce qui s'écrit $\dfrac{1}{\sqrt n}\leq d$.

**Étape 2 — Résoudre l'inéquation.**
Les deux membres sont strictement positifs : on peut inverser, ce qui donne $\sqrt n\geq\dfrac{1}{d}$, puis élever au carré : $n\geq\dfrac{1}{d^2}$.

**Étape 3 — Éliminer les autres propositions.**
Les propositions B, C et D donnent des conditions en $\dfrac{1}{d}$ ou $\dfrac{2}{d}$, qui ne sont pas homogènes à un carré : elles sont fausses. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $n\geq\dfrac{1}{d^2}$ ».`,
    r`**Étape 1 — Traduire la condition.**
Pour une demi-largeur au plus $0{,}05$, on impose $\dfrac{1}{\sqrt n}\leq0{,}05$, ce qui équivaut à $\sqrt n\geq\dfrac{1}{0{,}05}=20$.

**Étape 2 — Élever au carré.**
On obtient $n\geq20^2=400$. La plus petite taille entière convenant est donc $n=400$.

**Étape 3 — Vérifier.**
Pour $n=400$, on a $\sqrt{400}=20$ et $\dfrac{1}{\sqrt{400}}=\dfrac{1}{20}=0{,}05$, qui est bien inférieur ou égal à $0{,}05$. Pour $n=399$, la demi-largeur serait strictement supérieure à $0{,}05$.

> **Conclusion.** La taille minimale demandée est $n=\boxed{400}$.`,
    r`**Étape 1 — Exprimer la demi-largeur.**
L'intervalle de confiance au niveau 95 % est $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. Sa demi-largeur vaut donc $\dfrac{1}{\sqrt n}$.

**Étape 2 — Identifier les variables mises en jeu.**
Dans l'expression $\dfrac{1}{\sqrt n}$, seule la taille $n$ de l'échantillon apparaît. La fréquence observée $f$ n'intervient que dans le centre de l'intervalle, pas dans sa largeur.

**Étape 3 — Conclure.**
La demi-largeur ne dépend pas de la fréquence observée $f$ : elle est entièrement déterminée par la taille $n$.

> **Conclusion.** La réponse est « non » : la demi-largeur vaut $\dfrac{1}{\sqrt n}$ et ne dépend que de $n$, pas de la fréquence observée $f$.`,
    r`**Étape 1 — Vérifier A et B.**
La demi-largeur de l'intervalle de confiance au niveau 95 % est $\dfrac{1}{\sqrt n}$ : A est vraie. La condition $\dfrac{1}{\sqrt n}\leq d$ équivaut à $n\geq\dfrac{1}{d^2}$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour $d=0{,}02$, on a $d^2=0{,}0004$, donc $\dfrac{1}{d^2}=\dfrac{1}{0{,}0004}=2\,500$. La taille minimale est bien $n=2\,500$ : C est vraie.

**Étape 3 — Réfuter D.**
Pour $d=0{,}05$, on a $d^2=0{,}0025$, donc $\dfrac{1}{d^2}=\dfrac{1}{0{,}0025}=400$, et non $200$ : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La demi-largeur de l'intervalle de confiance au niveau 95 % vaut $\dfrac{1}{\sqrt n}$. », la proposition B : « Pour une demi-largeur au plus $d$, il faut $n\geq\dfrac{1}{d^2}$. » et la proposition C : « Pour $d=0{,}02$, la taille minimale est $n=2\,500$. ».`,
    r`**Étape 1 — Traduire la condition.**
Pour une demi-largeur au plus $0{,}01$, on impose $\dfrac{1}{\sqrt n}\leq0{,}01$, soit $\sqrt n\geq\dfrac{1}{0{,}01}=100$.

**Étape 2 — Élever au carré.**
On obtient $n\geq100^2=10\,000$. La plus petite taille entière convenant est donc $n=10\,000$.

**Étape 3 — Éliminer les autres propositions.**
Pour $n=100$, la demi-largeur vaut $0{,}1$ ; pour $n=1\,000$, elle vaut environ $0{,}0316$ ; pour $n=20\,000$, elle vaut environ $0{,}00707$, ce qui est suffisant mais pas minimal. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $n\geq10\,000$ ».`,
    r`**Étape 1 — Relier la marge à la taille.**
La condition pour une demi-largeur au plus $d$ est $n\geq\dfrac{1}{d^2}$. Si la nouvelle marge est $d'=\dfrac{d}{2}$, la taille nécessaire devient $n'\geq\dfrac{1}{(d/2)^2}=\dfrac{4}{d^2}$.

**Étape 2 — Comparer les deux tailles.**
On a donc $n'=4\times\dfrac{1}{d^2}$ : la taille minimale est multipliée par $4$ lorsque la marge est divisée par $2$. Ce phénomène s'appelle les rendements décroissants de l'échantillonnage.

**Étape 3 — Éliminer les autres propositions.**
Multiplier par $2$ ne suffit pas, car la racine carrée de $2$ n'est pas $2$. Le facteur $\sqrt2$ interviendrait si l'on multipliait la taille par $2$ pour obtenir une demi-largeur divisée par $\sqrt2$. Le facteur $8$ surestime largement l'effet. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Traduire la condition.**
Pour une demi-largeur au plus $0{,}04$, on impose $\dfrac{1}{\sqrt n}\leq0{,}04$, ce qui équivaut à $\sqrt n\geq\dfrac{1}{0{,}04}=25$.

**Étape 2 — Élever au carré.**
On obtient $n\geq25^2=625$. La plus petite taille entière convenant est donc $n=625$.

**Étape 3 — Vérifier.**
Pour $n=625$, on a $\sqrt{625}=25$ et $\dfrac{1}{25}=0{,}04$ : la demi-largeur est exactement égale à $0{,}04$, donc la condition est satisfaite.

> **Conclusion.** La taille minimale demandée est $n=\boxed{625}$.`,
    r`**Étape 1 — Exprimer la demi-largeur.**
La demi-largeur de l'intervalle de confiance au niveau 95 % vaut $\dfrac{1}{\sqrt n}$. Si l'on multiplie la taille par $2$, la nouvelle demi-largeur est $\dfrac{1}{\sqrt{2n}}$.

**Étape 2 — Comparer les deux demi-largeurs.**
On a $\dfrac{1}{\sqrt{2n}}=\dfrac{1}{\sqrt2}\times\dfrac{1}{\sqrt n}$. La demi-largeur est donc divisée par $\sqrt2\approx1{,}414$, et non par $2$.

**Étape 3 — Conclure.**
Pour diviser la demi-largeur par $2$, il faut multiplier la taille par $2^2=4$ : multiplier par $2$ ne suffit pas.

> **Conclusion.** La réponse est « non » : multiplier $n$ par $2$ divise la demi-largeur $\dfrac{1}{\sqrt n}$ par $\sqrt2$ seulement ; il faut multiplier $n$ par $4$ pour la diviser par $2$.`,
    r`**Étape 1 — Vérifier A.**
La demi-largeur $\dfrac{1}{\sqrt n}$ ne fait intervenir que la taille $n$ : elle ne dépend pas de la fréquence observée $f$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
Multiplier $n$ par $2$ donne une demi-largeur $\dfrac{1}{\sqrt{2n}}=\dfrac{1}{\sqrt2}\times\dfrac{1}{\sqrt n}$, divisée par $\sqrt2$ et non par $2$ : B est fausse. Pour $n=100$, on a $\sqrt{100}=10$ et $\dfrac{1}{10}=0{,}1$ : C est vraie.

**Étape 3 — Vérifier D.**
Pour $n=400$, on a $\sqrt{400}=20$ et $\dfrac{1}{20}=0{,}05$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La demi-largeur $\dfrac{1}{\sqrt n}$ ne dépend pas de la fréquence observée $f$. », la proposition C : « Pour $n=100$, la demi-largeur vaut $0{,}1$. » et la proposition D : « Pour $n=400$, la demi-largeur vaut $0{,}05$. ».`,
    r`**Étape 1 — Traduire la condition.**
Pour une demi-largeur au plus $0{,}025$, on impose $\dfrac{1}{\sqrt n}\leq0{,}025$, ce qui équivaut à $\sqrt n\geq\dfrac{1}{0{,}025}=40$.

**Étape 2 — Élever au carré.**
On obtient $n\geq40^2=1\,600$. La plus petite taille entière convenant est donc $n=1\,600$.

**Étape 3 — Vérifier.**
Pour $n=1\,600$, on a $\sqrt{1\,600}=40$ et $\dfrac{1}{40}=0{,}025$. La demi-largeur est exactement égale à $0{,}025$, donc la condition est satisfaite.

> **Conclusion.** La taille minimale demandée est $n=\boxed{1600}$.`,
    r`**Étape 1 — Traduire la condition.**
Pour une demi-largeur au plus $0{,}03$, on impose $\dfrac{1}{\sqrt n}\leq0{,}03$, ce qui équivaut à $\sqrt n\geq\dfrac{1}{0{,}03}=\dfrac{100}{3}$.

**Étape 2 — Élever au carré.**
On obtient $n\geq\left(\dfrac{100}{3}\right)^2=\dfrac{10\,000}{9}\approx1\,111{,}11$. La taille $n$ devant être un entier, la plus petite valeur possible est $n=1\,112$.

**Étape 3 — Éliminer les autres propositions.**
La valeur $n=1\,111$ donne $\sqrt n<33{,}34$, donc une demi-largeur supérieure à $0{,}03$ ; $n=34$ est très insuffisant et $n=1\,000$ donne environ $0{,}0316$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $n\geq1\,112$ ».`,
    r`**Étape 1 — Traduire la condition.**
Pour une demi-largeur au plus $0{,}015$, on impose $\dfrac{1}{\sqrt n}\leq0{,}015$, ce qui équivaut à $\sqrt n\geq\dfrac{1}{0{,}015}=\dfrac{200}{3}$.

**Étape 2 — Élever au carré.**
On obtient $n\geq\left(\dfrac{200}{3}\right)^2=\dfrac{40\,000}{9}\approx4\,444{,}44$. La plus petite taille entière convenant est donc $n=4\,445$.

**Étape 3 — Vérifier.**
On contrôle que $4\,444$ est trop petit, car $4\,444<\dfrac{40\,000}{9}$ : pour $n=4\,444$, la demi-largeur est strictement supérieure à $0{,}015$. Pour $n=4\,445$, elle est inférieure ou égale à $0{,}015$.

> **Conclusion.** La taille minimale demandée est $n=\boxed{4445}$.`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=900$, on a $\sqrt{900}=30$, donc la demi-largeur vaut $\dfrac{1}{\sqrt{900}}=\dfrac{1}{30}$.

**Étape 2 — Comparer à $0{,}035$.**
On a $\dfrac{1}{30}\approx0{,}0333$. Or $0{,}0333<0{,}035$, donc la demi-largeur est inférieure à $0{,}035$.

**Étape 3 — Conclure.**
La demi-largeur $\dfrac{1}{30}$ est bien inférieure ou égale à $0{,}035$.

> **Conclusion.** La réponse est « oui » : pour $n=900$, $\dfrac{1}{\sqrt{900}}=\dfrac{1}{30}\approx0{,}0333\leq0{,}035$.`,
    r`**Étape 1 — Traduire l'inégalité stricte.**
On veut $\dfrac{1}{\sqrt n}<0{,}05$. Comme les deux membres sont strictement positifs, cela équivaut à $\sqrt n>\dfrac{1}{0{,}05}=20$, puis à $n>20^2=400$.

**Étape 2 — Chercher le plus petit entier.**
Les entiers strictement supérieurs à $400$ commencent à $401$. La plus petite taille possible est donc $n=401$.

**Étape 3 — Vérifier.**
Pour $n=400$, la demi-largeur vaut exactement $0{,}05$, ce qui ne convient pas car l'inégalité est stricte. Pour $n=401$, on a $\sqrt{401}\approx20{,}025$ et $\dfrac{1}{\sqrt{401}}\approx0{,}04994<0{,}05$.

> **Conclusion.** La plus petite taille entière demandée est $n=\boxed{401}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n=1\,000$, on a $\sqrt{1\,000}\approx31{,}62$, donc la demi-largeur vaut $\dfrac{1}{\sqrt{1\,000}}\approx0{,}0316$ : A est vraie. Pour une demi-largeur au plus $0{,}02$, la condition est $n\geq\dfrac{1}{0{,}02^2}=\dfrac{1}{0{,}0004}=2\,500$ : B est vraie.

**Étape 2 — Réfuter C.**
En doublant la taille, on obtient $n=2\,000$, donc une demi-largeur $\dfrac{1}{\sqrt{2\,000}}\approx0{,}0224>0{,}02$ : C est fausse.

**Étape 3 — Vérifier D.**
La demi-largeur passe de $0{,}03162$ à $0{,}02$, soit un quotient $\dfrac{0{,}03162}{0{,}02}\approx1{,}58$ : elle est bien divisée par environ $1{,}58$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La demi-largeur actuelle est d'environ $0{,}0316$. », la proposition B : « Il faut une taille $n\geq2\,500$ pour une demi-largeur au plus $0{,}02$. » et la proposition D : « Passer à $n=2\,500$ divise la demi-largeur par environ $1{,}58$ par rapport à $n=1\,000$. ».`,
    r`**Étape 1 — Traduire la condition.**
Pour une demi-largeur au plus $0{,}005$, on impose $\dfrac{1}{\sqrt n}\leq0{,}005$, ce qui équivaut à $\sqrt n\geq\dfrac{1}{0{,}005}=200$.

**Étape 2 — Élever au carré.**
On obtient $n\geq200^2=40\,000$. La plus petite taille entière convenant est donc $n=40\,000$.

**Étape 3 — Éliminer les autres propositions.**
La valeur $n=20\,000$ donne une demi-largeur d'environ $0{,}00707$, supérieure à $0{,}005$ ; $n=4\,000$ donne environ $0{,}0158$ et $n=2\,000$ environ $0{,}0224$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $n\geq40\,000$ ».`,
    r`**Étape 1 — Calculer la demi-largeur pour $n=1\,000$.**
Pour $n=1\,000$, la demi-largeur vaut $\dfrac{1}{\sqrt{1\,000}}$. Comme $31^2=961<1\,000<1\,024=32^2$, on a $31<\sqrt{1\,000}<32$, donc $\dfrac{1}{\sqrt{1\,000}}>\dfrac{1}{32}=0{,}03125$.

**Étape 2 — Comparer à $0{,}02$.**
La demi-largeur est d'environ $0{,}0316$, donc strictement supérieure à $0{,}02$. Il faudrait $n\geq\dfrac{1}{0{,}02^2}=2\,500$ pour atteindre la précision demandée.

**Étape 3 — Conclure.**
Avec $n=1\,000$, on ne peut pas obtenir une demi-largeur inférieure ou égale à $0{,}02$.

> **Conclusion.** La réponse est « non » : pour $n=1\,000$, $\dfrac{1}{\sqrt{1\,000}}\approx0{,}0316>0{,}02$ ; il faudrait $n\geq2\,500$.`,
    r`**Étape 1 — Vérifier A.**
La demi-largeur $\dfrac{1}{\sqrt n}$ fait intervenir uniquement la taille $n$ de l'échantillon : elle ne dépend pas de la fréquence observée $f$. A est vraie.

**Étape 2 — Comparer B et C.**
Si l'on divise la demi-largeur par $3$, il faut multiplier la taille par $3^2=9$, car $\dfrac{1}{\sqrt{9n}}=\dfrac{1}{3\sqrt n}$. La proposition B, qui propose de multiplier par $3$, est fausse, et la proposition C est vraie.

**Étape 3 — Vérifier D.**
Pour $d=0{,}01$, on a $n\geq\dfrac{1}{0{,}01^2}=\dfrac{1}{0{,}0001}=10\,000$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La demi-largeur $\dfrac{1}{\sqrt n}$ ne dépend pas de la fréquence observée $f$. », la proposition C : « Pour diviser la demi-largeur par $3$, il faut multiplier la taille de l'échantillon par $9$. » et la proposition D : « Pour $d=0{,}01$, il faut $n\geq10\,000$. ».`,
    r`**Étape 1 — Calculer la demi-largeur.**
Pour $n=1\,600$, on a $\sqrt{1\,600}=40$, donc la demi-largeur vaut $\dfrac{1}{\sqrt{1\,600}}=\dfrac{1}{40}=0{,}025$.

**Étape 2 — Comparer à $0{,}025$.**
La demi-largeur est exactement égale à $0{,}025$, ce qui satisfait l'inégalité $\dfrac{1}{\sqrt n}\leq0{,}025$.

**Étape 3 — Conclure.**
Un échantillon de taille $n=1\,600$ permet bien d'obtenir une demi-largeur inférieure ou égale à $0{,}025$.

> **Conclusion.** La réponse est « oui » : pour $n=1\,600$, $\dfrac{1}{\sqrt{1\,600}}=\dfrac{1}{40}=0{,}025\leq0{,}025$.`,
    r`**Étape 1 — Vérifier A et B.**
La condition $\dfrac{1}{\sqrt n}\leq d$ équivaut, en élevant au carré après inversion, à $n\geq\dfrac{1}{d^2}$ : A est vraie. La demi-largeur $\dfrac{1}{\sqrt n}$ ne dépend que de $n$ et non de la fréquence observée $f$ : B est vraie.

**Étape 2 — Vérifier C.**
Si la marge est divisée par $2$, la nouvelle condition est $n'\geq\dfrac{1}{(d/2)^2}=\dfrac{4}{d^2}$ : la taille minimale est multipliée par $4$ : C est vraie.

**Étape 3 — Réfuter D.**
Pour $d=0{,}05$, on a $n\geq\dfrac{1}{0{,}05^2}=\dfrac{1}{0{,}0025}=400$, et non $200$ : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour une demi-largeur au plus $d$, la condition s'écrit $\dfrac{1}{\sqrt n}\leq d$, c'est-à-dire $n\geq\dfrac{1}{d^2}$. », la proposition B : « La demi-largeur de l'intervalle de confiance au niveau 95 % est indépendante de la fréquence observée $f$. » et la proposition C : « Diviser la marge d'erreur par $2$ oblige à multiplier la taille de l'échantillon par $4$. ».`,
  ],
  "tle-probabilites-p8-s5": [
    r`**Étape 1 — Rappeler la construction de l'intervalle.**
L'intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ repose sur la variabilité des échantillons : il suppose que chaque individu de la population a la même chance d'être prélevé.

**Étape 2 — Identifier la condition indispensable.**
Pour que la fréquence observée $f$ soit une estimation sans biais de $p$, l'échantillon doit être aléatoire et représentatif de la population. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
Un échantillon de volontaires est biaisé par le choix des participants, une taille au plus $30$ est au contraire beaucoup trop petite, et un échantillon limité aux proches de l'enquêteur n'est pas représentatif. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « L'échantillon doit être aléatoire et représentatif de la population. ».`,
    r`**Étape 1 — Identifier les données.**
On donne la taille de l'échantillon $n=200$ et la fréquence observée $f=0{,}04$.

**Étape 2 — Calculer le produit $nf$.**
On a $nf=200\times0{,}04=8$. Cette quantité représente le nombre d'individus de l'échantillon présentant le caractère.

**Étape 3 — Interpréter.**
On obtient $nf=8\geq5$ : la condition usuelle sur $nf$ est satisfaite.

> **Conclusion.** La valeur demandée est $nf=\boxed{8}$.`,
    r`**Étape 1 — Caractériser un échantillon de volontaires.**
Un échantillon de volontaires est constitué de personnes qui choisissent elles-mêmes de participer. Il n'est donc pas aléatoire : certains groupes de la population peuvent y être surreprésentés.

**Étape 2 — Relier la taille et le biais.**
Même si la taille $n$ est assez grande pour que l'intervalle $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ soit étroit, le biais de sélection demeure : la fréquence observée $f$ peut être très éloignée de $p$.

**Étape 3 — Conclure.**
Un échantillon de volontaires ne permet pas d'obtenir un intervalle de confiance fiable sur toute la population.

> **Conclusion.** La réponse est « non » : un échantillon de volontaires n'est pas aléatoire ; la taille $n$ ne corrige pas le biais de sélection.`,
    r`**Étape 1 — Vérifier A, B et C.**
L'échantillon doit être aléatoire et représentatif pour que l'estimation soit fiable : A est vraie. Les tirages doivent pouvoir être modélisés par un schéma de Bernoulli, avec indépendance et même probabilité $p$ : B est vraie. Enfin, l'approximation normale et donc l'intervalle simplifié exigent une taille $n$ suffisamment grande : C est vraie.

**Étape 2 — Réfuter D.**
Un échantillon non aléatoire, même de grande taille, reste biaisé : la taille $n$ diminue la demi-largeur mais ne corrige pas le biais de sélection. D est fausse.

**Étape 3 — Conclure.**
Les conditions nécessaires sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'échantillon doit être aléatoire et représentatif de la population. », la proposition B : « Les tirages peuvent être modélisés par un schéma de Bernoulli (indépendants, même probabilité $p$). » et la proposition C : « La taille $n$ doit être suffisamment grande pour que l'approximation normale s'applique. ».`,
    r`**Étape 1 — Rappeler les conditions usuelles.**
Pour appliquer l'approximation normale à la fréquence $F_n$, on exige que la taille $n$ soit suffisamment grande et que l'effectif et l'effectif complémentaire ne soient pas trop petits : $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$.

**Étape 2 — Comparer avec les propositions.**
La proposition A échange les seuils $30$ et $5$ ; la proposition B impose $n\leq30$, ce qui interdit précisément les grands échantillons ; la proposition D impose $nf\leq5$ et $n(1-f)\leq5$, ce qui est contraire aux conditions. La proposition C énonce correctement les trois conditions usuelles.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$ ».`,
    r`**Étape 1 — Comprendre l'origine du biais.**
Dans un échantillon de volontaires, les personnes se portent candidates d'elles-mêmes. Ce mode de recrutement favorise certains profils, si bien que la fréquence observée $f$ peut être systématiquement éloignée de $p$.

**Étape 2 — Distinguer biais et précision.**
La formule $\dfrac{1}{\sqrt n}$ est correcte pour un échantillon aléatoire, et elle mesure seulement la précision liée à la taille $n$. Elle ne dit rien sur un éventuel biais de sélection : augmenter $n$ rétrécit l'intervalle autour d'une valeur $f$ qui peut rester fausse.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse car la formule reste valable pour un échantillon aléatoire, la proposition C est sans rapport et la proposition D est fausse. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que le biais de sélection n'est pas corrigé par la taille de l'échantillon. ».`,
    r`**Étape 1 — Identifier les données.**
On donne la taille de l'échantillon $n=80$ et la fréquence observée $f=0{,}92$. On cherche l'effectif complémentaire $n(1-f)$, où $1-f$ est la fréquence des individus qui ne présentent pas le caractère.

**Étape 2 — Calculer la fréquence complémentaire.**
On a $1-f=1-0{,}92=0{,}08$ : $8\,\%$ des individus de l'échantillon ne présentent pas le caractère étudié.

**Étape 3 — Calculer l'effectif complémentaire.**
On obtient $n(1-f)=80\times0{,}08=8\times0{,}8=6{,}4$. On peut vérifier que $80-80\times0{,}92=80-73{,}6=6{,}4$.

**Étape 4 — Interpréter.**
La valeur $6{,}4$ est supérieure ou égale à $5$ : la condition usuelle $n(1-f)\geq5$ est satisfaite, tout comme $nf=73{,}6\geq5$. L'approximation normale reste donc justifiée.

> **Conclusion.** La valeur demandée est $n(1-f)=\boxed{6{,}4}$.`,
    r`**Étape 1 — Rappeler les conditions usuelles.**
Pour appliquer l'approximation normale, on exige trois conditions usuelles : $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$. Ici $n=25$ et $f=0{,}5$.

**Étape 2 — Comparer la taille au seuil.**
On a $25<30$ : la condition $n\geq30$ n'est pas satisfaite. Les deux autres conditions le sont pourtant, puisque $nf=25\times0{,}5=12{,}5\geq5$ et $n(1-f)=25\times0{,}5=12{,}5\geq5$.

**Étape 3 — Conclure.**
Une seule condition qui échoue suffit à empêcher l'application de l'approximation normale : avec $n=25$, la condition usuelle sur la taille n'est pas respectée.

> **Conclusion.** La réponse est « non » : $n=25<30$, donc la condition usuelle $n\geq30$ n'est pas satisfaite.`,
    r`**Étape 1 — Vérifier A.**
Si la population est très grande devant $n$, prélever sans remise revient quasiment à prélever avec remise : la probabilité de succès reste pratiquement égale à $p$ à chaque tirage. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
Si la population est petite devant $n$, les tirages sans remise ne sont pas indépendants car la composition de la population change après chaque tirage : B est fausse. Pour $n=100$ et $f=0{,}04$, on a $nf=100\times0{,}04=4$, qui est strictement inférieur à $5$ : la condition usuelle $nf\geq5$ n'est pas satisfaite, donc C est vraie.

**Étape 3 — Vérifier D.**
On a $n(1-f)=n-nf$. L'inégalité $n(1-f)\geq5$ équivaut donc bien à $n-nf\geq5$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un tirage sans remise dans une population très grande devant $n$ peut être assimilé à un tirage avec remise. », la proposition C : « Pour $n=100$ et $f=0{,}04$, on a $nf=4<5$ : la condition usuelle sur $nf$ n'est pas satisfaite. » et la proposition D : « La condition $n(1-f)\geq5$ s'écrit aussi $n-nf\geq5$. ».`,
    r`**Étape 1 — Identifier les données.**
On donne la taille de l'échantillon $n=120$ et la fréquence observée $f=0{,}94$. On cherche l'effectif complémentaire $n(1-f)$, c'est-à-dire le nombre d'individus qui ne présentent pas le caractère.

**Étape 2 — Calculer la fréquence complémentaire.**
On a $1-f=1-0{,}94=0{,}06$ : $6\,\%$ des individus de l'échantillon ne présentent pas le caractère.

**Étape 3 — Calculer l'effectif complémentaire.**
On obtient $n(1-f)=120\times0{,}06=12\times0{,}6=7{,}2$. On peut vérifier que $120-120\times0{,}94=120-112{,}8=7{,}2$.

**Étape 4 — Interpréter.**
La valeur $7{,}2$ est supérieure ou égale à $5$ : la condition usuelle $n(1-f)\geq5$ est satisfaite. L'effectif complémentaire reste suffisant pour l'approximation normale.

> **Conclusion.** La valeur demandée est $n(1-f)=\boxed{7{,}2}$.`,
    r`**Étape 1 — Identifier le mode de recrutement.**
Les $2\,000$ internautes interrogés sont des volontaires : ils ne constituent pas un échantillon aléatoire de la population. Certains profils peuvent être surreprésentés, ce qui introduit un biais de sélection.

**Étape 2 — Distinguer petitesse de l'intervalle et fiabilité.**
La demi-largeur $\dfrac{1}{\sqrt{2\,000}}\approx0{,}022$ est petite, et la taille $n=2\,000$ dépasse largement $30$. Mais ces deux constats ne portent que sur la précision liée à la taille : ils ne corrigent pas le biais.

**Étape 3 — Éliminer les autres propositions.**
Les propositions A, B et C confondent grande taille, faible demi-largeur ou condition $n\geq30$ avec absence de biais. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « L'intervalle peut être très éloigné de la vérité à cause du biais de sélection, que $n$ ne corrige pas. ».`,
    r`**Étape 1 — Repérer la borne inférieure et la valeur réelle.**
L'intervalle affiché est $[0{,}58\,;\,0{,}62]$ : sa borne inférieure vaut $0{,}58$. La vraie proportion dans la population est $p=0{,}40$.

**Étape 2 — Calculer l'écart.**
L'écart demandé est $0{,}58-0{,}40=0{,}18$. La borne inférieure de l'intervalle dépasse donc la vraie proportion de $0{,}18$, soit $18$ points de pourcentage.

**Étape 3 — Interpréter.**
Malgré une demi-largeur de seulement $0{,}02$, l'intervalle $[0{,}58\,;\,0{,}62]$ ne contient pas $p=0{,}40$ : c'est l'effet d'un biais de sélection, que la taille de l'échantillon ne corrige pas.

> **Conclusion.** L'écart demandé est $0{,}58-p=\boxed{0{,}18}$.`,
    r`**Étape 1 — Vérifier la condition sur $n$.**
Ici $n=60$, donc $n\geq30$ est satisfaite.

**Étape 2 — Vérifier les conditions sur $nf$ et $n(1-f)$.**
Avec $f=0{,}5$, on a $nf=60\times0{,}5=30$ et $n(1-f)=60\times0{,}5=30$. Ces deux valeurs sont supérieures ou égales à $5$.

**Étape 3 — Conclure.**
Les trois conditions usuelles $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$ sont satisfaites.

> **Conclusion.** La réponse est « oui » : $n=60\geq30$, $nf=30\geq5$ et $n(1-f)=30\geq5$.`,
    r`**Étape 1 — Identifier les données.**
On donne la taille de l'échantillon $n=150$ et la fréquence observée $f=0{,}96$. On cherche l'effectif complémentaire $n(1-f)$, c'est-à-dire le nombre d'individus qui ne présentent pas le caractère.

**Étape 2 — Calculer la fréquence complémentaire.**
On a $1-f=1-0{,}96=0{,}04$ : $4\,\%$ des individus de l'échantillon ne présentent pas le caractère.

**Étape 3 — Calculer l'effectif complémentaire.**
On obtient $n(1-f)=150\times0{,}04=150\times\dfrac{4}{100}=1{,}5\times4=6$. On peut vérifier que $150-150\times0{,}96=150-144=6$.

**Étape 4 — Interpréter.**
La valeur $6$ est supérieure ou égale à $5$ : la condition usuelle $n(1-f)\geq5$ est satisfaite, tout comme $nf=144\geq5$. L'approximation normale reste donc justifiée.

> **Conclusion.** La valeur demandée est $n(1-f)=\boxed{6}$.`,
    r`**Étape 1 — Vérifier A et C.**
Augmenter le niveau de confiance de $95\,\%$ à $99\,\%$ conduit à un intervalle plus large à taille d'échantillon fixée, car il faut couvrir davantage de cas possibles : A est vraie et C est fausse.

**Étape 2 — Vérifier B.**
Le niveau de $95\,\%$ avec le rayon $\dfrac{1}{\sqrt n}$ est le compromis classique retenu dans le cours entre précision et niveau de confiance : B est vraie.

**Étape 3 — Vérifier D.**
La taille de l'échantillon agit sur la demi-largeur $\dfrac{1}{\sqrt n}$, donc sur la précision, mais elle ne corrige pas un biais de sélection : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Augmenter le niveau de confiance de $95\,\%$ à $99\,\%$ élargit l'intervalle à taille d'échantillon fixée. », la proposition B : « Le niveau de $95\,\%$ avec le rayon $\dfrac{1}{\sqrt n}$ est un compromis classique entre précision et confiance. » et la proposition D : « La taille de l'échantillon ne corrige pas un biais de sélection. ».`,
    r`**Étape 1 — Rappeler le rôle de la taille $n$.**
L'intervalle de confiance simplifié repose sur l'approximation normale de la fréquence $F_n$. Celle-ci devient acceptable lorsque $n$ est suffisamment grand, avec les conditions usuelles $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$.

**Étape 2 — Appliquer au cas $n=10$.**
Ici $n=10<30$ : la condition sur la taille n'est pas satisfaite, et l'approximation normale ne s'applique pas. L'intervalle $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ n'est donc pas valable.

**Étape 3 — Éliminer les autres propositions.**
La valeur $f=0{,}4$ n'est pas anormalement grande, la demi-largeur $\dfrac{1}{\sqrt{10}}\approx0{,}316$ n'est pas nulle, et la formule n'exige pas $n\geq10\,000$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Car $n=10<30$ : l'approximation normale ne s'applique pas. ».`,
    r`**Étape 1 — Calculer $nf$.**
Pour $n=1\,000$ et $f=0{,}004$, on a $nf=1\,000\times0{,}004=4$.

**Étape 2 — Comparer à $5$.**
On a $nf=4<5$ : la condition $nf\geq5$ n'est pas satisfaite. En revanche, $n(1-f)=1\,000\times0{,}996=996\geq5$ est satisfaite.

**Étape 3 — Conclure.**
Les deux conditions ne sont pas toutes deux satisfaites : celle portant sur $nf$ échoue.

> **Conclusion.** La réponse est « non » : $nf=4<5$, donc la condition $nf\geq5$ n'est pas satisfaite, même si $n(1-f)=996\geq5$.`,
    r`**Étape 1 — Vérifier A.**
Sondage en ligne auprès de volontaires : l'échantillon n'est pas aléatoire. La demi-largeur $0{,}014$ est petite, mais elle ne garantit pas que l'intervalle contienne $p$. A est vraie.

**Étape 2 — Réfuter B.**
La taille $n=5\,000$ réduit la demi-largeur, mais elle ne corrige pas le biais de sélection : les volontaires peuvent ne pas être représentatifs de la population. B est fausse.

**Étape 3 — Vérifier C et D.**
L'intervalle annoncé n'a de sens que si l'on suppose les répondants représentatifs de la population : C est vraie. Un biais de sélection peut rendre l'intervalle très éloigné de la vérité malgré sa petite largeur : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le faible rayon ne garantit pas la fiabilité de l'estimation si l'échantillon n'est pas aléatoire. », la proposition C : « L'intervalle annoncé suppose que les répondants sont représentatifs de la population. » et la proposition D : « Un biais de sélection peut rendre l'intervalle très éloigné de la vérité malgré sa petite largeur. ».`,
    r`**Étape 1 — Vérifier la condition sur $n$.**
Pour $n=50$, on a $n\geq30$ : la première condition usuelle est satisfaite.

**Étape 2 — Calculer $nf$ et $n(1-f)$.**
Avec $f=0{,}1$, on a $nf=50\times0{,}1=5$ et $n(1-f)=50\times0{,}9=45$. On a bien $nf=5\geq5$ et $n(1-f)=45\geq5$.

**Étape 3 — Conclure.**
Les trois conditions usuelles $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$ sont satisfaites.

> **Conclusion.** La réponse est « oui » : $n=50\geq30$, $nf=5\geq5$ et $n(1-f)=45\geq5$.`,
    r`**Étape 1 — Vérifier A et B.**
L'intervalle de confiance simplifié suppose un échantillon aléatoire et représentatif de la population : A est vraie. Si la population est très grande devant $n$, un tirage sans remise peut être assimilé à un tirage avec remise, car les tirages sont pratiquement indépendants : B est vraie.

**Étape 2 — Vérifier C.**
Les conditions usuelles d'application de l'approximation normale sont bien $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$ : C est vraie.

**Étape 3 — Réfuter D.**
Un échantillon de volontaires reste non aléatoire, quelle que soit sa taille : un biais de sélection subsiste même pour une très grande taille. L'estimation n'est donc pas sans biais. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'intervalle de confiance simplifié suppose un échantillon aléatoire et représentatif. », la proposition B : « Si la population est très grande devant $n$, un tirage sans remise peut être assimilé à un tirage avec remise. » et la proposition C : « Les conditions usuelles d'approximation sont $n\geq30$, $nf\geq5$ et $n(1-f)\geq5$. ».`,
  ],
  "tle-probabilites-p8-s6": [
    r`**Étape 1 — Identifier la situation.**
Ici la proportion $p$ est connue et l'on veut prévoir la fréquence $F_n$ d'un échantillon à venir. C'est exactement le cadre de l'intervalle de fluctuation.

**Étape 2 — Rappeler la forme de l'intervalle de fluctuation.**
L'intervalle de fluctuation au seuil $1-\alpha$ est centré en $p$ et a pour rayon $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$, où $u_\alpha$ est le quantile associé au seuil choisi. La proposition A décrit correctement cet intervalle.

**Étape 3 — Éliminer les autres propositions.**
Les propositions B et C décrivent l'intervalle de confiance, réservé au cas où $p$ est inconnue, et la proposition D place à tort le centre en $f$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « L'intervalle de fluctuation, centré en $p$, de rayon $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$. ».`,
    r`**Étape 1 — Identifier le rayon de l'intervalle de confiance.**
L'intervalle de confiance au niveau 95 % est $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ : son rayon vaut $\dfrac{1}{\sqrt n}$.

**Étape 2 — Calculer pour $n=400$.**
On a $\sqrt{400}=20$, donc $\dfrac{1}{\sqrt{400}}=\dfrac{1}{20}=0{,}05$.

**Étape 3 — Interpréter.**
L'intervalle de confiance est donc de la forme $[f-0{,}05\,;\,f+0{,}05]$ : il a pour demi-largeur $0{,}05$, indépendamment de la fréquence observée $f$.

> **Conclusion.** Le rayon demandé est $\dfrac{1}{\sqrt{400}}=\boxed{0{,}05}$.`,
    r`**Étape 1 — Rappeler le centre de l'intervalle de fluctuation.**
Lorsque $p$ est connue, l'intervalle de fluctuation est construit autour de $p$ : c'est la valeur attendue de la fréquence $F_n$ d'un échantillon à venir.

**Étape 2 — Identifier le rôle de $f$.**
La fréquence observée $f$ n'intervient pas dans l'intervalle de fluctuation : elle n'est disponible qu'après le prélèvement d'un échantillon, alors que l'intervalle de fluctuation sert justement à prévoir ce qui se passera.

**Étape 3 — Conclure.**
L'intervalle de fluctuation est centré en $p$, et non en la fréquence observée $f$.

> **Conclusion.** La réponse est « non » : l'intervalle de fluctuation est centré en $p$ ; c'est l'intervalle de confiance qui est centré en $f$.`,
    r`**Étape 1 — Vérifier A et B.**
Quand $p$ est connue, l'intervalle de fluctuation permet de prévoir la fréquence $F_n$ d'un échantillon à venir : A est vraie. Quand $p$ est inconnue, l'intervalle de confiance construit à partir de la fréquence observée $f$ permet d'estimer $p$ : B est vraie.

**Étape 2 — Vérifier C.**
L'intervalle de fluctuation est centré en $p$ et l'intervalle de confiance est centré en $f$ : C est vraie.

**Étape 3 — Réfuter D.**
L'intervalle de confiance est centré en la fréquence observée $f$, et non en $p$, qui est précisément inconnue : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'intervalle de fluctuation sert à prévoir la fréquence $F_n$ d'un échantillon à venir lorsque $p$ est connue. », la proposition B : « L'intervalle de confiance sert à estimer $p$ inconnue à partir de la fréquence observée $f$. » et la proposition C : « L'intervalle de fluctuation est centré en $p$ et l'intervalle de confiance est centré en $f$. ».`,
    r`**Étape 1 — Rappeler la définition.**
L'intervalle de confiance au niveau (approximatif) 95 % est $IC=\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. Sa demi-largeur, c'est-à-dire son rayon, vaut donc $\dfrac{1}{\sqrt n}$.

**Étape 2 — Comparer avec les autres propositions.**
La quantité $\dfrac{p(1-p)}{\sqrt n}$ n'est pas homogène à un rayon ; $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$ est le rayon d'un intervalle de fluctuation qui dépend de $p$, inconnue ici ; $\dfrac{1}{n}$ décroît trop vite et ne correspond pas à la formule du cours.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{\sqrt n}$ ».`,
    r`**Étape 1 — Comparer les deux situations.**
Quand $p$ est connue, l'intervalle de fluctuation est centré en $p$ et son rayon vaut $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$. Quand $p$ est inconnue, ce rayon ne peut pas être calculé puisque $p$ y figure.

**Étape 2 — Identifier le remplacement.**
On utilise alors l'intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$, centré en la fréquence observée $f$ et de rayon $\dfrac{1}{\sqrt n}$, qui ne dépend plus de $p$. La proposition B décrit correctement ce passage.

**Étape 3 — Éliminer les autres propositions.**
Les propositions A et C inversent les rôles des deux intervalles, et la proposition D est fausse puisque l'intervalle de fluctuation est centré en $p$ et l'intervalle de confiance en $f$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « On remplace l'intervalle de fluctuation centré en $p$ par l'intervalle de confiance centré en la fréquence observée $f$. ».`,
    r`**Étape 1 — Écrire la formule du rayon.**
Le rayon de fluctuation est $r=1{,}96\sqrt{\dfrac{p(1-p)}{n}}$. Avec $p=0{,}5$ et $n=400$, on a $p(1-p)=0{,}25$.

**Étape 2 — Calculer sous la racine.**
On obtient $\dfrac{p(1-p)}{n}=\dfrac{0{,}25}{400}=0{,}000625$, puis $\sqrt{0{,}000625}=0{,}025$.

**Étape 3 — Multiplier par $1{,}96$.**
Le rayon vaut $r=1{,}96\times0{,}025=0{,}049$. On vérifie que le rayon de confiance vaut $\dfrac{1}{\sqrt{400}}=0{,}05$, légèrement supérieur.

> **Conclusion.** Le rayon de fluctuation demandé est $r=\boxed{0{,}049}$.`,
    r`**Étape 1 — Examiner la formule du rayon.**
L'intervalle de fluctuation a pour rayon $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$. La proportion $p$ apparaît explicitement sous la racine, à la fois dans $p(1-p)$ et par le choix de l'intervalle centré en $p$.

**Étape 2 — Identifier l'obstacle.**
Si $p$ est inconnue, on ne peut calculer ni $p(1-p)$ ni le rayon de l'intervalle de fluctuation. C'est précisément pour cela que l'on utilise l'intervalle de confiance, dont le rayon $\dfrac{1}{\sqrt n}$ ne dépend que de $n$.

**Étape 3 — Conclure.**
On ne peut pas calculer l'intervalle de fluctuation sans connaître $p$.

> **Conclusion.** La réponse est « non » : le rayon $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$ dépend de $p$, qu'il faut connaître pour calculer l'intervalle de fluctuation.`,
    r`**Étape 1 — Vérifier A.**
L'intervalle de fluctuation a un rayon proportionnel à $\dfrac{1}{\sqrt n}$ et l'intervalle de confiance a un rayon égal à $\dfrac{1}{\sqrt n}$ : tous deux se rétrécissent comme $\dfrac{1}{\sqrt n}$ quand $n$ augmente. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
Le rayon de l'intervalle de confiance au niveau 95 % vaut $\dfrac{1}{\sqrt n}$ : il ne dépend pas de $p$. B est fausse. Le rayon de l'intervalle de fluctuation dépend de $p$ et de $n$ : C est vraie.

**Étape 3 — Vérifier D.**
L'intervalle de fluctuation est centré en $p$ et l'intervalle de confiance est centré en $f$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les deux intervalles se rétrécissent comme $\dfrac{1}{\sqrt n}$ quand $n$ augmente. », la proposition C : « Le rayon de l'intervalle de fluctuation dépend de $p$ et de $n$. » et la proposition D : « Le centre de l'intervalle de fluctuation est $p$, celui de l'intervalle de confiance est $f$. ».`,
    r`**Étape 1 — Écrire la formule du rayon.**
Le rayon de fluctuation est $r=1{,}96\sqrt{\dfrac{p(1-p)}{n}}$. Avec $p=0{,}5$ et $n=100$, on a $p(1-p)=0{,}25$.

**Étape 2 — Calculer sous la racine.**
On obtient $\dfrac{p(1-p)}{n}=\dfrac{0{,}25}{100}=0{,}0025$, puis $\sqrt{0{,}0025}=0{,}05$.

**Étape 3 — Multiplier par $1{,}96$.**
Le rayon vaut $r=1{,}96\times0{,}05=0{,}098$. On vérifie que le rayon de confiance vaut $\dfrac{1}{\sqrt{100}}=0{,}1$, légèrement supérieur.

> **Conclusion.** Le rayon de fluctuation demandé est $r=\boxed{0{,}098}$.`,
    r`**Étape 1 — Identifier la question posée.**
Le statisticien veut tester l'hypothèse $p=0{,}5$ à partir de la fréquence observée $f=0{,}62$ sur $n=400$. Pour utiliser l'intervalle de fluctuation, il faudrait que $p$ soit connue avant l'étude.

**Étape 2 — Distinguer les deux démarches.**
Ici $p$ est inconnue : on ne peut pas calculer le rayon $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$ sans faire d'hypothèse. En revanche, on peut construire l'intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$, qui ne dépend pas de $p$.

**Étape 3 — Éliminer les autres propositions.**
La taille $n=400$ ou la proximité de $f$ avec $0{,}5$ ne rendent pas $p$ connue, et remplacer $p$ par $f$ dans le rayon de fluctuation n'est pas la définition de cet intervalle. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « Non, car l'intervalle de fluctuation exige de connaître $p$ ; on peut construire un intervalle de confiance à partir de $f$. ».`,
    r`**Étape 1 — Calculer $p(1-p)$.**
Le rayon de fluctuation est $r=1{,}96\sqrt{\dfrac{p(1-p)}{n}}$. Avec $p=0{,}2$, on a $p(1-p)=0{,}2\times0{,}8=0{,}16$.

**Étape 2 — Diviser par $n$ et prendre la racine.**
Pour $n=900$, on obtient $\dfrac{0{,}16}{900}$, dont la racine vaut $\dfrac{0{,}4}{30}=\dfrac{2}{150}\approx0{,}01333$.

**Étape 3 — Multiplier par $1{,}96$.**
Le rayon vaut $r\approx1{,}96\times0{,}01333\approx0{,}02613$, soit $0{,}0261$ à $10^{-4}$ près.

> **Conclusion.** Le rayon de fluctuation demandé est $r\approx\boxed{0{,}0261}$.`,
    r`**Étape 1 — Calculer le rayon de fluctuation.**
Pour $n=400$ et $p=0{,}5$, on a $\dfrac{p(1-p)}{n}=\dfrac{0{,}25}{400}=0{,}000625$, donc $\sqrt{0{,}000625}=0{,}025$ et $1{,}96\times0{,}025=0{,}049$.

**Étape 2 — Calculer le rayon de confiance.**
Le rayon de l'intervalle de confiance vaut $\dfrac{1}{\sqrt{400}}=\dfrac{1}{20}=0{,}05$.

**Étape 3 — Comparer.**
On a $0{,}049<0{,}05$ : le rayon de fluctuation est bien inférieur ou égal au rayon de confiance dans ce cas. Cette inégalité est générale, car $\sqrt{p(1-p)}\leq\dfrac12$ et $1{,}96\times\dfrac12=0{,}98\leq1$.

> **Conclusion.** La réponse est « oui » : $0{,}049\leq0{,}05$, car $1{,}96\sqrt{\dfrac{p(1-p)}{n}}\leq\dfrac{1}{\sqrt n}$.`,
    r`**Étape 1 — Calculer le rayon de confiance.**
Pour $n=100$, le rayon de l'intervalle de confiance au niveau 95 % vaut $\dfrac{1}{\sqrt{100}}=\dfrac{1}{10}=0{,}1$.

**Étape 2 — Calculer le rayon de fluctuation.**
Pour $n=100$ et $p=0{,}5$, on a $\dfrac{p(1-p)}{n}=\dfrac{0{,}25}{100}=0{,}0025$, $\sqrt{0{,}0025}=0{,}05$ et $1{,}96\times0{,}05=0{,}098$.

**Étape 3 — Faire la différence.**
La différence vaut $0{,}1-0{,}098=0{,}002$. Les deux rayons sont donc très proches, le rayon de fluctuation étant légèrement inférieur.

> **Conclusion.** La différence demandée est $0{,}1-0{,}098=\boxed{0{,}002}$.`,
    r`**Étape 1 — Vérifier A et B.**
Quand $p$ est connue, l'intervalle de fluctuation centré en $p$ permet de prévoir la fréquence $F_n$ d'un échantillon à venir : A est vraie. Quand $p$ est inconnue, on estime $p$ par l'intervalle de confiance centré en la fréquence observée $f$ : B est vraie.

**Étape 2 — Réfuter C.**
L'intervalle de fluctuation est centré en $p$, et non en $f$. C est fausse.

**Étape 3 — Vérifier D.**
Les rayons des deux intervalles font intervenir $\dfrac{1}{\sqrt n}$ : le rayon de confiance vaut exactement $\dfrac{1}{\sqrt n}$ et celui de fluctuation est proportionnel à $\dfrac{1}{\sqrt n}$. Les deux intervalles se rétrécissent donc comme $\dfrac{1}{\sqrt n}$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Quand $p$ est connue, on prédit la fréquence $F_n$ d'un échantillon à venir par un intervalle de fluctuation. », la proposition B : « Quand $p$ est inconnue, on estime $p$ par un intervalle de confiance centré en $f$. » et la proposition D : « Les deux intervalles se rétrécissent comme $\dfrac{1}{\sqrt n}$. ».`,
    r`**Étape 1 — Comparer les deux formules.**
Le rayon de fluctuation vaut $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$ et le rayon de confiance vaut $\dfrac{1}{\sqrt n}$. Or, pour tout $p\in[0\,;\,1]$, on a $p(1-p)\leq\dfrac14$, donc $\sqrt{p(1-p)}\leq\dfrac12$ et $1{,}96\sqrt{\dfrac{p(1-p)}{n}}\leq\dfrac{1{,}96}{2\sqrt n}=\dfrac{0{,}98}{\sqrt n}\leq\dfrac{1}{\sqrt n}$.

**Étape 2 — Étudier le cas $p=0{,}5$.** Pour $p=0{,}5$, on a $\sqrt{p(1-p)}=\dfrac12$, donc le rayon de fluctuation vaut $\dfrac{0{,}98}{\sqrt n}$, très proche de $\dfrac{1}{\sqrt n}$. Pour $n=100$, cela donne $0{,}098$ contre $0{,}1$.

**Étape 3 — Éliminer les autres propositions.**
Le rayon de fluctuation est toujours inférieur ou égal au rayon de confiance, et non supérieur ; les deux rayons ne sont pas exactement égaux puisque $0{,}98\neq1$ ; le rayon de confiance $\dfrac{1}{\sqrt n}$ ne dépend pas de $p$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Les deux rayons sont proches car $1{,}96\sqrt{\dfrac{p(1-p)}{n}}\leq\dfrac{1}{\sqrt n}$ pour tout $p$, avec quasi-égalité pour $p=0{,}5$. ».`,
    r`**Étape 1 — Calculer chaque rayon pour $p=0{,}5$.**
Le rayon de confiance vaut $\dfrac{1}{\sqrt n}$. Le rayon de fluctuation vaut $1{,}96\sqrt{\dfrac{p(1-p)}{n}}=1{,}96\sqrt{\dfrac{0{,}25}{n}}=1{,}96\times\dfrac{0{,}5}{\sqrt n}=\dfrac{0{,}98}{\sqrt n}$.

**Étape 2 — Comparer les coefficients.**
On a $0{,}98\neq1$, donc $\dfrac{0{,}98}{\sqrt n}\neq\dfrac{1}{\sqrt n}$ : les deux rayons ne sont pas exactement égaux, même si leurs valeurs sont très proches.

**Étape 3 — Conclure.**
Les rayons $\dfrac{1}{\sqrt n}$ et $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$ ne sont pas exactement égaux pour $p=0{,}5$ : le second vaut $\dfrac{0{,}98}{\sqrt n}$.

> **Conclusion.** La réponse est « non » : pour $p=0{,}5$, $1{,}96\sqrt{\dfrac{p(1-p)}{n}}=\dfrac{0{,}98}{\sqrt n}\neq\dfrac{1}{\sqrt n}$.`,
    r`**Étape 1 — Vérifier A.**
L'intervalle de fluctuation s'utilise lorsque $p$ est connue, pour prévoir la fréquence $F_n$ d'un échantillon à venir. Il ne sert pas à estimer $p$ : A est vraie.

**Étape 2 — Réfuter B.**
La formule du rayon de fluctuation, $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$, fait intervenir $p$. Remplacer $p$ par $f$ dans cette formule ne définit pas l'intervalle de fluctuation et n'est pas justifié : B est fausse.

**Étape 3 — Vérifier C et D.**
Pour estimer $p$ inconnue, on utilise l'intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$, centré en $f$ : C est vraie. L'intervalle de confiance est centré en $f$, tandis que l'intervalle de fluctuation est centré en $p$ : D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'intervalle de fluctuation s'utilise quand $p$ est connue, pas quand on veut l'estimer. », la proposition C : « Pour estimer $p$, on utilise l'intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$. » et la proposition D : « L'intervalle de confiance est centré en $f$, contrairement à l'intervalle de fluctuation centré en $p$. ».`,
    r`**Étape 1 — Calculer le rayon de fluctuation.**
Pour $n=1\,000$ et $p=0{,}5$, on a $\dfrac{p(1-p)}{n}=\dfrac{0{,}25}{1\,000}=0{,}00025$, donc $\sqrt{0{,}00025}\approx0{,}01581$ et $1{,}96\times0{,}01581\approx0{,}03098$, soit environ $0{,}0310$.

**Étape 2 — Calculer le rayon de confiance.**
Le rayon de l'intervalle de confiance vaut $\dfrac{1}{\sqrt{1\,000}}\approx0{,}03162$, soit environ $0{,}0316$.

**Étape 3 — Comparer.**
On a $0{,}0310<0{,}0316$ : le rayon de fluctuation est bien inférieur au rayon de confiance. On retrouve l'inégalité générale $1{,}96\sqrt{\dfrac{p(1-p)}{n}}\leq\dfrac{1}{\sqrt n}$.

> **Conclusion.** La réponse est « oui » : $0{,}0310<0{,}0316$, le rayon de fluctuation est inférieur au rayon de confiance.`,
    r`**Étape 1 — Vérifier A et B.**
L'intervalle de fluctuation est centré en $p$ et son rayon vaut $u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$ : A est vraie. L'intervalle de confiance au niveau 95 % est centré en $f$ et son rayon vaut $\dfrac{1}{\sqrt n}$ : B est vraie.

**Étape 2 — Vérifier C.**
L'intervalle de fluctuation s'utilise lorsque $p$ est connue, pour prévoir la fréquence $F_n$ d'un échantillon à venir ; l'intervalle de confiance s'utilise lorsque $p$ est inconnue, pour l'estimer à partir de $f$. C est vraie.

**Étape 3 — Réfuter D.**
L'intervalle de confiance $\left[f-\dfrac{1}{\sqrt n}\,;\,f+\dfrac{1}{\sqrt n}\right]$ est entièrement construit autour de la fréquence observée $f$ : il ne peut pas se calculer sans elle. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'intervalle de fluctuation est centré en $p$ et son rayon fait intervenir $\sqrt{\dfrac{p(1-p)}{n}}$. », la proposition B : « L'intervalle de confiance au niveau 95 % est centré en $f$ et son rayon vaut $\dfrac{1}{\sqrt n}$. » et la proposition C : « L'intervalle de fluctuation sert à prévoir $F_n$ quand $p$ est connue ; l'intervalle de confiance sert à estimer $p$ quand elle est inconnue. ».`,
  ],
  "tle-probabilites-p10-s10": [
    r`**Étape 1 — Écrire $X$ comme une somme d'indicatrices.**
On peut écrire $X=X_1+\cdots+X_n$, où $X_i$ vaut $1$ si la $i$-ième épreuve est un succès et $0$ sinon. Chaque $X_i$ suit une loi de Bernoulli de paramètre $p$, donc $E(X_i)=p$.

**Étape 2 — Utiliser la linéarité de l'espérance.**
La linéarité donne
$$E(X)=E(X_1)+\cdots+E(X_n)=p+\cdots+p=np.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $np(1-p)$, est la variance de $X$ et non son espérance. La proposition C, $n(1-p)$, est l'espérance du nombre d'échecs. La proposition D, $p^n$, est la probabilité d'obtenir $n$ succès. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $np$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=12$ et $p=0{,}25$. La loi de $X$ est la loi binomiale $\mathcal B(12\,;\,0{,}25)$.

**Étape 2 — Appliquer la formule de l'espérance.**
Pour une loi binomiale, $E(X)=np$. On obtient
$$E(X)=12\times0{,}25=12\times\frac{1}{4}=3.$$

**Étape 3 — Conclure.**
Le nombre moyen de succès sur $12$ épreuves de paramètre $0{,}25$ est donc $3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la linéarité.**
Pour tous réels $a$ et $b$ et toute variable aléatoire $X$ d'espérance finie, on a $E(aX+b)=aE(X)+b$.

**Étape 2 — Appliquer avec $a=2$ et $b=3$.**
On obtient directement
$$E(2X+3)=2E(X)+3.$$
L'espérance est bien affine, et non seulement linéaire, grâce à l'additivité avec une constante.

**Étape 3 — Conclure.**
L'égalité proposée est exactement la propriété $E(aX+b)=aE(X)+b$ pour $a=2$ et $b=3$. Elle est vraie pour toute variable aléatoire $X$ admettant une espérance.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=10$ et $p=0{,}3$, donc $1-p=0{,}7$.

**Étape 2 — Appliquer la formule de la variance.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $V(X)=np(1-p)$. Ainsi
$$V(X)=10\times0{,}3\times0{,}7=3\times0{,}7=2{,}1.$$

**Étape 3 — Conclure.**
La variance vaut $2{,}1$. On peut aussi vérifier que l'écart-type vaut $\sqrt{2{,}1}\approx1{,}45$, ce qui est cohérent avec une dispersion modérée autour de l'espérance $E(X)=3$.

> **Conclusion.** On obtient $\boxed{2{,}1}$.`,
    r`**Étape 1 — Énoncer la formule.**
Pour $X\sim\mathcal B(n\,;\,p)$, la variance est
$$V(X)=np(1-p).$$
C'est la proposition C.

**Étape 2 — Justifier brièvement la formule.**
En écrivant $X=X_1+\cdots+X_n$ avec des $X_i$ indépendantes de Bernoulli de paramètre $p$, on a $V(X)=\sum V(X_i)$ par indépendance, et $V(X_i)=p(1-p)$. Donc $V(X)=np(1-p)$.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $np$, est l'espérance $E(X)$. La proposition B, $np^2$, oublie le facteur $1-p$. La proposition D, $n^2p(1-p)$, comporte un facteur $n$ en trop. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $np(1-p)$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=20$ et $p=0{,}4$. L'espérance d'une loi binomiale vaut $E(X)=np$.

**Étape 2 — Calculer.**
On obtient
$$E(X)=20\times0{,}4=8.$$
C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La valeur $4{,}8$ est la variance $V(X)=20\times0{,}4\times0{,}6$, et non l'espérance. La valeur $12$ est $n(1-p)=20\times0{,}6$, l'espérance du nombre d'échecs. La valeur $3{,}2$ est $np^2=20\times0{,}16$, qui ne correspond à aucune grandeur pertinente ici. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $8$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Ici $n=8$ et $p=0{,}5$, donc $1-p=0{,}5$.

**Étape 2 — Appliquer la formule.**
La variance d'une loi binomiale vaut
$$V(X)=np(1-p)=8\times0{,}5\times0{,}5=8\times0{,}25=2.$$

**Étape 3 — Conclure et contrôler.**
La variance vaut $2$ et l'écart-type vaut $\sqrt2\approx1{,}414$. On peut contrôler l'ordre de grandeur : la variance $np(1-p)$ est maximale lorsque $p=0{,}5$, et elle vaut alors $n/4=8/4=2$, ce qui est cohérent. La valeur demandée est bien $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Revenir à la définition de la variance.**
Par définition, $V(aX)=E\bigl[(aX-E(aX))^2\bigr]$. Or $E(aX)=aE(X)$, donc
$$aX-E(aX)=aX-aE(X)=a\bigl(X-E(X)\bigr).$$

**Étape 2 — Mettre $a^2$ en facteur.**
En élevant au carré,
$$V(aX)=E\bigl[a^2(X-E(X))^2\bigr]=a^2E\bigl[(X-E(X))^2\bigr]=a^2V(X),$$
par linéarité de l'espérance. La variance est donc multipliée par $a^2$ et non par $a$.

**Étape 3 — Conclure.**
Par exemple, pour $a=2$ et une variable $X$ non constante, $V(2X)=4V(X)\ne2V(X)$. L'égalité $V(aX)=aV(X)$ est donc fausse en général.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la variance.**
Ici $n=18$ et $p=\frac{1}{3}$, donc $1-p=\frac{2}{3}$. La variance vaut
$$V(X)=np(1-p)=18\times\frac{1}{3}\times\frac{2}{3}=6\times\frac{2}{3}=4.$$

**Étape 2 — Passer à l'écart-type.**
L'écart-type est la racine carrée de la variance :
$$\sigma(X)=\sqrt{V(X)}=\sqrt{4}=2.$$

**Étape 3 — Conclure.**
L'écart-type de $X$ vaut $2$, ce qui mesure la dispersion autour de l'espérance $E(X)=18\times\frac{1}{3}=6$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Calculer l'espérance.**
Pour $n=10$ et $p=0{,}5$, on a $E(X)=np=10\times0{,}5=5$. La proposition A est vraie.

**Étape 2 — Calculer la variance et l'écart-type.**
On a $V(X)=np(1-p)=10\times0{,}5\times0{,}5=2{,}5$. La proposition B est vraie. L'écart-type vaut $\sigma(X)=\sqrt{2{,}5}\approx1{,}58$, et non $2{,}5$ : la proposition C est fausse.

**Étape 3 — Calculer $E(X^2)$.**
La formule $V(X)=E(X^2)-E(X)^2$ donne $E(X^2)=V(X)+E(X)^2=2{,}5+25=27{,}5$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'espérance de $X$ vaut $5$. », la proposition B : « La variance de $X$ vaut $2{,}5$. » et la proposition D : « $E(X^2)=27{,}5$. ».`,
    r`**Étape 1 — Calculer l'espérance.**
Pour $n=30$ et $p=0{,}2$, on a
$$E(X)=np=30\times0{,}2=6.$$
Cela élimine les propositions B et D, qui annoncent une espérance de $4{,}8$.

**Étape 2 — Calculer la variance.**
On a $1-p=0{,}8$, donc
$$V(X)=np(1-p)=30\times0{,}2\times0{,}8=6\times0{,}8=4{,}8.$$
Le couple est donc $(6\,;\,4{,}8)$, ce qui correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne une variance de $6$, qui confond variance et espérance. La proposition B inverse les deux valeurs. La proposition D donne $24=30\times0{,}8$, qui oublie le facteur $p$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $(6\,;\,4{,}8)$ ».`,
    r`**Étape 1 — Écrire les deux équations.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $E(X)=np=12$ et $V(X)=np(1-p)=7{,}2$.

**Étape 2 — Diviser la variance par l'espérance.**
Comme $np=12\ne0$, on obtient
$$\frac{V(X)}{E(X)}=\frac{np(1-p)}{np}=1-p=\frac{7{,}2}{12}=0{,}6.$$
Donc $p=1-0{,}6=0{,}4$.

**Étape 3 — Retrouver $n$.**
De $np=12$, on tire $n=\frac{12}{0{,}4}=30$. On vérifie que $V(X)=30\times0{,}4\times0{,}6=7{,}2$.

> **Conclusion.** On obtient $\boxed{30}$.`,
    r`**Étape 1 — Utiliser la formule de la variance.**
Pour toute variable aléatoire $X$ admettant une variance, on a
$$V(X)=E(X^2)-E(X)^2,$$
donc $E(X^2)=V(X)+E(X)^2$.

**Étape 2 — Remplacer par les formules de la loi binomiale.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $V(X)=np(1-p)$ et $E(X)=np$, donc $E(X)^2=n^2p^2$. Ainsi
$$E(X^2)=np(1-p)+n^2p^2.$$

**Étape 3 — Conclure.**
L'égalité écrite dans l'énoncé est exactement cette formule. Elle est vraie pour toute loi binomiale $\mathcal B(n\,;\,p)$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Ici $n=100$, $p=0{,}5$, donc $E(X)=100\times0{,}5=50$ et
$$V(X)=np(1-p)=100\times0{,}5\times0{,}5=25.$$

**Étape 2 — Appliquer l'inégalité de Bienaymé-Tchebychev.**
Avec $\delta=20>0$, l'inégalité donne
$$P(|X-50|\ge20)\le\frac{V(X)}{20^2}=\frac{25}{400}=\frac{1}{16}=0{,}0625.$$

**Étape 3 — Conclure.**
La majoration obtenue est donc $0{,}0625$.

> **Conclusion.** On obtient $\boxed{0{,}0625}$.`,
    r`**Étape 1 — Calculer espérance, variance et écart-type.**
Pour $n=16$ et $p=0{,}25$, on a $E(X)=16\times0{,}25=4$, donc la proposition A est vraie. Ensuite
$$V(X)=16\times0{,}25\times0{,}75=4\times0{,}75=3,$$
donc la proposition B est vraie. L'écart-type vaut $\sigma(X)=\sqrt3\approx1{,}73$, et non $3$ : la proposition C est fausse.

**Étape 2 — Appliquer Bienaymé-Tchebychev.**
Avec $\delta=4>0$, l'inégalité donne
$$P(|X-4|\ge4)\le\frac{V(X)}{4^2}=\frac{3}{16}.$$
La proposition D est vraie.

**Étape 3 — Conclure.**
Les propositions A, B et D sont donc les bonnes réponses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=4$ », la proposition B : « $V(X)=3$ » et la proposition D : « $P(|X-4|\ge4)\le\frac{3}{16}$ ».`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Pour $n=50$ et $p=0{,}2$, on a $E(X)=50\times0{,}2=10$ et
$$V(X)=50\times0{,}2\times0{,}8=10\times0{,}8=8.$$

**Étape 2 — Appliquer Bienaymé-Tchebychev.**
Avec $\delta=10>0$, on obtient
$$P(|X-10|\ge10)\le\frac{V(X)}{10^2}=\frac{8}{100}=0{,}08.$$

**Étape 3 — Écarter les autres propositions.**
La valeur $0{,}16$ correspondrait à $2V(X)/\delta^2$. La valeur $0{,}8$ est obtenue en divisant par $\delta$ au lieu de $\delta^2$. La valeur $0{,}04$ correspondrait à $V(X)/(2\delta^2)$. Seule la proposition D, $0{,}08$, est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}08$ ».`,
    r`**Étape 1 — Exprimer la variance à partir de l'écart-type.**
On sait que $E(X)=np=20$ et que $\sigma(X)=2$, donc $V(X)=\sigma(X)^2=4$.

**Étape 2 — Relier $V(X)$ à $E(X)$.**
Or $V(X)=np(1-p)=E(X)(1-p)=20(1-p)$. Ainsi
$$20(1-p)=4,$$
d'où $1-p=\frac{4}{20}=0{,}2$ et $p=0{,}8$.

**Étape 3 — Retrouver $n$.**
De $np=20$, on tire $n=\frac{20}{0{,}8}=25$. On vérifie que $V(X)=25\times0{,}8\times0{,}2=4$ et $\sigma(X)=2$.

> **Conclusion.** On obtient $\boxed{25}$.`,
    r`**Étape 1 — Énoncer l'inégalité de Bienaymé-Tchebychev.**
Pour toute variable aléatoire $X$ d'espérance $E(X)$ et de variance $V(X)$ finies, et pour tout réel $\delta>0$,
$$P(|X-E(X)|\ge\delta)\le\frac{V(X)}{\delta^2}.$$

**Étape 2 — Reconnaître l'écart-type.**
Par définition, $\sigma(X)=\sqrt{V(X)}$, donc $\sigma(X)^2=V(X)$. L'inégalité s'écrit donc bien
$$P(|X-E(X)|\ge\delta)\le\frac{\sigma(X)^2}{\delta^2}.$$

**Étape 3 — Conclure.**
L'affirmation est vraie pour tout réel $\delta>0$ ; elle donne une majoration de la probabilité que $X$ s'éloigne de son espérance de plus de $\delta$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la variance de $X$.**
Pour $X\sim\mathcal B(200\,;\,0{,}3)$, on a $E(X)=200\times0{,}3=60$ et
$$V(X)=np(1-p)=200\times0{,}3\times0{,}7=60\times0{,}7=42.$$

**Étape 2 — Écrire la condition sur $\delta$.**
L'inégalité de Bienaymé-Tchebychev donne
$$P(|X-60|\ge\delta)\le\frac{42}{\delta^2}.$$
On veut $\frac{42}{\delta^2}\le0{,}05$, ce qui équivaut à $\delta^2\ge\frac{42}{0{,}05}=840$.

**Étape 3 — Trouver le plus petit entier $\delta$.**
On a $28^2=784<840$ et $29^2=841\ge840$. La plus petite valeur entière convenable est donc $\delta=29$. On vérifie que $42/841\approx0{,}04994\le0{,}05$.

> **Conclusion.** On obtient $\boxed{29}$.`,
    r`**Étape 1 — Calculer l'espérance et la variance.**
Pour $n=100$ et $p=0{,}4$, on a $E(X)=100\times0{,}4=40$, donc la proposition A est vraie. Ensuite
$$V(X)=100\times0{,}4\times0{,}6=40\times0{,}6=24,$$
donc la proposition B est vraie. L'écart-type vaut $\sigma(X)=\sqrt{24}\approx4{,}9$, et non $24$ : la proposition C est fausse.

**Étape 2 — Appliquer Bienaymé-Tchebychev.**
Avec $\delta=20>0$, on obtient
$$P(|X-40|\ge20)\le\frac{V(X)}{20^2}=\frac{24}{400}=0{,}06.$$
La proposition D est vraie.

**Étape 3 — Conclure.**
Les propositions A, B et D sont donc les bonnes réponses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(X)=40$ », la proposition B : « $V(X)=24$ » et la proposition D : « $P(|X-40|\ge20)\le0{,}06$ ».`,
  ],
  "tle-probabilites-p10-s11": [
    r`**Étape 1 — Énoncer l'inégalité.**
Si $Z$ est une variable aléatoire positive, c'est-à-dire à valeurs dans $[0\,;\,+\infty[$, d'espérance finie, alors pour tout réel $a>0$,
$$P(Z\ge a)\le\frac{E(Z)}{a}.$$

**Étape 2 — Repérer la proposition correcte.**
La proposition C reproduit exactement cette inégalité : la probabilité est majorée par le quotient de l'espérance par le seuil $a$.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne l'inégalité dans le sens contraire, ce qui est faux en général. La proposition B majore par le produit $aE(Z)$, qui peut dépasser $1$ et ne découle pas de la démonstration. La proposition D inverse le quotient en $a/E(Z)$, ce qui n'a pas de sens dans ce cadre. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $P(Z\ge a)\le\frac{E(Z)}{a}$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La variable $Z$ est positive et $a=6>0$. L'inégalité de Markov s'applique donc et donne
$$P(Z\ge6)\le\frac{E(Z)}{6}.$$

**Étape 2 — Remplacer $E(Z)$ par sa valeur.**
On sait que $E(Z)=3$. En remplaçant,
$$P(Z\ge6)\le\frac{3}{6}=\frac{1}{2}=0{,}5.$$

**Étape 3 — Conclure.**
La majoration obtenue est $0{,}5$. Elle est non triviale puisque strictement inférieure à $1$, ce qui est cohérent avec le fait que $a=6>E(Z)=3$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les hypothèses de l'énoncé.**
L'énoncé suppose $Z$ positive, c'est-à-dire $Z(\omega)\ge0$ pour toute issue, et d'espérance finie. Il suppose aussi $a>0$.

**Étape 2 — Rappeler la démonstration.**
Pour chaque issue $\omega$, on a $Z(\omega)\ge a\,\mathbf 1_{\{Z\ge a\}}(\omega)$ : si $Z(\omega)\ge a$, les deux membres valent respectivement $Z(\omega)$ et $a$ avec $Z(\omega)\ge a$ ; sinon, le membre de droite vaut $0$ et $Z(\omega)\ge0$. En prenant l'espérance, on obtient $E(Z)\ge aP(Z\ge a)$, puis $P(Z\ge a)\le\frac{E(Z)}{a}$.

**Étape 3 — Conclure.**
Ces hypothèses sont exactement celles qui permettent d'appliquer l'inégalité. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'espérance de $Z$.**
Par définition de l'espérance,
$$E(Z)=0\times0{,}7+5\times0{,}2+10\times0{,}1=0+1+1=2.$$

**Étape 2 — Appliquer l'inégalité de Markov.**
La variable $Z$ est positive et $a=5>0$. L'inégalité donne
$$P(Z\ge5)\le\frac{E(Z)}{5}=\frac{2}{5}=0{,}4.$$

**Étape 3 — Comparer à la valeur réelle.**
En réalité, $P(Z\ge5)=P(Z=5)+P(Z=10)=0{,}2+0{,}1=0{,}3$, ce qui est bien inférieur ou égal à la majoration $0{,}4$. Markov fournit donc une majoration valide mais non nécessairement optimale ici.

> **Conclusion.** On obtient $\boxed{0{,}4}$.`,
    r`**Étape 1 — Vérifier l'inégalité point par point.**
Soit $\omega$ une issue. Si $Z(\omega)\ge a$, alors $\mathbf 1_{\{Z\ge a\}}(\omega)=1$ et $a\,\mathbf 1_{\{Z\ge a\}}(\omega)=a\le Z(\omega)$. Si $Z(\omega)<a$, alors $\mathbf 1_{\{Z\ge a\}}(\omega)=0$ et $a\,\mathbf 1_{\{Z\ge a\}}(\omega)=0\le Z(\omega)$ car $Z$ est positive.

**Étape 2 — Repérer la proposition correcte.**
Dans tous les cas, $Z\ge a\,\mathbf 1_{\{Z\ge a\}}$, ce qui correspond à la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne l'inégalité inverse, fausse dès que $Z\ge a$ avec $Z>a$. La proposition B affirme une égalité, fausse lorsque $Z>a$ ou lorsque $0<Z<a$. La proposition C affirme que $Z\ge a$ pour toute issue, ce qui n'est pas supposé et faux si $Z$ prend des valeurs inférieures à $a$.

> **Conclusion.** La bonne réponse est la proposition D : « $Z\ge a\,\mathbf 1_{\{Z\ge a\}}$ ».`,
    r`**Étape 1 — Écrire la majoration de Markov.**
Pour $Z\ge0$, $E(Z)>0$ et $a>0$, l'inégalité de Markov donne
$$P(Z\ge a)\le\frac{E(Z)}{a}.$$
Cette majoration est d'autant plus petite que $a$ est grand.

**Étape 2 — Comparer à $1$.**
La majoration est strictement inférieure à $1$ si et seulement si $\frac{E(Z)}{a}<1$, c'est-à-dire $a>E(Z)$. Si $a<E(Z)$, alors $\frac{E(Z)}{a}>1$ et la majoration est plus grande que $1$, donc sans intérêt puisqu'une probabilité est toujours inférieure ou égale à $1$.

**Étape 3 — Écarter les autres propositions.**
La proposition B correspond au cas trivial $a<E(Z)$. La proposition C, $a=0$, est exclue par l'hypothèse $a>0$ et rendrait le quotient impossible. La proposition D, $a<0$, est également exclue du cadre de Markov. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $a>E(Z)$ ».`,
    r`**Étape 1 — Calculer l'espérance de $X$.**
Pour $X\sim\mathcal B(100\,;\,0{,}3)$, on a
$$E(X)=np=100\times0{,}3=30.$$

**Étape 2 — Appliquer l'inégalité de Markov.**
La variable $X$ est positive et $a=60>0$. L'inégalité donne
$$P(X\ge60)\le\frac{E(X)}{60}=\frac{30}{60}=0{,}5.$$

**Étape 3 — Conclure.**
La majoration obtenue est $0{,}5$. Elle est non triviale car $60>E(X)=30$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Analyser l'hypothèse.**
L'inégalité de Markov utilise de façon essentielle la positivité de $Z$ pour écrire $Z\ge a\,\mathbf 1_{\{Z\ge a\}}$. Avec seulement $Z\ge-5$, cette inégalité point par point peut tomber en défaut.

**Étape 2 — Construire un contre-exemple.**
Prenons $Z$ constante égale à $-5$. Elle vérifie bien $Z\ge-5$, et son espérance vaut $E(Z)=-5$. Pour $a=1>0$, on a $P(Z\ge1)=0$, tandis que
$$\frac{E(Z)}{a}=\frac{-5}{1}=-5.$$
L'inégalité $0\le-5$ est fausse.

**Étape 3 — Conclure.**
L'hypothèse de positivité ne peut donc pas être remplacée par $Z\ge-5$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire la condition sur $a$.**
Pour $Z\ge0$ d'espérance $E(Z)=10$, l'inégalité de Markov donne
$$P(Z\ge a)\le\frac{10}{a}.$$
On veut que cette majoration soit inférieure ou égale à $0{,}05$.

**Étape 2 — Résoudre l'inéquation.**
Comme $a>0$, on a
$$\frac{10}{a}\le0{,}05\iff a\ge\frac{10}{0{,}05}=200.$$
La plus petite valeur réelle de $a$ satisfaisant cette condition est donc $a=200$. Pour cette valeur, la majoration vaut exactement $10/200=0{,}05$.

**Étape 3 — Conclure.**
La plus petite valeur demandée est $200$.

> **Conclusion.** On obtient $\boxed{200}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $E(Z)=4$ et $Z\ge0$, Markov donne $P(Z\ge a)\le\frac{4}{a}$. Pour $a=8$, on obtient $P(Z\ge8)\le\frac{4}{8}=0{,}5$ : la proposition A est vraie. Pour $a=2$, on obtient $P(Z\ge2)\le\frac{4}{2}=2$, et non $0{,}5$ : la proposition B est fausse. Par exemple, si $Z$ est constante égale à $4$, alors $P(Z\ge2)=1>0{,}5$.

**Étape 2 — Vérifier la proposition C.**
Pour $a=16$, Markov donne $P(Z\ge16)\le\frac{4}{16}=0{,}25$. La proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
Pour $a=1$, Markov donne $P(Z\ge1)\le\frac{4}{1}=4$. Comme toute probabilité est inférieure ou égale à $1$, cette majoration est triviale. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(Z\ge8)\le0{,}5$ », la proposition C : « $P(Z\ge16)\le0{,}25$ » et la proposition D : « L'inégalité de Markov donne $P(Z\ge1)\le4$, ce qui est trivial. ».`,
    r`**Étape 1 — Prendre l'espérance de l'inégalité point par point.**
On sait que $Z\ge a\,\mathbf 1_{\{Z\ge a\}}$. L'espérance est croissante, donc
$$E(Z)\ge E\bigl(a\,\mathbf 1_{\{Z\ge a\}}\bigr).$$

**Étape 2 — Utiliser la linéarité.**
Par linéarité, $E\bigl(a\,\mathbf 1_{\{Z\ge a\}}\bigr)=aE\bigl(\mathbf 1_{\{Z\ge a\}}\bigr)$. Or l'espérance d'une indicatrice vaut la probabilité de l'événement : $E\bigl(\mathbf 1_{\{Z\ge a\}}\bigr)=P(Z\ge a)$. Ainsi
$$E(Z)\ge aP(Z\ge a).$$

**Étape 3 — Écarter les autres propositions.**
La proposition A inverse le sens de l'inégalité. La proposition C omet le facteur $a$. La proposition D transforme l'inégalité en égalité, ce qui n'est pas vrai en général. La proposition B est correcte ; en divisant par $a>0$, on obtient $P(Z\ge a)\le\frac{E(Z)}{a}$.

> **Conclusion.** La bonne réponse est la proposition B : « $E(Z)\ge aP(Z\ge a)$ ».`,
    r`**Étape 1 — Modéliser la situation.**
Soit $X$ le nombre d'élèves absents dans la classe. Chaque élève est absent avec la probabilité $p=0{,}2$, indépendamment des autres, et il y a $n=30$ élèves. Ainsi $X\sim\mathcal B(30\,;\,0{,}2)$.

**Étape 2 — Calculer l'espérance.**
On a $E(X)=np=30\times0{,}2=6$. La variable $X$ est positive.

**Étape 3 — Appliquer l'inégalité de Markov.**
Avec $a=12>0$,
$$P(X\ge12)\le\frac{E(X)}{12}=\frac{6}{12}=0{,}5.$$
La probabilité qu'au moins $12$ élèves soient absents est donc majorée par $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Comparer les événements.**
Soit $Z\ge0$ et $a>0$. Alors $Z\ge a$ si et seulement si $Z^2\ge a^2$, car la fonction $t\mapsto t^2$ est strictement croissante sur $[0\,;\,+\infty[$. Donc
$$P(Z\ge a)=P(Z^2\ge a^2).$$

**Étape 2 — Appliquer Markov à $Z^2$.**
La variable $Z^2$ est positive et le seuil $a^2$ est strictement positif. L'inégalité de Markov donne
$$P(Z^2\ge a^2)\le\frac{E(Z^2)}{a^2}.$$

**Étape 3 — Conclure.**
En combinant les deux égalités et l'inégalité, on obtient bien $P(Z\ge a)\le\frac{E(Z^2)}{a^2}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Se ramener à une variable positive.**
La variable $Z$ est positive, donc $Z^2$ est positive. De plus, pour $a=5>0$, l'événement $Z\ge5$ est le même que l'événement $Z^2\ge25$.

**Étape 2 — Appliquer Markov à $Z^2$.**
Avec le seuil $a^2=25$,
$$P(Z\ge5)=P(Z^2\ge25)\le\frac{E(Z^2)}{25}.$$

**Étape 3 — Remplacer et calculer.**
On sait que $E(Z^2)=20$, donc
$$P(Z\ge5)\le\frac{20}{25}=\frac{4}{5}=0{,}8.$$

> **Conclusion.** On obtient $\boxed{0{,}8}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $E(Z)=6$ et $Z\ge0$, Markov donne $P(Z\ge a)\le\frac{6}{a}$. Pour $a=6$, cela donne $P(Z\ge6)\le1$ : la proposition A est vraie. Pour $a=12$, cela donne $P(Z\ge12)\le\frac{6}{12}=0{,}5$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $a=4$, Markov donne $P(Z\ge4)\le\frac{6}{4}=1{,}5$. La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Pour $a=2$, Markov donne $P(Z\ge2)\le\frac{6}{2}=3$, et non $0{,}5$. D'ailleurs, si $Z$ est constante égale à $6$, alors $P(Z\ge2)=1>0{,}5$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(Z\ge6)\le1$ », la proposition B : « $P(Z\ge12)\le0{,}5$ » et la proposition C : « $P(Z\ge4)\le1{,}5$ ».`,
    r`**Étape 1 — Exprimer l'écart à l'égalité.**
On a
$$E(Z)-aP(Z\ge a)=E\bigl(Z-a\,\mathbf 1_{\{Z\ge a\}}\bigr),$$
car $E\bigl(a\,\mathbf 1_{\{Z\ge a\}}\bigr)=aP(Z\ge a)$. La variable $Y=Z-a\,\mathbf 1_{\{Z\ge a\}}$ est positive : sur $\{Z\ge a\}$ elle vaut $Z-a\ge0$, et sur $\{Z<a\}$ elle vaut $Z\ge0$.

**Étape 2 — Caractériser l'égalité.**
Une variable positive d'espérance nulle est nulle presque sûrement. L'égalité $E(Z)=aP(Z\ge a)$ équivaut donc à $Y=0$ presque sûrement. Sur $\{Z\ge a\}$, cela impose $Z=a$ ; sur $\{Z<a\}$, cela impose $Z=0$. Ainsi $Z$ ne prend que les valeurs $0$ et $a$ presque sûrement. Réciproquement, si $Z$ ne prend que $0$ et $a$, alors $E(Z)=aP(Z=a)=aP(Z\ge a)$.

**Étape 3 — Écarter les autres propositions.**
La proposition A est un cas particulier suffisant mais non nécessaire : $Z$ prenant $a$ avec la probabilité $\frac{1}{2}$ et $0$ sinon donne aussi l'égalité sans être constante. La proposition C est fausse en général si $a\ne1$. La proposition D, $E(Z)=0$, n'est qu'un cas particulier de la proposition B. La proposition B est la caractérisation correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $Z$ ne prend que les valeurs $0$ et $a$ (presque sûrement) ».`,
    r`**Étape 1 — Écrire les deux majorations.**
Markov appliqué à $Z\ge0$ avec le seuil $a$ donne
$$P(Z\ge a)\le\frac{E(Z)}{a}=\frac{8}{a}.$$
Markov appliqué à $Z^2\ge0$ avec le seuil $a^2$ donne
$$P(Z\ge a)=P(Z^2\ge a^2)\le\frac{E(Z^2)}{a^2}=\frac{80}{a^2}.$$

**Étape 2 — Comparer les deux majorations.**
On cherche $\frac{80}{a^2}<\frac{8}{a}$. Comme $a>0$, on multiplie par $a^2>0$ sans changer le sens :
$$80<8a\iff a>10.$$

**Étape 3 — Chercher le plus petit entier.**
Les nombres entiers strictement supérieurs à $10$ commencent à $11$. Pour $a=10$, les deux majorations valent $0{,}8$ ; pour $a=11$, on obtient $80/121\approx0{,}661<8/11\approx0{,}727$. Le plus petit entier convenable est donc $11$.

> **Conclusion.** On obtient $\boxed{11}$.`,
    r`**Étape 1 — Construire la variable.**
Soient $0<m\le a$. Définissons $Z$ prenant la valeur $a$ avec la probabilité $\frac{m}{a}$ et la valeur $0$ avec la probabilité $1-\frac{m}{a}$. Ces deux nombres sont bien dans $[0\,;\,1]$ et leur somme vaut $1$, donc la loi de $Z$ est bien définie.

**Étape 2 — Calculer son espérance.**
On a
$$E(Z)=a\times\frac{m}{a}+0\times\left(1-\frac{m}{a}\right)=m.$$
De plus, comme $a>0$, l'événement $Z\ge a$ est exactement l'événement $Z=a$, de probabilité $\frac{m}{a}$.

**Étape 3 — Conclure.**
La majoration de Markov est donc atteinte avec égalité pour cette variable $Z$. L'inégalité est optimale, et l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Poser les inconnues.**
Notons $p=P(Z=3)$ et $q=P(Z=12)$. Alors $P(Z=0)=1-p-q$, et ces trois nombres sont positifs ou nuls. L'espérance vaut
$$E(Z)=3p+12q.$$
L'énoncé impose donc $3p+12q=9$, soit en divisant par $3$ : $p+4q=3$.

**Étape 2 — Majorer $q$.**
De $p=3-4q$ et $p\ge0$, on tire $3-4q\ge0$, donc $q\le\frac{3}{4}$. L'inégalité de Markov donne le même majorant : $P(Z\ge12)\le\frac{E(Z)}{12}=\frac{9}{12}=\frac{3}{4}$.

**Étape 3 — Montrer que le majorant est atteint.**
Pour $q=\frac{3}{4}$, on a $p=3-4\times\frac{3}{4}=0$ et $P(Z=0)=1-\frac{3}{4}=\frac{1}{4}$. Cette répartition est valide et donne $E(Z)=12\times\frac{3}{4}=9$. La valeur maximale de $P(Z\ge12)$ est donc bien $\frac{3}{4}=0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $Z\ge0$ d'espérance $12$, Markov donne $P(Z\ge a)\le\frac{12}{a}$. Avec $a=24$, on obtient $P(Z\ge24)\le\frac{12}{24}=\frac{1}{2}$ : la proposition A est vraie. Avec $a=6$, on obtient $P(Z\ge6)\le\frac{12}{6}=2$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
La valeur $P(Z\ge24)=\frac{1}{2}$ est possible : il suffit de prendre $Z=24$ avec la probabilité $\frac{1}{2}$ et $Z=0$ avec la probabilité $\frac{1}{2}$. Alors $E(Z)=12$ et $P(Z\ge24)=\frac{1}{2}$. La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Prenons $Z=6$ avec la probabilité $\frac{2}{3}$ et $Z=24$ avec la probabilité $\frac{1}{3}$. Alors $E(Z)=6\times\frac{2}{3}+24\times\frac{1}{3}=4+8=12$, mais $P(Z\ge6)=1$, qui n'est pas inférieur ou égal à $\frac{1}{2}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(Z\ge24)\le\frac{1}{2}$ », la proposition B : « $P(Z\ge6)\le2$ » et la proposition C : « $P(Z\ge24)=\frac{1}{2}$ est possible. ».`,
  ],
  "tle-probabilites-p10-s12": [
    r`**Étape 1 — Énoncer l'inégalité de Bienaymé–Tchebychev.**
Pour toute variable aléatoire finie $X$ et tout réel $t>0$, on a $P(|X-E(X)|\ge t)\le \frac{V(X)}{t^2}$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B divise par $t$ au lieu de $t^2$ : la borne serait trop grande. La proposition C inverse le quotient en $\frac{t^2}{V(X)}$, ce qui n'a pas de sens si $V(X)=0$. La proposition D donne une minoration ($\ge$) au lieu d'une majoration ($\le$).

**Étape 3 — Vérifier sur un exemple.**
Pour $X\sim\mathcal B(10\,;\,0{,}5)$, $E(X)=5$ et $V(X)=2{,}5$. Pour $t=2$, la majoration donne $P(|X-5|\ge 2)\le \frac{2{,}5}{4}=0{,}625$, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition A : « $P(|X-E(X)|\ge t)\le \frac{V(X)}{t^2}$ ».`,
    r`**Étape 1 — Identifier les données.**
On a $E(X)=10$, $V(X)=4$ et $t=4$. L'inégalité de Bienaymé–Tchebychev s'écrit $P(|X-E(X)|\ge t)\le \frac{V(X)}{t^2}$.

**Étape 2 — Remplacer par les valeurs.**
$P(|X-10|\ge 4)\le \frac{4}{4^2}=\frac{4}{16}=\frac14=0{,}25$.

**Étape 3 — Conclure.**
La probabilité $P(|X-10|\ge 4)$ est donc majorée par $0{,}25$. On ne peut pas en déduire sa valeur exacte, seulement qu'elle ne dépasse pas $0{,}25$.

> **Conclusion.** On obtient $P(|X-10|\ge 4)\le \boxed{0{,}25}$.`,
    r`**Étape 1 — Se ramener à une variable positive.**
Pour appliquer l'inégalité de Markov, on considère la variable positive $Z=(X-E(X))^2\ge 0$. Son espérance vaut $E(Z)=E((X-E(X))^2)=V(X)$.

**Étape 2 — Choisir le seuil.**
L'événement $Z\ge t^2$ est exactement l'événement $(X-E(X))^2\ge t^2$, qui équivaut à $|X-E(X)|\ge t$ puisque $t>0$. On applique donc Markov à $Z$ avec $a=t^2$ : c'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise $Z=X-E(X)$, qui n'est pas positive en général. La proposition B garde le seuil $a=t$ au lieu de $t^2$. La proposition D utilise $Z=|X-E(X)|$ avec le seuil $a=t^2$, ce qui ne donne pas la bonne borne.

> **Conclusion.** La bonne réponse est la proposition C : « $Z=(X-E(X))^2$ et $a=t^2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
L'inégalité de Bienaymé–Tchebychev s'applique à toute variable aléatoire finie $X$ : A est vraie. Elle est valable pour tout réel $t>0$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
En appliquant l'inégalité de Markov à $Z=(X-E(X))^2\ge 0$ avec $a=t^2$, on obtient $P(|X-E(X)|\ge t)\le \frac{V(X)}{t^2}$ : C est vraie. Cette inégalité donne une majoration de la probabilité, pas une minoration : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle s'applique à toute variable aléatoire finie $X$ », B : « Elle est valable pour tout réel $t>0$ » et C : « Elle s'obtient en appliquant l'inégalité de Markov à $Z=(X-E(X))^2$ ».`,
    r`**Étape 1 — Rappeler la variance d'une loi binomiale.**
Si $X\sim\mathcal B(n\,;\,p)$, alors $V(X)=np(1-p)$.

**Étape 2 — Calculer.**
Ici $n=20$ et $p=0{,}3$, donc $V(X)=20\times0{,}3\times(1-0{,}3)=20\times0{,}3\times0{,}7=4{,}2$.

**Étape 3 — Vérifier.**
On peut aussi écrire $V(X)=npq$ avec $q=1-p=0{,}7$. Alors $20\times0{,}3=6$ et $6\times0{,}7=4{,}2$. La variance vaut bien $4{,}2$.

> **Conclusion.** La variance est $V(X)=\boxed{4{,}2}$.`,
    r`**Étape 1 — Utiliser la variance d'une somme.**
Comme $F_n=\frac{X_n}{n}=\frac1n X_n$, on a $V(F_n)=\frac{1}{n^2}V(X_n)$.

**Étape 2 — Remplacer $V(X_n)$.**
Pour $X_n\sim\mathcal B(n\,;\,p)$, $V(X_n)=np(1-p)$. Donc $V(F_n)=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$ : c'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $p(1-p)$, est la variance de $X_n$ divisée par $n$ et non par $n^2$. La proposition C, $np(1-p)$, est $V(X_n)$. La proposition D, $\frac{p(1-p)}{n^2}$, oublie le facteur $n$ de $V(X_n)$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{p(1-p)}{n}$ ».`,
    r`**Étape 1 — Calculer la variance de $F$.**
$F=\frac{X}{100}$ avec $X\sim\mathcal B(100\,;\,0{,}2)$, donc $V(F)=\frac{p(1-p)}{n}=\frac{0{,}2\times0{,}8}{100}=0{,}0016$.

**Étape 2 — Appliquer Tchebychev.**
$E(F)=p=0{,}2$ et $t=0{,}1$, donc $P(|F-0{,}2|\ge 0{,}1)\le \frac{V(F)}{t^2}=\frac{0{,}0016}{0{,}01}=0{,}16$.

**Étape 3 — Vérifier.**
$0{,}0016/0{,}01=0{,}16$ et $0{,}16\le 1$ : la borne est cohérente.

> **Conclusion.** On obtient $P(|F-0{,}2|\ge 0{,}1)\le \boxed{0{,}16}$.`,
    r`**Étape 1 — Vérifier A et B.**
$E(F_n)=E(\frac{X_n}{n})=\frac{np}{n}=p$ : A est vraie. $V(F_n)=\frac{V(X_n)}{n^2}=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
$p(1-p)=\frac14-(p-\frac12)^2\le\frac14$ : C est vraie. L'inégalité de Tchebychev donne $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$ : la proposition D omet le carré au dénominateur et est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $E(F_n)=p$ », B : « $V(F_n)=\frac{p(1-p)}{n}$ » et C : « $p(1-p)\le\frac14$ ».`,
    r`**Étape 1 — Identifier les données.**
On a $n=1000$ et $\varepsilon=0{,}1$. La borne universelle est $\frac{1}{4n\varepsilon^2}$.

**Étape 2 — Calculer.**
$4n\varepsilon^2=4\times1000\times0{,}1^2=4\times1000\times0{,}01=40$, donc $\frac{1}{4n\varepsilon^2}=\frac{1}{40}=0{,}025$.

**Étape 3 — Conclure.**
$P(|F_n-p|\ge 0{,}1)\le 0{,}025$. Cette borne ne dépend pas de $p$ : elle est valable pour toute loi binomiale de paramètres $n=1000$ et $p\in[0\,;\,1]$.

> **Conclusion.** On obtient $P(|F_n-p|\ge 0{,}1)\le \boxed{0{,}025}$.`,
    r`**Étape 1 — Écrire $p(1-p)$ comme un carré.**
$p(1-p)=p-p^2=\frac14-(p-\frac12)^2$.

**Étape 2 — Majorer.**
Comme $(p-\frac12)^2\ge 0$, on a $p(1-p)\le\frac14$. L'égalité est atteinte pour $p=\frac12$. On peut aussi étudier $f(p)=p-p^2$ : $f'(p)=1-2p$ s'annule en $p=\frac12$ et $f(\frac12)=\frac14$.

**Étape 3 — Conclure.**
La valeur maximale de $p(1-p)$ sur $[0\,;\,1]$ est $\frac14$. La réponse est « $1/4$ ».

> **Conclusion.** La réponse est « $1/4$ ».`,
    r`**Étape 1 — Appliquer Tchebychev à $F_n$.**
On a $E(F_n)=p$ et $V(F_n)=\frac{p(1-p)}{n}$. Pour $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)\le\frac{V(F_n)}{\varepsilon^2}=\frac{p(1-p)}{n\varepsilon^2}$ : c'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
La proposition A omet le carré dans $\varepsilon^2$. La proposition B remplace $p(1-p)$ par $\frac14$ et omet aussi le carré. La proposition C divise par $n^2$ au lieu de $n$, ce qui donnerait une borne trop petite.

**Étape 3 — Vérifier.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, la proposition D donne $\frac{0{,}25}{100\times0{,}01}=0{,}025$, valeur cohérente avec la borne universelle $\frac{1}{4n\varepsilon^2}=0{,}025$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{p(1-p)}{n\varepsilon^2}$ ».`,
    r`**Étape 1 — Écrire l'inégalité demandée.**
On veut $\frac{1}{4n\varepsilon^2}\le 0{,}05$ avec $\varepsilon=0{,}1$, soit $\frac{1}{4n\times0{,}01}\le 0{,}05$.

**Étape 2 — Isoler $n$.**
$\frac{1}{0{,}04n}\le 0{,}05$ équivaut à $\frac{25}{n}\le 0{,}05$, soit $n\ge\frac{25}{0{,}05}=500$.

**Étape 3 — Vérifier.**
Pour $n=500$, $\frac{1}{4\times500\times0{,}01}=\frac{1}{20}=0{,}05$. Pour $n=499$, la borne vaut $\frac{1}{19{,}96}>0{,}05$. Le plus petit entier est donc $500$.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{500}$.`,
    r`**Étape 1 — Vérifier A.**
$F_n=\frac{X_n}{n}$, donc $V(F_n)=\frac{V(X_n)}{n^2}=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$ : A est vraie.

**Étape 2 — Vérifier B et C.**
À $\varepsilon>0$ fixé, $\frac{1}{4n\varepsilon^2}$ tend vers $0$ quand $n\to+\infty$ : B est vraie. Comme $0\le P(|F_n-p|\ge\varepsilon)\le\frac{1}{4n\varepsilon^2}$, le théorème des gendarmes donne $\lim_{n\to+\infty}P(|F_n-p|\ge\varepsilon)=0$ : C est vraie.

**Étape 3 — Éliminer D.**
Pour $n$ fixé, quand $\varepsilon\to 0^+$, $\frac{1}{4n\varepsilon^2}\to+\infty$ et non $0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $V(F_n)=\frac{V(X_n)}{n^2}=\frac{p(1-p)}{n}$ », B : « Pour $\varepsilon>0$ fixé, $\frac{1}{4n\varepsilon^2}$ tend vers $0$ quand $n\to+\infty$ » et C : « On en déduit que $P(|F_n-p|\ge\varepsilon)$ tend vers $0$ quand $n\to+\infty$ ».`,
    r`**Étape 1 — Calculer $E(X)$.**
La loi est uniforme sur $\{1;2;3;4\}$, donc $E(X)=\frac{1+2+3+4}{4}=\frac{10}{4}=2{,}5$.

**Étape 2 — Calculer $V(X)$.**
$V(X)=\frac{(1-2{,}5)^2+(2-2{,}5)^2+(3-2{,}5)^2+(4-2{,}5)^2}{4}=\frac{2{,}25+0{,}25+0{,}25+2{,}25}{4}=\frac{5}{4}=1{,}25$.

**Étape 3 — Appliquer Tchebychev.**
Pour $t=2$, $P(|X-2{,}5|\ge 2)\le\frac{1{,}25}{2^2}=\frac{1{,}25}{4}=0{,}3125$.

> **Conclusion.** On obtient $P(|X-E(X)|\ge 2)\le \boxed{0{,}3125}$.`,
    r`**Étape 1 — Relire l'inégalité.**
L'inégalité de Bienaymé–Tchebychev s'écrit $P(|X-E(X)|\ge t)\le\frac{V(X)}{t^2}$ pour $t>0$.

**Étape 2 — Identifier le sens.**
Le membre de gauche est une probabilité, le membre de droite une quantité connue : l'inégalité affirme que la probabilité est inférieure ou égale à cette quantité. Il s'agit donc d'une majoration.

**Étape 3 — Conclure.**
La réponse est « majoration ».

> **Conclusion.** La réponse est « majoration ».`,
    r`**Étape 1 — Remplacer $n$ et $\varepsilon$.**
On a $n=400$ et $\varepsilon=0{,}05$, donc $\varepsilon^2=0{,}0025$.

**Étape 2 — Calculer la borne.**
$\frac{1}{4n\varepsilon^2}=\frac{1}{4\times400\times0{,}0025}=\frac{1}{4}=0{,}25$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
$0{,}05$ est la valeur de $\varepsilon$, pas la borne. $0{,}5$ correspondrait à $\frac{1}{4\times400\times0{,}00125}$. $0{,}0025$ est $\varepsilon^2$. Seule la valeur $0{,}25$ convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}25$ ».`,
    r`**Étape 1 — Calculer $E(X)$ et $V(X)$.**
$E(X)=0\times\frac12+4\times\frac12=2$. $V(X)=E(X^2)-E(X)^2=(0^2\times\frac12+4^2\times\frac12)-2^2=8-4=4$.

**Étape 2 — Calculer la probabilité.**
$|X-2|\ge 2$ signifie $X=0$ ou $X=4$ : ces deux éventualités sont les seules, donc $P(|X-2|\ge 2)=1$.

**Étape 3 — Résoudre l'égalité.**
On veut $1=\frac{V(X)}{t^2}=\frac{4}{t^2}$, donc $t^2=4$ et $t=2$ (car $t>0$). Pour $t=2$, l'inégalité est bien une égalité.

> **Conclusion.** La valeur cherchée est $t=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $X_n\sim\mathcal B(n\,;\,p)$, $V(X_n)=np(1-p)$ : A est vraie. Tchebychev appliqué à $F_n$ donne $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Comme $p(1-p)\le\frac14$, on obtient $P(|F_n-p|\ge\varepsilon)\le\frac{1}{4n\varepsilon^2}$ : C est vraie. Pour $\varepsilon=0{,}1$ et $n=100$, $\frac{1}{4\times100\times0{,}01}=\frac{1}{4}=0{,}25$ et non $0{,}025$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $X_n\sim\mathcal B(n\,;\,p)$, on a $V(X_n)=np(1-p)$ », B : « L'inégalité de Tchebychev appliquée à $F_n$ donne $P(|F_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}$ » et C : « Comme $p(1-p)\le\frac14$, on obtient $P(|F_n-p|\ge\varepsilon)\le\frac{1}{4n\varepsilon^2}$ ».`,
    r`**Étape 1 — Appliquer Markov à $|X|^3$.**
La variable $|X|^3$ est positive et $E(|X|^3)=2$. Pour $a=2^3=8$, l'inégalité de Markov donne $P(|X|^3\ge 8)\le\frac{E(|X|^3)}{8}=\frac{2}{8}$.

**Étape 2 — Traduire l'événement.**
Comme $x\mapsto x^3$ est croissante sur $[0\,;\,+\infty)$, $|X|^3\ge 8$ équivaut à $|X|\ge 2$. Donc $P(|X|\ge 2)\le\frac{2}{8}=0{,}25$.

**Étape 3 — Conclure.**
On obtient la majoration $P(|X|\ge 2)\le 0{,}25$.

> **Conclusion.** On obtient $P(|X|\ge 2)\le \boxed{0{,}25}$.`,
    r`**Étape 1 — Poser la variable auxiliaire.**
On considère $Z=(X-E(X))^2$, qui est positive. Son espérance vaut $E(Z)=V(X)$.

**Étape 2 — Appliquer l'inégalité de Markov.**
Pour $a=t^2>0$, l'inégalité de Markov donne $P(Z\ge t^2)\le\frac{E(Z)}{t^2}=\frac{V(X)}{t^2}$. Comme $Z\ge t^2$ équivaut à $|X-E(X)|\ge t$, on retrouve l'inégalité de Bienaymé–Tchebychev.

**Étape 3 — Conclure.**
L'inégalité utilisée est donc l'inégalité de Markov. La réponse est « Markov ».

> **Conclusion.** La réponse est « Markov ».`,
  ],
  "tle-probabilites-p10-s13": [
    r`**Étape 1 — Écrire la condition.**
La borne de Tchebychev donne $P(|F_n-p|\ge\varepsilon)\le\frac{1}{4n\varepsilon^2}$. Pour garantir $P(|F_n-p|\ge\varepsilon)\le 0{,}05$, il suffit donc que $\frac{1}{4n\varepsilon^2}\le 0{,}05$.

**Étape 2 — Résoudre l'inégalité.**
$\frac{1}{4n\varepsilon^2}\le 0{,}05$ équivaut à $4n\varepsilon^2\ge\frac{1}{0{,}05}=20$, soit $n\ge\frac{20}{4\varepsilon^2}=\frac{5}{\varepsilon^2}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B, $n\ge\frac{1}{4\varepsilon^2}$, correspondrait à une borne $\le 1$ et non $\le 0{,}05$. La proposition C omet le carré de $\varepsilon$. La proposition D donne une majoration de $n$ au lieu d'une minoration.

> **Conclusion.** La bonne réponse est la proposition A : « $n\ge \frac{5}{\varepsilon^2}$ ».`,
    r`**Étape 1 — Utiliser le seuil $n\ge\frac{5}{\varepsilon^2}$.**
Pour garantir $P(|F_n-p|\ge\varepsilon)\le 0{,}05$ par la borne de Tchebychev, il suffit que $n\ge\frac{5}{\varepsilon^2}$.

**Étape 2 — Calculer pour $\varepsilon=0{,}1$.**
$\varepsilon^2=0{,}01$, donc $\frac{5}{\varepsilon^2}=\frac{5}{0{,}01}=500$. Le plus petit entier qui convient est $n=500$.

**Étape 3 — Vérifier.**
Pour $n=500$, $\frac{1}{4\times500\times0{,}01}=\frac{1}{20}=0{,}05$. La borne vaut bien $0{,}05$.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{500}$.`,
    r`**Étape 1 — Rappeler la borne.**
Pour $F_n=\frac{X_n}{n}$ avec $X_n\sim\mathcal B(n\,;\,p)$, on a $V(F_n)=\frac{p(1-p)}{n}\le\frac{1}{4n}$. L'inégalité de Tchebychev donne $P(|F_n-p|\ge\varepsilon)\le\frac{V(F_n)}{\varepsilon^2}\le\frac{1}{4n\varepsilon^2}$.

**Étape 2 — Identifier la proposition.**
La borne universelle est donc $\frac{1}{4n\varepsilon^2}$ : c'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A omet le carré dans $\varepsilon^2$. La proposition B omet aussi le carré. La proposition D divise par $n^2$ au lieu de $n$, ce qui donnerait une borne trop petite.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{4n\varepsilon^2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La borne $\frac{1}{4n\varepsilon^2}$ est explicite : elle ne fait intervenir aucune approximation, seulement $n$ et $\varepsilon$. A est vraie. Elle provient de $p(1-p)\le\frac14$, valable pour tout $p\in[0\,;\,1]$, donc elle est universelle : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
La borne est souvent très supérieure à la probabilité réelle : C est vraie. Elle ne donne qu'une majoration et non la valeur exacte de $P(|F_n-p|\ge\varepsilon)$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La majoration de Tchebychev est explicite : elle ne demande aucune approximation », B : « Elle est valable pour tout $p\in[0\,;\,1]$ » et C : « Elle est souvent très pessimiste par rapport à la valeur réelle ».`,
    r`**Étape 1 — Utiliser le seuil.**
Pour garantir $P(|F_n-p|\ge\varepsilon)\le 0{,}05$, la borne de Tchebychev impose $n\ge\frac{5}{\varepsilon^2}$.

**Étape 2 — Calculer pour $\varepsilon=0{,}02$.**
$\varepsilon^2=0{,}0004$, donc $\frac{5}{\varepsilon^2}=\frac{5}{0{,}0004}=12\,500$.

**Étape 3 — Vérifier.**
Pour $n=12\,500$, $\frac{1}{4\times12\,500\times0{,}0004}=\frac{1}{20}=0{,}05$. Le seuil est bien $12\,500$.

> **Conclusion.** Le seuil de Tchebychev est $n\ge\boxed{12500}$.`,
    r`**Étape 1 — Appliquer la formule $n\ge\frac{5}{\varepsilon^2}$.**
Pour $\varepsilon=0{,}01$, on a $\varepsilon^2=10^{-4}$, donc $n\ge\frac{5}{10^{-4}}=5\times10^4=50\,000$. C'est la proposition B.

**Étape 2 — Éliminer les autres propositions.**
$500$ correspondrait à $\varepsilon=0{,}1$. $5\,000$ correspondrait à $\varepsilon\approx0{,}0316$. $500\,000$ est dix fois trop grand. Seule la valeur $50\,000$ convient.

**Étape 3 — Vérifier.**
Pour $n=50\,000$ et $\varepsilon=0{,}01$, $\frac{1}{4\times50\,000\times10^{-4}}=\frac{1}{20}=0{,}05$.

> **Conclusion.** La bonne réponse est la proposition B : « $50\,000$ ».`,
    r`**Étape 1 — Utiliser le seuil.**
Pour garantir $P(|F_n-p|\ge\varepsilon)\le 0{,}05$, il suffit que $n\ge\frac{5}{\varepsilon^2}$.

**Étape 2 — Calculer pour $\varepsilon=0{,}05$.**
$\varepsilon^2=0{,}0025$, donc $\frac{5}{\varepsilon^2}=\frac{5}{0{,}0025}=2\,000$.

**Étape 3 — Vérifier.**
Pour $n=2\,000$, $\frac{1}{4\times2\,000\times0{,}0025}=\frac{1}{20}=0{,}05$. Le seuil est bien $2\,000$.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{2000}$.`,
    r`**Étape 1 — Calculer le seuil pour $\varepsilon=0{,}1$.**
On a $\frac{5}{\varepsilon^2}=\frac{5}{0{,}01}=500$. La borne garantit donc $P(|F_n-p|\ge 0{,}1)\le 0{,}05$ dès que $n\ge 500$.

**Étape 2 — Tester chaque valeur.**
$n=400$ ne convient pas car $400<500$. En revanche $n=500$, $n=1000$ et $n=2000$ sont tous supérieurs ou égaux à $500$ : ils conviennent.

**Étape 3 — Conclure.**
Les bonnes réponses sont donc les propositions B, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions B : « $500$ », C : « $1000$ » et D : « $2000$ ».`,
    r`**Étape 1 — Identifier $n$ et $\varepsilon$.**
On a $n=10\,000$ et $\varepsilon=0{,}01$, donc $\varepsilon^2=10^{-4}$.

**Étape 2 — Calculer la borne.**
$\frac{1}{4n\varepsilon^2}=\frac{1}{4\times10\,000\times10^{-4}}=\frac{1}{4}=0{,}25$.

**Étape 3 — Conclure.**
La borne de Tchebychev vaut $0{,}25$ : c'est la valeur citée dans le cours pour cet exemple.

> **Conclusion.** La borne de Tchebychev vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Écrire la condition.**
On veut $\frac{1}{4n\varepsilon^2}\le 0{,}05$. En multipliant par $n$ et en divisant par $0{,}05$, on obtient $n\ge\frac{1}{4\times0{,}05\times\varepsilon^2}$.

**Étape 2 — Calculer le coefficient.**
$4\times0{,}05=0{,}2$, donc $n\ge\frac{1}{0{,}2\varepsilon^2}=\frac{5}{\varepsilon^2}$. Le nombre $a$ cherché est donc $5$.

**Étape 3 — Conclure.**
La réponse est « 5 ».

> **Conclusion.** La réponse est « 5 ».`,
    r`**Étape 1 — Écrire la condition.**
On veut $\frac{1}{4n\varepsilon^2}\le\alpha$, avec $\alpha\in\,]0\,;\,1[$.

**Étape 2 — Isoler $n$.**
En multipliant par $n>0$ puis en divisant par $\alpha>0$, on obtient $n\ge\frac{1}{4\alpha\varepsilon^2}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A omet le carré de $\varepsilon$. La proposition B place $\alpha$ au numérateur. La proposition C place $4\alpha$ au numérateur au lieu du dénominateur. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $n\ge \frac{1}{4\alpha\varepsilon^2}$ ».`,
    r`**Étape 1 — Utiliser la formule générale.**
Pour garantir $P(|F_n-p|\ge\varepsilon)\le\alpha$, il suffit que $n\ge\frac{1}{4\alpha\varepsilon^2}$.

**Étape 2 — Remplacer par $\alpha=0{,}01$ et $\varepsilon=0{,}1$.**
$4\alpha\varepsilon^2=4\times0{,}01\times0{,}01=0{,}0004$, donc $n\ge\frac{1}{0{,}0004}=2\,500$.

**Étape 3 — Vérifier.**
Pour $n=2\,500$, $\frac{1}{4\times2\,500\times0{,}01}=\frac{1}{100}=0{,}01=\alpha$. Le seuil est bien $2\,500$.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{2500}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n=10\,000$, $p=0{,}5$ et $\varepsilon=0{,}01$, la borne vaut $\frac{1}{4\times10\,000\times10^{-4}}=0{,}25$ : A est vraie. La valeur réelle, donnée par l'approximation normale, est $P(|F_n-p|\ge0{,}01)\approx0{,}0455$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Le quotient $\frac{0{,}25}{0{,}0455}\approx5{,}49>5$ : la borne est plus de cinq fois supérieure à la valeur réelle, elle est donc très pessimiste. C est vraie. La valeur réelle $0{,}0455$ est bien inférieure à $0{,}25$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La borne de Tchebychev vaut $0{,}25$ », B : « La valeur réelle $P(|F_n-p|\ge 0{,}01)$ vaut environ $0{,}0455$ » et C : « La borne de Tchebychev est très pessimiste : elle est plus de cinq fois supérieure à la valeur réelle ».`,
    r`**Étape 1 — Calculer le quotient.**
La borne de Tchebychev vaut $0{,}25$ et la valeur réelle approchée vaut $0{,}0455$. Le quotient est $\frac{0{,}25}{0{,}0455}\approx5{,}4945$.

**Étape 2 — Prendre la partie entière.**
La partie entière de $5{,}4945$ est $5$.

**Étape 3 — Interpréter.**
La borne de Tchebychev est environ $5{,}5$ fois plus grande que la valeur réelle : elle est très pessimiste, mais reste une majoration valide.

> **Conclusion.** La partie entière du quotient est $\boxed{5}$.`,
    r`**Étape 1 — Comparer les deux nombres.**
Pour $n=10\,000$, $p=0{,}5$ et $\varepsilon=0{,}01$, la borne de Tchebychev vaut $\frac{1}{4\times10\,000\times10^{-4}}=0{,}25$ et la valeur réelle vaut environ $0{,}0455$.

**Étape 2 — Interpréter l'écart.**
L'inégalité de Tchebychev affirme $P(|F_n-p|\ge0{,}01)\le0{,}25$ : la valeur réelle $0{,}0455$ est bien inférieure à cette majoration. L'écart est d'un facteur d'environ $5{,}5$, ce qui illustre le caractère pessimiste de la borne.

**Étape 3 — Conclure.**
Comme $0{,}25>0{,}0455$, la borne de Tchebychev est plus grande que la valeur réelle de la probabilité. La réponse est « plus grande ».

> **Conclusion.** La réponse est « plus grande ».`,
    r`**Étape 1 — Écrire la condition sur $\varepsilon$.**
Pour $n=10\,000$, la borne est $\frac{1}{4\times10\,000\times\varepsilon^2}=\frac{1}{40\,000\varepsilon^2}$. On veut $\frac{1}{40\,000\varepsilon^2}\le0{,}05$.

**Étape 2 — Résoudre.**
Cela équivaut à $40\,000\varepsilon^2\ge\frac{1}{0{,}05}=20$, soit $\varepsilon^2\ge\frac{20}{40\,000}=\frac{1}{2\,000}$. Comme $\varepsilon>0$, on obtient $\varepsilon\ge\frac{1}{\sqrt{2\,000}}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B oublie la racine carrée. La proposition C utilise $\sqrt{200}$ au lieu de $\sqrt{2\,000}$. La proposition D, $\frac{1}{40}=0{,}025$, vérifie bien la borne, mais ce n'est pas la condition exacte : le seuil est $\frac{1}{\sqrt{2\,000}}\approx0{,}02236$.

> **Conclusion.** La bonne réponse est la proposition A : « $\varepsilon\ge\frac{1}{\sqrt{2000}}$ ».`,
    r`**Étape 1 — Utiliser la formule générale.**
Pour garantir $P(|F_n-p|\ge\varepsilon)\le\alpha$, il suffit que $n\ge\frac{1}{4\alpha\varepsilon^2}$.

**Étape 2 — Remplacer par $\alpha=0{,}01$ et $\varepsilon=0{,}02$.**
$\varepsilon^2=0{,}0004$, donc $4\alpha\varepsilon^2=4\times0{,}01\times0{,}0004=0{,}000016$ et $n\ge\frac{1}{0{,}000016}=62\,500$.

**Étape 3 — Vérifier.**
Pour $n=62\,500$, $\frac{1}{4\times62\,500\times0{,}0004}=\frac{1}{100}=0{,}01$. Le seuil est bien $62\,500$.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{62500}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $\varepsilon=0{,}01$, $\frac{5}{\varepsilon^2}=50\,000$ : la borne garantit $P(|F_n-p|\ge0{,}01)\le0{,}05$ dès que $n\ge50\,000$. A est vraie. Pour $n=10\,000$, $p=0{,}5$ et $\varepsilon=0{,}01$, la borne vaut $0{,}25$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
La valeur réelle pour $n=10\,000$ et $p=0{,}5$ est d'environ $0{,}0455$ : C est vraie. La borne est une majoration, donc elle ne peut pas être toujours plus petite que la valeur réelle : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $\varepsilon=0{,}01$, la borne de Tchebychev garantit $P(|F_n-p|\ge 0{,}01)\le 0{,}05$ dès que $n\ge 50\,000$ », B : « Pour $n=10\,000$, $p=0{,}5$ et $\varepsilon=0{,}01$, la borne de Tchebychev vaut $0{,}25$ » et C : « La valeur réelle $P(|F_n-p|\ge 0{,}01)$ pour $n=10\,000$ et $p=0{,}5$ est d'environ $0{,}0455$ ».`,
    r`**Étape 1 — Écrire la condition.**
On veut $\frac{1}{4n\varepsilon^2}\le10^{-3}$ avec $\varepsilon=0{,}1$, soit $\frac{1}{4n\times0{,}01}\le0{,}001$.

**Étape 2 — Isoler $n$.**
$\frac{1}{0{,}04n}\le0{,}001$ équivaut à $\frac{25}{n}\le0{,}001$, soit $n\ge\frac{25}{0{,}001}=25\,000$.

**Étape 3 — Vérifier.**
Pour $n=25\,000$, $\frac{1}{4\times25\,000\times0{,}01}=\frac{1}{1\,000}=10^{-3}$. Le plus petit entier est donc $25\,000$.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{25000}$.`,
    r`**Étape 1 — Calculer la borne pour $n=10\,000$ et $\varepsilon=0{,}01$.**
$\frac{1}{4n\varepsilon^2}=\frac{1}{4\times10\,000\times10^{-4}}=\frac{1}{4}=0{,}25$.

**Étape 2 — Comparer à $0{,}05$.**
La borne vaut $0{,}25>0{,}05$ : elle ne permet pas de garantir $P(|F_n-p|\ge0{,}01)\le0{,}05$. Le seuil donné par Tchebychev est $n\ge50\,000$.

**Étape 3 — Conclure.**
$n=10\,000$ ne suffit donc pas pour obtenir la garantie demandée par cette borne. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
  ],
  "tle-probabilites-p10-s14": [
    r`**Étape 1 — Énoncer l'inégalité de Hoeffding.**
Soit $Y_1,\dots,Y_n$ des variables de Bernoulli indépendantes de même paramètre $p$, $X_n=Y_1+\cdots+Y_n$ et $F_n=\frac{X_n}{n}$. Pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)\le2e^{-2n\varepsilon^2}$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B oublie le facteur $2$, qui vient de la réunion des événements $S_n\ge a$ et $S_n\le -a$. La proposition C écrit $e^{-n\varepsilon^2}$ au lieu de $e^{-2n\varepsilon^2}$. La proposition D est la borne de Tchebychev, pas celle de Hoeffding.

**Étape 3 — Vérifier un cas limite.**
Pour $n=1$ et $\varepsilon=1$, la borne vaut $2e^{-2}\approx0{,}27$, ce qui est bien supérieur à $P(|Y_1-p|\ge1)=0$ : la majoration est valide.

> **Conclusion.** La bonne réponse est la proposition A : « $P(|F_n-p|\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$ ».`,
    r`**Étape 1 — Identifier l'exposant.**
La borne de Hoeffding s'écrit $2e^{-2n\varepsilon^2}$. L'exposant, au signe près, est $2n\varepsilon^2$.

**Étape 2 — Calculer.**
Pour $n=50$ et $\varepsilon=0{,}1$, on a $\varepsilon^2=0{,}01$, donc $2n\varepsilon^2=2\times50\times0{,}01=1$.

**Étape 3 — Conclure.**
La borne vaut alors $2e^{-1}$, et l'exposant $2n\varepsilon^2$ vaut $1$.

> **Conclusion.** On obtient $2n\varepsilon^2=\boxed{1}$.`,
    r`**Étape 1 — Écrire $E(e^{t(Y_i-p)})$.**
Pour $Y_i\sim\mathcal B(p)$, $Y_i$ vaut $1$ avec la probabilité $p$ et $0$ avec la probabilité $1-p$. Donc $E(e^{t(Y_i-p)})=(1-p)e^{-pt}+pe^{(1-p)t}$.

**Étape 2 — Passer au logarithme.**
On pose $\varphi_p(t)=\ln\left((1-p)e^{-pt}+pe^{(1-p)t}\right)$. En factorisant par $e^{-pt}$ : $(1-p)e^{-pt}+pe^{(1-p)t}=e^{-pt}(1-p+pe^t)$, donc $\varphi_p(t)=-pt+\ln(1-p+pe^t)$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise $e^{pt}$ au lieu de $e^{-pt}$ dans le premier terme. La proposition B donne l'espérance sans le logarithme. La proposition D utilise $e^{-t}$ au lieu de $e^t$ dans le logarithme.

> **Conclusion.** La bonne réponse est la proposition C : « $-pt+\ln(1-p+pe^t)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
L'inégalité de Hoeffding concerne $X_n=Y_1+\cdots+Y_n$ où les $Y_i$ sont des variables de Bernoulli indépendantes de même paramètre $p$ : A est vraie. Elle est valable pour tout $\varepsilon>0$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
La borne $2e^{-2n\varepsilon^2}$ décroît exponentiellement en $n$ : C est vraie. Le texte précise que cette inégalité est hors programme en Terminale : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'inégalité de Hoeffding s'applique à une somme de variables de Bernoulli indépendantes de même paramètre $p$ », B : « Elle est valable pour tout $\varepsilon>0$ » et C : « Elle fait intervenir une décroissance exponentielle en $n$ ».`,
    r`**Étape 1 — Rappeler la variance d'une loi de Bernoulli.**
Si $Y\sim\mathcal B(p)$, alors $Y$ prend les valeurs $1$ et $0$ avec les probabilités $p$ et $1-p$, donc $V(Y)=p(1-p)$.

**Étape 2 — Calculer pour $p=0{,}3$.**
$V(Y)=0{,}3\times(1-0{,}3)=0{,}3\times0{,}7=0{,}21$.

**Étape 3 — Vérifier.**
$E(Y)=p=0{,}3$ et $E(Y^2)=p=0{,}3$, donc $V(Y)=E(Y^2)-E(Y)^2=0{,}3-0{,}09=0{,}21$. Le résultat est confirmé.

> **Conclusion.** La variance vaut $V(Y)=\boxed{0{,}21}$.`,
    r`**Étape 1 — Utiliser l'indépendance.**
Comme $S_n=\sum_{i=1}^{n}(Y_i-p)$ et que les $Y_i$ sont indépendantes, $E(e^{tS_n})=\prod_{i=1}^{n}E(e^{t(Y_i-p)})$.

**Étape 2 — Calculer chaque facteur.**
Pour chaque $i$, $E(e^{t(Y_i-p)})=(1-p)e^{-pt}+pe^{(1-p)t}$. Les $n$ facteurs sont égaux, donc $E(e^{tS_n})=\left((1-p)e^{-pt}+pe^{(1-p)t}\right)^n$ : c'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise $e^{pt}$ au lieu de $e^{-pt}$. La proposition C multiplie par $n$ au lieu d'élever à la puissance $n$. La proposition D utilise $e^{pt}$ au lieu de $e^{(1-p)t}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\left((1-p)e^{-pt}+pe^{(1-p)t}\right)^n$ ».`,
    r`**Étape 1 — Calculer $\varphi_p''(t)$.**
On a $\varphi_p'(t)=-p+\frac{pe^t}{1-p+pe^t}$. En posant $u(t)=\frac{pe^t}{1-p+pe^t}$, on obtient $\varphi_p''(t)=u'(t)=u(t)(1-u(t))$.

**Étape 2 — Majorer.**
$u(t)(1-u(t))=\frac14-\left(u(t)-\frac12\right)^2\le\frac14$. L'égalité est atteinte lorsque $u(t)=\frac12$.

**Étape 3 — Conclure.**
La valeur maximale de $\varphi_p''(t)$ est donc $\frac14=0{,}25$.

> **Conclusion.** La valeur maximale est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Vérifier A et B.**
$\varphi_p(0)=-p\times0+\ln(1-p+p)=0$ : A est vraie. $\varphi_p'(t)=-p+\frac{pe^t}{1-p+pe^t}$, donc $\varphi_p'(0)=-p+\frac{p}{1}=0$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Comme $\varphi_p(0)=\varphi_p'(0)=0$ et $\varphi_p''(t)\le\frac14$, deux intégrations successives donnent $\varphi_p(t)\le\frac{t^2}{8}$ : C est vraie. On a $\varphi_p''(t)\le\frac14$ et non $\ge\frac14$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\varphi_p(0)=0$ », B : « $\varphi_p'(0)=0$ » et C : « $\varphi_p(t)\le\frac{t^2}{8}$ ».`,
    r`**Étape 1 — Identifier l'exposant.**
La borne de Hoeffding est $2e^{-2n\varepsilon^2}$ ; l'exposant est $-2n\varepsilon^2$.

**Étape 2 — Calculer $2n\varepsilon^2$.**
Pour $n=100$ et $\varepsilon=0{,}2$, $\varepsilon^2=0{,}04$, donc $2n\varepsilon^2=2\times100\times0{,}04=8$.

**Étape 3 — Conclure.**
La borne vaut $2e^{-8}$, et l'exposant $2n\varepsilon^2$ vaut $8$.

> **Conclusion.** On obtient $2n\varepsilon^2=\boxed{8}$.`,
    r`**Étape 1 — Étudier le membre de droite.**
La borne de Hoeffding est $2e^{-2n\varepsilon^2}$. Pour $\varepsilon>0$ fixé, $-2n\varepsilon^2\to-\infty$ quand $n\to+\infty$.

**Étape 2 — Utiliser la limite de l'exponentielle.**
Comme $\lim_{u\to-\infty}e^u=0$, on a $e^{-2n\varepsilon^2}\to0$ et donc $2e^{-2n\varepsilon^2}\to0$ quand $n\to+\infty$.

**Étape 3 — Conclure.**
Comme $0\le P(|F_n-p|\ge\varepsilon)\le2e^{-2n\varepsilon^2}$, le théorème des gendarmes donne $\lim_{n\to+\infty}P(|F_n-p|\ge\varepsilon)=0$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Écrire l'exposant.**
Après Markov, on obtient $P(S_n\ge a)\le e^{-ta+nt^2/8}$. L'exposant est $f(t)=-ta+\frac{nt^2}{8}$.

**Étape 2 — Annuler la dérivée.**
$f'(t)=-a+\frac{nt}{4}$. On résout $f'(t)=0$ : $\frac{nt}{4}=a$, soit $t=\frac{4a}{n}$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donne $f'(t)=-a+\frac{a}{4}<0$. La proposition B donne $f'(t)=-a+\frac{a}{2}<0$. La proposition C, $t=\frac{n}{4a}$, ne vérifie pas $f'(t)=0$ en général.

> **Conclusion.** La bonne réponse est la proposition D : « $t=\frac{4a}{n}$ ».`,
    r`**Étape 1 — Utiliser le choix optimal.**
L'exposant $f(t)=-ta+\frac{nt^2}{8}$ est minimal pour $t=\frac{4a}{n}$, valeur qui annule $f'(t)=-a+\frac{nt}{4}$.

**Étape 2 — Calculer pour $a=2$ et $n=8$.**
$t=\frac{4\times2}{8}=\frac{8}{8}=1$.

**Étape 3 — Vérifier.**
$f'(t)=-2+\frac{8t}{4}=-2+2t$, qui s'annule bien pour $t=1$. De plus $f(1)=-2+\frac{8}{8}=-1$, ce qui redonne l'exposant $-2a^2/n=-8/8=-1$.

> **Conclusion.** La valeur cherchée est $t=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.**
En remplaçant chaque $Y_i$ par $1-Y_i$, $S_n$ devient $-S_n$ et on obtient $P(S_n\le -a)\le e^{-2a^2/n}$ : A est vraie. Pour $a>0$, les événements $S_n\ge a$ et $S_n\le -a$ sont disjoints, donc $P(|S_n|\ge a)=P(S_n\ge a)+P(S_n\le -a)$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
En prenant $a=n\varepsilon$, on a $|S_n|\ge n\varepsilon\iff|F_n-p|\ge\varepsilon$ et $\frac{2a^2}{n}=2n\varepsilon^2$, d'où $P(|F_n-p|\ge\varepsilon)\le2e^{-2n\varepsilon^2}$ : C est vraie. La décroissance est exponentielle et non polynomiale : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En remplaçant chaque $Y_i$ par $1-Y_i$, on obtient $P(S_n\le -a)\le e^{-2a^2/n}$ », B : « $P(|S_n|\ge a)=P(S_n\ge a)+P(S_n\le -a)$ » et C : « En prenant $a=n\varepsilon$, on obtient $P(|F_n-p|\ge\varepsilon)\le2e^{-2n\varepsilon^2}$ ».`,
    r`**Étape 1 — Calculer l'exposant.**
Pour $n=100$ et $\varepsilon=0{,}1$, $2n\varepsilon^2=2\times100\times0{,}01=2$. La borne de Hoeffding vaut donc $2e^{-2}$.

**Étape 2 — Calculer la valeur numérique.**
On sait que $e\approx2{,}718$, donc $e^2\approx7{,}389$ et $e^{-2}=\frac{1}{e^2}\approx0{,}1353$. Ainsi $2e^{-2}\approx0{,}2707$.

**Étape 3 — Arrondir au centième.**
Le chiffre des millièmes est $0$, donc $0{,}2707$ s'arrondit à $0{,}27$ au centième.

> **Conclusion.** La borne vaut environ $\boxed{0{,}27}$.`,
    r`**Étape 1 — Comparer les deux bornes.**
Tchebychev donne une majoration en $\frac{1}{4n\varepsilon^2}$, qui décroît comme $\frac{1}{n}$. Hoeffding donne $2e^{-2n\varepsilon^2}$, qui décroît exponentiellement en $n$.

**Étape 2 — Conclure.**
Pour $n\varepsilon^2$ assez grand, l'exponentielle $e^{-2n\varepsilon^2}$ devient bien plus petite que $\frac{1}{4n\varepsilon^2}$ : la décroissance est donc exponentielle. La réponse est « exponentielle ».

> **Conclusion.** La réponse est « exponentielle ».`,
    r`**Étape 1 — Calculer l'exposant.**
Pour $n=100$ et $\varepsilon=0{,}2$, $2n\varepsilon^2=2\times100\times0{,}04=8$. La borne de Hoeffding est donc $2e^{-8}$.

**Étape 2 — Estimer la valeur.**
$e^{-8}\approx0{,}000335$, donc $2e^{-8}\approx0{,}00067$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
$2e^{-4}\approx0{,}0366$ correspondrait à $2n\varepsilon^2=4$. $e^{-8}\approx0{,}00034$ oublie le facteur $2$. $2e^{-2}\approx0{,}2707$ correspondrait à $2n\varepsilon^2=2$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2e^{-8}\approx0{,}00067$ ».`,
    r`**Étape 1 — Écrire l'inéquation.**
On veut $2e^{-2n\varepsilon^2}\le0{,}05$ avec $\varepsilon=0{,}1$, soit $2e^{-0{,}02n}\le0{,}05$, ou encore $e^{-0{,}02n}\le0{,}025$.

**Étape 2 — Passer au logarithme.**
Comme $\ln$ est croissante, $-0{,}02n\le\ln(0{,}025)$, soit $n\ge\frac{-\ln(0{,}025)}{0{,}02}$. Or $\ln(0{,}025)\approx-3{,}689$, donc $n\ge\frac{3{,}689}{0{,}02}\approx184{,}4$.

**Étape 3 — Vérifier.**
Le plus petit entier est $n=185$. Pour $n=185$, $2e^{-3{,}7}\approx0{,}0494\le0{,}05$. Pour $n=184$, $2e^{-3{,}68}\approx0{,}0504>0{,}05$.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{185}$.`,
    r`**Étape 1 — Vérifier A et B.**
L'indépendance des $Y_i$ permet de factoriser l'espérance du produit : $E(e^{tS_n})=\prod_{i=1}^{n}E(e^{t(Y_i-p)})$ : A est vraie. Pour $Y_i\sim\mathcal B(p)$, $E(e^{t(Y_i-p)})=(1-p)e^{-pt}+pe^{(1-p)t}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Markov appliqué à $e^{tS_n}>0$ avec le seuil $e^{ta}$ donne $P(S_n\ge a)\le e^{-ta}E(e^{tS_n})$ : C est vraie. Le choix optimal est $t=\frac{4a}{n}$ et non $\frac{n}{4a}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'indépendance des $Y_i$ permet d'écrire $E(e^{tS_n})=\prod_{i=1}^{n}E(e^{t(Y_i-p)})$ », B : « On a $E(e^{t(Y_i-p)})=(1-p)e^{-pt}+pe^{(1-p)t}$ » et C : « L'inégalité de Markov appliquée à $e^{tS_n}$ donne $P(S_n\ge a)\le e^{-ta}E(e^{tS_n})$ ».`,
    r`**Étape 1 — Calculer les deux bornes.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$ : Tchebychev donne $\frac{1}{4\times100\times0{,}01}=0{,}25$ ; Hoeffding donne $2e^{-2}\approx0{,}2707$.

**Étape 2 — Calculer la différence.**
$2e^{-2}-0{,}25\approx0{,}2707-0{,}25=0{,}0207$.

**Étape 3 — Arrondir au centième.**
$0{,}0207$ s'arrondit à $0{,}02$ au centième. Ici, c'est donc Tchebychev qui donne la borne la plus petite.

> **Conclusion.** La différence arrondie au centième vaut $\boxed{0{,}02}$.`,
    r`**Étape 1 — Identifier la variable.**
Dans la démonstration, on considère $e^{tS_n}>0$ et le seuil $e^{ta}$ pour $a>0$ et $t>0$.

**Étape 2 — Appliquer l'inégalité.**
L'inégalité de Markov à la variable positive $e^{tS_n}$ donne $P(e^{tS_n}\ge e^{ta})\le\frac{E(e^{tS_n})}{e^{ta}}=e^{-ta}E(e^{tS_n})$, c'est-à-dire $P(S_n\ge a)\le e^{-ta}E(e^{tS_n})$.

**Étape 3 — Conclure.**
L'inégalité utilisée est donc l'inégalité de Markov. La réponse est « Markov ».

> **Conclusion.** La réponse est « Markov ».`,
  ],
  "tle-probabilites-p10-s15": [
    r`**Étape 1 — Appliquer la borne de Tchebychev.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, la borne universelle est $\frac{1}{4n\varepsilon^2}=\frac{1}{4\times100\times0{,}01}=\frac{1}{4}=0{,}25$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
$0{,}05$ est la valeur de $\varepsilon$, pas la borne. $0{,}0625$ est la borne obtenue pour $\varepsilon=0{,}2$. $0{,}2707$ est la borne de Hoeffding $2e^{-2}$, pas celle de Tchebychev.

**Étape 3 — Vérifier.**
$4\times100\times0{,}01=4$ et $\frac14=0{,}25$. La borne de Tchebychev vaut bien $0{,}25$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}25$ ».`,
    r`**Étape 1 — Écrire la borne.**
La borne de Tchebychev est $\frac{1}{4n\varepsilon^2}$.

**Étape 2 — Calculer.**
Pour $n=100$ et $\varepsilon=0{,}2$, $\varepsilon^2=0{,}04$, donc $\frac{1}{4\times100\times0{,}04}=\frac{1}{16}=0{,}0625$.

**Étape 3 — Vérifier.**
$4\times100\times0{,}04=16$ et $\frac{1}{16}=0{,}0625$. On peut aussi écrire $\frac{1}{4n\varepsilon^2}=\frac{1}{4\times100\times0{,}2^2}=\frac{1}{16}$. Le résultat est confirmé.

> **Conclusion.** La borne de Tchebychev vaut $\boxed{0{,}0625}$.`,
    r`**Étape 1 — Appliquer la borne de Hoeffding.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, on a $2n\varepsilon^2=2\times100\times0{,}01=2$, donc la borne vaut $2e^{-2}\approx0{,}2707$. C'est la proposition C.

**Étape 2 — Éliminer les autres propositions.**
$e^{-2}\approx0{,}1353$ oublie le facteur $2$. $2e^{-1}\approx0{,}7358$ correspondrait à $2n\varepsilon^2=1$. $2e^{-8}\approx0{,}00067$ correspond à $\varepsilon=0{,}2$. Seule la proposition C convient.

**Étape 3 — Vérifier.**
$e^{-2}\approx0{,}1353$ et $2\times0{,}1353=0{,}2707$. La borne est bien $2e^{-2}$.

> **Conclusion.** La bonne réponse est la proposition C : « $2e^{-2}\approx0{,}2707$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, Tchebychev donne $\frac{1}{4\times100\times0{,}01}=0{,}25$ : A est vraie. Hoeffding donne $2e^{-2}\approx0{,}2707$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
La valeur exacte, donnée par la loi binomiale, est $P(|X_n-50|\ge10)=2P(X_n\ge60)\approx0{,}0569$ : C est vraie. Comme $0{,}0569<0{,}25$, la valeur exacte est inférieure et non supérieure à la borne de Tchebychev : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La borne de Tchebychev vaut $0{,}25$ », B : « La borne de Hoeffding vaut $2e^{-2}\approx0{,}2707$ » et C : « La valeur exacte vaut environ $0{,}0569$ ».`,
    r`**Étape 1 — Identifier la loi de $X$.**
$X\sim\mathcal B(4\,;\,0{,}5)$, donc $E(X)=np=2$. L'événement $|X-2|\ge2$ signifie $X=0$ ou $X=4$.

**Étape 2 — Calculer les probabilités.**
$P(X=0)=\binom40(0{,}5)^0(0{,}5)^4=\frac{1}{16}$ et $P(X=4)=\binom44(0{,}5)^4(0{,}5)^0=\frac{1}{16}$.

**Étape 3 — Additionner.**
$P(|X-2|\ge2)=\frac{1}{16}+\frac{1}{16}=\frac{2}{16}=\frac18=0{,}125$.

> **Conclusion.** La probabilité exacte vaut $\boxed{0{,}125}$.`,
    r`**Étape 1 — Calculer les deux bornes.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$ : Tchebychev donne $\frac{1}{4\times100\times0{,}04}=\frac{1}{16}=0{,}0625$ ; Hoeffding donne $2e^{-2\times100\times0{,}04}=2e^{-8}\approx0{,}00067$.

**Étape 2 — Comparer.**
Comme $0{,}00067<0{,}0625$, la borne de Hoeffding est la plus petite. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donne la borne de Tchebychev, qui est la plus grande. La proposition C est fausse car les deux bornes ne sont pas égales. La proposition D donne $2e^{-2}$, valeur qui correspond à $\varepsilon=0{,}1$ et non à $\varepsilon=0{,}2$.

> **Conclusion.** La bonne réponse est la proposition B : « La borne de Hoeffding, qui vaut $2e^{-8}\approx0{,}00067$ ».`,
    r`**Étape 1 — Utiliser la symétrie de la loi binomiale.**
Pour $n=100$ et $p=0{,}5$, $X_n$ et $100-X_n$ ont la même loi, donc $P(X_n\ge70)=P(X_n\le30)$ et $P(|X_n-50|\ge20)=2P(X_n\ge70)$.

**Étape 2 — Isoler $P(X_n\ge70)$.**
On a $2P(X_n\ge70)\approx0{,}0000785$, donc $P(X_n\ge70)\approx0{,}00003925$.

**Étape 3 — Multiplier par $10^5$.**
$P(X_n\ge70)\times10^5\approx0{,}00003925\times10^5=3{,}925$, qui s'arrondit à $3{,}93$ au centième.

> **Conclusion.** On obtient $P(X_n\ge70)\times10^5\approx\boxed{3{,}93}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, Tchebychev donne $\frac{1}{4\times100\times0{,}04}=0{,}0625$ : A est vraie. Hoeffding donne $2e^{-8}\approx0{,}00067$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
La valeur exacte est $P(|X_n-50|\ge20)=2P(X_n\ge70)\approx0{,}0000785$ : C est vraie. Comme $0{,}0625>0{,}00067$, la borne de Tchebychev est plus grande que celle de Hoeffding : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La borne de Tchebychev vaut $0{,}0625$ », B : « La borne de Hoeffding vaut $2e^{-8}\approx0{,}00067$ » et C : « La valeur exacte vaut environ $0{,}0000785$ ».`,
    r`**Étape 1 — Identifier les données.**
On a $n=100$ et $\varepsilon=0{,}2$, donc $\varepsilon^2=0{,}04$.

**Étape 2 — Calculer.**
$n\varepsilon^2=100\times0{,}04=4$.

**Étape 3 — Interpréter.**
C'est la valeur $n\varepsilon^2=4$ citée dans le cours : elle est assez grande pour que la borne de Hoeffding $2e^{-8}$ devienne très petite. On vérifie que $\varepsilon=0{,}2$ donne bien $\varepsilon^2=0{,}04$ et que $100\times0{,}04=4$.

> **Conclusion.** On obtient $n\varepsilon^2=\boxed{4}$.`,
    r`**Étape 1 — Calculer les deux bornes.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$ : Tchebychev donne $0{,}25$ et Hoeffding donne $2e^{-2}\approx0{,}2707$.

**Étape 2 — Comparer.**
Comme $0{,}25<0{,}2707$, la borne de Tchebychev est plus petite que celle de Hoeffding. L'écart est faible, environ $0{,}02$, mais il est bien réel.

**Étape 3 — Conclure.**
Pour $\varepsilon=0{,}1$, c'est donc Tchebychev qui donne la borne la plus petite. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer les deux bornes.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$ : Tchebychev donne $0{,}0625$ et Hoeffding donne $2e^{-8}\approx0{,}00067$.

**Étape 2 — Calculer le rapport.**
$\frac{0{,}0625}{0{,}00067}\approx93{,}3$. La borne de Hoeffding est donc environ $93$ fois plus petite que celle de Tchebychev, soit environ $100$ fois. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
$2$ et $10$ sont très loin du rapport $93$. $1000$ est trop grand. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $100$ ».`,
    r`**Étape 1 — Écrire le quotient.**
Le quotient est $\frac{0{,}0625}{2e^{-8}}=0{,}0625\times\frac{e^8}{2}=\frac{e^8}{32}$.

**Étape 2 — Calculer.**
$e^8\approx2\,980{,}958$, donc $\frac{e^8}{32}\approx93{,}155$.

**Étape 3 — Arrondir.**
$93{,}155$ s'arrondit à $93$ à l'unité. La borne de Hoeffding est environ $93$ fois plus petite que celle de Tchebychev.

> **Conclusion.** Le quotient arrondi à l'unité vaut $\boxed{93}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}1$, la valeur exacte vaut $0{,}0569$, la borne de Tchebychev $0{,}25$ et celle de Hoeffding $0{,}2707$. On a bien $0{,}0569<0{,}25$ et $0{,}0569<0{,}2707$ : A et B sont vraies.

**Étape 2 — Vérifier C et éliminer D.**
Comme $0{,}25<0{,}2707$, la borne de Tchebychev est plus fine que celle de Hoeffding pour $\varepsilon=0{,}1$ : C est vraie. La proposition D affirme le contraire : elle est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La valeur exacte $0{,}0569$ est inférieure à la borne de Tchebychev $0{,}25$ », B : « La valeur exacte $0{,}0569$ est inférieure à la borne de Hoeffding $0{,}2707$ » et C : « Pour $\varepsilon=0{,}1$, la borne de Tchebychev est plus fine que celle de Hoeffding ».`,
    r`**Étape 1 — Écrire le quotient.**
La borne de Tchebychev vaut $0{,}25$ et la valeur exacte vaut $0{,}0569$. Le quotient est $\frac{0{,}25}{0{,}0569}$.

**Étape 2 — Calculer.**
$\frac{0{,}25}{0{,}0569}\approx4{,}3937$.

**Étape 3 — Arrondir au dixième.**
$4{,}3937$ s'arrondit à $4{,}4$ au dixième. La borne de Tchebychev est environ $4{,}4$ fois plus grande que la valeur exacte.

> **Conclusion.** Le quotient arrondi au dixième vaut $\boxed{4{,}4}$.`,
    r`**Étape 1 — Calculer les deux bornes.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$ : Tchebychev donne $0{,}0625$ et Hoeffding donne $2e^{-8}\approx0{,}00067$.

**Étape 2 — Comparer.**
Comme $0{,}00067<0{,}0625$, la borne de Hoeffding est la plus fine. Le quotient $\frac{0{,}0625}{0{,}00067}\approx93$ montre que Hoeffding est environ $93$ fois plus petite que Tchebychev. La réponse est « Hoeffding ».

> **Conclusion.** La réponse est « Hoeffding ».`,
    r`**Étape 1 — Étudier la borne de Tchebychev.**
$\frac{1}{4n\varepsilon^2}$ diminue quand $\varepsilon$ augmente : pour $\varepsilon=0{,}1$ elle vaut $0{,}25$, pour $\varepsilon=0{,}2$ elle vaut $0{,}0625$.

**Étape 2 — Étudier la borne de Hoeffding.**
$2e^{-2n\varepsilon^2}$ diminue aussi quand $\varepsilon$ augmente : pour $\varepsilon=0{,}1$ elle vaut $2e^{-2}\approx0{,}2707$, pour $\varepsilon=0{,}2$ elle vaut $2e^{-8}\approx0{,}00067$.

**Étape 3 — Comparer les deux bornes.**
Pour $\varepsilon=0{,}1$, Tchebychev ($0{,}25$) est légèrement plus fine que Hoeffding ($0{,}2707$). Pour $\varepsilon=0{,}2$, Hoeffding ($0{,}00067$) est environ $93$ fois plus petite que Tchebychev ($0{,}0625$). Les deux bornes diminuent, et Hoeffding devient beaucoup plus petite : c'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Les deux bornes diminuent, et Hoeffding devient beaucoup plus petite que Tchebychev ».`,
    r`**Étape 1 — Calculer les bornes pour chaque valeur.**
Pour $n=100$ et $p=0{,}5$ : à $\varepsilon=0{,}05$, Tchebychev donne $1$ et Hoeffding $2e^{-0{,}5}\approx1{,}213$ ; à $\varepsilon=0{,}1$, $0{,}25$ contre $0{,}2707$ ; à $\varepsilon=0{,}15$, Tchebychev donne $\frac{1}{4\times100\times0{,}0225}=\frac{1}{9}\approx0{,}1111$ et Hoeffding $2e^{-4{,}5}\approx0{,}0222$.

**Étape 2 — Repérer le premier basculement.**
Pour $\varepsilon=0{,}05$ et $\varepsilon=0{,}1$, Hoeffding est encore plus grande que Tchebychev. Pour $\varepsilon=0{,}15$, Hoeffding ($0{,}0222$) devient plus petite que Tchebychev ($0{,}1111$).

**Étape 3 — Conclure.**
La première valeur de la liste pour laquelle Hoeffding est plus fine est $\varepsilon=0{,}15$.

> **Conclusion.** La valeur cherchée est $\varepsilon=\boxed{0{,}15}$.`,
    r`**Étape 1 — Vérifier A et B.**
L'inégalité de Markov s'applique à une variable aléatoire positive : A est vraie. La borne de Tchebychev $\frac{1}{4n\varepsilon^2}$ décroît comme $\frac{1}{n}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
La borne de Hoeffding $2e^{-2n\varepsilon^2}$ décroît exponentiellement en $n$ : C est vraie. Les inégalités de concentration donnent des majorations, pas la valeur exacte d'une probabilité : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'inégalité de Markov s'applique à une variable positive », B : « L'inégalité de Bienaymé–Tchebychev décroît comme $\frac{1}{n}$ en fonction de $n$ » et C : « L'inégalité de Hoeffding décroît exponentiellement en $n$ ».`,
    r`**Étape 1 — Écrire le rapport.**
La borne de Hoeffding vaut $0{,}00067$ et la valeur exacte vaut $0{,}0000785$. Le rapport est $\frac{0{,}00067}{0{,}0000785}$.

**Étape 2 — Calculer.**
$\frac{0{,}00067}{0{,}0000785}\approx8{,}535$.

**Étape 3 — Arrondir.**
$8{,}535$ s'arrondit à $9$ à l'unité. La borne de Hoeffding est environ $9$ fois plus grande que la valeur exacte.

> **Conclusion.** Le rapport arrondi à l'unité vaut $\boxed{9}$.`,
    r`**Étape 1 — Comparer les deux nombres.**
Pour $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$, la valeur exacte vaut environ $0{,}0000785$ et la borne de Hoeffding vaut $2e^{-8}\approx0{,}00067$.

**Étape 2 — Conclure.**
La valeur exacte $0{,}0000785$ est de l'ordre de $7{,}85\times10^{-5}$, tandis que la borne de Hoeffding $0{,}00067$ est de l'ordre de $6{,}7\times10^{-4}$. Comme $0{,}0000785<0{,}00067$, la valeur exacte est inférieure à la borne de Hoeffding. La réponse est « inférieure ».

> **Conclusion.** La réponse est « inférieure ».`,
  ],
  "tle-probabilites-p10-s21": [
    r`**Étape 1 — Rappeler ce qu'est un échantillon aléatoire.**
Un échantillon aléatoire est obtenu par tirage au sort dans la population : chaque individu a une chance connue d'être prélevé. C'est cette propriété qui permet de généraliser les résultats observés à toute la population.

**Étape 2 — Écarter les échantillons biaisés.**
Un échantillon de convenance, un échantillon de volontaires ou un échantillon choisi par le sondeur sont exposés à un biais de sélection : la fréquence observée peut être très éloignée de la proportion réelle $p$, et l'intervalle de confiance ne corrige pas ce biais.

**Étape 3 — Conclure.**
Seul un échantillon aléatoire autorise une inférence valide vers la population et l'emploi des formules d'intervalle de confiance. Les propositions A, C et D sont donc éliminées.

> **Conclusion.** La bonne réponse est la proposition B : « Un échantillon aléatoire. ».`,
    r`**Étape 1 — Identifier les données.**
Sur $n=200$ simulations, on a observé $X=50$ succès. La fréquence observée est le quotient du nombre de succès par le nombre total de répétitions.

**Étape 2 — Calculer.**
$$f=\frac{X}{n}=\frac{50}{200}=0{,}25.$$

**Étape 3 — Interpréter.**
La fréquence simulée vaut $0{,}25$, soit $25\,\%$ de succès. Si la simulation est fiable et le nombre de répétitions assez grand, cette valeur approche la probabilité théorique $p$ de l'expérience simulée.

> **Conclusion.** La fréquence observée vaut $\boxed{0.25}$.`,
    r`**Étape 1 — Rappeler la loi des grands nombres.**
Lorsque l'on répète $n$ fois une expérience de Bernoulli de paramètre $p$, la fréquence observée $F_n=\frac{X_n}{n}$ prend des valeurs qui se concentrent autour de $p$ quand $n$ augmente : c'est la loi des grands nombres.

**Étape 2 — Relier simulation et probabilité.**
Dans une simulation, on reproduit un grand nombre de fois le modèle choisi. La fréquence simulée $F_n$ est une approximation de la probabilité théorique $p$, avec une incertitude qui diminue comme $\frac{1}{\sqrt n}$.

**Étape 3 — Conclure.**
La fréquence observée $F_n$ se rapproche bien de $p$ lorsque $n$ augmente : la réponse est « oui ». C'est le principe même des méthodes de simulation.

> **Conclusion.** D'après la loi des grands nombres, $F_n$ se rapproche de $p$ quand $n$ augmente : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Une simulation doit d'abord reposer sur un modèle probabiliste qui décrit l'expérience (par exemple une expérience de Bernoulli de paramètre $p$) : A est vraie.

**Étape 2 — Justifier B et C.**
B : une seule répétition ne permet pas d'estimer une probabilité ; il faut simuler un grand nombre de répétitions pour que la fréquence observée $F_n$ se stabilise. B est vraie. C : on compare ensuite la fréquence simulée à la probabilité théorique $p$ ou à un intervalle de fluctuation $\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$ pour juger de la compatibilité. C est vraie.

**Étape 3 — Réfuter D.**
Conclure à partir d'une seule répétition, sans modèle, n'a aucun sens probabiliste : le hasard d'un seul essai ne renseigne pas sur une probabilité. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Choisir un modèle probabiliste adapté à l'expérience. », B : « Répéter l'expérience simulée un grand nombre de fois. » et C : « Comparer la fréquence simulée à la probabilité théorique ou à un intervalle de fluctuation. ».`,
    r`**Étape 1 — Écrire le rayon.**
Le rayon de l'intervalle de confiance au niveau $95\,\%$ du programme est $r=\frac{1}{\sqrt n}$. Ici $n=1024$.

**Étape 2 — Calculer la racine carrée.**
On a $\sqrt{1024}=32$, puisque $32^2=1024$.

**Étape 3 — Calculer le rayon.**
Donc $r=\frac{1}{32}=0{,}03125$. L'intervalle de confiance est $[f-0{,}03125\,;\,f+0{,}03125]$ et sa longueur vaut $0{,}0625$, indépendamment de la fréquence observée $f$.

> **Conclusion.** Le rayon vaut $\boxed{0.03125}$.`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=400$, le rayon de l'intervalle de confiance du programme vaut $\frac{1}{\sqrt{400}}=\frac{1}{20}=0{,}05$.

**Étape 2 — Calculer les bornes.**
La borne inférieure vaut $0{,}62-0{,}05=0{,}57$ et la borne supérieure vaut $0{,}62+0{,}05=0{,}67$. L'intervalle est donc $[0{,}57\,;\,0{,}67]$.

**Étape 3 — Éliminer les distracteurs.**
B correspond à un rayon de $0{,}10$, C à un rayon de $0{,}01$, D à un rayon de $0{,}02$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[0{,}57\,;\,0{,}67\right]$ ».`,
    r`**Étape 1 — Identifier les données.**
On a réalisé $n=500$ simulations et observé $X=80$ succès. La fréquence observée est $f=\frac{X}{n}$.

**Étape 2 — Calculer.**
$$f=\frac{80}{500}=\frac{16}{100}=0{,}16.$$

**Étape 3 — Interpréter.**
La fréquence simulée vaut $0{,}16$, soit $16\,\%$ de succès. On peut comparer cette valeur à la probabilité théorique $p$ du modèle simulé pour vérifier sa cohérence.

> **Conclusion.** La fréquence observée vaut $\boxed{0.16}$.`,
    r`**Étape 1 — Calculer le rayon de l'intervalle de fluctuation.**
Pour $n=1000$, on a $\sqrt{1000}\approx31{,}62$, donc $\frac{1}{\sqrt n}\approx0{,}0316$. L'intervalle de fluctuation du programme est $\left[0{,}3-0{,}0316\,;\,0{,}3+0{,}0316\right]$, soit environ $[0{,}2684\,;\,0{,}3316]$.

**Étape 2 — Comparer la fréquence observée.**
La fréquence observée vaut $f=0{,}48$. Or $0{,}48>0{,}3316$ : elle se situe très au-dessus de la borne supérieure de l'intervalle de fluctuation.

**Étape 3 — Conclure.**
La fréquence observée n'appartient pas à l'intervalle de fluctuation : la réponse est « non ». Le modèle $p=0{,}3$ est donc incompatible avec cette simulation, qui suggère soit une probabilité différente, soit une simulation mal paramétrée.

> **Conclusion.** Puisque $0{,}48\notin[0{,}2684\,;\,0{,}3316]$, la réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Un échantillon est une réalisation du hasard : deux échantillons de même taille $n$ prélevés dans la même population peuvent donner des fréquences observées différentes. La fréquence $F_n=\frac{X_n}{n}$ est donc une variable aléatoire qui varie d'un échantillon à l'autre : A est vraie. Dans le modèle de tirages indépendants, son espérance vaut $E(F_n)=p$ : ses valeurs se répartissent donc autour de $p$ : B est vraie.

**Étape 2 — Réfuter C.**
La fréquence observée n'est pas toujours exactement égale à $p$ : elle fluctue autour de $p$ avec une dispersion mesurée par l'écart type $\sqrt{\frac{p(1-p)}{n}}$. C est fausse.

**Étape 3 — Justifier D.**
Comme $\sqrt{\frac{p(1-p)}{n}}=\frac{\sqrt{p(1-p)}}{\sqrt n}$, l'écart type diminue lorsque $n$ augmente : les fréquences se concentrent davantage autour de $p$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La fréquence observée $F_n$ varie d'un échantillon à l'autre. », B : « La fréquence observée $F_n$ prend ses valeurs autour de $p$. » et D : « L'écart type de $F_n$ diminue lorsque la taille $n$ augmente. ».`,
    r`**Étape 1 — Poser l'inégalité.**
On veut $\frac{1}{\sqrt n}\le0{,}01$. Comme les deux membres sont positifs, cette inégalité équivaut à $\sqrt n\ge\frac{1}{0{,}01}=100$.

**Étape 2 — Élever au carré.**
Comme $n>0$, on obtient $n\ge100^2=10\,000$.

**Étape 3 — Vérifier.**
Pour $n=10\,000$, le rayon vaut $\frac{1}{\sqrt{10\,000}}=\frac{1}{100}=0{,}01$, ce qui vérifie l'inégalité. Pour $n=9999$, le rayon serait légèrement supérieur à $0{,}01$. La plus petite taille est donc $10\,000$.

> **Conclusion.** La plus petite taille est $n=\boxed{10000}$.`,
    r`**Étape 1 — Poser l'inégalité.**
Le sondeur veut $\frac{1}{\sqrt n}\le0{,}03$. Comme $\sqrt n>0$, cela équivaut à $\sqrt n\ge\frac{1}{0{,}03}=\frac{100}{3}\approx33{,}333$.

**Étape 2 — Élever au carré.**
On obtient $n\ge\left(\frac{100}{3}\right)^2=\frac{10\,000}{9}\approx1111{,}11$. La plus petite valeur entière de $n$ qui convient est donc $1112$.

**Étape 3 — Vérifier et éliminer.**
Pour $n=1111$, $\sqrt{1111}\approx33{,}332$ et $\frac{1}{\sqrt{1111}}\approx0{,}030001>0{,}03$ : $1111$ ne convient pas tout à fait. Pour $n=1112$, le rayon vaut environ $0{,}02999\le0{,}03$. Les valeurs $1000$ et $2500$ ne sont donc pas la taille minimale. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $n=1112$ ».`,
    r`**Étape 1 — Calculer la borne supérieure.**
Pour $n=2500$, on a $\sqrt n=50$, donc $\frac{1}{\sqrt n}=\frac{1}{50}=0{,}02$. La borne supérieure de l'intervalle de fluctuation est $p+\frac{1}{\sqrt n}=0{,}6+0{,}02=0{,}62$.

**Étape 2 — Traduire la condition sur $X_n$.**
On veut $F_n=\frac{X_n}{2500}>0{,}62$, ce qui équivaut à $X_n>2500\times0{,}62=1550$.

**Étape 3 — Conclure.**
Comme $X_n$ est un entier, la plus petite valeur qui vérifie $X_n>1550$ est $X_n=1551$. Pour $X_n=1550$, la fréquence vaudrait exactement $0{,}62$, qui n'est pas strictement supérieure à la borne.

> **Conclusion.** La plus petite valeur est $X_n=\boxed{1551}$.`,
    r`**Étape 1 — Justifier A et B.**
Un échantillon de volontaires n'est pas tiré au sort : les personnes qui se proposent peuvent différer systématiquement du reste de la population, donc l'échantillon peut être biaisé : A est vraie. De même, interroger seulement les personnes faciles à joindre exclut une partie de la population et expose à un biais de sélection : B est vraie.

**Étape 2 — Réfuter C.**
Un intervalle de confiance mesure l'incertitude due au hasard du tirage ; il ne corrige pas un biais de sélection, qui provient de la façon dont l'échantillon a été constitué. C est fausse.

**Étape 3 — Justifier D.**
La formule $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ suppose un échantillon aléatoire (ou des tirages indépendants) pour avoir un sens probabiliste : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Un échantillon de volontaires peut être biaisé. », B : « Interroger seulement les personnes faciles à joindre expose à un biais de sélection. » et D : « Un échantillon aléatoire est nécessaire pour appliquer la formule de l'intervalle de confiance. ».`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=10\,000$, on a $\sqrt n=100$, donc $\frac{1}{\sqrt n}=\frac{1}{100}=0{,}01$. L'intervalle de fluctuation est $\left[0{,}5-0{,}01\,;\,0{,}5+0{,}01\right]=[0{,}49\,;\,0{,}51]$.

**Étape 2 — Comparer la fréquence observée.**
La fréquence observée vaut $f=0{,}512$. Or $0{,}512>0{,}51$ : elle sort de l'intervalle de fluctuation, juste au-dessus de la borne supérieure.

**Étape 3 — Conclure.**
La fréquence observée n'appartient pas à l'intervalle de fluctuation : la réponse est « non ». La pièce simulée s'écarte un peu plus que prévu du modèle équilibré, ce qui peut arriver mais reste ici en dehors du seuil retenu.

> **Conclusion.** Puisque $0{,}512\notin[0{,}49\,;\,0{,}51]$, la réponse est « non ».`,
    r`**Étape 1 — Identifier le rayon.**
L'intervalle de confiance $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ est centré en $f=0{,}40$. Sa borne supérieure vaut $0{,}42$, donc son rayon vaut $0{,}42-0{,}40=0{,}02$.

**Étape 2 — Résoudre l'équation.**
On a donc $\frac{1}{\sqrt n}=0{,}02$, soit $\sqrt n=\frac{1}{0{,}02}=50$, puis $n=50^2=2500$.

**Étape 3 — Vérifier.**
Pour $n=2500$, le rayon vaut $\frac{1}{\sqrt{2500}}=\frac{1}{50}=0{,}02$ et l'intervalle est bien $[0{,}40-0{,}02\,;\,0{,}40+0{,}02]=[0{,}38\,;\,0{,}42]$. La valeur trouvée est cohérente.

> **Conclusion.** La taille de l'échantillon simulé est $n=\boxed{2500}$.`,
    r`**Étape 1 — Écrire la relation entre rayon et taille.**
Le rayon est $r=\frac{1}{\sqrt n}$. Pour $n=1000$, il vaut $r=\frac{1}{\sqrt{1000}}$. On veut un nouveau rayon $r'=\frac{r}{2}=\frac{1}{2\sqrt{1000}}$.

**Étape 2 — Résoudre.**
On cherche $n'$ tel que $\frac{1}{\sqrt{n'}}=\frac{1}{2\sqrt{1000}}$, donc $\sqrt{n'}=2\sqrt{1000}$, ce qui donne $n'=4\times1000=4000$.

**Étape 3 — Vérifier et éliminer.**
Pour $n'=4000$, le rayon vaut $\frac{1}{\sqrt{4000}}=\frac{1}{2\sqrt{1000}}$, soit exactement la moitié du rayon initial. $2000$ ne divise le rayon que par $\sqrt2$, $8000$ le divise par $2\sqrt2$, $10\,000$ par $\sqrt{10}$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $n'=4000$ ».`,
    r`**Étape 1 — Poser l'inégalité.**
On veut $\frac{1}{\sqrt n}\le0{,}005$. Comme les deux membres sont positifs, cela équivaut à $\sqrt n\ge\frac{1}{0{,}005}=200$.

**Étape 2 — Élever au carré.**
On obtient $n\ge200^2=40\,000$.

**Étape 3 — Vérifier.**
Pour $n=40\,000$, $\sqrt n=200$ et le rayon vaut $\frac{1}{200}=0{,}005$, ce qui convient. Toute taille inférieure donnerait un rayon strictement supérieur à $0{,}005$. La plus petite taille est donc $40\,000$.

> **Conclusion.** La plus petite taille est $n=\boxed{40000}$.`,
    r`**Étape 1 — Justifier A.**
La probabilité théorique d'obtenir un six avec un dé équilibré est $p=\frac16\approx0{,}1667$. La fréquence observée $f=0{,}1712$ en est proche : A est vraie.

**Étape 2 — Justifier B.**
Pour $n=10\,000$, $\frac{1}{\sqrt n}=\frac{1}{100}=0{,}01$. L'intervalle de fluctuation du programme est donc $\left[\frac16-0{,}01\,;\,\frac16+0{,}01\right]\approx[0{,}1567\,;\,0{,}1767]$. Comme $0{,}1712$ appartient à cet intervalle, B est vraie.

**Étape 3 — Réfuter C et D.**
Une fréquence simulée proche de $p$ ne permet pas de conclure avec certitude que le dé est truqué ; elle est au contraire compatible avec un dé équilibré. C est fausse. La fréquence simulée $0{,}1712$ n'est pas exactement égale à $\frac16\approx0{,}1667$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La fréquence observée $f$ est proche de la probabilité théorique $p=\frac16\approx0{,}1667$. » et B : « La fréquence $f$ appartient à l'intervalle de fluctuation $\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$. ».`,
    r`**Étape 1 — Calculer le rayon de l'intervalle de confiance.**
Pour $n=2500$, on a $\sqrt n=50$, donc $\frac{1}{\sqrt n}=\frac{1}{50}=0{,}02$. L'intervalle de confiance est $\left[0{,}548-0{,}02\,;\,0{,}548+0{,}02\right]=[0{,}528\,;\,0{,}568]$.

**Étape 2 — Tester l'appartenance de $p$.**
La proportion théorique vaut $p=0{,}5$. Or $0{,}5<0{,}528$ : $p$ n'appartient pas à l'intervalle de confiance construit à partir de la fréquence observée.

**Étape 3 — Conclure.**
La proportion $p$ n'appartient pas à l'intervalle de confiance : la réponse est « non ». La fréquence simulée $0{,}548$ s'écarte trop de $0{,}5$ pour être compatible avec le modèle au niveau de confiance retenu.

> **Conclusion.** Puisque $0{,}5\notin[0{,}528\,;\,0{,}568]$, la réponse est « non ».`,
    r`**Étape 1 — Calculer la nouvelle taille nécessaire.**
Pour diviser le rayon $\frac{1}{\sqrt n}$ par $2$, il faut multiplier la taille de l'échantillon par $4$. À partir de $n=2500$, la nouvelle taille est donc $n'=4\times2500=10\,000$.

**Étape 2 — Calculer le nombre de personnes supplémentaires.**
Le nombre de personnes à interroger en plus est la différence $n'-n=10\,000-2500=7500$.

**Étape 3 — Vérifier et éliminer.**
Avec $n=2500$, le rayon vaut $\frac{1}{50}=0{,}02$. Avec $n'=10\,000$, il vaut $\frac{1}{100}=0{,}01$, qui est bien la moitié. Répondre $2500$ ou $5000$ ne donnerait pas la nouvelle taille totale, et $10\,000$ est la taille totale et non le nombre supplémentaire. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $7500$ ».`,
  ],
  "tle-probabilites-p10-s22": [
    r`**Étape 1 — Rappeler la définition d'une population.**
Une population est l'ensemble des individus sur lesquels porte l'étude d'un caractère. Cet ensemble peut être fini (les élèves d'un lycée) ou infini (les résultats de lancers d'une pièce).

**Étape 2 — Identifier la proposition exacte.**
La proposition A reprend cette définition : la population est un ensemble fini ou infini d'individus sur lesquels on étudie un caractère à deux modalités, succès ou échec.

**Étape 3 — Éliminer les distracteurs.**
B confond population et échantillon et impose à tort que la population soit finie. C décrit des échantillons successifs et non la population. D désigne le nombre de succès observés $X_n$, qui est une statistique de l'échantillon. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Un ensemble fini ou infini d'individus sur lesquels on étudie un caractère. ».`,
    r`**Étape 1 — Identifier les données.**
La population compte $N=200$ individus et $K=50$ d'entre eux présentent le caractère étudié, appelé succès. La proportion de succès dans la population est le quotient du nombre de succès par la taille de la population.

**Étape 2 — Calculer.**
$$p=\frac{K}{N}=\frac{50}{200}=0{,}25.$$

**Étape 3 — Interpréter.**
La proportion de succès dans la population vaut $0{,}25$, soit $25\,\%$. C'est cette valeur $p$ qui sert de référence lorsque l'on prélève un échantillon pour estimer la proportion.

> **Conclusion.** La proportion de succès vaut $p=\boxed{0.25}$.`,
    r`**Étape 1 — Distinguer population et échantillon.**
La population est l'ensemble complet des individus étudiés ; un échantillon de taille $n$ est la liste des individus effectivement prélevés dans cette population.

**Étape 2 — Identifier la statistique observée.**
Sur l'échantillon, on compte le nombre de succès $X_n$, puis on calcule la fréquence observée $F_n=\frac{X_n}{n}$. Cette grandeur dépend uniquement des individus prélevés : c'est une statistique calculée sur l'échantillon.

**Étape 3 — Conclure.**
La fréquence observée $F_n=\frac{X_n}{n}$ est bien une statistique calculée sur l'échantillon : la réponse est « oui ». Elle s'oppose à la proportion $p$, qui est un paramètre de la population, généralement inconnu.

> **Conclusion.** La fréquence observée $F_n=\frac{X_n}{n}$ est calculée sur l'échantillon : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A, B et C.**
La proportion de succès dans la population est notée $p$ : A est vraie. La taille de l'échantillon prélevé est notée $n$ : B est vraie. Le nombre de succès observés dans cet échantillon est noté $X_n$ : C est vraie.

**Étape 2 — Réfuter D.**
La fréquence observée dans l'échantillon est notée $F_n=\frac{X_n}{n}$, et non $p$. La lettre $p$ désigne la proportion de succès dans la population toute entière, qui est un paramètre fixe et souvent inconnu. D est fausse.

**Étape 3 — Récapituler.**
Les notations correctes sont donc $p$ pour la population, $n$ pour la taille de l'échantillon, $X_n$ pour le nombre de succès et $F_n$ pour la fréquence observée.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La proportion de succès dans la population est notée $p$. », B : « La taille de l'échantillon est notée $n$. » et C : « Le nombre de succès dans l'échantillon est noté $X_n$. ».`,
    r`**Étape 1 — Écrire la relation entre $X_n$, $F_n$ et $n$.**
La fréquence observée est définie par $F_n=\frac{X_n}{n}$. En multipliant les deux membres par $n$, on obtient $X_n=nF_n$.

**Étape 2 — Calculer.**
Avec $n=250$ et $F_n=0{,}3$, on obtient $X_n=250\times0{,}3=75$.

**Étape 3 — Vérifier.**
Le nombre de succès $X_n=75$ est bien un entier compris entre $0$ et $250$, et $\frac{75}{250}=0{,}3$. Le résultat est cohérent.

> **Conclusion.** Le nombre de succès observés est $X_n=\boxed{75}$.`,
    r`**Étape 1 — Rappeler la définition de la fréquence observée.**
Sur un échantillon de taille $n$, la fréquence observée est le quotient du nombre de succès $X_n$ par la taille $n$ : $F_n=\frac{X_n}{n}$.

**Étape 2 — Calculer.**
Ici $n=400$ et $X_n=92$, donc $F_n=\frac{92}{400}=0{,}23$.

**Étape 3 — Éliminer les distracteurs.**
$0{,}92$ correspondrait à $\frac{X_n}{100}$, $0{,}48$ à $\frac{2X_n}{400}$, $0{,}023$ à une erreur de virgule. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}23$ ».`,
    r`**Étape 1 — Identifier les données.**
La population compte $N=1200$ individus et $K=360$ d'entre eux sont des succès. La proportion de succès dans la population est $p=\frac{K}{N}$.

**Étape 2 — Calculer.**
$$p=\frac{360}{1200}=\frac{36}{120}=\frac{3}{10}=0{,}3.$$

**Étape 3 — Interpréter.**
La proportion de succès dans la population vaut $0{,}3$, soit $30\,\%$. Si l'on prélevait un très grand échantillon avec remise, la fréquence observée $F_n$ se rapprocherait de cette valeur $p=0{,}3$.

> **Conclusion.** La proportion de succès vaut $p=\boxed{0.3}$.`,
    r`**Étape 1 — Calculer la fréquence observée.**
La fréquence observée est $F_n=\frac{X_n}{n}$. Ici $X_n=37$ et $n=100$, donc $F_n=\frac{37}{100}=0{,}37$.

**Étape 2 — Comparer à la valeur annoncée.**
La valeur annoncée dans l'énoncé est $0{,}37$. On a bien $F_n=0{,}37$.

**Étape 3 — Interpréter.**
La fréquence observée vaut $0{,}37$, tandis que la proportion de la population est $p=0{,}40$. L'écart $F_n-p=-0{,}03$ est une fluctuation d'échantillonnage : la fréquence observée n'est pas obligée de coïncider avec $p$.

> **Conclusion.** On a bien $F_n=\frac{37}{100}=0{,}37$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Par définition, la fréquence observée est $F_n=\frac{X_n}{n}$ : A est vraie. Le nombre de succès $X_n$ est un nombre entier de succès parmi les $n$ individus prélevés, donc $0\le X_n\le n$ : B est vraie.

**Étape 2 — Réfuter C.**
La fréquence observée $F_n$ est une variable aléatoire : elle dépend de l'échantillon prélevé. Elle n'est pas toujours égale à la proportion $p$ de la population, mais fluctue autour de $p$. C est fausse.

**Étape 3 — Justifier D.**
Deux échantillons différents de même taille donnent en général des nombres de succès différents, donc des fréquences observées différentes : $F_n$ varie d'un échantillon à l'autre. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La fréquence observée $F_n$ est égale à $\frac{X_n}{n}$. », B : « Le nombre de succès $X_n$ est un entier compris entre $0$ et $n$. » et D : « La fréquence observée $F_n$ varie d'un échantillon à l'autre. ».`,
    r`**Étape 1 — Écrire la relation entre $X_n$, $F_n$ et $n$.**
On sait que $F_n=\frac{X_n}{n}$. En multipliant par $n$ puis en divisant par $F_n$ (qui est non nul ici), on obtient $n=\frac{X_n}{F_n}$.

**Étape 2 — Calculer.**
Avec $X_n=36$ et $F_n=0{,}15$, on obtient $n=\frac{36}{0{,}15}=240$.

**Étape 3 — Vérifier.**
Pour $n=240$, la fréquence observée vaut $\frac{36}{240}=0{,}15$. Le nombre de succès $36$ est bien compris entre $0$ et $240$. Le résultat est cohérent.

> **Conclusion.** La taille de l'échantillon est $n=\boxed{240}$.`,
    r`**Étape 1 — Interpréter la situation.**
La population a une proportion $p=0{,}5$. Les deux échantillons ont la même taille $n=100$, mais sont prélevés séparément : chacun donne une valeur différente de la fréquence observée.

**Étape 2 — Identifier la variable aléatoire.**
Les fréquences observées $F_1=0{,}44$ et $F_2=0{,}57$ sont deux réalisations de la même variable aléatoire $F_n=\frac{X_n}{n}$, où $X_n$ suit une loi binomiale $\mathcal B(n\,;\,p)$ dans le modèle de tirages indépendants.

**Étape 3 — Conclure et éliminer.**
A et B sont faux puisque $0{,}44\ne0{,}57$ et qu'aucune des deux fréquences n'est égale à $p=0{,}5$. D est faux : $0{,}57$ est plus éloignée de $0{,}5$ que $0{,}44$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Ce sont deux réalisations différentes de la même variable $F_n$. ».`,
    r`**Étape 1 — Rappeler la variance de $F_n$.**
Dans le modèle de tirages indépendants, $X_n$ suit la loi binomiale $\mathcal B(n\,;\,p)$, donc $V(X_n)=np(1-p)$. Comme $F_n=\frac{X_n}{n}$, on a $V(F_n)=\frac{V(X_n)}{n^2}=\frac{p(1-p)}{n}$.

**Étape 2 — Remplacer par les valeurs.**
Ici $p=0{,}4$ et $n=500$. On a $p(1-p)=0{,}4\times0{,}6=0{,}24$, donc $V(F_n)=\frac{0{,}24}{500}=0{,}00048$.

**Étape 3 — Vérifier.**
La variance est bien positive et petite : l'écart type vaut $\sqrt{0{,}00048}\approx0{,}0219$. La fréquence observée fluctue donc autour de $p=0{,}4$ avec une dispersion de l'ordre de deux centièmes.

> **Conclusion.** La variance vaut $V(F_n)=\boxed{0.00048}$.`,
    r`**Étape 1 — Justifier A et B.**
Dans le modèle de tirages indépendants, $X_n\sim\mathcal B(n\,;\,p)$, donc $E(X_n)=np$ et $E(F_n)=E\left(\frac{X_n}{n}\right)=\frac{np}{n}=p$ : A est vraie. De même, $V(F_n)=\frac{V(X_n)}{n^2}=\frac{np(1-p)}{n^2}=\frac{p(1-p)}{n}$ : B est vraie.

**Étape 2 — Justifier C.**
L'écart type de $F_n$ est $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}=\frac{\sqrt{p(1-p)}}{\sqrt n}$. Lorsque $n$ augmente, le dénominateur $\sqrt n$ augmente et l'écart type diminue : C est vraie.

**Étape 3 — Réfuter D.**
L'espérance de $F_n$ vaut $p$, tandis que $np$ est l'espérance de $X_n$ et non celle de $F_n$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'espérance de $F_n$ est égale à $p$. », B : « La variance de $F_n$ vaut $\frac{p(1-p)}{n}$. » et C : « L'écart type de $F_n$ diminue lorsque $n$ augmente. ».`,
    r`**Étape 1 — Écrire l'écart type.**
Dans le modèle de tirages indépendants, l'écart type de la fréquence observée est $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}=\frac{\sqrt{p(1-p)}}{\sqrt n}$.

**Étape 2 — Analyser l'évolution.**
À proportion $p$ fixée, le numérateur $\sqrt{p(1-p)}$ est constant et positif, tandis que $\sqrt n$ augmente quand $n$ augmente. Le quotient diminue donc quand $n$ augmente.

**Étape 3 — Conclure.**
L'écart type diminue bien lorsque la taille $n$ de l'échantillon augmente : la réponse est « oui ». C'est la traduction de la loi des grands nombres : un grand échantillon donne des fréquences plus concentrées autour de $p$.

> **Conclusion.** Puisque $\sigma(F_n)=\frac{\sqrt{p(1-p)}}{\sqrt n}$, l'écart type diminue quand $n$ augmente : la réponse est « oui ».`,
    r`**Étape 1 — Écrire la formule de l'écart type.**
Dans le modèle de tirages indépendants, l'écart type de $F_n$ est $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$. Ici $p=0{,}5$ et $n=1600$.

**Étape 2 — Calculer.**
On a $p(1-p)=0{,}5\times0{,}5=0{,}25$, donc $\frac{p(1-p)}{n}=\frac{0{,}25}{1600}=0{,}00015625$. Ainsi $\sigma(F_n)=\sqrt{0{,}00015625}=0{,}0125$.

**Étape 3 — Vérifier.**
On pouvait aussi écrire $\sigma(F_n)=\frac{0{,}5}{\sqrt{1600}}=\frac{0{,}5}{40}=0{,}0125$. L'écart type est bien petit devant $p=0{,}5$, ce qui est attendu pour un échantillon de grande taille.

> **Conclusion.** L'écart type vaut $\sigma(F_n)=\boxed{0.0125}$.`,
    r`**Étape 1 — Poser l'inégalité.**
Pour $p=0{,}5$, l'écart type de $F_n$ vaut $\sigma(F_n)=\sqrt{\frac{0{,}5\times0{,}5}{n}}=\frac{0{,}5}{\sqrt n}$. On veut $\frac{0{,}5}{\sqrt n}\le0{,}01$.

**Étape 2 — Résoudre.**
Comme $\sqrt n>0$, cela équivaut à $\sqrt n\ge\frac{0{,}5}{0{,}01}=50$, puis à $n\ge50^2=2500$.

**Étape 3 — Vérifier et éliminer.**
Pour $n=2500$, l'écart type vaut $\frac{0{,}5}{50}=0{,}01$, ce qui convient. Les valeurs $1000$ et $1600$ donnent un écart type plus grand que $0{,}01$, et $5000$ dépasse le minimum sans être la plus petite taille. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $n=2500$ ».`,
    r`**Étape 1 — Calculer la proportion de succès dans la population.**
La population compte $N=2500$ individus dont $K=600$ succès, donc $p=\frac{K}{N}=\frac{600}{2500}=0{,}24$.

**Étape 2 — Calculer l'espérance de $X_n$.**
Dans le modèle de tirages indépendants, $X_n$ suit la loi binomiale $\mathcal B(n\,;\,p)$, donc $E(X_n)=np$. Avec $n=200$ et $p=0{,}24$, on obtient $E(X_n)=200\times0{,}24=48$.

**Étape 3 — Interpréter.**
En moyenne, un échantillon de $200$ individus prélevé dans cette population contient $48$ succès. Cette valeur est l'espérance de $X_n$, et non une valeur obligatoire pour chaque échantillon : les réalisations de $X_n$ fluctuent autour de $48$.

> **Conclusion.** L'espérance du nombre de succès est $E(X_n)=\boxed{48}$.`,
    r`**Étape 1 — Justifier A.**
Dans le modèle de tirages indépendants, $E(F_n)=p=0{,}3$ pour toute taille $n$ : l'espérance ne dépend pas de $n$. A est vraie.

**Étape 2 — Justifier B et C.**
La variance de $F_n$ vaut $V(F_n)=\frac{p(1-p)}{n}$. Si la taille devient $2n$, la variance devient $\frac{p(1-p)}{2n}=\frac{1}{2}V(F_n)$ : elle est divisée par $2$. B est vraie. L'écart type vaut $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$ ; si la taille devient $4n$, il devient $\sqrt{\frac{p(1-p)}{4n}}=\frac{1}{2}\sigma(F_n)$ : il est divisé par $2$. C est vraie.

**Étape 3 — Réfuter D.**
Si la taille est multipliée par $2$, la variance est divisée par $2$ et non multipliée par $2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'espérance de $F_n$ reste égale à $0{,}3$ quelle que soit la taille $n$. », B : « La variance de $F_n$ est divisée par $2$ lorsque la taille $n$ est multipliée par $2$. » et C : « L'écart type de $F_n$ est divisé par $2$ lorsque la taille $n$ est multipliée par $4$. ».`,
    r`**Étape 1 — Calculer l'écart type.**
Dans le modèle de tirages indépendants, $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$. Ici $p=0{,}6$ et $n=900$, donc $\sigma(F_n)=\sqrt{\frac{0{,}6\times0{,}4}{900}}=\sqrt{\frac{0{,}24}{900}}$.

**Étape 2 — Simplifier.**
On a $\frac{0{,}24}{900}=\frac{24}{90\,000}=\frac{1}{3750}\approx0{,}0002667$, donc $\sigma(F_n)\approx\sqrt{0{,}0002667}\approx0{,}01633$.

**Étape 3 — Comparer à la valeur annoncée.**
La valeur $0{,}02$ correspondrait à $\frac{0{,}6}{\sqrt{900}}$ ou à une variance de $0{,}0004$, ce qui n'est pas le cas ici. Comme $0{,}01633\ne0{,}02$, la réponse est « non ». L'écart type est plus petit que $0{,}02$.

> **Conclusion.** On a $\sigma(F_n)=\sqrt{\frac{0{,}24}{900}}\approx0{,}0163\ne0{,}02$ : la réponse est « non ».`,
    r`**Étape 1 — Calculer les deux écarts types.**
Pour $p=0{,}5$, on a $p(1-p)=0{,}25$. Ainsi $\sigma(F_{n_1})=\sqrt{\frac{0{,}25}{100}}=\frac{0{,}5}{10}=0{,}05$ et $\sigma(F_{n_2})=\sqrt{\frac{0{,}25}{400}}=\frac{0{,}5}{20}=0{,}025$.

**Étape 2 — Comparer.**
On a $0{,}025=\frac{0{,}05}{2}$ : l'écart type du deuxième échantillon est la moitié de celui du premier. En effet, $n_2=4n_1$ et l'écart type est divisé par $\sqrt4=2$.

**Étape 3 — Conclure et éliminer.**
La proposition A est exacte. B confond division par $2$ et division par $4$, C est faux puisque $0{,}05\ne0{,}025$, D inverse les deux échantillons. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « L'écart type de $F_{n_2}$ est la moitié de celui de $F_{n_1}$. ».`,
  ],
  "tle-probabilites-p10-s23": [
    r`**Étape 1 — Rappeler le modèle du tirage avec remise.**
Lorsque chaque individu est remis en place avant le tirage suivant, la population reste identique à chaque étape : les $n$ tirages sont des épreuves de Bernoulli identiques et indépendantes de paramètre $p$.

**Étape 2 — Identifier la loi de $X_n$.**
Le nombre de succès $X_n$ dans un schéma de Bernoulli de paramètres $n$ et $p$ suit la loi binomiale $\mathcal B(n\,;\,p)$.

**Étape 3 — Éliminer les distracteurs.**
La loi hypergéométrique correspond au tirage sans remise. La loi uniforme donnerait la même probabilité à chaque nombre de succès, ce qui est faux. La loi de Bernoulli $\mathcal B(p)$ décrit une seule épreuve, pas la somme de $n$ épreuves. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « La loi binomiale $\mathcal B(n\,;\,p)$. ».`,
    r`**Étape 1 — Calculer la proportion de succès.**
La population compte $N=50$ individus dont $K=20$ succès, donc $p=\frac{K}{N}=\frac{20}{50}=0{,}4$.

**Étape 2 — Appliquer la formule de l'espérance.**
Pour la loi hypergéométrique du tirage sans remise, l'espérance est $E(X_n)=n\frac KN=np$. Ici $n=5$ et $p=0{,}4$, donc $E(X_n)=5\times0{,}4=2$.

**Étape 3 — Interpréter.**
En moyenne, un échantillon de $5$ individus prélevé sans remise dans cette population contient $2$ succès. L'espérance est la même que dans le modèle binomial de mêmes $n$ et $p$.

> **Conclusion.** L'espérance vaut $E(X_n)=\boxed{2}$.`,
    r`**Étape 1 — Analyser le tirage avec remise.**
Si chaque individu est remis en place avant le tirage suivant, la composition de la population ne change pas : la probabilité de succès reste égale à $p$ à chaque tirage.

**Étape 2 — Vérifier les conditions du schéma de Bernoulli.**
Le nombre $n$ de tirages est fixé à l'avance, chaque tirage a exactement deux issues (succès ou échec), la probabilité de succès $p$ est constante et les tirages sont indépendants : les quatre conditions sont réunies.

**Étape 3 — Conclure.**
Le modèle du schéma de Bernoulli $X_n\sim\mathcal B(n\,;\,p)$ est donc exact : la réponse est « oui ». En revanche, un tirage sans remise dans une population finie ne relève pas de ce modèle.

> **Conclusion.** Avec remise, les conditions du schéma de Bernoulli sont exactement vérifiées : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Avec remise, la composition de la population est reconstituée après chaque tirage : le résultat d'un tirage ne dépend pas du précédent, donc chaque tirage est indépendant du précédent : A est vraie. La probabilité de succès reste égale à $p$ à chaque tirage : B est vraie.

**Étape 2 — Justifier C.**
On répète $n$ épreuves de Bernoulli identiques et indépendantes de paramètre $p$ : le nombre de succès $X_n$ suit donc la loi binomiale $\mathcal B(n\,;\,p)$. C est vraie.

**Étape 3 — Réfuter D.**
La loi hypergéométrique est la loi du nombre de succès dans un tirage sans remise dans une population finie. Ce n'est pas la loi obtenue avec remise. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Chaque tirage est indépendant du précédent. », B : « La probabilité de succès reste égale à $p$ à chaque tirage. » et C : « La loi de $X_n$ est la loi binomiale $\mathcal B(n\,;\,p)$. ».`,
    r`**Étape 1 — Identifier la loi de $X_2$.**
On prélève sans remise $n=2$ individus dans une population de $N=5$ individus dont $K=2$ succès. La loi de $X_2$ est la loi hypergéométrique : $P(X_2=k)=\frac{\binom2k\binom3{2-k}}{\binom52}$.

**Étape 2 — Calculer pour $k=1$.**
On a $P(X_2=1)=\frac{\binom21\binom31}{\binom52}=\frac{2\times3}{10}=\frac{6}{10}=0{,}6$.

**Étape 3 — Vérifier.**
On peut aussi lister les $\binom52=10$ paires possibles : $6$ paires contiennent exactement un succès et un échec, d'où la probabilité $0{,}6$. Le résultat est cohérent.

> **Conclusion.** La probabilité vaut $P(X_2=1)=\boxed{0.6}$.`,
    r`**Étape 1 — Rappeler le modèle du tirage sans remise.**
Dans un tirage sans remise, la population est finie : après chaque tirage, un individu est retiré et la composition de la population change. Les tirages ne sont ni identiques ni indépendants.

**Étape 2 — Identifier la loi.**
Le nombre de succès $X_n$ dans un échantillon de taille $n$ prélevé sans remise dans une population de $N$ individus dont $K$ succès suit la loi hypergéométrique de paramètres $N$, $K$ et $n$.

**Étape 3 — Éliminer les distracteurs.**
La loi binomiale $\mathcal B(n\,;\,p)$ correspond au tirage avec remise. La loi de Bernoulli $\mathcal B(p)$ décrit un seul tirage. La loi normale centrée réduite n'est pas la loi exacte de $X_n$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « La loi hypergéométrique de paramètres $N$, $K$ et $n$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $N=10$, $K=3$ et $n=4$. Pour la loi hypergéométrique, $P(X_4=2)=\frac{\binom32\binom{10-3}{4-2}}{\binom{10}{4}}=\frac{\binom32\binom72}{\binom{10}{4}}$.

**Étape 2 — Calculer les coefficients.**
On a $\binom32=3$, $\binom72=21$ et $\binom{10}{4}=210$. Donc $P(X_4=2)=\frac{3\times21}{210}=\frac{63}{210}=0{,}3$.

**Étape 3 — Interpréter.**
Dans cet exemple, la probabilité hypergéométrique vaut $0{,}3$. Elle est différente de la probabilité binomiale $\binom42(0{,}3)^2(0{,}7)^2=0{,}2646$ : le tirage sans remise modifie légèrement les probabilités.

> **Conclusion.** La probabilité vaut $P(X_4=2)=\boxed{0.3}$.`,
    r`**Étape 1 — Calculer la probabilité hypergéométrique.**
Pour $N=10$, $K=3$ et $n=4$, on a $P(X_4=2)=\frac{\binom32\binom72}{\binom{10}{4}}=\frac{3\times21}{210}=\frac{63}{210}=0{,}3$.

**Étape 2 — Calculer la probabilité binomiale.**
Pour la loi binomiale $\mathcal B(4\,;\,0{,}3)$, on a $P(X_4=2)=\binom42(0{,}3)^2(0{,}7)^2=6\times0{,}09\times0{,}49=0{,}2646$.

**Étape 3 — Comparer.**
On a $0{,}3>0{,}2646$ : la probabilité hypergéométrique est bien supérieure à la probabilité binomiale. L'écart reste modéré car l'échantillon est petit devant la population, mais il n'est pas nul.

> **Conclusion.** Puisque $0{,}3>0{,}2646$, la probabilité hypergéométrique est supérieure : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
La loi hypergéométrique donne $P(X_n=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$ pour $k$ compris entre $\max(0\,;\,n-(N-K))$ et $\min(n\,;\,K)$. A est vraie.

**Étape 2 — Justifier B et C.**
Dans un tirage sans remise, chaque individu a la même probabilité $p=\frac KN$ d'être prélevé, donc $E(X_n)=n\frac KN=np$ : B est vraie. Le cours donne $V(X_n)=np(1-p)\frac{N-n}{N-1}$ : C est vraie.

**Étape 3 — Réfuter D.**
La formule $V(X_n)=np(1-p)$ est celle du modèle binomial (tirage avec remise). Dans le modèle sans remise, elle est corrigée par le facteur $\frac{N-n}{N-1}$, qui n'est égal à $1$ que si $n=1$ ou si $N$ est infini. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P(X_n=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$. », B : « $E(X_n)=n\frac KN=np$. » et C : « $V(X_n)=np(1-p)\frac{N-n}{N-1}$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $N=10$, $K=4$ et $n=3$. La formule hypergéométrique donne $P(X_3=2)=\frac{\binom42\binom{10-4}{3-2}}{\binom{10}{3}}=\frac{\binom42\binom61}{\binom{10}{3}}$.

**Étape 2 — Calculer.**
On a $\binom42=6$, $\binom61=6$ et $\binom{10}{3}=120$. Donc $P(X_3=2)=\frac{6\times6}{120}=\frac{36}{120}=0{,}3$.

**Étape 3 — Vérifier.**
Le nombre de succès $k=2$ est bien compris entre $0$ et $3$. La probabilité obtenue est $0{,}3$, ce qui est cohérent avec un tirage sans remise de $3$ individus dans une population où $40\,\%$ sont des succès.

> **Conclusion.** La probabilité vaut $P(X_3=2)=\boxed{0.3}$.`,
    r`**Étape 1 — Étudier le facteur correctif.**
Le facteur correctif est $f=\frac{N-n}{N-1}$, où $N$ est la taille de la population et $n$ la taille de l'échantillon, avec $1\le n\le N$. Pour $n=1$, $f=1$. Pour $2\le n\le N$, on a $0\le N-n<N-1$, donc $0\le f<1$.

**Étape 2 — Interpréter.**
La variance hypergéométrique vaut $V(X_n)=np(1-p)\,f$. Comme $f\le1$, elle est inférieure ou égale à la variance binomiale $np(1-p)$ : tirer sans remise donne légèrement moins de dispersion que tirer avec remise.

**Étape 3 — Conclure et éliminer.**
Le facteur est inférieur ou égal à $1$, ce qui traduit une dispersion plus faible que dans le modèle binomial : la proposition B est la bonne. A est faux, C est faux car le facteur ne vaut pas $n$, D est faux car le facteur dépend de $n$.

> **Conclusion.** La bonne réponse est la proposition B : « Inférieur ou égal à $1$, donc moins dispersé que le modèle binomial. ».`,
    r`**Étape 1 — Calculer les paramètres du modèle binomial associé.**
On a $p=\frac KN=\frac{10}{25}=0{,}4$, $n=5$ et $p(1-p)=0{,}4\times0{,}6=0{,}24$. La variance binomiale serait $np(1-p)=5\times0{,}24=1{,}2$.

**Étape 2 — Appliquer le facteur correctif.**
Le facteur correctif vaut $\frac{N-n}{N-1}=\frac{25-5}{25-1}=\frac{20}{24}=\frac56$. Donc $V(X_n)=np(1-p)\frac{N-n}{N-1}=1{,}2\times\frac56=\frac{6}{5}\times\frac56=1$.

**Étape 3 — Vérifier.**
La variance hypergéométrique vaut $1$, valeur légèrement inférieure à la variance binomiale $1{,}2$, ce qui est cohérent avec le facteur correctif $\frac56<1$.

> **Conclusion.** La variance vaut $V(X_n)=\boxed{1}$.`,
    r`**Étape 1 — Justifier A.**
Lorsque $N\ge10n$, on a $n\le\frac{N}{10}$, donc le facteur correctif $\frac{N-n}{N-1}\approx\frac{N}{N}=1$ : il est voisin de $1$. A est vraie.

**Étape 2 — Justifier B.**
Quand le facteur correctif est voisin de $1$, la variance hypergéométrique $np(1-p)\frac{N-n}{N-1}$ est proche de $np(1-p)$, et plus généralement la loi hypergéométrique est bien approchée par la loi binomiale $\mathcal B(n\,;\,p)$. B est vraie.

**Étape 3 — Réfuter C et D.**
L'approximation n'est pas exacte : pour une population finie et $n>1$, la loi hypergéométrique diffère de la loi binomiale, comme le montre l'exemple du cours ($0{,}3$ contre $0{,}2646$). C est fausse. Le facteur correctif est inférieur ou égal à $1$ et non strictement supérieur à $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Lorsque $N\ge10n$, le facteur correctif $\frac{N-n}{N-1}$ est voisin de $1$. » et B : « Lorsque $N\ge10n$, la loi hypergéométrique peut être approchée par la loi binomiale $\mathcal B(n\,;\,p)$. ».`,
    r`**Étape 1 — Remplacer dans le facteur correctif.**
Ici $N=1000$ et $n=50$. Le facteur correctif vaut $\frac{N-n}{N-1}=\frac{1000-50}{1000-1}=\frac{950}{999}$.

**Étape 2 — Calculer une valeur approchée.**
On a $\frac{950}{999}\approx0{,}95095$. Ce nombre est bien supérieur à $0{,}9$.

**Étape 3 — Interpréter.**
Comme $N=1000\ge10\times50=500$, la population est au moins dix fois plus grande que l'échantillon : le facteur correctif est proche de $1$ et l'approximation binomiale est justifiée. La réponse est « oui ».

> **Conclusion.** Puisque $\frac{950}{999}\approx0{,}951>0{,}9$, la réponse est « oui ».`,
    r`**Étape 1 — Écrire le facteur correctif.**
Le facteur correctif de la variance hypergéométrique est $\frac{N-n}{N-1}$. Ici $N=101$ et $n=11$.

**Étape 2 — Calculer.**
On obtient $\frac{101-11}{101-1}=\frac{90}{100}=0{,}9$.

**Étape 3 — Interpréter.**
Le facteur correctif vaut exactement $0{,}9$ : la variance hypergéométrique est égale à $90\,\%$ de la variance binomiale de mêmes $n$ et $p$. C'est cohérent avec la règle $N\ge10n$, puisque $101$ est proche de $10\times11=110$.

> **Conclusion.** Le facteur correctif vaut $\boxed{0.9}$.`,
    r`**Étape 1 — Tester la condition pour chaque cas.**
La condition est $N\ge10n$. Pour A : $10n=10\times5=50$ et $40<50$, donc la condition n'est pas vérifiée. Pour B : $10n=10\times9=90$ et $80<90$, donc elle n'est pas vérifiée.

**Étape 2 — Poursuivre les tests.**
Pour C : $10n=10\times15=150$ et $N=150$, donc $N\ge10n$ est vérifiée (égalité). Pour D : $10n=10\times40=400$ et $300<400$, donc la condition n'est pas vérifiée.

**Étape 3 — Conclure.**
Seul le cas C satisfait la règle $N\ge10n$ : la proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « $N=150$ et $n=15$ ».`,
    r`**Étape 1 — Calculer la proportion et la variance binomiale.**
On a $N=16$, $K=8$, donc $p=\frac{8}{16}=0{,}5$. Avec $n=4$, la variance binomiale vaut $np(1-p)=4\times0{,}5\times0{,}5=1$.

**Étape 2 — Calculer la variance hypergéométrique.**
Le facteur correctif vaut $\frac{N-n}{N-1}=\frac{16-4}{16-1}=\frac{12}{15}=0{,}8$. Donc $V(X_n)=np(1-p)\frac{N-n}{N-1}=1\times0{,}8=0{,}8$.

**Étape 3 — Calculer l'écart.**
La variance hypergéométrique est inférieure à la variance binomiale de $1-0{,}8=0{,}2$. L'écart est d'autant plus grand que l'échantillon est grand par rapport à la population.

> **Conclusion.** La variance hypergéométrique est inférieure de $\boxed{0.2}$ à la variance binomiale.`,
    r`**Étape 1 — Justifier A.**
Dans le modèle avec remise, $X_n\sim\mathcal B(n\,;\,p)$ donc $E(X_n)=np$. Dans le modèle sans remise, la loi hypergéométrique donne $E(X_n)=n\frac KN=np$ puisque $p=\frac KN$. L'espérance est donc la même : A est vraie.

**Étape 2 — Justifier B et C.**
La variance sans remise vaut $np(1-p)\frac{N-n}{N-1}$ et la variance avec remise vaut $np(1-p)$. Pour $n>1$, on a $\frac{N-n}{N-1}<1$, donc la variance sans remise est strictement plus petite : B est vraie. Le facteur correctif $\frac{N-n}{N-1}$ est inférieur à $1$ équivaut à $N-n<N-1$, soit $n>1$ : C est vraie.

**Étape 3 — Réfuter D.**
Les deux lois ne coïncident pas exactement pour toute population finie : l'exemple du cours donne $0{,}3$ pour la loi hypergéométrique contre $0{,}2646$ pour la loi binomiale. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'espérance de $X_n$ est la même dans les deux modèles et vaut $np$. », B : « La variance est plus petite dans le modèle sans remise que dans le modèle avec remise lorsque $n>1$. » et C : « Le facteur correctif $\frac{N-n}{N-1}$ est inférieur à $1$ lorsque $n>1$. ».`,
    r`**Étape 1 — Calculer le seuil.**
La condition d'approximation de la loi hypergéométrique par la loi binomiale est $N\ge10n$. Ici $n=200$, donc $10n=10\times200=2000$.

**Étape 2 — Comparer $N$ à $10n$.**
On a $N=20\,000$ et $10n=2000$. Or $20\,000\ge2000$, donc la condition $N\ge10n$ est largement vérifiée.

**Étape 3 — Interpréter.**
La population compte $100$ fois plus d'individus que l'échantillon : le facteur correctif $\frac{N-n}{N-1}$ est très proche de $1$ et l'approximation par la loi binomiale $\mathcal B(200\,;\,p)$ est justifiée. La réponse est « oui ».

> **Conclusion.** Puisque $N=20\,000\ge10\times200=2000$, la condition est vérifiée : la réponse est « oui ».`,
    r`**Étape 1 — Calculer la probabilité hypergéométrique.**
Pour $N=10$, $K=3$, $n=4$ et $k=2$, on a $P(X_4=2)=\frac{\binom32\binom72}{\binom{10}{4}}=\frac{3\times21}{210}=\frac{63}{210}=0{,}3$.

**Étape 2 — Calculer la probabilité binomiale.**
Pour la loi binomiale $\mathcal B(4\,;\,0{,}3)$, on a $P(X_4=2)=\binom42(0{,}3)^2(0{,}7)^2=6\times0{,}09\times0{,}49=0{,}2646$.

**Étape 3 — Comparer et éliminer.**
On a $0{,}3>0{,}2646$ : la probabilité hypergéométrique est plus grande que la probabilité binomiale. La proposition A est exacte. B inverse les deux valeurs, C est fausse puisque les probabilités diffèrent, D est fausse car $P(X_4=2)=0{,}3\ne0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « La probabilité hypergéométrique vaut $0{,}3$, la probabilité binomiale vaut $0{,}2646$, donc la loi hypergéométrique donne une probabilité plus grande. ».`,
  ],
  "tle-probabilites-p10-s24": [
    r`**Étape 1 — Identifier la taille de l'échantillon.**
L'énoncé donne $n=400$ et une fréquence $f=0,52$. La demi-largeur de l'intervalle de confiance est $\frac{1}{\sqrt n}$.

**Étape 2 — Calculer la racine carrée.**
Comme $20^2=400$, on a $\sqrt{400}=20$. Donc
$$\frac{1}{\sqrt{400}}=\frac{1}{20}=0,05.$$

**Étape 3 — Conclure.**
La demi-largeur vaut $0,05$, soit $5$ points de pourcentage. L'intervalle serait ici $[0,47\,;\,0,57]$.

> **Conclusion.** On a $\frac{1}{\sqrt n}=\boxed{0.05}$.`,
    r`**Étape 1 — Rappeler la définition d'un échantillon de convenance.**
Un échantillon de convenance est constitué de personnes faciles à joindre ou volontaires : il n'est pas obtenu par tirage au sort.

**Étape 2 — Identifier le biais.**
Les personnes volontaires ou facilement joignables peuvent différer systématiquement de la population : c'est un biais de sélection. Augmenter la taille de l'échantillon ne supprime pas ce biais, et l'intervalle de confiance $f\pm\frac{1}{\sqrt n}$ ne le mesure pas.

**Étape 3 — Conclure.**
Un tel échantillon ne permet pas une estimation sans biais. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Rappeler les hypothèses de la formule.**
La formule $f\pm\frac{1}{\sqrt n}$ décrit la fluctuation d'échantillonnage d'une fréquence lorsque l'échantillon est aléatoire et que les tirages sont indépendants, ou lorsque la population est très grande devant $n$.

**Étape 2 — Écarter les autres propositions.**
Un échantillon de volontaires est exposé à un biais de sélection, que la formule ne corrige pas. Ignorer les non-réponses sans discussion peut aussi biaiser l'estimation. Enfin, un échantillon ne contient en général pas toute la population.

**Étape 3 — Choisir la proposition.**
Seule la proposition A énonce les hypothèses correctes.

> **Conclusion.** La bonne réponse est la proposition A : « l'échantillon est aléatoire et les tirages sont indépendants ou la population est très grande devant $n$. ».`,
    r`**Étape 1 — Calculer le rayon de l'intervalle.**
Pour $n=2500$, on a $\sqrt{2500}=50$, donc
$$\frac{1}{\sqrt n}=\frac{1}{50}=0,02.$$

**Étape 2 — Retrancher le rayon à la fréquence.**
La borne inférieure de l'intervalle $f\pm\frac{1}{\sqrt n}$ vaut
$$f-\frac{1}{\sqrt n}=0,48-0,02=0,46.$$
La borne supérieure serait $0,48+0,02=0,50$.

**Étape 3 — Conclure.**
L'intervalle obtenu est $[0,46\,;\,0,50]$.

> **Conclusion.** La borne inférieure vaut $\boxed{0.46}$.`,
    r`**Étape 1 — Distinguer les types de sondages.**
Un sondage aléatoire simple tire directement $n$ individus dans une liste exhaustive de la population. Un échantillon de convenance ou un sondage par volontaires ne repose pas sur un tirage au sort.

**Étape 2 — Reconnaître la stratification.**
Dans un sondage stratifié, on commence par diviser la population en catégories, appelées strates, puis on effectue un tirage dans chaque catégorie. Cela correspond exactement à la situation décrite.

**Étape 3 — Choisir la proposition.**
Seule la proposition C nomme ce type de sondage.

> **Conclusion.** La bonne réponse est la proposition C : « Un sondage stratifié. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche le plus petit entier $n>0$ tel que
$$\frac{1}{\sqrt n}\le 0,04.$$

**Étape 2 — Résoudre l'inégalité.**
Les deux membres sont positifs, donc on peut élever au carré : $\frac{1}{n}\le 0,04^2=0,0016$. En inversant, on obtient
$$n\ge\frac{1}{0,0016}=625.$$

**Étape 3 — Conclure.**
La plus petite taille entière convenant est $625$. Pour $n=625$, on a bien $\frac{1}{\sqrt{625}}=\frac{1}{25}=0,04$.

> **Conclusion.** La taille minimale est $n=\boxed{625}$.`,
    r`**Étape 1 — Rappeler le rôle de l'échantillonnage aléatoire.**
La formule $f\pm\frac{1}{\sqrt n}$ ne mesure que la fluctuation due au tirage au sort. Elle suppose que l'échantillon est aléatoire et que tous les individus ont une chance comparable d'être interrogés.

**Étape 2 — Analyser l'effet des non-réponses.**
Si certaines personnes ne répondent pas, les répondants peuvent différer systématiquement de la population sur la question étudiée. Ce biais de non-réponse n'est pas pris en compte par le calcul de l'intervalle : même un grand échantillon peut rester biaisé.

**Étape 3 — Conclure.**
Les non-réponses peuvent donc introduire un biais que l'intervalle de confiance ne mesure pas. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier le mode de recrutement.**
Les personnes interrogées sont uniquement les visiteurs volontaires d'un site : l'échantillon est un échantillon de convenance, non obtenu par tirage au sort dans la population. La taille $n$ de l'échantillon serait-elle grande, la formule $f\pm\frac{1}{\sqrt n}$ ne corrigerait pas ce défaut.

**Étape 2 — Relier à la notion de biais.**
Un tel échantillon est exposé à un biais de sélection : les visiteurs du site n'ont pas les mêmes caractéristiques ni les mêmes opinions que l'ensemble de la population. Ce biais ne diminue pas lorsque la taille de l'échantillon augmente.

**Étape 3 — Choisir la proposition.**
Seule la proposition D identifie correctement le problème principal.

> **Conclusion.** La bonne réponse est la proposition D : « L'échantillon n'est pas aléatoire et présente un biais de sélection. ».`,
    r`**Étape 1 — Identifier les données.**
L'échantillon est aléatoire de taille $n=1600$. La fréquence observée $f=0,63$ n'intervient pas dans le calcul du rayon $\frac{1}{\sqrt n}$.

**Étape 2 — Calculer le rayon.**
Comme $40^2=1600$, on a $\sqrt{1600}=40$. Ainsi
$$\frac{1}{\sqrt{1600}}=\frac{1}{40}=0,025.$$

**Étape 3 — Conclure.**
Le rayon vaut $0,025$, soit $2,5$ points de pourcentage. L'intervalle serait $[0,605\,;\,0,655]$.

> **Conclusion.** On a $\frac{1}{\sqrt n}=\boxed{0.025}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : un sondage aléatoire simple se fait à partir d'une liste exhaustive de la population, dans laquelle on tire au sort les individus. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : dans un sondage stratifié, on divise la population en catégories puis on tire dans chaque catégorie. Vraie. D : les personnes qui ne répondent pas peuvent différer de celles qui répondent, ce qui crée un biais de non-réponse. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : la formule $f\pm\frac{1}{\sqrt n}$ ne fait que décrire la fluctuation d'échantillonnage d'un tirage aléatoire ; elle ne corrige pas un biais de sélection. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un échantillon aléatoire simple nécessite une liste exhaustive de la population. », la proposition B : « Un échantillon stratifié tire dans chaque catégorie de la population. » et la proposition D : « Les non-réponses peuvent être une source de biais. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On veut $\frac{1}{\sqrt n}\le 0,02$. Les deux membres sont positifs, donc on peut élever au carré :
$$\frac{1}{n}\le 0,0004.$$

**Étape 2 — Résoudre en $n$.**
En inversant les membres positifs, l'inégalité devient
$$n\ge\frac{1}{0,0004}=2500.$$

**Étape 3 — Vérifier et conclure.**
Pour $n=2500$, on a $\sqrt{2500}=50$ et $\frac{1}{50}=0,02$. La plus petite taille entière est donc $2500$.

> **Conclusion.** La taille minimale est $n=\boxed{2500}$.`,
    r`**Étape 1 — Rappeler le cadre de la formule.**
La formule $f\pm\frac{1}{\sqrt n}$ correspond à la fluctuation d'une fréquence dans un échantillon aléatoire de taille $n$, lorsque les tirages sont indépendants ou lorsque la population est très grande devant $n$.

**Étape 2 — Vérifier l'hypothèse.**
Si la population est très grande devant $n$, le tirage sans remise se comporte comme un tirage avec remise : l'absence de remise ne modifie pas sensiblement les probabilités. Il faut en revanche que l'échantillon soit bien aléatoire.

**Étape 3 — Conclure.**
Sous ces hypothèses, la formule s'applique. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les personnes prises en compte.**
Sur $1000$ personnes interrogées, $30\%$ ne répondent pas, soit $300$ personnes. L'intervalle est calculé sur les $700$ répondants restants.

**Étape 2 — Analyser la validité.**
Même si l'échantillon initial était aléatoire, les personnes qui acceptent de répondre peuvent différer de celles qui ne répondent pas. Le biais de non-réponse qui en résulte n'est pas mesuré par l'intervalle $f\pm\frac{1}{\sqrt n}$.

**Étape 3 — Choisir la proposition.**
Seule la proposition B signale correctement que l'intervalle ne tient pas compte de ce biais potentiel.

> **Conclusion.** La bonne réponse est la proposition B : « L'intervalle ne tient pas compte du biais potentiel dû aux non-réponses. ».`,
    r`**Étape 1 — Écrire la relation donnée.**
L'énoncé indique que le rayon $\frac{1}{\sqrt n}$ vaut $0,05$ :
$$\frac{1}{\sqrt n}=0,05.$$

**Étape 2 — Isoler $n$.**
En prenant l'inverse, $\sqrt n=\frac{1}{0,05}=20$. En élevant au carré, on obtient
$$n=20^2=400.$$

**Étape 3 — Conclure.**
La taille de l'échantillon est $n=400$. On vérifie que $\frac{1}{\sqrt{400}}=\frac{1}{20}=0,05$.

> **Conclusion.** On a $n=\boxed{400}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : interroger les internautes volontaires d'un site ne repose pas sur un tirage au sort : les volontaires peuvent avoir des opinions particulières. Il y a biais de sélection, que la formule $f\pm\frac{1}{\sqrt n}$ ne mesure pas. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : tirer au sort sur une liste exhaustive de la population est précisément la méthode d'un sondage aléatoire simple, qui évite le biais de sélection. Fausse.

**Étape 3 — Vérifier les propositions C et D.**
C : les premiers passants d'une rue commerçante ne représentent pas toute la population urbaine. Biais de sélection. Vraie. D : les clients d'un magasin ne représentent pas tous les habitants. Biais de sélection. Vraie. Les situations à biais de sélection sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Interroger les internautes volontaires d'un site pour estimer l'opinion de toute la population. », la proposition C : « Interroger les premiers passants d'une rue commerçante pour décrire toute la ville. » et la proposition D : « Interroger uniquement les clients d'un magasin pour estimer l'avis de tous les habitants. ».`,
    r`**Étape 1 — Écrire l'inégalité de longueur.**
L'intervalle $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ a pour longueur totale $\frac{2}{\sqrt n}$. On veut
$$\frac{2}{\sqrt n}<0,05.$$

**Étape 2 — Résoudre l'inégalité stricte.**
Les deux membres sont positifs, donc $\sqrt n>\frac{2}{0,05}=40$, puis $n>40^2=1600$. La plus petite valeur entière strictement supérieure à $1600$ est $1601$.

**Étape 3 — Vérifier et conclure.**
Pour $n=1600$, la longueur vaut $\frac{2}{40}=0,05$, ce qui n'est pas strictement inférieur à $0,05$. Pour $n=1601$, la longueur est bien inférieure à $0,05$.

> **Conclusion.** La taille minimale est $n=\boxed{1601}$.`,
    r`**Étape 1 — Identifier le problème de l'échantillon.**
Un échantillon choisi parmi les volontaires d'un site web est un échantillon de convenance : les volontaires peuvent différer systématiquement de la population.

**Étape 2 — Analyser l'effet de la taille.**
Le fait d'avoir $n\ge 1000$ réduit la fluctuation d'échantillonnage d'un tirage aléatoire, mais ne corrige pas un biais de sélection. La formule $f\pm\frac{1}{\sqrt n}$ ne mesure que la fluctuation, pas le biais.

**Étape 3 — Conclure.**
L'intervalle peut être très étroit et pourtant mal centré. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : un échantillon aléatoire présente une marge d'erreur due à la fluctuation d'échantillonnage ; elle n'est pas nulle. Fausse. B : la marge d'erreur associée à $f\pm\frac{1}{\sqrt n}$ mesure la fluctuation d'échantillonnage, pas le biais de sélection. Fausse.

**Étape 2 — Vérifier la proposition C.**
C : avec $f=0,52$ et $n=1000$, le rayon vaut $\frac{1}{\sqrt{1000}}\approx 0,0316$, soit environ $3,2$ points. L'intervalle est donc environ $[0,488\,;\,0,552]$, ce qui correspond à l'énoncé. Sous les hypothèses du modèle aléatoire, c'est un intervalle de confiance de niveau $95\%$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : pour diviser la marge par $2$, il faut multiplier $n$ par $4$, car $\frac{1}{\sqrt{4n}}=\frac{1}{2\sqrt n}$. Fausse. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Sous les hypothèses du modèle aléatoire, l'intervalle $[48,8\%\,;\,55,2\%]$ est un intervalle de confiance de niveau $95\%$ pour la proportion dans la population. ».`,
    r`**Étape 1 — Identifier le nombre de réponses exploitables.**
Sur les $2500$ personnes tirées, $1600$ répondent. L'énoncé demande d'utiliser $n=1600$ pour le calcul du rayon, en supposant les répondants comparables aux non-répondants.

**Étape 2 — Calculer le rayon.**
Comme $40^2=1600$, on a $\sqrt{1600}=40$, donc
$$\frac{1}{\sqrt n}=\frac{1}{40}=0,025.$$
Avec les $2500$ personnes initiales, le rayon aurait été $\frac{1}{50}=0,02$.

**Étape 3 — Conclure.**
Le rayon calculé sur les $1600$ répondants vaut $0,025$. L'hypothèse faite reste essentielle : si les non-répondants diffèrent des répondants, le biais n'est pas mesuré par cet intervalle.

> **Conclusion.** On a $\frac{1}{\sqrt n}=\boxed{0.025}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : la demi-largeur vaut $\frac{1}{\sqrt n}$. Pour $4n$, elle vaut $\frac{1}{\sqrt{4n}}=\frac{1}{2\sqrt n}$ : elle est bien divisée par $2$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : un sondage stratifié consiste à diviser la population en strates et à effectuer un tirage aléatoire dans chaque strate. Vraie. D : les non-réponses peuvent biaiser l'estimation si les répondants diffèrent de la population. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : la formule $f\pm\frac{1}{\sqrt n}$ suppose un échantillon aléatoire ; elle ne corrige pas un biais de sélection d'un échantillon de convenance. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour diviser par $2$ la demi-largeur $\frac{1}{\sqrt n}$, il faut multiplier $n$ par $4$. », la proposition B : « Un sondage stratifié peut reposer sur un tirage aléatoire dans chaque strate. » et la proposition D : « Les non-réponses sont une source possible de biais. ».`,
  ],
  "tle-probabilites-p10-s25": [
    r`**Étape 1 — Rappeler la règle de simulation.**
Pour simuler une épreuve de Bernoulli de paramètre $p$, on tire $U$ uniformément dans $[0\,;\,1[$ et on déclare le succès si $U<p$.

**Étape 2 — Identifier $p$.**
Ici la condition est $U<0,35$. Comme $U$ est uniforme sur $[0\,;\,1[$, la probabilité de l'intervalle $[0\,;\,0,35[$ vaut sa longueur, soit $0,35$. Ainsi $p=0,35$.

**Étape 3 — Conclure.**
La probabilité de succès simulée est $0,35$ ; la probabilité d'échec vaut $1-0,35=0,65$.

> **Conclusion.** On a $p=\boxed{0.35}$.`,
    r`**Étape 1 — Rappeler la règle correcte.**
Si $U$ est uniforme sur $[0\,;\,1[$ et $0\le p\le 1$, alors $P(U<p)=p$. On déclare donc le succès lorsque $U<p$.

**Étape 2 — Comparer avec l'énoncé.**
L'énoncé déclare le succès lorsque $U\ge p$, ce qui correspond à la probabilité $P(U\ge p)=1-p$. Cela simule une épreuve de Bernoulli de paramètre $1-p$, et non $p$, sauf cas particulier $p=\frac12$.

**Étape 3 — Conclure.**
La règle énoncée est incorrecte. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Suivre l'initialisation.**
L'algorithme commence par $X\leftarrow 0$. La variable $X$ est donc un compteur initialement nul.

**Étape 2 — Analyser la boucle.**
Pour chaque épreuve $i$ allant de $1$ à $n$, on tire un nombre $U$ uniforme sur $[0\,;\,1[$. Si $U<p$, on augmente $X$ de $1$ : c'est un succès. Sinon, $X$ reste inchangé : c'est un échec.

**Étape 3 — Interpréter le résultat final.**
À la fin, $X$ a été augmenté une fois par succès, donc $X$ est le nombre de succès parmi les $n$ épreuves simulées.

> **Conclusion.** La bonne réponse est la proposition B : « Le nombre de succès. ».`,
    r`**Étape 1 — Relier la règle à la probabilité de succès.**
On déclare le succès lorsque $U<0,7$. Comme $U$ est uniforme sur $[0\,;\,1[$, on a $P(\text{succès})=P(U<0,7)=0,7$.

**Étape 2 — En déduire la probabilité d'échec.**
L'échec est l'événement contraire du succès. Sa probabilité vaut
$$P(\text{échec})=1-P(\text{succès})=1-0,7=0,3.$$

**Étape 3 — Conclure.**
La probabilité d'échec simulée vaut $0,3$.

> **Conclusion.** On a $p_{\text{échec}}=\boxed{0.3}$.`,
    r`**Étape 1 — Comprendre l'événement à estimer.**
On veut estimer $P(X\ge 60)$ pour $X\sim\mathcal B(100\,;\,0,5)$. Une simulation du schéma de Bernoulli donne une valeur de $X$ ; il faut donc recommencer un grand nombre de fois pour observer la fréquence de l'événement.

**Étape 2 — Décrire la procédure.**
On répète $N$ fois la simulation de $X$, on compte le nombre de fois où $X\ge 60$, puis on divise ce nombre par $N$. La fréquence obtenue $\hat f$ est une estimation de $P(X\ge 60)$.

**Étape 3 — Choisir la proposition.**
Seule la proposition D décrit cette répétition avec comptage des cas favorables.

> **Conclusion.** La bonne réponse est la proposition D : « On répète $N$ simulations et on compte la fréquence des cas où $X\ge 60$. ».`,
    r`**Étape 1 — Identifier la fréquence simulée.**
On répète $N=2500$ simulations indépendantes et on estime la probabilité par la fréquence observée. Pour une estimation de ce type, l'écart type de la fréquence vaut $\sqrt{\frac{p(1-p)}{N}}$.

**Étape 2 — Calculer.**
Avec $p=0,5$, on a $p(1-p)=0,25$. Donc
$$\sqrt{\frac{p(1-p)}{N}}=\sqrt{\frac{0,25}{2500}}=\sqrt{0,0001}=0,01.$$

**Étape 3 — Conclure.**
L'écart type de la fréquence simulée vaut $0,01$.

> **Conclusion.** On a $\sqrt{\frac{p(1-p)}{N}}=\boxed{0.01}$.`,
    r`**Étape 1 — Rappeler le statut d'une simulation.**
Une simulation repose sur un générateur pseudo-aléatoire et fournit des fréquences observées sur un nombre fini $N$ de répétitions. Ces valeurs sont approchées et dépendent du générateur utilisé.

**Étape 2 — Distinguer conjecture et démonstration.**
La simulation permet de conjecturer une probabilité, de contrôler un modèle ou d'étudier des phénomènes complexes. En revanche, elle ne remplace jamais une démonstration : seul un raisonnement mathématique exact établit une probabilité.

**Étape 3 — Conclure.**
L'affirmation qui lui attribue une valeur de démonstration est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Majorer le facteur $p(1-p)$.**
Pour tout $p\in[0\,;\,1]$, on a
$$p(1-p)=\frac14-\left(p-\frac12\right)^2\le\frac14.$$

**Étape 2 — Appliquer à l'écart type de la fréquence.**
Ainsi $\sqrt{\frac{p(1-p)}{N}}\le\sqrt{\frac{1}{4N}}=\frac{1}{2\sqrt N}$. Pour $N=10\,000$, on a $\sqrt N=100$, donc
$$\frac{1}{2\sqrt N}=\frac{1}{2\times 100}=\frac{1}{200}=0,005.$$

**Étape 3 — Choisir la proposition.**
La majoration vaut $0,005$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $0,005$ ».`,
    r`**Étape 1 — Identifier la formule du rayon.**
L'intervalle de confiance à $95\%$ de la fréquence simulée est $\hat f\pm\frac{1}{\sqrt N}$. Son rayon est donc $\frac{1}{\sqrt N}$.

**Étape 2 — Calculer pour $N=400$.**
Comme $20^2=400$, on a $\sqrt{400}=20$, d'où
$$\frac{1}{\sqrt{400}}=\frac{1}{20}=0,05.$$

**Étape 3 — Conclure.**
Le rayon de l'intervalle vaut $0,05$, soit $5$ points de pourcentage.

> **Conclusion.** On a $\frac{1}{\sqrt N}=\boxed{0.05}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : la simulation donne des fréquences observées sur $N$ répétitions qui permettent de conjecturer une probabilité ; elle ne prouve pas la valeur exacte. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : comparer la fréquence simulée à un calcul ou à un modèle permet de contrôler ce modèle. Vraie. D : la simulation peut traiter des phénomènes dont le calcul exact est trop compliqué. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : la simulation ne remplace jamais une démonstration ; elle ne fournit que des valeurs approchées. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Elle permet de conjecturer une probabilité. », la proposition B : « Elle permet de contrôler un modèle ou un calcul. » et la proposition D : « Elle permet d'étudier des phénomènes trop compliqués pour un calcul exact. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche le plus petit entier $N>0$ tel que
$$\frac{1}{\sqrt N}\le 0,01.$$

**Étape 2 — Résoudre.**
Les deux membres sont positifs, donc $\frac{1}{N}\le 0,01^2=0,0001$. En inversant, on obtient
$$N\ge\frac{1}{0,0001}=10\,000.$$

**Étape 3 — Vérifier et conclure.**
Pour $N=10\,000$, on a $\sqrt N=100$ et $\frac{1}{\sqrt N}=0,01$. La plus petite taille entière est donc $10\,000$.

> **Conclusion.** La taille minimale est $N=\boxed{10000}$.`,
    r`**Étape 1 — Rappeler la majoration.**
Pour une fréquence simulée sur $N$ répétitions indépendantes, l'écart type est $\sqrt{\frac{p(1-p)}{N}}$. Comme $p(1-p)\le\frac14$, on a
$$\sqrt{\frac{p(1-p)}{N}}\le\frac{1}{2\sqrt N}.$$

**Étape 2 — Calculer pour $N=10\,000$.**
Ici $\sqrt N=100$, donc $\frac{1}{2\sqrt N}=\frac{1}{200}=0,005$. L'écart type est donc au plus $0,005$, quelle que soit la probabilité simulée $p$.

**Étape 3 — Conclure.**
La majoration annoncée est exacte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le rayon.**
Pour $N=10\,000$, on a $\sqrt N=100$, donc
$$\frac{1}{\sqrt N}=\frac{1}{100}=0,01.$$
L'intervalle est $\hat f\pm 0,01$.

**Étape 2 — Appliquer à $\hat f=0,028$.**
On obtient
$$\hat f-\frac{1}{\sqrt N}=0,028-0,01=0,018, \qquad \hat f+\frac{1}{\sqrt N}=0,028+0,01=0,038.$$
L'intervalle est donc $[0,018\,;\,0,038]$.

**Étape 3 — Choisir la proposition.**
Seule la proposition C correspond à cet intervalle.

> **Conclusion.** La bonne réponse est la proposition C : « $[0,018\,;\,0,038]$ ».`,
    r`**Étape 1 — Identifier la loi de $X$.**
La variable $X$ compte les succès de $n=2$ épreuves de Bernoulli indépendantes de paramètre $p=0,3$. Ainsi $X\sim\mathcal B(2\,;\,0,3)$.

**Étape 2 — Calculer la probabilité exacte.**
L'événement $X=2$ signifie que les deux épreuves donnent un succès. Par indépendance,
$$P(X=2)=\binom22 p^2(1-p)^0=1\times 0,3^2=0,09.$$

**Étape 3 — Conclure.**
La simulation chercherait à approcher cette valeur exacte $0,09$.

> **Conclusion.** On a $P(X=2)=\boxed{0.09}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : un générateur pseudo-aléatoire produit des nombres $u\in[0\,;\,1[$ par une formule déterministe à partir d'une graine ; il imite le hasard sans être aléatoire au sens physique. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : fixer la graine détermine toute la suite de nombres, donc la simulation est reproductible. Vraie. D : les générateurs réels sont contrôlés par des tests statistiques destinés à détecter des régularités indésirables. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : les nombres produits sont en réalité déterministes ; ils donnent seulement une illusion de hasard. Ils ne sont pas réellement indépendants au sens physique. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un générateur pseudo-aléatoire est déterministe. », la proposition B : « Fixer une graine rend une simulation reproductible. » et la proposition D : « Les générateurs réels peuvent être contrôlés par des tests statistiques. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On veut $\frac{1}{\sqrt N}\le 0,0025$. Les deux membres sont positifs, donc on peut élever au carré :
$$\frac{1}{N}\le 0,0025^2=0,00000625.$$

**Étape 2 — Résoudre en $N$.**
En inversant, on obtient
$$N\ge\frac{1}{0,00000625}=160\,000.$$

**Étape 3 — Vérifier et conclure.**
Pour $N=160\,000$, on a $\sqrt N=400$ et $\frac{1}{400}=0,0025$. La plus petite taille entière est donc $160\,000$.

> **Conclusion.** La taille minimale est $N=\boxed{160000}$.`,
    r`**Étape 1 — Rappeler l'avantage du calcul exact.**
Pour une loi binomiale $X\sim\mathcal B(n\,;\,p)$, on peut calculer exactement
$$P(X=k)=\binom nk p^k(1-p)^{n-k}.$$
Lorsque $n$ est petit, ce calcul est rapide et donne une valeur exacte.

**Étape 2 — Comparer avec la simulation.**
Une simulation ne fournit qu'une fréquence approchée, entachée d'une incertitude de l'ordre de $\frac{1}{\sqrt N}$, et dépendant du générateur. Elle n'est utile que lorsque le calcul exact est trop lourd.

**Étape 3 — Conclure.**
Pour de petits $n$, le calcul exact est donc préférable. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler la construction de l'intervalle.**
On répète $N$ simulations indépendantes et on note $\hat f$ la fréquence observée de l'événement. La fluctuation d'échantillonnage est alors de l'ordre de $\frac{1}{\sqrt N}$.

**Étape 2 — Écrire l'intervalle de confiance.**
L'intervalle de confiance de niveau $95\%$ associé est
$$\left[\hat f-\frac{1}{\sqrt N}\,;\,\hat f+\frac{1}{\sqrt N}\right].$$
Il ne faut pas confondre $\sqrt N$ et $N$ : le rayon est inversement proportionnel à $\sqrt N$.

**Étape 3 — Choisir la proposition.**
Seule la proposition B donne la formule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\left[\hat f-\frac{1}{\sqrt N}\,;\,\hat f+\frac{1}{\sqrt N}\right]$ ».`,
    r`**Étape 1 — Calculer le rayon.**
Pour $N=2500$, on a $\sqrt{2500}=50$, donc
$$\frac{1}{\sqrt N}=\frac{1}{50}=0,02.$$

**Étape 2 — Calculer la borne supérieure.**
L'intervalle de confiance à $95\%$ est $\hat f\pm\frac{1}{\sqrt N}$. Avec $\hat f=0,062$, sa borne supérieure vaut
$$\hat f+\frac{1}{\sqrt N}=0,062+0,02=0,082.$$

**Étape 3 — Conclure.**
L'intervalle est $[0,042\,;\,0,082]$ et sa borne supérieure vaut $0,082$.

> **Conclusion.** La borne supérieure vaut $\boxed{0.082}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : la simulation permet de conjecturer une probabilité et de contrôler un modèle ou un calcul. Vraie. B : une valeur simulée est approchée et dépend du générateur utilisé. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : augmenter $N$ diminue la fluctuation, mais ne supprime ni le caractère approché ni la dépendance au générateur ; une simulation ne dispense jamais d'une démonstration. Fausse.

**Étape 3 — Vérifier la proposition D.**
D : fixer une graine détermine la suite pseudo-aléatoire et rend la simulation reproductible. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La simulation permet de conjecturer une probabilité ou de contrôler un modèle. », la proposition B : « Une valeur simulée est approchée et dépend du générateur. » et la proposition D : « Fixer une graine permet de rendre une simulation reproductible. ».`,
  ],
  "tle-probabilites-p10-s26": [
    r`**Étape 1 — Identifier la variable modélisée.**
On répète $n$ tirages indépendants et $F_n$ désigne la fréquence de succès observée. Son espérance est la probabilité de succès $p$.

**Étape 2 — Appliquer la formule.**
Comme $E(F_n)=p$, on obtient ici
$$E(F_n)=0,3.$$
On peut le vérifier via $F_n=\frac{X_n}{n}$ avec $X_n\sim\mathcal B(n\,;\,p)$, d'où $E(F_n)=\frac{np}{n}=p$.

**Étape 3 — Conclure.**
L'espérance de la fréquence vaut $0,3$.

> **Conclusion.** On a $E(F_n)=\boxed{0.3}$.`,
    r`**Étape 1 — Pourquoi écrire le modèle.**
Avant de calculer une probabilité, il faut savoir dans quel univers on travaille, quelles hypothèses sont faites et quelle loi suit la variable $X$ étudiée.

**Étape 2 — Ce que cela permet.**
Écrire le modèle permet de choisir les bonnes formules, de repérer les hypothèses d'indépendance ou d'équiprobabilité et d'éviter les confusions entre loi binomiale et autres situations. C'est le premier des trois réflexes attendus.

**Étape 3 — Conclure.**
L'affirmation décrit correctement ce premier réflexe. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler l'encadrement d'une probabilité.**
Pour tout événement $A$, on a $0\le P(A)\le 1$. Une probabilité ne peut donc jamais être égale à $1,08$.

**Étape 2 — Interpréter le résultat obtenu.**
Obtenir $P(A)=1,08$ signale une erreur : oubli d'une division, mauvaise lecture de l'énoncé, erreur de modèle ou de calcul. Il faut reprendre le raisonnement plutôt que transformer arbitrairement le résultat.

**Étape 3 — Choisir la proposition.**
Seule la proposition B décrit le bon réflexe de vérification.

> **Conclusion.** La bonne réponse est la proposition B : « Vérifier le modèle et les calculs, car une probabilité doit appartenir à $[0\,;\,1]$. ».`,
    r`**Étape 1 — Identifier la majoration.**
Pour une fréquence simulée sur $N$ répétitions, l'écart type est majoré par $\frac{1}{2\sqrt N}$. Ici $n=100$ joue le rôle de la taille de l'échantillon.

**Étape 2 — Calculer.**
On a $\sqrt{100}=10$, donc
$$\frac{1}{2\sqrt{100}}=\frac{1}{2\times 10}=\frac{1}{20}=0,05.$$
L'écart type est donc au plus $0,05$, quelle que soit la probabilité $p$.

**Étape 3 — Conclure.**
La majoration vaut $0,05$.

> **Conclusion.** On a $\frac{1}{2\sqrt n}=\boxed{0.05}$.`,
    r`**Étape 1 — Écrire le rayon.**
Le rayon de l'intervalle de confiance est $\frac{1}{\sqrt n}$. Pour la taille $4n$, il devient
$$\frac{1}{\sqrt{4n}}.$$

**Étape 2 — Simplifier.**
Comme $\sqrt{4n}=\sqrt4\,\sqrt n=2\sqrt n$, on obtient
$$\frac{1}{\sqrt{4n}}=\frac{1}{2\sqrt n}.$$
Le rayon est donc divisé par $2$.

**Étape 3 — Choisir la proposition.**
Seule la proposition C donne cette division par $2$.

> **Conclusion.** La bonne réponse est la proposition C : « Il est divisé par $2$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $X\sim\mathcal B(80\,;\,0,25)$, donc $n=80$ et $p=0,25$. L'espérance d'une loi binomiale vaut $E(X)=np$.

**Étape 2 — Calculer.**
On obtient
$$E(X)=80\times 0,25=80\times\frac14=20.$$
Le résultat est cohérent : il est compris entre $0$ et $n=80$.

**Étape 3 — Conclure.**
L'espérance vaut $20$, ce qui correspond à $20$ succès en moyenne sur $80$ épreuves.

> **Conclusion.** On a $E(X)=\boxed{20}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour $X\sim\mathcal B(n\,;\,p)$, on a $V(X)=np(1-p)$. Cette formule peut être retrouvée de deux façons.

**Étape 2 — Décrire les deux démonstrations.**
Avec les indicatrices, on écrit $X=X_1+\cdots+X_n$ où chaque $X_i$ suit une loi de Bernoulli de paramètre $p$ ; les variables étant indépendantes, les variances s'ajoutent : $V(X)=n\,p(1-p)$. Par calcul direct, on utilise $V(X)=E(X^2)-E(X)^2$ et on calcule $E(X^2)$ par dénombrement.

**Étape 3 — Conclure.**
Les deux méthodes permettent de retrouver la variance sans nécessairement utiliser l'additivité. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Analyser une issue avec $k$ succès.**
Pour obtenir exactement $k$ succès parmi $n$ épreuves indépendantes, il faut choisir quelles $k$ épreuves donnent un succès. Il y a $\binom nk$ choix possibles.

**Étape 2 — Calculer la probabilité d'une issue.**
Chaque issue avec $k$ succès et $n-k$ échecs a pour probabilité $p^k(1-p)^{n-k}$, par indépendance des épreuves. Les $\binom nk$ issues sont disjointes, donc on additionne leurs probabilités :
$$P(X=k)=\binom nk p^k(1-p)^{n-k}.$$

**Étape 3 — Choisir la proposition.**
Seule la proposition A donne le bon argument de dénombrement.

> **Conclusion.** La bonne réponse est la proposition A : « On choisit les $k$ épreuves qui donnent un succès, ce qui donne $\binom nk$ issues de probabilité $p^k(1-p)^{n-k}$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $X\sim\mathcal B(100\,;\,0,1)$, donc $n=100$ et $p=0,1$. La probabilité d'échec vaut $1-p=0,9$.

**Étape 2 — Appliquer la formule de la variance.**
Pour une loi binomiale, $V(X)=np(1-p)$. Ainsi
$$V(X)=100\times 0,1\times 0,9=10\times 0,9=9.$$

**Étape 3 — Conclure.**
La variance vaut $9$, et l'écart type correspondant vaut $\sqrt 9=3$.

> **Conclusion.** On a $V(X)=\boxed{9}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : écrire le modèle avant de calculer permet de fixer l'univers, les hypothèses et la loi de la variable. C'est le premier réflexe. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : savoir redémontrer les formules évite les erreurs d'application et permet de contrôler leur domaine de validité. Vraie. C : vérifier l'ordre de grandeur permet de détecter une valeur aberrante, par exemple une probabilité supérieure à $1$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : se fier au premier résultat sans contrôle est exactement ce qu'il faut éviter. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Écrire le modèle avant tout calcul. », la proposition B : « Savoir redémontrer les formules utilisées. » et la proposition C : « Vérifier l'ordre de grandeur du résultat. ».`,
    r`**Étape 1 — Écrire le modèle.**
On répète $3$ épreuves de Bernoulli indépendantes de paramètre $p=0,2$. Le nombre de succès suit donc la loi binomiale $X\sim\mathcal B(3\,;\,0,2)$.

**Étape 2 — Appliquer la formule binomiale.**
Pour $k=2$,
$$P(X=2)=\binom32 p^2(1-p)^{3-2}=3\times 0,2^2\times 0,8.$$
On calcule $0,2^2=0,04$, puis $3\times 0,04\times 0,8=0,096$.

**Étape 3 — Vérifier l'ordre de grandeur.**
La valeur $0,096$ appartient bien à $[0\,;\,1]$. On conclut.

> **Conclusion.** On a $P(X=2)=\boxed{0.096}$.`,
    r`**Étape 1 — Majorer $p(1-p)$.**
Pour tout réel $p$, on a
$$p(1-p)=\frac14-\left(p-\frac12\right)^2\le\frac14,$$
car un carré est positif ou nul. L'égalité a lieu pour $p=\frac12$.

**Étape 2 — Appliquer à l'écart type.**
Comme la fonction racine carrée est croissante sur $[0\,;\,+\infty[$, on obtient
$$\sqrt{\frac{p(1-p)}{N}}\le\sqrt{\frac{1}{4N}}=\frac{1}{2\sqrt N}.$$
Cette majoration est valable pour toute proportion $p\in[0\,;\,1]$.

**Étape 3 — Conclure.**
L'affirmation est exacte. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'ordre de grandeur attendu.**
Pour $N=400$ simulations et $p=0,2$, l'écart type de la fréquence est majoré par
$$\frac{1}{2\sqrt{400}}=\frac{1}{2\times 20}=\frac{1}{40}=0,025.$$
La fréquence observée devrait donc se situer autour de $0,2$, avec des écarts typiques de l'ordre de $0,025$ au plus.

**Étape 2 — Comparer la valeur observée.**
La valeur $\hat f=0,9$ est très éloignée de $0,2$ : l'écart vaut $0,7$, soit environ $28$ fois la majoration de l'écart type. Ce n'est pas une fluctuation plausible.

**Étape 3 — Choisir la proposition.**
Il faut vérifier le modèle ou les calculs. Seule la proposition B le signale.

> **Conclusion.** La bonne réponse est la proposition B : « C'est trop éloigné de l'espérance $p=0,2$ pour un écart type majoré par $0,025$ : il faut vérifier le modèle ou les calculs. ».`,
    r`**Étape 1 — Identifier le centre et le rayon.**
L'intervalle $[0,45\,;\,0,55]$ est de la forme $f\pm\frac{1}{\sqrt n}$. Son centre vaut
$$f=\frac{0,45+0,55}{2}=0,5.$$
Son rayon vaut $0,55-0,5=0,05$.

**Étape 2 — Résoudre en $n$.**
On a donc $\frac{1}{\sqrt n}=0,05$, soit $\sqrt n=\frac{1}{0,05}=20$. En élevant au carré :
$$n=20^2=400.$$

**Étape 3 — Conclure.**
La taille de l'échantillon est $n=400$. On vérifie que $\frac{1}{\sqrt{400}}=0,05$.

> **Conclusion.** On a $n=\boxed{400}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : toute probabilité appartient à $[0\,;\,1]$. C'est le contrôle de base après un calcul. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : pour $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, on a $E(F_n)=\frac{np}{n}=p$. Vraie. D : pour $n=400$, $\frac{1}{\sqrt{400}}=\frac{1}{20}=0,05$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : $\frac{1}{\sqrt n}$ diminue lorsque $n$ augmente, puisque $\sqrt n$ augmente. Elle n'augmente pas. Fausse. Les vérifications correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une probabilité calculée doit appartenir à $[0\,;\,1]$. », la proposition B : « L'espérance d'une fréquence $F_n$ vaut $p$. » et la proposition D : « Pour $n=400$, le rayon $\frac{1}{\sqrt n}$ vaut $0,05$. ».`,
    r`**Étape 1 — Écrire le modèle et déterminer $n$.**
On a $X\sim\mathcal B(n\,;\,0,2)$ et $E(X)=np=12$. Donc
$$n=\frac{12}{0,2}=60.$$
Ainsi $X\sim\mathcal B(60\,;\,0,2)$.

**Étape 2 — Calculer la variance de $X$.**
On applique $V(X)=np(1-p)$ :
$$V(X)=60\times 0,2\times 0,8=12\times 0,8=9,6.$$

**Étape 3 — Calculer $V(Y)$ et conclure.**
Pour $Y=2X+1$, la constante ne modifie pas la variance et le coefficient $2$ est élevé au carré :
$$V(Y)=2^2V(X)=4\times 9,6=38,4.$$

> **Conclusion.** On a $V(Y)=\boxed{38.4}$.`,
    r`**Étape 1 — Écrire $X$ avec des indicatrices.**
Pour chaque épreuve $i$, on note $X_i=1$ si l'épreuve donne un succès et $X_i=0$ sinon. Chaque $X_i$ suit une loi de Bernoulli de paramètre $p$, donc $E(X_i)=p$.

**Étape 2 — Utiliser la linéarité de l'espérance.**
Le nombre total de succès est $X=X_1+\cdots+X_n$. Par linéarité de l'espérance,
$$E(X)=\sum_{i=1}^{n}E(X_i)=\sum_{i=1}^{n}p=np.$$

**Étape 3 — Conclure.**
La formule $E(X)=np$ se redémontre bien ainsi, sans hypothèse d'indépendance pour l'espérance. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer l'écart type de $F_n$.**
Pour $X_n\sim\mathcal B(n\,;\,p)$ et $F_n=\frac{X_n}{n}$, on a
$$\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}.$$

**Étape 2 — Majorer à l'aide de $p(1-p)$.**
La majoration correcte est $p(1-p)\le\frac14$, et non l'inverse. En prenant la racine carrée, on obtient
$$\sigma(F_n)\le\sqrt{\frac{1}{4n}}=\frac{1}{2\sqrt n}.$$

**Étape 3 — Choisir la proposition.**
Seule la proposition D utilise la bonne inégalité dans le bon sens.

> **Conclusion.** La bonne réponse est la proposition D : « On utilise $p(1-p)\le\frac14$, d'où $\sigma(F_n)\le\frac{1}{2\sqrt n}$. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche le plus petit entier $n>0$ tel que
$$\frac{1}{\sqrt n}\le 0,005.$$

**Étape 2 — Résoudre.**
Les deux membres sont positifs, donc on peut élever au carré : $\frac{1}{n}\le 0,005^2=0,000025$. En inversant,
$$n\ge\frac{1}{0,000025}=40\,000.$$

**Étape 3 — Vérifier et conclure.**
Pour $n=40\,000$, on a $\sqrt n=200$ et $\frac{1}{200}=0,005$. La plus petite taille entière est donc $40\,000$.

> **Conclusion.** La taille minimale est $n=\boxed{40000}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : préciser l'univers, les hypothèses et la loi de la variable est le premier réflexe avant tout calcul. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : une probabilité doit toujours être comprise dans $[0\,;\,1]$, ce qui permet de détecter certaines erreurs. Vraie. C : de $p(1-p)\le\frac14$ on déduit $\sqrt{\frac{p(1-p)}{n}}\le\frac{1}{2\sqrt n}$, ce qui majore l'écart type d'une fréquence. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : lorsque $n$ diminue, $\sqrt n$ diminue et $\frac{1}{\sqrt n}$ augmente : le rayon augmente et ne diminue pas. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Avant de calculer, il faut préciser l'univers et la loi de la variable. », la proposition B : « Après un calcul, il faut vérifier qu'une probabilité appartient à $[0\,;\,1]$. » et la proposition C : « La majoration $p(1-p)\le\frac14$ sert à majorer l'écart type d'une fréquence. ».`,
  ],
  "tle-concentration-marche-s0": [
    r`**Étape 1 — Écrire la loi du pas.**
$X_k$ prend la valeur $+1$ avec la probabilité $p$ et la valeur $-1$ avec la probabilité $q=1-p$.
**Étape 2 — Calculer l'espérance.**
$E(X_k)=1\times p+(-1)\times(1-p)=p-1+p=2p-1$. C'est la proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A est l'opposé ; la proposition B est la variance d'une loi de Bernoulli, pas l'espérance d'un pas ; la proposition D est la variance $V(X_k)=4p(1-p)$. Seule C donne l'espérance.

> **Conclusion.** La bonne réponse est la proposition C : « $2p-1$ ».`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour chaque pas, $V(X_k)=4p(1-p)$. Avec $p=0{,}7$, on a $V(X_k)=4\times0{,}7\times0{,}3=0{,}84$.
**Étape 2 — Appliquer l'additivité des variances.**
Les pas sont indépendants et de même loi, donc $V(S_{10})=10\times V(X_1)=10\times0{,}84=8{,}4$.
**Étape 3 — Contrôler.**
On retrouve $V(S_{10})=4np(1-p)=4\times10\times0{,}7\times0{,}3=8{,}4$. L'écart type vaut $\sigma(S_{10})=\sqrt{8{,}4}\approx2{,}90$, du même ordre que la taille de la dérive $|E(S_{10})|=|10\times0{,}4|=4$.

> **Conclusion.** On obtient $V(S_{10})=\boxed{8{,}4}$.`,
    r`**Étape 1 — Identifier la dérive d'un pas.**
Pour $p=0{,}6$, l'espérance d'un pas vaut $E(X_k)=2p-1=1{,}2-1=0{,}2$.
**Étape 2 — Appliquer la linéarité de l'espérance.**
$S_{50}=X_1+\cdots+X_{50}$, donc $E(S_{50})=50\times0{,}2=10$.
**Étape 3 — Contrôler.**
Le mobile fait en moyenne $0{,}6\times50=30$ pas vers la droite et $0{,}4\times50=20$ pas vers la gauche, d'où une position moyenne $30-20=10$. On retrouve aussi $E(S_{50})=50(2p-1)=10$.

> **Conclusion.** On obtient $E(S_{50})=\boxed{10}$, donc la réponse est « 10 ».`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=\frac{1}{4}$, on a $V(X_k)=4p(1-p)=4\times\frac{1}{4}\times\frac{3}{4}=\frac{3}{4}$.
**Étape 2 — Somme des variances.**
Les pas sont indépendants et de même loi, donc $V(S_n)=nV(X_1)=\dfrac{3n}{4}$.
**Étape 3 — Contrôler.**
Pour $n=4$, on obtient $V(S_4)=3$ ; pour $n=40$, $V(S_{40})=30$. On retrouve bien $V(S_n)=4np(1-p)=4n\times\frac{1}{4}\times\frac{3}{4}=\frac{3n}{4}$.

> **Conclusion.** On obtient $V(S_n)=\boxed{\dfrac{3n}{4}}$, soit [code]3*n/4[/code].`,
    r`**Étape 1 — Calculer E(X_k^2).**
Comme $X_k\in\{-1\,;\,1\}$, on a $X_k^2=1$ toujours, donc $E(X_k^2)=1$.
**Étape 2 — Utiliser la formule de Koenig.**
$V(X_k)=E(X_k^2)-E(X_k)^2=1-(2p-1)^2$. En développant : $1-(4p^2-4p+1)=4p-4p^2=4p(1-p)$ : proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A est la variance d'une variable de Bernoulli (sans le facteur $4$) ; la proposition C est le carré de l'espérance ; la proposition D oublie le facteur $2$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $4p(1-p)$ ».`,
    r`**Étape 1 — Identifier la variance d'un pas.**
Pour la marche symétrique, $p=\frac{1}{2}$ et $V(X_k)=4p(1-p)=4\times\frac{1}{2}\times\frac{1}{2}=1$.
**Étape 2 — Calculer la variance et l'écart type de S_100.**
$V(S_{100})=100\times1=100$, donc $\sigma(S_{100})=\sqrt{100}=10$.
**Étape 3 — Contrôler.**
Pour la marche symétrique, $V(S_n)=n$ et $\sigma(S_n)=\sqrt{n}$ : pour $n=100$, on obtient bien $\sigma(S_{100})=10$. L'écart type de la position croît comme $\sqrt{n}$.

> **Conclusion.** On obtient $\sigma(S_{100})=\boxed{10}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Chaque pas vaut $+1$ ou $-1$, donc $S_n$ est une somme de $n$ nombres impairs : $S_n$ a la même parité que $n$, A est vraie. Si $N_n$ est le nombre de pas $+1$, alors il y a $n-N_n$ pas $-1$, donc $S_n=N_n-(n-N_n)=2N_n-n$ avec $N_n\sim\mathcal B(n\,;\,p)$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Comme $N_n\in[0\,;\,n]$, on obtient $S_n=2N_n-n\in[-n\,;\,n]$ : C est vraie. En revanche, $S_n$ ne suit pas une loi binomiale (elle prend des valeurs négatives et n'est pas un nombre de succès) : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=\frac{1}{2}$ : $V(X_k)=4p(1-p)=4\times\frac{1}{2}\times\frac{1}{2}=1$.
**Étape 2 — Calculer la variance de S_n.**
Les pas sont indépendants, donc $V(S_n)=nV(X_1)=n$.
**Étape 3 — Prendre la racine carrée.**
$\sigma(S_n)=\sqrt{V(S_n)}=\sqrt{n}$. Pour $n=100$, on retrouve $\sigma(S_{100})=10$ ; pour $n=400$, $\sigma(S_{400})=20$.

> **Conclusion.** On obtient $\sigma(S_n)=\boxed{\sqrt{n}}$, soit [code]sqrt(n)[/code].`,
    r`**Étape 1 — Traduire l'événement.**
Pour revenir à l'origine après $4$ étapes, il faut exactement $2$ pas $+1$ et $2$ pas $-1$ : $N_4=2$, où $N_4\sim\mathcal B\left(4\,;\,\frac{1}{2}\right)$.
**Étape 2 — Calculer la probabilité.**
$P(S_4=0)=P(N_4=2)=\binom{4}{2}\left(\frac{1}{2}\right)^2\left(\frac{1}{2}\right)^2=\dfrac{6}{16}=\dfrac{3}{8}$ : proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A est la probabilité d'une seule trajectoire ($2^{-4}$) ; la proposition B est $P(N_4\le2)$ ; la proposition C est $P(N_2=1)$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{3}{8}$ ».`,
    r`**Étape 1 — Traduire l'événement.**
Pour $S_6=0$, il faut $3$ pas $+1$ et $3$ pas $-1$, donc $N_6=3$ avec $N_6\sim\mathcal B\left(6\,;\,\frac{1}{2}\right)$.
**Étape 2 — Calculer.**
$P(S_6=0)=\binom{6}{3}\left(\frac{1}{2}\right)^6=\dfrac{20}{64}=\dfrac{5}{16}=0{,}3125$.
**Étape 3 — Contrôler.**
On retrouve la formule $P(S_{2m}=0)=\binom{2m}{m}2^{-2m}$ avec $m=3$ : $\binom{6}{3}2^{-6}=\frac{20}{64}=0{,}3125$.

> **Conclusion.** On obtient $P(S_6=0)=\boxed{0{,}3125}$.`,
    r`**Étape 1 — Traduire l'événement.**
Pour $S_4=0$, il faut $2$ pas $+1$ et $2$ pas $-1$, donc $N_4=2$ avec $N_4\sim\mathcal B(4\,;\,0{,}6)$.
**Étape 2 — Calculer.**
$P(S_4=0)=\binom{4}{2}(0{,}6)^2(0{,}4)^2=6\times0{,}36\times0{,}16=6\times0{,}0576=0{,}3456$.
**Étape 3 — Contrôler.**
On retrouve la formule $P(S_{2m}=0)=\binom{2m}{m}(pq)^m$ avec $m=2$ et $pq=0{,}24$ : $\binom{4}{2}(0{,}24)^2=6\times0{,}0576=0{,}3456$. Cette probabilité est différente du cas symétrique $\frac{3}{8}=0{,}375$.

> **Conclusion.** On obtient $P(S_4=0)=\boxed{0{,}3456}$, donc la réponse est « 0.3456 ».`,
    r`**Étape 1 — Vérifier les formules A et B.**
Pour la marche symétrique, $S_{2m}=0$ équivaut à $N_{2m}=m$ avec $N_{2m}\sim\mathcal B\left(2m\,;\,\frac{1}{2}\right)$, donc $P(S_{2m}=0)=\binom{2m}{m}2^{-2m}$ : A est vraie. Pour $p$ quelconque, $P(S_{2m}=0)=\binom{2m}{m}p^m q^m=\binom{2m}{m}(pq)^m$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
$S_{2m+1}$ est impair (même parité que $2m+1$), donc ne peut pas valoir $0$ : C est vraie. En revanche, $P(S_{2m}=0)$ décroît vers $0$ (environ $0{,}246$ pour $m=5$, $0{,}0796$ pour $m=50$), et ne tend pas vers $1$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer l'espérance.**
Pour $p=0{,}6$, $E(X_k)=2p-1=0{,}2$, donc $E(S_{40})=40\times0{,}2=8$.
**Étape 2 — Calculer la variance.**
$V(X_k)=4p(1-p)=4\times0{,}6\times0{,}4=0{,}96$, donc $V(S_{40})=40\times0{,}96=38{,}4$.
**Étape 3 — Écarter les distracteurs.**
La proposition B utilise $V(M_{40})=\frac{0{,}96}{40}=0{,}024$ ou une confusion avec $np(1-p)$ ; la proposition C double l'espérance ; la proposition D divise l'espérance par $2$. Seule A convient : $E(S_{40})=8$ et $V(S_{40})=38{,}4$.

> **Conclusion.** La bonne réponse est la proposition A : « $E(S_{40})=8$ et $V(S_{40})=38{,}4$ ».`,
    r`**Étape 1 — Traduire l'événement.**
$S_{10}=0$ équivaut à $N_{10}=5$ où $N_{10}\sim\mathcal B(10\,;\,0{,}6)$.
**Étape 2 — Appliquer la formule.**
$P(S_{10}=0)=\binom{10}{5}(0{,}6)^5(0{,}4)^5=\binom{10}{5}(0{,}24)^5$.
**Étape 3 — Calculer et arrondir.**
$\binom{10}{5}=252$ et $(0{,}24)^5\approx0{,}0007963$, donc $P(S_{10}=0)\approx252\times0{,}0007963\approx0{,}200\,658$, soit $0{,}2007$ à $10^{-4}$ près.

> **Conclusion.** On obtient $P(S_{10}=0)\approx\boxed{0{,}2007}$.`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=\frac{1}{3}$, $V(X_k)=4p(1-p)=4\times\frac{1}{3}\times\frac{2}{3}=\frac{8}{9}$.
**Étape 2 — Somme des variances.**
Les pas sont indépendants et de même loi, donc $V(S_n)=nV(X_1)=\dfrac{8n}{9}$.
**Étape 3 — Contrôler.**
Pour $n=9$, $V(S_9)=\frac{72}{9}=8$ ; pour $n=45$, $V(S_{45})=40$. La variance de la position croît linéairement avec $n$, contrairement à celle de la moyenne $M_n=S_n/n$ qui décroît en $\frac{1}{n}$.

> **Conclusion.** On obtient $V(S_n)=\boxed{\dfrac{8n}{9}}$, soit [code]8*n/9[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour la marche symétrique, $E(X_k)=2p-1=0$, donc $E(S_n)=n\times0=0$ : A est vraie. De même $V(X_k)=4\times\frac{1}{2}\times\frac{1}{2}=1$, donc $V(S_n)=n\times1=n$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
$\sigma(S_n)=\sqrt{V(S_n)}=\sqrt{n}$, qui augmente avec $n$ : C est vraie. En revanche, $S_n$ prend des valeurs entre $-n$ et $n$ et son écart type $\sqrt{n}$ grandit, donc $S_n$ ne reste pas bornée : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire l'écart type.**
Pour la marche symétrique, $\sigma(S_n)=\sqrt{n}$.
**Étape 2 — Résoudre l'inéquation.**
On veut $\sqrt{n}\ge50$. Les deux membres étant positifs, cela équivaut à $n\ge50^2=2\,500$.
**Étape 3 — Contrôler.**
Pour $n=2\,500$, $\sigma(S_{2500})=\sqrt{2\,500}=50$ ; pour $n=2\,499$, $\sigma(S_{2499})\approx49{,}99<50$. Le plus petit entier convenable est donc bien $2\,500$. Notons que $V(S_{2500})=2\,500$.

> **Conclusion.** Il faut au moins $n=\boxed{2500}$ étapes.`,
    r`**Étape 1 — Appliquer la formule du retour à l'origine.**
Pour la marche symétrique, $P(S_{2m}=0)=\binom{2m}{m}2^{-2m}$. Avec $2m=20$, on a $m=10$.
**Étape 2 — Calculer.**
$\binom{20}{10}=184\,756$ et $2^{20}=1\,048\,576$, donc $P(S_{20}=0)=\dfrac{184\,756}{1\,048\,576}\approx0{,}176\,20$, soit $0{,}176$ à $10^{-3}$ près : proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $P(S_{10}=0)=\frac{63}{256}\approx0{,}246$ ; la proposition C est $2^{-3}$ ; la proposition D est le double du bon résultat. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}176$ ».`,
    r`**Étape 1 — Calculer l'espérance.**
Pour $p=\frac{1}{4}$, $E(X_k)=2p-1=\frac{1}{2}-1=-\frac{1}{2}$, donc $E(S_n)=n\times\left(-\frac{1}{2}\right)=-\dfrac{n}{2}$.
**Étape 2 — Calculer la variance et l'écart type.**
$V(X_k)=4p(1-p)=4\times\frac{1}{4}\times\frac{3}{4}=\frac{3}{4}$, donc $V(S_n)=\dfrac{3n}{4}$ et $\sigma(S_n)=\sqrt{\dfrac{3n}{4}}=\dfrac{\sqrt{3n}}{2}$.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie le facteur $4$ dans la variance d'un pas ; la proposition B donne une dérive positive ; la proposition D confond variance et écart type. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $E(S_n)=-\dfrac{n}{2}$ et $V(S_n)=\dfrac{3n}{4}$ ».`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=\frac{1}{4}$, $V(X_k)=4p(1-p)=4\times\frac{1}{4}\times\frac{3}{4}=\frac{3}{4}$.
**Étape 2 — Calculer la variance puis l'écart type de S_n.**
$V(S_n)=n\times\frac{3}{4}=\frac{3n}{4}$, donc $\sigma(S_n)=\sqrt{\dfrac{3n}{4}}=\dfrac{\sqrt{3n}}{2}$.
**Étape 3 — Contrôler.**
Pour $n=12$, $\sigma(S_{12})=\frac{\sqrt{36}}{2}=\frac{6}{2}=3$, et $V(S_{12})=\frac{36}{4}=9$, dont la racine carrée est bien $3$. Pour $n=3$, $\sigma(S_3)=\frac{3}{2}=1{,}5$.

> **Conclusion.** On obtient $\sigma(S_n)=\boxed{\dfrac{\sqrt{3n}}{2}}$, soit [code]sqrt(3*n)/2[/code].`,
  ],
  "tle-concentration-marche-s1": [
    r`**Étape 1 — Écrire l'espérance de S_n.**
Chaque pas a pour espérance $E(X_k)=2p-1$, donc par linéarité $E(S_n)=n(2p-1)$.
**Étape 2 — Diviser par n.**
Comme $M_n=\dfrac{S_n}{n}$, on a $E(M_n)=\dfrac{1}{n}E(S_n)=\dfrac{1}{n}\times n(2p-1)=2p-1$ : proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B est $E(S_n)$ et non $E(M_n)$ ; la proposition C est $p$ ; la proposition D est la moitié de la variance d'un pas. Seule A donne la vitesse moyenne.

> **Conclusion.** La bonne réponse est la proposition A : « $2p-1$ ».`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=0{,}6$, $V(X_k)=4p(1-p)=4\times0{,}6\times0{,}4=0{,}96$.
**Étape 2 — Appliquer la formule de V(M_n).**
$V(M_n)=\dfrac{V(X_1)}{n}$, donc $V(M_{400})=\dfrac{0{,}96}{400}=0{,}0024$.
**Étape 3 — Contrôler.**
On retrouve $\frac{4p(1-p)}{n}=\frac{0{,}96}{400}=0{,}0024$. L'écart type vaut $\sigma(M_{400})=\sqrt{0{,}0024}\approx0{,}049$, bien plus petit que l'écart type d'un pas $\sqrt{0{,}96}\approx0{,}98$ : la moyenne se concentre.

> **Conclusion.** On obtient $V(M_{400})=\boxed{0{,}0024}$.`,
    r`**Étape 1 — Calculer l'espérance d'un pas.**
Pour $p=0{,}7$, $E(X_k)=2p-1=1{,}4-1=0{,}4$.
**Étape 2 — Appliquer la formule de E(M_n).**
$E(M_n)=2p-1=0{,}4$ pour toute taille $n$, donc en particulier $E(M_{100})=0{,}4$.
**Étape 3 — Contrôler.**
$E(S_{100})=100\times0{,}4=40$, et $\frac{40}{100}=0{,}4$. La vitesse moyenne attendue est bien la dérive $2p-1$.

> **Conclusion.** On obtient $E(M_{100})=\boxed{0{,}4}$, donc la réponse est « 0.4 ».`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=\frac{1}{4}$, $V(X_k)=4p(1-p)=4\times\frac{1}{4}\times\frac{3}{4}=\frac{3}{4}$.
**Étape 2 — Diviser par n.**
$M_n=\frac{1}{n}\sum X_k$, donc $V(M_n)=\frac{1}{n^2}\times nV(X_1)=\dfrac{V(X_1)}{n}=\dfrac{3}{4n}$.
**Étape 3 — Contrôler.**
Pour $n=4$, $V(M_4)=\frac{3}{16}=0{,}1875$ ; pour $n=40$, $V(M_{40})=\frac{3}{160}=0{,}01875$. La variance de la vitesse moyenne diminue bien en $\frac{1}{n}$.

> **Conclusion.** On obtient $V(M_n)=\boxed{\dfrac{3}{4n}}$, soit [code]3/(4*n)[/code].`,
    r`**Étape 1 — Rappeler les paramètres de M_n.**
$M_n$ est la moyenne de $n$ variables indépendantes et de même loi, d'espérance $2p-1$ et de variance $V(X_k)=4p(1-p)$. Donc $V(M_n)=\dfrac{4p(1-p)}{n}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_n-(2p-1)\rvert\ge\delta)\le\dfrac{V(M_n)}{\delta^2}=\dfrac{4p(1-p)}{n\delta^2}$, proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie le carré de $\delta$ ; la proposition C divise par $n^2$ au lieu de $n$ ; la proposition D oublie le facteur $4$ dans la variance d'un pas. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $P(\lvert M_n-(2p-1)\rvert\ge\delta)\le\dfrac{4p(1-p)}{n\delta^2}$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $p=0{,}6$, $2p-1=0{,}2$ et $V(X_k)=4\times0{,}6\times0{,}4=0{,}96$. Ici $n=1\,000$ et $\delta=0{,}1$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}1)\le\dfrac{0{,}96}{1\,000\times0{,}1^2}=\dfrac{0{,}96}{1\,000\times0{,}01}=\dfrac{0{,}96}{10}=0{,}096$.
**Étape 3 — Contrôler.**
La variance de $M_{1\,000}$ vaut $\frac{0{,}96}{1\,000}=0{,}00096$, et $\frac{0{,}00096}{0{,}01}=0{,}096$. La majoration est bien comprise entre $0$ et $1$.

> **Conclusion.** On obtient $P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}1)\le\boxed{0{,}096}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$S_n=\sum X_k$ avec des pas indépendants de variance $4p(1-p)$, donc $V(S_n)=n\times4p(1-p)$ : elle augmente linéairement avec $n$, A est vraie. $M_n=S_n/n$ a pour variance $\frac{4p(1-p)}{n}$ : elle diminue quand $n$ augmente, B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
$E(M_n)=\frac{1}{n}E(S_n)=2p-1$ : C est vraie. $E(S_n)=n(2p-1)$, qui n'est pas nul en général (seulement si $p=\frac{1}{2}$) : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=\frac{1}{2}$, $V(X_k)=4p(1-p)=4\times\frac{1}{2}\times\frac{1}{2}=1$.
**Étape 2 — Diviser par n.**
$V(M_n)=\dfrac{V(X_1)}{n}=\dfrac{1}{n}$.
**Étape 3 — Contrôler.**
Pour $n=100$, $V(M_{100})=0{,}01$ et $\sigma(M_{100})=0{,}1$ ; pour $n=1\,000$, $V(M_{1\,000})=0{,}001$. On retrouve $V(M_n)=\frac{V(S_n)}{n^2}=\frac{n}{n^2}=\frac{1}{n}$.

> **Conclusion.** On obtient $V(M_n)=\boxed{\dfrac{1}{n}}$, soit [code]1/n[/code].`,
    r`**Étape 1 — Passer à l'événement contraire.**
Les événements $\lvert M_{1\,000}-0{,}2\rvert<0{,}1$ et $\lvert M_{1\,000}-0{,}2\rvert\ge0{,}1$ sont contraires, donc $P(\lvert M_{1\,000}-0{,}2\rvert<0{,}1)=1-P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}1)$.
**Étape 2 — Utiliser la majoration.**
Comme $P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}1)\le0{,}096$, on obtient $P(\lvert M_{1\,000}-0{,}2\rvert<0{,}1)\ge1-0{,}096=0{,}904$, proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A est le majorant lui-même ; la proposition B est arbitraire ; la proposition C est le double de $0{,}24$. Seule D donne la probabilité garantie.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}904$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $p=\frac{1}{2}$, $2p-1=0$ et $V(X_k)=4\times\frac{1}{2}\times\frac{1}{2}=1$. Ici $n=1\,000$ et $\delta=0{,}1$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{1\,000}\rvert\ge0{,}1)\le\dfrac{1}{1\,000\times0{,}1^2}=\dfrac{1}{1\,000\times0{,}01}=\dfrac{1}{10}=0{,}1$.
**Étape 3 — Contrôler.**
On retrouve la majoration universelle $\frac{1}{n\delta^2}=\frac{1}{1\,000\times0{,}01}=0{,}1$. La vitesse moyenne s'écarte donc de $0$ d'au moins $0{,}1$ avec une probabilité majorée par $0{,}1$.

> **Conclusion.** On obtient $P(\lvert M_{1\,000}\rvert\ge0{,}1)\le\boxed{0{,}1}$.`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $p=0{,}6$, $V(X_k)=4\times0{,}6\times0{,}4=0{,}96$. Ici $n=1\,000$ et $\delta=0{,}2$, donc $\delta^2=0{,}04$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}2)\le\dfrac{0{,}96}{1\,000\times0{,}04}=\dfrac{0{,}96}{40}=0{,}024$.
**Étape 3 — Contrôler.**
La variance de $M_{1\,000}$ vaut $0{,}00096$, et $\frac{0{,}00096}{0{,}04}=0{,}024$. La probabilité d'un écart d'au moins $0{,}2$ est donc majorée par $2{,}4\,\%$.

> **Conclusion.** On obtient $P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}2)\le\boxed{0{,}024}$, donc la réponse est « 0.024 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'inégalité de concentration donne $P(\lvert M_n-(2p-1)\rvert\ge\delta)\le\frac{4p(1-p)}{n\delta^2}\to0$ pour $\delta$ fixé : $M_n$ se concentre autour de $2p-1$, A est vraie. Pour $p=\frac{1}{2}$, $E(S_n)=0$ mais $V(S_n)=n$ et $\sigma(S_n)=\sqrt{n}$ augmente avec $n$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour $p=\frac{1}{2}$, l'écart type $\sqrt{n}$ de $S_n$ grandit, donc $S_n$ ne reste pas petit : C est vraie. La concentration de $M_n$ est une affirmation en probabilité, pas une propriété de chaque trajectoire : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Exprimer M_n en fonction de N_n.**
On a $S_{1\,000}=2N_{1\,000}-1\,000$, donc $M_{1\,000}=\dfrac{2N_{1\,000}}{1\,000}-1$.
**Étape 2 — Traduire l'inégalité.**
$\lvert M_{1\,000}-0{,}2\rvert<0{,}1$ équivaut à $\left\lvert\dfrac{2N_{1\,000}}{1\,000}-1{,}2\right\rvert<0{,}1$, soit $-0{,}1<\dfrac{2N_{1\,000}}{1\,000}-1{,}2<0{,}1$.
**Étape 3 — Isoler N_1000.**
On obtient $1{,}1<\dfrac{2N_{1\,000}}{1\,000}<1{,}3$, puis $1\,100<2N_{1\,000}<1\,300$, et enfin $550<N_{1\,000}<650$ : proposition C. Les autres encadrements correspondent à d'autres valeurs de $\delta$.

> **Conclusion.** La bonne réponse est la proposition C : « $550<N_{1\,000}<650$ ».`,
    r`**Étape 1 — Écrire la condition sur n.**
Pour $p=0{,}6$, $V(X_k)=4\times0{,}6\times0{,}4=0{,}96$. On veut $\dfrac{0{,}96}{n\times0{,}1^2}\le0{,}05$, c'est-à-dire $\dfrac{0{,}96}{0{,}01n}\le0{,}05$.
**Étape 2 — Résoudre l'inéquation.**
Comme $\frac{0{,}96}{0{,}01}=96$, on obtient $\dfrac{96}{n}\le0{,}05$, soit $n\ge\dfrac{96}{0{,}05}=1\,920$.
**Étape 3 — Contrôler.**
Pour $n=1\,920$, le majorant vaut $\frac{96}{1\,920}=0{,}05$. Pour $n=1\,919$, il vaut $\frac{96}{1\,919}\approx0{,}05003>0{,}05$ : le plus petit entier convenable est bien $1\,920$.

> **Conclusion.** Il faut au moins $n=\boxed{1920}$ étapes.`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=\frac{1}{3}$, $V(X_k)=4p(1-p)=4\times\frac{1}{3}\times\frac{2}{3}=\frac{8}{9}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P\left(\lvert M_n-\frac{1}{3}\rvert\ge\frac{1}{2}\right)\le\dfrac{8/9}{n\times(1/2)^2}=\dfrac{8/9}{n/4}=\dfrac{32}{9n}$.
**Étape 3 — Contrôler.**
Pour $n=32$, le majorant vaut $\frac{32}{9\times32}=\frac{1}{9}\approx0{,}111$ ; pour $n=320$, il vaut $\frac{1}{90}\approx0{,}0111$. La décroissance en $\frac{1}{n}$ est cohérente.

> **Conclusion.** On obtient $P\left(\lvert M_n-\frac{1}{3}\rvert\ge\frac{1}{2}\right)\le\boxed{\dfrac{32}{9n}}$, soit [code]32/(9*n)[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Les pas sont indépendants et de même loi, donc $V(S_n)=nV(X_1)$ avec $V(X_1)=4p(1-p)>0$ : la variance de $S_n$ augmente avec $n$, A est vraie. Pour $M_n=S_n/n$, $V(M_n)=\frac{V(X_1)}{n}$ diminue quand $n$ augmente : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
$S_n=nM_n$, donc $\lvert M_n-(2p-1)\rvert\ge\delta$ équivaut à $\lvert S_n-n(2p-1)\rvert\ge n\delta$ : on peut appliquer la concentration à $S_n$ en remplaçant le seuil par $\delta/n$, C est vraie. Pour $p=\frac{1}{2}$, $E(S_n)=0$ mais $V(S_n)=n$ : l'écart type $\sqrt{n}$ grandit, donc la marche ne reste pas près de l'origine. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $p=0{,}25$, $2p-1=-0{,}5$ et $V(X_k)=4\times0{,}25\times0{,}75=0{,}75$. On veut $P(\lvert M_n+0{,}5\rvert\ge0{,}1)\le0{,}01$.
**Étape 2 — Écrire la condition sur n.**
L'inégalité de concentration garantit la majoration dès que $\dfrac{0{,}75}{n\times0{,}1^2}\le0{,}01$, soit $\dfrac{0{,}75}{0{,}01n}\le0{,}01$.
**Étape 3 — Résoudre et contrôler.**
On obtient $\dfrac{75}{n}\le0{,}01$, donc $n\ge\dfrac{75}{0{,}01}=7\,500$. Pour $n=7\,500$, le majorant vaut $\frac{75}{7\,500}=0{,}01$, ce qui convient exactement.

> **Conclusion.** Il faut au moins $n=\boxed{7500}$ étapes.`,
    r`**Étape 1 — Exprimer M_n en fonction de N_n.**
On a $S_{1\,000}=2N_{1\,000}-1\,000$, donc $M_{1\,000}=\dfrac{2N_{1\,000}}{1\,000}-1$.
**Étape 2 — Traduire l'inégalité.**
$\lvert M_{1\,000}-0{,}2\rvert<0{,}2$ équivaut à $\left\lvert\dfrac{2N_{1\,000}}{1\,000}-1{,}2\right\rvert<0{,}2$, soit $1{,}0<\dfrac{2N_{1\,000}}{1\,000}<1{,}4$.
**Étape 3 — Isoler N_1000 et écarter les distracteurs.**
On obtient $1\,000<2N_{1\,000}<1\,400$, soit $500<N_{1\,000}<700$ : proposition A. La proposition B correspond à $\delta=0{,}1$ ; la proposition C est décalée vers la gauche ; la proposition D est décalée vers la droite. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $500<N_{1\,000}<700$ ».`,
    r`**Étape 1 — Majorer la variance d'un pas.**
Pour tout $p\in\,]0\,;\,1[$, $p(1-p)\le\frac{1}{4}$, donc $4p(1-p)\le1$. L'inégalité de concentration donne $P(\lvert M_n-(2p-1)\rvert\ge\delta)\le\dfrac{4p(1-p)}{n\delta^2}\le\dfrac{1}{n\delta^2}$.
**Étape 2 — Imposer la condition suffisante.**
Pour garantir la majoration par $\alpha=0{,}01$ avec $\delta=0{,}1$, il suffit que $\dfrac{1}{n\times0{,}1^2}\le0{,}01$, c'est-à-dire $\dfrac{100}{n}\le0{,}01$, soit $n\ge10\,000$ : proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A divise par $10$ de trop ; la proposition C correspond à $\delta=0{,}2$ ; la proposition D multiplie par $10$ de trop. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $n\ge10\,000$ ».`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=\frac{1}{5}$, $V(X_k)=4p(1-p)=4\times\frac{1}{5}\times\frac{4}{5}=\frac{16}{25}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$2p-1=\frac{2}{5}-1=-\frac{3}{5}$ et $\delta=\frac{1}{2}$, donc $P\left(\left\lvert M_n+\frac{3}{5}\right\rvert\ge\frac{1}{2}\right)\le\dfrac{16/25}{n\times(1/2)^2}=\dfrac{16/25}{n/4}=\dfrac{64}{25n}$.
**Étape 3 — Contrôler.**
Pour $n=64$, le majorant vaut $\frac{64}{25\times64}=\frac{1}{25}=0{,}04$ ; pour $n=640$, il vaut $0{,}004$. La majoration tend bien vers $0$ quand $n$ augmente.

> **Conclusion.** On obtient $P\left(\left\lvert M_n+\frac{3}{5}\right\rvert\ge\frac{1}{2}\right)\le\boxed{\dfrac{64}{25n}}$, soit [code]64/(25*n)[/code].`,
  ],
  "tle-concentration-marche-s2": [
    r`**Étape 1 — Appliquer l'inégalité de concentration.**
Pour $M_n=\frac{S_n}{n}$, on a $E(M_n)=2p-1$ et $V(M_n)=\frac{4p(1-p)}{n}$, donc pour tout $\delta>0$ : $0\le P(\lvert M_n-(2p-1)\rvert\ge\delta)\le\frac{4p(1-p)}{n\delta^2}$.
**Étape 2 — Passer à la limite.**
Pour $\delta$ fixé, le majorant tend vers $0$ quand $n\to+\infty$. Par le théorème des gendarmes, $P(\lvert M_n-(2p-1)\rvert\ge\delta)\to0$ : c'est la loi faible des grands nombres, proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B confond vitesse moyenne et limite de probabilité ; la proposition C est absurde ; la proposition D est le contraire de la loi faible. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=0{,}7$, $V(X_k)=4p(1-p)=4\times0{,}7\times0{,}3=0{,}84$. La dérive vaut $2p-1=0{,}4$.
**Étape 2 — Appliquer l'inégalité de concentration.**
Avec $n=500$ et $\delta=0{,}1$ : $P(\lvert M_{500}-0{,}4\rvert\ge0{,}1)\le\dfrac{0{,}84}{500\times0{,}1^2}=\dfrac{0{,}84}{500\times0{,}01}=\dfrac{0{,}84}{5}=0{,}168$.
**Étape 3 — Contrôler.**
La variance de $M_{500}$ vaut $\frac{0{,}84}{500}=0{,}00168$, et $\frac{0{,}00168}{0{,}01}=0{,}168$. La majoration est comprise entre $0$ et $1$.

> **Conclusion.** On obtient $P(\lvert M_{500}-0{,}4\rvert\ge0{,}1)\le\boxed{0{,}168}$.`,
    r`**Étape 1 — Utiliser la relation entre N_n et S_n.**
On sait que $\dfrac{N_n}{n}=\dfrac{1}{2}+\dfrac{S_n}{2n}$. Ici $\dfrac{S_n}{n}=0{,}1$, donc $\dfrac{S_n}{2n}=\dfrac{0{,}1}{2}=0{,}05$.
**Étape 2 — Calculer.**
$\dfrac{N_n}{n}=\dfrac{1}{2}+0{,}05=0{,}55$.
**Étape 3 — Contrôler.**
Si $\frac{N_n}{n}=0{,}55$, alors $S_n=2N_n-n$ donne $\frac{S_n}{n}=2\times0{,}55-1=0{,}1$. La relation est cohérente : une proportion de $55\,\%$ de pas $+1$ correspond à une dérive observée de $0{,}1$ par étape.

> **Conclusion.** On obtient $\dfrac{N_n}{n}=\boxed{0{,}55}$, donc la réponse est « 0.55 ».`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $p=\frac{1}{2}$, $2p-1=0$ et $V(X_k)=4\times\frac{1}{2}\times\frac{1}{2}=1$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P\left(\lvert M_n\rvert\ge\frac{1}{2}\right)\le\dfrac{1}{n\times(1/2)^2}=\dfrac{1}{n/4}=\dfrac{4}{n}$.
**Étape 3 — Contrôler.**
Pour $n=4$, le majorant vaut $1$ ; pour $n=40$, $0{,}1$ ; pour $n=400$, $0{,}01$. Il tend bien vers $0$, ce qui illustre la concentration de $M_n$ autour de $0$ pour la marche symétrique.

> **Conclusion.** On obtient $P\left(\lvert M_n\rvert\ge\frac{1}{2}\right)\le\boxed{\dfrac{4}{n}}$, soit [code]4/n[/code].`,
    r`**Étape 1 — Relier N_n et S_n.**
On a $S_n=2N_n-n$, donc $\dfrac{N_n}{n}=\dfrac{1}{2}+\dfrac{S_n}{2n}$ et $\dfrac{N_n}{n}-p=\dfrac{1}{2}\big(M_n-(2p-1)\big)$.
**Étape 2 — Traduire la convergence en probabilité.**
Pour tout $\delta>0$, $\left\lvert\frac{N_n}{n}-p\right\rvert\ge\delta$ équivaut à $\lvert M_n-(2p-1)\rvert\ge2\delta$, dont la probabilité tend vers $0$ par la loi faible des grands nombres. C'est la proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B est fausse : $N_n/n$ est aléatoire et fluctue autour de $p$. La proposition C confond convergence en probabilité et convergence de chaque trajectoire. La proposition D ne parle pas de la fréquence. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout $\delta>0$, $P\left(\left\lvert\frac{N_n}{n}-p\right\rvert\ge\delta\right)$ tend vers $0$ quand $n\to+\infty$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $p=0{,}6$, $V(X_k)=4\times0{,}6\times0{,}4=0{,}96$, et $2p-1=0{,}2$. Ici $n=1\,000$ et $\delta=0{,}05$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}05)\le\dfrac{0{,}96}{1\,000\times0{,}05^2}=\dfrac{0{,}96}{1\,000\times0{,}0025}=\dfrac{0{,}96}{2{,}5}=0{,}384$.
**Étape 3 — Contrôler.**
La variance de $M_{1\,000}$ vaut $0{,}00096$, et $\frac{0{,}00096}{0{,}0025}=0{,}384$. Diviser $\delta$ par $2$ par rapport à $\delta=0{,}1$ multiplie bien le majorant par $4$ : $4\times0{,}096=0{,}384$.

> **Conclusion.** On obtient $P(\lvert M_{1\,000}-0{,}2\rvert\ge0{,}05)\le\boxed{0{,}384}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La convergence $M_n\to2p-1$ vient de l'inégalité de concentration : elle affirme que la probabilité d'un écart d'au moins $\delta$ tend vers $0$. C'est une affirmation sur des probabilités, pas sur chaque trajectoire : A est vraie. Elle ne dit rien sur $S_n=nM_n$, qui peut s'éloigner de $0$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Comme $N_n/n=\frac{1}{2}+\frac{S_n}{2n}$, la fréquence des pas $+1$ converge en probabilité vers $p$, donc la proportion de pas dans chaque direction se stabilise : C est vraie. Pour la marche symétrique, $S_n$ a un écart type $\sqrt{n}$ qui grandit : la marche ne reste pas près de l'origine, D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=\frac{1}{4}$, $V(X_k)=4\times\frac{1}{4}\times\frac{3}{4}=\frac{3}{4}$. La dérive vaut $2p-1=-\frac{1}{2}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P\left(\left\lvert M_n+\frac{1}{2}\right\rvert\ge\frac{1}{2}\right)\le\dfrac{3/4}{n\times(1/2)^2}=\dfrac{3/4}{n/4}=\dfrac{3}{n}$.
**Étape 3 — Contrôler.**
Pour $n=3$, le majorant vaut $1$ ; pour $n=30$, $0{,}1$ ; pour $n=300$, $0{,}01$. La concentration de la vitesse moyenne autour de $-\frac{1}{2}$ est bien illustrée.

> **Conclusion.** On obtient $P\left(\left\lvert M_n+\frac{1}{2}\right\rvert\ge\frac{1}{2}\right)\le\boxed{\dfrac{3}{n}}$, soit [code]3/n[/code].`,
    r`**Étape 1 — Exprimer S_n/n en fonction de N_n/n.**
De $\dfrac{N_n}{n}=\dfrac{1}{2}+\dfrac{S_n}{2n}$, on tire $\dfrac{S_n}{2n}=\dfrac{N_n}{n}-\dfrac{1}{2}$, donc $\dfrac{S_n}{n}=2\left(\dfrac{N_n}{n}-\dfrac{1}{2}\right)$.
**Étape 2 — Calculer.**
Avec $\dfrac{N_n}{n}=0{,}58$ : $\dfrac{S_n}{n}=2\times(0{,}58-0{,}5)=2\times0{,}08=0{,}16$, proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $\frac{N_n}{n}-\frac{1}{2}$ ; la proposition B est le double du bon résultat ; la proposition D est la fréquence elle-même. Seule C donne la vitesse moyenne.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}16$ ».`,
    r`**Étape 1 — Exprimer l'événement sur M_n.**
Comme $S_{1\,000}=1\,000\,M_{1\,000}$ et $400=1\,000\times0{,}4$, l'événement $\lvert S_{1\,000}-400\rvert\ge100$ équivaut à $\lvert M_{1\,000}-0{,}4\rvert\ge0{,}1$.
**Étape 2 — Appliquer l'inégalité de concentration à M_n.**
Pour $p=0{,}7$, $V(X_k)=4\times0{,}7\times0{,}3=0{,}84$. Donc $P(\lvert S_{1\,000}-400\rvert\ge100)\le\dfrac{0{,}84}{1\,000\times0{,}1^2}=0{,}084$.
**Étape 3 — Contrôler par un calcul direct.**
$V(S_{1\,000})=1\,000\times0{,}84=840$ et $840/100^2=0{,}084$ : on retrouve le même majorant, ce qui confirme qu'il faut diviser le seuil par $n$ quand on passe de $S_n$ à $M_n$.

> **Conclusion.** On obtient $P(\lvert S_{1\,000}-400\rvert\ge100)\le\boxed{0{,}084}$.`,
    r`**Étape 1 — Identifier les paramètres.**
Pour $p=0{,}7$, $V(X_k)=4\times0{,}7\times0{,}3=0{,}84$. Ici $n=500$ et $\delta=0{,}2$, donc $\delta^2=0{,}04$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P(\lvert M_{500}-0{,}4\rvert\ge0{,}2)\le\dfrac{0{,}84}{500\times0{,}04}=\dfrac{0{,}84}{20}=0{,}042$.
**Étape 3 — Contrôler.**
La variance de $M_{500}$ vaut $\frac{0{,}84}{500}=0{,}00168$, et $\frac{0{,}00168}{0{,}04}=0{,}042$. Doubler $\delta$ par rapport à $\delta=0{,}1$ divise le majorant par $4$ : $0{,}168/4=0{,}042$.

> **Conclusion.** On obtient $P(\lvert M_{500}-0{,}4\rvert\ge0{,}2)\le\boxed{0{,}042}$, donc la réponse est « 0.042 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Chaque pas $X_k$ vaut $+1$ avec la probabilité $p$ et $-1$ avec la probabilité $1-p$, donc $E(X_k)=2p-1$ et $V(X_k)=4p(1-p)$ : A est vraie. On écrit ensuite $S_n=\sum X_k$ et $M_n=S_n/n$, avec $E(M_n)=2p-1$ et $V(M_n)=\frac{4p(1-p)}{n}$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour majorer un écart de $M_n$, on applique la concentration $P(\lvert M_n-(2p-1)\rvert\ge\delta)\le\frac{4p(1-p)}{n\delta^2}$, avec $\delta$ en pas par étape : C est vraie. Pour $S_n$, on écrit $S_n=nM_n$ et $\lvert S_n-n(2p-1)\rvert\ge\varepsilon$ équivaut à $\lvert M_n-(2p-1)\rvert\ge\varepsilon/n$ : il faut donc diviser le seuil par $n$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Exprimer M_n en fonction de N_n.**
On a $S_{1\,000}=2N_{1\,000}-1\,000$, donc $M_{1\,000}=\dfrac{2N_{1\,000}}{1\,000}-1$.
**Étape 2 — Traduire l'inégalité.**
$\lvert M_{1\,000}+0{,}4\rvert<0{,}1$ équivaut à $\left\lvert\dfrac{2N_{1\,000}}{1\,000}-1+0{,}4\right\rvert<0{,}1$, soit $\left\lvert\dfrac{2N_{1\,000}}{1\,000}-0{,}6\right\rvert<0{,}1$.
**Étape 3 — Isoler N_1000 et écarter les distracteurs.**
On obtient $0{,}5<\dfrac{2N_{1\,000}}{1\,000}<0{,}7$, puis $500<2N_{1\,000}<700$, et enfin $250<N_{1\,000}<350$ : proposition D. Les autres encadrements sont décalés ou de mauvaise largeur. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $250<N_{1\,000}<350$ ».`,
    r`**Étape 1 — Écrire la condition sur n.**
Pour $p=0{,}75$, $V(X_k)=4\times0{,}75\times0{,}25=0{,}75$ et $2p-1=0{,}5$. On veut $\dfrac{0{,}75}{n\times0{,}1^2}\le0{,}05$, soit $\dfrac{0{,}75}{0{,}01n}\le0{,}05$.
**Étape 2 — Résoudre l'inéquation.**
Comme $\frac{0{,}75}{0{,}01}=75$, on obtient $\dfrac{75}{n}\le0{,}05$, donc $n\ge\dfrac{75}{0{,}05}=1\,500$.
**Étape 3 — Contrôler.**
Pour $n=1\,500$, le majorant vaut $\frac{75}{1\,500}=0{,}05$. Pour $n=1\,499$, il vaut $\frac{75}{1\,499}\approx0{,}05003>0{,}05$ : le plus petit entier convenable est bien $1\,500$.

> **Conclusion.** Il faut au moins $n=\boxed{1500}$ étapes.`,
    r`**Étape 1 — Calculer la variance d'un pas.**
Pour $p=\frac{1}{6}$, $V(X_k)=4p(1-p)=4\times\frac{1}{6}\times\frac{5}{6}=\frac{20}{36}=\frac{5}{9}$. La dérive vaut $2p-1=\frac{1}{3}-1=-\frac{2}{3}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
$P\left(\left\lvert M_n+\frac{2}{3}\right\rvert\ge\frac{1}{3}\right)\le\dfrac{5/9}{n\times(1/3)^2}=\dfrac{5/9}{n/9}=\dfrac{5}{n}$.
**Étape 3 — Contrôler.**
Pour $n=5$, le majorant vaut $1$ ; pour $n=50$, $0{,}1$ ; pour $n=500$, $0{,}01$. La vitesse moyenne se concentre bien autour de $-\frac{2}{3}$.

> **Conclusion.** On obtient $P\left(\left\lvert M_n+\frac{2}{3}\right\rvert\ge\frac{1}{3}\right)\le\boxed{\dfrac{5}{n}}$, soit [code]5/n[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$V(S_n)=nV(X_1)$ avec $V(X_1)=4p(1-p)>0$ : elle croît avec $n$. $V(M_n)=\frac{V(X_1)}{n}$ décroît quand $n$ augmente : A est vraie. Pour $p=\frac{1}{2}$, $E(S_n)=0$, mais $V(S_n)=n$ et $\sigma(S_n)=\sqrt{n}$ grandit : $S_n$ ne reste pas près de l'origine, B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
L'additivité des variances exige l'indépendance des pas : sans elle, $V(S_n)\ne nV(X_1)$, donc C est vraie. Pour appliquer la concentration à $S_n$, on écrit $S_n=nM_n$ et on remplace le seuil par $\delta/n$ : ne pas diviser le seuil par $n$ donne une majoration incorrecte. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Écrire la condition sur n.**
Pour $p=0{,}8$, $V(X_k)=4\times0{,}8\times0{,}2=0{,}64$ et $2p-1=0{,}6$. On veut $\dfrac{0{,}64}{n\times0{,}05^2}\le0{,}01$.
**Étape 2 — Résoudre l'inéquation.**
Comme $0{,}05^2=0{,}0025$ et $0{,}01\times0{,}0025=0{,}000025$, on obtient $n\ge\dfrac{0{,}64}{0{,}000025}=25\,600$.
**Étape 3 — Contrôler.**
Pour $n=25\,600$, le majorant vaut $\frac{0{,}64}{25\,600\times0{,}0025}=\frac{0{,}64}{64}=0{,}01$. Pour $n=25\,599$, il est légèrement supérieur à $0{,}01$ : le seuil est bien $25\,600$.

> **Conclusion.** Il faut au moins $n=\boxed{25600}$ étapes.`,
    r`**Étape 1 — Traduire l'événement sur N_n/n en termes de M_n.**
$\dfrac{N_n}{n}=\dfrac{1}{2}+\dfrac{S_n}{2n}=\dfrac{1}{2}+\dfrac{M_n}{2}$. Donc $\left\lvert\frac{N_n}{n}-p\right\rvert\ge0{,}05$ équivaut à $\frac{1}{2}\lvert M_n-(2p-1)\rvert\ge0{,}05$, soit $\lvert M_n-(2p-1)\rvert\ge0{,}1$.
**Étape 2 — Majorer par l'inégalité de concentration.**
$P\left(\left\lvert\frac{N_n}{n}-p\right\rvert\ge0{,}05\right)\le\dfrac{4p(1-p)}{n\times0{,}1^2}\le\dfrac{1}{n\times0{,}01}=\dfrac{100}{n}$.
**Étape 3 — Imposer la condition et écarter les distracteurs.**
Il suffit que $\frac{100}{n}\le0{,}05$, soit $n\ge\dfrac{100}{0{,}05}=2\,000$ : proposition B. On retrouve la condition universelle $\frac{1}{4\alpha\delta^2}=\frac{1}{4\times0{,}05\times0{,}0025}=2\,000$. Les autres valeurs oublient un facteur $4$ ou $20$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $n\ge2\,000$ ».`,
    r`**Étape 1 — Rappeler les résultats sur S_n et M_n.**
Pour la marche symétrique, $E(S_n)=0$, $V(S_n)=n$ et $\sigma(S_n)=\sqrt{n}$. Pour la vitesse moyenne, $E(M_n)=0$ et $V(M_n)=\frac{1}{n}$, donc $M_n$ se concentre autour de $0$ par l'inégalité de concentration.
**Étape 2 — Comparer les comportements.**
L'écart type $\sqrt{n}$ de $S_n$ grandit avec $n$ : la position fluctue d'un ordre de grandeur $\sqrt{n}$ et ne reste ni bornée, ni proche de $0$, ni tend vers une limite. En revanche, $M_n=S_n/n$ a un écart type $\frac{1}{\sqrt{n}}$ qui tend vers $0$. C'est exactement la proposition C.
**Étape 3 — Écarter les distracteurs.**
$S_n$ ne tend pas vers $0$ (A fausse), n'est pas bornée (B fausse) et ne tend pas vers $+\infty$ de façon déterministe (D fausse).

> **Conclusion.** La bonne réponse est la proposition C : « $S_n$ a un écart type $\sqrt{n}$ qui grandit, même si $S_n/n$ se concentre autour de $0$ ».`,
    r`**Étape 1 — Se ramener à la vitesse moyenne.**
$N_n=\frac{S_n+n}{2}$, donc $\dfrac{N_n}{n}-\dfrac{1}{2}=\dfrac{S_n}{2n}=\dfrac{M_n}{2}$. L'événement $\left\lvert\frac{N_n}{n}-\frac{1}{2}\right\rvert\ge\frac{1}{8}$ équivaut donc à $\lvert M_n\rvert\ge\frac{1}{4}$.
**Étape 2 — Appliquer l'inégalité de concentration.**
Pour $p=\frac{1}{2}$, $V(X_k)=4\times\frac{1}{2}\times\frac{1}{2}=1$ et $2p-1=0$. Ainsi $P\left(\left\lvert\frac{N_n}{n}-\frac{1}{2}\right\rvert\ge\frac{1}{8}\right)=P\left(\lvert M_n\rvert\ge\frac{1}{4}\right)\le\dfrac{1}{n\times(1/4)^2}=\dfrac{16}{n}$.
**Étape 3 — Contrôler par la loi binomiale.**
$N_n\sim\mathcal B\left(n\,;\,\frac{1}{2}\right)$, donc $V(N_n/n)=\frac{p(1-p)}{n}=\frac{1}{4n}$ et le majorant vaut $\frac{1/(4n)}{(1/8)^2}=\frac{64}{4n}=\frac{16}{n}$. Les deux méthodes concordent.

> **Conclusion.** On obtient $P\left(\left\lvert\dfrac{N_n}{n}-\frac{1}{2}\right\rvert\ge\frac{1}{8}\right)\le\boxed{\dfrac{16}{n}}$, soit [code]16/n[/code].`,
  ],
  "tle-probabilites-p11-s6": [
    r`**Étape 1 — Reconnaître la formule de Vandermonde.** Pour tous entiers $r$, $s$ et $n$, on a $\displaystyle\sum_{k=0}^{n}\binom rk\binom s{n-k}=\binom{r+s}{n}$. Ici $r=3$, $s=2$ et $n=2$.

**Étape 2 — Appliquer la formule.** On obtient $\displaystyle\sum_{k=0}^{2}\binom3k\binom2{2-k}=\binom{5}{2}$.

**Étape 3 — Calculer et vérifier.** On a $\binom52=\dfrac{5\times4}{2}=10$. Terme à terme : $1\times1+3\times2+3\times1=1+6+3=10$. Les deux calculs concordent.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Énoncer la crosse de hockey.** Pour $0\le k\le n$, la formule de la crosse de hockey donne $\displaystyle\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$.

**Étape 2 — Choisir la proposition.** Cette écriture correspond exactement à la proposition C, avec $n+1$ en haut et $k+1$ en bas.

**Étape 3 — Écarter les distracteurs.** A remplace le bas par $k+1$ mais garde $n$ en haut ; B échange les rôles de $n+1$ et $k$ ; D donne seulement le dernier terme. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{n+1}{k+1}$ ».`,
    r`**Étape 1 — Rappeler l'inégalité de Markov.** Si $Z\ge 0$ et $a>0$, alors $P(Z\ge a)\le\dfrac{E(Z)}{a}$.

**Étape 2 — Justifier la majoration.** Sur l'événement $\{Z\ge a\}$, on a $Z\ge a$. En séparant cet événement dans le calcul de l'espérance, on obtient $E(Z)\ge a\,P(Z\ge a)$. En divisant par $a>0$, on retrouve l'inégalité.

**Étape 3 — Comparer à l'énoncé.** L'énoncé donne exactement $P(Z\ge a)\le\dfrac{E(Z)}{a}$ sous les hypothèses $Z\ge 0$ et $a>0$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai » : pour $Z\ge 0$ et $a>0$, $P(Z\ge a)\le\dfrac{E(Z)}{a}$.`,
    r`**Étape 1 — Valider A et B.** Markov donne $P(Z\ge a)\le\dfrac{E(Z)}{a}$ pour $Z\ge 0$ et $a>0$ : A est vraie. Bienaymé–Tchebychev donne $P(\lvert X-E(X)\rvert\ge t)\le\dfrac{V(X)}{t^2}$ pour $t>0$ : B est vraie.

**Étape 2 — Valider C.** Hoeffding affirme que $P(\lvert F_n-p\rvert\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$ pour $\varepsilon>0$ : C est vraie.

**Étape 3 — Réfuter D.** Markov majore par $\dfrac{E(Z)}{a}$ et non par $\dfrac{a}{E(Z)}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(Z\ge a)\le\dfrac{E(Z)}{a}$ pour $Z\ge 0$ et $a>0$ », la proposition B : « $P(\lvert X-E(X)\rvert\ge t)\le\dfrac{V(X)}{t^2}$ pour $t>0$ » et la proposition C : « $P(\lvert F_n-p\rvert\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$ pour $\varepsilon>0$ ».`,
    r`**Étape 1 — Repérer l'exposant dans Hoeffding.** L'inégalité de Hoeffding s'écrit $P(\lvert F_n-p\rvert\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$. L'exposant sans le signe moins est donc $2n\varepsilon^2$.

**Étape 2 — Remplacer les valeurs.** Avec $n=100$ et $\varepsilon=0{,}1$, on a $\varepsilon^2=0{,}01$, donc $2n\varepsilon^2=2\times100\times0{,}01$.

**Étape 3 — Calculer.** On obtient $2\times1=2$. La majoration de Hoeffding vaut alors $2e^{-2}\approx0{,}271$, ce qui est cohérent avec une probabilité.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Reconnaître la crosse de hockey.** Pour $0\le k\le n$, on sait que $\displaystyle\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$.

**Étape 2 — Identifier les paramètres.** Ici $k=2$ et $n=5$. La somme vaut donc $\displaystyle\sum_{j=2}^{5}\binom j2=\binom{6}{3}$.

**Étape 3 — Calculer et vérifier.** On a $\binom63=\dfrac{6\times5\times4}{3\times2\times1}=20$. Terme à terme : $1+3+6+10=20$. Les deux résultats concordent.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Énoncer l'inclusion-exclusion.** Pour trois ensembles finis, on a $\lvert A\cup B\cup C\rvert=\lvert A\rvert+\lvert B\rvert+\lvert C\rvert-\lvert A\cap B\rvert-\lvert A\cap C\rvert-\lvert B\cap C\rvert+\lvert A\cap B\cap C\rvert$.

**Étape 2 — Choisir la proposition.** On retire les trois intersections deux à deux, puis on rajoute l'intersection triple qui a été retirée trop de fois. Cela correspond exactement à la proposition A.

**Étape 3 — Écarter les distracteurs.** B retranche l'intersection triple, C l'oublie et D ajoute les intersections deux à deux. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert A\rvert+\lvert B\rvert+\lvert C\rvert-\lvert A\cap B\rvert-\lvert A\cap C\rvert-\lvert B\cap C\rvert+\lvert A\cap B\cap C\rvert$ ».`,
    r`**Étape 1 — Rappeler l'hypothèse de Markov.** L'inégalité de Markov $P(Z\ge a)\le\dfrac{E(Z)}{a}$ suppose que la variable $Z$ est positive, c'est-à-dire $Z\ge 0$, et que $a>0$.

**Étape 2 — Donner un contre-exemple.** Si $Z=-1$ presque sûrement et $a=1$, alors $Z$ prend une valeur négative, $P(Z\ge 1)=0$ et $\dfrac{E(Z)}{a}=\dfrac{-1}{1}=-1$. On aurait $0\le -1$, ce qui est faux.

**Étape 3 — Conclure.** L'inégalité ne s'applique donc pas à toute variable aléatoire : la condition de positivité est indispensable. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : Markov exige $Z\ge 0$ et $a>0$.`,
    r`**Étape 1 — Appliquer Bienaymé–Tchebychev.** Pour $V(X)=4$, l'inégalité donne $P(\lvert X-E(X)\rvert\ge t)\le\dfrac{4}{t^2}$. Pour $t=4$, on obtient $\dfrac{4}{16}=\dfrac14$ : A est vraie. Pour $t=8$, on obtient $\dfrac{4}{64}=\dfrac1{16}$ : C est vraie.

**Étape 2 — Valider B.** Pour $t=2$, la majoration vaut $\dfrac{4}{2^2}=1$. Or toute probabilité est inférieure ou égale à $1$ : l'inégalité est donc vraie (mais peu informative). B est vraie.

**Étape 3 — Réfuter D.** Pour $t=4$, la majoration garantie est $\dfrac14$, pas $\dfrac18$. Par exemple, $X$ valant $\pm4$ avec la probabilité $\dfrac18$ chacune et $0$ sinon a pour variance $4$ et $P(\lvert X\rvert\ge4)=\dfrac14>\dfrac18$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(\lvert X-E(X)\rvert\ge 4)\le\dfrac14$ », la proposition B : « $P(\lvert X-E(X)\rvert\ge 2)\le 1$ » et la proposition C : « $P(\lvert X-E(X)\rvert\ge 8)\le\dfrac1{16}$ ».`,
    r`**Étape 1 — Appliquer Markov.** Comme $Z\ge 0$ et $20>0$, l'inégalité de Markov donne $P(Z\ge 20)\le\dfrac{E(Z)}{20}$.

**Étape 2 — Remplacer l'espérance.** Avec $E(Z)=5$, on obtient $P(Z\ge 20)\le\dfrac{5}{20}$.

**Étape 3 — Simplifier.** On a $\dfrac{5}{20}=\dfrac14=0{,}25$. Cette valeur est bien comprise entre $0$ et $1$ ; c'est une majoration, pas nécessairement la probabilité exacte.

> **Conclusion.** La valeur cherchée est $\boxed{0.25}$.`,
    r`**Étape 1 — Reconnaître Vandermonde.** Pour tous entiers $r$, $s$ et $n$, on a $\displaystyle\sum_{k=0}^{n}\binom rk\binom s{n-k}=\binom{r+s}{n}$.

**Étape 2 — Identifier les paramètres.** Ici $r=5$, $s=4$ et $n=3$, donc $\displaystyle\sum_{k=0}^{3}\binom5k\binom4{3-k}=\binom{9}{3}$.

**Étape 3 — Calculer.** On obtient $\binom93=\dfrac{9\times8\times7}{3\times2\times1}=84$. Le résultat est cohérent : la somme compte les choix de $3$ objets parmi $9$.

> **Conclusion.** La valeur cherchée est $\boxed{84}$.`,
    r`**Étape 1 — Appliquer l'inclusion-exclusion.** Pour $A$ le tennis et $B$ le basket, on a $\lvert A\cup B\rvert=\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$.

**Étape 2 — Remplacer les effectifs.** On obtient $\lvert A\cup B\rvert=25+20-10=35$.

**Étape 3 — Choisir la proposition.** Le nombre de personnes pratiquant au moins l'un des deux sports est $35$, ce qui correspond à la proposition D. La valeur $45$ oublie l'intersection, $25$ est seulement le tennis et $30$ ne correspond pas au calcul.

> **Conclusion.** La bonne réponse est la proposition D : « $35$ ».`,
    r`**Étape 1 — Rappeler la bonne formule.** L'inégalité de Bienaymé–Tchebychev s'écrit $P(\lvert X-E(X)\rvert\ge t)\le\dfrac{V(X)}{t^2}$ pour $t>0$ : le dénominateur contient $t^2$.

**Étape 2 — Donner un contre-exemple.** Soit $X$ prenant les valeurs $0{,}5$ et $-0{,}5$ avec la probabilité $\dfrac12$ chacune. Alors $E(X)=0$ et $V(X)=0{,}25$. Pour $t=0{,}5$, la formule de l'énoncé donnerait $P(\lvert X\rvert\ge0{,}5)\le\dfrac{0{,}25}{0{,}5}=0{,}5$, alors que $P(\lvert X\rvert\ge0{,}5)=1$.

**Étape 3 — Conclure.** L'énoncé omet le carré et écrit une inégalité fausse. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux » : on divise par $t^2$ et non par $t$.`,
    r`**Étape 1 — Valider A.** L'inégalité de Hoeffding affirme que $P(\lvert F_n-p\rvert\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$ pour $\varepsilon>0$ : A est vraie.

**Étape 2 — Valider B et C.** On a $V(F_n)=\dfrac{p(1-p)}{n}$. Bienaymé–Tchebychev donne donc $P(\lvert F_n-p\rvert\ge\varepsilon)\le\dfrac{p(1-p)}{n\varepsilon^2}$ : B est vraie. D'autre part, comme $E(F_n)=p$, C est vraie.

**Étape 3 — Réfuter D.** Hoeffding comporte $\varepsilon^2$ dans l'exposant, et non $\varepsilon$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(\lvert F_n-p\rvert\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$ », la proposition B : « $P(\lvert F_n-p\rvert\ge\varepsilon)\le\dfrac{p(1-p)}{n\varepsilon^2}$ » et la proposition C : « $E(F_n)=p$ ».`,
    r`**Étape 1 — Calculer la variance de $F_n$.** Pour $p=0{,}2$ et $n=50$, on a $V(F_n)=\dfrac{p(1-p)}{n}=\dfrac{0{,}2\times0{,}8}{50}=\dfrac{0{,}16}{50}=0{,}0032$.

**Étape 2 — Appliquer Bienaymé–Tchebychev.** Comme $E(F_n)=p=0{,}2$, on obtient $P(\lvert F_n-0{,}2\rvert\ge0{,}1)\le\dfrac{V(F_n)}{0{,}1^2}$.

**Étape 3 — Calculer la majoration.** On a $\dfrac{0{,}0032}{0{,}01}=0{,}32$. La majoration vaut donc $0{,}32$.

> **Conclusion.** La valeur cherchée est $\boxed{0.32}$.`,
    r`**Étape 1 — Compter les pointages.** Chacune des $15$ personnes serre la main de $14$ autres personnes. Le nombre de pointages est donc $15\times14=210$.

**Étape 2 — Éliminer le double comptage.** Chaque poignée de main est comptée deux fois, une fois par chacun des deux participants. Le nombre de poignées est donc $\dfrac{15\times14}{2}$.

**Étape 3 — Calculer.** On obtient $\dfrac{210}{2}=105$. On retrouve bien $\binom{15}{2}=\dfrac{15\times14}{2}=105$.

> **Conclusion.** La valeur cherchée est $\boxed{105}$.`,
    r`**Étape 1 — Reconnaître la crosse de hockey.** Pour $0\le k\le n$, on a $\displaystyle\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$.

**Étape 2 — Identifier les paramètres.** Ici $k=3$ et $n=7$, donc $\displaystyle\sum_{j=3}^{7}\binom j3=\binom{8}{4}$.

**Étape 3 — Calculer et choisir.** On obtient $\binom84=\dfrac{8\times7\times6\times5}{4\times3\times2\times1}=70$. C'est la proposition B ; $35$ est $\binom74$, $56$ est $\binom83$ et $28$ est $\binom82$.

> **Conclusion.** La bonne réponse est la proposition B : « $70$ ».`,
    r`**Étape 1 — Appliquer Bienaymé–Tchebychev.** Avec $E(X)=10$ et $V(X)=4$, pour $t=6$ on obtient $P(\lvert X-10\rvert\ge6)\le\dfrac{4}{6^2}=\dfrac{4}{36}=\dfrac19$.

**Étape 2 — Passer à l'événement contraire.** Les événements $\lvert X-10\rvert<6$ et $\lvert X-10\rvert\ge6$ sont contraires. Donc $P(\lvert X-10\rvert<6)=1-P(\lvert X-10\rvert\ge6)$.

**Étape 3 — Minorer.** On en déduit $P(\lvert X-10\rvert<6)\ge1-\dfrac19=\dfrac89$. C'est la proposition C ; $\dfrac19$ est la majoration de l'événement contraire.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac89$ ».`,
    r`**Étape 1 — Compter les paires ordonnées.** Pour former une paire d'éléments distincts en tenant compte de l'ordre, on choisit le premier élément de $n$ façons et le second de $n-1$ façons : il y a $n(n-1)$ paires ordonnées.

**Étape 2 — Passer aux paires non ordonnées.** Chaque paire $\{a\,;\,b\}$ est obtenue deux fois, sous les formes $(a,b)$ et $(b,a)$. Le nombre de paires est donc $\dfrac{n(n-1)}{2}$.

**Étape 3 — Conclure.** Par définition, ce nombre de paires est aussi $\binom n2$. Ainsi $\binom n2=\dfrac{n(n-1)}2$ : c'est le double comptage. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $\binom n2=\dfrac{n(n-1)}2$.`,
    r`**Étape 1 — Valider A.** La formule de Vandermonde donne $\displaystyle\sum_{k=0}^{n}\binom rk\binom s{n-k}=\binom{r+s}{n}$ : A est vraie.

**Étape 2 — Valider B et C.** La crosse de hockey donne $\displaystyle\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$ : B est vraie. Pour deux ensembles, l'inclusion-exclusion donne $\lvert A\cup B\rvert=\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$ : C est vraie.

**Étape 3 — Réfuter D.** Pour $r=s=n=1$, la somme vaut $2$ tandis que le membre de droite de D vaut $\binom22=1$ : c'est faux. Plus généralement, Vandermonde donne $\binom{r+s}{n}$ et non $\binom{r+s}{n+1}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\sum_{k=0}^{n}\binom rk\binom s{n-k}=\binom{r+s}{n}$ », la proposition B : « $\displaystyle\sum_{j=k}^{n}\binom jk=\binom{n+1}{k+1}$ » et la proposition C : « $\lvert A\cup B\rvert=\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$ ».`,
  ],
  "1re-variables-aleatoires-p11-s6": [
    r`**Étape 1 — Rappeler la linéarité de l'espérance.** Pour toutes variables aléatoires $X$ et $Y$, on a $E(X+Y)=E(X)+E(Y)$, sans hypothèse d'indépendance.

**Étape 2 — Remplacer les données.** L'énoncé donne $E(X)=3$ et $E(Y)=5$. On obtient donc $E(X+Y)=3+5$.

**Étape 3 — Calculer.** On trouve $E(X+Y)=8$. Aucune information sur la loi jointe de $X$ et $Y$ n'est nécessaire : la linéarité est toujours valable.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Rappeler les propriétés générales.** La linéarité de l'espérance $E(X+Y)=E(X)+E(Y)$ est toujours vraie. En revanche, $E(XY)=E(X)E(Y)$ et $V(X+Y)=V(X)+V(Y)$ exigent l'indépendance de $X$ et $Y$.

**Étape 2 — Choisir la bonne proposition.** Seule l'égalité $E(X+Y)=E(X)+E(Y)$ est vraie sans condition, ce qui correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.** La proposition A est fausse pour des variables dépendantes, par exemple $Y=X$ avec $E(X)=0$ et $E(X^2)=1$. La proposition B est fausse de même, car $V(2X)=4V(X)\ne 2V(X)$ en général. La proposition D confond somme et produit.

> **Conclusion.** La bonne réponse est la proposition C : « $E(X+Y)=E(X)+E(Y)$ ».`,
    r`**Étape 1 — Énoncer la linéarité.** L'espérance est linéaire : pour toutes variables aléatoires $X$ et $Y$ dont les espérances existent, $E(X+Y)=E(X)+E(Y)$.

**Étape 2 — Vérifier l'absence de condition.** Cette propriété ne demande aucune hypothèse d'indépendance. Elle se démontre en regroupant les issues selon les valeurs prises par $X$ et par $Y$.

**Étape 3 — Conclure.** L'égalité est vraie pour toutes variables aléatoires $X$ et $Y$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour toutes variables aléatoires $X$ et $Y$, on a $E(X+Y)=E(X)+E(Y)$.`,
    r`**Étape 1 — Valider A et C.** Les variables $X$ et $Y$ sont indépendantes, donc $E(XY)=E(X)E(Y)=2\times 5=10$ : A est vraie. La linéarité donne aussi $E(X+Y)=E(X)+E(Y)=2+5=7$ : C est vraie.

**Étape 2 — Valider B.** Pour des variables indépendantes, les variances s'additionnent : $V(X+Y)=V(X)+V(Y)=3+4=7$ : B est vraie.

**Étape 3 — Réfuter D.** On a $E(XY)=10$, et non $7$. La valeur $7$ est $E(X+Y)$, ce qui confond produit et somme. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(XY)=10$ », la proposition B : « $V(X+Y)=7$ » et la proposition C : « $E(X+Y)=7$ ».`,
    r`**Étape 1 — Rappeler la propriété d'additivité.** Si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.

**Étape 2 — Remplacer les données.** L'énoncé donne $V(X)=2$ et $V(Y)=6$. On obtient donc $V(X+Y)=2+6$.

**Étape 3 — Calculer et vérifier.** On trouve $V(X+Y)=8$. L'indépendance est indispensable : sans elle, il faudrait ajouter un terme de covariance, et la variance de la somme pourrait être différente de $8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Calculer $E(XY)$.** Les variables $X$ et $Y$ sont indépendantes, donc $E(XY)=E(X)E(Y)=4\times 3=12$.

**Étape 2 — Calculer $E(X+Y)$.** La linéarité de l'espérance donne $E(X+Y)=E(X)+E(Y)=4+3=7$, sans condition d'indépendance.

**Étape 3 — Former la différence.** On obtient $E(XY)-E(X+Y)=12-7=5$. Il ne faut pas confondre $E(XY)$, qui vaut ici $12$ grâce à l'indépendance, avec $E(X)E(Y)$ pour une somme.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Énoncer l'inégalité de Markov.** Si $X\ge 0$ et $a>0$, alors $P(X\ge a)\le \frac{E(X)}{a}$.

**Étape 2 — Remplacer les données.** Ici $E(X)=6$ et $a=10$, donc $P(X\ge 10)\le \frac{6}{10}$. Le majorant vaut $m=\frac{6}{10}=0{,}6$.

**Étape 3 — Choisir la proposition.** La valeur $0{,}6$ correspond à la proposition C. La valeur $1{,}5$ serait $\frac{a}{E(X)}$, et $0{,}4$ est $1-0{,}6$. Le majorant est bien inférieur à $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}6$ ».`,
    r`**Étape 1 — Rappeler la formule.** Pour deux variables aléatoires indépendantes $X$ et $Y$, on a $V(X+Y)=V(X)+V(Y)$.

**Étape 2 — Expliquer le rôle de l'indépendance.** Sans indépendance, $V(X+Y)=V(X)+V(Y)+2\,\text{Cov}(X,Y)$, où la covariance mesure la dépendance entre $X$ et $Y$. L'hypothèse d'indépendance annule cette covariance.

**Étape 3 — Conclure.** La variance de la somme se réduit alors à la somme des variances. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $X$ et $Y$ sont indépendantes, alors $V(X+Y)=V(X)+V(Y)$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité de Markov concerne les variables positives ou nulles : A est vraie. Pour $X\ge 0$ et $a>0$, elle s'écrit $P(X\ge a)\le \frac{E(X)}{a}$ : B est vraie.

**Étape 2 — Réfuter C.** L'inégalité donne un majorant et non un minorant. Avec $X$ prenant les valeurs $0$ et $10$ avec la probabilité $\frac12$ chacune, $E(X)=5$ et $P(X\ge 8)=\frac12$, tandis que $\frac{E(X)}{8}=0{,}625$ : on n'a pas $P(X\ge 8)\ge 0{,}625$. C est fausse.

**Étape 3 — Valider D.** Avec $X\ge 0$, $E(X)=10$ et $a=20$, Markov donne $P(X\ge 20)\le \frac{10}{20}=0{,}5$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Markov s'applique lorsque $X\ge 0$. », la proposition B : « Pour $X\ge 0$ et $a>0$, on a $P(X\ge a)\le \frac{E(X)}{a}$. » et la proposition D : « Si $X\ge 0$, $E(X)=10$ et $a=20$, alors $P(X\ge 20)\le 0{,}5$. ».`,
    r`**Étape 1 — Écrire l'inégalité de Bienaymé-Tchebychev.** Pour tout réel $\delta>0$, on a $P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$.

**Étape 2 — Remplacer les données.** Ici $V(X)=4$ et $\delta=4$, donc $\frac{V(X)}{\delta^2}=\frac{4}{4^2}=\frac{4}{16}$.

**Étape 3 — Calculer.** On obtient $\frac{4}{16}=\frac14=0{,}25$. C'est bien le majorant annoncé par l'inégalité pour $P\bigl(\lvert X-10\rvert\ge 4\bigr)$.

> **Conclusion.** La valeur cherchée est $\boxed{0.25}$.`,
    r`**Étape 1 — Identifier la variable étudiée.** Par linéarité de l'espérance, $E\left(\frac{X_n}{n}\right)=\frac{1}{n}E(X_n)=\frac{np}{n}=p$, où $X_n$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$.

**Étape 2 — Calculer sa variance.** Comme $V(X_n)=np(1-p)$, on a $V\left(\frac{X_n}{n}\right)=\frac{1}{n^2}V(X_n)=\frac{p(1-p)}{n}$.

**Étape 3 — Appliquer Bienaymé-Tchebychev.** On obtient $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$. C'est la proposition A. Les autres propositions inversent numérateur et dénominateur ou oublient un facteur $n$.

> **Conclusion.** La bonne réponse est la proposition A : « $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$ ».`,
    r`**Étape 1 — Énoncer l'inégalité.** Pour toute variable aléatoire $X$ d'espérance et de variance finies et tout réel $\delta>0$, l'inégalité de Bienaymé-Tchebychev s'écrit $P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$.

**Étape 2 — Interpréter.** L'écart $\lvert X-E(X)\rvert$ mesure la distance de $X$ à sa moyenne. L'inégalité contrôle la probabilité que cet écart dépasse $\delta$ à l'aide de la variance.

**Étape 3 — Conclure.** La formule est vraie pour toute variable aléatoire $X$ et tout $\delta>0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour toute variable aléatoire $X$ et tout réel $\delta>0$, on a $P\left(\lvert X-E(X)\rvert\ge \delta\right)\le \frac{V(X)}{\delta^2}$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité de Bienaymé-Tchebychev donne $P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$ : A est vraie. En passant à l'événement contraire, on obtient $P\bigl(\lvert X-E(X)\rvert<\delta\bigr)=1-P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\ge 1-\frac{V(X)}{\delta^2}$ : B est vraie.

**Étape 2 — Valider C.** Avec $V(X)=1$ et $\delta=2$, on a $\frac{V(X)}{\delta^2}=\frac{1}{4}$, donc $P\bigl(\lvert X-E(X)\rvert\ge 2\bigr)\le \frac14$ : C est vraie.

**Étape 3 — Réfuter D.** La proposition D majore une probabilité de l'événement contraire. Or $P\bigl(\lvert X-E(X)\rvert<2\bigr)\ge 1-\frac14=\frac34$, et non une majoration par $\frac14$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$ », la proposition B : « $P\bigl(\lvert X-E(X)\rvert<\delta\bigr)\ge 1-\frac{V(X)}{\delta^2}$ » et la proposition C : « Si $V(X)=1$ et $\delta=2$, alors $P\bigl(\lvert X-E(X)\rvert\ge 2\bigr)\le \frac14$. ».`,
    r`**Étape 1 — Appliquer la loi faible des grands nombres.** Pour $X_n$ de loi binomiale $\mathcal{B}(n\,;\,p)$ et $\varepsilon>0$, on a $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$.

**Étape 2 — Remplacer les données.** Ici $n=100$, $p=0{,}5$ et $\varepsilon=0{,}2$. Le majorant vaut $b=\frac{0{,}5\times 0{,}5}{100\times 0{,}2^2}$.

**Étape 3 — Calculer.** On a $0{,}5\times 0{,}5=0{,}25$ et $100\times 0{,}04=4$, donc $b=\frac{0{,}25}{4}=0{,}0625$. Ainsi $10000b=10000\times 0{,}0625=625$.

> **Conclusion.** La valeur cherchée est $\boxed{625}$.`,
    r`**Étape 1 — Énoncer l'inégalité de Markov.** Si $X\ge 0$ et $a>0$, alors $P(X\ge a)\le \frac{E(X)}{a}$.

**Étape 2 — Remplacer les données.** Ici $E(X)=12$ et $a=30$, donc $P(X\ge 30)\le \frac{12}{30}$. Le majorant vaut $m=\frac{12}{30}=0{,}4$.

**Étape 3 — Choisir la proposition.** La valeur $0{,}4$ correspond à la proposition D. La valeur $2{,}5$ serait $\frac{a}{E(X)}$, et $0{,}6$ est $1-0{,}4$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}4$ ».`,
    r`**Étape 1 — Passer à l'événement contraire.** L'inégalité de Bienaymé-Tchebychev donne $P\bigl(\lvert X-E(X)\rvert\ge \delta\bigr)\le \frac{V(X)}{\delta^2}$. Pour l'événement contraire, $P\bigl(\lvert X-E(X)\rvert<\delta\bigr)\ge 1-\frac{V(X)}{\delta^2}$.

**Étape 2 — Remplacer les données.** Ici $V(X)=4$ et $\delta=4$, donc $\frac{V(X)}{\delta^2}=\frac{4}{16}=\frac14$. La borne inférieure vaut $1-\frac14=\frac34=0{,}75$.

**Étape 3 — Multiplier par 100.** On obtient $100\times\left(1-\frac{V(X)}{\delta^2}\right)=100\times 0{,}75=75$. La probabilité que $X$ reste à moins de $4$ de $5$ est donc au moins $75\%$.

> **Conclusion.** La valeur cherchée est $\boxed{75}$.`,
    r`**Étape 1 — Valider A.** Les variables $X$ et $Y$ sont indépendantes, donc $E(XY)=E(X)E(Y)=3\times 4=12$. La proposition A est vraie.

**Étape 2 — Écarter B et C.** La linéarité donne $E(X+Y)=E(X)+E(Y)=3+4=7$, et non $12$ : C est fausse. Comme $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)=2+5=7$, et non $3$ : B est fausse.

**Étape 3 — Écarter D.** Aucune règle générale ne donne $V(XY)=V(X)V(Y)$ : la proposition D, qui vaut $10=2\times 5$, est fausse. Les variances ne se multiplient pas de cette façon.

> **Conclusion.** La bonne réponse est la proposition A : « $E(XY)=12$ ».`,
    r`**Étape 1 — Rappeler la propriété.** Si $X$ et $Y$ sont deux variables aléatoires indépendantes, alors $E(XY)=E(X)E(Y)$.

**Étape 2 — Interpréter.** L'indépendance signifie que la valeur prise par l'une n'influence pas la loi de l'autre. L'espérance du produit se factorise alors en produit des espérances.

**Étape 3 — Conclure.** Cette factorisation n'est pas vraie pour des variables dépendantes en général, mais elle est toujours vraie sous l'hypothèse d'indépendance. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : si $X$ et $Y$ sont indépendantes, alors $E(XY)=E(X)E(Y)$.`,
    r`**Étape 1 — Valider A.** Par linéarité, $E\left(\frac{X_n}{n}\right)=\frac{1}{n}E(X_n)=\frac{np}{n}=p$ : A est vraie.

**Étape 2 — Valider B et C.** La variance de $X_n$ vaut $np(1-p)$, donc $V\left(\frac{X_n}{n}\right)=\frac{1}{n^2}np(1-p)=\frac{p(1-p)}{n}$ : B est vraie. En appliquant Bienaymé-Tchebychev à $\frac{X_n}{n}$, dont l'espérance est $p$ et la variance $\frac{p(1-p)}{n}$, on obtient l'inégalité de la proposition C : C est vraie.

**Étape 3 — Réfuter D.** La loi faible des grands nombres est une affirmation de probabilité : elle dit que $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)$ tend vers $0$, ou fournit la majoration de C. Elle n'affirme pas l'égalité certaine $\frac{X_n}{n}=p$ pour tout $n$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E\left(\frac{X_n}{n}\right)=p$ », la proposition B : « $V\left(\frac{X_n}{n}\right)=\frac{p(1-p)}{n}$ » et la proposition C : « Pour tout $\varepsilon>0$, $P\left(\left\lvert\frac{X_n}{n}-p\right\rvert\ge \varepsilon\right)\le \frac{p(1-p)}{n\varepsilon^2}$. ».`,
    r`**Étape 1 — Appliquer Markov.** Pour $X\ge 0$ et tout $a>0$, on a $P(X\ge a)\le \frac{E(X)}{a}$. Ici $E(X)=0$, donc $P(X\ge a)\le 0$.

**Étape 2 — Exploiter le majorant nul.** Une probabilité est toujours positive ou nulle. Ainsi $0\le P(X\ge a)\le 0$, ce qui impose $P(X\ge a)=0$ pour tout $a>0$.

**Étape 3 — Conclure et choisir.** L'événement $X>0$ est la réunion des événements $X\ge \frac1m$ pour $m\ge 1$, tous de probabilité nulle. Donc $P(X>0)=0$ et $P(X=0)=1$. Cela correspond à la proposition B. Les autres propositions contredisent l'inégalité de Markov.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout $a>0$, $P(X\ge a)=0$, donc $X=0$ avec la probabilité $1$. ».`,
  ],
  "tle-probabilites-p7-s2": [
    r`**Étape 1 — Utiliser la linéarité de l'espérance.** 
On sait que $E(X_n)=np$. Donc :
$$E(Z_n)=E\left(\frac{X_n-np}{\sqrt{np(1-p)}}\right)=\frac{E(X_n)-np}{\sqrt{np(1-p)}}=\frac{np-np}{\sqrt{np(1-p)}}=0.$$

**Étape 2 — Utiliser les propriétés de la variance.** 
La variance est multipliée par le carré de l'inverse du coefficient. Comme $V(X_n)=np(1-p)$ :
$$V(Z_n)=\frac{V(X_n)}{np(1-p)}=\frac{np(1-p)}{np(1-p)}=1.$$

**Étape 3 — Conclure.** 
La variable centrée réduite $Z_n$ a bien une espérance nulle et une variance égale à $1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $E(Z_n)=0$ et $V(Z_n)=1$ ».`,
    r`**Étape 1 — Écrire la variance de $X_n$.** 
Pour $X_n\sim\mathcal B(n\,;\,p)$ :
$$V(X_n)=np(1-p).$$

**Étape 2 — Remplacer $n=100$ et $p=0{,}5$.** 
$$V(X_n)=100\times0{,}5\times0{,}5=25.$$

**Étape 3 — Prendre la racine carrée.** 
$$\sigma(X_n)=\sqrt{25}=5.$$
On peut vérifier que la fréquence $F_n=\frac{X_n}{100}$ a pour écart type $\frac{5}{100}=0{,}05$, ce qui est cohérent avec $\sqrt{\frac{0{,}25}{100}}=0{,}05$.

> **Conclusion.** On a $\sigma(X_n)=\boxed{5}$.`,
    r`**Étape 1 — Rappeler le théorème de Moivre–Laplace.** 
Le théorème affirme que, pour $n$ assez grand, la loi de $Z_n=\frac{X_n-np}{\sqrt{np(1-p)}}$ est proche de la loi normale centrée réduite. Il s'agit d'une limite quand $n\to+\infty$.

**Étape 2 — Distinguer « proche » et « égale ».** 
Pour un $n$ fini, la variable $X_n$ prend des valeurs entières $0,1,\dots,n$ : sa loi est discrète, donc elle ne peut pas être exactement une loi normale, qui est continue et strictement positive sur $\mathbb R$.

**Étape 3 — Conclure.** 
L'affirmation « pour tout $n\ge1$, $Z_n$ suit exactement $\mathcal N(0\,;\,1)$ » est fausse : c'est une approximation asymptotique. La réponse est « faux ».

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Relire les quantiles du cours.** 
Pour $Z\sim\mathcal N(0\,;\,1)$, les valeurs usuelles sont :
$$P(\lvert Z\rvert\le1{,}96)\approx0{,}95,\quad P(\lvert Z\rvert\le1{,}645)\approx0{,}90,\quad P(\lvert Z\rvert\le2{,}576)\approx0{,}99.$$

**Étape 2 — Identifier le seuil demandé.** 
On cherche $u$ tel que $P(-u\le Z\le u)\approx0{,}95$, c'est-à-dire $P(\lvert Z\rvert\le u)\approx0{,}95$. La valeur correspondante est $u=1{,}96$.

**Étape 3 — Conclure.** 
La proposition A est correcte. La valeur $2$ donnerait environ $0{,}954$ et $1{,}645$ environ $0{,}90$ : $1{,}96$ est bien le quantile à $95\,\%$.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}96$ ».`,
    r`**Étape 1 — Écrire la variance.** 
Pour $n=400$ et $p=0{,}5$ :
$$V(X_n)=np(1-p)=400\times0{,}5\times0{,}5=100.$$

**Étape 2 — Prendre la racine carrée.** 
$$\sigma(X_n)=\sqrt{100}=10.$$

**Étape 3 — Vérifier.** 
On pouvait aussi écrire $\sigma(X_n)=\sqrt n\,\sqrt{p(1-p)}=20\times0{,}5=10$. L'écart type de la fréquence associée vaut alors $\frac{10}{400}=0{,}025$, ce qui correspond à $\sqrt{\frac{0{,}25}{400}}$.

> **Conclusion.** On a $\sigma(X_n)=\boxed{10}$.`,
    r`**Étape 1 — Diviser numérateur et dénominateur par $n$.** 
On a :
$$Z_n=\frac{X_n-np}{\sqrt{np(1-p)}}=\frac{n\left(\frac{X_n}{n}-p\right)}{\sqrt{n^2\,p(1-p)}}.$$

**Étape 2 — Simplifier la racine.** 
Comme $n>0$, $\sqrt{n^2p(1-p)}=n\sqrt{p(1-p)}$. Donc :
$$Z_n=\frac{n(F_n-p)}{n\sqrt{p(1-p)}}=\frac{F_n-p}{\sqrt{p(1-p)}}.$$

**Étape 3 — Faire apparaître l'écart type de $F_n$.** 
Or $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$. En divisant numérateur et dénominateur par $\sqrt n$ :
$$Z_n=\frac{F_n-p}{\sqrt{p(1-p)}/\sqrt n}=\frac{F_n-p}{\sqrt{p(1-p)/n}}.$$
La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{F_n-p}{\sqrt{p(1-p)/n}}$ ».`,
    r`**Étape 1 — Calculer $p(1-p)$.** 
Avec $p=0{,}4$ :
$$p(1-p)=0{,}4\times0{,}6=0{,}24.$$

**Étape 2 — Calculer la variance de $X_n$.** 
$$V(X_n)=np(1-p)=400\times0{,}24=96.$$

**Étape 3 — Prendre la racine et arrondir.** 
$$\sigma(X_n)=\sqrt{96}\approx9{,}797959.$$
À $10^{-3}$ près, on obtient $9{,}798$. On peut vérifier que $9{,}798^2\approx95{,}999$, proche de $96$.

> **Conclusion.** La valeur approchée demandée est $\boxed{9.798}$.`,
    r`**Étape 1 — Reconnaître un quantile.** 
La valeur $1{,}645$ est le quantile de la loi normale centrée réduite associé à une probabilité bilatérale de $0{,}90$.

**Étape 2 — Écrire l'égalité.** 
Pour $Z\sim\mathcal N(0\,;\,1)$ :
$$P(-1{,}645\le Z\le1{,}645)\approx0{,}90.$$

**Étape 3 — Conclure.** 
La proposition D est correcte. La valeur $0{,}95$ correspondrait à $1{,}96$ et la valeur $0{,}99$ à $2{,}576$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}90$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $E(Z_n)=\frac{E(X_n)-np}{\sqrt{np(1-p)}}=0$. A est vraie.
- B : $V(Z_n)=\frac{V(X_n)}{np(1-p)}=\frac{np(1-p)}{np(1-p)}=1$. B est vraie.

**Étape 2 — Vérifier C.** 
En divisant numérateur et dénominateur par $n$ :
$$Z_n=\frac{F_n-p}{\sqrt{p(1-p)/n}}.$$
C est vraie.

**Étape 3 — Éliminer D.** 
La loi de $X_n$ est une loi binomiale, discrète, pour tout $n$ fini ; elle n'est jamais exactement une loi normale. Le théorème de Moivre–Laplace ne donne qu'une approximation pour $n$ grand. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(Z_n)=0$. », la proposition B : « $V(Z_n)=1$. » et la proposition C : « $Z_n=\dfrac{F_n-p}{\sqrt{p(1-p)/n}}$. ».`,
    r`**Étape 1 — Calculer $p(1-p)$.** 
Avec $p=0{,}3$ :
$$p(1-p)=0{,}3\times0{,}7=0{,}21.$$

**Étape 2 — Calculer la variance.** 
$$V(X_n)=np(1-p)=1000\times0{,}21=210.$$

**Étape 3 — Prendre la racine et arrondir.** 
$$\sigma(X_n)=\sqrt{210}\approx14{,}491377.$$
À $10^{-3}$ près, on obtient $14{,}491$. La variance de la fréquence vaut alors $\frac{0{,}21}{1000}=0{,}00021$.

> **Conclusion.** La valeur approchée demandée est $\boxed{14.491}$.`,
    r`**Étape 1 — Relire les quantiles usuels.** 
Pour $Z\sim\mathcal N(0\,;\,1)$ :
$$P(-1{,}645\le Z\le1{,}645)\approx0{,}90.$$

**Étape 2 — Identifier $u$.** 
Le réel $u>0$ cherché vérifie $P(-u\le Z\le u)\approx0{,}90$, donc $u=1{,}645$.

**Étape 3 — Conclure.** 
La valeur à $10^{-3}$ près est $1{,}645$. On peut vérifier que $1{,}645$ est bien compris entre $1{,}96$ (pour $95\,\%$) et $0$ (pour $0\,\%$), ce qui est cohérent.

> **Conclusion.** On a $u=\boxed{1.645}$.`,
    r`**Étape 1 — Calculer l'espérance.** 
Pour $X_n\sim\mathcal B(n\,;\,p)$ :
$$E(X_n)=np=500\times0{,}2=100.$$

**Étape 2 — Calculer la variance.** 
$$V(X_n)=np(1-p)=500\times0{,}2\times0{,}8=500\times0{,}16=80.$$

**Étape 3 — Prendre la racine carrée.** 
$$\sigma(X_n)=\sqrt{80}.$$
La proposition B est correcte. On peut noter que $\sqrt{80}=4\sqrt5\approx8{,}944$.

> **Conclusion.** La bonne réponse est la proposition B : « $E(X_n)=100$ et $\sigma(X_n)=\sqrt{80}$ ».`,
    r`**Étape 1 — Reconnaître la valeur $1{,}96$.** 
Pour $Z\sim\mathcal N(0\,;\,1)$, le quantile bilatéral à $95\,\%$ est $1{,}96$ :
$$P(-1{,}96\le Z\le1{,}96)\approx0{,}95.$$

**Étape 2 — Conclure.** 
La probabilité demandée vaut donc environ $0{,}95$.

**Étape 3 — Vérifier la cohérence.** 
L'intervalle $[-1{,}96\,;\,1{,}96]$ contient la majeure partie de la masse de la loi normale centrée réduite, dont la quasi-totalité est située dans $[-3\,;\,3]$. La valeur $0{,}95$ est cohérente avec le cours.

> **Conclusion.** La probabilité vaut environ $\boxed{0.95}$.`,
    r`**Étape 1 — Vérifier A.** 
C'est le quantile à $95\,\%$ : $P(-1{,}96\le Z\le1{,}96)\approx0{,}95$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : $1{,}645$ est le quantile à $90\,\%$, donc $P(-1{,}645\le Z\le1{,}645)\approx0{,}90$. B est vraie.
- C : $2{,}576$ est le quantile à $99\,\%$, donc $P(-2{,}576\le Z\le2{,}576)\approx0{,}99$. C est vraie.

**Étape 3 — Éliminer D.** 
Pour $u=2$, l'intervalle $[-2\,;\,2]$ correspond à environ $95{,}4\,\%$, et non $99\,\%$. La valeur $99\,\%$ nécessite $u\approx2{,}576$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(-1{,}96\le Z\le1{,}96)\approx0{,}95$. », la proposition B : « $P(-1{,}645\le Z\le1{,}645)\approx0{,}90$. » et la proposition C : « $P(-2{,}576\le Z\le2{,}576)\approx0{,}99$. ».`,
    r`**Étape 1 — Énoncer le théorème.** 
Le théorème de Moivre–Laplace affirme que, pour $X_n\sim\mathcal B(n\,;\,p)$ et $n$ assez grand, la variable $Z_n=\frac{X_n-np}{\sqrt{np(1-p)}}$ a une loi proche de $\mathcal N(0\,;\,1)$.

**Étape 2 — Vérifier les autres propositions.** 
La loi de $Z_n$ n'est jamais exactement normale pour $n$ fini (elle est discrète), et $X_n$ ne suit pas exactement une loi normale. Enfin $Z_n$ est centrée et réduite : elle ne tend pas vers $0$.

**Étape 3 — Conclure.** 
La seule formulation correcte est la proposition C : la loi de $Z_n$ est proche de la loi normale centrée réduite pour $n$ assez grand.

> **Conclusion.** La bonne réponse est la proposition C : « Pour $n$ assez grand, la loi de $Z_n$ est proche de la loi normale centrée réduite. ».`,
    r`**Étape 1 — Écrire $Z_n$ pour $F_n$.** 
On a :
$$Z_n=\frac{F_n-p}{\sqrt{p(1-p)/n}}.$$
Ici $p=0{,}5$ et $n=400$, donc $\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}25}{400}}=\sqrt{0{,}000625}=0{,}025$.

**Étape 2 — Standardiser l'événement.** 
L'événement $\lvert F_n-0{,}5\rvert\le0{,}049$ équivaut à :
$$\left\lvert\frac{F_n-0{,}5}{0{,}025}\right\rvert\le\frac{0{,}049}{0{,}025}=1{,}96,$$
c'est-à-dire $\lvert Z_n\rvert\le1{,}96$.

**Étape 3 — Utiliser Moivre–Laplace.** 
Pour $n=400$ assez grand, $P(\lvert Z_n\rvert\le1{,}96)\approx P(\lvert Z\rvert\le1{,}96)\approx0{,}95$. Donc la probabilité demandée vaut environ $0{,}95$.

> **Conclusion.** La probabilité vaut environ $\boxed{0.95}$.`,
    r`**Étape 1 — Calculer les paramètres de $X_n$.** 
Avec $n=1000$ et $p=0{,}3$ :
$$np=1000\times0{,}3=300,\qquad \sigma(X_n)=\sqrt{1000\times0{,}3\times0{,}7}=\sqrt{210}\approx14{,}491.$$

**Étape 2 — Construire l'intervalle à $95\,\%$.** 
L'intervalle centré en $np$ de probabilité approximative $0{,}95$ est :
$$\left[np-1{,}96\sigma(X_n)\,;\,np+1{,}96\sigma(X_n)\right].$$
Or $1{,}96\times14{,}491\approx28{,}40$.

**Étape 3 — Calculer les bornes.** 
$$300-28{,}40=271{,}60,\qquad 300+28{,}40=328{,}40.$$
L'intervalle est donc approximativement $[271{,}6\,;\,328{,}4]$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $[271{,}6\,;\,328{,}4]$ ».`,
    r`**Étape 1 — Vérifier A.** 
Le théorème de Moivre–Laplace est un résultat asymptotique : pour $p$ fixé, l'erreur d'approximation diminue en général quand $n$ augmente. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : si $p$ est très proche de $0$ ou de $1$, la loi binomiale est très dissymétrique tant que $np$ ou $n(1-p)$ est petit ; l'approximation normale est alors mauvaise. B est vraie.
- C : le théorème énonce une limite quand $n$ tend vers $+\infty$. C est vraie.

**Étape 3 — Éliminer D.** 
Pour chaque $n$ fini, $P(a\le Z_n\le b)$ est en général différent de $P(a\le Z\le b)$ : l'approximation n'est pas exacte. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $p$ fixé dans $]0\,;\,1[$, l'approximation est en général d'autant meilleure que $n$ est grand. », la proposition B : « Si $p$ est très proche de $0$ ou de $1$, l'approximation normale est généralement peu fiable pour un $n$ modéré. » et la proposition C : « Le théorème de Moivre–Laplace est un résultat asymptotique, valable quand $n$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Calculer les paramètres.** 
Avec $n=2500$ et $p=0{,}5$ :
$$np=1250,\qquad \sigma(X_n)=\sqrt{2500\times0{,}5\times0{,}5}=\sqrt{625}=25.$$

**Étape 2 — Calculer le rayon.** 
Le rayon de l'intervalle centré de probabilité approximative $0{,}95$ vaut :
$$1{,}96\times\sigma(X_n)=1{,}96\times25=49.$$

**Étape 3 — Calculer la borne supérieure.** 
L'intervalle est $[1250-49\,;\,1250+49]=[1201\,;\,1299]$. La borne supérieure est donc $1299$.

> **Conclusion.** La borne supérieure vaut $\boxed{1299}$.`,
    r`**Étape 1 — Comparer les tailles d'échantillon.** 
Le théorème de Moivre–Laplace est une approximation asymptotique : plus $n$ est grand, plus la loi de $Z_n$ est proche de $\mathcal N(0\,;\,1)$. Donc $n=10\,000$ donne une approximation plus précise que $n=100$.

**Étape 2 — Vérifier les autres propositions.** 
La loi de $Z_n$ est bien proche de la loi normale centrée réduite pour $n$ grand, et $Z_n$ a une espérance nulle et une variance égale à $1$ : elle ne tend pas vers $1$.

**Étape 3 — Conclure.** 
La proposition B est correcte : l'approximation est plus précise avec $10\,000$ lancers qu'avec $100$.

> **Conclusion.** La bonne réponse est la proposition B : « L'approximation normale est plus précise pour $n=10\,000$ que pour $n=100$. ».`,
  ],
  "tle-probabilites-p7-s3": [
    r`**Étape 1 — Écrire la définition.** 
Au seuil $1-\alpha$, l'intervalle de fluctuation asymptotique est :
$$I_n=\left[p-u_\alpha\sqrt{\frac{p(1-p)}{n}}\,;\,p+u_\alpha\sqrt{\frac{p(1-p)}{n}}\right].$$

**Étape 2 — Reconnaître le rayon.** 
Le rayon est la distance entre le centre $p$ et chaque borne :
$$r=u_\alpha\sqrt{\frac{p(1-p)}{n}}.$$

**Étape 3 — Remplacer au seuil $95\,\%$.** 
Pour $1-\alpha=0{,}95$, on a $u_\alpha=1{,}96$, donc :
$$r=1{,}96\sqrt{\frac{p(1-p)}{n}}.$$
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}96\sqrt{\dfrac{p(1-p)}{n}}$ ».`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}5$ et $n=100$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}5\times0{,}5}{100}}=\sqrt{0{,}0025}=0{,}05.$$

**Étape 2 — Multiplier par $1{,}96$.** 
$$r=1{,}96\times0{,}05=0{,}098.$$

**Étape 3 — Conclure.** 
L'intervalle est donc $[0{,}5-0{,}098\,;\,0{,}5+0{,}098]=[0{,}402\,;\,0{,}598]$, de rayon $0{,}098$. On vérifie que ce rayon est bien égal à la moitié de la largeur $0{,}598-0{,}402=0{,}196$.

> **Conclusion.** Le rayon vaut $\boxed{0.098}$.`,
    r`**Étape 1 — Relire la définition.** 
L'intervalle de fluctuation asymptotique est construit autour de $p$, à partir de la formule :
$$I_n=\left[p-u_\alpha\sqrt{\frac{p(1-p)}{n}}\,;\,p+u_\alpha\sqrt{\frac{p(1-p)}{n}}\right].$$

**Étape 2 — Identifier le rôle de $p$.** 
Le centre de $I_n$ est $p$ et le rayon fait intervenir $p(1-p)$. Si $p$ n'est pas connue, on ne peut donc pas calculer cet intervalle : c'est une donnée indispensable du problème.

**Étape 3 — Conclure.** 
C'est précisément pour cela qu'on parle d'intervalle de fluctuation asymptotique sous une hypothèse sur $p$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Se ramener à $Z\sim\mathcal N(0\,;\,1)$.** 
On cherche $u_\alpha$ tel que :
$$P(-u_\alpha\le Z\le u_\alpha)=0{,}95.$$

**Étape 2 — Utiliser les quantiles du cours.** 
Les valeurs usuelles sont $1{,}645$ pour $90\,\%$, $1{,}96$ pour $95\,\%$ et $2{,}576$ pour $99\,\%$. Donc ici :
$$u_\alpha=1{,}96.$$

**Étape 3 — Conclure.** 
La proposition B est correcte. La valeur $2$ serait une approximation plus grossière, parfois utilisée pour un calcul mental, mais le cours retient $1{,}96$.

> **Conclusion.** La bonne réponse est la proposition B : « $1{,}96$ ».`,
    r`**Étape 1 — Écrire le rayon.** 
Au seuil $95\,\%$ :
$$r=1{,}96\sqrt{\frac{p(1-p)}{n}}.$$

**Étape 2 — Remplacer $p=0{,}4$ et $n=100$.** 
$$p(1-p)=0{,}4\times0{,}6=0{,}24,\qquad \sqrt{\frac{0{,}24}{100}}=\sqrt{0{,}0024}\approx0{,}048990.$$

**Étape 3 — Multiplier et arrondir.** 
$$r\approx1{,}96\times0{,}048990\approx0{,}096020.$$
À $10^{-3}$ près, on obtient $0{,}096$.

> **Conclusion.** Le rayon vaut environ $\boxed{0.096}$.`,
    r`**Étape 1 — Calculer le rayon.** 
Pour $p=0{,}5$ et $n=400$ :
$$\sqrt{\frac{0{,}25}{400}}=\sqrt{0{,}000625}=0{,}025,$$
donc :
$$r=1{,}96\times0{,}025=0{,}049.$$

**Étape 2 — Construire l'intervalle.** 
Le centre est $p=0{,}5$, donc :
$$I_{400}=[0{,}5-0{,}049\,;\,0{,}5+0{,}049]=[0{,}451\,;\,0{,}549].$$

**Étape 3 — Conclure.** 
La proposition C est correcte. On vérifie que le rayon vaut bien $0{,}049$ et que l'intervalle est centré en $0{,}5$.

> **Conclusion.** La bonne réponse est la proposition C : « $[0{,}451\,;\,0{,}549]$ ».`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}2$ et $n=100$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}2\times0{,}8}{100}}=\sqrt{\frac{0{,}16}{100}}=\sqrt{0{,}0016}=0{,}04.$$

**Étape 2 — Multiplier par $1{,}96$.** 
$$r=1{,}96\times0{,}04=0{,}0784.$$

**Étape 3 — Vérifier.** 
L'intervalle correspondant est $[0{,}2-0{,}0784\,;\,0{,}2+0{,}0784]=[0{,}1216\,;\,0{,}2784]$. Le rayon est bien $0{,}0784$.

> **Conclusion.** Le rayon vaut $\boxed{0.0784}$.`,
    r`**Étape 1 — Vérifier A.** 
Par définition, $I_n=\left[p-u_\alpha\sqrt{\frac{p(1-p)}{n}}\,;\,p+u_\alpha\sqrt{\frac{p(1-p)}{n}}\right]$, donc son centre est $p$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : c'est la définition de $u_\alpha$ : $P(-u_\alpha\le Z\le u_\alpha)=1-\alpha$. B est vraie.
- C : pour $1-\alpha=0{,}95$, le quantile est $u_\alpha=1{,}96$. C est vraie.

**Étape 3 — Éliminer D.** 
Le centre de l'intervalle de fluctuation asymptotique est la proportion théorique $p$, connue avant l'échantillon ; la fréquence observée $f$ sert ensuite à tester si elle appartient à $I_n$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $I_n$ est centré en $p$. », la proposition B : « $u_\alpha$ est défini par $P(-u_\alpha\le Z\le u_\alpha)=1-\alpha$ pour $Z\sim\mathcal N(0\,;\,1)$. » et la proposition C : « Au seuil $95\,\%$, $u_\alpha=1{,}96$. ».`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}3$ et $n=500$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}3\times0{,}7}{500}}=\sqrt{\frac{0{,}21}{500}}=\sqrt{0{,}00042}\approx0{,}020494.$$

**Étape 2 — Calculer le rayon.** 
$$r=1{,}96\times0{,}020494\approx0{,}040168.$$

**Étape 3 — Retrancher au centre.** 
La borne inférieure vaut :
$$0{,}3-0{,}040168=0{,}259832.$$
À $10^{-3}$ près, on obtient $0{,}260$.

> **Conclusion.** La borne inférieure vaut environ $\boxed{0.26}$.`,
    r`**Étape 1 — Relier largeur et seuil.** 
Le rayon de l'intervalle au seuil $1-\alpha$ est $u_\alpha\sqrt{\frac{p(1-p)}{n}}$. L'intervalle est d'autant plus large que $u_\alpha$ est grand.

**Étape 2 — Comparer les quantiles.** 
Quand $1-\alpha$ augmente, la probabilité de couverture demandée est plus grande, donc $u_\alpha$ augmente : par exemple $1{,}645$ pour $90\,\%$, $1{,}96$ pour $95\,\%$, $2{,}576$ pour $99\,\%$.

**Étape 3 — Conclure.** 
À $p$ et $n$ fixés, le rayon augmente donc avec le seuil de confiance : l'intervalle devient plus large. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Il devient plus large. ».`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}25$ et $n=100$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}25\times0{,}75}{100}}=\sqrt{\frac{0{,}1875}{100}}=\sqrt{0{,}001875}\approx0{,}043301.$$

**Étape 2 — Calculer le rayon.** 
$$r=1{,}96\times0{,}043301\approx0{,}084870.$$

**Étape 3 — Ajouter au centre.** 
La borne supérieure vaut :
$$0{,}25+0{,}084870=0{,}334870.$$
À $10^{-3}$ près, on obtient $0{,}335$.

> **Conclusion.** La borne supérieure vaut environ $\boxed{0.335}$.`,
    r`**Étape 1 — Écrire l'appartenance à $I_n$.** 
On a $F_n\in I_n$ si et seulement si :
$$p-u_\alpha\sqrt{\frac{p(1-p)}{n}}\le F_n\le p+u_\alpha\sqrt{\frac{p(1-p)}{n}},$$
c'est-à-dire :
$$\lvert F_n-p\rvert\le u_\alpha\sqrt{\frac{p(1-p)}{n}}.$$

**Étape 2 — Diviser par l'écart type de $F_n$.** 
Comme $\sqrt{\frac{p(1-p)}{n}}>0$ :
$$\frac{\lvert F_n-p\rvert}{\sqrt{p(1-p)/n}}\le u_\alpha,$$
ce qui s'écrit $\lvert Z_n\rvert\le u_\alpha$.

**Étape 3 — Conclure.** 
La proposition B est correcte. C'est cette équivalence qui permet d'appliquer Moivre–Laplace pour calculer la limite de $P(F_n\in I_n)$.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert Z_n\rvert\le u_\alpha$ ».`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}5$ et $n=2500$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}25}{2500}}=\sqrt{0{,}0001}=0{,}01.$$

**Étape 2 — Multiplier par $1{,}96$.** 
$$r=1{,}96\times0{,}01=0{,}0196.$$

**Étape 3 — Vérifier.** 
L'intervalle est $[0{,}5-0{,}0196\,;\,0{,}5+0{,}0196]=[0{,}4804\,;\,0{,}5196]$. Le rayon est bien $0{,}0196$, soit la moitié de la largeur $0{,}0392$. On constate qu'en multipliant $n$ par $25$, le rayon a été divisé par $5$.

> **Conclusion.** Le rayon vaut $\boxed{0.0196}$.`,
    r`**Étape 1 — Vérifier A.** 
$F_n\in I_n$ signifie que $F_n$ est compris entre $p-u_\alpha\sqrt{\frac{p(1-p)}{n}}$ et $p+u_\alpha\sqrt{\frac{p(1-p)}{n}}$, ce qui équivaut à $\lvert F_n-p\rvert\le u_\alpha\sqrt{\frac{p(1-p)}{n}}$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : en divisant par $\sqrt{\frac{p(1-p)}{n}}>0$, l'inégalité précédente devient $\lvert Z_n\rvert\le u_\alpha$. B est vraie.
- C : par Moivre–Laplace, $P(F_n\in I_n)=P(\lvert Z_n\rvert\le u_\alpha)\to P(\lvert Z\rvert\le u_\alpha)=1-\alpha$. C est vraie.

**Étape 3 — Éliminer D.** 
La limite vaut $1-\alpha$, mais pour $n$ fini la probabilité n'est en général pas exactement égale à $1-\alpha$ : c'est une approximation asymptotique. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F_n\in I_n$ équivaut à $\lvert F_n-p\rvert\le u_\alpha\sqrt{\dfrac{p(1-p)}{n}}$. », la proposition B : « $F_n\in I_n$ équivaut à $\lvert Z_n\rvert\le u_\alpha$. » et la proposition C : « $\displaystyle\lim_{n\to+\infty}P(F_n\in I_n)=1-\alpha$. ».`,
    r`**Étape 1 — Écrire le rayon.** 
Le rayon de $I_n$ est :
$$r=u_\alpha\sqrt{\frac{p(1-p)}{n}}.$$

**Étape 2 — Étudier ses dépendances.** 
Il dépend de $p$ par le facteur $\sqrt{p(1-p)}$, et de $n$ par le facteur $\frac{1}{\sqrt n}$. Quand $n$ augmente, $\sqrt n$ augmente, donc $\frac{1}{\sqrt n}$ diminue : le rayon diminue.

**Étape 3 — Conclure.** 
La proposition B est correcte. Les propositions A, C et D contredisent la formule : le rayon dépend bien de $p$ et n'est ni proportionnel à $n$ ni égal à $\frac{1{,}96}{n}$.

> **Conclusion.** La bonne réponse est la proposition B : « Il dépend de $p$ et diminue comme $\dfrac{1}{\sqrt n}$ quand $n$ augmente. ».`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}6$ et $n=1000$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}6\times0{,}4}{1000}}=\sqrt{\frac{0{,}24}{1000}}=\sqrt{0{,}00024}\approx0{,}015492.$$

**Étape 2 — Calculer le rayon.** 
$$r=1{,}96\times0{,}015492\approx0{,}030364.$$

**Étape 3 — Retrancher au centre.** 
La borne inférieure vaut :
$$0{,}6-0{,}030364=0{,}569636.$$
À $10^{-3}$ près, on obtient $0{,}570$.

> **Conclusion.** La borne inférieure vaut environ $\boxed{0.57}$.`,
    r`**Étape 1 — Identifier le quantile.** 
Au seuil $90\,\%$, on a $1-\alpha=0{,}90$, donc $u_\alpha=1{,}645$.

**Étape 2 — Calculer le rayon.** 
Pour $p=0{,}5$ et $n=400$ :
$$\sqrt{\frac{0{,}25}{400}}=0{,}025,\qquad r=1{,}645\times0{,}025=0{,}041125.$$

**Étape 3 — Construire l'intervalle.** 
$$I_{400}=[0{,}5-0{,}041125\,;\,0{,}5+0{,}041125]=[0{,}458875\,;\,0{,}541125].$$
À $10^{-3}$ près, cela donne $[0{,}459\,;\,0{,}541]$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $[0{,}459\,;\,0{,}541]$ ».`,
    r`**Étape 1 — Vérifier A.** 
L'intervalle de fluctuation asymptotique est construit à partir de la limite de Moivre–Laplace : c'est une approximation pour $n$ assez grand. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : le centre et le rayon de $I_n$ font intervenir $p$. Si $p$ n'est pas connue, on ne peut pas calculer $I_n$. B est vraie.
- C : au seuil $95\,\%$, $u_\alpha=1{,}96$ et $P(F_n\in I_n)=P(\lvert Z_n\rvert\le1{,}96)\to P(\lvert Z\rvert\le1{,}96)=0{,}95$. C est vraie.

**Étape 3 — Éliminer D.** 
Pour $n$ fini, $P(F_n\in I_n)$ n'est pas exactement $1-\alpha$ et peut être strictement inférieure ou supérieure. L'intervalle ne donne jamais de certitude. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « C'est une approximation valable pour $n$ assez grand. », la proposition B : « Sa construction utilise la proportion $p$, qui doit être connue. » et la proposition C : « Au seuil $95\,\%$, la probabilité que $F_n\in I_n$ tend vers $0{,}95$ quand $n\to+\infty$. ».`,
    r`**Étape 1 — Identifier le quantile.** 
Au seuil $99\,\%$, on a $1-\alpha=0{,}99$, donc $u_\alpha=2{,}576$.

**Étape 2 — Calculer la racine.** 
Pour $p=0{,}5$ et $n=100$ :
$$\sqrt{\frac{0{,}25}{100}}=\sqrt{0{,}0025}=0{,}05.$$

**Étape 3 — Calculer le rayon.** 
$$r=2{,}576\times0{,}05=0{,}1288.$$
L'intervalle correspondant est $[0{,}5-0{,}1288\,;\,0{,}5+0{,}1288]=[0{,}3712\,;\,0{,}6288]$.

> **Conclusion.** Le rayon vaut $\boxed{0.1288}$.`,
    r`**Étape 1 — Comparer les quantiles.** 
Pour le seuil $95\,\%$, $u_\alpha=1{,}96$ ; pour le seuil $99\,\%$, $u_\alpha=2{,}576$. Donc $u_{99}>u_{95}$.

**Étape 2 — Comparer les rayons.** 
Les deux intervalles sont centrés en $p$ et ont pour rayons :
$$r_{95}=1{,}96\sqrt{\frac{p(1-p)}{n}},\qquad r_{99}=2{,}576\sqrt{\frac{p(1-p)}{n}}.$$
Comme $2{,}576>1{,}96$, on a $r_{99}>r_{95}$.

**Étape 3 — Conclure.** 
L'intervalle $I_{99}$ est plus large que $I_{95}$ : pour être couvert avec une probabilité plus grande, il faut accepter un intervalle plus étendu. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $I_{99}$ est plus large que $I_{95}$. ».`,
  ],
  "tle-probabilites-p7-s4": [
    r`**Étape 1 — Rappeler les trois conditions.** 
Pour utiliser l'intervalle de fluctuation asymptotique, on vérifie classiquement :
$$n\ge30,\qquad np\ge5,\qquad n(1-p)\ge5.$$

**Étape 2 — Interpréter chaque condition.** 
La première demande un échantillon d'au moins $30$ observations. Les deux autres demandent qu'on attend au moins $5$ succès et au moins $5$ échecs en moyenne, ce qui évite une loi binomiale écrasée contre $0$ ou contre $n$.

**Étape 3 — Conclure.** 
La proposition A est correcte. Les autres propositions inversent les seuils ou imposent $n\ge100$, ce qui n'est pas la condition du cours.

> **Conclusion.** La bonne réponse est la proposition A : « $n\ge30$, $np\ge5$ et $n(1-p)\ge5$ ».`,
    r`**Étape 1 — Appliquer la formule de l'espérance.** 
Pour $X_n\sim\mathcal B(n\,;\,p)$ :
$$E(X_n)=np.$$

**Étape 2 — Remplacer les valeurs.** 
Avec $n=100$ et $p=0{,}2$ :
$$np=100\times0{,}2=20.$$

**Étape 3 — Interpréter.** 
On attend donc en moyenne $20$ succès sur les $100$ expériences. La condition $np\ge5$ est largement vérifiée, puisque $20\ge5$. De plus $n=100\ge30$ et $n(1-p)=100\times0{,}8=80\ge5$ : les trois conditions usuelles sont réunies.

> **Conclusion.** On a $np=\boxed{20}$.`,
    r`**Étape 1 — Vérifier la condition sur $n$.** 
Ici $n=20$. Or la condition usuelle demande $n\ge30$. Comme $20<30$, cette condition n'est pas vérifiée.

**Étape 2 — Vérifier les deux autres conditions.** 
On a $np=20\times0{,}5=10\ge5$ et $n(1-p)=20\times0{,}5=10\ge5$. Ces deux conditions sont donc vérifiées.

**Étape 3 — Conclure.** 
Puisque la première condition échoue, les trois conditions ne sont pas simultanément vérifiées. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier $n\ge30$.** 
Ici $n=200$, donc $200\ge30$ : la condition est vérifiée.

**Étape 2 — Vérifier $np\ge5$.** 
$$np=200\times0{,}05=10\ge5.$$
La condition est vérifiée.

**Étape 3 — Vérifier $n(1-p)\ge5$.** 
$$n(1-p)=200\times0{,}95=190\ge5.$$
La condition est vérifiée. Les trois conditions le sont donc simultanément, et la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Les trois conditions usuelles sont vérifiées. ».`,
    r`**Étape 1 — Écrire la formule.** 
Pour $n=500$ et $p=0{,}02$ :
$$np=500\times0{,}02.$$

**Étape 2 — Calculer.** 
$$500\times0{,}02=10.$$

**Étape 3 — Interpréter.** 
On attend en moyenne $10$ succès, ce qui vérifie tout juste la condition $np\ge5$. Par ailleurs $n=500\ge30$ et $n(1-p)=500\times0{,}98=490\ge5$. Le nombre moyen d'échecs est très grand, ce qui est cohérent avec une probabilité de succès faible : la loi n'est pas écrasée contre $n$.

> **Conclusion.** On a $np=\boxed{10}$.`,
    r`**Étape 1 — Vérifier $n\ge30$.** 
Ici $n=40$, donc $40\ge30$ : cette condition est vérifiée.

**Étape 2 — Vérifier $np\ge5$.** 
$$np=40\times0{,}1=4.$$
Or $4<5$ : la condition $np\ge5$ n'est pas vérifiée.

**Étape 3 — Vérifier la dernière condition.** 
$$n(1-p)=40\times0{,}9=36\ge5.$$
Seule la condition $np\ge5$ échoue. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $np\ge5$ ».`,
    r`**Étape 1 — Traduire les conditions en inégalités sur $n$.** 
Pour $p=0{,}1$, les conditions usuelles deviennent :
$$n\ge30,\qquad 0{,}1n\ge5,\qquad 0{,}9n\ge5.$$

**Étape 2 — Résoudre chacune.** 
- $n\ge30$ ;
- $0{,}1n\ge5$ équivaut à $n\ge50$ ;
- $0{,}9n\ge5$ équivaut à $n\ge\frac{5}{0{,}9}\approx5{,}56$, donc $n\ge6$ pour un entier.

**Étape 3 — Prendre le maximum.** 
Les trois conditions sont vérifiées si $n\ge\max(30\,;\,50\,;\,6)=50$. Le plus petit entier convenable est donc $50$.

> **Conclusion.** On a $n=\boxed{50}$.`,
    r`**Étape 1 — Vérifier $n\ge30$.** 
Ici $n=20$, donc $20<30$ : la condition $n\ge30$ n'est pas vérifiée.

**Étape 2 — Vérifier $np\ge5$.** 
$$np=20\times0{,}6=12\ge5.$$
Cette condition est vérifiée.

**Étape 3 — Vérifier $n(1-p)\ge5$.** 
$$n(1-p)=20\times0{,}4=8\ge5.$$
Cette condition est vérifiée aussi. Seule la condition sur $n$ échoue, donc la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $n\ge30$ ».`,
    r`**Étape 1 — Vérifier A.** 
Pour $n=100$ et $p=0{,}05$ : $n=100\ge30$, $np=5\ge5$ et $n(1-p)=95\ge5$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : pour $n=100$ et $p=0{,}01$, $np=1<5$ : les conditions ne sont pas vérifiées. B est fausse.
- C : pour $n=25$ et $p=0{,}5$, $n=25<30$ : les conditions ne sont pas vérifiées. C est vraie.

**Étape 3 — Vérifier D.** 
Si les conditions usuelles ne sont pas remplies, l'approximation normale n'est pas garantie : on calcule alors les probabilités avec la loi binomiale exacte, à la calculatrice ou à l'aide d'un tableau. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $n=100$ et $p=0{,}05$, les conditions usuelles sont vérifiées. », la proposition C : « Pour $n=25$ et $p=0{,}5$, les conditions usuelles ne sont pas vérifiées. » et la proposition D : « Si les conditions usuelles ne sont pas vérifiées, on peut revenir à la loi binomiale exacte. ».`,
    r`**Étape 1 — Écrire les trois conditions pour $p=0{,}2$.** 
$$n\ge30,\qquad 0{,}2n\ge5,\qquad 0{,}8n\ge5.$$

**Étape 2 — Résoudre.** 
- $n\ge30$ ;
- $0{,}2n\ge5$ donne $n\ge25$ ;
- $0{,}8n\ge5$ donne $n\ge6{,}25$, donc $n\ge7$ pour un entier.

**Étape 3 — Conclure.** 
La plus contraignante est $n\ge30$. Le plus petit entier convenable est donc $n=30$. Pour $n=30$, $np=6\ge5$ et $n(1-p)=24\ge5$.

> **Conclusion.** On a $n=\boxed{30}$.`,
    r`**Étape 1 — Écrire les conditions pour $p=0{,}04$.** 
$$n\ge30,\qquad 0{,}04n\ge5,\qquad 0{,}96n\ge5.$$

**Étape 2 — Résoudre les deux inégalités dépendant de $p$.** 
- $0{,}04n\ge5$ donne $n\ge\frac{5}{0{,}04}=125$ ;
- $0{,}96n\ge5$ donne $n\ge\frac{5}{0{,}96}\approx5{,}21$, donc $n\ge6$.

**Étape 3 — Prendre le maximum.** 
Les trois conditions équivalent à $n\ge\max(30\,;\,125\,;\,6)=125$. Le plus petit entier est donc $125$. Pour $n=125$, $np=5$ exactement.

> **Conclusion.** On a $n=\boxed{125}$.`,
    r`**Étape 1 — Vérifier $n\ge30$.** 
Ici $n=60$, donc $60\ge30$ : la condition est vérifiée.

**Étape 2 — Vérifier $np\ge5$.** 
$$np=60\times0{,}9=54\ge5.$$
La condition est vérifiée.

**Étape 3 — Vérifier $n(1-p)\ge5$.** 
$$n(1-p)=60\times0{,}1=6\ge5.$$
La condition est vérifiée, de justesse. Les trois conditions sont donc vérifiées : la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Les trois conditions usuelles sont vérifiées. ».`,
    r`**Étape 1 — Écrire les conditions pour $p=0{,}05$.** 
$$n\ge30,\qquad 0{,}05n\ge5,\qquad 0{,}95n\ge5.$$

**Étape 2 — Résoudre.** 
- $0{,}05n\ge5$ donne $n\ge\frac{5}{0{,}05}=100$ ;
- $0{,}95n\ge5$ donne $n\ge\frac{5}{0{,}95}\approx5{,}27$, donc $n\ge6$.

**Étape 3 — Conclure.** 
La condition la plus forte est $n\ge100$. Le plus petit entier convenable est donc $n=100$, pour lequel $np=5$.

> **Conclusion.** On a $n=\boxed{100}$.`,
    r`**Étape 1 — Tester le couple A.** 
Pour $n=200$ et $p=0{,}02$ : $np=200\times0{,}02=4<5$. Les conditions ne sont pas vérifiées. A est faux.

**Étape 2 — Tester B et C.** 
- B : $n=300$, $p=0{,}02$ : $n\ge30$, $np=6\ge5$ et $n(1-p)=294\ge5$. B est vrai.
- C : $n=40$, $p=0{,}2$ : $n\ge30$, $np=8\ge5$ et $n(1-p)=32\ge5$. C est vrai.

**Étape 3 — Tester D.** 
Pour $n=50$ et $p=0{,}8$ : $n\ge30$, $np=40\ge5$ et $n(1-p)=10\ge5$. D est vrai.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $n=300$ et $p=0{,}02$ », la proposition C : « $n=40$ et $p=0{,}2$ » et la proposition D : « $n=50$ et $p=0{,}8$ ».`,
    r`**Étape 1 — Écrire les conditions pour $p=0{,}5$.** 
$$n\ge30,\qquad 0{,}5n\ge5,\qquad 0{,}5n\ge5.$$

**Étape 2 — Résoudre.** 
Les deux inégalités $0{,}5n\ge5$ donnent $n\ge10$. La condition sur $n$ impose $n\ge30$, qui est plus fort que $n\ge10$.

**Étape 3 — Conclure.** 
Le plus petit entier convenable est $n=30$. Pour $n=30$, $np=15\ge5$ et $n(1-p)=15\ge5$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $n=30$ ».`,
    r`**Étape 1 — Écrire les conditions pour $p=0{,}03$.** 
$$n\ge30,\qquad 0{,}03n\ge5,\qquad 0{,}97n\ge5.$$

**Étape 2 — Résoudre.** 
- $0{,}03n\ge5$ donne $n\ge\frac{5}{0{,}03}=\frac{500}{3}\approx166{,}67$, donc $n\ge167$ pour un entier ;
- $0{,}97n\ge5$ donne $n\ge\frac{5}{0{,}97}\approx5{,}16$, donc $n\ge6$.

**Étape 3 — Conclure.** 
La condition la plus forte est $n\ge167$. Le plus petit entier convenable est donc $n=167$. Vérifions : $167\times0{,}03=5{,}01\ge5$.

> **Conclusion.** On a $n=\boxed{167}$.`,
    r`**Étape 1 — Vérifier $n\ge30$.** 
Ici $n=250\ge30$ : la condition est vérifiée.

**Étape 2 — Vérifier $np\ge5$.** 
$$np=250\times0{,}015=3{,}75.$$
Comme $3{,}75<5$, la condition $np\ge5$ n'est pas vérifiée.

**Étape 3 — Vérifier la dernière condition.** 
$$n(1-p)=250\times0{,}985=246{,}25\ge5.$$
Seule la condition $np\ge5$ échoue. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « La condition $np\ge5$ n'est pas vérifiée. ».`,
    r`**Étape 1 — Vérifier A.** 
$E(X_n)=np$ : dire que $np\ge5$ signifie donc qu'on attend au moins $5$ succès en moyenne. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : $E(n-X_n)=n-np=n(1-p)$, donc $n(1-p)\ge5$ signifie qu'on attend au moins $5$ échecs en moyenne. B est vraie.
- C : si les conditions ne sont pas vérifiées, l'approximation normale n'est pas assurée ; on calcule alors exactement avec la loi binomiale. C est vraie.

**Étape 3 — Éliminer D.** 
Ces conditions sont des conditions usuelles suffisantes en pratique, pas une condition nécessaire et suffisante d'exactitude : l'approximation normale n'est jamais exacte pour $n$ fini. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La condition $np\ge5$ signifie qu'on attend au moins $5$ succès en moyenne. », la proposition B : « La condition $n(1-p)\ge5$ signifie qu'on attend au moins $5$ échecs en moyenne. » et la proposition C : « Si les conditions ne sont pas vérifiées, on revient à la loi binomiale exacte (calculatrice ou tableau). ».`,
    r`**Étape 1 — Écrire les conditions pour $p=0{,}12$.** 
$$n\ge30,\qquad 0{,}12n\ge5,\qquad 0{,}88n\ge5.$$

**Étape 2 — Résoudre.** 
- $0{,}12n\ge5$ donne $n\ge\frac{5}{0{,}12}=\frac{125}{3}\approx41{,}67$, donc $n\ge42$ ;
- $0{,}88n\ge5$ donne $n\ge\frac{5}{0{,}88}\approx5{,}68$, donc $n\ge6$.

**Étape 3 — Conclure.** 
La condition la plus forte est $n\ge42$. Le plus petit entier convenable est donc $n=42$. Vérifions : $42\times0{,}12=5{,}04\ge5$ et $42\times0{,}88=36{,}96\ge5$.

> **Conclusion.** On a $n=\boxed{42}$.`,
    r`**Étape 1 — Écrire les conditions pour $p=0{,}96$.** 
$$n\ge30,\qquad 0{,}96n\ge5,\qquad 0{,}04n\ge5.$$

**Étape 2 — Résoudre.** 
- $0{,}96n\ge5$ donne $n\ge\frac{5}{0{,}96}\approx5{,}21$, donc $n\ge6$ ;
- $0{,}04n\ge5$ donne $n\ge\frac{5}{0{,}04}=125$.

**Étape 3 — Conclure.** 
La condition la plus forte est $n\ge125$, imposée par le nombre moyen d'échecs. Le plus petit entier convenable est donc $n=125$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $n=125$ ».`,
  ],
  "tle-probabilites-p7-s5": [
    r`**Étape 1 — Rappeler la règle de décision.** 
On teste $H_0$ : « la proportion vraie est $p$ ». On calcule l'intervalle de fluctuation asymptotique $I_n$ au seuil $95\,\%$ sous $H_0$.

**Étape 2 — Comparer $f$ et $I_n$.** 
Si la fréquence observée $f$ appartient à $I_n$, l'écart entre $f$ et $p$ est compatible avec les fluctuations d'échantillonnage habituelles.

**Étape 3 — Conclure.** 
On ne rejette donc pas $H_0$ au seuil de $5\,\%$. Attention : cela ne prouve pas que $H_0$ est vraie, cela signifie seulement qu'elle est compatible avec l'échantillon. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « On ne rejette pas $H_0$. ».`,
    r`**Étape 1 — Appliquer la définition de la fréquence observée.** 
La fréquence observée est le quotient du nombre de succès par la taille de l'échantillon :
$$f=\frac{\text{nombre de succès}}{n}.$$

**Étape 2 — Remplacer.** 
Ici le nombre de succès vaut $86$ et $n=200$, donc :
$$f=\frac{86}{200}.$$

**Étape 3 — Calculer.** 
$$f=\frac{86}{200}=0{,}43.$$
Cette valeur est bien comprise entre $0$ et $1$, comme toute fréquence.

> **Conclusion.** On a $f=\boxed{0.43}$.`,
    r`**Étape 1 — Énoncer la règle.** 
Dans la méthode de prise de décision au seuil de $5\,\%$, on calcule l'intervalle de fluctuation asymptotique $I_n$ au seuil $95\,\%$ sous $H_0$.

**Étape 2 — Appliquer le critère.** 
- Si $f\in I_n$, on ne rejette pas $H_0$.
- Si $f\notin I_n$, l'écart entre $f$ et $p$ est trop grand pour être raisonnablement attribué au seul hasard de l'échantillonnage : on rejette $H_0$.

**Étape 3 — Conclure.** 
L'affirmation correspond exactement à la règle. La réponse est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier le risque de première espèce.** 
Le seuil de $5\,\%$ est le risque de rejeter $H_0$ à tort, c'est-à-dire de rejeter $H_0$ alors qu'elle est vraie.

**Étape 2 — Relier au cours.** 
Sous $H_0$, la probabilité que $F_n\notin I_n$ tend vers $\alpha=0{,}05$ quand $n$ tend vers $+\infty$. Pour $n$ assez grand, rejeter $H_0$ à tort arrive donc dans environ $5\,\%$ des échantillons.

**Étape 3 — Conclure.** 
La proposition B est correcte. Les autres propositions confondent seuil, probabilité que $H_0$ soit vraie et risque de deuxième espèce.

> **Conclusion.** La bonne réponse est la proposition B : « Si $H_0$ est vraie, la probabilité de rejeter $H_0$ à tort vaut environ $5\,\%$. ».`,
    r`**Étape 1 — Écrire le quotient.** 
Pour $240$ succès sur $n=400$ observations :
$$f=\frac{240}{400}.$$

**Étape 2 — Simplifier.** 
En divisant numérateur et dénominateur par $40$ :
$$f=\frac{6}{10}=0{,}6.$$

**Étape 3 — Interpréter.** 
La fréquence observée vaut $0{,}6$, soit $60\,\%$ de succès. C'est cette valeur que l'on comparera ensuite à l'intervalle de fluctuation asymptotique.

> **Conclusion.** On a $f=\boxed{0.6}$.`,
    r`**Étape 1 — Écrire le rayon.** 
Au seuil $95\,\%$, le rayon est :
$$r=1{,}96\sqrt{\frac{p(1-p)}{n}}.$$

**Étape 2 — Remplacer $p=0{,}4$ et $n=200$.** 
$$p(1-p)=0{,}4\times0{,}6=0{,}24,$$
donc :
$$\sqrt{\frac{0{,}24}{200}}=\sqrt{0{,}0012}\approx0{,}034641.$$

**Étape 3 — Multiplier et arrondir.** 
$$r\approx1{,}96\times0{,}034641\approx0{,}067896.$$
À $10^{-4}$ près, on obtient $0{,}0679$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}0679$ ».`,
    r`**Étape 1 — Calculer le rayon.** 
Pour $p=0{,}4$ et $n=200$ :
$$r=1{,}96\sqrt{\frac{0{,}4\times0{,}6}{200}}\approx0{,}067896.$$

**Étape 2 — Retrancher au centre.** 
L'intervalle est centré en $p=0{,}4$, donc sa borne inférieure vaut :
$$0{,}4-r\approx0{,}4-0{,}067896=0{,}332104.$$

**Étape 3 — Arrondir.** 
À $10^{-3}$ près, on obtient $0{,}332$. On peut vérifier que la borne supérieure vaut environ $0{,}468$ et que l'intervalle $[0{,}332\,;\,0{,}468]$ est bien centré en $0{,}4$.

> **Conclusion.** La borne inférieure vaut environ $\boxed{0.332}$.`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}5$ et $n=100$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}25}{100}}=\sqrt{0{,}0025}=0{,}05.$$

**Étape 2 — Calculer le rayon.** 
$$r=1{,}96\times0{,}05=0{,}098.$$

**Étape 3 — Construire l'intervalle.** 
Le centre est $p=0{,}5$, donc :
$$I_{100}=[0{,}5-0{,}098\,;\,0{,}5+0{,}098]=[0{,}402\,;\,0{,}598].$$
La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $[0{,}402\,;\,0{,}598]$ ».`,
    r`**Étape 1 — Vérifier A.** 
La fréquence observée se calcule bien par $f=\frac{\text{nombre de succès}}{n}$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : avant d'utiliser l'intervalle asymptotique, on vérifie $n\ge30$, $np\ge5$ et $n(1-p)\ge5$. B est vraie.
- C : sous $H_0$, la proportion théorique est $p$ ; on calcule donc $I_n$ avec cette valeur $p$ au seuil $95\,\%$. C est vraie.

**Étape 3 — Éliminer D.** 
Si $f\in I_n$, on ne rejette pas $H_0$, mais on ne prouve pas pour autant que $H_0$ est vraie : d'autres valeurs de $p$ pourraient aussi être compatibles. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On calcule d'abord la fréquence observée $f=\dfrac{\text{nombre de succès}}{n}$. », la proposition B : « On vérifie les conditions $n\ge30$, $np\ge5$ et $n(1-p)\ge5$. » et la proposition C : « On calcule l'intervalle de fluctuation asymptotique $I_n$ au seuil $95\,\%$ sous l'hypothèse $H_0$. ».`,
    r`**Étape 1 — Relire le critère de rejet.** 
Sous $H_0$, la fréquence $F_n$ tombe dans $I_n$ avec une probabilité proche de $0{,}95$ quand $n$ est grand.

**Étape 2 — Interpréter $f\notin I_n$.** 
Si la fréquence observée sort de $I_n$, l'écart entre $f$ et $p$ est trop important pour être raisonnablement attribué au seul hasard de l'échantillonnage.

**Étape 3 — Conclure.** 
On rejette alors $H_0$ au seuil de $5\,\%$. Il s'agit d'un rejet statistique, pas d'une preuve absolue : un rejet erroné reste possible dans environ $5\,\%$ des cas. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « On rejette $H_0$ au seuil de $5\,\%$. ».`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}5$ et $n=400$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}25}{400}}=\sqrt{0{,}000625}=0{,}025.$$

**Étape 2 — Multiplier par $1{,}96$.** 
$$r=1{,}96\times0{,}025=0{,}049.$$

**Étape 3 — Vérifier.** 
L'intervalle est $[0{,}5-0{,}049\,;\,0{,}5+0{,}049]=[0{,}451\,;\,0{,}549]$. Son rayon est bien $0{,}049$, soit la moitié de la largeur $0{,}549-0{,}451=0{,}098$. C'est cet intervalle qui sert à tester une pièce équilibrée avec $400$ lancers.

> **Conclusion.** Le rayon vaut $\boxed{0.049}$.`,
    r`**Étape 1 — Calculer la fréquence observée.** 
Pour $240$ « pile » sur $400$ lancers :
$$f=\frac{240}{400}=0{,}6.$$

**Étape 2 — Calculer l'intervalle sous $H_0$.** 
Avec $p=0{,}5$ et $n=400$, le rayon vaut $1{,}96\sqrt{\frac{0{,}25}{400}}=1{,}96\times0{,}025=0{,}049$. Donc :
$$I_{400}=[0{,}5-0{,}049\,;\,0{,}5+0{,}049]=[0{,}451\,;\,0{,}549].$$

**Étape 3 — Comparer et décider.** 
On a $f=0{,}6>0{,}549$, donc $f\notin I_{400}$. On rejette $H_0$ au seuil de $5\,\%$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « On rejette $H_0$ au seuil de $5\,\%$. ».`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}3$ et $n=500$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}3\times0{,}7}{500}}=\sqrt{0{,}00042}\approx0{,}020494.$$

**Étape 2 — Calculer le rayon.** 
$$r=1{,}96\times0{,}020494\approx0{,}040168.$$

**Étape 3 — Ajouter au centre.** 
La borne supérieure vaut :
$$0{,}3+0{,}040168=0{,}340168.$$
À $10^{-3}$ près, on obtient $0{,}340$.

> **Conclusion.** La borne supérieure vaut environ $\boxed{0.34}$.`,
    r`**Étape 1 — Vérifier A.** 
Si $f\in I_n$, l'écart observé est compatible avec les fluctuations d'échantillonnage sous $H_0$ : la valeur $p$ est compatible avec l'échantillon. A est vraie.

**Étape 2 — Éliminer B, vérifier C.** 
- B : la compatibilité n'est pas une preuve ; d'autres valeurs de $p$ peuvent aussi convenir. B est fausse.
- C : si $f\notin I_n$, on rejette $H_0$ au seuil de $5\,\%$. C est vraie.

**Étape 3 — Vérifier D.** 
Sous $H_0$, $P(F_n\notin I_n)$ tend vers $\alpha=0{,}05$ quand $n\to+\infty$ : c'est le risque de première espèce. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f\in I_n$, la valeur $p$ est compatible avec l'échantillon observé. », la proposition C : « Si $f\notin I_n$, on rejette $H_0$ au seuil de $5\,\%$. » et la proposition D : « Sous $H_0$, la probabilité de rejeter $H_0$ à tort vaut environ $5\,\%$ pour $n$ assez grand. ».`,
    r`**Étape 1 — Définir le risque de première espèce.** 
Le risque de première espèce consiste à rejeter $H_0$ alors que $H_0$ est vraie. Son niveau est contrôlé par le seuil $\alpha$ du test.

**Étape 2 — Définir le risque de deuxième espèce.** 
Le risque de deuxième espèce consiste à ne pas rejeter $H_0$ alors que $H_0$ est fausse : le test laisse passer une situation que $H_0$ décrit mal.

**Étape 3 — Conclure.** 
La proposition C est correcte. Le cours précise que ce risque de deuxième espèce n'est pas quantifié ici.

> **Conclusion.** La bonne réponse est la proposition C : « Ne pas rejeter $H_0$ alors que $H_0$ est fausse. ».`,
    r`**Étape 1 — Calculer l'intervalle sous $H_0$.** 
Pour $p=0{,}4$ et $n=200$ :
$$r=1{,}96\sqrt{\frac{0{,}4\times0{,}6}{200}}\approx0{,}0679,$$
donc :
$$I_{200}\approx[0{,}4-0{,}0679\,;\,0{,}4+0{,}0679]=[0{,}3321\,;\,0{,}4679].$$

**Étape 2 — Traduire la condition $f>0{,}4679$.** 
On rejette $H_0$ par valeur supérieure lorsque :
$$\frac{k}{200}>0{,}4679,$$
où $k$ est le nombre de succès. Cela donne :
$$k>200\times0{,}4679=93{,}58.$$

**Étape 3 — Conclure.** 
Le plus petit entier $k$ strictement supérieur à $93{,}58$ est $k=94$. Vérifions : $\frac{94}{200}=0{,}47>0{,}4679$, tandis que $\frac{93}{200}=0{,}465<0{,}4679$.

> **Conclusion.** Le nombre minimal de succès est $\boxed{94}$.`,
    r`**Étape 1 — Calculer la fréquence observée.** 
Pour $86$ succès sur $n=200$ :
$$f=\frac{86}{200}=0{,}43.$$

**Étape 2 — Comparer à l'intervalle.** 
L'intervalle donné est $[0{,}332\,;\,0{,}468]$. Or :
$$0{,}332\le0{,}43\le0{,}468,$$
donc $f\in I_{200}$.

**Étape 3 — Conclure.** 
On ne rejette pas $H_0$ au seuil de $5\,\%$ : la valeur $p=0{,}4$ est compatible avec l'échantillon observé. Cela ne prouve pas que $p=0{,}4$ exactement. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « La valeur $p=0{,}4$ est compatible avec l'échantillon : on ne rejette pas $H_0$ au seuil de $5\,\%$. ».`,
    r`**Étape 1 — Vérifier A.** 
Rejeter $H_0$ signifie que la fréquence observée s'écarte de $p$ plus que ne le permettent les fluctuations habituelles : l'écart est peu probable sous $H_0$. A est vraie.

**Étape 2 — Vérifier B et D.** 
- B : sous $H_0$, $P(F_n\notin I_n)\to\alpha=0{,}05$ par Moivre–Laplace. B est vraie.
- D : ne pas rejeter $H_0$ alors qu'elle est fausse est bien le risque de deuxième espèce. D est vraie.

**Étape 3 — Éliminer C.** 
Ne pas rejeter $H_0$ signifie seulement que les données sont compatibles avec $H_0$ ; cela ne prouve jamais que $H_0$ est vraie. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Rejeter $H_0$ signifie que l'écart observé entre $f$ et $p$ est peu probable sous $H_0$. », la proposition B : « Sous $H_0$, la probabilité de rejeter $H_0$ à tort tend vers $5\,\%$ quand $n$ tend vers $+\infty$. » et la proposition D : « Ne pas rejeter $H_0$ alors qu'elle est fausse est le risque de deuxième espèce. ».`,
    r`**Étape 1 — Calculer l'intervalle sous $H_0$.** 
Pour $p=0{,}5$ et $n=1000$ :
$$r=1{,}96\sqrt{\frac{0{,}25}{1000}}\approx1{,}96\times0{,}015811\approx0{,}030990.$$
Donc :
$$I_{1000}\approx[0{,}5-0{,}030990\,;\,0{,}5+0{,}030990]=[0{,}469010\,;\,0{,}530990].$$

**Étape 2 — Traduire la condition $f>0{,}530990$.** 
On rejette $H_0$ par valeur supérieure lorsque :
$$\frac{k}{1000}>0{,}530990,$$
soit :
$$k>530{,}990.$$

**Étape 3 — Conclure.** 
Le plus petit entier strictement supérieur à $530{,}990$ est $k=531$. Vérifions : $\frac{531}{1000}=0{,}531>0{,}530990$, alors que $\frac{530}{1000}=0{,}530$ reste dans l'intervalle.

> **Conclusion.** Le nombre minimal de succès est $\boxed{531}$.`,
    r`**Étape 1 — Calculer la fréquence observée.** 
Pour $190$ « pile » sur $400$ lancers :
$$f=\frac{190}{400}=0{,}475.$$

**Étape 2 — Comparer à l'intervalle.** 
L'intervalle est $[0{,}451\,;\,0{,}549]$. Or :
$$0{,}451\le0{,}475\le0{,}549,$$
donc $f\in I_{400}$.

**Étape 3 — Conclure.** 
On ne rejette pas $H_0$ au seuil de $5\,\%$ : l'hypothèse d'une pièce équilibrée reste compatible avec l'échantillon. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « On ne rejette pas $H_0$ au seuil de $5\,\%$. ».`,
  ],
  "tle-probabilites-p7-s6": [
    r`**Étape 1 — Écrire le rayon.** 
Le rayon de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ est :
$$r_n=1{,}96\sqrt{\frac{p(1-p)}{n}}=\frac{1{,}96\sqrt{p(1-p)}}{\sqrt n}.$$

**Étape 2 — Remplacer $n$ par $4n$.** 
$$r_{4n}=\frac{1{,}96\sqrt{p(1-p)}}{\sqrt{4n}}=\frac{1}{2}\times\frac{1{,}96\sqrt{p(1-p)}}{\sqrt n}=\frac{r_n}{2}.$$

**Étape 3 — Conclure.** 
Le rayon est donc divisé par $2$. La proposition A est correcte : multiplier la taille par $4$ revient à augmenter $\sqrt n$ d'un facteur $2$.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}5$ et $n=100$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}25}{100}}=\sqrt{0{,}0025}=0{,}05.$$

**Étape 2 — Multiplier par $1{,}96$.** 
$$r=1{,}96\times0{,}05=0{,}098.$$

**Étape 3 — Vérifier.** 
L'intervalle est $[0{,}5-0{,}098\,;\,0{,}5+0{,}098]=[0{,}402\,;\,0{,}598]$, de rayon $0{,}098$. On vérifie que la largeur vaut $0{,}196$, soit bien $2\times0{,}098$.

> **Conclusion.** Le rayon vaut $\boxed{0.098}$.`,
    r`**Étape 1 — Écrire la formule.** 
Le rayon au seuil $95\,\%$ vaut :
$$r_n=1{,}96\sqrt{\frac{p(1-p)}{n}}=1{,}96\sqrt{p(1-p)}\times\frac{1}{\sqrt n}.$$

**Étape 2 — Identifier les facteurs.** 
À $p$ fixé, le nombre $1{,}96\sqrt{p(1-p)}$ est une constante indépendante de $n$. Le rayon est donc ce facteur constant multiplié par $\frac{1}{\sqrt n}$.

**Étape 3 — Conclure.** 
Le rayon est bien proportionnel à $\frac{1}{\sqrt n}$ : quand $n$ augmente, il diminue, mais de moins en moins vite. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire la division par $2$.** 
On veut $r_{kn}=\frac{r_n}{2}$. Or :
$$r_{kn}=\frac{r_n}{\sqrt k}.$$
Il faut donc $\sqrt k=2$.

**Étape 2 — Résoudre.** 
En élevant au carré :
$$k=2^2=4.$$

**Étape 3 — Conclure.** 
Il faut multiplier $n$ par $4$, c'est-à-dire quadrupler la taille de l'échantillon. La proposition C est correcte. Multiplier par $2$ ne diviserait le rayon que par $\sqrt2\approx1{,}414$.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}5$ et $n=2500$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}25}{2500}}=\sqrt{0{,}0001}=0{,}01.$$

**Étape 2 — Multiplier par $1{,}96$.** 
$$r=1{,}96\times0{,}01=0{,}0196.$$

**Étape 3 — Vérifier.** 
L'intervalle est $[0{,}5-0{,}0196\,;\,0{,}5+0{,}0196]=[0{,}4804\,;\,0{,}5196]$. On vérifie que $2500=50^2$, donc $\sqrt n=50$ et le rayon vaut aussi $\frac{0{,}98}{50}=0{,}0196$.

> **Conclusion.** Le rayon vaut $\boxed{0.0196}$.`,
    r`**Étape 1 — Utiliser la proportionnalité.** 
Le rayon est $r_n=\frac{1{,}96\sqrt{p(1-p)}}{\sqrt n}$. En remplaçant $n$ par $9n$ :
$$r_{9n}=\frac{1{,}96\sqrt{p(1-p)}}{\sqrt{9n}}=\frac{1}{3}r_n.$$

**Étape 2 — Interpréter.** 
Comme $\sqrt9=3$, le rayon est divisé par $3$. Autrement dit, neuf fois plus d'observations permettent d'obtenir un rayon trois fois plus petit.

**Étape 3 — Conclure.** 
La proposition B est correcte. Les valeurs $9$ et $81$ sont les facteurs sur $n$, pas sur le rayon.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Écrire l'inégalité.** 
Pour $p=0{,}5$, le rayon vaut :
$$r_n=1{,}96\sqrt{\frac{0{,}25}{n}}=\frac{0{,}98}{\sqrt n}.$$
On veut $r_n\le0{,}05$.

**Étape 2 — Résoudre.** 
$$\frac{0{,}98}{\sqrt n}\le0{,}05\iff\sqrt n\ge\frac{0{,}98}{0{,}05}=19{,}6.$$
En élevant au carré :
$$n\ge19{,}6^2=384{,}16.$$

**Étape 3 — Conclure.** 
Le plus petit entier vérifiant cette condition est $n=385$. Vérifions : pour $n=384$, $r_{384}\approx0{,}05001>0{,}05$, tandis que pour $n=385$, $r_{385}\approx0{,}04995\le0{,}05$.

> **Conclusion.** On a $n=\boxed{385}$.`,
    r`**Étape 1 — Calculer le facteur sur $n$.** 
On passe de $n=400$ à $n=1600$, donc $n$ est multiplié par :
$$\frac{1600}{400}=4.$$

**Étape 2 — Utiliser l'effet sur le rayon.** 
Quand $n$ est multiplié par $4$, le rayon est divisé par $\sqrt4=2$. Le rayon initial vaut $0{,}049$, donc le nouveau rayon vaut :
$$r_{1600}=\frac{0{,}049}{2}=0{,}0245.$$

**Étape 3 — Vérifier.** 
Directement : $1{,}96\sqrt{\frac{0{,}25}{1600}}=1{,}96\times\frac{0{,}5}{40}=1{,}96\times0{,}0125=0{,}0245$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}0245$ ».`,
    r`**Étape 1 — Vérifier A.** 
On a $r_n=\frac{1{,}96\sqrt{p(1-p)}}{\sqrt n}$ : à $p$ fixé, $r_n$ est proportionnel à $\frac{1}{\sqrt n}$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : remplacer $n$ par $4n$ divise $\sqrt n$ par $\sqrt4=2$, donc le rayon par $2$. B est vraie.
- C : remplacer $n$ par $9n$ divise $\sqrt n$ par $\sqrt9=3$, donc le rayon par $3$. C est vraie.

**Étape 3 — Éliminer D.** 
Le rayon fait intervenir le facteur $\sqrt{p(1-p)}$ : il dépend de $p$. Par exemple, pour $n=100$, le rayon vaut $0{,}098$ si $p=0{,}5$, mais seulement $0{,}0894$ environ si $p=0{,}2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « À $p$ fixé, le rayon est proportionnel à $\dfrac{1}{\sqrt n}$. », la proposition B : « Multiplier $n$ par $4$ divise le rayon par $2$. » et la proposition C : « Multiplier $n$ par $9$ divise le rayon par $3$. ».`,
    r`**Étape 1 — Écrire l'inégalité.** 
Pour $p=0{,}5$ :
$$\frac{0{,}98}{\sqrt n}\le0{,}02.$$

**Étape 2 — Résoudre.** 
$$\sqrt n\ge\frac{0{,}98}{0{,}02}=49,$$
donc :
$$n\ge49^2=2401.$$

**Étape 3 — Vérifier.** 
Pour $n=2401$, $\sqrt n=49$ et le rayon vaut exactement $\frac{0{,}98}{49}=0{,}02$. Pour $n=2400$, le rayon est légèrement supérieur à $0{,}02$. Le plus petit entier convenable est donc $2401$.

> **Conclusion.** On a $n=\boxed{2401}$.`,
    r`**Étape 1 — Écrire l'inégalité.** 
Pour $p=0{,}3$, on a $p(1-p)=0{,}21$, donc :
$$r_n=1{,}96\sqrt{\frac{0{,}21}{n}}\le0{,}02.$$

**Étape 2 — Isoler $n$.** 
Les deux membres étant positifs, on peut élever au carré :
$$\frac{1{,}96^2\times0{,}21}{n}\le0{,}02^2.$$
Or $1{,}96^2=3{,}8416$ et $0{,}02^2=0{,}0004$, donc :
$$n\ge\frac{3{,}8416\times0{,}21}{0{,}0004}=\frac{0{,}806736}{0{,}0004}=2016{,}84.$$

**Étape 3 — Conclure.** 
Le plus petit entier convenable est $n=2017$. En effet, $n=2016$ donne un rayon très légèrement supérieur à $0{,}02$, tandis que $n=2017$ donne un rayon inférieur ou égal à $0{,}02$.

> **Conclusion.** On a $n=\boxed{2017}$.`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}5$ et $n=10\,000$ :
$$\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0{,}25}{10\,000}}=\sqrt{0{,}000025}=0{,}005.$$

**Étape 2 — Multiplier par $1{,}96$.** 
$$r=1{,}96\times0{,}005=0{,}0098.$$

**Étape 3 — Conclure.** 
La proposition D est correcte. On peut vérifier que $10\,000=100^2$, donc $\sqrt n=100$ et $r=\frac{0{,}98}{100}=0{,}0098$ : avec $10\,000$ observations, le rayon passe sous la barre des $1\,\%$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}0098$ ».`,
    r`**Étape 1 — Écrire l'inégalité.** 
Pour $p=0{,}4$, on a $p(1-p)=0{,}24$, donc :
$$r_n=1{,}96\sqrt{\frac{0{,}24}{n}}\le0{,}03.$$

**Étape 2 — Isoler $n$.** 
En élevant au carré :
$$\frac{1{,}96^2\times0{,}24}{n}\le0{,}03^2,$$
soit :
$$n\ge\frac{3{,}8416\times0{,}24}{0{,}0009}=\frac{0{,}921984}{0{,}0009}\approx1024{,}43.$$

**Étape 3 — Conclure.** 
Le plus petit entier convenable est $n=1025$. Pour $n=1024$, le rayon est très légèrement supérieur à $0{,}03$ ; pour $n=1025$, il est inférieur ou égal à $0{,}03$.

> **Conclusion.** On a $n=\boxed{1025}$.`,
    r`**Étape 1 — Vérifier A.** 
On a $r_n=\frac{1{,}96\sqrt{p(1-p)}}{\sqrt n}$. À $p$ fixé, quand $n$ augmente, $\sqrt n$ augmente et $r_n$ diminue. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : remplacer $n$ par $9n$ divise le rayon par $\sqrt9=3$. B est vraie.
- C : remplacer $n$ par $4n$ divise le rayon par $\sqrt4=2$. C est vraie.

**Étape 3 — Éliminer D.** 
Si $n$ est multiplié par $2$, le rayon est divisé par $\sqrt2\approx1{,}414$, et non par $2$. Pour diviser le rayon par $2$, il faut multiplier $n$ par $4$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « À $p$ fixé, $r_n$ diminue quand $n$ augmente. », la proposition B : « Pour diviser $r_n$ par $3$, il faut multiplier $n$ par $9$. » et la proposition C : « Pour diviser $r_n$ par $2$, il faut multiplier $n$ par $4$. ».`,
    r`**Étape 1 — Écrire l'inégalité.** 
Pour $p=0{,}5$ :
$$\frac{0{,}98}{\sqrt n}\le0{,}01.$$

**Étape 2 — Résoudre.** 
$$\sqrt n\ge\frac{0{,}98}{0{,}01}=98,$$
donc :
$$n\ge98^2=9604.$$

**Étape 3 — Conclure.** 
Le plus petit entier convenable est $n=9604$. Pour $n=9604$, le rayon vaut exactement $0{,}01$ ; pour $n=9603$, il est très légèrement supérieur à $0{,}01$. La proposition C est correcte. On note que $9604=4\times2401$ : pour diviser le rayon par $2$ par rapport au seuil de $0{,}02$, il faut bien quadrupler la taille de l'échantillon.

> **Conclusion.** La bonne réponse est la proposition C : « $n=9604$ ».`,
    r`**Étape 1 — Écrire l'inégalité.** 
Pour $p=0{,}6$, on a $p(1-p)=0{,}24$, donc :
$$r_n=1{,}96\sqrt{\frac{0{,}24}{n}}\le0{,}02.$$

**Étape 2 — Isoler $n$.** 
En élevant au carré :
$$\frac{1{,}96^2\times0{,}24}{n}\le0{,}02^2,$$
d'où :
$$n\ge\frac{3{,}8416\times0{,}24}{0{,}0004}=\frac{0{,}921984}{0{,}0004}=2304{,}96.$$

**Étape 3 — Conclure.** 
Le plus petit entier strictement supérieur à $2304{,}96$ est $n=2305$. Vérifions : $n=2304$ donne un rayon très légèrement supérieur à $0{,}02$, et $n=2305$ un rayon inférieur ou égal à $0{,}02$.

> **Conclusion.** On a $n=\boxed{2305}$.`,
    r`**Étape 1 — Relier le facteur sur $n$ au facteur sur le rayon.** 
Si $n$ est multiplié par $k$, le rayon est divisé par $\sqrt k$. Ici $k=2{,}25$.

**Étape 2 — Calculer la racine.** 
$$k=2{,}25=\frac94=\left(\frac32\right)^2,$$
donc :
$$\sqrt k=\sqrt{2{,}25}=1{,}5.$$

**Étape 3 — Conclure.** 
Le rayon est donc divisé par $1{,}5$. La proposition A est correcte : $n$ augmente de $125\,\%$, mais le rayon ne diminue que de $50\,\%$.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}5$ ».`,
    r`**Étape 1 — Vérifier A.** 
On a $r_n=\frac{1{,}96\sqrt{p(1-p)}}{\sqrt n}$. À $p$ fixé, le numérateur est constant et $\sqrt n\to+\infty$, donc $r_n\to0$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : comme $r_n\to0$, on peut rendre $r_n$ inférieur à n'importe quel seuil positif en prenant $n$ assez grand : l'intervalle devient arbitrairement précis. B est vraie.
- C : la formule contient le facteur $\sqrt{p(1-p)}$, donc le rayon dépend bien de $p$ par ce facteur. C est vraie.

**Étape 3 — Éliminer D.** 
Le rayon est proportionnel à $\frac{1}{\sqrt n}$, et non à $\frac1n$ : il diminue beaucoup plus lentement qu'une proportionnalité à $n$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « À $p$ fixé, $r_n$ tend vers $0$ quand $n$ tend vers $+\infty$. », la proposition B : « Augmenter $n$ permet d'obtenir un intervalle arbitrairement précis. » et la proposition C : « Le rayon dépend de $p$ par le facteur $\sqrt{p(1-p)}$. ».`,
    r`**Étape 1 — Écrire l'inégalité.** 
Pour $p=0{,}5$ :
$$\frac{0{,}98}{\sqrt n}\le0{,}005.$$

**Étape 2 — Résoudre.** 
$$\sqrt n\ge\frac{0{,}98}{0{,}005}=196,$$
donc :
$$n\ge196^2=38\,416.$$

**Étape 3 — Vérifier.** 
Pour $n=38\,416$, $\sqrt n=196$ et le rayon vaut exactement $\frac{0{,}98}{196}=0{,}005$. Pour $n=38\,415$, le rayon est très légèrement supérieur à $0{,}005$. Le plus petit entier convenable est donc $38\,416$.

> **Conclusion.** On a $n=\boxed{38416}$.`,
    r`**Étape 1 — Calculer la racine.** 
Pour $p=0{,}5$ et $n=2401$ :
$$\sqrt{\frac{0{,}25}{2401}}=\frac{0{,}5}{\sqrt{2401}}=\frac{0{,}5}{49}.$$

**Étape 2 — Calculer le rayon.** 
$$r=1{,}96\times\frac{0{,}5}{49}=\frac{0{,}98}{49}=0{,}02.$$

**Étape 3 — Conclure.** 
La proposition B est correcte. On retrouve le seuil du cours : $n=2401$ est la plus petite taille donnant un rayon inférieur ou égal à $0{,}02$ pour $p=0{,}5$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}02$ ».`,
  ],
  "tle-probabilites-p10-s16": [
    r`**Étape 1 — Définir le quantile bilatéral.**
Pour la loi normale centrée réduite $Z$, le réel $u_\alpha$ vérifie $P(-u_\alpha\le Z\le u_\alpha)=1-\alpha$. Au niveau $1-\alpha=0{,}95$, on a $u_\alpha\approx1{,}960$.

**Étape 2 — Éliminer les autres propositions.**
$1{,}645$ correspond au niveau $0{,}90$, $2{,}576$ au niveau $0{,}99$. La valeur $0{,}95$ est le niveau de confiance lui-même, pas le quantile.

**Étape 3 — Vérifier.**
$P(-1{,}96\le Z\le1{,}96)\approx0{,}95$ : c'est bien le quantile bilatéral du niveau $0{,}95$.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}960$ ».`,
    r`**Étape 1 — Écrire le rayon.**
Le rayon de l'intervalle de fluctuation asymptotique au seuil $1-\alpha$ est $r=u_\alpha\sqrt{\frac{p(1-p)}{n}}$. Ici $n=400$, $p=0{,}5$ et $u_\alpha=1{,}96$.

**Étape 2 — Calculer sous la racine.**
$p(1-p)=0{,}5\times0{,}5=0{,}25$, donc $\frac{p(1-p)}{n}=\frac{0{,}25}{400}=0{,}000625$ et $\sqrt{0{,}000625}=0{,}025$.

**Étape 3 — Calculer le rayon.**
$r=1{,}96\times0{,}025=0{,}049$. L'intervalle est $[0{,}5-0{,}049\,;\,0{,}5+0{,}049]=[0{,}451\,;\,0{,}549]$.

> **Conclusion.** Le rayon vaut $r=\boxed{0{,}049}$.`,
    r`**Étape 1 — Rappeler les quantiles usuels.**
Pour $Z$ de loi normale centrée réduite, $P(-u_\alpha\le Z\le u_\alpha)=1-\alpha$. Au niveau $1-\alpha=0{,}99$, $u_\alpha\approx2{,}576$.

**Étape 2 — Éliminer les autres propositions.**
$1{,}645$ correspond au niveau $0{,}90$ et $1{,}960$ au niveau $0{,}95$. La valeur $2{,}330$ est le quantile unilatéral au niveau $0{,}99$ : $P(Z\le2{,}330)\approx0{,}99$, ce qui ne donne pas un intervalle bilatéral de niveau $0{,}99$.

**Étape 3 — Conclure.**
Le quantile bilatéral du niveau $0{,}99$ est $2{,}576$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2{,}576$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, $u_\alpha$ est le réel positif tel que $P(-u_\alpha\le Z\le u_\alpha)=1-\alpha$ : A est vraie. Pour le niveau $0{,}95$, $u_\alpha\approx1{,}960$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Quand le niveau $1-\alpha$ augmente, l'intervalle $[-u_\alpha\,;\,u_\alpha]$ doit contenir davantage de probabilité, donc $u_\alpha$ augmente : C est vraie. $u_\alpha$ est un réel positif, il n'est pas négatif : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $u_\alpha$ est défini par $P(-u_\alpha\le Z\le u_\alpha)=1-\alpha$ », B : « pour le niveau $0{,}95$, $u_\alpha\approx1{,}960$ » et C : « $u_\alpha$ augmente quand le niveau $1-\alpha$ augmente ».`,
    r`**Étape 1 — Identifier le niveau.**
Le niveau de confiance est $1-\alpha=0{,}90$. On cherche $u_\alpha$ tel que $P(-u_\alpha\le Z\le u_\alpha)=0{,}90$.

**Étape 2 — Utiliser la valeur usuelle.**
Par symétrie de la loi normale centrée réduite, $P(Z\le u_\alpha)=1-\frac{\alpha}{2}=0{,}95$. Le quantile d'ordre $0{,}95$ de la loi normale centrée réduite vaut environ $1{,}645$.

**Étape 3 — Conclure.**
Au niveau $0{,}90$, $u_\alpha\approx1{,}645$.

> **Conclusion.** On obtient $u_\alpha\approx\boxed{1{,}645}$.`,
    r`**Étape 1 — Rappeler la condition usuelle.**
L'approximation de la loi binomiale par la loi normale est d'autant meilleure que $np$ et $n(1-p)$ sont grands. Les conditions usuelles retenues sont $np\ge5$ et $n(1-p)\ge5$ : c'est la proposition B.

**Étape 2 — Éliminer les autres propositions.**
La proposition A ne contrôle pas $p$ : avec $n=30$ et $p=0{,}01$, on a $np=0{,}3$, trop petit. La proposition C est trop restrictive : $p=0{,}2$ convient si $n$ est grand. La proposition D donne les mauvaises inégalités.

**Étape 3 — Vérifier.**
Pour $n=100$ et $p=0{,}5$, $np=50\ge5$ et $n(1-p)=50\ge5$ : les conditions sont bien vérifiées.

> **Conclusion.** La bonne réponse est la proposition B : « $np\ge 5$ et $n(1-p)\ge 5$ ».`,
    r`**Étape 1 — Écrire le rayon.**
Le rayon est $r=u_\alpha\sqrt{\frac{p(1-p)}{n}}$ avec $u_\alpha=1{,}96$, $p=0{,}5$ et $n=2\,500$.

**Étape 2 — Calculer sous la racine.**
$p(1-p)=0{,}25$, donc $\frac{p(1-p)}{n}=\frac{0{,}25}{2\,500}=0{,}0001$ et $\sqrt{0{,}0001}=0{,}01$.

**Étape 3 — Calculer le rayon.**
$r=1{,}96\times0{,}01=0{,}0196$. L'intervalle de fluctuation asymptotique est $[0{,}5-0{,}0196\,;\,0{,}5+0{,}0196]=[0{,}4804\,;\,0{,}5196]$.

> **Conclusion.** Le rayon vaut $r=\boxed{0{,}0196}$.`,
    r`**Étape 1 — Énoncer Moivre–Laplace.**
Le théorème de Moivre–Laplace affirme que $P(F_n\in I_n)=1-\alpha+o(1)$ quand $n\to+\infty$ : A est vraie. Le niveau réel tend donc vers $1-\alpha$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Le terme $o(1)$ n'est pas nul en général pour $n$ fini : $P(F_n\in I_n)$ n'est pas exactement $1-\alpha$ : C est vraie. La proposition D affirme une égalité exacte pour tout $n$, ce que le théorème ne dit pas : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $P(F_n\in I_n)=1-\alpha+o(1)$ », B : « le niveau réel de $I_n$ tend vers $1-\alpha$ quand $n\to+\infty$ » et C : « pour $n$ fini, $P(F_n\in I_n)$ n'est pas exactement $1-\alpha$ en général ».`,
    r`**Étape 1 — Écrire le rayon majoré.**
Pour $\alpha=0{,}05$, $u_\alpha=1{,}96$, donc le rayon majoré est $\frac{u_\alpha}{2\sqrt n}=\frac{1{,}96}{2\sqrt n}=\frac{0{,}98}{\sqrt n}\le\frac{1}{\sqrt n}$.

**Étape 2 — Calculer pour $n=400$.**
$\sqrt{400}=20$, donc $\frac{1}{\sqrt{400}}=\frac{1}{20}=0{,}05$.

**Étape 3 — Vérifier.**
$\frac{0{,}98}{20}=0{,}049\le0{,}05$ : la majoration par $\frac{1}{\sqrt n}$ est bien vérifiée.

> **Conclusion.** On obtient $\frac{1}{\sqrt n}=\boxed{0{,}05}$.`,
    r`**Étape 1 — Identifier le niveau.**
Pour un niveau de confiance $1-\alpha=0{,}95$, on cherche $u_\alpha$ tel que $P(-u_\alpha\le Z\le u_\alpha)=0{,}95$.

**Étape 2 — Utiliser la symétrie.**
La loi normale centrée réduite est symétrique : $P(Z\le u_\alpha)=1-\frac{\alpha}{2}=0{,}975$. Le quantile d'ordre $0{,}975$ vaut environ $1{,}96$.

**Étape 3 — Conclure.**
La valeur usuelle est $u_\alpha\approx1{,}96$.

> **Conclusion.** La réponse est « 1,96 ».`,
    r`**Étape 1 — Écrire l'intervalle de fluctuation asymptotique.**
Au seuil $1-\alpha$, l'intervalle de fluctuation asymptotique est $I_n=\left[p-u_\alpha\sqrt{\frac{p(1-p)}{n}}\,;\,p+u_\alpha\sqrt{\frac{p(1-p)}{n}}\right]$. C'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
La proposition A utilise le rayon majoré $\frac{u_\alpha}{2\sqrt n}$ au lieu du rayon exact. La proposition B divise par $n^2$ sous la racine. La proposition C donne un intervalle asymétrique $[p-r\,;\,p]$, qui ne contient pas $p$ en son centre.

**Étape 3 — Vérifier.**
Pour $n=100$, $p=0{,}5$ et $\alpha=0{,}05$, la proposition D donne $[0{,}5-0{,}098\,;\,0{,}5+0{,}098]=[0{,}402\,;\,0{,}598]$, cohérent avec le cours.

> **Conclusion.** La bonne réponse est la proposition D : « $[p - u_\alpha\sqrt{\frac{p(1-p)}{n}}\,;\,p + u_\alpha\sqrt{\frac{p(1-p)}{n}}]$ ».`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=2\,500$, $p=0{,}5$ et $\alpha=0{,}05$, le rayon est $r=1{,}96\sqrt{\frac{0{,}25}{2\,500}}=1{,}96\times0{,}01=0{,}0196$.

**Étape 2 — Calculer la borne supérieure.**
La borne supérieure de l'intervalle de fluctuation asymptotique est $p+r=0{,}5+0{,}0196=0{,}5196$.

**Étape 3 — Vérifier.**
L'intervalle est $[0{,}4804\,;\,0{,}5196]$ : il est bien centré en $p=0{,}5$ et sa demi-largeur vaut $0{,}0196$.

> **Conclusion.** La borne supérieure vaut $\boxed{0{,}5196}$.`,
    r`**Étape 1 — Vérifier A et B.**
L'intervalle de confiance asymptotique de Wald est $IC_n(\alpha)=\left[f-u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f+u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$ : A est vraie. Son rayon est bien estimé par $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Pour $\alpha=0{,}05$, $u_\alpha=1{,}96$, donc $\frac{u_\alpha}{2\sqrt n}=\frac{0{,}98}{\sqrt n}\le\frac{1}{\sqrt n}$ : C est vraie. L'intervalle est centré en la fréquence observée $f$, pas en $p$ qui est inconnu : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $IC_n(\alpha)=\left[f - u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f + u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$ », B : « le rayon est estimé par $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ » et C : « pour $\alpha=0{,}05$, le rayon majoré $\frac{u_\alpha}{2\sqrt n}$ vaut au plus $\frac{1}{\sqrt n}$ ».`,
    r`**Étape 1 — Écrire le rayon estimé.**
Le rayon de l'intervalle de confiance de Wald est $r=u_\alpha\sqrt{\frac{f(1-f)}{n}}$ avec $f=0{,}5$, $n=625$ et $u_\alpha=1{,}96$.

**Étape 2 — Calculer sous la racine.**
$f(1-f)=0{,}25$, donc $\frac{f(1-f)}{n}=\frac{0{,}25}{625}=0{,}0004$ et $\sqrt{0{,}0004}=0{,}02$.

**Étape 3 — Calculer le rayon.**
$r=1{,}96\times0{,}02=0{,}0392$. L'intervalle de confiance est $[0{,}5-0{,}0392\,;\,0{,}5+0{,}0392]=[0{,}4608\,;\,0{,}5392]$.

> **Conclusion.** Le rayon estimé vaut $r=\boxed{0{,}0392}$.`,
    r`**Étape 1 — Écrire le rayon majoré.**
Pour $\alpha=0{,}05$, $u_\alpha=1{,}96$, donc le rayon majoré est $\frac{u_\alpha}{2\sqrt n}=\frac{1{,}96}{2\sqrt n}=\frac{0{,}98}{\sqrt n}$.

**Étape 2 — Comparer à $\frac{1}{\sqrt n}$.**
Comme $0{,}98\le1$, on a $\frac{0{,}98}{\sqrt n}\le\frac{1}{\sqrt n}$ pour tout $n\ge1$. Le rayon majoré est donc bien inférieur ou égal à $\frac{1}{\sqrt n}$.

**Étape 3 — Conclure.**
La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=100$, $f=0{,}5$ et $\alpha=0{,}05$, le rayon de l'intervalle de confiance de Wald est $r=1{,}96\sqrt{\frac{0{,}5\times0{,}5}{100}}=1{,}96\times0{,}05=0{,}098$.

**Étape 2 — Construire l'intervalle.**
$IC=\left[0{,}5-0{,}098\,;\,0{,}5+0{,}098\right]=[0{,}402\,;\,0{,}598]$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
$[0{,}451\,;\,0{,}549]$ correspondrait à un rayon de $0{,}049$, soit $n=400$. $[0{,}480\,;\,0{,}520]$ correspondrait à un rayon de $0{,}02$, soit $n=2\,401$. $[0{,}304\,;\,0{,}696]$ correspondrait à un rayon de $0{,}196$, soit $n=25$.

> **Conclusion.** La bonne réponse est la proposition A : « $[0{,}402\,;\,0{,}598]$ ».`,
    r`**Étape 1 — Écrire l'inégalité sur le rayon.**
Pour $\alpha=0{,}05$ et $f=0{,}5$, le rayon estimé est $r=1{,}96\sqrt{\frac{0{,}25}{n}}=\frac{0{,}98}{\sqrt n}$. On veut $r\le0{,}02$.

**Étape 2 — Isoler $n$.**
$\frac{0{,}98}{\sqrt n}\le0{,}02$ équivaut à $\sqrt n\ge\frac{0{,}98}{0{,}02}=49$, soit $n\ge49^2=2\,401$.

**Étape 3 — Vérifier.**
Pour $n=2\,401$, $r=\frac{0{,}98}{49}=0{,}02$. Pour $n=2\,400$, $r=\frac{0{,}98}{\sqrt{2\,400}}\approx0{,}020004>0{,}02$. Le plus petit entier est donc $2\,401$.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{2401}$.`,
    r`**Étape 1 — Vérifier A et B.**
La loi des grands nombres donne $F_n\to p$ en probabilité et la continuité de $x\mapsto x(1-x)$ sur $[0\,;\,1]$ permet d'en déduire que $F_n(1-F_n)$ converge en probabilité vers $p(1-p)$ : A et B sont vraies.

**Étape 2 — Vérifier C et éliminer D.**
La convergence précédente, combinée au théorème de Slutsky, donne $P(p\in IC_n(\alpha))\to1-\alpha$ quand $n\to+\infty$ : C est vraie. Le texte précise que la justification complète dépasse le lycée : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $F_n(1-F_n)$ converge en probabilité vers $p(1-p)$ », B : « la fonction $x\mapsto x(1-x)$ est continue sur $[0\,;\,1]$ » et C : « $P(p\in IC_n(\alpha))\to1-\alpha$ quand $n\to+\infty$ ».`,
    r`**Étape 1 — Écrire le rayon majoré.**
Pour $\alpha=0{,}05$, le rayon majoré est $\frac{u_\alpha}{2\sqrt n}=\frac{0{,}98}{\sqrt n}$, qui est majoré par $\frac{1}{\sqrt n}$.

**Étape 2 — Calculer pour $n=10\,000$.**
$\sqrt{10\,000}=100$, donc $\frac{1}{\sqrt{10\,000}}=\frac{1}{100}=0{,}01$.

**Étape 3 — Vérifier.**
Le rayon majoré exact vaut $\frac{0{,}98}{100}=0{,}0098\le0{,}01$ : la majoration est bien vérifiée.

> **Conclusion.** On obtient $\frac{1}{\sqrt n}=\boxed{0{,}01}$.`,
    r`**Étape 1 — Majorer le rayon estimé.**
Pour tout $f\in[0\,;\,1]$, $f(1-f)\le\frac14$, donc $\sqrt{\frac{f(1-f)}{n}}\le\frac{1}{2\sqrt n}$ et le rayon estimé vérifie $u_\alpha\sqrt{\frac{f(1-f)}{n}}\le\frac{u_\alpha}{2\sqrt n}$.

**Étape 2 — Comparer au rayon majoré.**
Pour $\alpha=0{,}05$, $u_\alpha=1{,}96$, donc le rayon estimé est au plus $\frac{0{,}98}{\sqrt n}\le\frac{1}{\sqrt n}$. Il ne peut donc pas dépasser le rayon majoré.

**Étape 3 — Conclure.**
La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
  ],
  "tle-probabilites-p10-s17": [
    r`**Étape 1 — Rappeler la définition de l'intervalle de confiance de Wald.**
Au niveau $1-\alpha$, l'intervalle de confiance asymptotique fondé sur la fréquence observée $f$ est $IC_n(\alpha)=\left[f-u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f+u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$. C'est la proposition A.

**Étape 2 — Éliminer les autres propositions.**
La proposition B est l'intervalle de fluctuation asymptotique, centré en $p$ qui est inconnu. La proposition C utilise le rayon majoré $\frac{u_\alpha}{2\sqrt n}$ au lieu du rayon estimé. La proposition D divise par $n^2$ sous la racine.

**Étape 3 — Vérifier.**
Pour $n=100$, $f=0{,}5$ et $\alpha=0{,}05$, la proposition A donne $[0{,}5-0{,}098\,;\,0{,}5+0{,}098]=[0{,}402\,;\,0{,}598]$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[f - u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f + u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$ ».`,
    r`**Étape 1 — Écrire le rayon.**
Le rayon de l'intervalle de confiance de Wald est $r=u_\alpha\sqrt{\frac{f(1-f)}{n}}$ avec $n=100$, $f=0{,}5$ et $u_\alpha=1{,}96$.

**Étape 2 — Calculer sous la racine.**
$f(1-f)=0{,}5\times0{,}5=0{,}25$, donc $\frac{f(1-f)}{n}=\frac{0{,}25}{100}=0{,}0025$ et $\sqrt{0{,}0025}=0{,}05$.

**Étape 3 — Calculer le rayon.**
$r=1{,}96\times0{,}05=0{,}098$. L'intervalle de confiance est $[0{,}5-0{,}098\,;\,0{,}5+0{,}098]=[0{,}402\,;\,0{,}598]$.

> **Conclusion.** Le rayon vaut $r=\boxed{0{,}098}$.`,
    r`**Étape 1 — Utiliser la loi des grands nombres.**
La fréquence $F_n=\frac{X_n}{n}$ converge en probabilité vers $p$ quand $n\to+\infty$.

**Étape 2 — Appliquer la continuité.**
La fonction $x\mapsto x(1-x)$ est continue sur $[0\,;\,1]$. Comme $F_n$ prend ses valeurs dans $[0\,;\,1]$, la convergence en probabilité de $F_n$ vers $p$ entraîne celle de $F_n(1-F_n)$ vers $p(1-p)$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
$0$ serait la limite si $p=0$ ou $p=1$ seulement. $p$ est la limite de $F_n$, pas de $F_n(1-F_n)$. $\frac14$ est le maximum de $x(1-x)$, atteint seulement pour $p=\frac12$.

> **Conclusion.** La bonne réponse est la proposition C : « $p(1-p)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
L'intervalle de confiance de Wald est $IC_n(\alpha)=\left[f-u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f+u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$ : il est centré en la fréquence observée $f$ et son rayon est $u_\alpha\sqrt{\frac{f(1-f)}{n}}$. A et B sont vraies.

**Étape 2 — Vérifier C et éliminer D.**
Par définition asymptotique, $P(p\in IC_n(\alpha))\to1-\alpha$ quand $n\to+\infty$ : C est vraie. L'intervalle est centré en $f$, qui est connu, et non en $p$, qui est inconnu : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $IC_n(\alpha)$ est centré en la fréquence observée $f$ », B : « son rayon est $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ » et C : « $P(p\in IC_n(\alpha))\to1-\alpha$ quand $n\to+\infty$ ».`,
    r`**Étape 1 — Remplacer $f$ par sa valeur.**
On considère $f=0{,}4$. On cherche $f(1-f)$, quantité qui intervient dans le rayon $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ de l'intervalle de confiance de Wald.

**Étape 2 — Calculer.**
$1-f=1-0{,}4=0{,}6$, donc $f(1-f)=0{,}4\times0{,}6=0{,}24$.

**Étape 3 — Vérifier.**
On peut aussi écrire $f(1-f)=\frac14-\left(f-\frac12\right)^2=\frac14-0{,}01=0{,}24$. Le résultat est confirmé.

> **Conclusion.** On obtient $f(1-f)=\boxed{0{,}24}$.`,
    r`**Étape 1 — Relire la preuve de la convergence.**
Dans la démonstration, on utilise que la fonction $x\mapsto x(1-x)$ est continue sur $[0\,;\,1]$ : c'est la proposition B.

**Étape 2 — Expliquer le rôle de la continuité.**
Sur l'événement $|F_n-p|\le\delta$, la continuité donne $|F_n(1-F_n)-p(1-p)|\le\eta$ pour $\delta$ assez petit, d'où $P(|F_n(1-F_n)-p(1-p)|>\eta)\le P(|F_n-p|>\delta)\to0$.

**Étape 3 — Éliminer les autres propositions.**
La fonction $x\mapsto x(1-x)$ n'est pas croissante sur $[0\,;\,1]$ (elle décroît après $\frac12$), elle n'est pas paire et elle est concave et non strictement convexe. Seule la continuité est utilisée.

> **Conclusion.** La bonne réponse est la proposition B : « elle est continue sur $[0\,;\,1]$ ».`,
    r`**Étape 1 — Écrire le rayon.**
Le rayon de l'intervalle de confiance de Wald est $r=u_\alpha\sqrt{\frac{f(1-f)}{n}}$ avec $n=2\,500$, $f=0{,}5$ et $u_\alpha=1{,}96$.

**Étape 2 — Calculer sous la racine.**
$f(1-f)=0{,}25$, donc $\frac{f(1-f)}{n}=\frac{0{,}25}{2\,500}=0{,}0001$ et $\sqrt{0{,}0001}=0{,}01$.

**Étape 3 — Calculer le rayon.**
$r=1{,}96\times0{,}01=0{,}0196$. L'intervalle de confiance est $[0{,}5-0{,}0196\,;\,0{,}5+0{,}0196]=[0{,}4804\,;\,0{,}5196]$.

> **Conclusion.** Le rayon vaut $r=\boxed{0{,}0196}$.`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $x\mapsto x(1-x)$ est un polynôme, donc continue sur $[0\,;\,1]$ : A est vraie. La loi des grands nombres donne $P(|F_n-p|>\delta)\to0$ pour tout $\delta>0$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Sur l'événement $|F_n-p|\le\delta$, la continuité de $x\mapsto x(1-x)$ donne $|F_n(1-F_n)-p(1-p)|\le\eta$ pour $\delta$ assez petit : C est vraie. La limite est $p(1-p)$ et non $\frac14$, qui n'est atteint que pour $p=\frac12$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x\mapsto x(1-x)$ est continue sur $[0\,;\,1]$ », B : « par la loi des grands nombres, $P(|F_n-p|>\delta)\to0$ pour tout $\delta>0$ » et C : « sur l'événement $|F_n-p|\le\delta$, la continuité donne $|F_n(1-F_n)-p(1-p)|\le\eta$ pour $\delta$ assez petit ».`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=100$, $f=0{,}5$ et $\alpha=0{,}05$, le rayon est $r=1{,}96\sqrt{\frac{0{,}25}{100}}=1{,}96\times0{,}05=0{,}098$.

**Étape 2 — Calculer la borne supérieure.**
La borne supérieure de l'intervalle de confiance est $f+r=0{,}5+0{,}098=0{,}598$.

**Étape 3 — Vérifier.**
L'intervalle de confiance est $[0{,}402\,;\,0{,}598]$ : il est centré en $f=0{,}5$ et sa demi-largeur vaut bien $0{,}098$.

> **Conclusion.** La borne supérieure vaut $\boxed{0{,}598}$.`,
    r`**Étape 1 — Identifier le niveau.**
Pour un niveau de confiance $1-\alpha=0{,}95$, on cherche $u_\alpha$ tel que $P(-u_\alpha\le Z\le u_\alpha)=0{,}95$.

**Étape 2 — Utiliser la symétrie.**
La loi normale centrée réduite est symétrique : $P(Z\le u_\alpha)=1-\frac{\alpha}{2}=0{,}975$. Le quantile d'ordre $0{,}975$ vaut environ $1{,}96$.

**Étape 3 — Conclure.**
La valeur usuelle est $u_\alpha\approx1{,}96$.

> **Conclusion.** La réponse est « 1,96 ».`,
    r`**Étape 1 — Comparer les deux rayons.**
Pour tout $f\in[0\,;\,1]$, $f(1-f)=\frac14-\left(f-\frac12\right)^2\le\frac14$, donc $\sqrt{\frac{f(1-f)}{n}}\le\frac{1}{2\sqrt n}$ et le rayon estimé vérifie $u_\alpha\sqrt{\frac{f(1-f)}{n}}\le\frac{u_\alpha}{2\sqrt n}$. C'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
La proposition A affirme $f(1-f)\ge\frac14$, ce qui est faux en général. La proposition B est fausse puisque le rayon estimé est toujours inférieur ou égal au rayon majoré. La proposition C est fausse : $f$ est une observation et non $p$.

**Étape 3 — Interpréter.**
Le rayon estimé est plus petit que le rayon majoré : l'intervalle de confiance est donc plus court, tout en gardant le même niveau asymptotique.

> **Conclusion.** La bonne réponse est la proposition D : « parce que $f(1-f)\le\frac14$, donc le rayon estimé est plus petit et plus précis que le rayon majoré ».`,
    r`**Étape 1 — Écrire le rayon.**
Le rayon de l'intervalle de confiance de Wald est $r=u_\alpha\sqrt{\frac{f(1-f)}{n}}$ avec $n=1\,600$, $f=0{,}5$ et $u_\alpha=1{,}96$.

**Étape 2 — Calculer sous la racine.**
$f(1-f)=0{,}25$, donc $\frac{f(1-f)}{n}=\frac{0{,}25}{1\,600}=0{,}00015625$ et $\sqrt{0{,}00015625}=0{,}0125$.

**Étape 3 — Calculer le rayon.**
$r=1{,}96\times0{,}0125=0{,}0245$. L'intervalle de confiance est $[0{,}5-0{,}0245\,;\,0{,}5+0{,}0245]=[0{,}4755\,;\,0{,}5245]$.

> **Conclusion.** Le rayon vaut $r=\boxed{0{,}0245}$.`,
    r`**Étape 1 — Vérifier A et B.**
L'intervalle de fluctuation asymptotique est $I_n=\left[p-u_\alpha\sqrt{\frac{p(1-p)}{n}}\,;\,p+u_\alpha\sqrt{\frac{p(1-p)}{n}}\right]$ : il est centré en $p$ : A est vraie. L'intervalle de confiance de Wald est centré en la fréquence observée $f$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Le rayon de l'intervalle de confiance est estimé par $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ : C est vraie. L'intervalle de confiance est centré en $f$ et non en $p$, qui est inconnu : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « l'intervalle de fluctuation asymptotique est centré en $p$ », B : « l'intervalle de confiance de Wald est centré en la fréquence observée $f$ » et C : « le rayon de l'intervalle de confiance peut être estimé par $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ ».`,
    r`**Étape 1 — Écrire le rayon majoré.**
Pour $\alpha=0{,}05$, $u_\alpha=1{,}96$, donc le rayon majoré est $\frac{u_\alpha}{2\sqrt n}=\frac{1{,}96}{2\sqrt n}=\frac{0{,}98}{\sqrt n}$.

**Étape 2 — Calculer pour $n=400$.**
$\sqrt{400}=20$, donc $\frac{u_\alpha}{2\sqrt n}=\frac{1{,}96}{2\times20}=\frac{1{,}96}{40}=0{,}049$.

**Étape 3 — Vérifier.**
$\frac{0{,}98}{20}=0{,}049$ et $0{,}049\le\frac{1}{\sqrt{400}}=0{,}05$ : la majoration est bien vérifiée.

> **Conclusion.** Le rayon majoré vaut $\boxed{0{,}049}$.`,
    r`**Étape 1 — Majorer $f(1-f)$.**
Pour tout $f\in[0\,;\,1]$, $f(1-f)\le\frac14$, donc $\sqrt{\frac{f(1-f)}{n}}\le\frac{1}{2\sqrt n}$.

**Étape 2 — Comparer les rayons.**
En multipliant par $u_\alpha>0$, on obtient $u_\alpha\sqrt{\frac{f(1-f)}{n}}\le\frac{u_\alpha}{2\sqrt n}$ : le rayon estimé est bien inférieur ou égal au rayon majoré. Pour $f=0{,}5$, il y a même égalité.

**Étape 3 — Conclure.**
La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=400$, $f=0{,}25$ et $\alpha=0{,}05$, le rayon est $r=1{,}96\sqrt{\frac{0{,}25\times0{,}75}{400}}=1{,}96\sqrt{0{,}00046875}\approx1{,}96\times0{,}02165\approx0{,}0424$.

**Étape 2 — Construire l'intervalle.**
$IC=\left[0{,}25-0{,}0424\,;\,0{,}25+0{,}0424\right]\approx[0{,}208\,;\,0{,}292]$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
$[0{,}214\,;\,0{,}286]$ correspondrait à un rayon de $0{,}036$, trop petit. $[0{,}250\,;\,0{,}250]$ est réduit à un point. $[0{,}165\,;\,0{,}335]$ correspondrait à un rayon de $0{,}085$, trop grand.

> **Conclusion.** La bonne réponse est la proposition A : « $[0{,}208\,;\,0{,}292]$ ».`,
    r`**Étape 1 — Écrire l'inégalité sur le rayon.**
Pour $\alpha=0{,}05$ et $f=0{,}5$, le rayon estimé est $r=1{,}96\sqrt{\frac{0{,}25}{n}}=\frac{0{,}98}{\sqrt n}$. On veut $r\le0{,}05$.

**Étape 2 — Isoler $n$.**
$\frac{0{,}98}{\sqrt n}\le0{,}05$ équivaut à $\sqrt n\ge\frac{0{,}98}{0{,}05}=19{,}6$, soit $n\ge19{,}6^2=384{,}16$.

**Étape 3 — Vérifier.**
Le plus petit entier est $n=385$. Pour $n=385$, $r=\frac{0{,}98}{\sqrt{385}}\approx0{,}04995\le0{,}05$. Pour $n=384$, $r\approx0{,}05001>0{,}05$.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{385}$.`,
    r`**Étape 1 — Vérifier A et B.**
La fréquence $F_n=\frac{X_n}{n}$ est comprise entre $0$ et $1$ : A est vraie. La continuité de $x\mapsto x(1-x)$ et la loi des grands nombres donnent la convergence en probabilité de $F_n(1-F_n)$ vers $p(1-p)$ : B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Le texte précise que la justification complète de l'intervalle de Wald fait appel au théorème de Slutsky, qui dépasse le lycée : C est vraie. La convergence établie est une convergence en probabilité et non une convergence en loi : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $F_n$ prend ses valeurs dans $[0\,;\,1]$ », B : « $F_n(1-F_n)$ converge en probabilité vers $p(1-p)$ » et C : « la justification complète fait appel au théorème de Slutsky, hors programme ».`,
    r`**Étape 1 — Écrire le rayon majoré.**
Pour $\alpha=0{,}05$, $u_\alpha=1{,}96$, donc le rayon majoré est $\frac{u_\alpha}{2\sqrt n}=\frac{1{,}96}{2\sqrt n}=\frac{0{,}98}{\sqrt n}$.

**Étape 2 — Calculer pour $n=10\,000$.**
$\sqrt{10\,000}=100$, donc $\frac{u_\alpha}{2\sqrt n}=\frac{1{,}96}{2\times100}=\frac{1{,}96}{200}=0{,}0098$.

**Étape 3 — Vérifier.**
$\frac{0{,}98}{100}=0{,}0098$ et $0{,}0098\le\frac{1}{\sqrt{10\,000}}=0{,}01$ : la majoration est bien vérifiée.

> **Conclusion.** Le rayon majoré vaut $\boxed{0{,}0098}$.`,
    r`**Étape 1 — Relire la définition de l'intervalle de confiance.**
L'intervalle de confiance de Wald au niveau $1-\alpha$ est $IC_n(\alpha)=\left[f-u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f+u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$.

**Étape 2 — Identifier le centre.**
Le centre de cet intervalle est le milieu de ses bornes : $\frac{(f-r)+(f+r)}{2}=f$, où $r=u_\alpha\sqrt{\frac{f(1-f)}{n}}$. L'intervalle est donc centré en la fréquence observée $f$, et non en $p$ qui est inconnu.

**Étape 3 — Conclure.**
La réponse est « f ».

> **Conclusion.** La réponse est « f ».`,
  ],
  "tle-probabilites-p10-s18": [
    r`**Étape 1 — Rappeler la formule du programme.**
Au niveau $95\,\%$, l'intervalle de confiance simplifié du programme, construit à partir de la fréquence observée $f$ sur un échantillon de taille $n$, est $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$.

**Étape 2 — Identifier la proposition correcte.**
Le rayon vaut $\frac{1}{\sqrt n}$ et non $\frac{1}{n}$ ni $\frac{1{,}96}{\sqrt n}$ : la proposition A est la bonne.

**Étape 3 — Éliminer les distracteurs.**
B utilise $\frac1n$ au lieu de $\frac{1}{\sqrt n}$, C correspond au rayon asymptotique de Wald et non au rayon simplifié du programme, D double le rayon. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ ».`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=100$, le rayon de l'intervalle de confiance au niveau $95\,\%$ du programme vaut $\frac{1}{\sqrt{100}}=\frac{1}{10}=0{,}1$.

**Étape 2 — Calculer la borne inférieure.**
La borne inférieure est $f-\frac{1}{\sqrt n}=0{,}42-0{,}1=0{,}32$.

**Étape 3 — Vérifier.**
La borne supérieure vaudrait $0{,}42+0{,}1=0{,}52$ ; l'intervalle est bien $[0{,}32\,;\,0{,}52]$, centré en $0{,}42$ et de rayon $0{,}1$. La borne inférieure est cohérente.

> **Conclusion.** La borne inférieure vaut $\boxed{0.32}$.`,
    r`**Étape 1 — Rappeler l'intervalle de fluctuation.**
L'intervalle de fluctuation asymptotique au seuil de $95\,\%$ du programme est $\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$, où $p$ est la proportion théorique.

**Étape 2 — Retourner l'intervalle.**
Dire que la fréquence observée $f$ appartient à $\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$ équivaut à $p-\frac{1}{\sqrt n}\le f\le p+\frac{1}{\sqrt n}$, c'est-à-dire $f-\frac{1}{\sqrt n}\le p\le f+\frac{1}{\sqrt n}$.

**Étape 3 — Conclure.**
On obtient exactement l'intervalle de confiance du programme $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ : les deux intervalles coïncident : la réponse est « oui ». Seul le point de vue change, $p$ fixé ou $f$ observé.

> **Conclusion.** L'intervalle de confiance $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ est bien l'intervalle de fluctuation retourné : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
L'intervalle $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ est centré en $f$, puisque ses bornes sont $f-r$ et $f+r$ avec $r=\frac{1}{\sqrt n}$ : A est vraie. Son rayon est précisément $r=\frac{1}{\sqrt n}$ : B est vraie.

**Étape 2 — Justifier C.**
La formule ne fait intervenir que la fréquence observée $f$ et la taille $n$ : elle ne nécessite pas de connaître la proportion $p$ de la population. C est vraie.

**Étape 3 — Réfuter D.**
D est le contraire de C : l'intervalle du programme est justement conçu pour être utilisable sans connaître $p$, contrairement à l'intervalle de fluctuation qui dépend de $p$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Il est centré en la fréquence observée $f$. », B : « Son rayon vaut $\frac{1}{\sqrt n}$. » et C : « Il est utilisable sans connaître la proportion $p$ de la population. ».`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=400$, le rayon de l'intervalle de confiance au niveau $95\,\%$ du programme vaut $\frac{1}{\sqrt{400}}=\frac{1}{20}=0{,}05$.

**Étape 2 — Calculer la borne supérieure.**
La borne supérieure est $f+\frac{1}{\sqrt n}=0{,}55+0{,}05=0{,}60$.

**Étape 3 — Vérifier.**
La borne inférieure vaudrait $0{,}55-0{,}05=0{,}50$ ; l'intervalle est $[0{,}50\,;\,0{,}60]$, centré en $0{,}55$ et de rayon $0{,}05$. La borne supérieure est cohérente.

> **Conclusion.** La borne supérieure vaut $\boxed{0.6}$.`,
    r`**Étape 1 — Rappeler l'origine du rayon.**
Le rayon asymptotique de l'intervalle de confiance au niveau $95\,\%$ est $u_{0{,}05}\sqrt{\frac{p(1-p)}{n}}$ avec $u_{0{,}05}\approx1{,}96$. Comme $p(1-p)\le\frac14$ pour tout $p\in[0\,;\,1]$, on majore $\sqrt{p(1-p)}$ par $\frac12$.

**Étape 2 — Effectuer la majoration.**
Le rayon est donc au plus $1{,}96\times\frac{1}{2\sqrt n}=\frac{0{,}98}{\sqrt n}$. Comme $0{,}98\le1$, on majore encore par $\frac{1}{\sqrt n}$.

**Étape 3 — Conclure et éliminer.**
La constante $1$ vient bien de la majoration $1{,}96\times\frac12=0{,}98\le1$ : la proposition B est la bonne. A oublie la majoration par $\frac12$, C ignore $1{,}96$, D est une inégalité fausse.

> **Conclusion.** La bonne réponse est la proposition B : « la majoration $1{,}96\times\frac12=0{,}98\le1$. ».`,
    r`**Étape 1 — Écrire le rayon.**
Le rayon de l'intervalle de confiance au niveau $95\,\%$ du programme est $r=\frac{1}{\sqrt n}$. Ici $n=2500$.

**Étape 2 — Calculer la racine carrée.**
On a $\sqrt{2500}=50$, puisque $50^2=2500$.

**Étape 3 — Calculer le rayon.**
Donc $r=\frac{1}{50}=0{,}02$. L'intervalle de confiance construit à partir d'une fréquence observée $f$ aurait pour bornes $f-0{,}02$ et $f+0{,}02$, et sa longueur vaudrait $2r=0{,}04$. Le rayon ne dépend pas de $f$ : il est entièrement déterminé par la taille de l'échantillon.

> **Conclusion.** Le rayon vaut $\boxed{0.02}$.`,
    r`**Étape 1 — Traduire l'appartenance.**
Dire que $p\in\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ signifie $F_n-\frac{1}{\sqrt n}\le p\le F_n+\frac{1}{\sqrt n}$.

**Étape 2 — Isoler $F_n$.**
En ajoutant $\frac{1}{\sqrt n}$ à gauche et en retranchant $\frac{1}{\sqrt n}$ à droite, on obtient $p-\frac{1}{\sqrt n}\le F_n\le p+\frac{1}{\sqrt n}$, c'est-à-dire $F_n\in\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$.

**Étape 3 — Conclure.**
Les deux encadrements sont équivalents : la réponse est « oui ». C'est cette équivalence qui fait de l'intervalle de confiance du programme l'intervalle de fluctuation retourné.

> **Conclusion.** On a bien $p\in\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]\iff F_n\in\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
L'appartenance $p\in\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ équivaut à $|p-F_n|\le\frac{1}{\sqrt n}$, ce qui équivaut aussi à $|F_n-p|\le\frac{1}{\sqrt n}$, donc à $F_n\in\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$ : A est vraie.

**Étape 2 — Justifier B.**
L'intervalle de confiance du programme est exactement l'intervalle de fluctuation du programme dans lequel on a échangé les rôles de $p$ et de $F_n$ : c'est l'intervalle de fluctuation retourné. B est vraie.

**Étape 3 — Justifier C et réfuter D.**
Le rayon $\frac{1}{\sqrt n}$ ne dépend que de la taille $n$ de l'échantillon, pas de $p$ : C est vraie. D est donc fausse, car le rayon ne fait pas intervenir $p$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $p\in\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ équivaut à $F_n\in\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$. », B : « L'intervalle de confiance du programme est l'intervalle de fluctuation du programme retourné. » et C : « Le rayon $\frac{1}{\sqrt n}$ ne dépend pas de $p$. ».`,
    r`**Étape 1 — Écrire la relation entre rayon et taille.**
Le rayon de l'intervalle de confiance au niveau $95\,\%$ du programme est $r=\frac{1}{\sqrt n}$. On sait que $r=0{,}05$.

**Étape 2 — Résoudre l'équation.**
On a $\frac{1}{\sqrt n}=0{,}05$, donc $\sqrt n=\frac{1}{0{,}05}=20$, puis $n=20^2=400$.

**Étape 3 — Vérifier.**
Pour $n=400$, le rayon vaut bien $\frac{1}{\sqrt{400}}=\frac{1}{20}=0{,}05$. La valeur trouvée est cohérente.

> **Conclusion.** La taille de l'échantillon est $n=\boxed{400}$.`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=1000$, le rayon de l'intervalle de confiance du programme vaut $\frac{1}{\sqrt{1000}}$. Comme $\sqrt{1000}\approx31{,}6228$, on obtient $r\approx0{,}0316$.

**Étape 2 — Calculer les bornes.**
La borne inférieure vaut $0{,}52-0{,}0316=0{,}4884$ et la borne supérieure vaut $0{,}52+0{,}0316=0{,}5516$. L'intervalle est donc $[0{,}4884\,;\,0{,}5516]$ à $10^{-4}$ près.

**Étape 3 — Éliminer les distracteurs.**
A est faux (rayon $0{,}0516$), B correspond à un rayon de $0{,}02$, D omet la borne supérieure. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $[0{,}4884\,;\,0{,}5516]$ ».`,
    r`**Étape 1 — Poser l'inégalité.**
On veut $\frac{1}{\sqrt n}\le0{,}01$. Les deux membres sont positifs, donc cette inégalité équivaut à $\sqrt n\ge\frac{1}{0{,}01}=100$.

**Étape 2 — Élever au carré.**
Comme $n>0$, on obtient $n\ge100^2=10\,000$.

**Étape 3 — Vérifier.**
Pour $n=10\,000$, le rayon vaut $\frac{1}{\sqrt{10\,000}}=\frac{1}{100}=0{,}01$, ce qui vérifie l'inégalité. Pour $n=9999$, le rayon serait légèrement supérieur à $0{,}01$. La plus petite taille est donc $10\,000$.

> **Conclusion.** La plus petite taille est $n=\boxed{10000}$.`,
    r`**Étape 1 — Justifier A.**
Les deux événements s'écrivent $|F_n-p|\le\frac{1}{\sqrt n}$ : ils sont donc identiques et ont la même probabilité. A est vraie.

**Étape 2 — Justifier B.**
Pour $n$ assez grand, la probabilité que $F_n$ appartienne à $\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$ est au moins proche de $0{,}95$ : en effet, ce rayon majore le rayon asymptotique $1{,}96\sqrt{\frac{p(1-p)}{n}}$ puisque $\sqrt{p(1-p)}\le\frac12$. B est vraie.

**Étape 3 — Justifier C et réfuter D.**
Le rayon $\frac{1}{\sqrt n}$ ne dépend que de $n$ : C est vraie. L'intervalle $\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ est entièrement déterminé par $F_n$ et $n$, sans utiliser $p$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'événement $p\in\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ a la même probabilité que $F_n\in\left[p-\frac{1}{\sqrt n}\,;\,p+\frac{1}{\sqrt n}\right]$. », B : « Pour $n$ assez grand, la probabilité que $p$ appartienne à $\left[F_n-\frac{1}{\sqrt n}\,;\,F_n+\frac{1}{\sqrt n}\right]$ est au moins proche de $0{,}95$. » et C : « Le rayon $\frac{1}{\sqrt n}$ ne dépend pas de $p$. ».`,
    r`**Étape 1 — Traduire la condition sur le rayon.**
Le rayon de l'intervalle de confiance du programme est $\frac{1}{\sqrt n}$. La condition « rayon inférieur ou égal à $0{,}02$ » s'écrit $\frac{1}{\sqrt n}\le0{,}02$.

**Étape 2 — Résoudre l'inégalité.**
Cela équivaut à $\sqrt n\ge\frac{1}{0{,}02}=50$, puis à $n\ge50^2=2500$. Ainsi, $n\ge2500$ est exactement la condition nécessaire et suffisante.

**Étape 3 — Conclure.**
Pour $n=2500$, le rayon vaut $\frac{1}{50}=0{,}02$, et il diminue quand $n$ augmente : la réponse est « oui ». La condition $n\ge2500$ suffit bien.

> **Conclusion.** La condition $\frac{1}{\sqrt n}\le0{,}02$ équivaut à $n\ge2500$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=1600$, le rayon de l'intervalle de confiance au niveau $95\,\%$ du programme vaut $\frac{1}{\sqrt{1600}}=\frac{1}{40}=0{,}025$.

**Étape 2 — Calculer la borne supérieure.**
La borne supérieure vaut $f+\frac{1}{\sqrt n}=0{,}35+0{,}025=0{,}375$.

**Étape 3 — Vérifier.**
La borne inférieure serait $0{,}35-0{,}025=0{,}325$ : l'intervalle est $[0{,}325\,;\,0{,}375]$, centré en $0{,}35$, de rayon $0{,}025$. Le résultat est cohérent.

> **Conclusion.** La borne supérieure vaut $\boxed{0.375}$.`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=100$, le rayon de l'intervalle de confiance du programme vaut $\frac{1}{\sqrt{100}}=\frac{1}{10}=0{,}1$.

**Étape 2 — Calculer les bornes.**
La borne inférieure vaut $0{,}03-0{,}1=-0{,}07$ et la borne supérieure vaut $0{,}03+0{,}1=0{,}13$. L'intervalle est donc $[-0{,}07\,;\,0{,}13]$.

**Étape 3 — Éliminer les distracteurs.**
A omet la borne supérieure, B tronque la borne inférieure à $0$, C correspondrait à un rayon de $0{,}01$. Seule la proposition D convient. On remarque que l'intervalle dépasse $[0\,;\,1]$ : c'est une limite de cette formule simplifiée.

> **Conclusion.** La bonne réponse est la proposition D : « $[-0{,}07\,;\,0{,}13]$ ».`,
    r`**Étape 1 — Poser l'inégalité.**
On veut $\frac{1}{\sqrt n}\le0{,}005$. Comme les deux membres sont positifs, cela équivaut à $\sqrt n\ge\frac{1}{0{,}005}=200$.

**Étape 2 — Élever au carré.**
On obtient $n\ge200^2=40\,000$.

**Étape 3 — Vérifier.**
Pour $n=40\,000$, $\sqrt n=200$ et le rayon vaut $\frac{1}{200}=0{,}005$, ce qui convient. Toute taille inférieure donnerait un rayon strictement supérieur à $0{,}005$. La plus petite taille est donc $40\,000$.

> **Conclusion.** La plus petite taille est $n=\boxed{40000}$.`,
    r`**Étape 1 — Calculer le rayon.**
Pour $n=2500$, le rayon vaut $\frac{1}{\sqrt{2500}}=\frac{1}{50}=0{,}02$ : l'affirmation B est vraie.

**Étape 2 — Calculer l'intervalle et sa longueur.**
Les bornes sont $0{,}44-0{,}02=0{,}42$ et $0{,}44+0{,}02=0{,}46$, donc l'intervalle est $[0{,}42\,;\,0{,}46]$ : A est vraie. Sa longueur vaut $0{,}46-0{,}42=0{,}04=2\times0{,}02$ : C est vraie.

**Étape 3 — Réfuter D.**
L'intervalle est $[0{,}42\,;\,0{,}46]$ et non $[0{,}43\,;\,0{,}45]$, qui correspondrait à un rayon de $0{,}01$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'intervalle de confiance est $[0{,}42\,;\,0{,}46]$. », B : « Le rayon de l'intervalle vaut $0{,}02$. » et C : « La longueur de l'intervalle vaut $0{,}04$. ».`,
    r`**Étape 1 — Écrire le rayon initial et le nouveau rayon.**
Pour une taille $n$, le rayon est $r=\frac{1}{\sqrt n}$. Si la taille devient $4n$, le nouveau rayon vaut $r'=\frac{1}{\sqrt{4n}}$.

**Étape 2 — Simplifier.**
Comme $\sqrt{4n}=2\sqrt n$ pour $n>0$, on obtient $r'=\frac{1}{2\sqrt n}=\frac{r}{2}$.

**Étape 3 — Conclure.**
Le rayon est bien divisé par $2$ : la réponse est « oui ». Autrement dit, pour diviser le rayon par $2$, il faut multiplier la taille de l'échantillon par $4$.

> **Conclusion.** Puisque $\frac{1}{\sqrt{4n}}=\frac{1}{2\sqrt n}$, le rayon est divisé par $2$ : la réponse est « oui ».`,
    r`**Étape 1 — Rappeler la formule du rayon.**
Au niveau $95\,\%$ du programme, le rayon de l'intervalle de confiance est $\frac{1}{\sqrt n}$, où $n$ est la taille de l'échantillon.

**Étape 2 — Calculer pour chaque sondage.**
Les deux sondages ont la même taille $n=900$, donc le même rayon $\frac{1}{\sqrt{900}}=\frac{1}{30}$. Ce rayon ne dépend pas de la fréquence observée $f$.

**Étape 3 — Conclure et éliminer.**
Les deux rayons sont égaux à $\frac{1}{30}$ : la proposition C est la bonne. A et B supposent à tort que le rayon dépend de $f$, D oublie que la taille est connue et identique.

> **Conclusion.** La bonne réponse est la proposition C : « Les deux rayons sont égaux à $\frac{1}{30}$. ».`,
  ],
  "tle-probabilites-p10-s19": [
    r`**Étape 1 — Écrire le rayon asymptotique.**
Au niveau de confiance $1-\alpha$, le rayon asymptotique de l'intervalle de confiance est $u_\alpha\sqrt{\frac{p(1-p)}{n}}$, où $u_\alpha$ est le quantile bilatéral de la loi normale centrée réduite.

**Étape 2 — Majorer grâce à $p(1-p)\le\frac14$.**
Comme $p(1-p)\le\frac14$ pour tout $p\in[0\,;\,1]$, on a $\sqrt{p(1-p)}\le\frac12$, donc le rayon est majoré par $u_\alpha\times\frac{1}{2\sqrt n}=\frac{u_\alpha}{2\sqrt n}$.

**Étape 3 — Conclure et éliminer.**
La proposition A est exacte. B oublie le facteur $\frac12$, C divise par $4$ au lieu de $2$, D ne correspond qu'au cas particulier du niveau $95\,\%$ après majoration supplémentaire. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{u_\alpha}{2\sqrt n}$ ».`,
    r`**Étape 1 — Identifier la valeur de $u_\alpha$.**
Au niveau de confiance $95\,\%$, on a $1-\alpha=0{,}95$, donc $\alpha=0{,}05$ et $u_\alpha\approx1{,}96$.

**Étape 2 — Diviser par $2$.**
Le coefficient du rayon majoré $\frac{u_\alpha}{2\sqrt n}$ vaut $\frac{u_\alpha}{2}=\frac{1{,}96}{2}=0{,}98$.

**Étape 3 — Vérifier.**
On retrouve bien le rayon majoré $\frac{0{,}98}{\sqrt n}$ du programme, qui est inférieur ou égal à $\frac{1}{\sqrt n}$ puisque $0{,}98\le1$. Le résultat est cohérent.

> **Conclusion.** Le coefficient vaut $\boxed{0.98}$.`,
    r`**Étape 1 — Calculer le coefficient au niveau 95 pour cent.**
Au niveau $95\,\%$, $u_\alpha\approx1{,}96$, donc le rayon majoré vaut $\frac{1{,}96}{2\sqrt n}=\frac{0{,}98}{\sqrt n}$.

**Étape 2 — Comparer les coefficients.**
Comme $0{,}98\le1$ et que $\sqrt n>0$, on a $\frac{0{,}98}{\sqrt n}\le\frac{1}{\sqrt n}$ pour tout $n\ge1$.

**Étape 3 — Conclure.**
Le rayon majoré au niveau $95\,\%$ est bien inférieur ou égal à $\frac{1}{\sqrt n}$ : la réponse est « oui ». C'est cette majoration qui permet d'utiliser la constante $1$ du programme sans calculer $u_\alpha$.

> **Conclusion.** Puisque $\frac{0{,}98}{\sqrt n}\le\frac{1}{\sqrt n}$, la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Le rayon asymptotique est $u_\alpha\sqrt{\frac{p(1-p)}{n}}$. Comme $p(1-p)\le\frac14$, on a $\sqrt{p(1-p)}\le\frac12$, ce qui donne la majoration $\frac{u_\alpha}{2\sqrt n}$ : A est vraie. L'inégalité utilisée est bien $p(1-p)\le\frac14$ : B est vraie.

**Étape 2 — Justifier C.**
Au niveau $95\,\%$, $u_\alpha\approx1{,}96$, donc $\frac{u_\alpha}{2}=\frac{1{,}96}{2}=0{,}98$, et le rayon majoré vaut $\frac{0{,}98}{\sqrt n}\le\frac{1}{\sqrt n}$ puisque $0{,}98\le1$ : C est vraie.

**Étape 3 — Réfuter D.**
Au niveau $99\,\%$, $u_\alpha\approx2{,}576$, donc le rayon majoré vaut $\frac{2{,}576}{2\sqrt n}=\frac{1{,}288}{\sqrt n}$, et non $\frac{0{,}98}{\sqrt n}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Il s'obtient en majorant $\sqrt{p(1-p)}$ par $\frac12$. », B : « On utilise l'inégalité $p(1-p)\le\frac14$ pour tout $p\in[0\,;\,1]$. » et C : « Au niveau $95\,\%$, il vaut $\frac{0{,}98}{\sqrt n}\le\frac{1}{\sqrt n}$. ».`,
    r`**Étape 1 — Identifier la valeur de $u_\alpha$.**
Au niveau de confiance $99\,\%$, on a $1-\alpha=0{,}99$, donc $\alpha=0{,}01$ et $u_\alpha\approx2{,}576$.

**Étape 2 — Diviser par $2$.**
Le coefficient du rayon majoré vaut $\frac{u_\alpha}{2}=\frac{2{,}576}{2}=1{,}288$.

**Étape 3 — Vérifier.**
Le rayon majoré au niveau $99\,\%$ est donc $\frac{1{,}288}{\sqrt n}$. Il est plus grand que le rayon majoré au niveau $95\,\%$, qui vaut $\frac{0{,}98}{\sqrt n}$ : c'est logique, un niveau de confiance plus élevé demande un intervalle plus large.

> **Conclusion.** Le coefficient vaut $\boxed{1.288}$.`,
    r`**Étape 1 — Utiliser la formule générale.**
Pour un niveau de confiance $1-\alpha$, le rayon asymptotique majoré est $\frac{u_\alpha}{2\sqrt n}$, avec $u_\alpha$ le quantile bilatéral de la loi normale centrée réduite.

**Étape 2 — Remplacer au niveau 99 pour cent.**
Ici $1-\alpha=0{,}99$, donc $u_\alpha\approx2{,}576$ et $\frac{u_\alpha}{2}=\frac{2{,}576}{2}=1{,}288$. Le rayon majoré vaut donc $\frac{1{,}288}{\sqrt n}$.

**Étape 3 — Éliminer les distracteurs.**
$\frac{0{,}98}{\sqrt n}$ correspond au niveau $95\,\%$, $\frac{2{,}576}{\sqrt n}$ oublie la division par $2$, $\frac{1}{\sqrt n}$ est la constante du programme au niveau $95\,\%$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1{,}288}{\sqrt n}$ ».`,
    r`**Étape 1 — Calculer la racine carrée.**
Pour $n=10\,000$, on a $\sqrt n=\sqrt{10\,000}=100$.

**Étape 2 — Appliquer la formule.**
Le rayon majoré au niveau $99\,\%$ vaut $\frac{1{,}288}{\sqrt n}=\frac{1{,}288}{100}=0{,}01288$.

**Étape 3 — Vérifier.**
Pour la même taille, le rayon majoré au niveau $95\,\%$ vaut $\frac{0{,}98}{100}=0{,}0098$. Le rayon au niveau $99\,\%$ est bien plus grand que celui du niveau $95\,\%$, ce qui est cohérent avec un niveau de confiance plus élevé.

> **Conclusion.** Le rayon majoré vaut $\boxed{0.01288}$.`,
    r`**Étape 1 — Écrire le rayon en fonction de la taille.**
À niveau de confiance fixé, le rayon majoré s'écrit $R(n)=\frac{c}{\sqrt n}$, où $c=\frac{u_\alpha}{2}$ est une constante indépendante de $n$.

**Étape 2 — Remplacer $n$ par $4n$.**
Si la taille devient $4n$, le nouveau rayon vaut $R(4n)=\frac{c}{\sqrt{4n}}=\frac{c}{2\sqrt n}=\frac{1}{2}R(n)$, car $\sqrt{4n}=2\sqrt n$ pour $n>0$.

**Étape 3 — Conclure.**
Le rayon est bien divisé par $2$ : la réponse est « oui ». Réciproquement, diviser le rayon par $2$ impose de multiplier la taille par $4$.

> **Conclusion.** Puisque $\frac{c}{\sqrt{4n}}=\frac{c}{2\sqrt n}$, diviser le rayon par $2$ impose de multiplier $n$ par $4$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Le rayon majoré est $R(n)=\frac{c}{\sqrt n}$ avec $c=\frac{u_\alpha}{2}$. Pour obtenir un rayon $\frac{R(n)}{2}$, il faut $\frac{c}{\sqrt{n'}}=\frac{c}{2\sqrt n}$, donc $\sqrt{n'}=2\sqrt n$ et $n'=4n$ : la taille est multipliée par $4$. A est vraie.

**Étape 2 — Justifier B et C.**
B : quand le niveau de confiance $1-\alpha$ augmente, $\alpha$ diminue et le quantile $u_\alpha$ augmente : B est vraie. C : comme $u_\alpha$ augmente, pour conserver le même rayon $\frac{u_\alpha}{2\sqrt n}$, il faut augmenter $n$ : C est vraie.

**Étape 3 — Réfuter D.**
Augmenter le niveau de confiance élargit l'intervalle à taille égale ; pour garder la même précision, il faut au contraire augmenter $n$, et non le diminuer. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « À niveau fixé, diviser le rayon par $2$ coûte un facteur $4$ sur la taille de l'échantillon. », B : « Augmenter le niveau de confiance augmente la valeur de $u_\alpha$. » et C : « Pour garder la même précision en augmentant le niveau de confiance, il faut augmenter $n$. ».`,
    r`**Étape 1 — Calculer la racine carrée.**
Pour $n=2500$, on a $\sqrt{2500}=50$.

**Étape 2 — Appliquer la formule.**
Le rayon majoré au niveau $95\,\%$ vaut $\frac{0{,}98}{\sqrt n}=\frac{0{,}98}{50}=0{,}0196$.

**Étape 3 — Vérifier.**
Ce rayon est bien inférieur à $\frac{1}{\sqrt n}=\frac{1}{50}=0{,}02$ : la majoration $0{,}98\le1$ se traduit bien par $0{,}0196\le0{,}02$. Le résultat est cohérent.

> **Conclusion.** Le rayon majoré vaut $\boxed{0.0196}$.`,
    r`**Étape 1 — Poser l'inégalité.**
On veut $\frac{0{,}98}{\sqrt n}\le0{,}0098$. Comme $\sqrt n>0$, cette inégalité équivaut à $\sqrt n\ge\frac{0{,}98}{0{,}0098}=100$.

**Étape 2 — Élever au carré.**
On obtient $n\ge100^2=10\,000$.

**Étape 3 — Conclure et éliminer.**
La plus petite taille est $n=10\,000$ : pour cette valeur, le rayon vaut $\frac{0{,}98}{100}=0{,}0098$. Les tailles $1000$ et $2500$ donnent un rayon plus grand, et $40\,000$ dépasse largement le minimum. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $n=10\,000$ ».`,
    r`**Étape 1 — Calculer la racine carrée.**
Pour $n=6400$, on a $\sqrt{6400}=80$, puisque $80^2=6400$.

**Étape 2 — Appliquer la formule.**
Le rayon majoré au niveau $99\,\%$ vaut $\frac{1{,}288}{\sqrt n}=\frac{1{,}288}{80}=0{,}0161$.

**Étape 3 — Vérifier.**
Pour la même taille, le rayon majoré au niveau $95\,\%$ vaut $\frac{0{,}98}{80}=0{,}01225$, qui est bien plus petit que $0{,}0161$. Le résultat est cohérent avec un niveau de confiance plus élevé.

> **Conclusion.** Le rayon majoré vaut $\boxed{0.0161}$.`,
    r`**Étape 1 — Justifier A et B.**
Pour $n=2500$, $\sqrt n=50$. Au niveau $95\,\%$, le rayon majoré vaut $\frac{0{,}98}{50}=0{,}0196$ : A est vraie. Au niveau $99\,\%$, il vaut $\frac{1{,}288}{50}=0{,}02576$ : B est vraie.

**Étape 2 — Justifier C.**
On a $0{,}02576>0{,}0196$, donc à taille égale le rayon majoré au niveau $99\,\%$ est plus grand que celui du niveau $95\,\%$. C est vraie.

**Étape 3 — Réfuter D.**
D affirme le contraire de C : à taille égale, le niveau $95\,\%$ donne le rayon le plus petit des deux. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le rayon majoré au niveau $95\,\%$ vaut $0{,}0196$. », B : « Le rayon majoré au niveau $99\,\%$ vaut $0{,}02576$. » et C : « À taille égale, le rayon majoré au niveau $99\,\%$ est plus grand que celui du niveau $95\,\%$. ».`,
    r`**Étape 1 — Comparer les quantiles.**
À taille $n$ fixée, le rayon majoré vaut $\frac{u_\alpha}{2\sqrt n}$. Au niveau $95\,\%$, $u_\alpha\approx1{,}96$ et le rayon vaut $\frac{0{,}98}{\sqrt n}$ ; au niveau $99\,\%$, $u_\alpha\approx2{,}576$ et le rayon vaut $\frac{1{,}288}{\sqrt n}$.

**Étape 2 — Comparer les rayons.**
Comme $1{,}288>0{,}98$ et $\sqrt n>0$, on a $\frac{1{,}288}{\sqrt n}>\frac{0{,}98}{\sqrt n}$.

**Étape 3 — Conclure.**
Le rayon majoré augmente quand on passe du niveau $95\,\%$ au niveau $99\,\%$ : la réponse est « oui ». Un intervalle plus fiable est nécessairement plus large à taille égale.

> **Conclusion.** Puisque $\frac{1{,}288}{\sqrt n}>\frac{0{,}98}{\sqrt n}$, le rayon augmente : la réponse est « oui ».`,
    r`**Étape 1 — Écrire la relation entre rayon et taille.**
Le rayon majoré est $R=\frac{u_\alpha}{2\sqrt n}$. Si la taille est multipliée par un facteur $k>0$, le nouveau rayon vaut $R'=\frac{u_\alpha}{2\sqrt{kn}}=\frac{R}{\sqrt k}$.

**Étape 2 — Imposer la division par deux.**
On veut $R'=\frac{R}{2}$, donc $\frac{1}{\sqrt k}=\frac12$, soit $\sqrt k=2$ et $k=4$.

**Étape 3 — Conclure.**
Il faut donc multiplier la taille de l'échantillon par $4$. C'est le même facteur $4$ que pour l'intervalle de fluctuation, car le rayon est toujours proportionnel à $\frac{1}{\sqrt n}$.

> **Conclusion.** Il faut multiplier la taille de l'échantillon par $\boxed{4}$.`,
    r`**Étape 1 — Vérifier le rayon initial.**
Pour $n=2401$, on a $\sqrt{2401}=49$, donc le rayon majoré au niveau $95\,\%$ vaut $\frac{0{,}98}{49}=0{,}02$, ce qui correspond bien à l'énoncé.

**Étape 2 — Diviser le rayon par deux.**
Pour obtenir un rayon de $0{,}01$, il faut diviser le rayon par $2$. Or diviser le rayon par $2$ impose de multiplier la taille de l'échantillon par $4$.

**Étape 3 — Calculer et éliminer.**
La nouvelle taille vaut donc $4\times2401=9604$. On vérifie : $\sqrt{9604}=98$ et $\frac{0{,}98}{98}=0{,}01$. $4802$ ne multiplie que par $2$, $2401$ conserve le rayon initial, $19\,208$ multiplie par $8$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $9604$ ».`,
    r`**Étape 1 — Calculer la racine carrée.**
Pour $n=160\,000$, on a $\sqrt n=\sqrt{160\,000}=400$, puisque $400^2=160\,000$.

**Étape 2 — Appliquer la formule.**
Le rayon majoré au niveau $99\,\%$ vaut $\frac{1{,}288}{\sqrt n}=\frac{1{,}288}{400}=0{,}00322$.

**Étape 3 — Vérifier.**
Pour la même taille, le rayon majoré au niveau $95\,\%$ vaut $\frac{0{,}98}{400}=0{,}00245$, plus petit que $0{,}00322$. Le résultat est cohérent et d'ordre de grandeur attendu pour un très grand échantillon.

> **Conclusion.** Le rayon majoré vaut $\boxed{0.00322}$.`,
    r`**Étape 1 — Justifier C.**
Pour $n=1600$, on a $\sqrt{1600}=40$, donc le rayon majoré au niveau $95\,\%$ vaut $\frac{0{,}98}{40}=0{,}0245$ : C est vraie.

**Étape 2 — Justifier A et B.**
Pour diviser ce rayon par $2$, il faut multiplier la taille par $4$ : la nouvelle taille est donc $n'=4\times1600=6400$ : A et B sont vraies. On vérifie : $\sqrt{6400}=80$ et $\frac{0{,}98}{80}=0{,}01225$, qui est bien la moitié de $0{,}0245$.

**Étape 3 — Réfuter D.**
Multiplier la taille par $2$ donnerait $n'=3200$, d'où un rayon $\frac{0{,}98}{\sqrt{3200}}\approx0{,}0173$, qui n'est pas divisé par $2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La nouvelle taille nécessaire est $n=6400$. », B : « Il faut multiplier la taille de l'échantillon par $4$. » et C : « Le rayon initial vaut bien $0{,}0245$. ».`,
    r`**Étape 1 — Écrire la taille nécessaire en fonction du rayon.**
Pour un rayon majoré $r$ fixé, au niveau $95\,\%$ on résout $\frac{0{,}98}{\sqrt n}=r$, soit $\sqrt n=\frac{0{,}98}{r}$. Au niveau $99\,\%$, on résout $\frac{1{,}288}{\sqrt n}=r$, soit $\sqrt n=\frac{1{,}288}{r}$.

**Étape 2 — Comparer les tailles.**
Comme $1{,}288>0{,}98$, on a $\frac{1{,}288}{r}>\frac{0{,}98}{r}$ pour $r>0$, donc en élevant au carré $n_{99}>n_{95}$.

**Étape 3 — Conclure.**
Le niveau $99\,\%$ exige une taille d'échantillon plus grande que le niveau $95\,\%$ pour le même rayon majoré : la réponse est « oui ». Il faut donc plus d'individus pour être à la fois plus précis et plus confiant.

> **Conclusion.** Puisque $1{,}288>0{,}98$, on a $n_{99}>n_{95}$ à rayon égal : la réponse est « oui ».`,
    r`**Étape 1 — Écrire les tailles nécessaires.**
À rayon majoré $r$ fixé, on a $r=\frac{0{,}98}{\sqrt{n_{95}}}=\frac{1{,}288}{\sqrt{n_{99}}}$. Donc $\sqrt{n_{95}}=\frac{0{,}98}{r}$ et $\sqrt{n_{99}}=\frac{1{,}288}{r}$.

**Étape 2 — Former le rapport.**
En divisant, $\sqrt{\frac{n_{99}}{n_{95}}}=\frac{1{,}288}{0{,}98}$. Donc $\frac{n_{99}}{n_{95}}=\left(\frac{1{,}288}{0{,}98}\right)^2$.

**Étape 3 — Calculer et éliminer.**
On a $\frac{1{,}288}{0{,}98}\approx1{,}3143$, donc le rapport vaut environ $1{,}3143^2\approx1{,}73$. Ce n'est ni $1$, ni $2$, ni $4$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1{,}73$ ».`,
  ],
  "tle-probabilites-p10-s20": [
    r`**Étape 1 — Rappeler la formule de Wald.**
L'intervalle de Wald au niveau $1-\alpha$ est $\left[f-u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f+u_\alpha\sqrt{\frac{f(1-f)}{n}}\right]$, où $f$ est la fréquence observée.

**Étape 2 — Identifier la faiblesse.**
Lorsque $f$ est proche de $0$ ou de $1$, le produit $f(1-f)$ est très petit, donc le rayon $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ devient très petit : l'intervalle est trop étroit et sous-estime l'incertitude.

**Étape 3 — Éliminer les distracteurs.**
B est faux : Wald est au contraire trop étroit près des bornes. C est faux : le rayon dépend de $f$ et de $n$. D est faux : Wald utilise la fréquence observée $f$ et non $p$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Lorsque $f$ est proche de $0$ ou de $1$, il peut être trop étroit. ».`,
    r`**Étape 1 — Calculer le produit $f(1-f)$.**
Ici $f=0{,}02$, donc $f(1-f)=0{,}02\times0{,}98=0{,}0196$.

**Étape 2 — Diviser par $n$ et prendre la racine carrée.**
Avec $n=100$, on a $\frac{f(1-f)}{n}=\frac{0{,}0196}{100}=0{,}000196$, dont la racine carrée vaut $\sqrt{0{,}000196}=0{,}014$.

**Étape 3 — Multiplier par $1{,}96$.**
Le rayon de Wald vaut $1{,}96\times0{,}014=0{,}02744$. On remarque qu'il est bien plus petit que le rayon simplifié $\frac{1}{\sqrt{100}}=0{,}1$.

> **Conclusion.** Le rayon de Wald vaut $\boxed{0.02744}$.`,
    r`**Étape 1 — Écrire l'intervalle de Wald.**
L'intervalle de Wald est centré en $f$ et a pour rayon $r=u_\alpha\sqrt{\frac{f(1-f)}{n}}$. Ses bornes sont $f-r$ et $f+r$.

**Étape 2 — Prendre un exemple proche de zéro.**
Pour $n=100$ et $f=0{,}02$ au niveau $95\,\%$, le rayon vaut $0{,}02744$, donc la borne inférieure vaut $0{,}02-0{,}02744=-0{,}00744<0$.

**Étape 3 — Conclure.**
L'intervalle de Wald peut donc sortir de $[0\,;\,1]$ : la réponse est « oui ». C'est l'une des raisons pour lesquelles on lui préfère parfois l'intervalle simplifié $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$, plus prudent.

> **Conclusion.** L'intervalle de Wald peut dépasser $[0\,;\,1]$ lorsque $f$ est proche de $0$ ou de $1$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Dans le rayon de Wald $u_\alpha\sqrt{\frac{f(1-f)}{n}}$, le facteur $f(1-f)$ tend vers $0$ quand $f$ tend vers $0$ ou $1$. Le rayon devient donc très petit et l'intervalle trop étroit : A est vraie.

**Étape 2 — Justifier B.**
Si $f$ est proche de $0$ et le rayon plus grand que $f$, la borne inférieure $f-r$ est négative ; si $f$ est proche de $1$ et $f+r>1$, la borne supérieure dépasse $1$. L'intervalle peut donc dépasser $[0\,;\,1]$ : B est vraie.

**Étape 3 — Justifier C et réfuter D.**
Un intervalle de confiance est un calcul sur les données observées : il ne corrige ni un biais de sélection ni un échantillon non aléatoire. C est vraie, D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Il peut être trop étroit car $f(1-f)$ devient très petit. », B : « Il peut dépasser $[0\,;\,1]$. » et C : « Il ne corrige pas un biais de sélection. ».`,
    r`**Étape 1 — Calculer $f(1-f)$.**
Pour $f=0{,}5$, on a $f(1-f)=0{,}5\times0{,}5=0{,}25$.

**Étape 2 — Diviser par $n$ et prendre la racine carrée.**
Avec $n=100$, $\frac{f(1-f)}{n}=\frac{0{,}25}{100}=0{,}0025$, donc $\sqrt{\frac{f(1-f)}{n}}=\sqrt{0{,}0025}=0{,}05$.

**Étape 3 — Multiplier par $1{,}96$.**
Le rayon de Wald vaut $1{,}96\times0{,}05=0{,}098$. On retrouve le rayon classique $1{,}96\sqrt{\frac{0{,}25}{n}}=\frac{0{,}98}{\sqrt n}$, qui est ici proche du rayon simplifié $\frac{1}{\sqrt n}=0{,}1$.

> **Conclusion.** Le rayon de Wald vaut $\boxed{0.098}$.`,
    r`**Étape 1 — Rappeler le problème de Wald.**
Quand $f$ est proche de $0$ ou de $1$, le rayon $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ de l'intervalle de Wald devient très petit, ce qui donne un intervalle trop étroit et peu fiable.

**Étape 2 — Présenter l'alternative du programme.**
L'intervalle simplifié $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ a un rayon $\frac{1}{\sqrt n}$ qui ne dépend pas de $f$ : il reste de taille raisonnable même lorsque $f$ est proche de $0$ ou de $1$.

**Étape 3 — Conclure et éliminer.**
L'intervalle simplifié est plus prudent que Wald près des bornes : la proposition C est la bonne. A et B donnent des rayons trop petits, D n'est pas la formule du cours.

> **Conclusion.** La bonne réponse est la proposition C : « L'intervalle simplifié $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ ».`,
    r`**Étape 1 — Écrire le rayon simplifié.**
Le rayon de l'intervalle simplifié est $\frac{1}{\sqrt n}$, indépendamment de la fréquence observée $f$.

**Étape 2 — Calculer pour $n=100$.**
On a $\sqrt{100}=10$, donc le rayon vaut $\frac{1}{\sqrt{100}}=\frac{1}{10}=0{,}1$.

**Étape 3 — Vérifier.**
L'intervalle simplifié s'écrit donc $\left[f-0{,}1\,;\,f+0{,}1\right]$. Pour $f=0{,}02$, il vaut $[-0{,}08\,;\,0{,}12]$ et son rayon $0{,}1$ est bien plus grand que le rayon de Wald $0{,}02744$ : il est donc plus prudent.

> **Conclusion.** Le rayon simplifié vaut $\boxed{0.1}$.`,
    r`**Étape 1 — Comparer les deux rayons.**
Pour $f$ proche de $0$, le rayon de Wald $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ est très petit, car $f(1-f)$ est très petit. Le rayon simplifié $\frac{1}{\sqrt n}$ ne dépend pas de $f$ et reste, lui, d'un ordre de grandeur raisonnable.

**Étape 2 — Prendre un exemple.**
Pour $n=100$ et $f=0{,}02$ au niveau $95\,\%$, le rayon de Wald vaut $0{,}02744$ alors que le rayon simplifié vaut $0{,}1$ : l'intervalle simplifié est environ $3{,}6$ fois plus large.

**Étape 3 — Conclure.**
L'intervalle simplifié est plus prudent que l'intervalle de Wald lorsque $f$ est proche de $0$ : la réponse est « oui ». Il protège mieux contre la sous-estimation de l'incertitude.

> **Conclusion.** Le rayon simplifié $\frac{1}{\sqrt n}$ est plus grand que le rayon de Wald quand $f$ est proche de $0$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Le rayon de Wald est $u_\alpha\sqrt{\frac{f(1-f)}{n}}$. Le facteur $f(1-f)$ est très petit quand $f$ est proche de $0$ ou de $1$, donc le rayon devient très petit et l'intervalle peut être trop étroit : A et B sont vraies.

**Étape 2 — Justifier C.**
L'intervalle simplifié a pour rayon $\frac{1}{\sqrt n}$, qui ne dépend pas de $f$. Comme le rayon de Wald peut devenir arbitrairement petit près des bornes, le rayon simplifié est plus prudent : C est vraie.

**Étape 3 — Réfuter D.**
D affirme le contraire de C : l'intervalle de Wald n'est pas plus prudent, il est au contraire trop étroit quand $f$ est proche de $0$ ou de $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'intervalle de Wald peut être trop étroit. », B : « La quantité $f(1-f)$ est petite lorsque $f$ est proche de $0$ ou de $1$. » et C : « L'intervalle simplifié $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ est plus prudent que l'intervalle de Wald. ».`,
    r`**Étape 1 — Rappeler les bornes de Wald.**
L'intervalle de Wald est $\left[f-r\,;\,f+r\right]$ avec $r=u_\alpha\sqrt{\frac{f(1-f)}{n}}$. Ici $f=0{,}02$ et $r=0{,}02744$.

**Étape 2 — Calculer la borne inférieure.**
La borne inférieure vaut $f-r=0{,}02-0{,}02744=-0{,}00744$.

**Étape 3 — Interpréter.**
Cette borne est négative : l'intervalle de Wald sort de $[0\,;\,1]$, ce qui illustre sa faiblesse lorsque $f$ est très proche de $0$. Une probabilité ne peut pas être négative, ce qui montre que l'intervalle de Wald est ici peu adapté.

> **Conclusion.** La borne inférieure vaut $\boxed{-0.00744}$.`,
    r`**Étape 1 — Calculer $f(1-f)$.**
Pour $f=0{,}5$, on a $f(1-f)=0{,}5\times0{,}5=0{,}25$.

**Étape 2 — Diviser par $n$ et prendre la racine carrée.**
Avec $n=400$, $\frac{f(1-f)}{n}=\frac{0{,}25}{400}=0{,}000625$, donc $\sqrt{\frac{f(1-f)}{n}}=\sqrt{0{,}000625}=0{,}025$.

**Étape 3 — Multiplier par $1{,}96$ et éliminer.**
Le rayon de Wald vaut $1{,}96\times0{,}025=0{,}049$. $0{,}025$ est la racine carrée sans le facteur $1{,}96$, $0{,}05$ est le rayon simplifié $\frac{1}{\sqrt{400}}$, $0{,}098$ correspond à $n=100$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}049$ ».`,
    r`**Étape 1 — Écrire les bornes de Wald.**
L'intervalle de Wald est $\left[f-r\,;\,f+r\right]$. Ici $f=0{,}5$ et le rayon vaut $r=0{,}049$.

**Étape 2 — Calculer la borne supérieure.**
La borne supérieure vaut $f+r=0{,}5+0{,}049=0{,}549$.

**Étape 3 — Vérifier.**
La borne inférieure vaudrait $0{,}5-0{,}049=0{,}451$ : l'intervalle est $[0{,}451\,;\,0{,}549]$, centré en $0{,}5$ et de rayon $0{,}049$. La borne supérieure est cohérente.

> **Conclusion.** La borne supérieure vaut $\boxed{0.549}$.`,
    r`**Étape 1 — Justifier A.**
Pour $n=100$ et $f=0{,}02$, on a $f(1-f)=0{,}0196$, donc $\sqrt{\frac{f(1-f)}{n}}=\sqrt{0{,}000196}=0{,}014$ et le rayon de Wald vaut $1{,}96\times0{,}014=0{,}02744$ : A est vraie.

**Étape 2 — Justifier B.**
Le rayon simplifié est $\frac{1}{\sqrt n}=\frac{1}{\sqrt{100}}=\frac{1}{10}=0{,}1$ : B est vraie.

**Étape 3 — Justifier C et réfuter D.**
On a $0{,}1>0{,}02744$ : le rayon simplifié est plus grand que le rayon de Wald, donc l'intervalle simplifié est plus prudent. C est vraie, D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le rayon de l'intervalle de Wald vaut $0{,}02744$. », B : « Le rayon de l'intervalle simplifié vaut $0{,}1$. » et C : « Le rayon simplifié est plus grand que le rayon de Wald, donc plus prudent. ».`,
    r`**Étape 1 — Calculer le rayon de Wald.**
Pour $n=100$ et $f=0{,}5$, $f(1-f)=0{,}25$, donc $\frac{f(1-f)}{n}=0{,}0025$ et $\sqrt{\frac{f(1-f)}{n}}=0{,}05$. Le rayon de Wald au niveau $95\,\%$ vaut $1{,}96\times0{,}05=0{,}098$.

**Étape 2 — Calculer le rayon simplifié.**
Le rayon simplifié vaut $\frac{1}{\sqrt{100}}=\frac{1}{10}=0{,}1$.

**Étape 3 — Comparer et conclure.**
On a $0{,}098<0{,}1$ : le rayon de Wald est bien inférieur au rayon simplifié : la réponse est « oui ». L'écart reste faible ici car $f=0{,}5$ maximise $f(1-f)$.

> **Conclusion.** On a $1{,}96\sqrt{\frac{0{,}5\times0{,}5}{100}}=0{,}098<0{,}1$ : la réponse est « oui ».`,
    r`**Étape 1 — Écrire les bornes de Wald.**
L'intervalle de Wald est $\left[f-r\,;\,f+r\right]$ avec $f=0{,}98$ et $r=0{,}02744$.

**Étape 2 — Calculer la borne supérieure.**
La borne supérieure vaut $f+r=0{,}98+0{,}02744=1{,}00744$.

**Étape 3 — Interpréter.**
Cette borne dépasse $1$ : l'intervalle de Wald sort de $[0\,;\,1]$ lorsque $f$ est très proche de $1$, exactement comme il peut devenir négatif lorsque $f$ est proche de $0$. C'est une limite de cette méthode.

> **Conclusion.** La borne supérieure vaut $\boxed{1.00744}$.`,
    r`**Étape 1 — Calculer le rayon de Wald.**
Pour $n=100$ et $f=0{,}02$, on a $f(1-f)=0{,}0196$, donc $\sqrt{\frac{f(1-f)}{n}}=0{,}014$ et le rayon vaut $1{,}96\times0{,}014=0{,}02744$. L'intervalle est donc $[0{,}02-0{,}02744\,;\,0{,}02+0{,}02744]=[-0{,}00744\,;\,0{,}04744]$.

**Étape 2 — Analyser l'intervalle obtenu.**
La borne inférieure est négative : l'intervalle dépasse $[0\,;\,1]$. De plus, son rayon $0{,}02744$ est très petit devant le rayon simplifié $0{,}1$ : il est donc très étroit.

**Étape 3 — Éliminer les distracteurs.**
A est faux puisque la borne inférieure est négative. C est faux : l'intervalle n'est pas $[0\,;\,0{,}04]$. D est faux : $0{,}02744<0{,}1$, Wald est plus étroit que le simplifié. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Il dépasse $[0\,;\,1]$ par sa borne inférieure et il est très étroit. ».`,
    r`**Étape 1 — Calculer $f(1-f)$.**
Pour $f=0{,}01$, on a $f(1-f)=0{,}01\times0{,}99=0{,}0099$.

**Étape 2 — Diviser par $n$ et prendre la racine carrée.**
Avec $n=2500$, $\frac{f(1-f)}{n}=\frac{0{,}0099}{2500}=0{,}00000396$. Donc $\sqrt{\frac{f(1-f)}{n}}=\sqrt{0{,}00000396}\approx0{,}001990$.

**Étape 3 — Multiplier par $1{,}96$ et arrondir.**
Le rayon vaut $1{,}96\times0{,}001990\approx0{,}003900$, soit $0{,}0039$ arrondi à $10^{-4}$. On vérifie qu'il est très petit devant le rayon simplifié $\frac{1}{\sqrt{2500}}=0{,}02$ : Wald est ici beaucoup trop étroit.

> **Conclusion.** Le rayon de Wald vaut environ $\boxed{0.0039}$.`,
    r`**Étape 1 — Justifier A et B.**
Un intervalle de confiance est calculé à partir des données d'un échantillon : il quantifie l'incertitude due au hasard du tirage. Il ne peut pas corriger un biais de sélection ni un échantillon non aléatoire, qui faussent les données elles-mêmes : A et B sont vraies.

**Étape 2 — Réfuter C.**
La formule $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ ne corrige aucun biais d'échantillonnage : elle suppose au contraire un échantillon aléatoire. C est fausse.

**Étape 3 — Justifier D.**
La validité de l'intervalle de confiance repose sur un échantillon aléatoire (ou sur un modèle de tirages indépendants) : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Un intervalle de confiance ne corrige pas un biais de sélection. », B : « Un intervalle de confiance ne corrige pas un échantillon non aléatoire. » et D : « Un intervalle de confiance suppose un échantillon aléatoire. ».`,
    r`**Étape 1 — Distinguer variabilité et biais.**
L'intervalle de confiance rend compte de la variabilité d'échantillonnage, c'est-à-dire du hasard du tirage. Un biais de sélection provient du fait que l'échantillon n'est pas représentatif de la population.

**Étape 2 — Montrer l'impuissance de l'intervalle.**
Même si l'on dispose d'un très grand échantillon, un échantillon non aléatoire reste biaisé : la formule $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ peut alors donner un intervalle très étroit autour d'une fréquence fausse, sans aucun avertissement.

**Étape 3 — Conclure.**
Un intervalle de confiance ne corrige pas le biais de sélection : la réponse est « non ». Il faut d'abord garantir un échantillonnage aléatoire pour que l'intervalle ait un sens.

> **Conclusion.** La formule $\left[f-\frac{1}{\sqrt n}\,;\,f+\frac{1}{\sqrt n}\right]$ ne corrige pas un biais de sélection : la réponse est « non ».`,
    r`**Étape 1 — Calculer le rayon de Wald.**
Pour $n=100$ et $f=0{,}01$, on a $f(1-f)=0{,}01\times0{,}99=0{,}0099$, donc $\frac{f(1-f)}{n}=0{,}000099$, $\sqrt{\frac{f(1-f)}{n}}\approx0{,}00995$ et le rayon de Wald au niveau $95\,\%$ vaut environ $1{,}96\times0{,}00995\approx0{,}0195$.

**Étape 2 — Calculer les bornes.**
La borne inférieure vaut $0{,}01-0{,}0195=-0{,}0095$ : elle est négative, donc l'intervalle dépasse $[0\,;\,1]$. Le rayon est de plus très petit.

**Étape 3 — Conclure et éliminer.**
C'est parce que $f(1-f)$ est très petit que le rayon est très étroit et que l'intervalle peut dépasser $[0\,;\,1]$ : la proposition D est la bonne. A est faux car $f(1-f)$ n'est pas proche de $\frac14$, B et C sont faux.

> **Conclusion.** La bonne réponse est la proposition D : « Car $f(1-f)$ est très petit, donc le rayon est très étroit et l'intervalle peut dépasser $[0\,;\,1]$. ».`,
  ],
  "tle-probabilites-p11-s4": [
    r`**Étape 1 — Relier $F_n$ à la loi binomiale.** Le nombre de succès $X_n$ suit la loi binomiale $\mathcal B(n\,;\,p)$, donc $E(X_n)=np$. Comme $F_n=\dfrac{X_n}{n}$, la linéarité de l'espérance donne $E(F_n)=\dfrac{np}{n}=p$.

**Étape 2 — Remplacer par la valeur de $p$.** Ici $p=0{,}3$, donc $E(F_n)=0{,}3$. La taille $n=50$ n'intervient pas dans l'espérance.

**Étape 3 — Vérifier.** La fréquence observée est une proportion, son espérance doit appartenir à $[0\,;\,1]$. La valeur $0{,}3$ est cohérente.

> **Conclusion.** La valeur cherchée est $\boxed{0.3}$.`,
    r`**Étape 1 — Exprimer la variance de $F_n$.** On a $F_n=\dfrac{X_n}{n}$ avec $X_n\sim\mathcal B(n\,;\,p)$. Or $V(aX)=a^2V(X)$, donc $V(F_n)=\dfrac{1}{n^2}V(X_n)$.

**Étape 2 — Remplacer $V(X_n)$.** Comme $V(X_n)=np(1-p)$, on obtient $V(F_n)=\dfrac{np(1-p)}{n^2}=\dfrac{p(1-p)}{n}$.

**Étape 3 — Choisir la proposition.** Cette expression correspond à la proposition A. La proposition B est la variance de $X_n$ pour $n=1$, C est l'écart type et D est la variance d'une loi binomiale non divisée.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{p(1-p)}{n}$ ».`,
    r`**Étape 1 — Reconnaître la loi de $X_n$.** Dans un échantillon de taille $n$, le nombre de succès $X_n$ suit la loi binomiale $\mathcal B(n\,;\,p)$, donc $E(X_n)=np$.

**Étape 2 — Diviser par $n$.** La fréquence est $F_n=\dfrac{X_n}{n}$. Par linéarité de l'espérance, $E(F_n)=\dfrac{E(X_n)}{n}=\dfrac{np}{n}=p$.

**Étape 3 — Conclure.** L'égalité $E(F_n)=p$ est vraie pour toute proportion $p$ et toute taille $n\ge 1$. La fréquence empirique est donc un estimateur sans biais de $p$.

> **Conclusion.** La réponse est « vrai » : pour toute proportion $p$, $E(F_n)=p$.`,
    r`**Étape 1 — Valider A.** Par définition, la fréquence empirique est $F_n=\dfrac{X_n}{n}$ : A est vraie.

**Étape 2 — Valider B et C.** Comme $E(X_n)=np$, on a $E(F_n)=p$ : B est vraie. Comme $V(X_n)=np(1-p)$ et $F_n=\frac1nX_n$, on a $V(F_n)=\dfrac{p(1-p)}{n}$ : C est vraie.

**Étape 3 — Réfuter D.** La proposition D donne la variance au lieu de l'écart type. L'écart type est la racine carrée de la variance : $\sigma(F_n)=\sqrt{\dfrac{p(1-p)}{n}}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F_n=\dfrac{X_n}{n}$ », la proposition B : « $E(F_n)=p$ » et la proposition C : « $V(F_n)=\dfrac{p(1-p)}{n}$ ».`,
    r`**Étape 1 — Calculer la variance de $F_n$.** Pour $p=0{,}5$ et $n=100$, on a $V(F_n)=\dfrac{p(1-p)}{n}=\dfrac{0{,}5\times 0{,}5}{100}=\dfrac{0{,}25}{100}=0{,}0025$.

**Étape 2 — Prendre la racine carrée.** L'écart type est $\sigma(F_n)=\sqrt{V(F_n)}=\sqrt{0{,}0025}=0{,}05$.

**Étape 3 — Vérifier.** On a bien $0{,}05^2=0{,}0025$. L'écart type mesure la dispersion de $F_n$ autour de $p=0{,}5$, il est petit car $n=100$ est assez grand.

> **Conclusion.** La valeur cherchée est $\boxed{0.05}$.`,
    r`**Étape 1 — Calculer l'écart type de $F_n$.** Pour $p=0{,}2$ et $n=64$, on a $V(F_n)=\dfrac{0{,}2\times 0{,}8}{64}=\dfrac{0{,}16}{64}=0{,}0025$, donc $\sigma(F_n)=\sqrt{0{,}0025}=0{,}05$.

**Étape 2 — Multiplier par $1{,}96$.** La demi-largeur de l'intervalle de fluctuation asymptotique au seuil $95\,\%$ est $1{,}96\times\sigma(F_n)$.

**Étape 3 — Calculer.** On obtient $1{,}96\times 0{,}05=0{,}098$. L'intervalle est donc $[0{,}2-0{,}098\,;\,0{,}2+0{,}098]=[0{,}102\,;\,0{,}298]$.

> **Conclusion.** La valeur cherchée est $\boxed{0.098}$.`,
    r`**Étape 1 — Rappeler les conditions usuelles.** L'intervalle de fluctuation asymptotique au seuil $95\,\%$ s'utilise si $n\ge 30$, $np\ge 5$ et $n(1-p)\ge 5$.

**Étape 2 — Tester chaque situation.** Pour A, $n=20<30$ : conditions non vérifiées. Pour B, $np=100\times 0{,}04=4<5$ : conditions non vérifiées. Pour C, $n=100\ge 30$, $np=30\ge 5$ et $n(1-p)=70\ge 5$ : conditions vérifiées.

**Étape 3 — Écarter D et conclure.** Pour D, $n(1-p)=40\times 0{,}05=2<5$ : conditions non vérifiées. Seule la situation C permet l'utilisation de l'intervalle.

> **Conclusion.** La bonne réponse est la proposition C : « $n=100$ et $p=0{,}3$ ».`,
    r`**Étape 1 — Rappeler la règle de décision.** Au seuil de $5\,\%$, on rejette l'hypothèse $p$ si la fréquence observée $f$ n'appartient pas à l'intervalle de fluctuation asymptotique $I_n$ ; sinon, on ne la rejette pas.

**Étape 2 — Appliquer l'hypothèse de l'énoncé.** L'énoncé suppose $f\notin I_n$. D'après la règle, on rejette alors l'hypothèse $p$ au seuil de $5\,\%$, et non l'inverse.

**Étape 3 — Conclure.** L'affirmation proposée est donc fausse : elle inverserait la décision pour une fréquence hors de l'intervalle.

> **Conclusion.** La réponse est « faux » : si $f\notin I_n$, on rejette l'hypothèse $p$ au seuil de $5\,\%$.`,
    r`**Étape 1 — Valider A et B.** Si $f\in I_n$, la fréquence observée reste compatible avec $p$ : on ne rejette pas l'hypothèse $p$. A est vraie. Si $f\notin I_n$, la fréquence est trop éloignée de $p$ : on rejette l'hypothèse $p$. B est vraie.

**Étape 2 — Valider C.** L'intervalle de fluctuation asymptotique est construit autour de $p$ : $I_n=[p-1{,}96\sigma(F_n)\,;\,p+1{,}96\sigma(F_n)]$. Il est donc centré en $p$ : C est vraie.

**Étape 3 — Réfuter D.** Un intervalle centré en $f$ est un intervalle de confiance, pas un intervalle de fluctuation. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f\in I_n$, on ne rejette pas l'hypothèse $p$. », la proposition B : « Si $f\notin I_n$, on rejette l'hypothèse $p$. » et la proposition C : « L'intervalle $I_n$ est centré en $p$. ».`,
    r`**Étape 1 — Identifier la valeur tabulée.** Pour une variable $Z$ de loi normale centrée réduite, $P(\lvert Z\rvert\le 1{,}645)\approx 0{,}90$ : l'intervalle central $[-1{,}645\,;\,1{,}645]$ contient environ $90\,\%$ de la masse.

**Étape 2 — Calculer la probabilité demandée.** On a donc $P(\lvert Z\rvert\le 1{,}645)\approx 0{,}90$, soit $0{,}9$.

**Étape 3 — Comparer aux autres seuils.** Le seuil $95\,\%$ correspond à $1{,}96$ et le seuil $99\,\%$ à $2{,}576$. La valeur $1{,}645$ correspond bien au seuil $90\,\%$.

> **Conclusion.** La valeur cherchée est $\boxed{0.9}$.`,
    r`**Étape 1 — Calculer l'écart type de $F_n$.** Pour $p=0{,}5$ et $n=400$, on a $V(F_n)=\dfrac{0{,}5\times 0{,}5}{400}=\dfrac{0{,}25}{400}=0{,}000625$, donc $\sigma(F_n)=\sqrt{0{,}000625}=0{,}025$.

**Étape 2 — Calculer la demi-largeur.** La demi-largeur vaut $1{,}96\times 0{,}025=0{,}049$.

**Étape 3 — Ajouter à $p$.** La borne supérieure est $p+0{,}049=0{,}5+0{,}049=0{,}549$. L'intervalle est donc $[0{,}451\,;\,0{,}549]$.

> **Conclusion.** La valeur cherchée est $\boxed{0.549}$.`,
    r`**Étape 1 — Comparer $f$ aux bornes de l'intervalle.** L'intervalle donné est $[0{,}402\,;\,0{,}598]$ et la fréquence observée vaut $f=0{,}62$. Comme $0{,}62>0{,}598$, on a $f\notin I_n$.

**Étape 2 — Appliquer la règle de décision.** Au seuil de $5\,\%$, si la fréquence observée n'appartient pas à l'intervalle de fluctuation asymptotique, on rejette l'hypothèse $p$.

**Étape 3 — Conclure.** On rejette donc l'hypothèse $p=0{,}5$ au seuil de $5\,\%$. Les propositions A, B et C sont contraires à cette conclusion ou à la comparaison numérique.

> **Conclusion.** La bonne réponse est la proposition D : « On rejette l'hypothèse $p$ au seuil de $5\,\%$. ».`,
    r`**Étape 1 — Écrire l'intervalle de fluctuation.** L'intervalle de fluctuation asymptotique au seuil $95\,\%$ est $I_n=\left[p-1{,}96\sigma(F_n)\,;\,p+1{,}96\sigma(F_n)\right]$, où $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$.

**Étape 2 — Repérer le centre.** Les deux bornes s'écrivent $p-u$ et $p+u$ avec $u=1{,}96\sigma(F_n)$. Leur milieu vaut $\dfrac{(p-u)+(p+u)}{2}=p$.

**Étape 3 — Conclure.** L'intervalle est bien centré en $p$, la proportion hypothétique. L'affirmation est vraie. Il ne faut pas le confondre avec l'intervalle de confiance, centré en $f$.

> **Conclusion.** La réponse est « vrai » : l'intervalle de fluctuation asymptotique au seuil $95\,\%$ est centré en $p$.`,
    r`**Étape 1 — Valider A et B.** On sait que $E(F_n)=p$ : A est vraie. De plus $V(F_n)=\dfrac{p(1-p)}{n}$ : B est vraie.

**Étape 2 — Valider C.** L'intervalle de fluctuation asymptotique au seuil $95\,\%$ est bien $I_n=\left[p-1{,}96\sqrt{\dfrac{p(1-p)}{n}}\,;\,p+1{,}96\sqrt{\dfrac{p(1-p)}{n}}\right]$ : C est vraie.

**Étape 3 — Réfuter D.** La valeur $1{,}645$ correspond au seuil $90\,\%$ : $P(\lvert Z\rvert\le 1{,}645)\approx 0{,}90$, et non $0{,}95$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(F_n)=p$ », la proposition B : « $V(F_n)=\dfrac{p(1-p)}{n}$ » et la proposition C : « $I_n=\left[p-1{,}96\sqrt{\dfrac{p(1-p)}{n}}\,;\,p+1{,}96\sqrt{\dfrac{p(1-p)}{n}}\right]$ ».`,
    r`**Étape 1 — Appliquer la formule de la variance.** Pour $p=0{,}4$ et $n=200$, on a $V(F_n)=\dfrac{p(1-p)}{n}$.

**Étape 2 — Calculer le numérateur.** On a $p(1-p)=0{,}4\times 0{,}6=0{,}24$.

**Étape 3 — Diviser par $n$.** On obtient $V(F_n)=\dfrac{0{,}24}{200}=0{,}0012$. La valeur est positive et petite, ce qui est cohérent avec une fréquence proche de $p=0{,}4$ pour un échantillon de taille $200$.

> **Conclusion.** La valeur cherchée est $\boxed{0.0012}$.`,
    r`**Étape 1 — Vérifier les conditions.** Pour $p=0{,}2$ et $n=100$, on a $n\ge 30$, $np=20\ge 5$ et $n(1-p)=80\ge 5$. L'intervalle asymptotique s'applique.

**Étape 2 — Calculer l'écart type et la demi-largeur.** On a $\sigma(F_n)=\sqrt{\dfrac{0{,}2\times 0{,}8}{100}}=\sqrt{0{,}0016}=0{,}04$, puis $1{,}96\times 0{,}04=0{,}0784$.

**Étape 3 — Construire l'intervalle.** Les bornes sont $0{,}2-0{,}0784=0{,}1216$ et $0{,}2+0{,}0784=0{,}2784$. L'intervalle est donc $[0{,}1216\,;\,0{,}2784]$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $[0{,}1216\,;\,0{,}2784]$ ».`,
    r`**Étape 1 — Écrire l'inégalité sur la demi-largeur.** Pour $p=0{,}5$, la demi-largeur vaut $1{,}96\sqrt{\dfrac{0{,}5\times 0{,}5}{n}}=\dfrac{1{,}96\times 0{,}5}{\sqrt n}=\dfrac{0{,}98}{\sqrt n}$.

**Étape 2 — Résoudre l'inégalité.** On veut $\dfrac{0{,}98}{\sqrt n}\le 0{,}02$, donc $\sqrt n\ge\dfrac{0{,}98}{0{,}02}=49$. En élevant au carré, $n\ge 49^2=2401$.

**Étape 3 — Choisir la plus petite valeur.** Parmi les propositions, seule $2401$ atteint ce seuil ; $2400$ donne une demi-largeur très légèrement supérieure à $0{,}02$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2401$ ».`,
    r`**Étape 1 — Énoncer la loi des grands nombres.** Pour une fréquence $F_n$ associée à une proportion $p$, la loi des grands nombres affirme que pour tout $\varepsilon>0$, $P(\lvert F_n-p\rvert\ge\varepsilon)$ tend vers $0$ lorsque $n$ tend vers $+\infty$.

**Étape 2 — Interpréter.** Cela signifie que la fréquence observée se concentre autour de $p$ quand la taille de l'échantillon augmente : la probabilité d'un écart d'au moins $\varepsilon$ devient arbitrairement petite.

**Étape 3 — Conclure.** L'énoncé reprend exactement cette formulation. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai » : pour tout $\varepsilon>0$, $P(\lvert F_n-p\rvert\ge\varepsilon)\to 0$ quand $n\to+\infty$.`,
    r`**Étape 1 — Valider A.** L'énoncé donne directement la fréquence observée $f=0{,}52$ : A est vraie.

**Étape 2 — Valider B.** L'intervalle de fluctuation est $[0{,}552\,;\,0{,}648]$. Comme $0{,}52<0{,}552$, on a $f\notin I_n$ : B est vraie.

**Étape 3 — Valider C et réfuter D.** Une fréquence hors de l'intervalle conduit à rejeter l'hypothèse $p=0{,}6$ au seuil de $5\,\%$ : C est vraie, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fréquence observée vaut $f=0{,}52$. », la proposition B : « La fréquence $f$ n'appartient pas à $I_n$. » et la proposition C : « On rejette l'hypothèse $p=0{,}6$ au seuil de $5\,\%$. ».`,
    r`**Étape 1 — Écrire la condition sur la borne inférieure.** Pour $p=0{,}5$, la borne inférieure est $0{,}5-1{,}96\sqrt{\dfrac{0{,}5\times 0{,}5}{n}}=0{,}5-\dfrac{0{,}98}{\sqrt n}$.

**Étape 2 — Résoudre l'inégalité.** On veut $0{,}5-\dfrac{0{,}98}{\sqrt n}\ge 0{,}45$, soit $\dfrac{0{,}98}{\sqrt n}\le 0{,}05$. Donc $\sqrt n\ge\dfrac{0{,}98}{0{,}05}=19{,}6$, puis $n\ge 19{,}6^2=384{,}16$.

**Étape 3 — Prendre le plus petit entier.** Le plus petit entier vérifiant $n\ge 384{,}16$ est $n=385$. Pour $n=384$, la borne inférieure est légèrement inférieure à $0{,}45$ ; pour $n=385$, elle est supérieure ou égale à $0{,}45$.

> **Conclusion.** La valeur cherchée est $\boxed{385}$.`,
  ],
  "tle-probabilites-p11-s5": [
    r`**Étape 1 — Rappeler la demi-largeur.** L'intervalle de confiance au niveau $95\,\%$ est $\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$, donc sa demi-largeur est $\dfrac1{\sqrt n}$.

**Étape 2 — Calculer pour $n=100$.** On a $\sqrt{100}=10$, donc la demi-largeur vaut $\dfrac1{10}=0{,}1$.

**Étape 3 — Vérifier.** L'intervalle a pour longueur $2\times 0{,}1=0{,}2$, ce qui correspond à $2/\sqrt{100}=0{,}2$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{0.1}$.`,
    r`**Étape 1 — Énoncer la formule de l'intervalle de confiance.** Lorsque $p$ est inconnue et que l'on observe une fréquence $f$ sur un échantillon de taille $n$, l'intervalle de confiance au niveau approximatif $95\,\%$ est $IC=\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$.

**Étape 2 — Choisir la proposition.** Cette expression correspond exactement à la proposition B, centrée en $f$ avec une demi-largeur de $\frac1{\sqrt n}$.

**Étape 3 — Écarter les autres.** A utilise $1/n$ au lieu de $1/\sqrt n$ ; C est centré en $p$, qui est justement inconnue ; D utilise $\sqrt n$, ce qui peut sortir du domaine des probabilités.

> **Conclusion.** La bonne réponse est la proposition B : « $\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$ ».`,
    r`**Étape 1 — Rappeler la forme de l'intervalle.** L'intervalle de confiance au niveau $95\,\%$ s'écrit $IC=\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$.

**Étape 2 — Repérer le centre.** Les deux bornes sont de la forme $f-u$ et $f+u$ avec $u=\dfrac1{\sqrt n}>0$. Leur milieu vaut $\dfrac{(f-u)+(f+u)}{2}=f$.

**Étape 3 — Conclure.** L'intervalle est bien centré en la fréquence observée $f$, et non en $p$ qui est inconnue. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : l'intervalle de confiance au niveau $95\,\%$ est centré en $f$.`,
    r`**Étape 1 — Valider A et B.** La formule de l'intervalle de confiance est $IC=\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$ : A est vraie, et sa demi-largeur vaut bien $\dfrac1{\sqrt n}$ : B est vraie.

**Étape 2 — Valider C.** Les bornes sont centrées autour de $f$, donc le milieu de l'intervalle est $f$ : C est vraie.

**Étape 3 — Réfuter D.** La proportion $p$ est inconnue : on ne peut pas centrer l'intervalle en $p$. L'intervalle de fluctuation, lui, est centré en $p$ lorsque $p$ est connue. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $IC=\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$ », la proposition B : « La demi-largeur vaut $\dfrac1{\sqrt n}$. » et la proposition C : « L'intervalle $IC$ est centré en $f$. ».`,
    r`**Étape 1 — Identifier les effectifs.** L'échantillon compte $n=200$ observations et l'événement étudié s'est produit $40$ fois.

**Étape 2 — Calculer la fréquence.** La fréquence observée est le rapport du nombre de succès par la taille de l'échantillon : $f=\dfrac{40}{200}$.

**Étape 3 — Simplifier.** On obtient $f=\dfrac{4}{20}=\dfrac{1}{5}=0{,}2$. Cette fréquence servira de centre à l'intervalle de confiance.

> **Conclusion.** La valeur cherchée est $\boxed{0.2}$.`,
    r`**Étape 1 — Calculer la demi-largeur.** Pour $n=400$, on a $\sqrt{400}=20$, donc la demi-largeur de l'intervalle de confiance au niveau $95\,\%$ vaut $\dfrac1{\sqrt{400}}=\dfrac1{20}=0{,}05$.

**Étape 2 — Retrancher à la fréquence observée.** La borne inférieure est $f-\dfrac1{\sqrt n}=0{,}35-0{,}05$.

**Étape 3 — Conclure.** On obtient $0{,}30$. L'intervalle complet est $[0{,}30\,;\,0{,}40]$, centré en $f=0{,}35$.

> **Conclusion.** La valeur cherchée est $\boxed{0.3}$.`,
    r`**Étape 1 — Identifier la situation.** Ici la proportion $p$ est inconnue : on ne peut pas construire un intervalle de fluctuation centré en $p$. On utilise la fréquence observée $f$ et l'intervalle de confiance.

**Étape 2 — Rappeler la formule.** L'intervalle de confiance au niveau $95\,\%$ est $IC=\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$.

**Étape 3 — Lire le centre.** Le milieu des deux bornes est $f$. La proposition A est donc correcte ; $p$ est inconnue, $\frac12$ est arbitraire et $n$ n'est pas une proportion.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ ».`,
    r`**Étape 1 — Interpréter le niveau de confiance.** Dire qu'un intervalle est au niveau $95\,\%$ signifie que si l'on répète l'échantillonnage un grand nombre de fois, environ $95\,\%$ des intervalles construits contiennent la proportion $p$.

**Étape 2 — Nuancer pour un intervalle particulier.** Pour un échantillon donné, l'intervalle obtenu contient $p$ ou ne le contient pas : on ne peut pas affirmer qu'il le contient toujours. Le niveau $95\,\%$ n'est pas une certitude.

**Étape 3 — Conclure.** L'affirmation « contient toujours » est donc fausse ; le mot « toujours » contredit le caractère probabiliste du niveau de confiance.

> **Conclusion.** La réponse est « faux » : environ $95\,\%$ des intervalles obtenus contiennent $p$, pas nécessairement celui d'un échantillon donné.`,
    r`**Étape 1 — Valider A et B.** Lorsque $p$ est connue, on étudie les fluctuations de la fréquence autour de $p$ : l'intervalle de fluctuation est centré en $p$. A est vraie. Lorsque $p$ est inconnue, on estime $p$ à partir de $f$ : l'intervalle de confiance est centré en $f$. B est vraie.

**Étape 2 — Valider C.** L'intervalle de confiance au niveau $95\,\%$ est $\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$, de demi-largeur $\dfrac1{\sqrt n}$ : C est vraie.

**Étape 3 — Réfuter D.** L'intervalle de confiance est centré en $f$, pas en $p$ qui est inconnue. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $p$ est connue, on utilise un intervalle de fluctuation centré en $p$. », la proposition B : « Si $p$ est inconnue, on utilise un intervalle de confiance centré en $f$. » et la proposition C : « La demi-largeur de l'intervalle de confiance vaut $\dfrac1{\sqrt n}$. ».`,
    r`**Étape 1 — Écrire l'inégalité sur la demi-largeur.** La demi-largeur vaut $\dfrac1{\sqrt n}$. On veut $\dfrac1{\sqrt n}\le 0{,}05$.

**Étape 2 — Résoudre.** Comme les deux membres sont positifs, on inverse : $\sqrt n\ge\dfrac1{0{,}05}=20$. En élevant au carré, $n\ge 20^2=400$.

**Étape 3 — Conclure.** La plus petite taille entière qui convient est donc $n=400$. Pour $n=400$, la demi-largeur vaut exactement $1/20=0{,}05$.

> **Conclusion.** La valeur cherchée est $\boxed{400}$.`,
    r`**Étape 1 — Écrire la condition.** La demi-largeur de l'intervalle de confiance vaut $\dfrac1{\sqrt n}$. On veut $\dfrac1{\sqrt n}\le 0{,}02$.

**Étape 2 — Résoudre l'inégalité.** On obtient $\sqrt n\ge\dfrac1{0{,}02}=50$, puis $n\ge 50^2=2500$.

**Étape 3 — Vérifier.** Pour $n=2500$, $\sqrt{2500}=50$ et la demi-largeur vaut $\dfrac1{50}=0{,}02$, ce qui atteint exactement la borne demandée.

> **Conclusion.** La valeur cherchée est $\boxed{2500}$.`,
    r`**Étape 1 — Calculer la demi-largeur.** Pour $n=225$, on a $\sqrt{225}=15$, donc la demi-largeur vaut $\dfrac1{15}\approx 0{,}0667$.

**Étape 2 — Déterminer les bornes.** La fréquence observée est $f=0{,}44$. La borne inférieure vaut $0{,}44-\dfrac1{15}\approx 0{,}373$ et la borne supérieure $0{,}44+\dfrac1{15}\approx 0{,}507$.

**Étape 3 — Choisir la proposition.** L'intervalle est donc $[0{,}373\,;\,0{,}507]$, ce qui correspond à la proposition C. La proposition A oublie la borne inférieure, la B est trop étroite et la D utilise une mauvaise demi-largeur.

> **Conclusion.** La bonne réponse est la proposition C : « $[0{,}373\,;\,0{,}507]$ ».`,
    r`**Étape 1 — Écrire la demi-largeur.** La demi-largeur de l'intervalle de confiance est $h(n)=\dfrac1{\sqrt n}$.

**Étape 2 — Multiplier la taille par $4$.** Si l'on remplace $n$ par $4n$, la nouvelle demi-largeur vaut $\dfrac1{\sqrt{4n}}=\dfrac1{2\sqrt n}=\dfrac12\times\dfrac1{\sqrt n}$.

**Étape 3 — Conclure.** La demi-largeur est bien divisée par $2$ lorsque la taille est multipliée par $4$. L'affirmation est vraie : la précision progresse comme la racine carrée de la taille de l'échantillon.

> **Conclusion.** La réponse est « vrai » : multiplier $n$ par $4$ divise la demi-largeur par $2$.`,
    r`**Étape 1 — Valider A.** Le niveau de confiance $95\,\%$ signifie que, sur un grand nombre d'échantillons répétés, environ $95\,\%$ des intervalles contiennent $p$. Sur $100$ échantillons, environ $95$ intervalles contiennent donc $p$ : A est vraie.

**Étape 2 — Valider B et C.** Chaque intervalle est construit à partir de la fréquence observée $f$ de son échantillon, donc il est centré en $f$ : B est vraie. Sa demi-largeur vaut $\dfrac1{\sqrt n}$ : C est vraie.

**Étape 3 — Réfuter D.** On n'est pas certain que $p$ appartienne à chacun des intervalles : environ $5\,\%$ des intervalles ne le contiennent pas. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Environ $95$ des intervalles contiennent la proportion $p$. », la proposition B : « Chaque intervalle est centré en la fréquence observée $f$. » et la proposition C : « La demi-largeur de chaque intervalle vaut $\dfrac1{\sqrt n}$. ».`,
    r`**Étape 1 — Calculer la demi-largeur.** Pour $n=2500$, on a $\sqrt{2500}=50$, donc la demi-largeur vaut $\dfrac1{50}=0{,}02$.

**Étape 2 — Ajouter à la fréquence observée.** La borne supérieure est $f+\dfrac1{\sqrt n}=0{,}5+0{,}02$.

**Étape 3 — Conclure.** On obtient $0{,}52$. L'intervalle de confiance complet est $[0{,}48\,;\,0{,}52]$, centré en $f=0{,}5$ ; sa longueur vaut $0{,}04$ et ses bornes restent bien comprises entre $0$ et $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0.52}$.`,
    r`**Étape 1 — Écrire la condition.** La demi-largeur vaut $\dfrac1{\sqrt n}$. On cherche $n$ tel que $\dfrac1{\sqrt n}\le 0{,}01$.

**Étape 2 — Résoudre.** On obtient $\sqrt n\ge\dfrac1{0{,}01}=100$, donc $n\ge 100^2=10000$.

**Étape 3 — Choisir parmi les propositions.** La plus petite taille proposée supérieure ou égale à $10000$ est $10000$ elle-même : pour $n=10000$, la demi-largeur vaut exactement $0{,}01$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $10000$ ».`,
    r`**Étape 1 — Exprimer la demi-largeur.** La demi-largeur initiale est $\dfrac1{\sqrt n}$. Après multiplication de la taille par $k$, elle devient $\dfrac1{\sqrt{kn}}$.

**Étape 2 — Imposer la division par $3$.** On veut $\dfrac1{\sqrt{kn}}=\dfrac13\times\dfrac1{\sqrt n}$, donc $\sqrt k=3$.

**Étape 3 — Résoudre.** En élevant au carré, $k=9$. Il faut donc multiplier la taille par $9$, et non par $3$ ou $27$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $9$ ».`,
    r`**Étape 1 — Écrire la condition correcte.** Pour $d>0$, la demi-largeur $\dfrac1{\sqrt n}$ est inférieure ou égale à $d$ si et seulement si $\dfrac1{\sqrt n}\le d$.

**Étape 2 — Résoudre l'inégalité.** On obtient $\sqrt n\ge\dfrac1d$, puis $n\ge\dfrac1{d^2}$. L'inégalité est donc dans le sens « supérieur ou égal », et non « inférieur ou égal ».

**Étape 3 — Conclure.** L'énoncé propose $n\le\frac1{d^2}$, ce qui donnerait une demi-largeur trop grande. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la condition est $n\ge\dfrac1{d^2}$.`,
    r`**Étape 1 — Valider A.** La fréquence observée vaut $f=\dfrac{120}{400}=0{,}3$ : A est vraie.

**Étape 2 — Valider B.** On a $\sqrt{400}=20$, donc la demi-largeur vaut $\dfrac1{20}=0{,}05$ : B est vraie.

**Étape 3 — Valider C et réfuter D.** L'intervalle est $[0{,}3-0{,}05\,;\,0{,}3+0{,}05]=[0{,}25\,;\,0{,}35]$ : C est vraie. La proposition D omet la borne supérieure correcte et est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fréquence observée vaut $f=0{,}3$. », la proposition B : « La demi-largeur de l'intervalle de confiance au niveau $95\,\%$ vaut $0{,}05$. » et la proposition C : « L'intervalle de confiance au niveau $95\,\%$ est $[0{,}25\,;\,0{,}35]$. ».`,
    r`**Étape 1 — Relier longueur et demi-largeur.** L'intervalle de confiance est $\left[f-\dfrac1{\sqrt n}\,;\,f+\dfrac1{\sqrt n}\right]$. Sa longueur est donc $2\times\dfrac1{\sqrt n}=\dfrac2{\sqrt n}$.

**Étape 2 — Résoudre l'équation.** On veut $\dfrac2{\sqrt n}=0{,}05$, donc $\sqrt n=\dfrac2{0{,}05}=40$.

**Étape 3 — Conclure et vérifier.** En élevant au carré, $n=40^2=1600$. Pour $n=1600$, la demi-largeur vaut $1/40=0{,}025$ et la longueur vaut bien $0{,}05$.

> **Conclusion.** La valeur cherchée est $\boxed{1600}$.`,
  ],
};
