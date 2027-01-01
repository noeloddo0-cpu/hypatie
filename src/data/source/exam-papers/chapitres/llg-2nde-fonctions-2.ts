import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonctions n°2.
 * Trois exercices : ensembles de définition, images et antécédents (6,5 pts) ;
 * fonction affine, parité et extremum (6,5 pts) ; problème comparant deux
 * formules tarifaires (7 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-2nde-fonctions-2",
  levelId: "seconde",
  chapterId: "2nde-fonctions",
  title: "Devoir type LLG / Henry-IV — Fonctions (2de) n°2",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : ensembles de définition et calculs d'images ou d'antécédents, fonction affine, parité et extremum, comparaison de deux formules tarifaires. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Ensemble de définition",
    "Fonction affine",
    "Parité",
    "Comparaison de fonctions",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Ensembles de définition, images et antécédents",
      statement: r`On considère les trois fonctions suivantes :
$$f(x) = \frac{3x + 1}{x - 2}, \qquad g(x) = \sqrt{4 - x}, \qquad h(x) = \frac{\sqrt{x + 1}}{x - 1}.$$
On note $D_f$, $D_g$ et $D_h$ leurs ensembles de définition respectifs. On rappelle qu'un quotient n'est défini que si son dénominateur est non nul et qu'une racine carrée n'est définie que si le nombre sous la racine est positif ou nul.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quel est l'ensemble de définition $D_h$ de la fonction $h$ ?`,
          options: [
            r`$[-1\,;\,1[\,\cup\,]1\,;\,+\infty[$`,
            r`$[-1\,;\,1]$`,
            r`$]-1\,;\,1[\,\cup\,]1\,;\,+\infty[$`,
            r`$[-1\,;\,+\infty[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour que $h(x) = \dfrac{\sqrt{x + 1}}{x - 1}$ soit défini, deux conditions doivent être réunies :

1. La racine carrée $\sqrt{x + 1}$ exige $x + 1 \geqslant 0$, c'est-à-dire $x \geqslant -1$.
2. Le dénominateur $x - 1$ doit être non nul, c'est-à-dire $x \neq 1$.

L'ensemble de définition est donc l'ensemble des réels $x$ tels que $x \geqslant -1$ et $x \neq 1$ :
$$D_h = [-1\,;\,1[\,\cup\,]1\,;\,+\infty[.$$
La valeur $x = -1$ est bien autorisée, car $\sqrt{-1 + 1} = 0$ est défini et le dénominateur $-1 - 1 = -2$ ne s'annule pas. La valeur $x = 1$ est exclue. La bonne réponse est la première proposition.`,
          skills: ["Ensemble de définition", "Racine carrée", "Valeur interdite"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'image de $0$ par la fonction $h$.`,
          answer: { type: "numeric", value: -1, tolerance: 0 },
          points: 1.5,
          solution: r`Vérifions d'abord que $0$ appartient à $D_h$ : on a bien $0 \geqslant -1$ et $0 \neq 1$. Calculons alors :
$$h(0) = \frac{\sqrt{0 + 1}}{0 - 1} = \frac{\sqrt{1}}{-1} = \frac{1}{-1} = -1.$$
L'image de $0$ par $h$ est donc $-1$. Le point $(0\,;\,-1)$ appartient à la courbe représentative de $h$.`,
          skills: ["Image", "Calcul de valeurs", "Racine carrée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'antécédent de $2$ par la fonction $g$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Cherchons les réels $x \in D_g = ]-\infty\,;\,4]$ tels que $g(x) = 2$, c'est-à-dire :
$$\sqrt{4 - x} = 2.$$
Les deux membres sont positifs ; en élevant au carré, on obtient une équation équivalente :
$$4 - x = 2^2 = 4, \qquad\text{donc}\qquad x = 0.$$
Vérifions que $0$ appartient bien à $D_g$ : $0 \leqslant 4$, donc $0 \in D_g$, et $g(0) = \sqrt{4 - 0} = \sqrt{4} = 2$.

L'antécédent de $2$ par $g$ est donc $0$. Il est unique, car la fonction $x \mapsto \sqrt{4 - x}$ est strictement décroissante sur $]-\infty\,;\,4]$.`,
          skills: ["Antécédent", "Équation", "Racine carrée"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes, cocher celles qui sont vraies.`,
          options: [
            r`L'ensemble de définition de $f$ est $\mathbb{R} \setminus \{2\}$.`,
            r`$f(1) = 4$.`,
            r`$g(0) = 2$.`,
            r`Le réel $-1$ admet un unique antécédent par $h$, qui est $0$.`,
            r`Le réel $0$ admet deux antécédents par $h$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`Reprenons chaque affirmation.

- Affirmation 1 (vraie) : $f(x) = \frac{3x+1}{x-2}$ est défini lorsque $x - 2 \neq 0$, c'est-à-dire $x \neq 2$. Ainsi $D_f = \mathbb{R} \setminus \{2\}$.

- Affirmation 2 (fausse) : $1$ appartient bien à $D_f$, car $1 \neq 2$. Calculons :
$$f(1) = \frac{3 \times 1 + 1}{1 - 2} = \frac{4}{-1} = -4.$$
On a donc $f(1) = -4$ et non $4$ : l'affirmation est fausse.

- Affirmation 3 (vraie) : $g(0) = \sqrt{4 - 0} = \sqrt{4} = 2$.

- Affirmation 4 (vraie) : résolvons $h(x) = -1$ sur $D_h = [-1\,;\,1[\,\cup\,]1\,;\,+\infty[$. Pour $x > 1$, le numérateur $\sqrt{x+1}$ et le dénominateur $x - 1$ sont strictement positifs, donc $h(x) > 0$ : aucune solution dans $]1\,;\,+\infty[$. Pour $-1 \leqslant x < 1$, le dénominateur est négatif, et l'équation s'écrit $\sqrt{x+1} = 1 - x$ (les deux membres sont alors positifs). En élevant au carré :
$$x + 1 = (1 - x)^2 = 1 - 2x + x^2 \iff x^2 - 3x = 0 \iff x(x - 3) = 0.$$
Les solutions candidates sont $x = 0$ et $x = 3$. Or $x = 3 \notin [-1\,;\,1[$, donc on l'écarte (en effet $h(3) = \frac{2}{2} = 1 \neq -1$). La seule solution est $x = 0$, et $h(0) = -1$. Le réel $-1$ admet donc un unique antécédent par $h$, qui est $0$.

- Affirmation 5 (fausse) : $h(x) = 0$ équivaut à $\sqrt{x+1} = 0$ (avec $x \neq 1$), soit $x = -1$. Il n'y a qu'un seul antécédent de $0$ par $h$.

Les affirmations vraies sont donc les affirmations 1, 3 et 4.`,
          skills: ["Ensemble de définition", "Image", "Antécédent", "Racine carrée"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Fonction affine, parité et extremum",
      statement: r`Dans cet exercice, $f$ désigne une fonction affine telle que
$$f(1) = -1 \qquad\text{et}\qquad f(3) = 5.$$
On rappelle qu'une fonction affine est de la forme $f(x) = ax + b$, où $a$ est le coefficient directeur et $b$ l'ordonnée à l'origine. Une fonction $u$ définie sur $\mathbb{R}$ est dite **impaire** si pour tout réel $x$, $u(-x) = -u(x)$, et **paire** si pour tout réel $x$, $u(-x) = u(x)$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le coefficient directeur $a$ de la fonction affine $f$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction $f$ est affine, donc $f(x) = ax + b$. Pour tous réels distincts $x_1$ et $x_2$, le coefficient directeur est donné par le taux de variation :
$$a = \frac{f(x_2) - f(x_1)}{x_2 - x_1}.$$
Avec $x_1 = 1$ et $x_2 = 3$ :
$$a = \frac{f(3) - f(1)}{3 - 1} = \frac{5 - (-1)}{2} = \frac{6}{2} = 3.$$
Le coefficient directeur de $f$ est donc $a = 3$.`,
          skills: ["Fonction affine", "Taux de variation", "Coefficient directeur"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer l'ordonnée à l'origine $b$ de la fonction affine $f$, et donner l'expression de $f(x)$. En déduire $f(0)$.`,
          answer: { type: "numeric", value: -4, tolerance: 0 },
          points: 1.5,
          solution: r`On sait maintenant que $f(x) = 3x + b$. Utilisons la condition $f(1) = -1$ :
$$3 \times 1 + b = -1, \qquad\text{donc}\qquad b = -1 - 3 = -4.$$
Ainsi, pour tout réel $x$,
$$f(x) = 3x - 4.$$
On vérifie avec la seconde condition : $f(3) = 3 \times 3 - 4 = 9 - 4 = 5$, ce qui est conforme.

En particulier, l'ordonnée à l'origine est $b = -4$ et $f(0) = 3 \times 0 - 4 = -4$.`,
          skills: ["Fonction affine", "Équation", "Ordonnée à l'origine"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Soit $h$ la fonction définie sur $\mathbb{R}$ par $h(x) = x^3 - 3x$. Parmi les cinq affirmations suivantes, cocher celles qui sont vraies.`,
          options: [
            r`La fonction $h$ est impaire.`,
            r`$h(-2) = 2$.`,
            r`$h(2) = 2$.`,
            r`L'équation $h(x) = 0$ admet exactement trois solutions réelles : $-\sqrt{3}$, $0$ et $\sqrt{3}$.`,
            r`Pour tous réels $a < b$, on a $h(a) < h(b)$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`Étudions chaque affirmation.

- Affirmation 1 (vraie) : pour tout réel $x$,
$$h(-x) = (-x)^3 - 3(-x) = -x^3 + 3x = -(x^3 - 3x) = -h(x).$$
La fonction $h$ est donc impaire. Sa courbe est symétrique par rapport à l'origine du repère.

- Affirmation 2 (fausse) : $h(-2) = (-2)^3 - 3 \times (-2) = -8 + 6 = -2 \neq 2$. C'est $h(2)$ qui vaut $2$.

- Affirmation 3 (vraie) : $h(2) = 2^3 - 3 \times 2 = 8 - 6 = 2$.

- Affirmation 4 (vraie) : $h(x) = 0 \iff x^3 - 3x = 0 \iff x(x^2 - 3) = 0$. Un produit de facteurs est nul si et seulement si l'un des facteurs est nul : $x = 0$ ou $x^2 = 3$, ce qui donne $x = \sqrt{3}$ ou $x = -\sqrt{3}$. L'équation admet donc exactement trois solutions réelles : $-\sqrt{3}$, $0$ et $\sqrt{3}$.

- Affirmation 5 (fausse) : il suffit d'un contre-exemple. On a $0 < 1$, mais $h(0) = 0$ et $h(1) = 1 - 3 = -2$, donc $h(0) > h(1)$. La fonction $h$ n'est pas croissante sur $\mathbb{R}$.

Les affirmations vraies sont donc les affirmations 1, 3 et 4.`,
          skills: ["Parité", "Fonction cube", "Équation produit nul", "Contre-exemple"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Soit $k$ la fonction définie sur $\mathbb{R}$ par $k(x) = (x + 1)^2 - 2$. Laquelle des affirmations suivantes est vraie ?`,
          options: [
            r`La fonction $k$ est paire.`,
            r`La fonction $k$ est strictement croissante sur $\mathbb{R}$.`,
            r`La fonction $k$ admet un minimum égal à $-2$, atteint en $x = -1$.`,
            r`$k(-1) = 0$.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Étudions la fonction $k(x) = (x+1)^2 - 2$.

Pour tout réel $x$, $(x+1)^2 \geqslant 0$, donc $k(x) \geqslant -2$. De plus, $k(-1) = 0^2 - 2 = -2$. Ainsi $k$ admet un minimum égal à $-2$, atteint en $x = -1$ : l'affirmation 3 est vraie et l'affirmation 4 est fausse (on a $k(-1) = -2$ et non $0$).

Parité : $k(-x) = (-x+1)^2 - 2 = (x-1)^2 - 2$, qui n'est pas égal à $k(x) = (x+1)^2 - 2$ en général. Par exemple $k(1) = 2$ et $k(-1) = -2 \neq k(1)$ : $k$ n'est pas paire.

Sens de variation : $k(-2) = (-1)^2 - 2 = -1$ et $k(-1) = -2$, donc $k(-2) > k(-1)$ alors que $-2 < -1$ : $k$ n'est pas croissante sur $\mathbb{R}$ (elle décroît sur $]-\infty\,;\,-1]$ puis croît sur $[-1\,;\,+\infty[$).

La seule affirmation vraie est donc la troisième.`,
          skills: ["Extremum", "Forme canonique", "Parité", "Variations"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Deux formules tarifaires pour un cinéma",
      statement: r`Un cinéma propose deux formules à ses clients :

- **Formule A** : $9$ € par séance ;
- **Formule B** : un abonnement mensuel de $40$ €, puis $4$ € par séance.

Pour un mois donné, on note $x$ le nombre de séances suivies ($x \in [0\,;\,+\infty[$). Le prix payé avec la formule A est $f(x) = 9x$ et le prix payé avec la formule B est $g(x) = 40 + 4x$ (en euros).`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Exprimer, en fonction de $x$, la différence $d(x) = g(x) - f(x)$.`,
          answer: { type: "expression", expected: "40-5*x", variable: "x" },
          points: 1.5,
          solution: r`Par définition,
$$d(x) = g(x) - f(x) = (40 + 4x) - 9x.$$
En regroupant les termes en $x$ :
$$d(x) = 40 + (4 - 9)x = 40 - 5x.$$
La différence $d(x) = 40 - 5x$ représente l'écart de prix entre la formule B et la formule A : si $d(x) > 0$, la formule A est moins chère ; si $d(x) < 0$, la formule B est moins chère ; si $d(x) = 0$, les deux formules coûtent le même prix.`,
          skills: ["Expression littérale", "Opérations sur les fonctions", "Différence"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Résoudre dans $[0\,;\,+\infty[$ l'inéquation $d(x) < 0$, puis déterminer le plus petit nombre entier de séances pour lequel la formule B est strictement plus avantageuse que la formule A.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.75,
          solution: r`On cherche les réels $x \geqslant 0$ tels que :
$$d(x) < 0 \iff 40 - 5x < 0 \iff 40 < 5x \iff x > \frac{40}{5} = 8.$$
L'ensemble des solutions dans $[0\,;\,+\infty[$ est donc $]8\,;\,+\infty[$.

Le nombre de séances $x$ doit être un entier naturel. La formule B est strictement plus avantageuse que la formule A lorsque $x > 8$, c'est-à-dire à partir de $x = 9$ séances.

Vérifions : pour $x = 8$, $f(8) = 72$ € et $g(8) = 40 + 32 = 72$ € : les deux formules sont équivalentes. Pour $x = 9$, $f(9) = 81$ € et $g(9) = 40 + 36 = 76$ € : la formule B est bien plus avantageuse. Le plus petit entier convenable est donc $9$.`,
          skills: ["Inéquation", "Comparaison de fonctions", "Entier"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Un client souhaite suivre $12$ séances dans le mois. Quelle économie réalise-t-il en choisissant la formule B plutôt que la formule A ?`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 1.75,
          solution: r`Calculons le prix payé avec chaque formule pour $x = 12$ séances.

- Formule A : $f(12) = 9 \times 12 = 108$ €.
- Formule B : $g(12) = 40 + 4 \times 12 = 40 + 48 = 88$ €.

L'économie réalisée avec la formule B vaut :
$$f(12) - g(12) = 108 - 88 = 20\text{ €}.$$
On peut aussi utiliser la fonction $d$ : $d(12) = 40 - 5 \times 12 = 40 - 60 = -20$, donc $g(12) - f(12) = -20$, ce qui signifie bien que la formule B coûte $20$ € de moins que la formule A.

Le client réalise donc une économie de $20$ €.`,
          skills: ["Calcul de valeurs", "Différence", "Économie"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Le cinéma modifie ses tarifs : la formule A passe à $11$ € la séance et la formule B à un abonnement de $48$ € plus $4$ € par séance. On note $f_2(x) = 11x$ et $g_2(x) = 48 + 4x$ les nouveaux prix. Laquelle des affirmations suivantes est vraie ?`,
          options: [
            r`Pour tout entier $x \geqslant 7$, la formule B est strictement plus avantageuse que la formule A.`,
            r`Pour $x = 7$, la formule A est strictement plus avantageuse que la formule B.`,
            r`Les deux formules sont équivalentes pour $x = 7$.`,
            r`La formule B est strictement plus avantageuse que la formule A pour tout entier $x \leqslant 6$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`La formule B est strictement plus avantageuse que la formule A lorsque $g_2(x) < f_2(x)$, c'est-à-dire :
$$48 + 4x < 11x \iff 48 < 7x \iff x > \frac{48}{7}.$$
Or $\frac{48}{7} = 6 + \frac{6}{7} \approx 6{,}857$. Pour un nombre entier de séances $x$, la condition $x > 6{,}857$ équivaut à $x \geqslant 7$.

Vérifions les valeurs autour du seuil :
- pour $x = 6$ : $f_2(6) = 66$ € et $g_2(6) = 48 + 24 = 72$ €, donc la formule A est plus avantageuse ;
- pour $x = 7$ : $f_2(7) = 77$ € et $g_2(7) = 48 + 28 = 76$ €, donc la formule B est strictement plus avantageuse (elle n'est pas équivalente à la formule A) ;
- pour $x = 8$ : $f_2(8) = 88$ € et $g_2(8) = 80$ €, la formule B reste plus avantageuse.

Ainsi, pour tout entier $x \geqslant 7$, la formule B est strictement plus avantageuse : la première proposition est vraie, les trois autres sont fausses.`,
          skills: ["Inéquation", "Comparaison de fonctions", "Seuil"],
        },
      ],
    },
  ],
};

export default exam;
