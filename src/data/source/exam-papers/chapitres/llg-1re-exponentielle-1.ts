import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonction exponentielle n°1.
 * 1. Propriétés algébriques et équations exponentielles ;
 * 2. Étude de f(x) = (x + 2)e^{-x}, tangente et zéro ;
 * 3. Suite géométrique modélisant une population de bactéries.
 */
const exam: Exam = {
  id: "llg-1re-exponentielle-1",
  levelId: "premiere",
  chapterId: "1re-exponentielle",
  title: "Devoir type LLG / Henry-IV — Fonction exponentielle (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : propriétés algébriques et équations exponentielles, étude d'une fonction du type (x + 2)e^{-x} avec tangente, suite géométrique et croissance d'une population. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Fonction exponentielle", "Suites géométriques", "Modélisation"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Propriétés algébriques et équations",
      statement: r`Dans tout l'exercice, $x$ désigne un réel. On rappelle que la fonction exponentielle est l'unique fonction dérivable sur $\mathbb{R}$ vérifiant $f' = f$ et $f(0) = 1$, et que pour tous réels $a$ et $b$ on a $\mathrm{e}^{a+b} = \mathrm{e}^a\,\mathrm{e}^b$ et $\mathrm{e}^{-a} = \dfrac{1}{\mathrm{e}^a}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Simplifier l'expression
$$A(x) = \dfrac{\mathrm{e}^{2x+1}\,\mathrm{e}^{-x}}{\mathrm{e}^{x-3}}$$
et donner sa valeur exacte (elle ne dépend pas de $x$). On écrira le résultat sous la forme d'une puissance de $\mathrm{e}$.`,
          answer: { type: "numeric", value: Math.exp(4) },
          points: 1.5,
          solution: r`On additionne ou retranche les exposants en utilisant $\mathrm{e}^{a+b} = \mathrm{e}^a\mathrm{e}^b$ et $\dfrac{\mathrm{e}^a}{\mathrm{e}^b} = \mathrm{e}^{a-b}$ :
$$A(x) = \mathrm{e}^{(2x+1) + (-x) - (x-3)}.$$
On réduit l'exposant :
$$(2x+1) - x - (x-3) = 2x + 1 - x - x + 3 = 4.$$
Ainsi, pour tout réel $x$,
$$A(x) = \mathrm{e}^{4}.$$
L'expression est bien constante : la valeur exacte demandée est $\mathrm{e}^4$ (soit environ $54{,}60$).`,
          skills: ["Propriétés algébriques", "Exposants", "Simplification"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout réel $x$, laquelle des expressions suivantes est égale à $\mathrm{e}^{2x}$ ?`,
          options: [
            r`$\mathrm{e}^x + \mathrm{e}^x$`,
            r`$\left(\mathrm{e}^x\right)^2$`,
            r`$\mathrm{e}^{x^2}$`,
            r`$2\,\mathrm{e}^x$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1,
          solution: r`Par la règle des exposants, $\mathrm{e}^a\,\mathrm{e}^b = \mathrm{e}^{a+b}$. En prenant $a = b = x$ :
$$\left(\mathrm{e}^x\right)^2 = \mathrm{e}^x \times \mathrm{e}^x = \mathrm{e}^{x+x} = \mathrm{e}^{2x}.$$
La deuxième proposition est donc vraie.

Les autres sont fausses :
- $\mathrm{e}^x + \mathrm{e}^x = 2\mathrm{e}^x \neq \mathrm{e}^{2x}$ (on additionne deux termes, on ne multiplie pas) ;
- $\mathrm{e}^{x^2} \neq \mathrm{e}^{2x}$ en général : par exemple pour $x = 3$, $\mathrm{e}^{9} \neq \mathrm{e}^{6}$ ;
- $2\mathrm{e}^x \neq \mathrm{e}^{2x}$ : pour $x = 0$, $2\mathrm{e}^0 = 2$ alors que $\mathrm{e}^0 = 1$.

La bonne réponse est la deuxième proposition.`,
          skills: ["Propriétés algébriques", "Puissances de e"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{2x-1} = \mathrm{e}^{x+3}$. Donner la valeur de l'unique solution.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction exponentielle est strictement croissante sur $\mathbb{R}$ (sa dérivée est $\mathrm{e}^x > 0$), donc deux exponentielles sont égales si et seulement si leurs exposants sont égaux :
$$\mathrm{e}^{2x-1} = \mathrm{e}^{x+3} \iff 2x - 1 = x + 3.$$
On résout cette équation du premier degré :
$$2x - x = 3 + 1 \iff x = 4.$$
Vérification : pour $x = 4$, $2x - 1 = 7$ et $x + 3 = 7$, donc les deux membres valent $\mathrm{e}^7$. L'équation admet donc une unique solution, $x = 4$.`,
          skills: ["Équation exponentielle", "Stricte croissance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\mathrm{e}^{x^2} \leqslant \mathrm{e}^{3x}$. En déduire la somme des entiers relatifs solutions de cette inéquation.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 2,
          solution: r`Par stricte croissance de la fonction exponentielle,
$$\mathrm{e}^{x^2} \leqslant \mathrm{e}^{3x} \iff x^2 \leqslant 3x \iff x^2 - 3x \leqslant 0 \iff x(x-3) \leqslant 0.$$
Le trinôme $x(x-3)$ a pour racines $0$ et $3$ et son coefficient dominant est $1 > 0$ : il est négatif entre ses racines. L'ensemble des solutions est donc
$$S = [0\,;\,3].$$
Les entiers relatifs appartenant à $[0\,;\,3]$ sont $0, 1, 2$ et $3$. Leur somme vaut
$$0 + 1 + 2 + 3 = 6.$$
La somme demandée est donc $6$.`,
          skills: ["Inéquation exponentielle", "Second degré", "Signe"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude d'une fonction exponentielle",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = (x+2)\,\mathrm{e}^{-x}.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé du plan et $T$ la tangente à $\mathcal{C}$ au point d'abscisse $0$. On rappelle que si $u$ et $v$ sont dérivables, alors $(uv)' = u'v + uv'$ et que $\left(\mathrm{e}^{-x}\right)' = -\mathrm{e}^{-x}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$ (on écrira exp(...) pour l'exponentielle).`,
          answer: { type: "expression", expected: "-(x+1)*exp(-x)", variable: "x" },
          points: 2,
          solution: r`La fonction $x \mapsto x+2$ est dérivable sur $\mathbb{R}$ et la fonction $x \mapsto \mathrm{e}^{-x}$ l'est aussi, avec pour dérivée $-\mathrm{e}^{-x}$. Par produit, $f$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x) = 1 \times \mathrm{e}^{-x} + (x+2)\times\left(-\mathrm{e}^{-x}\right).$$
On factorise par $\mathrm{e}^{-x} > 0$ :
$$f'(x) = \mathrm{e}^{-x}\bigl(1 - (x+2)\bigr) = -(x+1)\,\mathrm{e}^{-x}.$$
L'expression demandée est donc $f'(x) = -(x+1)\mathrm{e}^{-x}$.`,
          skills: ["Dérivée", "Produit", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant l'expression de $f'(x)$ obtenue à la question 1, étudier son signe et déterminer les variations de $f$ sur $\mathbb{R}$. Quelle affirmation est vraie ?`,
          options: [
            r`$f$ est strictement croissante sur $\mathbb{R}$.`,
            r`$f$ est strictement décroissante sur $\mathbb{R}$.`,
            r`$f$ est strictement croissante sur $]-\infty\,;\,-1]$ et strictement décroissante sur $[-1\,;\,+\infty[$.`,
            r`$f$ est strictement décroissante sur $]-\infty\,;\,-1]$ et strictement croissante sur $[-1\,;\,+\infty[$.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`On a $f'(x) = -(x+1)\mathrm{e}^{-x}$. Comme $\mathrm{e}^{-x} > 0$ pour tout réel $x$, le signe de $f'(x)$ est l'opposé de celui de $x+1$ :
- si $x < -1$, alors $x+1 < 0$ donc $f'(x) > 0$ ;
- si $x = -1$, alors $f'(x) = 0$ ;
- si $x > -1$, alors $x+1 > 0$ donc $f'(x) < 0$.

La fonction $f$ est donc strictement croissante sur $]-\infty\,;\,-1]$ et strictement décroissante sur $[-1\,;\,+\infty[$. Elle admet un maximum en $x = -1$, qui vaut
$$f(-1) = (-1+2)\mathrm{e}^{1} = \mathrm{e}.$$
La bonne réponse est donc la troisième proposition.`,
          skills: ["Signe de la dérivée", "Variations", "Maximum"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant l'expression de $f'(x)$ obtenue à la question 1, déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $0$, puis donner son ordonnée à l'origine.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`La tangente $T$ au point d'abscisse $0$ a pour équation
$$y = f'(0)(x - 0) + f(0).$$
Calculons les deux valeurs :
$$f(0) = (0+2)\mathrm{e}^{0} = 2 \times 1 = 2,$$
$$f'(0) = -(0+1)\mathrm{e}^{0} = -1.$$
Ainsi,
$$T : y = -x + 2.$$
Le coefficient directeur de $T$ est $-1$ et son ordonnée à l'origine (valeur de $y$ pour $x = 0$) est $2$. Le point de contact est bien le point de coordonnées $(0\,;\,2)$, qui appartient à $\mathcal{C}$. La valeur demandée est $2$.`,
          skills: ["Tangente", "Nombre dérivé"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $f(x) = 0$. Donner la valeur de la solution.`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout réel $x$, $\mathrm{e}^{-x} > 0$, donc le produit $(x+2)\mathrm{e}^{-x}$ ne peut être nul que si son premier facteur l'est :
$$f(x) = 0 \iff (x+2)\mathrm{e}^{-x} = 0 \iff x + 2 = 0 \iff x = -2.$$
L'équation admet donc une unique solution, $x = -2$. On vérifie que $f(-2) = (-2+2)\mathrm{e}^{2} = 0$ : la courbe $\mathcal{C}$ coupe l'axe des abscisses au seul point de coordonnées $(-2\,;\,0)$.`,
          skills: ["Équation", "Signe de l'exponentielle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Suite géométrique et croissance bactérienne",
      statement: r`Une culture de bactéries est observée en laboratoire. On note $u_n$ l'effectif de la culture, exprimé en milliers de bactéries, au bout de $n$ heures, pour $n \in \mathbb{N}$. À l'instant initial, $u_0 = 2$ (soit $2\,000$ bactéries) et, pour tout entier naturel $n$,
$$u_{n+1} = \mathrm{e}^{0{,}5}\,u_n.$$
On rappelle que pour tous réels $a$ et $b$, $\left(\mathrm{e}^a\right)^n = \mathrm{e}^{na}$ pour $n \in \mathbb{N}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que la suite $(u_n)$ est géométrique et exprimer $u_n$ en fonction de $n$ pour tout entier naturel $n$ (on écrira exp(...) pour l'exponentielle).`,
          answer: { type: "expression", expected: "2*exp(0.5*n)", variable: "n" },
          points: 2.5,
          solution: r`La relation $u_{n+1} = \mathrm{e}^{0{,}5}\,u_n$ montre que chaque terme s'obtient en multipliant le précédent par le nombre constant $q = \mathrm{e}^{0{,}5}$. La suite $(u_n)$ est donc une suite géométrique de raison $q = \mathrm{e}^{0{,}5}$ et de premier terme $u_0 = 2$.

Pour une suite géométrique, $u_n = u_0 \times q^n$, soit ici, pour tout entier naturel $n$,
$$u_n = 2\left(\mathrm{e}^{0{,}5}\right)^n = 2\,\mathrm{e}^{0{,}5n}.$$
Vérification : pour $n = 0$, $u_0 = 2\mathrm{e}^0 = 2$ ; pour $n = 1$, $u_1 = 2\mathrm{e}^{0{,}5} = \mathrm{e}^{0{,}5}u_0$. L'expression demandée est donc $u_n = 2\mathrm{e}^{0{,}5n}$.`,
          skills: ["Suite géométrique", "Terme général", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant l'expression de $u_n$ obtenue à la question 1, déterminer le plus petit entier naturel $n$ tel que $u_n \geqslant 2\,\mathrm{e}^{4}$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 2.5,
          solution: r`D'après ce qui précède,
$$u_n \geqslant 2\mathrm{e}^{4} \iff 2\mathrm{e}^{0{,}5n} \geqslant 2\mathrm{e}^{4} \iff \mathrm{e}^{0{,}5n} \geqslant \mathrm{e}^{4}.$$
Comme $2 > 0$ et que la fonction exponentielle est strictement croissante sur $\mathbb{R}$,
$$\mathrm{e}^{0{,}5n} \geqslant \mathrm{e}^{4} \iff 0{,}5n \geqslant 4 \iff n \geqslant \dfrac{4}{0{,}5} = 8.$$
Le plus petit entier naturel vérifiant cette condition est donc $n = 8$. On peut contrôler : $u_8 = 2\mathrm{e}^{4}$ (égalité) et $u_7 = 2\mathrm{e}^{3{,}5} < 2\mathrm{e}^{4}$. La valeur demandée est $8$.`,
          skills: ["Inéquation", "Stricte croissance", "Suite géométrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout entier naturel $n$, quelle égalité est vraie ?`,
          options: [
            r`$u_{n+2} = \mathrm{e}\,u_n$`,
            r`$u_{n+2} = 2\,u_n$`,
            r`$u_{n+2} = \mathrm{e}^{2}\,u_n$`,
            r`$u_{n+2} = \mathrm{e}^{0{,}5}\,u_n$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.5,
          solution: r`Pour tout entier naturel $n$,
$$u_{n+2} = 2\mathrm{e}^{0{,}5(n+2)} = 2\mathrm{e}^{0{,}5n + 1} = 2\mathrm{e}^{0{,}5n} \times \mathrm{e}^{1} = \mathrm{e}\,u_n.$$
On pouvait aussi remarquer que, pour une suite géométrique de raison $q$, on a $u_{n+2} = q^2 u_n$, avec ici $q^2 = \left(\mathrm{e}^{0{,}5}\right)^2 = \mathrm{e}^{1} = \mathrm{e}$.

Les autres égalités sont fausses :
- $u_{n+2} = 2u_n$ correspondrait à une raison $q$ telle que $q^2 = 2$, ce qui n'est pas le cas ici ;
- $u_{n+2} = \mathrm{e}^2 u_n$ correspondrait à $q^2 = \mathrm{e}^2$, soit $q = \mathrm{e}$, et non $\mathrm{e}^{0{,}5}$ ;
- $u_{n+2} = \mathrm{e}^{0{,}5}u_n = u_{n+1}$, ce qui supposerait la suite constante, ce qu'elle n'est pas.

La bonne réponse est la première proposition. En deux heures, l'effectif est donc multiplié par $\mathrm{e} \approx 2{,}718$.`,
          skills: ["Suite géométrique", "Raison", "Propriétés des exposants"],
        },
      ],
    },
  ],
};

export default exam;
