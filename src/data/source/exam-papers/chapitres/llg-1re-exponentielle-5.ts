import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonction exponentielle n°5 (défi).
 * 1. Automatismes exigeants : simplification, somme de solutions, inéquation produit ;
 * 2. Étude de f(x) = (x^2 + 1)e^{-x} et inégalité e^x >= x^2 + 1 ;
 * 3. Encadrement de (1 + 1/n)^n par e et majoration de e - u_n ;
 * 4. Inégalité renforcée e^x >= 1 + x + x^2/2 (question pour aller plus loin).
 */
const exam: Exam = {
  id: "llg-1re-exponentielle-5",
  levelId: "premiere",
  chapterId: "1re-exponentielle",
  title: "Devoir type LLG / Henry-IV — Fonction exponentielle (1re spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes exigeants, étude de (x^2 + 1)e^{-x} et inégalité e^x >= x^2 + 1, encadrement de (1 + 1/n)^n par e avec majoration de l'erreur, inégalité renforcée e^x >= 1 + x + x^2/2. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Fonction exponentielle", "Inégalités", "Majoration", "Suites"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes exigeants",
      statement: r`Cet exercice regroupe trois questions indépendantes portant sur les propriétés algébriques et la stricte croissance de la fonction exponentielle. On rappelle que $\mathrm{e}^a = \mathrm{e}^b \iff a = b$ et que, pour tout réel $x$, $\mathrm{e}^x > 0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour tout réel $x$, l'expression $\dfrac{\mathrm{e}^{x+1} - \mathrm{e}^{x-1}}{\mathrm{e}^{x} + \mathrm{e}^{x-1}}$ est égale à :`,
          options: [
            r`$\mathrm{e} - 1$`,
            r`$\mathrm{e}$`,
            r`$\mathrm{e} + 1$`,
            r`$1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Factorisons le numérateur et le dénominateur par $\mathrm{e}^{x-1} > 0$. On a $\mathrm{e}^{x+1} = \mathrm{e}^{x-1}\,\mathrm{e}^{2}$ et $\mathrm{e}^{x} = \mathrm{e}^{x-1}\,\mathrm{e}^{1}$, donc
$$\dfrac{\mathrm{e}^{x+1} - \mathrm{e}^{x-1}}{\mathrm{e}^{x} + \mathrm{e}^{x-1}} = \dfrac{\mathrm{e}^{x-1}\left(\mathrm{e}^{2} - 1\right)}{\mathrm{e}^{x-1}\left(\mathrm{e} + 1\right)} = \dfrac{\mathrm{e}^{2} - 1}{\mathrm{e} + 1}.$$
Or $\mathrm{e}^2 - 1 = (\mathrm{e} - 1)(\mathrm{e} + 1)$. En simplifiant par $\mathrm{e} + 1 \neq 0$ :
$$\dfrac{\mathrm{e}^{2} - 1}{\mathrm{e} + 1} = \mathrm{e} - 1.$$
L'expression ne dépend pas de $x$ et vaut $\mathrm{e} - 1$. La bonne réponse est la première proposition. On peut contrôler pour $x = 0$ : le quotient vaut $\dfrac{\mathrm{e} - \mathrm{e}^{-1}}{1 + \mathrm{e}^{-1}} = \dfrac{\mathrm{e}^2 - 1}{\mathrm{e} + 1} = \mathrm{e} - 1$.`,
          skills: ["Factorisation", "Exposants", "Simplification"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{x^2} = \mathrm{e}^{x+2}$, puis donner la somme de ses solutions.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`Par stricte croissance (donc injectivité) de la fonction exponentielle,
$$\mathrm{e}^{x^2} = \mathrm{e}^{x+2} \iff x^2 = x + 2 \iff x^2 - x - 2 = 0.$$
Calculons le discriminant : $\Delta = (-1)^2 - 4 \times 1 \times (-2) = 1 + 8 = 9 = 3^2$. Les solutions sont
$$x_1 = \dfrac{1 - 3}{2} = -1, \qquad x_2 = \dfrac{1 + 3}{2} = 2.$$
L'ensemble des solutions est $S = \{-1\,;\,2\}$. Leur somme vaut
$$(-1) + 2 = 1.$$
Vérification : pour $x = -1$, $x^2 = 1$ et $x + 2 = 1$ ; pour $x = 2$, $x^2 = 4$ et $x + 2 = 4$. Dans les deux cas les exposants sont bien égaux. La somme demandée est $1$.`,
          skills: ["Équation exponentielle", "Second degré", "Somme des racines"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\left(\mathrm{e}^{x} - 1\right)\left(\mathrm{e}^{x} + 2\right) \leqslant 0$. Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left]-\infty\,;\,0\right]$`,
            r`$\left[0\,;\,+\infty\right[$`,
            r`$\left[-2\,;\,1\right]$`,
            r`$\left[0\,;\,1\right]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Étudions le signe de chaque facteur. Pour tout réel $x$, $\mathrm{e}^x > 0$, donc
$$\mathrm{e}^{x} + 2 > 2 > 0.$$
Le facteur $\mathrm{e}^x + 2$ est strictement positif sur $\mathbb{R}$ : le produit a donc le signe de $\mathrm{e}^x - 1$. Or
$$\mathrm{e}^{x} - 1 \leqslant 0 \iff \mathrm{e}^{x} \leqslant 1 = \mathrm{e}^{0} \iff x \leqslant 0,$$
par stricte croissance de l'exponentielle. Ainsi,
$$\left(\mathrm{e}^{x} - 1\right)\left(\mathrm{e}^{x} + 2\right) \leqslant 0 \iff x \leqslant 0,$$
et l'ensemble des solutions est $\left]-\infty\,;\,0\right]$.

Les autres propositions sont fausses : $\left[0\,;\,+\infty\right[$ est l'ensemble des solutions de l'inéquation opposée $\geqslant 0$ ; $\left[-2\,;\,1\right]$ et $\left[0\,;\,1\right]$ contiennent des réels strictement positifs qui ne conviennent pas (par exemple $x = 1$ donne $(\mathrm{e}-1)(\mathrm{e}+2) > 0$). La bonne réponse est la première proposition.`,
          skills: ["Inéquation", "Signe d'un produit", "Stricte croissance"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — La fonction (x² + 1)e^{-x}",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = \left(x^2 + 1\right)\mathrm{e}^{-x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que $\left(\mathrm{e}^{-x}\right)' = -\mathrm{e}^{-x}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$, puis exprimer $f'(x)$ en fonction de $x$ (on écrira exp(...) pour l'exponentielle).`,
          answer: { type: "expression", expected: "-(x-1)^2*exp(-x)", variable: "x" },
          points: 2,
          solution: r`La fonction $x \mapsto x^2 + 1$ est dérivable sur $\mathbb{R}$, de dérivée $2x$, et $x \mapsto \mathrm{e}^{-x}$ est dérivable sur $\mathbb{R}$, de dérivée $-\mathrm{e}^{-x}$. Par produit, $f$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x) = 2x\,\mathrm{e}^{-x} + \left(x^2 + 1\right)\left(-\mathrm{e}^{-x}\right).$$
On factorise par $\mathrm{e}^{-x}$ :
$$f'(x) = \left(2x - x^2 - 1\right)\mathrm{e}^{-x} = -\left(x^2 - 2x + 1\right)\mathrm{e}^{-x} = -(x-1)^2\,\mathrm{e}^{-x}.$$
L'expression demandée est donc $f'(x) = -(x-1)^2\mathrm{e}^{-x}$.`,
          skills: ["Dérivée", "Produit", "Identité remarquable"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant l'expression de $f'(x)$ obtenue à la question 1, déterminer son signe sur $\mathbb{R}$ et en déduire le sens de variation de $f$. Quelle affirmation est vraie ?`,
          options: [
            r`$f$ est strictement croissante sur $\mathbb{R}$.`,
            r`$f$ est strictement décroissante sur $\mathbb{R}$.`,
            r`$f$ est décroissante sur $]-\infty\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.`,
            r`$f$ est croissante sur $]-\infty\,;\,1]$ et décroissante sur $[1\,;\,+\infty[$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`On a $f'(x) = -(x-1)^2\,\mathrm{e}^{-x}$. Pour tout réel $x$, $(x-1)^2 \geqslant 0$ et $\mathrm{e}^{-x} > 0$, donc
$$f'(x) = -(x-1)^2\,\mathrm{e}^{-x} \leqslant 0.$$
De plus, $f'(x) = 0$ si et seulement si $x = 1$. La dérivée est donc négative sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$, et ne s'annule qu'en un seul point. La fonction $f$ est donc strictement décroissante sur $\mathbb{R}$ (l'annulation isolée de la dérivée en $x = 1$ ne crée ni palier ni changement de sens de variation). La bonne réponse est la deuxième proposition.

On peut vérifier : $f(-1) = 2\mathrm{e} \approx 5{,}44$, $f(0) = 1$, $f(1) = 2\mathrm{e}^{-1} \approx 0{,}74$, $f(2) = 5\mathrm{e}^{-2} \approx 0{,}68$ : la fonction décroît bien.`,
          skills: ["Signe de la dérivée", "Variations", "Annulation isolée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant les variations de $f$ établies à la question 2, justifier que, pour tout réel $x$, $f(x) \leqslant f(0)$. Quelle inéquation en déduit-on pour tout réel $x$ ?`,
          options: [
            r`$\mathrm{e}^{x} \geqslant x^2 + 1$`,
            r`$\mathrm{e}^{x} \leqslant x^2 + 1$`,
            r`$\mathrm{e}^{x} \geqslant x^2 + x$`,
            r`$\mathrm{e}^{x} \geqslant x^3 + 1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La fonction $f$ étant strictement décroissante sur $\mathbb{R}$, elle admet un maximum global en $x = 0$. Pour tout réel $x$,
$$f(x) \leqslant f(0) = \left(0^2 + 1\right)\mathrm{e}^{0} = 1.$$
Ainsi,
$$\left(x^2 + 1\right)\mathrm{e}^{-x} \leqslant 1.$$
Comme $\mathrm{e}^{-x} > 0$, on peut multiplier les deux membres par $\mathrm{e}^{x} > 0$ sans changer le sens de l'inégalité :
$$x^2 + 1 \leqslant \mathrm{e}^{x}.$$
On obtient donc $\mathrm{e}^x \geqslant x^2 + 1$ pour tout réel $x$. La bonne réponse est la première proposition.

Les autres propositions sont fausses :
- $\mathrm{e}^x \leqslant x^2 + 1$ pour tout $x$ est faux : pour $x = 1$, $\mathrm{e} \approx 2{,}72 > 2 = 1^2 + 1$ ;
- $\mathrm{e}^x \geqslant x^2 + x$ pour tout $x$ est faux : pour $x = -2$, $x^2 + x = 2$ alors que $\mathrm{e}^{-2} \approx 0{,}135 < 2$ ;
- $\mathrm{e}^x \geqslant x^3 + 1$ pour tout $x$ est faux : pour $x = 2$, $x^3 + 1 = 9$ alors que $\mathrm{e}^{2} \approx 7{,}39 < 9$.

La bonne réponse est la première proposition : pour tout réel $x$, $\mathrm{e}^x \geqslant x^2 + 1$.`,
          skills: ["Maximum", "Inégalité", "Réinvestissement"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Encadrement de (1 + 1/n)^n",
      statement: r`Pour tout entier $n \geqslant 1$, on pose
$$u_n = \left(1 + \dfrac{1}{n}\right)^n.$$
On rappelle l'inégalité fondamentale établie dans le cours : pour tout réel $t$, $\mathrm{e}^{t} \geqslant 1 + t$. L'objectif de l'exercice est d'encadrer $u_n$ par des puissances de $\mathrm{e}$ et de majorer l'écart $\mathrm{e} - u_n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`En appliquant l'inégalité $\mathrm{e}^{t} \geqslant 1 + t$ au réel $t = \dfrac{1}{n}$ (avec $n \geqslant 1$), quelle inégalité obtient-on pour $u_n$ ?`,
          options: [
            r`$u_n \leqslant \mathrm{e}$`,
            r`$u_n \geqslant \mathrm{e}$`,
            r`$u_n \geqslant \mathrm{e}^{n}$`,
            r`$u_n \leqslant 1 + \dfrac{1}{n}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour $n \geqslant 1$, le réel $t = \dfrac{1}{n}$ est strictement positif, donc l'inégalité $\mathrm{e}^{t} \geqslant 1 + t$ est stricte :
$$\mathrm{e}^{1/n} > 1 + \dfrac{1}{n}.$$
Les deux membres sont strictement positifs. En élevant à la puissance $n$ (la fonction $x \mapsto x^n$ est strictement croissante sur $]0\,;\,+\infty[$ pour $n \geqslant 1$), on obtient :
$$\left(\mathrm{e}^{1/n}\right)^n > \left(1 + \dfrac{1}{n}\right)^n.$$
Or $\left(\mathrm{e}^{1/n}\right)^n = \mathrm{e}^{n \times \frac{1}{n}} = \mathrm{e}$. Ainsi
$$u_n = \left(1 + \dfrac{1}{n}\right)^n < \mathrm{e}.$$
La première proposition est vraie.

Les autres sont fausses : $u_n < \mathrm{e}$ exclut $u_n \geqslant \mathrm{e}$ et $u_n \geqslant \mathrm{e}^n$ (car $\mathrm{e}^n \geqslant \mathrm{e}$ pour $n \geqslant 1$). Enfin, pour $n \geqslant 2$, $u_n > 1 + \dfrac{1}{n}$ (par exemple $u_2 = 2{,}25 > 1{,}5$), donc la quatrième est fausse.`,
          skills: ["Inégalité e^t ≥ 1 + t", "Puissances", "Encadrement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En appliquant maintenant l'inégalité $\mathrm{e}^{t} \geqslant 1 + t$ au réel $t = -\dfrac{1}{n+1}$, quelle inégalité obtient-on ?`,
          options: [
            r`$\mathrm{e} \leqslant \left(1 + \dfrac{1}{n}\right)^{n+1}$`,
            r`$\mathrm{e} \geqslant \left(1 + \dfrac{1}{n}\right)^{n+1}$`,
            r`$\mathrm{e} \leqslant \left(1 + \dfrac{1}{n}\right)^{n}$`,
            r`$\mathrm{e} \geqslant \left(1 + \dfrac{1}{n}\right)^{n+2}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour $n \geqslant 1$, on a $-\dfrac{1}{n+1} \in ]-1\,;\,0[$, donc l'inégalité $\mathrm{e}^{t} \geqslant 1 + t$ donne
$$\mathrm{e}^{-\frac{1}{n+1}} \geqslant 1 - \dfrac{1}{n+1} = \dfrac{n}{n+1} > 0.$$
Les deux membres sont strictement positifs ; en passant aux inverses (la fonction $x \mapsto \frac{1}{x}$ est strictement décroissante sur $]0\,;\,+\infty[$), le sens de l'inégalité change :
$$\mathrm{e}^{\frac{1}{n+1}} \leqslant \dfrac{n+1}{n} = 1 + \dfrac{1}{n}.$$
On élève à la puissance $n+1 > 0$ :
$$\mathrm{e} = \left(\mathrm{e}^{\frac{1}{n+1}}\right)^{n+1} \leqslant \left(1 + \dfrac{1}{n}\right)^{n+1}.$$
La première proposition est donc vraie. On en déduit l'encadrement
$$\left(1 + \dfrac{1}{n}\right)^n < \mathrm{e} \leqslant \left(1 + \dfrac{1}{n}\right)^{n+1}.$$
La deuxième proposition est fausse (sens contraire), la troisième aussi (on a $\mathrm{e} > u_n$), et la quatrième est fausse car $\left(1 + \frac{1}{n}\right)^{n+2} > \left(1 + \frac{1}{n}\right)^{n+1} \geqslant \mathrm{e}$.`,
          skills: ["Inverse", "Puissances", "Encadrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant les inégalités obtenues aux questions 1 et 2, montrer que, pour tout entier $n \geqslant 1$,
$$0 \leqslant \mathrm{e} - u_n \leqslant \dfrac{\mathrm{e}}{n}.$$
On donne $2{,}718 < \mathrm{e} < 2{,}719$. Déterminer le plus petit entier $n \geqslant 1$ tel que le majorant $\dfrac{\mathrm{e}}{n}$ soit inférieur ou égal à $10^{-2}$.`,
          answer: { type: "numeric", value: 272, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 1, $u_n < \mathrm{e}$, donc $\mathrm{e} - u_n > 0$. D'après la question 2,
$$\mathrm{e} \leqslant \left(1 + \dfrac{1}{n}\right)^{n+1} = \left(1 + \dfrac{1}{n}\right)^n\left(1 + \dfrac{1}{n}\right) = u_n\left(1 + \dfrac{1}{n}\right).$$
Ainsi,
$$\mathrm{e} - u_n \leqslant u_n\left(1 + \dfrac{1}{n}\right) - u_n = \dfrac{u_n}{n}.$$
Comme $u_n < \mathrm{e}$, on obtient $\dfrac{u_n}{n} < \dfrac{\mathrm{e}}{n}$, d'où
$$0 < \mathrm{e} - u_n \leqslant \dfrac{\mathrm{e}}{n}.$$

Cherchons le plus petit entier $n \geqslant 1$ tel que $\dfrac{\mathrm{e}}{n} \leqslant 10^{-2}$, c'est-à-dire $\mathrm{e} \leqslant 10^{-2}\,n$, ou encore $n \geqslant 100\,\mathrm{e}$. Avec $2{,}718 < \mathrm{e} < 2{,}719$, on a
$$271{,}8 < 100\,\mathrm{e} < 271{,}9.$$
Le plus petit entier vérifiant $n \geqslant 100\,\mathrm{e}$ est donc $n = 272$. Vérifions : $\dfrac{\mathrm{e}}{272} < \dfrac{2{,}719}{272} \approx 0{,}009\,996 < 10^{-2}$, alors que $\dfrac{\mathrm{e}}{271} > \dfrac{2{,}718}{271} \approx 0{,}010\,03 > 10^{-2}$. La valeur demandée est $272$.`,
          skills: ["Majoration", "Inégalité", "Encadrement de e"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Vers une inégalité renforcée",
      statement: r`On admet que, pour tout réel $x$, $\mathrm{e}^{x} \geqslant 1 + x$, avec égalité si et seulement si $x = 0$. Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = \mathrm{e}^{x} - 1 - x - \dfrac{x^2}{2}.$$
L'objectif est d'étudier le signe de $f$ et d'en déduire une inégalité plus fine que $\mathrm{e}^x \geqslant 1 + x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$ (on écrira exp(x) pour $\mathrm{e}^x$).`,
          answer: { type: "expression", expected: "exp(x)-1-x", variable: "x" },
          points: 1.75,
          solution: r`La fonction $f$ est la somme de $x \mapsto \mathrm{e}^x$, de la fonction constante $-1$, de $x \mapsto -x$ et de $x \mapsto -\dfrac{x^2}{2}$ : elle est donc dérivable sur $\mathbb{R}$. Pour tout réel $x$,
$$f'(x) = \mathrm{e}^{x} - 0 - 1 - \dfrac{2x}{2} = \mathrm{e}^{x} - 1 - x.$$
L'expression demandée est $f'(x) = \mathrm{e}^{x} - 1 - x$.`,
          skills: ["Dérivée", "Exponentielle", "Polynôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant l'expression de $f'(x)$ obtenue à la question 1 et à l'aide de l'inégalité admise $\mathrm{e}^{x} \geqslant 1 + x$, déterminer le signe de $f'(x)$ sur $\mathbb{R}$. Quelle affirmation est vraie ?`,
          options: [
            r`$f'(x) \geqslant 0$ pour tout réel $x$, avec égalité seulement en $x = 0$.`,
            r`$f'(x) \leqslant 0$ pour tout réel $x$, avec égalité seulement en $x = 0$.`,
            r`$f'(x)$ change de signe en $x = 0$.`,
            r`$f'(x) > 0$ pour tout réel $x$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`On a $f'(x) = \mathrm{e}^x - 1 - x = \mathrm{e}^x - (1 + x)$. Or l'inégalité admise affirme précisément que
$$\mathrm{e}^{x} \geqslant 1 + x \quad \text{pour tout réel } x,$$
avec égalité si et seulement si $x = 0$. On en déduit
$$f'(x) \geqslant 0 \quad \text{pour tout réel } x,$$
l'égalité $f'(x) = 0$ n'ayant lieu qu'en $x = 0$. La dérivée est positive sur $\mathbb{R}$ et ne s'annule qu'en un seul point : elle ne change pas de signe. La première proposition est vraie; les trois autres sont fausses (en particulier $f'(0) = 0$, donc $f'(x) > 0$ pour tout $x$ est faux).`,
          skills: ["Signe", "Inégalité e^x ≥ 1 + x", "Dérivée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant le signe de $f'(x)$ établi à la question 2, déterminer le sens de variation de $f$ sur $\mathbb{R}$, puis montrer que $f(x) \geqslant 0$ pour tout $x \geqslant 0$ et $f(x) \leqslant 0$ pour tout $x \leqslant 0$. Donner la valeur de $f(1)$ arrondie à $10^{-2}$ près (on donne $\mathrm{e} \approx 2{,}718$).`,
          answer: { type: "numeric", value: 0.22, tolerance: 0.005 },
          points: 1,
          solution: r`D'après la question précédente, $f'(x) \geqslant 0$ pour tout réel $x$, avec égalité seulement en $0$ : la fonction $f$ est donc strictement croissante sur $\mathbb{R}$. On calcule
$$f(0) = \mathrm{e}^{0} - 1 - 0 - 0 = 0.$$
Ainsi :
- pour $x \geqslant 0$ : $f(x) \geqslant f(0) = 0$ ;
- pour $x \leqslant 0$ : $f(x) \leqslant f(0) = 0$.

En particulier, pour $x = 1$,
$$f(1) = \mathrm{e} - 1 - 1 - \dfrac{1}{2} = \mathrm{e} - \dfrac{5}{2}.$$
Avec $\mathrm{e} \approx 2{,}718\,28$, on obtient
$$f(1) \approx 2{,}718\,28 - 2{,}5 = 0{,}218\,28.$$
Arrondie à $10^{-2}$ près, la valeur demandée est $f(1) \approx 0{,}22$ (et $f(1) > 0$, ce qui est cohérent avec $1 \geqslant 0$).`,
          skills: ["Variations", "Signe", "Calcul numérique"],
        },
        {
          id: "4",
          label: "4. (pour aller plus loin)",
          prompt: r`Pour finir, parmi les quatre affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x \geqslant 0$, $\mathrm{e}^{x} \geqslant 1 + x + \dfrac{x^2}{2}$.`,
            r`Pour tout réel $x \leqslant 0$, $\mathrm{e}^{x} \leqslant 1 + x + \dfrac{x^2}{2}$.`,
            r`$\mathrm{e}^{0{,}1} \geqslant 1{,}105$.`,
            r`L'inégalité $\mathrm{e}^{x} \geqslant 1 + x + \dfrac{x^2}{2}$ est vraie pour tout réel $x$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`Reprenons chaque affirmation.
- Pour $x \geqslant 0$, on a $f(x) \geqslant 0$, c'est-à-dire $\mathrm{e}^x - 1 - x - \dfrac{x^2}{2} \geqslant 0$ : la première affirmation est vraie.
- Pour $x \leqslant 0$, on a $f(x) \leqslant 0$, ce qui donne $\mathrm{e}^x \leqslant 1 + x + \dfrac{x^2}{2}$ : la deuxième affirmation est vraie.
- Pour $x = 0{,}1 \geqslant 0$, l'inégalité de la première affirmation donne
$$\mathrm{e}^{0{,}1} \geqslant 1 + 0{,}1 + \dfrac{0{,}1^2}{2} = 1 + 0{,}1 + 0{,}005 = 1{,}105.$$
La troisième affirmation est vraie (l'inégalité est même stricte car $0{,}1 \neq 0$).
- La quatrième affirmation est fausse : pour $x = -1 < 0$, on a $f(-1) \leqslant 0$, c'est-à-dire
$$\mathrm{e}^{-1} \leqslant 1 - 1 + \dfrac{1}{2} = \dfrac{1}{2},$$
et en fait $\mathrm{e}^{-1} \approx 0{,}368 < 0{,}5$, donc $\mathrm{e}^{-1} \geqslant 0{,}5$ est faux. L'inégalité renforcée n'est vraie que pour $x \geqslant 0$.

Les affirmations vraies sont la première, la deuxième et la troisième.`,
          skills: ["Inégalité renforcée", "Disjonction de cas", "Contre-exemple"],
        },
      ],
    },
  ],
};

export default exam;
