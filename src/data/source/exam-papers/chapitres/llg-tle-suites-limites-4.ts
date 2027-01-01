import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Suites : limites et convergence n°4.
 * Trois exercices : réinvestissement du logarithme et de la dérivée en 0
 * pour la suite n·ln(1+1/n) (6,5 pts) ; suite récurrente u_{n+1}=u_n-u_n²
 * et suite inverse (6,5 pts) ; problème de synthèse sur la suite de Héron
 * u_{n+1}=(u_n+3/u_n)/2 (7 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-tle-suites-limites-4",
  levelId: "terminale",
  chapterId: "tle-suites-limites",
  title: "Devoir type LLG / Henry-IV — Suites : limites et convergence (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement du logarithme et du nombre dérivé pour la suite n·ln(1+1/n), suite récurrente u_{n+1}=u_n−u_n² et suite inverse, problème de synthèse sur la suite de Héron. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Logarithme",
    "Suites récurrentes",
    "Convergence monotone",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : logarithme, nombre dérivé et suite n·ln(1+1/n)",
      statement: r`Dans cet exercice, on réinvestit l'étude de la fonction logarithme népérien et la notion de nombre dérivé. Soit $f$ la fonction définie sur $]-1\,;\,+\infty[$ par
$$f(x)=\ln(1+x).$$
Pour tout entier naturel $n\geqslant 1$, on pose
$$u_n=n\ln\left(1+\frac1n\right) \qquad \text{et} \qquad w_n=\left(1+\frac1n\right)^n.$$
L'objectif est de déterminer les limites des suites $(u_n)$ et $(w_n)$ en revenant à la définition du nombre dérivé de $f$ en $0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $]-1\,;\,+\infty[$ et donner l'expression de $f'(x)$ en fonction de $x$. Donner l'expression de $f'(x)$ (on écrira la variable $x$ dans la réponse).`,
          answer: { type: "expression", expected: "1/(1+x)", variable: "x" },
          points: 1.5,
          solution: r`La fonction $f$ est la composée de la fonction affine $x\mapsto 1+x$, dérivable sur $\mathbb{R}$ et à valeurs dans $]0\,;\,+\infty[$ sur $]-1\,;\,+\infty[$, et de la fonction logarithme népérien, dérivable sur $]0\,;\,+\infty[$. Par composition, $f$ est donc dérivable sur $]-1\,;\,+\infty[$.

Pour tout $x>-1$, en posant $u(x)=1+x$ avec $u'(x)=1$,
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{1}{1+x}.$$
On vérifie que $1+x>0$ sur $]-1\,;\,+\infty[$, donc $f'(x)>0$ : la fonction $f$ est strictement croissante sur cet intervalle. L'expression demandée est
$$f'(x)=\frac{1}{1+x}.$$`,
          skills: ["Logarithme", "Dérivation composée", "Réinvestissement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier $n\geqslant 1$,
$$u_n=\frac{f\left(\frac1n\right)-f(0)}{\frac1n}.$$
En utilisant le nombre dérivé $f'(0)$, déterminer $\displaystyle\lim_{n\to+\infty}u_n$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout entier $n\geqslant 1$, on a $\dfrac1n>0$, donc $\dfrac1n\in\,]-1\,;\,+\infty[$ et $f\left(\dfrac1n\right)=\ln\left(1+\dfrac1n\right)$. De plus $f(0)=\ln 1=0$. Ainsi,
$$\frac{f\left(\frac1n\right)-f(0)}{\frac1n}=\frac{\ln\left(1+\frac1n\right)}{\frac1n}=n\ln\left(1+\frac1n\right)=u_n.$$
Or, par définition du nombre dérivé de $f$ en $0$,
$$f'(0)=\lim_{h\to 0}\frac{f(h)-f(0)}{h}.$$
Lorsque $n\to+\infty$, on a $h=\dfrac1n\to 0$ avec $h>0$ : la suite des quotients $\dfrac{f(1/n)-f(0)}{1/n}$ est une suite de valeurs de ce taux de variation qui tend vers $0$, donc elle converge vers $f'(0)$. D'après la question 1, $f'(0)=\dfrac{1}{1+0}=1$. Par conséquent,
$$\lim_{n\to+\infty}u_n=1.$$
Contrôle numérique : $u_{10}=10\ln(1{,}1)\approx 0{,}953$, $u_{100}=100\ln(1{,}01)\approx 0{,}995$. La limite est bien
$$1.$$`,
          skills: ["Nombre dérivé", "Taux de variation", "Limite de suite", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que pour tout entier $n\geqslant 1$, $w_n=e^{u_n}$. En admettant que la fonction exponentielle est continue sur $\mathbb{R}$ (donc que si $u_n\to\ell$ alors $e^{u_n}\to e^\ell$), déterminer $\displaystyle\lim_{n\to+\infty}w_n$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: Math.E },
          points: 1.5,
          solution: r`Pour tout entier $n\geqslant 1$, par la définition de la puissance réelle et les propriétés de l'exponentielle et du logarithme, pour $a>0$ et $b\in\mathbb{R}$, $a^b=e^{b\ln a}$. Ici $a=1+\dfrac1n>0$ et $b=n$, donc
$$w_n=\left(1+\frac1n\right)^n=e^{n\ln\left(1+\frac1n\right)}=e^{u_n}.$$
On a établi à la question précédente que $\lim_{n\to+\infty}u_n=1$. Par continuité de la fonction exponentielle sur $\mathbb{R}$, on en déduit
$$\lim_{n\to+\infty}w_n=\lim_{n\to+\infty}e^{u_n}=e^{1}=e.$$
Contrôle numérique : $w_{10}=1{,}1^{10}\approx 2{,}594$, $w_{100}=1{,}01^{100}\approx 2{,}705$, et $e\approx 2{,}718$. La limite est donc
$$e.$$`,
          skills: ["Exponentielle", "Continuité", "Composition", "Limite de suite"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x>0$, $\ln(1+x)\leqslant x$.`,
            r`Pour tout entier $n\geqslant 1$, $u_n\leqslant 1$.`,
            r`Pour tout entier $n\geqslant 1$, $u_n\geqslant 1$.`,
            r`Pour tout entier $n\geqslant 1$, $w_n\leqslant e$.`,
            r`$\displaystyle\lim_{n\to+\infty}w_n=e^2$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Étudions d'abord l'inégalité $\ln(1+x)\leqslant x$ pour $x>0$. Posons $g(x)=x-\ln(1+x)$ sur $]0\,;\,+\infty[$. Alors
$$g'(x)=1-\frac{1}{1+x}=\frac{x}{1+x}>0.$$
La fonction $g$ est donc strictement croissante sur $]0\,;\,+\infty[$ et, comme $g(0)=0-\ln 1=0$, on a $g(x)>0$ pour tout $x>0$, c'est-à-dire $\ln(1+x)\leqslant x$. La proposition 1 est vraie.

Pour $x=\dfrac1n$ ($n\geqslant 1$), on obtient $\ln\left(1+\dfrac1n\right)\leqslant\dfrac1n$, et en multipliant par $n>0$ :
$$u_n=n\ln\left(1+\frac1n\right)\leqslant 1.$$
La proposition 2 est vraie.

La proposition 3 est fausse : par exemple $u_1=\ln 2\approx 0{,}693<1$, donc $u_1$ n'est pas supérieur ou égal à $1$. Plus généralement $u_n<1$ pour tout $n\geqslant 1$, car l'inégalité $\ln(1+x)<x$ est stricte pour $x>0$.

La proposition 4 est vraie : d'après la proposition 2, $u_n\leqslant 1$, et la fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc $w_n=e^{u_n}\leqslant e^1=e$.

La proposition 5 est fausse : la question 3 a montré que $\lim_{n\to+\infty}w_n=e$ et non $e^2$.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices $0$, $1$ et $3$).`,
          skills: ["Inégalité", "Logarithme", "Exponentielle", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Suite récurrente u_{n+1}=u_n−u_n² et suite inverse",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=\frac12 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=u_n-u_n^2.$$
Pour tout entier naturel $n$, on pose
$$v_n=\frac{1}{u_n}.$$
L'objectif est d'étudier les variations et la convergence de $(u_n)$, puis d'obtenir une majoration de $u_n$ en fonction de $n$ grâce à la suite auxiliaire $(v_n)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$ sous forme de fractions irréductibles, puis donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 3 / 16 },
          points: 1.25,
          solution: r`Calculons les premiers termes :
$$u_1=u_0-u_0^2=\frac12-\left(\frac12\right)^2=\frac12-\frac14=\frac14.$$
Puis
$$u_2=u_1-u_1^2=\frac14-\left(\frac14\right)^2=\frac14-\frac1{16}=\frac{4}{16}-\frac1{16}=\frac3{16}.$$
Les fractions $\dfrac14$ et $\dfrac3{16}$ sont irréductibles. On a donc
$$u_1=\frac14, \qquad u_2=\frac{3}{16}=0{,}1875.$$
On observe que $0<u_2<u_1<u_0$ : la suite semble strictement décroissante et positive.`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier naturel $n$, $0<u_n\leqslant\dfrac12$. En déduire que la suite $(u_n)$ est décroissante. Justifier qu'elle converge et déterminer sa limite. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 2,
          solution: r`**Encadrement.** Procédons par récurrence. Pour $n=0$, $u_0=\dfrac12\in\,]0\,;\,\frac12]$. Supposons que $0<u_n\leqslant\dfrac12$ pour un entier $n$ fixé. Alors
$$u_{n+1}=u_n(1-u_n).$$
Comme $0<u_n\leqslant\dfrac12$, on a $0<1-u_n<1$, donc
$$u_{n+1}=u_n(1-u_n)>0.$$
De plus, sur $[0\,;\,\frac12]$, la fonction $x\mapsto x(1-x)$ est croissante (sa dérivée $1-2x$ est positive sur $[0\,;\,\frac12]$), donc
$$u_{n+1}=u_n(1-u_n)\leqslant\frac12\left(1-\frac12\right)=\frac14\leqslant\frac12.$$
Ainsi $0<u_{n+1}\leqslant\dfrac12$. Par récurrence, $0<u_n\leqslant\dfrac12$ pour tout entier naturel $n$.

**Monotonie.** Pour tout $n$,
$$u_{n+1}-u_n=(u_n-u_n^2)-u_n=-u_n^2\leqslant 0,$$
et même $u_{n+1}-u_n<0$ car $u_n>0$. La suite $(u_n)$ est donc strictement décroissante.

**Convergence et limite.** La suite $(u_n)$ est décroissante et minorée par $0$ : d'après le théorème de convergence monotone, elle converge vers un réel $\ell\geqslant 0$. Comme $0<u_n\leqslant\dfrac12$ pour tout $n$, on a $\ell\in[0\,;\,\frac12]$. La fonction $x\mapsto x-x^2$ est continue sur $\mathbb{R}$ ; en passant à la limite dans $u_{n+1}=u_n-u_n^2$, on obtient
$$\ell=\ell-\ell^2\iff \ell^2=0\iff \ell=0.$$
La suite converge donc vers
$$\lim_{n\to+\infty}u_n=0.$$`,
          skills: ["Récurrence", "Monotonie", "Convergence monotone", "Point fixe"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que pour tout entier naturel $n$,
$$v_{n+1}-v_n=\frac{1}{1-u_n},$$
puis que $v_{n+1}\geqslant v_n+1$. En déduire que $v_n\geqslant n+2$ et que, pour tout entier naturel $n$,
$$u_n\leqslant\frac{1}{n+2}.$$
Donner l'expression de cette majoration en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "1/(n+2)", variable: "n" },
          points: 1.75,
          solution: r`Pour tout entier naturel $n$, $u_n>0$, donc $v_n=\dfrac{1}{u_n}$ est bien défini et
$$v_{n+1}-v_n=\frac{1}{u_{n+1}}-\frac{1}{u_n}=\frac{1}{u_n-u_n^2}-\frac{1}{u_n}=\frac{1}{u_n(1-u_n)}-\frac{1-u_n}{u_n(1-u_n)}.$$
En regroupant sur le dénominateur commun :
$$v_{n+1}-v_n=\frac{1-(1-u_n)}{u_n(1-u_n)}=\frac{u_n}{u_n(1-u_n)}=\frac{1}{1-u_n}.$$
Or $u_n\leqslant\dfrac12$, donc $1-u_n\geqslant\dfrac12$, et en prenant l'inverse (les deux membres sont strictement positifs) :
$$\frac{1}{1-u_n}\leqslant 2.$$
On a donc $v_{n+1}-v_n=\dfrac{1}{1-u_n}\geqslant 1$, puisque $0<1-u_n\leqslant 1$.

Sommons cette inégalité pour $k=0,1,\ldots,n-1$ (les termes se télescopent) :
$$v_n-v_0=\sum_{k=0}^{n-1}(v_{k+1}-v_k)\geqslant\sum_{k=0}^{n-1}1=n.$$
Comme $v_0=\dfrac{1}{u_0}=2$, on obtient $v_n\geqslant n+2$. Enfin, $u_n=\dfrac{1}{v_n}$ et $v_n>0$ : la fonction $x\mapsto\dfrac1x$ étant décroissante sur $]0\,;\,+\infty[$,
$$u_n=\frac{1}{v_n}\leqslant\frac{1}{n+2}.$$
La majoration demandée est donc
$$u_n\leqslant\frac{1}{n+2}.$$`,
          skills: ["Suite inverse", "Télescopage", "Inégalité", "Majoration"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$u_3=\dfrac{39}{256}$.`,
            r`Pour tout entier naturel $n$, $u_n>0$.`,
            r`La suite $(u_n)$ converge vers $1$.`,
            r`Pour tout entier naturel $n$, $u_n\leqslant\dfrac{1}{n+2}$.`,
            r`La suite $(v_n)$ est majorée.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`Reprenons les résultats de l'exercice.

- **Proposition 1 (vraie).** $u_3=u_2-u_2^2=\dfrac{3}{16}-\dfrac{9}{256}=\dfrac{48}{256}-\dfrac{9}{256}=\dfrac{39}{256}$.
- **Proposition 2 (vraie).** On a démontré par récurrence que $0<u_n\leqslant\dfrac12$ pour tout entier naturel $n$.
- **Proposition 3 (fausse).** La suite est décroissante à partir de $u_0=\dfrac12$ ; sa limite est $0$, et non $1$. D'ailleurs elle est majorée par $\dfrac12$.
- **Proposition 4 (vraie).** C'est la majoration démontrée à la question 3.
- **Proposition 5 (fausse).** On a $v_n\geqslant n+2$, donc $v_n\to+\infty$ : la suite $(v_n)$ n'est pas majorée. C'est précisément cette minoration qui fournit la majoration de $u_n$.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices $0$, $1$ et $3$).`,
          skills: ["Suite récurrente", "Majoration", "Limite", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : la suite de Héron pour la racine carrée de 3",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=2 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=\frac12\left(u_n+\frac{3}{u_n}\right).$$
La fonction associée est $f(x)=\dfrac12\left(x+\dfrac{3}{x}\right)$, définie sur $]0\,;\,+\infty[$. L'objectif de ce problème est de démontrer que la suite $(u_n)$ est bien définie, positive, minorée par $\sqrt3$, décroissante, puis de déterminer sa limite et d'étudier la rapidité de sa convergence.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $u_1=\dfrac74$, puis calculer $u_2$ sous forme de fraction irréductible. Donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 97 / 56 },
          points: 1.5,
          solution: r`Calculons $u_1$ :
$$u_1=\frac12\left(u_0+\frac{3}{u_0}\right)=\frac12\left(2+\frac32\right)=\frac12\times\frac72=\frac74.$$
Puis
$$u_2=\frac12\left(u_1+\frac{3}{u_1}\right)=\frac12\left(\frac74+\frac{3}{\frac74}\right)=\frac12\left(\frac74+\frac{12}{7}\right).$$
Mettons au même dénominateur :
$$\frac74+\frac{12}{7}=\frac{49}{28}+\frac{48}{28}=\frac{97}{28}.$$
Ainsi
$$u_2=\frac12\times\frac{97}{28}=\frac{97}{56}.$$
La fraction $\dfrac{97}{56}$ est irréductible ($97$ est premier et $56=2^3\times 7$). On vérifie que $u_2\approx 1{,}73214$, très proche de $\sqrt3\approx 1{,}73205$. La valeur exacte demandée est
$$u_2=\frac{97}{56}.$$`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier naturel $n$, $u_n$ est bien défini, $u_n\geqslant\sqrt3$, et que $u_{n+1}\leqslant u_n$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$u_1=\dfrac94$`,
            r`Pour tout entier naturel $n$, $u_n\geqslant\sqrt3$.`,
            r`Pour tout entier naturel $n$, $u_n\geqslant u_{n+1}$.`,
            r`Pour tout entier naturel $n$, $u_n^2\geqslant 3$.`,
            r`La suite $(u_n)$ est croissante.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 2,
          solution: r`**Définition et positivité.** Montrons par récurrence que $u_n$ est bien défini et vérifie $u_n\geqslant\sqrt3>0$. Pour $n=0$, $u_0=2\geqslant\sqrt3$ et $u_0\neq 0$. Si $u_n\geqslant\sqrt3>0$, alors $u_n\neq 0$ et
$$u_{n+1}=\frac12\left(u_n+\frac{3}{u_n}\right)$$
est bien défini. De plus, pour tout réel $x>0$,
$$\frac12\left(x+\frac{3}{x}\right)-\sqrt3=\frac{x^2-2\sqrt3\,x+3}{2x}=\frac{(x-\sqrt3)^2}{2x}\geqslant 0,$$
car $(x-\sqrt3)^2\geqslant 0$ et $2x>0$. En appliquant cette identité à $x=u_n$, on obtient $u_{n+1}\geqslant\sqrt3$, et en particulier $u_{n+1}>0$ et $u_{n+1}^2\geqslant 3$. Par récurrence, $u_n\geqslant\sqrt3$ et $u_n^2\geqslant 3$ pour tout entier naturel $n$.

**Décroissance.** Pour tout entier naturel $n$,
$$u_{n+1}-u_n=\frac12\left(u_n+\frac{3}{u_n}\right)-u_n=\frac12\left(\frac{3}{u_n}-u_n\right)=\frac{3-u_n^2}{2u_n}.$$
Or $u_n^2\geqslant 3$ et $u_n>0$, donc $3-u_n^2\leqslant 0$ et $u_{n+1}-u_n\leqslant 0$ : la suite $(u_n)$ est décroissante.

**Analyse des propositions.**
- Proposition 1 : fausse, on a $u_1=\dfrac74$ et non $\dfrac94$.
- Proposition 2 : vraie, c'est l'inégalité démontrée ci-dessus.
- Proposition 3 : vraie, c'est la décroissance $u_{n+1}\leqslant u_n$.
- Proposition 4 : vraie, car $u_n\geqslant\sqrt3>0$ entraîne $u_n^2\geqslant 3$.
- Proposition 5 : fausse, la suite est décroissante et non croissante.

Les propositions vraies sont donc les propositions 2, 3 et 4 (indices $1$, $2$ et $3$).`,
          skills: ["Récurrence", "Inégalité", "Monotonie", "Multi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Justifier que la suite $(u_n)$ converge, puis déterminer sa limite $\ell$. On précisera l'équation vérifiée par $\ell$ et on donnera sa valeur exacte.`,
          answer: { type: "numeric", value: Math.sqrt(3) },
          points: 1.75,
          solution: r`D'après la question précédente, la suite $(u_n)$ est décroissante et minorée par $\sqrt3$. D'après le théorème de convergence monotone, elle converge donc vers un réel $\ell\geqslant\sqrt3$.

La fonction $f$ est continue sur $]0\,;\,+\infty[$ (quotient de fonctions continues dont le dénominateur ne s'annule pas). Comme $u_n\geqslant\sqrt3>0$ pour tout $n$, on peut passer à la limite dans la relation $u_{n+1}=f(u_n)$ :
$$u_{n+1}\to\ell \qquad \text{et} \qquad f(u_n)\to f(\ell) \qquad \text{lorsque } n\to+\infty.$$
Par unicité de la limite, $\ell=f(\ell)$, c'est-à-dire
$$\ell=\frac12\left(\ell+\frac{3}{\ell}\right).$$
Comme $\ell\geqslant\sqrt3>0$, on peut multiplier par $2\ell$ :
$$2\ell^2=\ell^2+3\iff \ell^2=3\iff \ell=\sqrt3 \ \text{ou}\ \ell=-\sqrt3.$$
Or $\ell\geqslant\sqrt3>0$, donc la seule valeur possible est
$$\ell=\sqrt3.$$
Ainsi, la suite converge vers
$$\ell=\sqrt3.$$`,
          skills: ["Convergence monotone", "Point fixe", "Continuité", "Limite de suite"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On pose $e_n=u_n-\sqrt3$ pour tout entier naturel $n$. Quelle égalité est vraie pour tout entier naturel $n$ ?`,
          options: [
            r`$e_{n+1}=\dfrac{e_n^2}{2u_n}$`,
            r`$e_{n+1}=\dfrac{e_n}{2}$`,
            r`$e_{n+1}=2e_n$`,
            r`$e_{n+1}=\dfrac{e_n^2}{2}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Partons de l'identité démontrée à la question 2 : pour tout réel $x>0$,
$$\frac12\left(x+\frac{3}{x}\right)-\sqrt3=\frac{(x-\sqrt3)^2}{2x}.$$
En prenant $x=u_n$ (qui est strictement positif), le membre de gauche est précisément $u_{n+1}-\sqrt3=e_{n+1}$ et le membre de droite vaut $\dfrac{(u_n-\sqrt3)^2}{2u_n}=\dfrac{e_n^2}{2u_n}$. Ainsi,
$$e_{n+1}=\frac{e_n^2}{2u_n}.$$
Vérifions les autres propositions :
- $e_{n+1}=\dfrac{e_n}{2}$ est fausse : cette relation linéaire donnerait une convergence géométrique de raison $\dfrac12$, alors que la relation est quadratique ; par exemple $e_0=2-\sqrt3\approx 0{,}268$ et $e_1=\dfrac74-\sqrt3\approx 0{,}018$, or $\dfrac{e_0}{2}\approx 0{,}134\neq e_1$.
- $e_{n+1}=2e_n$ est fausse : $e_n$ devient de plus en plus petit et positif, il ne double pas.
- $e_{n+1}=\dfrac{e_n^2}{2}$ est fausse : le dénominateur est $2u_n$ et non $2$. Numériquement, $\dfrac{e_0^2}{2}\approx 0{,}036$ alors que $e_1\approx 0{,}018$, soit environ la moitié : c'est bien $2u_0=4$ qui figure au dénominateur initial.

La bonne réponse est la première proposition : $e_{n+1}=\dfrac{e_n^2}{2u_n}$. On en déduit que la convergence est très rapide : comme $u_n\geqslant\sqrt3$, on a $0\leqslant e_{n+1}\leqslant\dfrac{e_n^2}{2\sqrt3}$, ce qui « double » le nombre de décimales exactes à chaque itération.`,
          skills: ["Erreur d'approximation", "Identité remarquable", "Vitesse de convergence", "QCM"],
        },
      ],
    },
  ],
};

export default exam;
