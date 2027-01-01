import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Suites : limites et convergence n°2.
 * Trois exercices : encadrement, gendarmes et comparaison (7 pts) ; suite
 * récurrente quadratique, monotonie et point fixe (6,5 pts) ; problème sur
 * la suite n²/2^n, décroissance et majoration géométrique (6,5 pts).
 */
const exam: Exam = {
  id: "llg-tle-suites-limites-2",
  levelId: "terminale",
  chapterId: "tle-suites-limites",
  title: "Devoir type LLG / Henry-IV — Suites : limites et convergence (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : encadrements, théorème des gendarmes et comparaison ; suite récurrente quadratique et point fixe ; problème sur la suite n²/2^n. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Théorème des gendarmes",
    "Convergence monotone",
    "Suites récurrentes",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Encadrements, gendarmes et comparaison",
      statement: r`L'objectif de cet exercice est de déterminer la limite de trois suites en mettant en œuvre les théorèmes de comparaison et des gendarmes. Pour tout entier naturel $n\geqslant 1$, on pose
$$u_n=\frac{2n+3(-1)^n}{n+2}, \qquad w_n=\frac{3+\cos n}{n^2+1},$$
et, pour tout entier naturel $n\geqslant 1$,
$$v_n=\frac{5^n}{n!}= \frac{5\times 5\times\cdots\times 5}{1\times 2\times\cdots\times n}.$$
On rappelle que si $a_n\leqslant u_n\leqslant b_n$ à partir d'un certain rang et si $(a_n)$ et $(b_n)$ convergent vers un même réel $L$, alors $(u_n)$ converge vers $L$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que pour tout entier $n\geqslant 1$,
$$\frac{2n-3}{n+2}\leqslant u_n\leqslant\frac{2n+3}{n+2}.$$
Déterminer les limites des deux bornes lorsque $n$ tend vers $+\infty$, puis celle de $(u_n)$. Donner la valeur exacte de $\displaystyle\lim_{n\to+\infty}u_n$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 2,
          solution: r`Pour tout entier $n\geqslant 1$, on a $-1\leqslant (-1)^n\leqslant 1$, donc
$$-3\leqslant 3(-1)^n\leqslant 3.$$
En ajoutant $2n$ à chaque membre, on obtient
$$2n-3\leqslant 2n+3(-1)^n\leqslant 2n+3.$$
Comme $n+2>0$ pour $n\geqslant 1$, la division par $n+2$ conserve l'ordre :
$$\frac{2n-3}{n+2}\leqslant u_n\leqslant\frac{2n+3}{n+2}.$$
Étudions les deux bornes. Factorisons par $n$ :
$$\frac{2n-3}{n+2}=\frac{n\left(2-\frac3n\right)}{n\left(1+\frac2n\right)}=\frac{2-\frac3n}{1+\frac2n}, \qquad \frac{2n+3}{n+2}=\frac{2+\frac3n}{1+\frac2n}.$$
Comme $\dfrac1n\to 0$, on a $\dfrac3n\to 0$ et $\dfrac2n\to 0$, donc
$$\lim_{n\to+\infty}\frac{2n-3}{n+2}=\frac{2}{1}=2, \qquad \lim_{n\to+\infty}\frac{2n+3}{n+2}=\frac{2}{1}=2.$$
Les deux bornes convergent vers le même réel $2$ : d'après le théorème des gendarmes,
$$\lim_{n\to+\infty}u_n=2.$$
On vérifie : $u_1=\dfrac{2-3}{3}=-\dfrac13$, $u_2=\dfrac{4+3}{4}=\dfrac74$ et $u_{100}=\dfrac{203}{102}\approx 1{,}99$. La limite est
$$2.$$`,
          skills: ["Théorème des gendarmes", "Encadrement", "Limite de suite"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que pour tout entier $n\geqslant 1$, $0\leqslant w_n\leqslant\dfrac{4}{n^2+1}$, puis déterminer $\displaystyle\lim_{n\to+\infty}w_n$. Quelle proposition est correcte ?`,
          options: [
            r`$\displaystyle\lim_{n\to+\infty}w_n=3$`,
            r`$\displaystyle\lim_{n\to+\infty}w_n=1$`,
            r`$\displaystyle\lim_{n\to+\infty}w_n=0$`,
            r`La suite $(w_n)$ n'a pas de limite.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Pour tout entier $n$, on sait que
$$-1\leqslant\cos n\leqslant 1.$$
En ajoutant $3$ : $2\leqslant 3+\cos n\leqslant 4$. Comme $n^2+1>0$, la division par $n^2+1$ conserve l'ordre :
$$\frac{2}{n^2+1}\leqslant w_n\leqslant\frac{4}{n^2+1}.$$
En particulier $0\leqslant w_n\leqslant\dfrac{4}{n^2+1}$. Or $\dfrac{4}{n^2+1}\to 0$ lorsque $n\to+\infty$ (le dénominateur tend vers $+\infty$). Le théorème des gendarmes, appliqué avec les bornes $0$ et $\dfrac{4}{n^2+1}$ qui tendent toutes deux vers $0$, donne
$$\lim_{n\to+\infty}w_n=0.$$
Analysons les propositions :
- la première est fausse : le numérateur est au plus $4$ et le dénominateur tend vers $+\infty$, la suite ne peut pas tendre vers $3$ ;
- la deuxième est fausse : $w_n$ est positif et tend vers $0$, pas vers $1$ (d'ailleurs $w_1=\dfrac{3+\cos 1}{2}<2$) ;
- la troisième est vraie : c'est le résultat des gendarmes ;
- la quatrième est fausse : la suite est encadrée entre deux suites qui tendent vers $0$, elle converge donc.

La bonne réponse est la troisième proposition : $\displaystyle\lim_{n\to+\infty}w_n=0$.`,
          skills: ["Théorème des gendarmes", "Encadrement", "Cosinus", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que pour tout entier $n\geqslant 5$,
$$0<v_n\leqslant v_5\left(\frac56\right)^{n-5}.$$
En déduire $\displaystyle\lim_{n\to+\infty}v_n$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Tous les termes de $(v_n)$ sont strictement positifs. Pour $n\geqslant 1$, comparons deux termes consécutifs :
$$\frac{v_{n+1}}{v_n}=\frac{5^{n+1}}{(n+1)!}\times\frac{n!}{5^n}=\frac{5}{n+1}.$$
Pour $n\geqslant 5$, on a $n+1\geqslant 6$, donc $\dfrac{5}{n+1}\leqslant\dfrac56$, et comme $v_n>0$,
$$v_{n+1}\leqslant\frac56\,v_n.$$
Montrons par récurrence que pour tout entier $n\geqslant 5$, $v_n\leqslant v_5\left(\dfrac56\right)^{n-5}$. Pour $n=5$, l'égalité est vraie. Si l'inégalité vaut au rang $n\geqslant 5$, alors
$$v_{n+1}\leqslant\frac56\,v_n\leqslant\frac56\,v_5\left(\frac56\right)^{n-5}=v_5\left(\frac56\right)^{n+1-5}.$$
La propriété est donc vraie pour tout $n\geqslant 5$. On a ainsi, pour $n\geqslant 5$,
$$0<v_n\leqslant v_5\left(\frac56\right)^{n-5}.$$
Or $0<\dfrac56<1$, donc $\left(\dfrac56\right)^{n-5}\to 0$ lorsque $n\to+\infty$, et la borne supérieure tend vers $0$. Par le théorème des gendarmes,
$$\lim_{n\to+\infty}v_n=0.$$
La valeur de cette limite est donc
$$0.$$`,
          skills: ["Comparaison", "Théorème des gendarmes", "Récurrence", "Factorielle"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Si $\left|u_n-2\right|\leqslant \dfrac{1}{n^2}$ pour tout $n\geqslant 1$, alors $(u_n)$ converge vers $2$.`,
            r`Si $u_n\leqslant v_n$ à partir d'un certain rang et si $(v_n)$ converge vers $0$, alors $(u_n)$ converge vers $0$.`,
            r`Toute suite croissante et majorée est convergente.`,
            r`Toute suite majorée est convergente.`,
            r`Si $(u_n)$ et $(v_n)$ tendent toutes deux vers $+\infty$, alors $(u_n-v_n)$ tend vers $0$.`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 2,
          solution: r`Examinons chaque proposition.

- **Proposition 1 (vraie).** On a $-\dfrac{1}{n^2}\leqslant u_n-2\leqslant\dfrac{1}{n^2}$, c'est-à-dire
$$2-\frac{1}{n^2}\leqslant u_n\leqslant 2+\frac{1}{n^2}.$$
Les deux bornes convergent vers $2$ lorsque $n\to+\infty$. Le théorème des gendarmes donne donc $u_n\to 2$.

- **Proposition 2 (fausse).** L'inégalité $u_n\leqslant v_n$ ne donne qu'une majoration. Par exemple, avec $v_n=\dfrac1n\to 0$ et $u_n=-n$, on a bien $u_n\leqslant v_n$ pour tout $n\geqslant 1$, mais $u_n\to-\infty$ et non vers $0$. Il faudrait aussi une minoration, par exemple $0\leqslant u_n\leqslant v_n$.

- **Proposition 3 (vraie).** C'est exactement le théorème de convergence monotone : toute suite croissante et majorée converge.

- **Proposition 4 (fausse).** La suite $u_n=(-1)^n$ est majorée par $1$ mais diverge : elle oscille entre $-1$ et $1$. La majoration seule ne suffit pas, il faut la monotonie.

- **Proposition 5 (fausse).** Prenons $u_n=n$ et $v_n=n$. Les deux suites tendent vers $+\infty$ et $u_n-v_n=0$ pour tout $n$ ; ici la différence tend vers $0$. Mais avec $u_n=2n$ et $v_n=n$, on a encore $u_n\to+\infty$, $v_n\to+\infty$, et $u_n-v_n=n\to+\infty$. La forme $+\infty-(+\infty)$ est indéterminée : on ne peut pas conclure en général.

Les propositions vraies sont donc les propositions 1 et 3 (indices $0$ et $2$).`,
          skills: ["Théorème des gendarmes", "Convergence monotone", "Contre-exemple", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Suite récurrente quadratique et point fixe",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=2 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=\frac{u_n^2+3}{4}.$$
On pose $f(x)=\dfrac{x^2+3}{4}$, de sorte que $u_{n+1}=f(u_n)$. L'objectif est d'étudier les variations et les bornes de $(u_n)$, de justifier sa convergence et de déterminer sa limite.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$ sous forme de fractions irréductibles, puis donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 97 / 64 },
          points: 1.25,
          solution: r`Calculons les premiers termes :
$$u_1=\frac{u_0^2+3}{4}=\frac{2^2+3}{4}=\frac74.$$
Puis
$$u_2=\frac{u_1^2+3}{4}=\frac{\left(\frac74\right)^2+3}{4}=\frac{\frac{49}{16}+\frac{48}{16}}{4}=\frac{\frac{97}{16}}{4}=\frac{97}{64}.$$
Les fractions $\dfrac74$ et $\dfrac{97}{64}$ sont irréductibles. On observe que $1<u_2<u_1<u_0=2$ : la suite semble décroissante et minorée par $1$, ce que l'on va démontrer. La valeur exacte demandée est
$$u_2=\frac{97}{64}\approx 1{,}516.$$`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (On pourra montrer que $f$ est croissante sur $[1\,;\,2]$ et que $f([1\,;\,2])\subset[1\,;\,2]$.)`,
          options: [
            r`$u_1=\dfrac32$`,
            r`Pour tout entier naturel $n$, $1\leqslant u_n\leqslant 2$.`,
            r`La suite $(u_n)$ est décroissante.`,
            r`Pour tout entier naturel $n$, $u_{n+1}-u_n=\dfrac{(u_n-1)(u_n-3)}{4}$.`,
            r`La suite $(u_n)$ converge vers $3$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 1.75,
          solution: r`Étudions d'abord l'intervalle $[1\,;\,2]$. La fonction $f(x)=\dfrac{x^2+3}{4}$ est dérivable sur $\mathbb{R}$ et $f'(x)=\dfrac{x}{2}>0$ pour $x>0$. Elle est donc strictement croissante sur $[1\,;\,2]$. Par conséquent,
$$f(1)=\frac{1+3}{4}=1 \qquad \text{et} \qquad f(2)=\frac{4+3}{4}=\frac74\leqslant 2,$$
donc $f([1\,;\,2])=[1\,;\,\frac74]\subset[1\,;\,2]$.

**Bornes.** Montrons par récurrence que $1\leqslant u_n\leqslant 2$ pour tout $n$. Pour $n=0$, $u_0=2\in[1\,;\,2]$. Si $1\leqslant u_n\leqslant 2$, alors, par croissance de $f$,
$$1=f(1)\leqslant f(u_n)\leqslant f(2)=\frac74\leqslant 2,$$
donc $1\leqslant u_{n+1}\leqslant 2$. La propriété est établie pour tout $n$.

**Monotonie.** Pour tout entier naturel $n$,
$$u_{n+1}-u_n=\frac{u_n^2+3}{4}-u_n=\frac{u_n^2-4u_n+3}{4}=\frac{(u_n-1)(u_n-3)}{4}.$$
Comme $1\leqslant u_n\leqslant 2$, on a $u_n-1\geqslant 0$ et $u_n-3\leqslant -1<0$, donc $u_{n+1}-u_n\leqslant 0$ : la suite $(u_n)$ est décroissante (strictement dès que $u_n>1$).

**Analyse des propositions.**
- Proposition 1 : fausse, on a calculé $u_1=\dfrac74\neq\dfrac32$.
- Proposition 2 : vraie, c'est l'encadrement démontré par récurrence.
- Proposition 3 : vraie, car $u_{n+1}-u_n\leqslant 0$ pour tout $n$.
- Proposition 4 : vraie, c'est le calcul ci-dessus.
- Proposition 5 : fausse par anticipation : la suite est décroissante à partir de $u_0=2$, elle ne peut pas converger vers $3$. On verra que sa limite est $1$.

Les propositions vraies sont donc les propositions 2, 3 et 4 (indices $1$, $2$ et $3$).`,
          skills: ["Suite récurrente", "Récurrence", "Monotonie", "Intervalle stable", "Multi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Justifier que la suite $(u_n)$ converge, puis déterminer sa limite $\ell$. On précisera l'équation vérifiée par $\ell$ et on donnera la valeur exacte de la limite.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question précédente, la suite $(u_n)$ est décroissante et minorée par $1$. D'après le théorème de convergence monotone, elle converge donc vers un réel $\ell$.

Comme $1\leqslant u_n\leqslant 2$ pour tout $n$, le passage à la limite dans les inégalités (ou simplement la conservation de l'ordre) donne $1\leqslant\ell\leqslant 2$. La fonction $f$ est un polynôme, donc continue sur $\mathbb{R}$. En passant à la limite dans l'égalité $u_{n+1}=f(u_n)$ lorsque $n\to+\infty$ :
- le membre de gauche $u_{n+1}$ tend vers $\ell$ ;
- le membre de droite $f(u_n)$ tend vers $f(\ell)$ par continuité de $f$ en $\ell$.

Par unicité de la limite, $\ell=f(\ell)$, c'est-à-dire
$$\ell=\frac{\ell^2+3}{4}\iff 4\ell=\ell^2+3\iff \ell^2-4\ell+3=0.$$
Ce trinôme se factorise en $(\ell-1)(\ell-3)=0$, donc $\ell=1$ ou $\ell=3$. Or $1\leqslant\ell\leqslant 2$, donc la seule valeur possible est
$$\ell=1.$$
On vérifie que $1$ est bien un point fixe : $f(1)=\dfrac{1+3}{4}=1$. La suite converge donc vers
$$1.$$`,
          skills: ["Convergence monotone", "Point fixe", "Continuité", "Limite de suite"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n$, $u_{n+1}-1=\dfrac{(u_n-1)(u_n+1)}{4}$.`,
            r`Pour tout entier naturel $n$, $u_{n+1}-1\leqslant\dfrac34\,(u_n-1)$.`,
            r`Pour tout entier naturel $n$, $0\leqslant u_n-1\leqslant\left(\dfrac34\right)^n$.`,
            r`Pour tout entier naturel $n$, $u_n-1\geqslant\left(\dfrac34\right)^n$.`,
            r`$\displaystyle\lim_{n\to+\infty}\left(\frac34\right)^n=1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Calculons $u_{n+1}-1$ :
$$u_{n+1}-1=\frac{u_n^2+3}{4}-1=\frac{u_n^2-1}{4}=\frac{(u_n-1)(u_n+1)}{4}.$$
La proposition 1 est donc vraie.

Comme $1\leqslant u_n\leqslant 2$, on a $u_n+1\leqslant 3$, donc
$$u_{n+1}-1=\frac{(u_n-1)(u_n+1)}{4}\leqslant\frac{3(u_n-1)}{4},$$
car $u_n-1\geqslant 0$. La proposition 2 est vraie.

Montrons par récurrence que $0\leqslant u_n-1\leqslant\left(\dfrac34\right)^n$ pour tout entier naturel $n$. Pour $n=0$, $u_0-1=1=\left(\dfrac34\right)^0$, l'encadrement est vrai. Supposons-le vrai au rang $n$. Alors, d'après ce qui précède et l'hypothèse de récurrence,
$$0\leqslant u_{n+1}-1\leqslant\frac34\,(u_n-1)\leqslant\frac34\left(\frac34\right)^n=\left(\frac34\right)^{n+1}.$$
L'encadrement est donc vrai au rang $n+1$, et par récurrence pour tout $n$. La proposition 3 est vraie.

La proposition 4 est fausse : elle affirme l'inégalité inverse. Par exemple pour $n=2$, $u_2-1=\dfrac{97}{64}-1=\dfrac{33}{64}\approx 0{,}516$, tandis que $\left(\dfrac34\right)^2=\dfrac{9}{16}=0{,}5625$, donc $u_2-1<\left(\dfrac34\right)^2$, en contradiction avec la proposition 4 (et l'encadrement de la proposition 3).

La proposition 5 est fausse : $\dfrac34\in\,]0\,;\,1[$, donc $\left(\dfrac34\right)^n\to 0$ et non $1$. D'ailleurs l'encadrement de la proposition 3 redonne immédiatement $\lim u_n=1$ par les gendarmes.

Les propositions vraies sont les propositions 1, 2 et 3 (indices $0$, $1$ et $2$).`,
          skills: ["Suite récurrente", "Inégalité", "Récurrence", "Théorème des gendarmes", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : étude de la suite n²/2^n",
      statement: r`Pour tout entier naturel $n\geqslant 1$, on pose
$$w_n=\frac{n^2}{2^n}.$$
L'objectif de ce problème est d'étudier les variations de la suite $(w_n)$, d'obtenir une majoration géométrique de ses termes et d'en déduire sa limite. On pourra utiliser les premiers termes :
$$w_1=\frac12,\quad w_2=1,\quad w_3=\frac98,\quad w_4=1,\quad w_5=\frac{25}{32}.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour tout entier $n\geqslant 1$, calculer le quotient $\dfrac{w_{n+1}}{w_n}$ et montrer que
$$w_{n+1}\leqslant w_n\iff n^2-2n-1\geqslant 0.$$
En déduire le plus petit entier $n\geqslant 1$ tel que $w_{n+1}\leqslant w_n$. Donner cet entier.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 2,
          solution: r`Pour tout entier $n\geqslant 1$, les termes sont strictement positifs et
$$\frac{w_{n+1}}{w_n}=\frac{(n+1)^2}{2^{n+1}}\times\frac{2^n}{n^2}=\frac{(n+1)^2}{2n^2}.$$
Comme $w_n>0$, on a
$$w_{n+1}\leqslant w_n\iff \frac{w_{n+1}}{w_n}\leqslant 1\iff (n+1)^2\leqslant 2n^2\iff n^2+2n+1\leqslant 2n^2\iff n^2-2n-1\geqslant 0.$$
Le trinôme $n^2-2n-1$ a pour racines $1-\sqrt2$ et $1+\sqrt2$. Il est positif à l'extérieur de ses racines. Comme $n\geqslant 1$ et $1+\sqrt2\approx 2{,}414$, l'inégalité équivaut à
$$n\geqslant 1+\sqrt2\iff n\geqslant 3 \quad \text{(car } n \text{ est entier)}.$$
Vérifions : pour $n=2$, $n^2-2n-1=4-4-1=-1<0$, donc $w_3>w_2$ (en effet $\frac98>1$). Pour $n=3$, $n^2-2n-1=9-6-1=2>0$, donc $w_4\leqslant w_3$ (en effet $1<\frac98$). Ainsi, le plus petit entier $n\geqslant 1$ tel que $w_{n+1}\leqslant w_n$ est
$$n=3.$$
La suite $(w_n)$ est donc décroissante à partir du rang $3$ (c'est-à-dire que $w_n$ décroît pour $n\geqslant 3$).`,
          skills: ["Comparaison de termes", "Quotient", "Signe d'un trinôme", "Monotonie"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier $n\geqslant 4$,
$$w_{n+1}\leqslant\frac{25}{32}\,w_n,$$
puis démontrer par récurrence que pour tout entier $n\geqslant 4$,
$$0<w_n\leqslant\left(\frac{25}{32}\right)^{n-4}.$$
En déduire $\displaystyle\lim_{n\to+\infty}w_n$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 2,
          solution: r`Pour tout entier $n\geqslant 4$,
$$\frac{w_{n+1}}{w_n}=\frac{(n+1)^2}{2n^2}=\frac12\left(1+\frac1n\right)^2.$$
La fonction $n\mapsto 1+\dfrac1n$ est décroissante sur les entiers positifs, donc pour $n\geqslant 4$, $1+\dfrac1n\leqslant 1+\dfrac14=\dfrac54$. Par conséquent,
$$\frac{w_{n+1}}{w_n}\leqslant\frac12\left(\frac54\right)^2=\frac12\times\frac{25}{16}=\frac{25}{32}.$$
Comme $w_n>0$, on obtient bien $w_{n+1}\leqslant\dfrac{25}{32}w_n$.

Montrons maintenant l'encadrement par récurrence. Pour $n=4$, $w_4=\dfrac{4^2}{2^4}=\dfrac{16}{16}=1$ et $\left(\dfrac{25}{32}\right)^{0}=1$, l'égalité est vraie. Supposons que pour un entier $n\geqslant 4$, $0<w_n\leqslant\left(\dfrac{25}{32}\right)^{n-4}$. Alors, d'après l'inégalité précédente,
$$0<w_{n+1}\leqslant\frac{25}{32}\,w_n\leqslant\frac{25}{32}\left(\frac{25}{32}\right)^{n-4}=\left(\frac{25}{32}\right)^{n+1-4}.$$
L'encadrement est donc vrai pour tout entier $n\geqslant 4$. On a ainsi, pour $n\geqslant 4$,
$$0<w_n\leqslant\left(\frac{25}{32}\right)^{n-4}.$$
Or $0<\dfrac{25}{32}<1$, donc $\left(\dfrac{25}{32}\right)^{n-4}\to 0$ lorsque $n\to+\infty$. D'après le théorème des gendarmes,
$$\lim_{n\to+\infty}w_n=0.$$
La valeur exacte de cette limite est donc
$$0.$$`,
          skills: ["Suite géométrique", "Récurrence", "Théorème des gendarmes", "Comparaison"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$w_4=1$.`,
            r`La suite $(w_n)$ est décroissante pour tout entier $n\geqslant 1$.`,
            r`Pour tout entier $n\geqslant 4$, $0<w_n\leqslant\left(\dfrac{25}{32}\right)^{n-4}$.`,
            r`$\displaystyle\lim_{n\to+\infty}w_n=+\infty$.`,
            r`$w_3>w_4$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2.5,
          solution: r`Reprenons les résultats établis.

- **Proposition 1 (vraie).** $w_4=\dfrac{4^2}{2^4}=\dfrac{16}{16}=1$.
- **Proposition 2 (fausse).** On a $w_2=1$ et $w_3=\dfrac{9}{8}>1=w_2$, donc $w_3>w_2$ : la suite n'est pas décroissante dès le rang $1$. Elle n'est décroissante qu'à partir de $n=3$, comme la question 1 l'a montré.
- **Proposition 3 (vraie).** C'est l'encadrement démontré par récurrence à la question 2.
- **Proposition 4 (fausse).** La question 2 établit que $w_n\to 0$, et non vers $+\infty$. Les termes sont d'ailleurs majorés par $w_3=\dfrac98$.
- **Proposition 5 (vraie).** $w_3=\dfrac98=1{,}125$ et $w_4=1$, donc $w_3>w_4$.

Les propositions vraies sont donc les propositions 1, 3 et 5 (indices $0$, $2$ et $4$).`,
          skills: ["Suite explicite", "Monotonie", "Encadrement", "Limite", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
