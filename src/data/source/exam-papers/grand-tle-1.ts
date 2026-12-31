import type { Exam } from "../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Terminale spé n°1.
 * Quatre exercices : suite homographique et suite auxiliaire géométrique,
 * continuité et dichotomie, convexité et inégalité polynomiale, logarithme
 * et étude de ln(x)/x.
 */
export const grandTle1: Exam = {
  id: "grand-tle-1",
  levelId: "terminale",
  title: "Devoir type LLG / Henry-IV — Terminale spé n°1",
  kind: "grand",
  durationMin: 180,
  description:
    "Quatre exercices et seize questions notées séparément, type grands lycées (LLG, Henry-IV) : suite homographique et suite auxiliaire géométrique, continuité et dichotomie, convexité et inégalité polynomiale, logarithme et étude de ln(x)/x. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Suites",
    "Continuité",
    "Convexité",
    "Logarithme",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Suite homographique
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Suite homographique et suite auxiliaire",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}\setminus\{5\}$ par
$$f(x)=\frac{x+3}{5-x}.$$
La suite $(u_n)$ est définie par $u_0=0$ et, pour tout entier naturel $n$, par
$$u_{n+1}=f(u_n)=\frac{u_n+3}{5-u_n}.$$
On note $\mathcal{C}$ la courbe représentative de $f$ dans un repère orthonormé. L'objectif de l'exercice est d'étudier la suite $(u_n)$ en la reliant à une suite géométrique, puis d'en déduire son expression explicite et son comportement.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer les deux points fixes de $f$, c'est-à-dire les réels $x$ tels que $f(x)=x$. On note $\alpha$ le plus petit d'entre eux et $\beta$ le plus grand. Montrer que $\alpha=1$ et donner la valeur exacte de $\beta$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1,
          solution: r`Soit $x$ un réel distinct de $5$. Alors
$$f(x)=x\iff \frac{x+3}{5-x}=x\iff x+3=x(5-x)\iff x+3=5x-x^2\iff x^2-4x+3=0.$$
Le trinôme $x^2-4x+3$ se factorise en $(x-1)(x-3)$ : en effet, la somme des racines vaut $4$ et leur produit vaut $3$. Ainsi,
$$f(x)=x\iff (x-1)(x-3)=0\iff x=1\ \text{ou}\ x=3.$$
Les deux valeurs $1$ et $3$ sont bien différentes de $5$, donc sont bien dans le domaine de définition de $f$. On vérifie facilement : $f(1)=\dfrac{1+3}{5-1}=\dfrac44=1$ et $f(3)=\dfrac{3+3}{5-3}=\dfrac62=3$.

Les deux points fixes de $f$ sont donc $1$ et $3$. Comme $\alpha$ est le plus petit, on a $\alpha=1$, et le plus grand est
$$\beta=3.$$`,
          skills: ["Suites", "Point fixe", "Équation rationnelle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout entier naturel $n$, on pose $v_n=\dfrac{u_n-1}{u_n-3}$. Montrer que la suite $(v_n)$ est géométrique et préciser son premier terme $v_0$. Quelle est la valeur exacte de sa raison $q$ ?`,
          answer: { type: "numeric", value: 0.5 },
          points: 1.25,
          solution: r`Commençons par justifier que la suite $(v_n)$ est bien définie, c'est-à-dire que $u_n\neq 3$ pour tout entier naturel $n$. Montrons par récurrence que $0\leqslant u_n<1$. Pour $n=0$, on a bien $u_0=0\in[0\,;\,1[$. Supposons que $0\leqslant u_n<1$ pour un certain entier $n$. La fonction $f$ est dérivable sur $]-\infty\,;\,5[$ et, pour tout $x<5$,
$$f'(x)=\frac{(5-x)-(x+3)(-1)}{(5-x)^2}=\frac{8}{(5-x)^2}>0.$$
La fonction $f$ est donc strictement croissante sur $]-\infty\,;\,5[$, intervalle qui contient $0$ et $u_n$ (car $u_n<1<5$). Par conséquent,
$$f(0)\leqslant f(u_n)<f(1),\qquad\text{c'est-à-dire}\qquad 0\leqslant u_{n+1}<1.$$
La propriété est donc héréditaire : pour tout $n$, $0\leqslant u_n<1$, en particulier $u_n\neq 3$ et $u_n\neq 5$. La suite $(v_n)$ est donc bien définie pour tout $n$.

Calculons maintenant $v_{n+1}$ en fonction de $v_n$. D'une part,
$$u_{n+1}-1=\frac{u_n+3}{5-u_n}-1=\frac{u_n+3-(5-u_n)}{5-u_n}=\frac{2u_n-2}{5-u_n}=\frac{2(u_n-1)}{5-u_n}.$$
D'autre part,
$$u_{n+1}-3=\frac{u_n+3}{5-u_n}-3=\frac{u_n+3-3(5-u_n)}{5-u_n}=\frac{4u_n-12}{5-u_n}=\frac{4(u_n-3)}{5-u_n}.$$
En divisant membre à membre (les dénominateurs $u_{n+1}-3$ et $5-u_n$ sont non nuls), on obtient
$$v_{n+1}=\frac{u_{n+1}-1}{u_{n+1}-3}=\frac{\dfrac{2(u_n-1)}{5-u_n}}{\dfrac{4(u_n-3)}{5-u_n}}=\frac{2(u_n-1)}{4(u_n-3)}=\frac12\cdot\frac{u_n-1}{u_n-3}=\frac12\,v_n.$$
La suite $(v_n)$ est donc géométrique. Son premier terme est
$$v_0=\frac{u_0-1}{u_0-3}=\frac{0-1}{0-3}=\frac13,$$
et sa raison est
$$q=\frac12.$$`,
          skills: ["Suites", "Suite géométrique", "Suite auxiliaire", "Récurrence"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que pour tout entier naturel $n$, $u_n=\dfrac{3v_n-1}{v_n-1}$, puis en déduire l'expression explicite de $u_n$ en fonction de $n$. (On pourra admettre que la suite $(v_n)$ est géométrique de premier terme $\dfrac13$ et de raison $\dfrac12$ ; on écrira la variable $n$ dans la réponse.)`,
          answer: {
            type: "expression",
            expected: "3*(2^n-1)/(3*2^n-1)",
            variable: "n",
          },
          points: 1.5,
          solution: r`Pour tout entier naturel $n$, on a $v_n=\dfrac{u_n-1}{u_n-3}$. Comme $u_n\neq 3$, on peut multiplier par $u_n-3$ :
$$v_n(u_n-3)=u_n-1\iff u_nv_n-3v_n=u_n-1\iff u_n(v_n-1)=3v_n-1.$$
Or $v_n=\dfrac13\left(\dfrac12\right)^n>0$, donc $v_n\neq 1$ et l'on peut diviser par $v_n-1$ :
$$u_n=\frac{3v_n-1}{v_n-1}.$$

La suite $(v_n)$ étant géométrique de premier terme $v_0=\dfrac13$ et de raison $q=\dfrac12$, on a, pour tout entier naturel $n$,
$$v_n=v_0\,q^n=\frac13\left(\frac12\right)^n=\frac{1}{3\cdot 2^n}.$$
En reportant dans l'expression de $u_n$ :
$$u_n=\frac{3\cdot\dfrac{1}{3\cdot 2^n}-1}{\dfrac{1}{3\cdot 2^n}-1}=\frac{\dfrac{1}{2^n}-1}{\dfrac{1}{3\cdot 2^n}-1}.$$
En multipliant le numérateur et le dénominateur par $3\cdot 2^n$ (qui est non nul), il vient
$$u_n=\frac{3-3\cdot 2^n}{1-3\cdot 2^n}=\frac{3\cdot 2^n-3}{3\cdot 2^n-1}=\frac{3(2^n-1)}{3\cdot 2^n-1}.$$
Ainsi, pour tout entier naturel $n$,
$$u_n=\frac{3(2^n-1)}{3\cdot 2^n-1}.$$
On vérifie sur les premiers termes : $u_0=\dfrac{3(1-1)}{3-1}=0$, $u_1=\dfrac{3(2-1)}{6-1}=\dfrac35$, $u_2=\dfrac{3(4-1)}{12-1}=\dfrac9{11}$, ce qui correspond bien aux calculs directs $u_1=\dfrac{0+3}{5-0}=\dfrac35$ et $u_2=\dfrac{\frac35+3}{5-\frac35}=\dfrac{\frac{18}{5}}{\frac{22}{5}}=\dfrac9{11}$.`,
          skills: ["Suites", "Expression du terme général", "Suite géométrique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`À l'aide de l'expression de $u_n$ obtenue à la question précédente (que l'on pourra admettre), étudier la monotonie de la suite $(u_n)$ et déterminer sa limite. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La suite $(u_n)$ est strictement croissante.`,
            r`La suite $(u_n)$ converge vers $1$.`,
            r`La suite $(u_n)$ est majorée par $1$.`,
            r`La suite $(u_n)$ converge vers $3$.`,
            r`Pour tout entier naturel $n$, $u_n>1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.25,
          solution: r`Pour tout entier naturel $n$, transformons l'expression de $u_n$ :
$$u_n=\frac{3\cdot 2^n-3}{3\cdot 2^n-1}=\frac{(3\cdot 2^n-1)-2}{3\cdot 2^n-1}=1-\frac{2}{3\cdot 2^n-1}.$$
Comme $2^n\geqslant 1$ pour tout $n\geqslant 0$, on a $3\cdot 2^n-1\geqslant 2>0$, donc $\dfrac{2}{3\cdot 2^n-1}>0$ et
$$u_n=1-\frac{2}{3\cdot 2^n-1}<1.$$
Ainsi, tous les termes de la suite sont strictement inférieurs à $1$ : la suite $(u_n)$ est majorée par $1$.

Étudions la monotonie. Pour tout entier naturel $n$,
$$u_{n+1}-u_n=\left(1-\frac{2}{3\cdot 2^{n+1}-1}\right)-\left(1-\frac{2}{3\cdot 2^n-1}\right)=2\left(\frac{1}{3\cdot 2^n-1}-\frac{1}{3\cdot 2^{n+1}-1}\right).$$
Or $3\cdot 2^{n+1}-1>3\cdot 2^n-1>0$, donc $\dfrac{1}{3\cdot 2^n-1}>\dfrac{1}{3\cdot 2^{n+1}-1}$ et $u_{n+1}-u_n>0$. La suite $(u_n)$ est donc strictement croissante.

La suite $(u_n)$ est croissante et majorée par $1$ : d'après le théorème de convergence monotone, elle converge vers un réel $\ell\leqslant 1$. Comme $2^n\xrightarrow[n\to+\infty]{}+\infty$, on a $3\cdot 2^n-1\xrightarrow[n\to+\infty]{}+\infty$, donc $\dfrac{2}{3\cdot 2^n-1}\xrightarrow[n\to+\infty]{}0$ et
$$\lim_{n\to+\infty}u_n=1.$$
On pouvait aussi remarquer que $v_n\xrightarrow[n\to+\infty]{}0$ et utiliser $u_n=\dfrac{3v_n-1}{v_n-1}$.

Bilan des propositions :
- la suite $(u_n)$ est strictement croissante : vraie ;
- elle converge vers $1$ : vraie ;
- elle est majorée par $1$ : vraie ;
- elle converge vers $3$ : fausse, sa limite est $1$ ;
- pour tout $n$, $u_n>1$ : fausse, on a au contraire $u_n<1$ pour tout $n$.

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Suites", "Monotonie", "Limite", "Convergence monotone"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — Continuité, TVI et dichotomie
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Continuité, TVI et dichotomie",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=x^3+x-1.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. On s'intéresse à l'équation $f(x)=0$ et à la méthode de dichotomie.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est strictement croissante sur $\mathbb{R}$ et que l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $\mathbb{R}$. Calculer les valeurs exactes de $f\left(\dfrac23\right)$ et de $f\left(\dfrac34\right)$, puis en déduire que $\dfrac23<\alpha<\dfrac34$. Donner la valeur exacte de $f\left(\dfrac23\right)$.`,
          answer: { type: "numeric", value: -1 / 27 },
          points: 1,
          solution: r`La fonction $f$ est une fonction polynôme, donc dérivable sur $\mathbb{R}$, et
$$f'(x)=3x^2+1.$$
Pour tout réel $x$, $3x^2\geqslant 0$, donc $f'(x)\geqslant 1>0$. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$.

La fonction $f$ est continue sur $\mathbb{R}$ (car dérivable) et strictement croissante. De plus, $f(0)=-1<0$ et $f(1)=1+1-1=1>0$. Comme $0$ est compris entre $f(0)$ et $f(1)$, le théorème des valeurs intermédiaires assure l'existence d'une solution $\alpha$ à l'équation $f(x)=0$ dans $]0\,;\,1[$. L'unicité résulte de la stricte monotonie : si $x<\alpha$, alors $f(x)<f(\alpha)=0$, et si $x>\alpha$, alors $f(x)>f(\alpha)=0$ ; ainsi $\alpha$ est la seule solution de $f(x)=0$ dans $\mathbb{R}$.

Calculons les deux valeurs demandées :
$$f\left(\frac23\right)=\left(\frac23\right)^3+\frac23-1=\frac{8}{27}+\frac{18}{27}-\frac{27}{27}=-\frac{1}{27}<0.$$
$$f\left(\frac34\right)=\left(\frac34\right)^3+\frac34-1=\frac{27}{64}+\frac{48}{64}-\frac{64}{64}=\frac{11}{64}>0.$$
Comme $f$ est strictement croissante, l'ordre des images est le même que l'ordre des antécédents. Or $f\left(\dfrac23\right)<0=f(\alpha)<f\left(\dfrac34\right)$, donc
$$\frac23<\alpha<\frac34.$$
La valeur exacte demandée est
$$f\left(\frac23\right)=-\frac{1}{27}.$$`,
          skills: ["Continuité", "TVI", "Strictement croissante", "Valeur exacte"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On définit les suites $(a_k)$ et $(b_k)$ par $a_0=0$, $b_0=1$ et, pour tout entier $k\geqslant 0$, en posant $m_k=\dfrac{a_k+b_k}{2}$ :
$$a_{k+1}=\begin{cases}m_k & \text{si } f(m_k)<0,\\ a_k & \text{sinon,}\end{cases}\qquad b_{k+1}=\begin{cases}m_k & \text{si } f(m_k)\geqslant 0,\\ b_k & \text{sinon.}\end{cases}$$
Calculer $m_0$, $m_1$, $m_2$ et $m_3$, puis déterminer la valeur exacte de $b_4$.`,
          options: [
            r`$\dfrac58$`,
            r`$\dfrac{11}{16}$`,
            r`$\dfrac34$`,
            r`$\dfrac{21}{32}$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.25,
          solution: r`On déroule l'algorithme de dichotomie pas à pas, en utilisant le signe de $f(m_k)$.

- Étape $k=0$ : $a_0=0$, $b_0=1$, donc $m_0=\dfrac{0+1}{2}=\dfrac12$. Or
$$f\left(\frac12\right)=\frac18+\frac12-1=\frac18+\frac48-\frac88=-\frac38<0.$$
Ainsi $a_1=m_0=\dfrac12$ et $b_1=b_0=1$.

- Étape $k=1$ : $m_1=\dfrac{\frac12+1}{2}=\dfrac34$. Or $f\left(\dfrac34\right)=\dfrac{11}{64}>0$ (calcul de la question 1). Ainsi $b_2=m_1=\dfrac34$ et $a_2=a_1=\dfrac12$.

- Étape $k=2$ : $m_2=\dfrac{\frac12+\frac34}{2}=\dfrac{5}{8}$. Or
$$f\left(\frac58\right)=\left(\frac58\right)^3+\frac58-1=\frac{125}{512}+\frac{320}{512}-\frac{512}{512}=-\frac{67}{512}<0.$$
Ainsi $a_3=m_2=\dfrac58$ et $b_3=b_2=\dfrac34$.

- Étape $k=3$ : $m_3=\dfrac{\frac58+\frac34}{2}=\dfrac{11}{16}$. Or
$$f\left(\frac{11}{16}\right)=\left(\frac{11}{16}\right)^3+\frac{11}{16}-1=\frac{1331}{4096}+\frac{2816}{4096}-\frac{4096}{4096}=\frac{51}{4096}>0.$$
Ainsi $b_4=m_3=\dfrac{11}{16}$ et $a_4=a_3=\dfrac58$.

On a donc $b_4=\dfrac{11}{16}$. La bonne réponse est la deuxième proposition. On vérifie la cohérence : $\dfrac58=\dfrac{10}{16}<\alpha<\dfrac{11}{16}$, puisque $\alpha\approx 0{,}682$, et l'amplitude de l'encadrement vaut $\dfrac{11}{16}-\dfrac58=\dfrac{1}{16}$.`,
          skills: ["Dichotomie", "Algorithme", "TVI", "Encadrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On souhaite obtenir, par la méthode de dichotomie en partant de l'intervalle $[0\,;\,1]$, un encadrement de $\alpha$ d'amplitude inférieure ou égale à $10^{-3}$. Quel est le nombre minimal d'itérations nécessaires ?`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.25,
          solution: r`À chaque itération de la méthode de dichotomie, l'amplitude de l'intervalle contenant $\alpha$ est divisée par $2$. L'intervalle de départ $[0\,;\,1]$ est d'amplitude $1$, donc après $n$ itérations, l'encadrement obtenu a une amplitude égale à
$$\frac{1}{2^n}.$$
On cherche le plus petit entier naturel $n$ tel que
$$\frac{1}{2^n}\leqslant 10^{-3}\iff 2^n\geqslant 1000.$$
Or $2^9=512<1000$ et $2^{10}=1024\geqslant 1000$. On peut aussi passer par les logarithmes : comme la fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$,
$$2^n\geqslant 1000\iff n\ln 2\geqslant \ln 1000\iff n\geqslant \frac{\ln 1000}{\ln 2}.$$
Or $\dfrac{\ln 1000}{\ln 2}=\dfrac{3\ln 10}{\ln 2}\approx 9{,}97$. Le plus petit entier $n$ convenant est donc
$$n=10.$$
Après $10$ itérations, l'amplitude vaut $\dfrac{1}{1024}<10^{-3}$, alors qu'après $9$ itérations elle vaut encore $\dfrac{1}{512}>10^{-3}$.`,
          skills: ["Dichotomie", "Encadrement", "Logarithme", "Comparaison"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant l'encadrement $\dfrac23<\alpha<\dfrac34$ et la stricte croissance de $f$, déterminer la valeur de $\alpha$ arrondie à $10^{-1}$ (c'est-à-dire à une décimale).`,
          answer: { type: "numeric", value: 0.7 },
          points: 1.5,
          solution: r`Pour arrondir $\alpha$ à $10^{-1}$, il faut comparer $\alpha$ à $0{,}65$ et à $0{,}7$. L'encadrement $\dfrac23<\alpha<\dfrac34$ donne déjà $\alpha>\dfrac23$. Or $\dfrac23=0{,}666\ldots>0{,}65$, donc
$$\alpha>0{,}65.$$
Reste à comparer $\alpha$ à $0{,}7$. Calculons $f(0{,}7)$ :
$$f\left(\frac{7}{10}\right)=\left(\frac{7}{10}\right)^3+\frac{7}{10}-1=\frac{343}{1000}+\frac{700}{1000}-\frac{1000}{1000}=\frac{43}{1000}>0.$$
Or $f(\alpha)=0$, donc $f(\alpha)<f(0{,}7)$. Comme $f$ est strictement croissante sur $\mathbb{R}$, on en déduit
$$\alpha<0{,}7.$$
Ainsi,
$$0{,}65<\frac23<\alpha<0{,}7.$$
Le réel $\alpha$ est donc compris entre $0{,}65$ et $0{,}7$ (bornes exclues) : sa valeur arrondie à $10^{-1}$ est
$$\alpha\approx 0{,}7.$$
On peut vérifier que $\alpha\approx 0{,}6823$, ce qui confirme l'arrondi.`,
          skills: ["TVI", "Encadrement", "Arrondi", "Monotonie"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Convexité et inégalités
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Convexité, point d'inflexion et inégalité",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=x^3-3x^2+2.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. L'objectif de l'exercice est d'étudier la convexité de $f$ et d'en déduire une inégalité faisant intervenir sa tangente au point d'inflexion.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3x^2-6x" },
          points: 1,
          solution: r`La fonction $f$ est une fonction polynôme : elle est donc dérivable sur $\mathbb{R}$. Pour tout réel $x$, en dérivant terme à terme ($x^3$ donne $3x^2$, $-3x^2$ donne $-6x$ et la constante $2$ donne $0$), on obtient
$$f'(x)=3x^2-6x.$$
On peut aussi écrire $f'(x)=3x(x-2)$, forme qui sera utile pour l'étude du sens de variation. L'expression demandée est donc
$$f'(x)=3x^2-6x.$$`,
          skills: ["Dérivation", "Fonction polynôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $f''(x)$, étudier son signe et en déduire la convexité de $f$ sur $\mathbb{R}$. Préciser les coordonnées du point d'inflexion $I$ de $\mathcal{C}$ et donner la valeur exacte de son abscisse.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1,
          solution: r`La fonction $f'$ est dérivable sur $\mathbb{R}$ comme fonction polynôme, et pour tout réel $x$,
$$f''(x)=6x-6=6(x-1).$$
Le signe de $f''(x)$ est donc celui de $x-1$ :
- si $x<1$, alors $f''(x)<0$ ;
- si $x>1$, alors $f''(x)>0$ ;
- si $x=1$, alors $f''(x)=0$.

D'après le lien entre signe de la dérivée seconde et convexité, $f$ est strictement concave sur $]-\infty\,;\,1]$ et strictement convexe sur $[1\,;\,+\infty[$.

En $x=1$, la dérivée seconde s'annule en changeant de signe : la courbe $\mathcal{C}$ admet donc un point d'inflexion $I$. Son abscisse est $1$ et son ordonnée vaut
$$f(1)=1^3-3\times 1^2+2=1-3+2=0.$$
Ainsi, $I(1\,;\,0)$. L'abscisse du point d'inflexion est donc
$$x_I=1.$$`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d'inflexion $I(1\,;\,0)$. Donner l'expression développée et réduite de l'ordonnée de $T$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-3x+3" },
          points: 1.25,
          solution: r`Le coefficient directeur de la tangente à $\mathcal{C}$ au point d'abscisse $1$ est $f'(1)$. Or, d'après la question 1,
$$f'(1)=3\times 1^2-6\times 1=3-6=-3.$$
La tangente $T$ passe par le point $I(1\,;\,0)$ et a pour coefficient directeur $-3$. Son équation réduite est donc
$$y=f'(1)(x-1)+f(1)=-3(x-1)+0=-3x+3.$$
L'expression demandée est ainsi
$$y=-3x+3.$$`,
          skills: ["Tangente", "Dérivation", "Équation de droite"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Montrer que, pour tout réel $x$,
$$f(x)-(-3x+3)=(x-1)^3.$$
En déduire le signe de $f(x)-(-3x+3)$ selon la position de $x$ par rapport à $1$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x\geqslant 1$, $f(x)\geqslant -3x+3$.`,
            r`Pour tout réel $x\leqslant 1$, $f(x)\leqslant -3x+3$.`,
            r`Pour tout réel $x$, $f(x)\geqslant -3x+3$.`,
            r`La droite $T$ est tangente à $\mathcal{C}$ en $I$ et la courbe $\mathcal{C}$ traverse $T$ en ce point.`,
            r`Pour tout réel $x$, $f(x)-(-3x+3)=(1-x)^3$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`Pour tout réel $x$,
$$f(x)-(-3x+3)=x^3-3x^2+2+3x-3=x^3-3x^2+3x-1.$$
Or, en développant $(x-1)^3$ à l'aide de l'identité $(a-b)^3=a^3-3a^2b+3ab^2-b^3$ avec $a=x$ et $b=1$, on obtient
$$(x-1)^3=x^3-3x^2+3x-1.$$
Ainsi, pour tout réel $x$,
$$f(x)-(-3x+3)=(x-1)^3.$$

Le signe de $(x-1)^3$ est le même que celui de $x-1$, car la fonction $t\mapsto t^3$ est strictement croissante sur $\mathbb{R}$ et s'annule en $0$. Par conséquent :
- si $x<1$, alors $(x-1)^3<0$, donc $f(x)<-3x+3$ : la courbe $\mathcal{C}$ est strictement en dessous de $T$ ;
- si $x=1$, alors $f(x)=-3x+3=0$ : la courbe et la droite $T$ se rencontrent en $I(1\,;\,0)$ ;
- si $x>1$, alors $(x-1)^3>0$, donc $f(x)>-3x+3$ : la courbe $\mathcal{C}$ est strictement au-dessus de $T$.

Examinons les propositions :
- « Pour tout $x\geqslant 1$, $f(x)\geqslant -3x+3$ » : vraie, d'après ce qui précède.
- « Pour tout $x\leqslant 1$, $f(x)\leqslant -3x+3$ » : vraie également.
- « Pour tout réel $x$, $f(x)\geqslant -3x+3$ » : fausse, car pour $x=0$ on a $f(0)=2$ alors que $-3\times 0+3=3$, donc $f(0)<3$.
- « $T$ est tangente à $\mathcal{C}$ en $I$ et $\mathcal{C}$ traverse $T$ en ce point » : vraie. La droite $T$ est tangente en $I$ (question 3) et, comme $f(x)-(-3x+3)$ change de signe en $x=1$ (négatif avant, positif après), la courbe passe d'un côté de $T$ à l'autre : elle traverse la tangente en $I$, ce qui est caractéristique d'un point d'inflexion.
- « $f(x)-(-3x+3)=(1-x)^3$ » : fausse, car $(1-x)^3=-(x-1)^3$ ; par exemple pour $x=0$, $f(0)-3=-1$ alors que $(1-0)^3=1$.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Convexité", "Tangente", "Inégalité", "Point d'inflexion"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 4 — Logarithme
    // -----------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Équation logarithmique et étude de ln(x)/x",
      statement: r`Dans cet exercice, $\ln$ désigne le logarithme népérien. Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par
$$f(x)=\frac{\ln x}{x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$\ln(x^2-3x)=\ln(2x-4).$$
Donner la valeur de l'unique solution.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1,
          solution: r`Commençons par déterminer le domaine de définition de l'équation : les deux expressions à l'intérieur des logarithmes doivent être strictement positives.
- $x^2-3x>0\iff x(x-3)>0$. Le trinôme $x(x-3)$ est positif à l'extérieur de ses racines $0$ et $3$, donc $x\in]-\infty\,;\,0[\cup]3\,;\,+\infty[$.
- $2x-4>0\iff x>2$.

Le domaine de l'équation est l'intersection de ces deux ensembles : $x\in]3\,;\,+\infty[$.

Sur cet intervalle, les deux membres sont définis et, comme la fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ (donc injective), on a
$$\ln(x^2-3x)=\ln(2x-4)\iff x^2-3x=2x-4\iff x^2-5x+4=0.$$
Or $x^2-5x+4=(x-1)(x-4)$, donc les solutions de l'équation polynomiale sont $x=1$ et $x=4$.

Il reste à vérifier l'appartenance au domaine $]3\,;\,+\infty[$ :
- $x=1$ est rejeté, car $1\notin]3\,;\,+\infty[$ (d'ailleurs $1^2-3\times 1=-2<0$) ;
- $x=4$ est accepté, car $4>3$. On vérifie : $x^2-3x=16-12=4$ et $2x-4=8-4=4$, donc $\ln(x^2-3x)=\ln 4=\ln(2x-4)$.

L'équation admet donc une unique solution dans $\mathbb{R}$ :
$$x=4.$$`,
          skills: ["Logarithme", "Équation logarithmique", "Domaine de définition"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est dérivable sur $]0\,;\,+\infty[$ et calculer $f'(x)$. Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(1-ln(x))/x^2" },
          points: 1.25,
          solution: r`La fonction $f$ est le quotient de la fonction $u:x\mapsto\ln x$ et de la fonction $v:x\mapsto x$. Ces deux fonctions sont dérivables sur $]0\,;\,+\infty[$, et la fonction $v$ ne s'annule pas sur cet intervalle. Par conséquent, $f=\dfrac{u}{v}$ est dérivable sur $]0\,;\,+\infty[$ et
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}.$$
Or $u'(x)=\dfrac1x$ et $v'(x)=1$. Ainsi, pour tout $x>0$,
$$f'(x)=\frac{\dfrac1x\cdot x-\ln x\cdot 1}{x^2}=\frac{1-\ln x}{x^2}.$$
L'expression demandée est donc
$$f'(x)=\frac{1-\ln x}{x^2}.$$`,
          skills: ["Logarithme", "Dérivation", "Quotient"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$ sur $]0\,;\,+\infty[$. Montrer que $f$ admet un maximum global sur $]0\,;\,+\infty[$, atteint pour $x=e$. Donner la valeur exacte de ce maximum.`,
          answer: { type: "numeric", value: 1 / Math.E },
          points: 1.25,
          solution: r`Pour tout $x>0$, le dénominateur $x^2$ de $f'(x)$ est strictement positif : le signe de $f'(x)$ est donc celui de $1-\ln x$. Or
$$1-\ln x>0\iff \ln x<1\iff x<e,$$
car la fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ et $\ln e=1$. De même, $1-\ln x<0\iff x>e$, et $f'(e)=0$.

Ainsi, $f$ est strictement croissante sur $]0\,;\,e]$ et strictement décroissante sur $[e\,;\,+\infty[$. Pour les limites aux bornes :
- $\displaystyle\lim_{x\to 0^+}\ln x=-\infty$ et $\displaystyle\lim_{x\to 0^+}\frac1x=+\infty$, donc par quotient $\displaystyle\lim_{x\to 0^+}f(x)=-\infty$ ;
- par les croissances comparées, $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$.

Le tableau de variations de $f$ se présente donc ainsi :
$$\begin{array}{c|ccccc}
x & 0 & & e & & +\infty \\ \hline
f'(x) & & + & 0 & - & \\ \hline
f(x) & -\infty & \nearrow & \frac1e & \searrow & 0
\end{array}$$

La fonction $f$ est croissante jusqu'en $x=e$ puis décroissante : elle admet donc un maximum global sur $]0\,;\,+\infty[$, atteint en $x=e$. La valeur de ce maximum est
$$f(e)=\frac{\ln e}{e}=\frac1e.$$
Le maximum vaut donc
$$\frac1e\approx 0{,}368.$$`,
          skills: ["Logarithme", "Variations", "Maximum", "Croissances comparées"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant le maximum de $f$ obtenu à la question précédente (on pourra admettre que ce maximum vaut $\dfrac1e$), montrer que pour tout réel $x\geqslant 1$,
$$0\leqslant \frac{\ln x}{x}\leqslant \frac{2}{e\sqrt{x}}.$$
En déduire $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}$ et donner sa valeur.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Soit $x\geqslant 1$. Alors $\ln x\geqslant \ln 1=0$ et $x>0$, donc
$$\frac{\ln x}{x}\geqslant 0.$$
Pour majorer, utilisons la question 3 : pour tout réel $t>0$, $f(t)\leqslant\dfrac1e$, c'est-à-dire
$$\frac{\ln t}{t}\leqslant\frac1e.$$
Comme $\ln x=2\ln(\sqrt{x})$ pour $x>0$, on peut écrire, pour $x\geqslant 1$,
$$\frac{\ln x}{x}=\frac{2\ln(\sqrt{x})}{(\sqrt{x})^2}=\frac{2}{\sqrt{x}}\cdot\frac{\ln(\sqrt{x})}{\sqrt{x}}.$$
En appliquant l'inégalité ci-dessus avec $t=\sqrt{x}>0$, on a $\dfrac{\ln(\sqrt{x})}{\sqrt{x}}\leqslant\dfrac1e$, d'où
$$\frac{\ln x}{x}\leqslant\frac{2}{\sqrt{x}}\cdot\frac1e=\frac{2}{e\sqrt{x}}.$$
On a donc bien, pour tout $x\geqslant 1$,
$$0\leqslant \frac{\ln x}{x}\leqslant \frac{2}{e\sqrt{x}}.$$

Lorsque $x\to+\infty$, on a $\sqrt{x}\to+\infty$, donc $\dfrac{2}{e\sqrt{x}}\to 0$. D'après le théorème des gendarmes (d'encadrement), on en déduit que
$$\lim_{x\to+\infty}\frac{\ln x}{x}=0.$$
La valeur de cette limite est donc
$$0.$$`,
          skills: ["Logarithme", "Limites", "Théorème des gendarmes", "Maximum"],
        },
      ],
    },
  ],
};
