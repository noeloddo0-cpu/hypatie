import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Continuité et TVI n°1 (prise en main).
 * Continuité et prolongement par continuité, TVI (existence et unicité d'une
 * solution), algorithme de dichotomie et encadrement.
 */
const exam: Exam = {
  id: "llg-tle-continuite-1",
  levelId: "terminale",
  chapterId: "tle-continuite",
  title: "Devoir type LLG / Henry-IV — Continuité et théorème des valeurs intermédiaires (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : continuité et prolongement par continuité, théorème des valeurs intermédiaires pour l'existence et l'unicité d'une solution, algorithme de dichotomie et encadrement. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Continuité",
    "Théorème des valeurs intermédiaires",
    "Dichotomie",
    "Prolongement par continuité",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Continuité et prolongement par continuité
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Continuité et prolongement par continuité",
      statement: r`On rappelle qu'une fonction $f$ définie sur un intervalle $I$ est continue en un point $a\in I$ si $\displaystyle\lim_{x\to a}f(x)=f(a)$. Si $f$ est définie sur $I\setminus\{a\}$ et si $\displaystyle\lim_{x\to a}f(x)=\ell$ est un réel, on peut prolonger $f$ par continuité en $a$ en posant $\tilde f(a)=\ell$ et $\tilde f(x)=f(x)$ pour $x\neq a$.

On considère les fonctions
$$f(x)=\frac{x^2-3x+2}{x-2}\quad (x\neq 2),\qquad g(x)=\frac{\sqrt{x+3}-2}{x-1}\quad (x\geqslant -3,\ x\neq 1),$$
et, pour $x\neq 0$, $h(x)=x\sin\dfrac1x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est prolongeable par continuité en $2$ et donner la valeur de son prolongement $\tilde f(2)$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction $f$ n'est pas définie en $2$, mais elle l'est sur $\mathbb{R}\setminus\{2\}$. Pour $x\neq 2$, on factorise le numérateur : $x^2-3x+2=(x-1)(x-2)$ (on vérifie : $(x-1)(x-2)=x^2-3x+2$). Ainsi
$$f(x)=\frac{(x-1)(x-2)}{x-2}=x-1.$$
La simplification est licite car $x\neq 2$. Or la fonction affine $x\mapsto x-1$ admet une limite finie en $2$ :
$$\lim_{x\to 2}f(x)=\lim_{x\to 2}(x-1)=2-1=1.$$
La limite de $f$ en $2$ existe et est finie : $f$ est donc prolongeable par continuité en $2$. Le prolongement est défini par $\tilde f(2)=1$ et $\tilde f(x)=x-1$ pour tout réel $x$ : c'est la fonction affine $x\mapsto x-1$ tout entière.
**Réponse :** $\tilde f(2)=1$.`,
          skills: ["Continuité en un point", "Prolongement par continuité", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $g$ est prolongeable par continuité en $1$ et donner la valeur de $\tilde g(1)$.`,
          answer: { type: "numeric", value: 0.25, tolerance: 0 },
          points: 1.5,
          solution: r`En $x=1$, le numérateur tend vers $\sqrt{1+3}-2=\sqrt4-2=0$ et le dénominateur tend vers $0$ : la limite se présente sous la forme indéterminée $\dfrac00$. Pour $x\neq 1$ (et $x\geqslant -3$), multiplions le numérateur et le dénominateur par l'expression conjuguée $\sqrt{x+3}+2$ :
$$g(x)=\frac{\left(\sqrt{x+3}-2\right)\left(\sqrt{x+3}+2\right)}{(x-1)\left(\sqrt{x+3}+2\right)}=\frac{(x+3)-4}{(x-1)\left(\sqrt{x+3}+2\right)}=\frac{x-1}{(x-1)\left(\sqrt{x+3}+2\right)}.$$
Comme $x\neq1$, on simplifie par $x-1$ :
$$g(x)=\frac{1}{\sqrt{x+3}+2}.$$
Quand $x\to1$, $\sqrt{x+3}\to\sqrt4=2$ par continuité de la racine carrée en $4$, donc le dénominateur tend vers $4$ et
$$\lim_{x\to1}g(x)=\frac14.$$
La limite de $g$ en $1$ existe et est finie : $g$ est prolongeable par continuité en $1$, avec $\tilde g(1)=\dfrac14$.
**Réponse :** $\tilde g(1)=\dfrac14=0{,}25$.`,
          skills: ["Prolongement par continuité", "Forme indéterminée 0/0", "Expression conjuguée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les fonctions suivantes, définies sur $\mathbb{R}^*$, laquelle est prolongeable par continuité en $0$ ?`,
          options: [
            r`$x\mapsto \dfrac1x$`,
            r`$x\mapsto \dfrac{|x|}{x}$`,
            r`$x\mapsto x\sin\dfrac1x$`,
            r`$x\mapsto \sin\dfrac1x$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`Une fonction définie sur $\mathbb{R}^*$ est prolongeable par continuité en $0$ si et seulement si elle admet une limite finie en $0$.

- $x\mapsto\dfrac1x$ : $\displaystyle\lim_{x\to0^+}\dfrac1x=+\infty$ et $\displaystyle\lim_{x\to0^-}\dfrac1x=-\infty$. Pas de limite finie en $0$ : pas de prolongement par continuité.
- $x\mapsto\dfrac{|x|}{x}$ : pour $x>0$, $\dfrac{|x|}{x}=1$ ; pour $x<0$, $\dfrac{|x|}{x}=-1$. Les limites à droite et à gauche valent $1$ et $-1$, différentes : pas de limite en $0$, donc pas de prolongement par continuité.
- $x\mapsto x\sin\dfrac1x$ : pour tout $x\neq0$, $|\sin\dfrac1x|\leqslant1$, donc
$$0\leqslant\left|x\sin\frac1x\right|\leqslant|x|.$$
Comme $\displaystyle\lim_{x\to0}|x|=0$, le théorème des gendarmes donne $\displaystyle\lim_{x\to0}x\sin\dfrac1x=0$. La limite existe et est finie : la fonction est prolongeable par continuité en $0$ (en posant $\tilde h(0)=0$).
- $x\mapsto\sin\dfrac1x$ : en choisissant $x_n=\dfrac{1}{\frac{\pi}{2}+2n\pi}\to0^+$, on a $\sin\dfrac1{x_n}=1$, tandis que pour $y_n=\dfrac{1}{n\pi}\to0^+$, on a $\sin\dfrac1{y_n}=0$. La fonction n'a pas de limite en $0$, donc pas de prolongement par continuité.

La bonne réponse est la troisième proposition.`,
          skills: ["Prolongement par continuité", "Limite en un point", "Théorème des gendarmes", "Fonctions oscillantes"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $f$ est continue sur $\mathbb{R}\setminus\{2\}$.`,
            r`La fonction $g$ est continue sur $[-3\,;\,1[\,\cup\,]1\,;\,+\infty[$.`,
            r`Le prolongement par continuité de $f$ à $\mathbb{R}$ est la fonction $x\mapsto x-1$.`,
            r`$\displaystyle\lim_{x\to(-3)^+}g(x)=-\infty$.`,
            r`La fonction $x\mapsto |x|$ est continue en $0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.75,
          solution: r`**Proposition 1.** Sur $\mathbb{R}\setminus\{2\}$, la fonction $f$ est le quotient de deux fonctions polynômes, le dénominateur $x-2$ ne s'annulant pas. Un quotient de fonctions continues dont le dénominateur ne s'annule pas est continu : $f$ est continue sur $\mathbb{R}\setminus\{2\}$. Proposition vraie.

**Proposition 2.** Sur $[-3\,;\,+\infty[$, $x\mapsto\sqrt{x+3}$ est continue (composée de la racine carrée, continue sur $[0\,;\,+\infty[$, et de $x\mapsto x+3$). Le dénominateur $x-1$ ne s'annule pas sur $[-3\,;\,1[$ ni sur $]1\,;\,+\infty[$. Par quotient, $g$ est continue sur chacun de ces intervalles. Proposition vraie.

**Proposition 3.** D'après la question 1, pour tout $x\neq 2$, $f(x)=x-1$, et le prolongement par continuité en $2$ est $\tilde f(2)=1=2-1$. Le prolongement est donc la fonction $x\mapsto x-1$ sur $\mathbb{R}$ tout entier. Proposition vraie.

**Proposition 4.** En $x=-3$, le numérateur de $g$ tend vers $\sqrt0-2=-2$ et le dénominateur vers $-3-1=-4$. Par quotient de limites déterminées (le dénominateur ne tend pas vers $0$),
$$\lim_{x\to(-3)^+}g(x)=\frac{-2}{-4}=\frac12,$$
limite finie et non $-\infty$. Proposition fausse.

**Proposition 5.** On a $\displaystyle\lim_{x\to0}|x|=0=|0|$, donc la fonction valeur absolue est continue en $0$. (C'est aussi une conséquence du caractère continu de la valeur absolue sur $\mathbb{R}$.) Proposition vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Continuité sur un intervalle", "Prolongement par continuité", "Limite en un point", "Valeur absolue"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — TVI : existence et unicité
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Théorème des valeurs intermédiaires : existence et unicité",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=x^3+2x-1.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. L'objectif de l'exercice est de démontrer que l'équation $f(x)=0$ admet une unique solution réelle $\alpha$, puis d'en donner un encadrement. On rappelle que $f$ est dérivable sur $\mathbb{R}$ et que $f'(x)=3x^2+2$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $f\left(\dfrac12\right)$.`,
          answer: { type: "numeric", value: 0.125, tolerance: 0 },
          points: 1.5,
          solution: r`En remplaçant $x$ par $\dfrac12$ :
$$f\left(\frac12\right)=\left(\frac12\right)^3+2\times\frac12-1=\frac18+1-1=\frac18.$$
On vérifie que $f\left(\dfrac12\right)>0$.
**Réponse :** $f\left(\dfrac12\right)=\dfrac18=0{,}125$.`,
          skills: ["Calcul de valeurs", "Fonction polynôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Démontrer que l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $\mathbb{R}$. Dans quel intervalle parmi les suivants $\alpha$ se trouve-t-il ?`,
          options: [
            r`$\left]0\,;\,\dfrac14\right[$`,
            r`$\left]\dfrac14\,;\,\dfrac12\right[$`,
            r`$\left]\dfrac12\,;\,1\right[$`,
            r`$]1\,;\,2[$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2.5,
          solution: r`**Existence.** La fonction $f$ est une fonction polynôme, donc continue sur $\mathbb{R}$, et en particulier sur le segment $[0\,;\,1]$. Or
$$f(0)=0+0-1=-1<0\qquad\text{et}\qquad f(1)=1+2-1=2>0.$$
Comme $0$ est compris entre $f(0)$ et $f(1)$, le théorème des valeurs intermédiaires assure l'existence d'au moins un réel $\alpha\in\,]0\,;\,1[$ tel que $f(\alpha)=0$.

**Unicité.** Pour tout réel $x$, $f'(x)=3x^2+2\geqslant 2>0$ (car $3x^2\geqslant0$). La fonction $f$ est donc strictement croissante sur $\mathbb{R}$. Si $x<\alpha$, alors $f(x)<f(\alpha)=0$ ; si $x>\alpha$, alors $f(x)>f(\alpha)=0$. Ainsi $\alpha$ est le seul réel tel que $f(x)=0$.

**Localisation.** Calculons les valeurs aux bornes proposées :
$$f\left(\frac14\right)=\left(\frac14\right)^3+2\times\frac14-1=\frac{1}{64}+\frac12-1=\frac{1+32-64}{64}=-\frac{31}{64}<0,$$
$$f\left(\frac12\right)=\frac18>0\qquad\text{(question 1)}.$$
La fonction $f$ est strictement croissante, donc elle conserve l'ordre : comme $f\left(\dfrac14\right)<0=f(\alpha)<f\left(\dfrac12\right)$, on a
$$\frac14<\alpha<\frac12.$$
(On vérifie aussi $f(0)=-1<f\left(\frac14\right)<0$, donc $\alpha>0$ ; et $\alpha<\frac12<1$.) La bonne réponse est la deuxième proposition.`,
          skills: ["TVI", "Unicité", "Stricte monotonie", "Encadrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$f$ est continue sur $\mathbb{R}$.`,
            r`$f$ est strictement croissante sur $\mathbb{R}$.`,
            r`L'équation $f(x)=0$ admet une unique solution dans $\mathbb{R}$.`,
            r`L'équation $f(x)=0$ admet une solution dans $]-\infty\,;\,0[$.`,
            r`Pour tout réel $k$, l'équation $f(x)=k$ admet une unique solution dans $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2.5,
          solution: r`**Proposition 1.** $f$ est une fonction polynôme : elle est continue sur $\mathbb{R$. Proposition vraie.

**Proposition 2.** $f'(x)=3x^2+2>0$ pour tout réel $x$, donc $f$ est strictement croissante sur $\mathbb{R}$. Proposition vraie.

**Proposition 3.** C'est le résultat de la question 2 : $f$ est continue et strictement croissante sur $\mathbb{R}$, avec $f(0)<0<f(1)$, donc $f(x)=0$ a une unique solution $\alpha\in\,]0\,;\,1[$. Proposition vraie.

**Proposition 4.** Si $x<0$, alors, comme $f$ est strictement croissante, $f(x)<f(0)=-1<0$. Aucun réel négatif n'est donc solution de $f(x)=0$ (la seule solution est $\alpha\in\,]0\,;\,1[$). Proposition fausse.

**Proposition 5.** Soit $k$ un réel. La fonction $f$ est continue et strictement croissante sur $\mathbb{R}$. De plus, $\displaystyle\lim_{x\to-\infty}f(x)=\lim_{x\to-\infty}x^3\left(1+\frac{2}{x^2}-\frac{1}{x^3}\right)=-\infty$ et $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$. L'image de $\mathbb{R}$ par $f$ est donc $\mathbb{R}$ tout entier : pour tout réel $k$, l'équation $f(x)=k$ admet une unique solution dans $\mathbb{R}$. Proposition vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["TVI", "Fonction polynôme", "Stricte monotonie", "Bijection"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Algorithme de dichotomie
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Algorithme de dichotomie",
      statement: r`On reprend la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^3+2x-1$, dont on a montré à l'exercice 2 que l'équation $f(x)=0$ admet une unique solution $\alpha$, et que $\dfrac14<\alpha<\dfrac12$ (on pourra admettre ce résultat). On définit les suites $(a_k)$ et $(b_k)$ par $a_0=0$, $b_0=1$ et, pour tout entier $k\geqslant0$, en posant $m_k=\dfrac{a_k+b_k}{2}$ :
$$a_{k+1}=\begin{cases}m_k & \text{si } f(m_k)<0,\\ a_k & \text{sinon,}\end{cases}\qquad b_{k+1}=\begin{cases}m_k & \text{si } f(m_k)\geqslant 0,\\ b_k & \text{sinon.}\end{cases}$$
Cet algorithme est la méthode de dichotomie : à chaque étape, on coupe l'intervalle $[a_k\,;\,b_k]$ en deux et on conserve la moitié qui contient $\alpha$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Dérouler l'algorithme pour $k=0,1,2,3$ et donner la valeur exacte de $b_4$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 2.5,
          solution: r`On utilise la stricte croissance de $f$ sur $\mathbb{R}$ (car $f'(x)=3x^2+2>0$) : le signe de $f(m_k)$ permet de savoir si $m_k$ est à gauche ou à droite de $\alpha$.

- **Étape $k=0$ :** $a_0=0$, $b_0=1$, donc $m_0=\dfrac{0+1}{2}=\dfrac12$. Or $f\left(\dfrac12\right)=\dfrac18>0$ (exercice 2, question 1). Donc $b_1=m_0=\dfrac12$ et $a_1=a_0=0$.
- **Étape $k=1$ :** $m_1=\dfrac{0+\frac12}{2}=\dfrac14$. Or $f\left(\dfrac14\right)=-\dfrac{31}{64}<0$ (exercice 2, question 2). Donc $a_2=m_1=\dfrac14$ et $b_2=b_1=\dfrac12$.
- **Étape $k=2$ :** $m_2=\dfrac{\frac14+\frac12}{2}=\dfrac38$. Calculons
$$f\left(\frac38\right)=\left(\frac38\right)^3+2\times\frac38-1=\frac{27}{512}+\frac34-1=\frac{27}{512}-\frac14=\frac{27-128}{512}=-\frac{101}{512}<0.$$
Donc $a_3=m_2=\dfrac38$ et $b_3=b_2=\dfrac12$.
- **Étape $k=3$ :** $m_3=\dfrac{\frac38+\frac12}{2}=\dfrac{7}{16}$. Calculons
$$f\left(\frac{7}{16}\right)=\left(\frac{7}{16}\right)^3+2\times\frac{7}{16}-1=\frac{343}{4096}+\frac78-1=\frac{343}{4096}-\frac18=\frac{343-512}{4096}=-\frac{169}{4096}<0.$$
Donc $a_4=m_3=\dfrac{7}{16}$ et $b_4=b_3=\dfrac12$.

On a donc $b_4=\dfrac12=0{,}5$, et l'encadrement $\dfrac{7}{16}\leqslant\alpha\leqslant\dfrac12$, c'est-à-dire $0{,}4375\leqslant\alpha\leqslant0{,}5$, d'amplitude $\dfrac12-\dfrac{7}{16}=\dfrac{1}{16}$.
**Réponse :** $b_4=\dfrac12=0{,}5$.`,
          skills: ["Dichotomie", "Algorithme", "TVI", "Encadrement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quel est le nombre minimal d'itérations $n$ nécessaires pour que l'intervalle $[a_n\,;\,b_n]$ obtenu contienne $\alpha$ avec une amplitude inférieure ou égale à $10^{-3}$ ?`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 2,
          solution: r`À chaque itération, l'amplitude de l'intervalle est divisée par $2$ : en effet, $[a_{k+1}\,;\,b_{k+1}]$ est l'une des deux moitiés de $[a_k\,;\,b_k]$, donc
$$b_{k+1}-a_{k+1}=\frac{b_k-a_k}{2}.$$
Comme $b_0-a_0=1$, une récurrence immédiate donne, pour tout entier $n\geqslant0$,
$$b_n-a_n=\frac{1}{2^n}.$$
On cherche le plus petit entier $n$ tel que
$$\frac{1}{2^n}\leqslant 10^{-3}\iff 2^n\geqslant 1000.$$
Or $2^9=512<1000$ et $2^{10}=1024\geqslant1000$. Le plus petit entier convenant est donc $n=10$.
**Réponse :** $n=10$.`,
          skills: ["Dichotomie", "Encadrement", "Puissances de 2", "Comparaison"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (On pourra admettre que $\alpha$ n'est pas un nombre dyadique, c'est-à-dire qu'il n'existe pas d'entiers $p$ et $q$ tels que $\alpha=\dfrac{p}{2^q}$.)`,
          options: [
            r`Pour tout entier $n\geqslant0$, $a_n\leqslant\alpha\leqslant b_n$.`,
            r`Pour tout entier $n\geqslant0$, $b_n-a_n=\dfrac{1}{2^n}$.`,
            r`La suite $(a_n)$ est croissante et la suite $(b_n)$ est décroissante.`,
            r`Pour tout entier $n\geqslant0$, $a_n\geqslant\alpha$.`,
            r`Pour tout entier $n\geqslant0$, $f(a_n)<0<f(b_n)$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2.5,
          solution: r`**Proposition 1.** Démontrons par récurrence que $a_n\leqslant\alpha\leqslant b_n$ pour tout $n\geqslant0$. Pour $n=0$, $a_0=0\leqslant\alpha\leqslant1=b_0$ (car $\alpha\in\,]0\,;\,1[$). Supposons le résultat vrai au rang $k$. Si $f(m_k)<0$, comme $f$ est strictement croissante et $f(\alpha)=0$, on a $m_k<\alpha$ ; on pose alors $a_{k+1}=m_k$ et $b_{k+1}=b_k$, d'où $a_{k+1}=m_k<\alpha\leqslant b_k=b_{k+1}$. Si $f(m_k)\geqslant0$, alors $m_k\geqslant\alpha$ ; on pose $a_{k+1}=a_k$ et $b_{k+1}=m_k$, d'où $a_{k+1}=a_k\leqslant\alpha\leqslant m_k=b_{k+1}$. Le résultat est donc vrai au rang $k+1$. Proposition vraie.

**Proposition 2.** C'est le calcul de la question 2 : l'amplitude est divisée par $2$ à chaque étape et vaut $1$ au départ. Proposition vraie.

**Proposition 3.** D'après ce qui précède, à chaque étape on remplace soit $a_k$ par $m_k>a_k$, soit $b_k$ par $m_k<b_k$, l'autre borne restant inchangée. La suite $(a_n)$ est donc croissante et la suite $(b_n)$ décroissante. Proposition vraie.

**Proposition 4.** On a $a_0=0<\alpha$, donc la proposition « $a_n\geqslant\alpha$ pour tout $n$ » est fausse dès $n=0$ (en fait $a_n\leqslant\alpha$ pour tout $n$). Proposition fausse.

**Proposition 5.** Montrons par récurrence que $f(a_n)<0<f(b_n)$. Au rang $0$ : $f(a_0)=f(0)=-1<0$ et $f(b_0)=f(1)=2>0$. Supposons le résultat vrai au rang $k$. Si $f(m_k)<0$, alors $a_{k+1}=m_k$ vérifie $f(a_{k+1})<0$ et $b_{k+1}=b_k$ vérifie $f(b_{k+1})>0$. Si $f(m_k)>0$, alors $a_{k+1}=a_k$ vérifie $f(a_{k+1})<0$ et $b_{k+1}=m_k$ vérifie $f(b_{k+1})>0$. Enfin, $f(m_k)=0$ est impossible : cela signifierait que $m_k=\alpha$ (unicité de la solution), donc que $\alpha$ est dyadique (puisque chaque $m_k$ est de la forme $\dfrac{p}{2^k}$), ce qui est exclu. Le résultat est donc vrai au rang $k+1$. Proposition vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Dichotomie", "Récurrence", "TVI", "Stricte monotonie", "Encadrement"],
        },
      ],
    },
  ],
};

export default exam;
