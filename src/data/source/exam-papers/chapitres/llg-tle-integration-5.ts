import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Calcul intégral n°5.
 * Parité, ordre et encadrement, suite d'intégrales K_n = ∫_0^1 x^n e^{-x} dx,
 * aire entre le logarithme et sa tangente, défi sur J_n = ∫_0^1 (1-x²)^n dx.
 */
const exam: Exam = {
  id: "llg-tle-integration-5",
  levelId: "terminale",
  chapterId: "tle-integration",
  title: "Devoir type LLG / Henry-IV — Calcul intégral (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : parité et encadrement d'intégrales, suite d'intégrales K_n = intégrale de x^n e^{-x}, aire entre le logarithme et sa tangente, défi sur J_n = intégrale de (1-x²)^n et limite. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Calcul intégral",
    "Suites d'intégrales",
    "Intégration par parties",
    "Majoration",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Parité, ordre et encadrement",
      statement: r`Dans cet exercice, on utilise les propriétés de l'intégrale : linéarité, positivité, ordre, et le fait que si $f$ est paire sur $[-a\,;\,a]$ alors $\displaystyle\int_{-a}^{a}f=2\int_0^a f$, tandis que si $f$ est impaire sur $[-a\,;\,a]$ alors $\displaystyle\int_{-a}^{a}f=0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $\displaystyle\int_{-2}^{2}\bigl(x^{5}+x^{2}\bigr)\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: 16 / 3 },
          points: 1.5,
          solution: r`Par linéarité de l'intégrale,
$$\int_{-2}^{2}\bigl(x^{5}+x^{2}\bigr)\,\mathrm{d}x=\int_{-2}^{2}x^{5}\,\mathrm{d}x+\int_{-2}^{2}x^{2}\,\mathrm{d}x.$$
La fonction $x\mapsto x^{5}$ est impaire et l'intervalle $[-2\,;\,2]$ est symétrique par rapport à $0$, donc
$$\int_{-2}^{2}x^{5}\,\mathrm{d}x=0.$$
La fonction $x\mapsto x^{2}$ est paire, donc
$$\int_{-2}^{2}x^{2}\,\mathrm{d}x=2\int_0^2 x^{2}\,\mathrm{d}x=2\left[\frac{x^{3}}{3}\right]_0^2=2\times\frac83=\frac{16}{3}.$$
Ainsi,
$$\int_{-2}^{2}\bigl(x^{5}+x^{2}\bigr)\,\mathrm{d}x=\frac{16}{3}.$$
La valeur exacte demandée est $\dfrac{16}{3}$.`,
          skills: ["Linéarité", "Parité", "Intégrale définie"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $K=\displaystyle\int_0^1 \mathrm{e}^{x^{2}}\,\mathrm{d}x$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$1\leqslant K\leqslant \mathrm{e}-1$`,
            r`$\mathrm{e}-1\leqslant K\leqslant \mathrm{e}$`,
            r`$K\leqslant \dfrac12$`,
            r`$K\geqslant \mathrm{e}$`,
            r`$0\leqslant K\leqslant 1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour tout réel $x\in[0\,;\,1]$, on a $0\leqslant x^{2}\leqslant x$. La fonction exponentielle étant strictement croissante sur $\mathbb{R}$,
$$1=\mathrm{e}^{0}\leqslant \mathrm{e}^{x^{2}}\leqslant \mathrm{e}^{x}.$$
En intégrant sur $[0\,;\,1]$ (ordre de l'intégrale) :
$$\int_0^1 1\,\mathrm{d}x\leqslant \int_0^1\mathrm{e}^{x^{2}}\,\mathrm{d}x\leqslant \int_0^1\mathrm{e}^{x}\,\mathrm{d}x.$$
Or $\displaystyle\int_0^1 1\,\mathrm{d}x=1$ et $\displaystyle\int_0^1\mathrm{e}^{x}\,\mathrm{d}x=\mathrm{e}-1$. Donc
$$1\leqslant K\leqslant \mathrm{e}-1.$$
La bonne réponse est la première proposition (indice 0). Les autres sont fausses : $K\approx 1{,}463$, donc $K>\dfrac12$, $K<1$ est faux (car $K\geqslant 1$), $K<\mathrm{e}-1$ et $K<\mathrm{e}$.`,
          skills: ["Encadrement", "Ordre", "Exponentielle", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propriétés suivantes, lesquelles sont vraies pour toute fonction $f$ continue sur $[-a\,;\,a]$ avec $a>0$ ?`,
          options: [
            r`Si $f$ est paire sur $[-a\,;\,a]$, alors $\displaystyle\int_{-a}^{a}f(x)\,\mathrm{d}x=2\int_0^a f(x)\,\mathrm{d}x$.`,
            r`Si $f$ est impaire sur $[-a\,;\,a]$, alors $\displaystyle\int_{-a}^{a}f(x)\,\mathrm{d}x=0$.`,
            r`$\left|\displaystyle\int_{-a}^{a}f(x)\,\mathrm{d}x\right|\leqslant \displaystyle\int_{-a}^{a}|f(x)|\,\mathrm{d}x$.`,
            r`Si $f(x)\geqslant 0$ sur $[-a\,;\,a]$, alors $\displaystyle\int_{-a}^{a}f(x)\,\mathrm{d}x\geqslant 0$.`,
            r`Si $f$ est impaire sur $[-a\,;\,a]$, alors $\displaystyle\int_{-a}^{a}f(x)\,\mathrm{d}x=2\int_0^a f(x)\,\mathrm{d}x$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`- Si $f$ est paire, sa courbe est symétrique par rapport à l'axe des ordonnées : les aires sous la courbe sur $[0\,;\,a]$ et sur $[-a\,;\,0]$ sont égales, d'où $\displaystyle\int_{-a}^{a}f=2\int_0^a f$. Proposition 1 vraie.
- Si $f$ est impaire, les deux aires sont égales et de signes contraires, donc $\displaystyle\int_{-a}^{a}f=0$ : proposition 2 vraie.
- Pour tout $x$, $-|f(x)|\leqslant f(x)\leqslant |f(x)|$. En intégrant sur $[-a\,;\,a]$ : $-\displaystyle\int_{-a}^{a}|f|\leqslant\int_{-a}^{a}f\leqslant\int_{-a}^{a}|f|$, ce qui équivaut à $\left|\displaystyle\int_{-a}^{a}f\right|\leqslant\displaystyle\int_{-a}^{a}|f|$ : proposition 3 vraie.
- Si $f\geqslant 0$, la positivité de l'intégrale donne $\displaystyle\int_{-a}^{a}f\geqslant 0$ : proposition 4 vraie.
- Pour une fonction impaire non nulle, on a $\displaystyle\int_{-a}^{a}f=0$ tandis que $2\displaystyle\int_0^a f$ n'est pas nécessairement nul (par exemple $f(x)=x$ sur $[-1\,;\,1]$ : $\int_{-1}^{1}x=0$ mais $2\int_0^1 x=1$). Proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Parité", "Valeur absolue", "Positivité", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Suite d'intégrales avec exponentielle",
      statement: r`Pour tout entier naturel $n$, on pose
$$K_n=\int_0^1 x^{n}\mathrm{e}^{-x}\,\mathrm{d}x.$$
Ainsi $K_0=\displaystyle\int_0^1\mathrm{e}^{-x}\,\mathrm{d}x=1-\mathrm{e}^{-1}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que pour tout entier naturel $n$, $0\leqslant K_n\leqslant \dfrac{1}{n+1}$. En déduire la limite de la suite $(K_n)$ et donner cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout réel $x\in[0\,;\,1]$ et tout entier $n\geqslant 0$, on a $x^{n}\geqslant 0$ et $\mathrm{e}^{-x}>0$, donc $x^{n}\mathrm{e}^{-x}\geqslant 0$. De plus, pour $x\in[0\,;\,1]$, on a $\mathrm{e}^{-x}\leqslant \mathrm{e}^{0}=1$, donc
$$0\leqslant x^{n}\mathrm{e}^{-x}\leqslant x^{n}.$$
En intégrant sur $[0\,;\,1]$ :
$$0\leqslant K_n\leqslant \int_0^1 x^{n}\,\mathrm{d}x=\left[\frac{x^{n+1}}{n+1}\right]_0^1=\frac{1}{n+1}.$$
Comme $\displaystyle\lim_{n\to+\infty}\frac{1}{n+1}=0$, le théorème des gendarmes donne
$$\lim_{n\to+\infty}K_n=0.$$
La limite demandée est $0$.`,
          skills: ["Encadrement", "Théorème des gendarmes", "Suite d'intégrales"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`À l'aide d'une intégration par parties, montrer que pour tout entier $n\geqslant 1$,
$$K_n=nK_{n-1}-\mathrm{e}^{-1}.$$
En déduire la valeur exacte de $K_1$.`,
          answer: { type: "numeric", value: 1 - 2 * Math.exp(-1) },
          points: 2,
          solution: r`Soit $n\geqslant 1$. Posons $u(x)=x^{n}$ et $v(x)=-\mathrm{e}^{-x}$ : alors $u'(x)=nx^{n-1}$ et $v'(x)=\mathrm{e}^{-x}$. La formule d'intégration par parties donne
$$K_n=\bigl[-x^{n}\mathrm{e}^{-x}\bigr]_0^1-\int_0^1 nx^{n-1}\bigl(-\mathrm{e}^{-x}\bigr)\,\mathrm{d}x.$$
Or $\bigl[-x^{n}\mathrm{e}^{-x}\bigr]_0^1=-\mathrm{e}^{-1}-0=-\mathrm{e}^{-1}$, et
$$\int_0^1 nx^{n-1}\mathrm{e}^{-x}\,\mathrm{d}x=nK_{n-1}.$$
Ainsi,
$$K_n=-\mathrm{e}^{-1}+nK_{n-1}=nK_{n-1}-\mathrm{e}^{-1}.$$
Pour $n=1$, en utilisant $K_0=1-\mathrm{e}^{-1}$ :
$$K_1=1\times K_0-\mathrm{e}^{-1}=1-\mathrm{e}^{-1}-\mathrm{e}^{-1}=1-2\mathrm{e}^{-1}.$$
La valeur exacte demandée est
$$K_1=1-\frac{2}{\mathrm{e}}\approx 0{,}264.$$`,
          skills: ["Intégration par parties", "Relation de récurrence", "Exponentielle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la valeur exacte de $K_2$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$K_2=2-\dfrac{5}{\mathrm{e}}$`,
            r`$K_2=2-\dfrac{3}{\mathrm{e}}$`,
            r`$K_2=1-\dfrac{2}{\mathrm{e}}$`,
            r`$K_2=2-\dfrac{4}{\mathrm{e}}$`,
            r`$K_2=1-\dfrac{3}{\mathrm{e}}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`En appliquant la relation $K_n=nK_{n-1}-\mathrm{e}^{-1}$ pour $n=2$ :
$$K_2=2K_1-\mathrm{e}^{-1}=2\left(1-2\mathrm{e}^{-1}\right)-\mathrm{e}^{-1}=2-4\mathrm{e}^{-1}-\mathrm{e}^{-1}=2-5\mathrm{e}^{-1}.$$
Ainsi
$$K_2=2-\frac{5}{\mathrm{e}}\approx 0{,}161.$$
La bonne réponse est la première proposition (indice 0). On vérifie la cohérence avec l'encadrement de la question 1 : $0\leqslant K_2\leqslant\dfrac13\approx 0{,}333$, ce qui est bien le cas.`,
          skills: ["Relation de récurrence", "Exponentielle", "QCM"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Aire entre le logarithme et sa tangente",
      statement: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\ln x$. On note $\mathcal{C}_f$ sa courbe représentative et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $1$. On admet que pour tout réel $x>0$, $\ln x\leqslant x-1$, avec égalité seulement en $x=1$. On considère le domaine $\mathcal{D}$ délimité par $\mathcal{C}_f$, la droite $T$ et les droites d'équation $x=\dfrac12$ et $x=1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}_f$ au point d'abscisse $1$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$y=x-1$`,
            r`$y=x$`,
            r`$y=x+1$`,
            r`$y=-x+1$`,
            r`$y=x-2$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La fonction $f(x)=\ln x$ est dérivable sur $]0\,;\,+\infty[$ et $f'(x)=\dfrac1x$. Le coefficient directeur de la tangente en $x=1$ est donc
$$f'(1)=\frac11=1.$$
Le point de contact a pour coordonnées $(1\,;\,f(1))=(1\,;\,0)$. La tangente $T$ a donc pour équation
$$y=f'(1)(x-1)+f(1)=1\times(x-1)+0=x-1.$$
La bonne réponse est $y=x-1$ (indice 0). On retrouve l'inégalité $\ln x\leqslant x-1$ : la courbe est située sous sa tangente en $x=1$, ce qui traduit la concavité de $\ln$.`,
          skills: ["Tangente", "Logarithme", "Dérivation", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que, pour tout $x\in\left[\dfrac12\,;\,1\right]$, on a $\ln x\leqslant x-1$, puis calculer l'aire $\mathcal{A}$ du domaine $\mathcal{D}$ en unités d'aire.`,
          answer: { type: "numeric", value: 3 / 8 - Math.log(2) / 2 },
          points: 2,
          solution: r`Sur $\left[\dfrac12\,;\,1\right]$, on a $\ln x\leqslant x-1$ d'après l'inégalité admise (la courbe est sous la tangente $T$). L'aire du domaine $\mathcal{D}$, comprise entre la droite $T$ (au-dessus) et la courbe $\mathcal{C}_f$ (en dessous), vaut donc
$$\mathcal{A}=\int_{1/2}^{1}\bigl((x-1)-\ln x\bigr)\,\mathrm{d}x.$$
Calculons les deux intégrales séparément. D'une part,
$$\int_{1/2}^{1}(x-1)\,\mathrm{d}x=\left[\frac{x^{2}}{2}-x\right]_{1/2}^{1}=\left(\frac12-1\right)-\left(\frac18-\frac12\right)=-\frac12+\frac38=-\frac18.$$
D'autre part, une primitive de $\ln x$ est $x\ln x-x$, donc
$$\int_{1/2}^{1}\ln x\,\mathrm{d}x=\bigl[x\ln x-x\bigr]_{1/2}^{1}=(0-1)-\left(\frac12\ln\frac12-\frac12\right)=-1+\frac12\ln 2+\frac12=-\frac12+\frac12\ln 2,$$
car $\ln\dfrac12=-\ln 2$. Ainsi
$$\mathcal{A}=-\frac18-\left(-\frac12+\frac12\ln 2\right)=\frac38-\frac12\ln 2.$$
L'aire demandée est donc
$$\mathcal{A}=\frac38-\frac{\ln 2}{2}\approx 0{,}0284\ \text{u.a.}$$`,
          skills: ["Aire entre deux courbes", "Primitive de ln", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $x\in\left[\dfrac12\,;\,1\right]$, $\ln x\leqslant x-1$.`,
            r`$\mathcal{A}=\dfrac38-\dfrac{\ln 2}{2}$.`,
            r`$\mathcal{A}\approx 0{,}028$.`,
            r`$\mathcal{A}>\dfrac{1}{10}$.`,
            r`La valeur moyenne de $x\mapsto x-1-\ln x$ sur $\left[\dfrac12\,;\,1\right]$ est égale à $2\mathcal{A}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.5,
          solution: r`- L'inégalité $\ln x\leqslant x-1$ sur $\left[\dfrac12\,;\,1\right]$ est celle utilisée à la question 2 : proposition 1 vraie.
- Le calcul de la question 2 donne $\mathcal{A}=\dfrac38-\dfrac{\ln 2}{2}$ : proposition 2 vraie.
- Numériquement, $\dfrac38=0{,}375$ et $\dfrac{\ln 2}{2}\approx 0{,}3466$, donc $\mathcal{A}\approx 0{,}0284$, soit environ $0{,}028$ : proposition 3 vraie.
- Comme $0{,}0284<\dfrac{1}{10}=0{,}1$, la proposition 4 est fausse.
- L'intervalle $\left[\dfrac12\,;\,1\right]$ a pour longueur $1-\dfrac12=\dfrac12$. La valeur moyenne de $g(x)=x-1-\ln x$ sur cet intervalle est donc
$$m=\frac{1}{1/2}\int_{1/2}^{1}g(x)\,\mathrm{d}x=2\mathcal{A}.$$
Proposition 5 vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Aire", "Valeur moyenne", "Encadrement numérique", "Multi"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Défi : suite d'intégrales algébriques",
      statement: r`Pour tout entier naturel $n$, on pose
$$J_n=\int_0^1\bigl(1-x^{2}\bigr)^{n}\,\mathrm{d}x.$$
Ainsi $J_0=\displaystyle\int_0^1 1\,\mathrm{d}x=1$. L'objectif est de calculer les premiers termes de cette suite, d'établir une relation de récurrence, puis d'étudier sa limite.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $J_1=\displaystyle\int_0^1(1-x^{2})\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.25,
          solution: r`Par linéarité de l'intégrale,
$$J_1=\int_0^1(1-x^{2})\,\mathrm{d}x=\left[x-\frac{x^{3}}{3}\right]_0^1=\left(1-\frac13\right)-0=\frac23.$$
Ainsi
$$J_1=\frac23.$$
On peut vérifier que $1-x^{2}\geqslant 0$ sur $[0\,;\,1]$, donc $J_1$ est bien l'aire sous la parabole $y=1-x^{2}$ sur $[0\,;\,1]$.`,
          skills: ["Intégrale définie", "Primitive", "Calcul exact"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier $n\geqslant 1$,
$$J_n=\frac{2n}{2n+1}\,J_{n-1}.$$
En déduire la valeur exacte de $J_2$.`,
          answer: { type: "numeric", value: 8 / 15 },
          points: 1.25,
          solution: r`Soit $n\geqslant 1$. Écrivons $J_n=\displaystyle\int_0^1 1\times(1-x^{2})^{n}\,\mathrm{d}x$ et intégrons par parties avec $u(x)=(1-x^{2})^{n}$ et $v(x)=x$. Alors
$$u'(x)=n(1-x^{2})^{n-1}\times(-2x)=-2nx(1-x^{2})^{n-1},\qquad v'(x)=1.$$
Ainsi,
$$J_n=\bigl[x(1-x^{2})^{n}\bigr]_0^1-\int_0^1(-2nx)(1-x^{2})^{n-1}\,x\,\mathrm{d}x.$$
Le terme tout intégré est nul : en $x=1$, $(1-1)^{n}=0$ (car $n\geqslant 1$) et en $x=0$, $x=0$. Donc
$$J_n=2n\int_0^1 x^{2}(1-x^{2})^{n-1}\,\mathrm{d}x.$$
Or $x^{2}=1-(1-x^{2})$, d'où
$$J_n=2n\int_0^1\bigl[(1-x^{2})^{n-1}-(1-x^{2})^{n}\bigr]\,\mathrm{d}x=2n\bigl(J_{n-1}-J_n\bigr).$$
On en déduit
$$J_n+2nJ_n=2nJ_{n-1}\iff (2n+1)J_n=2nJ_{n-1}\iff J_n=\frac{2n}{2n+1}J_{n-1}.$$
Pour $n=2$,
$$J_2=\frac{4}{5}J_1=\frac45\times\frac23=\frac{8}{15}.$$
La valeur exacte de $J_2$ est donc
$$J_2=\frac{8}{15}.$$`,
          skills: ["Intégration par parties", "Relation de récurrence", "Astuce algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la valeur exacte de $J_3$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$\dfrac{16}{35}$`,
            r`$\dfrac{8}{21}$`,
            r`$\dfrac{32}{35}$`,
            r`$\dfrac{16}{21}$`,
            r`$\dfrac{4}{9}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`En appliquant la relation $J_n=\dfrac{2n}{2n+1}J_{n-1}$ pour $n=3$ :
$$J_3=\frac{6}{7}J_2=\frac67\times\frac{8}{15}=\frac{48}{105}=\frac{16}{35}.$$
La bonne réponse est $\dfrac{16}{35}$ (indice 0).

On vérifie la cohérence : la suite $(J_n)$ est décroissante (car $0\leqslant 1-x^{2}\leqslant 1$ sur $[0\,;\,1]$, donc $(1-x^{2})^{n}\leqslant(1-x^{2})^{n-1}$), et $J_3=\dfrac{16}{35}\approx 0{,}457<J_2\approx 0{,}533<J_1\approx 0{,}667<J_0=1$.`,
          skills: ["Relation de récurrence", "Calcul de termes", "QCM"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Question pour aller plus loin. Montrer que pour tout entier $n\geqslant 1$, on a $J_n\leqslant n^{-1/3}+\mathrm{e}^{-n^{1/3}}$ (on pourra couper l'intégrale en $n^{-1/3}$ et utiliser l'inégalité $1-u\leqslant \mathrm{e}^{-u}$ pour $u\geqslant 0$). En déduire la limite de la suite $(J_n)$ et donner cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.25,
          solution: r`Soit $n\geqslant 1$ et posons $a_n=n^{-1/3}\in\,]0\,;\,1]$. Comme $0\leqslant (1-x^{2})^{n}\leqslant 1$ sur $[0\,;\,1]$, on peut écrire
$$J_n=\int_0^{a_n}(1-x^{2})^{n}\,\mathrm{d}x+\int_{a_n}^{1}(1-x^{2})^{n}\,\mathrm{d}x.$$
Pour le premier morceau, l'intégrande est majorée par $1$, donc
$$\int_0^{a_n}(1-x^{2})^{n}\,\mathrm{d}x\leqslant a_n=n^{-1/3}.$$
Pour le second, si $x\geqslant a_n$, alors $x^{2}\geqslant a_n^{2}=n^{-2/3}$. Comme $u\mapsto(1-u)^{n}$ est croissante sur $[0\,;\,1]$ (pour $u\in[0\,;\,1]$), on a
$$(1-x^{2})^{n}\leqslant\bigl(1-n^{-2/3}\bigr)^{n}.$$
Or, pour tout $u\in[0\,;\,1]$, $1-u\leqslant \mathrm{e}^{-u}$ (inégalité classique sur l'exponentielle). Avec $u=n^{-2/3}$ :
$$\bigl(1-n^{-2/3}\bigr)^{n}\leqslant \bigl(\mathrm{e}^{-n^{-2/3}}\bigr)^{n}=\mathrm{e}^{-n\times n^{-2/3}}=\mathrm{e}^{-n^{1/3}}.$$
Le second morceau est donc majoré par la longueur de l'intervalle, $1-a_n\leqslant 1$, multipliée par $\mathrm{e}^{-n^{1/3}}$ :
$$\int_{a_n}^{1}(1-x^{2})^{n}\,\mathrm{d}x\leqslant \mathrm{e}^{-n^{1/3}}.$$
En ajoutant les deux majorations,
$$0\leqslant J_n\leqslant n^{-1/3}+\mathrm{e}^{-n^{1/3}}.$$
Quand $n\to+\infty$, on a $n^{-1/3}\to 0$ et $n^{1/3}\to+\infty$, donc $\mathrm{e}^{-n^{1/3}}\to 0$. Par le théorème des gendarmes,
$$\lim_{n\to+\infty}J_n=0.$$
La limite demandée est donc $0$.`,
          skills: ["Majoration", "Découpage d'intégrale", "Théorème des gendarmes", "Limite"],
        },
      ],
    },
  ],
};

export default exam;
