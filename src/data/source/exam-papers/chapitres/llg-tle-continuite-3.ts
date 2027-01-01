import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Continuité et TVI n°3 (épreuve équilibrée).
 * Automatismes sur la continuité et le TVI, étude d'une équation par le TVI,
 * théorème de la bijection pour x + sqrt(x), méthode de Newton.
 */
const exam: Exam = {
  id: "llg-tle-continuite-3",
  levelId: "terminale",
  chapterId: "tle-continuite",
  title: "Devoir type LLG / Henry-IV — Continuité et théorème des valeurs intermédiaires (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes sur la continuité et le TVI, étude d'une équation par le TVI, théorème de la bijection pour la fonction racine, méthode de Newton. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Continuité",
    "Théorème des valeurs intermédiaires",
    "Théorème de la bijection",
    "Méthode de Newton",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Automatismes : continuité et TVI
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : continuité et TVI",
      statement: r`Cet exercice regroupe quatre questions indépendantes permettant de vérifier la maîtrise des définitions et des théorèmes de base du chapitre : continuité en un point, prolongement par continuité, théorème des valeurs intermédiaires et continuité d'une fonction définie par morceaux.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Soit $f$ la fonction définie pour $x\neq 4$ par $f(x)=\dfrac{\sqrt{x+5}-3}{x-4}$. La fonction $f$ est prolongeable par continuité en $4$ ; que vaut son prolongement $\tilde f(4)$ ?`,
          answer: { type: "numeric", value: 1 / 6 },
          points: 1.5,
          solution: r`En $x=4$, le numérateur tend vers $\sqrt{4+5}-3=\sqrt9-3=0$ et le dénominateur tend vers $0$ : forme indéterminée $\dfrac00$. Pour $x\neq 4$ (avec $x\geqslant -5$), multiplions par l'expression conjuguée $\sqrt{x+5}+3$ :
$$f(x)=\frac{\left(\sqrt{x+5}-3\right)\left(\sqrt{x+5}+3\right)}{(x-4)\left(\sqrt{x+5}+3\right)}=\frac{(x+5)-9}{(x-4)\left(\sqrt{x+5}+3\right)}=\frac{x-4}{(x-4)\left(\sqrt{x+5}+3\right)}.$$
Comme $x\neq 4$, on simplifie par $x-4$ :
$$f(x)=\frac{1}{\sqrt{x+5}+3}.$$
Quand $x\to 4$, $\sqrt{x+5}\to \sqrt9=3$ par continuité de la racine carrée en $9$, donc
$$\lim_{x\to 4}f(x)=\frac{1}{3+3}=\frac16.$$
La limite est finie : le prolongement par continuité vérifie $\tilde f(4)=\dfrac16$.
**Réponse :** $\dfrac16$ (soit environ $0{,}167$).`,
          skills: ["Prolongement par continuité", "Expression conjuguée", "Limite en un point"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Soit $f$ une fonction continue sur un intervalle $[a\,;\,b]$ telle que $f(a)f(b)<0$. Laquelle des affirmations suivantes est toujours vraie ?`,
          options: [
            r`L'équation $f(x)=0$ admet au moins une solution dans $]a\,;\,b[$.`,
            r`L'équation $f(x)=0$ admet exactement une solution dans $]a\,;\,b[$.`,
            r`La fonction $f$ est strictement monotone sur $[a\,;\,b]$.`,
            r`On a nécessairement $f(a)<0<f(b)$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`C'est l'énoncé du corollaire du théorème des valeurs intermédiaires. Comme $f(a)f(b)<0$, les nombres $f(a)$ et $f(b)$ sont de signes contraires et $0$ est compris entre eux. La fonction $f$ étant continue sur $[a\,;\,b]$, il existe au moins un réel $c\in\,]a\,;\,b[$ tel que $f(c)=0$. La première affirmation est donc toujours vraie.

Les autres sont fausses en général :
- l'unicité n'est pas garantie sans stricte monotonie (penser à $f(x)=x^2-\frac14$ sur $[-1\,;\,1]$, qui s'annule deux fois) ;
- la fonction $f$ peut osciller et ne pas être monotone tout en changeant de signe ;
- on peut aussi bien avoir $f(a)>0>f(b)$, auquel cas $0$ est encore compris entre $f(a)$ et $f(b)$.

La bonne réponse est la première proposition.`,
          skills: ["Théorème des valeurs intermédiaires", "Corollaire de la valeur nulle", "Logique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Indiquer toutes les propositions vraies.`,
          options: [
            r`Si $f$ est continue en un réel $a$ de son domaine, alors $\displaystyle\lim_{x\to a}f(x)=f(a)$.`,
            r`Toute fonction définie sur $\mathbb{R}$ est continue sur $\mathbb{R}$.`,
            r`La somme de deux fonctions continues sur un intervalle $I$ est continue sur $I$.`,
            r`Si $f$ n'est pas continue en $a$, alors $f$ n'admet pas de limite en $a$.`,
            r`Toute fonction dérivable sur un intervalle $I$ est continue sur $I$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`**Proposition 1.** C'est la définition même de la continuité en $a$ : $f$ est continue en $a$ si et seulement si $\displaystyle\lim_{x\to a}f(x)=f(a)$. Proposition vraie.

**Proposition 2.** La fonction définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geqslant 0$ est définie sur $\mathbb{R}$ mais n'est pas continue en $0$ (limites à gauche et à droite différentes). Proposition fausse.

**Proposition 3.** Si $f$ et $g$ sont continues en $a$, alors $\displaystyle\lim_{x\to a}(f+g)(x)=\lim_{x\to a}f(x)+\lim_{x\to a}g(x)=f(a)+g(a)=(f+g)(a)$ : la somme est continue en $a$. Le résultat s'étend à tout intervalle. Proposition vraie.

**Proposition 4.** Une fonction peut très bien avoir une limite en $a$ sans être continue en $a$ : il suffit que sa limite soit différente de $f(a)$, ou que $f(a)$ ne soit pas défini. Par exemple, $f(x)=\dfrac{x^2-1}{x-1}$ (prolongée par $f(1)=0$) admet pour limite $2$ en $1$ sans être continue en $1$. Proposition fausse.

**Proposition 5.** Si $f$ est dérivable en $a$, alors le taux d'accroissement $\dfrac{f(x)-f(a)}{x-a}$ tend vers $f'(a)$, donc $f(x)=f(a)+(x-a)\dfrac{f(x)-f(a)}{x-a}\to f(a)$ quand $x\to a$ : $f$ est continue en $a$. Proposition vraie.

Les propositions vraies sont les propositions 1, 3 et 5 (indices 0, 2 et 4).`,
          skills: ["Continuité en un point", "Somme de fonctions continues", "Contre-exemple", "Dérivable implique continu"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer la valeur du réel $a$ pour laquelle la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=\begin{cases}x^2+a & \text{si } x<2,\\ 2x+3 & \text{si } x\geqslant 2\end{cases}$$
est continue en $2$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1,
          solution: r`La fonction $f$ est une fonction polynôme sur chacun des intervalles $]-\infty\,;\,2[$ et $]2\,;\,+\infty[$, donc elle y est continue. Seule la continuité en $2$ mérite un examen.

- **Limite à gauche :** pour $x<2$, $f(x)=x^2+a$, donc
$$\lim_{x\to 2^-}f(x)=2^2+a=4+a.$$
- **Limite à droite et valeur en $2$ :** pour $x\geqslant 2$, $f(x)=2x+3$, donc
$$\lim_{x\to 2^+}f(x)=2\times 2+3=7=f(2).$$

La fonction $f$ est continue en $2$ si et seulement si la limite à gauche, la limite à droite et la valeur en $2$ sont égales :
$$4+a=7\iff a=3.$$
**Réponse :** $a=3$.`,
          skills: ["Continuité en un point", "Fonction définie par morceaux", "Limites à gauche et à droite"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — TVI : existence, unicité et encadrement
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — TVI : existence, unicité et encadrement",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=x^3+x-1.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. On rappelle que $f$ est dérivable sur $\mathbb{R}$ et que $f'(x)=3x^2+1$. L'objectif est de démontrer que l'équation $f(x)=0$ admet une unique solution réelle $\alpha$, de localiser $\alpha$ dans un intervalle et d'établir des encadrements exacts.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Donner la valeur exacte de $f\left(\dfrac12\right)$.`,
          answer: { type: "numeric", value: -0.375, tolerance: 0 },
          points: 1.5,
          solution: r`En remplaçant $x$ par $\dfrac12$ :
$$f\left(\frac12\right)=\left(\frac12\right)^3+\frac12-1=\frac18+\frac12-1.$$
Réduisons au dénominateur $8$ :
$$f\left(\frac12\right)=\frac18+\frac48-\frac88=\frac{1+4-8}{8}=-\frac38.$$
**Réponse :** $f\left(\dfrac12\right)=-\dfrac38=-0{,}375$.`,
          skills: ["Calcul de valeurs", "Fractions", "Fonction polynôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Démontrer que l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $\mathbb{R}$, puis indiquer l'intervalle auquel $\alpha$ appartient.`,
          options: [
            r`$\alpha\in\left]0\,;\,\dfrac12\right[$`,
            r`$\alpha\in\left]\dfrac12\,;\,\dfrac34\right[$`,
            r`$\alpha\in\left]\dfrac34\,;\,1\right[$`,
            r`$\alpha\in\left]1\,;\,2\right[$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2.5,
          solution: r`**Existence.** La fonction $f$ est une fonction polynôme, donc continue sur $\mathbb{R}$, et en particulier sur le segment $[0\,;\,1]$. Or
$$f(0)=0+0-1=-1<0\qquad\text{et}\qquad f(1)=1+1-1=1>0.$$
Comme $0$ est compris entre $f(0)$ et $f(1)$, le théorème des valeurs intermédiaires assure l'existence d'au moins un réel $\alpha\in\,]0\,;\,1[$ tel que $f(\alpha)=0$.

**Unicité.** Pour tout réel $x$, $f'(x)=3x^2+1\geqslant 1>0$ (car $3x^2\geqslant 0$). La fonction $f$ est donc strictement croissante sur $\mathbb{R}$. En particulier elle est injective : si $f(x_1)=0=f(x_2)$, alors $x_1=x_2$. La solution $\alpha$ est donc unique.

**Localisation.** D'après la question 1, $f\left(\dfrac12\right)=-\dfrac38<0$. Un calcul direct, détaillé à la question 3, donne $f\left(\dfrac34\right)>0$.
La fonction $f$ est strictement croissante et $f\left(\dfrac12\right)<f(\alpha)<f\left(\dfrac34\right)$ avec $f(\alpha)=0$ : elle conserve l'ordre, donc
$$\frac12<\alpha<\frac34.$$
La bonne réponse est la deuxième proposition.`,
          skills: ["TVI", "Unicité", "Stricte monotonie", "Encadrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Sans utiliser la calculatrice, donner la valeur exacte de $f\left(\dfrac34\right)$.`,
          answer: { type: "numeric", value: 11 / 64, tolerance: 0 },
          points: 2,
          solution: r`En remplaçant $x$ par $\dfrac34$ :
$$f\left(\frac34\right)=\left(\frac34\right)^3+\frac34-1=\frac{27}{64}+\frac34-1.$$
Réduisons au dénominateur $64$ :
$$f\left(\frac34\right)=\frac{27}{64}+\frac{48}{64}-\frac{64}{64}=\frac{27+48-64}{64}=\frac{11}{64}.$$
La fraction est irréductible (car $11$ est premier et $64=2^6$ n'est pas divisible par $11$). Comme $64=2^6$, le nombre $\dfrac{11}{64}$ est dyadique et son écriture décimale exacte est $0{,}171875$. On remarque que $f\left(\dfrac34\right)=\dfrac{11}{64}>0$, ce qui est cohérent avec la localisation de $\alpha$ : $f$ étant strictement croissante et $f(\alpha)=0$, on a bien $\alpha<\dfrac34$.
**Réponse :** $\dfrac{11}{64}=0{,}171875$.`,
          skills: ["Calcul de valeurs", "Fractions", "Puissances", "Fonction polynôme"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Théorème de la bijection et fonction racine
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Théorème de la bijection et fonction racine",
      statement: r`On considère la fonction $g$ définie sur $[0\,;\,+\infty[$ par
$$g(x)=x+\sqrt{x}.$$
On note $\mathcal{C}_g$ sa courbe représentative dans un repère orthonormé. L'objectif est d'établir que $g$ réalise une bijection de $[0\,;\,+\infty[$ sur un intervalle à déterminer, puis d'utiliser sa bijection réciproque $g^{-1}$ pour résoudre des équations.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`La fonction $g$ réalise une bijection de $[0\,;\,+\infty[$ sur lequel des ensembles suivants ?`,
          options: [
            r`$[0\,;\,+\infty[$`,
            r`$]0\,;\,+\infty[$`,
            r`$[0\,;\,1]$`,
            r`$\mathbb{R}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`**Continuité.** La fonction $x\mapsto x$ est continue sur $[0\,;\,+\infty[$, la fonction racine carrée est continue sur $[0\,;\,+\infty[$ (continuité à droite en $0$, et en tout point $a>0$). Leur somme $g$ est donc continue sur $[0\,;\,+\infty[$.

**Stricte monotonie.** Soient $0\leqslant x<y$. Alors $\sqrt{x}<\sqrt{y}$ (la fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$) et $x<y$. En additionnant ces deux inégalités strictes :
$$g(x)=x+\sqrt{x}<y+\sqrt{y}=g(y).$$
La fonction $g$ est donc strictement croissante sur $[0\,;\,+\infty[$.

**Image.** On a $g(0)=0+0=0$. De plus, pour tout $x\geqslant 0$, $g(x)=x+\sqrt{x}\geqslant x$, donc $\displaystyle\lim_{x\to+\infty}g(x)=+\infty$ (par comparaison). La fonction $g$ est continue et strictement croissante sur $[0\,;\,+\infty[$ : d'après le théorème de la bijection, elle réalise une bijection de $[0\,;\,+\infty[$ sur son intervalle image $g([0\,;\,+\infty[)=[g(0)\,;\,\lim_{+\infty}g[=[0\,;\,+\infty[$.

La bonne réponse est $[0\,;\,+\infty[$ (première proposition).`,
          skills: ["Théorème de la bijection", "Continuité", "Stricte monotonie", "Fonction racine carrée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $[0\,;\,+\infty[$ l'équation $g(x)=6$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.25,
          solution: r`Comme $g$ est une bijection de $[0\,;\,+\infty[$ sur $[0\,;\,+\infty[$ (question 1), l'équation $g(x)=6$ admet une unique solution dans $[0\,;\,+\infty[$.

Posons $t=\sqrt{x}$ ; comme $x\geqslant 0$, on a $t\geqslant 0$ et $x=t^2$. L'équation devient
$$t^2+t=6\iff t^2+t-6=0.$$
Le discriminant vaut $\Delta=1^2-4\times1\times(-6)=1+24=25>0$, d'où les racines
$$t_1=\frac{-1-5}{2}=-3\qquad\text{et}\qquad t_2=\frac{-1+5}{2}=2.$$
La condition $t\geqslant 0$ élimine $t_1=-3$ ; on retient $t=2$, d'où $x=t^2=4$. Vérification : $g(4)=4+\sqrt4=4+2=6$.

**Réponse :** $x=4$, unique solution.`,
          skills: ["Théorème de la bijection", "Changement de variable", "Équation du second degré"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Indiquer toutes les propositions vraies.`,
          options: [
            r`$g^{-1}(6)=4$.`,
            r`$g^{-1}(2)=1$.`,
            r`$g^{-1}(3)=2$.`,
            r`$g^{-1}(0)=0$.`,
            r`Pour tout réel $x\geqslant 0$, $g^{-1}(x)=x-2$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`Rappelons que $g^{-1}(y)=x$ équivaut à $g(x)=y$ (avec $x\geqslant 0$ et $y\geqslant 0$).

**Proposition 1.** On a $g(4)=4+\sqrt4=4+2=6$, donc $g^{-1}(6)=4$. Proposition vraie.

**Proposition 2.** On a $g(1)=1+\sqrt1=2$, donc $g^{-1}(2)=1$. Proposition vraie.

**Proposition 3.** On a $g(2)=2+\sqrt2\approx 3{,}414\neq 3$, donc $g^{-1}(3)\neq 2$. (La valeur exacte est $g^{-1}(3)=\left(\dfrac{-1+\sqrt{13}}{2}\right)^2$.) Proposition fausse.

**Proposition 4.** On a $g(0)=0+0=0$, donc $g^{-1}(0)=0$. Proposition vraie.

**Proposition 5.** Si l'on avait $g^{-1}(x)=x-2$ pour tout $x\geqslant 0$, alors en $x=2$ on aurait $g^{-1}(2)=0$, ce qui contredit la proposition 2 ($g^{-1}(2)=1$). Proposition fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Bijection réciproque", "Théorème de la bijection", "Équations"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 4 — Méthode de Newton
    // -----------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Méthode de Newton",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=x^3+3x-2.$$
On admet que $f$ est dérivable sur $\mathbb{R}$, que $f'(x)>0$ pour tout réel $x$, et que l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $\mathbb{R}$. La méthode de Newton consiste à construire une suite $(x_n)$ d'approximations de $\alpha$ en posant $x_0$ choisi et, pour tout entier $n\geqslant 0$,
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.$$
Géométriquement, $x_{n+1}$ est l'abscisse du point d'intersection de la tangente à la courbe de $f$ au point d'abscisse $x_n$ avec l'axe des abscisses. On choisit $x_0=1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3*x^2+3", variable: "x" },
          points: 1,
          solution: r`La fonction $f$ est une fonction polynôme, dérivable sur $\mathbb{R}$. Sa dérivée s'obtient terme à terme :
$$(x^3)'=3x^2,\qquad (3x)'=3,\qquad (-2)'=0.$$
Ainsi, pour tout réel $x$,
$$f'(x)=3x^2+3.$$
On vérifie bien que $f'(x)\geqslant 3>0$ pour tout réel $x$ (car $3x^2\geqslant 0$).
**Réponse :** $f'(x)=3x^2+3$.`,
          skills: ["Dérivation", "Fonction polynôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Que vaut $x_1$ ?`,
          options: [
            r`$x_1=\dfrac12$`,
            r`$x_1=\dfrac23$`,
            r`$x_1=\dfrac34$`,
            r`$x_1=1$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1,
          solution: r`Par définition,
$$x_1=x_0-\frac{f(x_0)}{f'(x_0)}.$$
Or $x_0=1$, et
$$f(1)=1^3+3\times 1-2=1+3-2=2,\qquad f'(1)=3\times 1^2+3=6.$$
Ainsi
$$x_1=1-\frac{2}{6}=1-\frac13=\frac23.$$
La bonne réponse est $x_1=\dfrac23$ (deuxième proposition).`,
          skills: ["Méthode de Newton", "Calcul de valeurs", "Fractions"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Donner une valeur approchée de $x_2$ arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 0.598, tolerance: 0.0005 },
          points: 1.25,
          solution: r`On applique la formule de Newton au rang $1$ :
$$x_2=x_1-\frac{f(x_1)}{f'(x_1)}.$$
D'après la question 2, $x_1=\dfrac23$. Calculons :
$$f\left(\frac23\right)=\left(\frac23\right)^3+3\times\frac23-2=\frac{8}{27}+2-2=\frac{8}{27},$$
$$f'\left(\frac23\right)=3\times\left(\frac23\right)^2+3=3\times\frac49+3=\frac43+3=\frac{13}{3}.$$
Ainsi
$$x_2=\frac23-\frac{\dfrac{8}{27}}{\dfrac{13}{3}}=\frac23-\frac{8}{27}\times\frac{3}{13}=\frac23-\frac{8}{117}=\frac{78}{117}-\frac{8}{117}=\frac{70}{117}.$$
Or
$$x_2=\frac{70}{117}\approx 0{,}5982906.$$
Le chiffre des millièmes est $8$ et le chiffre suivant est $2<5$, donc l'arrondi à $10^{-3}$ est $0{,}598$.
**Réponse :** $x_2=\dfrac{70}{117}\approx 0{,}598$.`,
          skills: ["Méthode de Newton", "Calcul fractionnaire", "Arrondi"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Indiquer toutes les propositions vraies.`,
          options: [
            r`L'équation $f(x)=0$ admet une unique solution $\alpha$ dans $\mathbb{R}$.`,
            r`$f\left(\dfrac12\right)=-\dfrac38$.`,
            r`$\alpha\in\left]\dfrac12\,;\,1\right[$.`,
            r`$x_2=\dfrac{70}{117}$.`,
            r`La fonction $f$ est strictement décroissante sur $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1,
          solution: r`**Proposition 1.** C'est rappelé dans l'énoncé : $f'(x)=3x^2+3>0$ sur $\mathbb{R}$, donc $f$ est continue et strictement croissante sur $\mathbb{R}$ ; de plus $\displaystyle\lim_{x\to-\infty}f(x)=-\infty$ et $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$. Le théorème de la bijection (ou le TVI avec l'unicité) assure l'existence d'une unique solution $\alpha$ à $f(x)=0$. Proposition vraie.

**Proposition 2.** En $x=\dfrac12$ :
$$f\left(\frac12\right)=\frac18+\frac32-2=\frac18+\frac{12}{8}-\frac{16}{8}=-\frac38.$$
Proposition vraie.

**Proposition 3.** On a $f\left(\dfrac12\right)=-\dfrac38<0$ et $f(1)=2>0$. La fonction $f$ est continue et strictement croissante sur $\left[\dfrac12\,;\,1\right]$, donc le TVI assure l'existence de $\alpha$ dans cet intervalle, et l'unicité fait que c'est l'unique solution. Plus précisément, $f\left(\dfrac12\right)<0$, donc $\alpha\in\left]\dfrac12\,;\,1\right[$. Proposition vraie.

**Proposition 4.** C'est le calcul de la question 3 : $x_2=\dfrac{70}{117}$. Proposition vraie.

**Proposition 5.** On a $f'(x)=3x^2+3>0$ pour tout réel $x$, donc $f$ est strictement croissante (et non décroissante) sur $\mathbb{R}$. Proposition fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Méthode de Newton", "TVI", "Stricte monotonie", "Calcul de valeurs"],
        },
      ],
    },
  ],
};

export default exam;
