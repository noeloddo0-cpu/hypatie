import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Suites : limites et convergence n°1.
 * Trois exercices : suite géométrique, somme et seuil (7 pts) ; formes
 * indéterminées et quantité conjuguée (6,5 pts) ; suite récurrente affine,
 * monotonie et point fixe (6,5 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-tle-suites-limites-1",
  levelId: "terminale",
  chapterId: "tle-suites-limites",
  title: "Devoir type LLG / Henry-IV — Suites : limites et convergence (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : suite géométrique, somme et recherche d'un seuil ; formes indéterminées et expression conjuguée ; suite récurrente affine, monotonie et point fixe. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Suites géométriques",
    "Formes indéterminées",
    "Suites récurrentes",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Suite géométrique, somme et seuil",
      statement: r`On considère la suite $(u_n)$ définie pour tout entier naturel $n$ par
$$u_0=4 \qquad \text{et} \qquad u_{n+1}=\frac34\,u_n.$$
Pour tout entier naturel $n$, on pose
$$S_n=u_0+u_1+\cdots+u_n=\sum_{k=0}^{n}u_k.$$
L'objectif de l'exercice est d'exprimer $u_n$ et $S_n$, de calculer la limite de la suite $(S_n)$ et de déterminer un rang à partir duquel $S_n$ dépasse un seuil donné.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$, puis montrer que pour tout entier naturel $n$, $u_n=4\left(\dfrac34\right)^n$. Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "4*(3/4)^n", variable: "n" },
          points: 1.5,
          solution: r`On calcule les premiers termes :
$$u_1=\frac34\,u_0=\frac34\times 4=3, \qquad u_2=\frac34\,u_1=\frac34\times 3=\frac94.$$
La relation $u_{n+1}=\dfrac34\,u_n$ montre que $(u_n)$ est une suite géométrique de premier terme $u_0=4$ et de raison $q=\dfrac34$. Par le cours, pour tout entier naturel $n$,
$$u_n=u_0\,q^n=4\left(\frac34\right)^n.$$
On vérifie sur les deux premiers rangs : $4\left(\dfrac34\right)^1=3=u_1$ et $4\left(\dfrac34\right)^2=4\times\dfrac9{16}=\dfrac94=u_2$. L'expression demandée est donc
$$u_n=4\left(\frac34\right)^n.$$`,
          skills: ["Suite géométrique", "Terme général"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier naturel $n$,
$$S_n=16\left(1-\left(\frac34\right)^{n+1}\right).$$
Donner l'expression de $S_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "16*(1-(3/4)^(n+1))", variable: "n" },
          points: 2,
          solution: r`La suite $(u_n)$ est géométrique de premier terme $u_0=4$ et de raison $q=\dfrac34\neq 1$. La somme des $n+1$ premiers termes (de $k=0$ à $k=n$) vaut donc
$$S_n=u_0\,\frac{1-q^{n+1}}{1-q}=4\times\frac{1-\left(\frac34\right)^{n+1}}{1-\frac34}.$$
Or $1-\dfrac34=\dfrac14$, donc diviser par $\dfrac14$ revient à multiplier par $4$ :
$$S_n=4\times 4\left(1-\left(\frac34\right)^{n+1}\right)=16\left(1-\left(\frac34\right)^{n+1}\right).$$
Contrôle au rang $n=0$ : la formule donne $16\left(1-\dfrac34\right)=16\times\dfrac14=4=u_0$. Au rang $n=1$ : $16\left(1-\dfrac9{16}\right)=16\times\dfrac7{16}=7=4+3=u_0+u_1$. L'expression demandée est
$$S_n=16\left(1-\left(\frac34\right)^{n+1}\right).$$`,
          skills: ["Somme géométrique", "Calcul algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Justifier que $\displaystyle\lim_{n\to+\infty}\left(\frac34\right)^{n+1}=0$, puis déterminer la limite de la suite $(S_n)$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 16, tolerance: 0 },
          points: 1.25,
          solution: r`La raison $q=\dfrac34$ vérifie $|q|<1$ : en effet $0<\dfrac34<1$. On sait alors que
$$\lim_{n\to+\infty}q^n=0, \qquad \text{et donc aussi} \qquad \lim_{n\to+\infty}q^{n+1}=0.$$
La suite $(S_n)$ est donnée par
$$S_n=16-16\left(\frac34\right)^{n+1}.$$
Le second terme tend vers $0$ par produit par la constante $16$, donc, par opérations sur les limites,
$$\lim_{n\to+\infty}S_n=16-0=16.$$
On vérifie la cohérence : $S_0=4$, $S_1=7$, $S_2=9{,}25$, $S_3=10{,}9375$ : la suite croît vers $16$ par valeurs inférieures. La limite cherchée est
$$\lim_{n\to+\infty}S_n=16.$$`,
          skills: ["Limite de suite", "Suite géométrique", "Opérations sur les limites"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $S_n\geqslant 15$. Donner cet entier.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 2.25,
          solution: r`On cherche le plus petit entier $n\geqslant 0$ tel que
$$16\left(1-\left(\frac34\right)^{n+1}\right)\geqslant 15.$$
Isolons la puissance :
$$1-\left(\frac34\right)^{n+1}\geqslant\frac{15}{16}\iff \left(\frac34\right)^{n+1}\leqslant\frac1{16}=2^{-4}.$$
La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$, on peut appliquer $\ln$ aux deux membres (qui sont strictement positifs) :
$$(n+1)\ln\frac34\leqslant -4\ln 2.$$
Comme $\ln\frac34=\ln 3-\ln 4<0$, la division par ce nombre négatif renverse l'inégalité :
$$n+1\geqslant\frac{-4\ln 2}{\ln\frac34}=\frac{4\ln 2}{\ln\frac43}=\frac{\ln 16}{\ln\frac43}.$$
Or $\ln 16=4\ln 2\approx 2{,}7726$ et $\ln\frac43\approx 0{,}2877$, donc
$$\frac{\ln 16}{\ln\frac43}\approx 9{,}64.$$
Le plus petit entier $n+1$ supérieur ou égal à $9{,}64$ est $10$, d'où $n=9$. On vérifie directement :
$$S_8=16\left(1-\left(\frac34\right)^{9}\right)\approx 16(1-0{,}0751)\approx 14{,}80<15,$$
$$S_9=16\left(1-\left(\frac34\right)^{10}\right)\approx 16(1-0{,}0563)\approx 15{,}10\geqslant 15.$$
Le plus petit entier convenant est donc
$$n=9.$$`,
          skills: ["Seuil", "Logarithme", "Inégalité", "Suite géométrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Formes indéterminées et expression conjuguée",
      statement: r`Dans cet exercice, on étudie trois suites dont le calcul direct de la limite conduit à une forme indéterminée. Pour tout entier naturel $n\geqslant 1$, on pose
$$a_n=\sqrt{n^2+3n}-n, \qquad b_n=\frac{5^{\,n+1}-2^{\,n}}{3\cdot 5^{\,n}+2^{\,n+1}}, \qquad c_n=\frac{n^2+3n}{2n+1}-\frac n2.$$
L'objectif est de lever chaque indétermination par une méthode adaptée : expression conjuguée, factorisation par le terme dominant, réduction au même dénominateur.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que pour tout entier $n\geqslant 1$,
$$a_n=\frac{3}{\sqrt{1+\frac3n}+1}.$$
En déduire $\displaystyle\lim_{n\to+\infty}a_n$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 1.5, tolerance: 0 },
          points: 2,
          solution: r`Pour $n\geqslant 1$, on a $n^2+3n>0$ et $\sqrt{n^2+3n}+n>0$. Multiplions et divisons $a_n$ par l'expression conjuguée $\sqrt{n^2+3n}+n$ :
$$a_n=\frac{\left(\sqrt{n^2+3n}-n\right)\left(\sqrt{n^2+3n}+n\right)}{\sqrt{n^2+3n}+n}.$$
Au numérateur, l'identité $(x-y)(x+y)=x^2-y^2$ donne
$$(n^2+3n)-n^2=3n.$$
Ainsi
$$a_n=\frac{3n}{\sqrt{n^2+3n}+n}.$$
Pour $n\geqslant 1$, factorisons par $n>0$ au dénominateur :
$$\sqrt{n^2+3n}+n=n\sqrt{1+\frac3n}+n=n\left(\sqrt{1+\frac3n}+1\right).$$
En simplifiant par $n$ :
$$a_n=\frac{3n}{n\left(\sqrt{1+\frac3n}+1\right)}=\frac{3}{\sqrt{1+\frac3n}+1}.$$
Lorsque $n\to+\infty$, on a $\dfrac3n\to 0$, donc $\sqrt{1+\dfrac3n}\to 1$ par continuité de la racine carrée en $1$. Le dénominateur tend vers $1+1=2$, d'où
$$\lim_{n\to+\infty}a_n=\frac32.$$
Contrôle : $a_1=\sqrt4-1=1$, $a_{10}=\sqrt{130}-10\approx 1{,}40$, $a_{100}\approx 1{,}49$ : la suite se rapproche bien de $1{,}5$. La limite est
$$\frac32.$$`,
          skills: ["Expression conjuguée", "Forme indéterminée", "Limite de suite"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier naturel $n$,
$$b_n=\frac{5-\left(\frac25\right)^n}{3+2\left(\frac25\right)^n}.$$
Quelle est la limite de la suite $(b_n)$ ?`,
          options: [
            r`$\displaystyle\lim_{n\to+\infty}b_n=+\infty$`,
            r`$\displaystyle\lim_{n\to+\infty}b_n=\frac53$`,
            r`$\displaystyle\lim_{n\to+\infty}b_n=\frac52$`,
            r`$\displaystyle\lim_{n\to+\infty}b_n=0$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2.25,
          solution: r`Factorisons numérateur et dénominateur par $5^n$, qui est non nul pour tout $n$ :
$$b_n=\frac{5^{\,n+1}-2^{\,n}}{3\cdot 5^{\,n}+2^{\,n+1}}=\frac{5^n\left(5-\left(\frac25\right)^n\right)}{5^n\left(3+2\left(\frac25\right)^n\right)}=\frac{5-\left(\frac25\right)^n}{3+2\left(\frac25\right)^n}.$$
La raison $\dfrac25$ vérifie $\left|\dfrac25\right|<1$, donc
$$\lim_{n\to+\infty}\left(\frac25\right)^n=0.$$
Par opérations sur les limites, le numérateur tend vers $5-0=5$ et le dénominateur vers $3+2\times 0=3\neq 0$. Par quotient,
$$\lim_{n\to+\infty}b_n=\frac53.$$
Analysons les propositions :
- la première est fausse : le quotient tend vers un réel fini, pas vers $+\infty$ ;
- la deuxième est vraie : c'est le calcul ci-dessus ;
- la troisième est fausse : $\dfrac52$ s'obtiendrait en inversant numérateur et dénominateur ;
- la quatrième est fausse : le numérateur tend vers $5$, pas vers $0$.

La bonne réponse est donc la deuxième proposition, $\displaystyle\lim_{n\to+\infty}b_n=\frac53$.`,
          skills: ["Terme dominant", "Suite géométrique", "QCM", "Limite de suite"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Simplifier $c_n$ sous la forme d'une fraction rationnelle en $n$, puis déterminer $\displaystyle\lim_{n\to+\infty}c_n$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 1.25, tolerance: 0 },
          points: 2.25,
          solution: r`Réduisons les deux termes au même dénominateur $2(2n+1)$ :
$$c_n=\frac{n^2+3n}{2n+1}-\frac n2=\frac{2(n^2+3n)-n(2n+1)}{2(2n+1)}.$$
Développons le numérateur :
$$2(n^2+3n)-n(2n+1)=2n^2+6n-2n^2-n=5n.$$
Ainsi, pour tout entier naturel $n$,
$$c_n=\frac{5n}{2(2n+1)}=\frac{5n}{4n+2}.$$
Factorisons par $n$ au numérateur et au dénominateur (pour $n\geqslant 1$) :
$$c_n=\frac{n\times 5}{n\left(4+\frac2n\right)}=\frac{5}{4+\frac2n}.$$
Comme $\dfrac2n\to 0$ lorsque $n\to+\infty$, le dénominateur tend vers $4$ et
$$\lim_{n\to+\infty}c_n=\frac54.$$
Contrôle : $c_1=\dfrac{4}{3}-\dfrac12=\dfrac56\approx 0{,}833$ et $c_n=\dfrac{5n}{4n+2}$ donne bien $\dfrac56$ pour $n=1$. La limite est donc
$$\frac54.$$`,
          skills: ["Réduction au même dénominateur", "Fraction rationnelle", "Limite de suite"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Suite récurrente affine, monotonie et point fixe",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=0 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=\frac{2u_n+3}{5}.$$
On note $f(x)=\dfrac{2x+3}{5}$ la fonction telle que $u_{n+1}=f(u_n)$. L'objectif est d'étudier le comportement de $(u_n)$ : bornes, monotonie, expression explicite et limite.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$ sous forme de fractions irréductibles, puis donner la valeur de $u_2$.`,
          answer: { type: "numeric", value: 21 / 25 },
          points: 1.5,
          solution: r`Calculons successivement :
$$u_1=\frac{2u_0+3}{5}=\frac{2\times 0+3}{5}=\frac35.$$
Puis
$$u_2=\frac{2u_1+3}{5}=\frac{2\times\frac35+3}{5}=\frac{\frac65+\frac{15}{5}}{5}=\frac{\frac{21}{5}}{5}=\frac{21}{25}.$$
Les fractions $\dfrac35$ et $\dfrac{21}{25}$ sont irréductibles. Ainsi $u_1=0{,}6$ et
$$u_2=\frac{21}{25}=0{,}84.$$
On vérifie que $0\leqslant u_1\leqslant u_2\leqslant 1$.`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier naturel $n$,
$$u_{n+1}-u_n=\frac35(1-u_n).$$
En admettant que $0\leqslant u_n\leqslant 1$ pour tout entier naturel $n$, en déduire le sens de variation de $(u_n)$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n$, $u_{n+1}-u_n=\frac35(1-u_n)$.`,
            r`La suite $(u_n)$ est croissante.`,
            r`La suite $(u_n)$ est majorée par $1$.`,
            r`La suite $(u_n)$ converge vers $\frac35$.`,
            r`La suite $(u_n)$ est décroissante.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Calculons la différence de deux termes consécutifs :
$$u_{n+1}-u_n=\frac{2u_n+3}{5}-u_n=\frac{2u_n+3-5u_n}{5}=\frac{3-3u_n}{5}=\frac35(1-u_n).$$
Sous l'hypothèse $0\leqslant u_n\leqslant 1$, on a $1-u_n\geqslant 0$, donc
$$u_{n+1}-u_n=\frac35(1-u_n)\geqslant 0.$$
La suite $(u_n)$ est donc croissante (elle est même strictement croissante tant que $u_n<1$).

Analysons les propositions :
- la première est vraie : c'est le calcul ci-dessus ;
- la deuxième est vraie : la différence $u_{n+1}-u_n$ est positive pour tout $n$, d'après l'encadrement admis ;
- la troisième est vraie : l'encadrement $0\leqslant u_n\leqslant 1$ fait précisément de $1$ un majorant de la suite ;
- la quatrième est fausse : $\frac35$ est le terme $u_1$, pas la limite (on verra que la limite est $1$) ;
- la cinquième est fausse : la suite est croissante et non constante, elle n'est donc pas décroissante.

Les propositions vraies sont les première, deuxième et troisième : indices $0$, $1$ et $2$.`,
          skills: ["Monotonie", "Suite récurrente", "Majoration", "Multi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On pose $v_n=u_n-1$. Montrer que $(v_n)$ est une suite géométrique dont on précisera le premier terme et la raison, puis exprimer $u_n$ en fonction de $n$. Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "1-(2/5)^n", variable: "n" },
          points: 2,
          solution: r`Pour tout entier naturel $n$,
$$v_{n+1}=u_{n+1}-1=\frac{2u_n+3}{5}-1=\frac{2u_n+3-5}{5}=\frac{2u_n-2}{5}=\frac25(u_n-1)=\frac25\,v_n.$$
La suite $(v_n)$ est donc géométrique de raison $q=\dfrac25$ et de premier terme
$$v_0=u_0-1=0-1=-1.$$
Par le cours, pour tout entier naturel $n$,
$$v_n=v_0\,q^n=-\left(\frac25\right)^n.$$
Comme $u_n=v_n+1$, on obtient
$$u_n=1-\left(\frac25\right)^n.$$
Contrôle : $u_0=1-1=0$, $u_1=1-\dfrac25=\dfrac35$, $u_2=1-\dfrac4{25}=\dfrac{21}{25}$, ce qui coïncide avec les calculs de la question 1. L'expression demandée est
$$u_n=1-\left(\frac25\right)^n.$$`,
          skills: ["Suite auxiliaire", "Suite géométrique", "Expression du terme général"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`À l'aide de l'expression de $u_n$ obtenue à la question précédente (que l'on pourra admettre), justifier que $(u_n)$ converge et déterminer sa limite. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1,
          solution: r`Pour tout entier naturel $n$, on a
$$u_n=1-\left(\frac25\right)^n.$$
La raison $\dfrac25$ vérifie $0<\dfrac25<1$, donc
$$\lim_{n\to+\infty}\left(\frac25\right)^n=0.$$
Par opérations sur les limites,
$$\lim_{n\to+\infty}u_n=1-0=1.$$
On peut aussi retrouver ce résultat par le point fixe : $(u_n)$ étant croissante et majorée par $1$, elle converge d'après le théorème de convergence monotone ; sa limite $L$ vérifie, par continuité de $f$,
$$L=f(L)=\frac{2L+3}{5}\iff 5L=2L+3\iff 3L=3\iff L=1.$$
Les deux méthodes donnent la même limite :
$$\lim_{n\to+\infty}u_n=1.$$`,
          skills: ["Limite de suite", "Suite géométrique", "Point fixe", "Convergence monotone"],
        },
      ],
    },
  ],
};

export default exam;
