import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonction exponentielle n°4.
 * 1. Réinvestissement du second degré : f(x) = (x^2 - 2x + 2)e^x ;
 * 2. Suite géométrique u_n = e^{-n} et somme partielle S_n ;
 * 3. Problème : concentration d'un médicament C(t) = 4t e^{-t/2}, maximum et tangente.
 */
const exam: Exam = {
  id: "llg-1re-exponentielle-4",
  levelId: "premiere",
  chapterId: "1re-exponentielle",
  title: "Devoir type LLG / Henry-IV — Fonction exponentielle (1re spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement du second degré avec l'étude de (x^2 - 2x + 2)e^x, suite géométrique de raison e^{-1} et somme de ses termes, problème de pharmacocinétique modélisé par C(t) = 4t e^{-t/2}. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Fonction exponentielle", "Second degré", "Suites géométriques", "Optimisation"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : second degré et exponentielle",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = \left(x^2 - 2x + 2\right)\mathrm{e}^{x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. Cet exercice réinvestit l'étude du signe d'un trinôme du second degré.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les affirmations suivantes sur le trinôme $x^2 - 2x + 2$, laquelle est vraie ?`,
          options: [
            r`Pour tout réel $x$, $x^2 - 2x + 2 > 0$.`,
            r`Pour tout réel $x$, $x^2 - 2x + 2 < 0$.`,
            r`$x^2 - 2x + 2$ s'annule en $x = 1$ et change de signe.`,
            r`$x^2 - 2x + 2$ est négatif sur $]0\,;\,2[$ et positif à l'extérieur.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`On peut utiliser la forme canonique :
$$x^2 - 2x + 2 = (x^2 - 2x + 1) + 1 = (x - 1)^2 + 1.$$
Or $(x-1)^2 \geqslant 0$ pour tout réel $x$, donc $(x-1)^2 + 1 \geqslant 1 > 0$. L'expression est strictement positive sur $\mathbb{R}$.

On peut aussi calculer le discriminant du trinôme $x^2 - 2x + 2$ :
$$\Delta = (-2)^2 - 4 \times 1 \times 2 = 4 - 8 = -4 < 0.$$
Un trinôme du second degré de coefficient dominant $1 > 0$ et de discriminant strictement négatif est strictement positif sur $\mathbb{R}$. Il ne s'annule jamais et ne change pas de signe : les deuxième, troisième et quatrième propositions sont fausses. La première proposition est vraie.`,
          skills: ["Second degré", "Forme canonique", "Signe d'un trinôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et calculer sa dérivée $f'(x)$ (on écrira exp(x) pour $\mathrm{e}^x$).`,
          answer: { type: "expression", expected: "x^2*exp(x)", variable: "x" },
          points: 1.5,
          solution: r`Le trinôme $x \mapsto x^2 - 2x + 2$ est dérivable sur $\mathbb{R}$, de dérivée $2x - 2$, et $x \mapsto \mathrm{e}^x$ est dérivable sur $\mathbb{R}$, de dérivée $\mathrm{e}^x$. Par produit, $f$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x) = (2x - 2)\mathrm{e}^{x} + (x^2 - 2x + 2)\mathrm{e}^{x}.$$
On factorise par $\mathrm{e}^x$ :
$$f'(x) = \left(2x - 2 + x^2 - 2x + 2\right)\mathrm{e}^{x} = x^2\,\mathrm{e}^{x}.$$
Les termes en $x$ et les constantes s'annulent : l'expression demandée est $f'(x) = x^2\mathrm{e}^x$.`,
          skills: ["Dérivée", "Produit", "Réinvestissement second degré"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant l'expression de $f'(x)$ obtenue à la question 2, étudier son signe et en déduire les variations de $f$ sur $\mathbb{R}$. Quelle affirmation est vraie ?`,
          options: [
            r`$f$ est strictement décroissante sur $\mathbb{R}$.`,
            r`$f$ est strictement croissante sur $\mathbb{R}$.`,
            r`$f$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$.`,
            r`$f$ est croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,+\infty[$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Pour tout réel $x$, $f'(x) = x^2\,\mathrm{e}^{x}$. Le facteur $\mathrm{e}^x$ est strictement positif et $x^2 \geqslant 0$, avec $x^2 = 0$ seulement en $x = 0$. Ainsi $f'(x) \geqslant 0$ pour tout réel $x$, et $f'(x) > 0$ sauf en $x = 0$ où elle s'annule.

La fonction $f$ est donc strictement croissante sur $\mathbb{R}$ (le point où la dérivée s'annule sans changer de signe n'interrompt pas la stricte croissance). La deuxième proposition est vraie.

On peut vérifier sur des valeurs : $f(-1) = (1 + 2 + 2)\mathrm{e}^{-1} = 5\mathrm{e}^{-1} \approx 1{,}84$, $f(0) = 2$, $f(1) = (1 - 2 + 2)\mathrm{e} = \mathrm{e} \approx 2{,}72$ : on a bien $f(-1) < f(0) < f(1)$.`,
          skills: ["Signe de la dérivée", "Variations", "Stricte croissance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer $f(2)$ et donner sa valeur exacte en fonction de $\mathrm{e}$.`,
          answer: { type: "numeric", value: 2 * Math.exp(2) },
          points: 2,
          solution: r`On remplace $x$ par $2$ dans l'expression de $f$ :
$$f(2) = \left(2^2 - 2 \times 2 + 2\right)\mathrm{e}^{2} = (4 - 4 + 2)\mathrm{e}^{2} = 2\mathrm{e}^{2}.$$
Ainsi $f(2) = 2\mathrm{e}^{2}$ (soit environ $2 \times 7{,}389 = 14{,}778$). On peut contrôler l'ordre de grandeur : $f(1) = \mathrm{e} \approx 2{,}72$ et $f$ est croissante, donc $f(2) > f(1)$, ce qui est bien le cas. La valeur exacte demandée est $2\mathrm{e}^{2}$.`,
          skills: ["Calcul d'image", "Exponentielle", "Valeur exacte"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Suite géométrique de raison e^{-1}",
      statement: r`Pour tout entier naturel $n$, on pose
$$u_n = \mathrm{e}^{-n} = \dfrac{1}{\mathrm{e}^{n}}.$$
On définit alors la somme
$$S_n = u_0 + u_1 + \cdots + u_n.$$
Ainsi $S_0 = 1$ et $S_1 = 1 + \mathrm{e}^{-1}$. On rappelle que pour tout réel $q \neq 1$ et tout entier naturel $n$, $1 + q + \cdots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la nature de la suite $(u_n)$ ?`,
          options: [
            r`$(u_n)$ est géométrique de raison $\mathrm{e}^{-1}$.`,
            r`$(u_n)$ est géométrique de raison $-\mathrm{e}$.`,
            r`$(u_n)$ est arithmétique de raison $\mathrm{e}^{-1}$.`,
            r`$(u_n)$ est arithmétique de raison $-1$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour tout entier naturel $n$,
$$u_{n+1} = \mathrm{e}^{-(n+1)} = \mathrm{e}^{-n-1} = \mathrm{e}^{-n} \times \mathrm{e}^{-1} = \mathrm{e}^{-1}\,u_n.$$
Le rapport $\dfrac{u_{n+1}}{u_n} = \mathrm{e}^{-1}$ est constant : la suite $(u_n)$ est géométrique de raison $q = \mathrm{e}^{-1}$ et de premier terme $u_0 = \mathrm{e}^0 = 1$. La première proposition est vraie.

La suite n'est pas arithmétique : $u_1 - u_0 = \mathrm{e}^{-1} - 1$ et $u_2 - u_1 = \mathrm{e}^{-2} - \mathrm{e}^{-1}$ sont différentes (la raison d'une suite arithmétique serait $u_1 - u_0 = \mathrm{e}^{-1} - 1$, ni $\mathrm{e}^{-1}$ ni $-1$).`,
          skills: ["Suite géométrique", "Raison", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout entier naturel $n$, donner l'expression de $S_n$ en fonction de $n$ (on écrira exp(...) pour l'exponentielle et la variable sera n).`,
          answer: { type: "expression", expected: "(1-exp(-(n+1)))/(1-exp(-1))", variable: "n" },
          points: 2,
          solution: r`La somme $S_n = u_0 + u_1 + \cdots + u_n$ est la somme des $n+1$ premiers termes de la suite géométrique $(u_n)$ de premier terme $u_0 = 1$ et de raison $q = \mathrm{e}^{-1}$. Comme $q \neq 1$,
$$S_n = u_0\,\dfrac{1 - q^{n+1}}{1 - q} = \dfrac{1 - \left(\mathrm{e}^{-1}\right)^{n+1}}{1 - \mathrm{e}^{-1}} = \dfrac{1 - \mathrm{e}^{-(n+1)}}{1 - \mathrm{e}^{-1}}.$$
On peut aussi écrire $S_n = \dfrac{\mathrm{e} - \mathrm{e}^{-n}}{\mathrm{e} - 1}$ en multipliant numérateur et dénominateur par $\mathrm{e}$. Vérification pour $n = 1$ : $\dfrac{1 - \mathrm{e}^{-2}}{1 - \mathrm{e}^{-1}} = \dfrac{(1-\mathrm{e}^{-1})(1+\mathrm{e}^{-1})}{1-\mathrm{e}^{-1}} = 1 + \mathrm{e}^{-1} = S_1$. L'expression demandée est donc $\dfrac{1 - \mathrm{e}^{-(n+1)}}{1 - \mathrm{e}^{-1}}$.`,
          skills: ["Somme des termes", "Suite géométrique", "Exponentielle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $S_1 = 1 + \mathrm{e}^{-1}$. Donner sa valeur arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 1.368, tolerance: 0.0005 },
          points: 1.5,
          solution: r`On a $\mathrm{e} \approx 2{,}718\,281\,8$, donc
$$\mathrm{e}^{-1} = \dfrac{1}{\mathrm{e}} \approx 0{,}367\,879\,4.$$
Ainsi
$$S_1 = 1 + \mathrm{e}^{-1} \approx 1 + 0{,}367\,879\,4 = 1{,}367\,879\,4.$$
La valeur arrondie à $10^{-3}$ près est donc $S_1 \approx 1{,}368$. On peut vérifier avec la formule de la question 2 : pour $n = 1$, $S_1 = \dfrac{1 - \mathrm{e}^{-2}}{1 - \mathrm{e}^{-1}} \approx \dfrac{0{,}864\,665}{0{,}632\,121} \approx 1{,}368$. La valeur demandée est $1{,}368$.`,
          skills: ["Calcul numérique", "Arrondi", "Inverse de e"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout entier naturel $n$, quelle inégalité est vraie ?`,
          options: [
            r`$S_n < \dfrac{\mathrm{e}}{\mathrm{e}-1}$`,
            r`$S_n > \dfrac{\mathrm{e}}{\mathrm{e}-1}$`,
            r`$S_n < 1$`,
            r`$S_n$ peut être négatif pour $n$ assez grand.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Reprenons l'expression $S_n = \dfrac{1 - \mathrm{e}^{-(n+1)}}{1 - \mathrm{e}^{-1}}$. Pour tout entier naturel $n$, $\mathrm{e}^{-(n+1)} > 0$, donc
$$1 - \mathrm{e}^{-(n+1)} < 1.$$
Comme le dénominateur $1 - \mathrm{e}^{-1} > 0$ (car $\mathrm{e}^{-1} < 1$), on obtient en divisant :
$$S_n < \dfrac{1}{1 - \mathrm{e}^{-1}}.$$
Or
$$\dfrac{1}{1 - \mathrm{e}^{-1}} = \dfrac{1}{\dfrac{\mathrm{e}-1}{\mathrm{e}}} = \dfrac{\mathrm{e}}{\mathrm{e}-1}.$$
Ainsi, pour tout entier naturel $n$, $S_n < \dfrac{\mathrm{e}}{\mathrm{e}-1}$ (qui vaut environ $1{,}582$) : la première proposition est vraie.

La deuxième est fausse (l'inégalité est dans l'autre sens). La troisième est fausse : $S_1 = 1 + \mathrm{e}^{-1} > 1$. Enfin $S_n$ est une somme de termes strictement positifs, donc $S_n > 0$ pour tout $n$ : la quatrième proposition est fausse. La bonne réponse est la première.`,
          skills: ["Majoration", "Somme géométrique", "Inégalité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Concentration d'un médicament dans le sang",
      statement: r`Un patient reçoit une dose d'un médicament. On modélise la concentration plasmatique $C(t)$ de ce médicament, exprimée en mg/L, en fonction du temps $t$ écoulé depuis l'injection, exprimé en heures, par
$$C(t) = 4t\,\mathrm{e}^{-t/2}, \qquad t \geqslant 0.$$
On note $\mathcal{C}$ la courbe représentative de $C$ dans un repère orthonormé (unités : $1$ cm pour une heure en abscisse, $1$ cm pour $1$ mg/L en ordonnée). On rappelle que $\left(\mathrm{e}^{-t/2}\right)' = -\dfrac{1}{2}\mathrm{e}^{-t/2}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $C$ est dérivable sur $[0\,;\,+\infty[$ et donner l'expression de $C'(t)$ en fonction de $t$ (on écrira exp(...) pour l'exponentielle, avec la variable t).`,
          answer: { type: "expression", expected: "(4-2*t)*exp(-t/2)", variable: "t" },
          points: 1.5,
          solution: r`La fonction $t \mapsto 4t$ est dérivable sur $[0\,;\,+\infty[$ et $t \mapsto \mathrm{e}^{-t/2}$ l'est aussi, de dérivée $-\dfrac{1}{2}\mathrm{e}^{-t/2}$. Par produit, $C$ est dérivable sur $[0\,;\,+\infty[$ et, pour tout $t \geqslant 0$,
$$C'(t) = 4\,\mathrm{e}^{-t/2} + 4t \times \left(-\dfrac{1}{2}\mathrm{e}^{-t/2}\right) = 4\,\mathrm{e}^{-t/2} - 2t\,\mathrm{e}^{-t/2}.$$
En factorisant par $\mathrm{e}^{-t/2}$ :
$$C'(t) = (4 - 2t)\,\mathrm{e}^{-t/2}.$$
L'expression demandée est $C'(t) = (4 - 2t)\mathrm{e}^{-t/2}$.`,
          skills: ["Dérivée", "Produit", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant l'expression de $C'(t)$ obtenue à la question 1, étudier son signe sur $[0\,;\,+\infty[$ et dresser le tableau de variations de $C$. En déduire la concentration maximale : donner sa valeur exacte en mg/L.`,
          answer: { type: "numeric", value: 8 * Math.exp(-1) },
          points: 2,
          solution: r`On a $C'(t) = (4 - 2t)\mathrm{e}^{-t/2}$. Comme $\mathrm{e}^{-t/2} > 0$, le signe de $C'(t)$ est celui de $4 - 2t$ :
$$C'(t) > 0 \iff 4 - 2t > 0 \iff t < 2, \qquad C'(t) < 0 \iff t > 2.$$
La fonction $C$ est donc strictement croissante sur $[0\,;\,2]$ et strictement décroissante sur $[2\,;\,+\infty[$. Elle admet un maximum en $t = 2$, dont la valeur est
$$C(2) = 4 \times 2\,\mathrm{e}^{-2/2} = 8\,\mathrm{e}^{-1} = \dfrac{8}{\mathrm{e}}.$$
La concentration maximale vaut donc $\dfrac{8}{\mathrm{e}}$ mg/L (soit environ $2{,}943$ mg/L), atteinte au bout de $2$ heures.`,
          skills: ["Variations", "Maximum", "Exponentielle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant l'expression de $C'(t)$ obtenue à la question 1, déterminer une équation de la tangente $T$ à la courbe $\mathcal{C}$ au point d'abscisse $t = 0$. Quelle est l'équation de $T$ ?`,
          options: [
            r`$y = 4t$`,
            r`$y = 2t$`,
            r`$y = 4t + 4$`,
            r`$y = \dfrac{t}{2}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La tangente à $\mathcal{C}$ au point d'abscisse $0$ a pour équation
$$y = C'(0)(t - 0) + C(0).$$
Calculons $C(0)$ et $C'(0)$ :
$$C(0) = 4 \times 0 \times \mathrm{e}^{0} = 0, \qquad C'(0) = (4 - 2 \times 0)\mathrm{e}^{0} = 4.$$
Ainsi,
$$T : y = 4t + 0 = 4t.$$
La tangente passe par l'origine (le point de coordonnées $(0\,;\,0)$ appartient bien à $\mathcal{C}$) et son coefficient directeur est $4$, ce qui traduit qu'à l'instant initial la concentration augmente au rythme de $4$ mg/L par heure. La bonne réponse est $y = 4t$.`,
          skills: ["Tangente", "Nombre dérivé", "Interprétation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant les résultats précédents sur la concentration $C(t)$, parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`La concentration maximale est atteinte au bout de $2$ heures.`,
            r`$C(2) = \dfrac{8}{\mathrm{e}}$.`,
            r`Pour tout $t \geqslant 0$, $C(t) \leqslant \dfrac{8}{\mathrm{e}}$.`,
            r`Pour tout $t \geqslant 0$, $C(t) \geqslant 0{,}5$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Reprenons chaque affirmation.
- La première est vraie : le tableau de variations montre que $C$ croît jusqu'à $t = 2$ puis décroît, donc le maximum est atteint en $t = 2$.
- La deuxième est vraie : $C(2) = 4 \times 2\,\mathrm{e}^{-1} = \dfrac{8}{\mathrm{e}}$.
- La troisième est vraie : c'est exactement l'énoncé du maximum global de $C$ sur $[0\,;\,+\infty[$ établi à la question 2.
- La quatrième est fausse. En effet, pour $t = 20$,
$$C(20) = 80\,\mathrm{e}^{-10} = \dfrac{80}{\mathrm{e}^{10}}.$$
Or $\mathrm{e} > 2$, donc $\mathrm{e}^{10} > 2^{10} = 1\,024$, et par suite
$$C(20) < \dfrac{80}{1\,024} < 0{,}5.$$
Ainsi la concentration passe en dessous de $0{,}5$ mg/L au bout d'un certain temps (le médicament est éliminé progressivement) : l'affirmation 4 est fausse.

Les affirmations vraies sont la première, la deuxième et la troisième.`,
          skills: ["Maximum", "Majoration", "Comparaison e > 2"],
        },
      ],
    },
  ],
};

export default exam;
