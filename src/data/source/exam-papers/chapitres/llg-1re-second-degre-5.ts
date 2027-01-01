import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Second degré : trinômes et paraboles n°5.
 * Quatre exercices : puissances des racines et suite récurrente linéaire
 * d'ordre 2 (5 pts) ; équation du second degré avec paramètre et bilan complet
 * (5 pts) ; trinôme paramétrique, signe et minimum (5 pts) ; équation
 * biquadratique et discussion du nombre de solutions (5 pts, dont une
 * question « pour aller plus loin »). Quinze questions.
 */
const exam: Exam = {
  id: "llg-1re-second-degre-5",
  levelId: "premiere",
  chapterId: "1re-second-degre",
  title: "Devoir type LLG / Henry-IV — Second degré : trinômes et paraboles (1re spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Défi en quatre exercices de cinq points et quinze questions, type grands lycées (LLG, Henry-IV) : puissances des racines et suite récurrente, équation du second degré avec paramètre et bilan complet, trinôme paramétrique (discriminant, signe, minimum), équation biquadratique et discussion du nombre de solutions. Question « pour aller plus loin ». Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré",
    "Paramètre",
    "Racines et coefficients",
    "Équation biquadratique",
    "Défi",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Puissances des racines et suite récurrente
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Puissances des racines et suite récurrente",
      statement: r`On considère l'équation $x^2 - 4x + 2 = 0$. Son discriminant vaut $\Delta = (-4)^2 - 4 \times 1 \times 2 = 8 > 0$ : elle admet donc deux racines réelles distinctes, notées $x_1$ et $x_2$ (avec $x_1 < x_2$). Pour tout entier naturel $n$, on pose
$$S_n = x_1^n + x_2^n.$$
Ainsi, $S_0 = 1 + 1 = 2$ et $S_1 = x_1 + x_2$. On cherche à calculer les termes de cette suite sans écrire les valeurs exactes de $x_1$ et $x_2$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`À l'aide des relations entre les coefficients et les racines de l'équation $x^2 - 4x + 2 = 0$, calculer $\dfrac{1}{x_1} + \dfrac{1}{x_2}$. Donner la valeur exacte.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1,
          solution: r`Pour l'équation $x^2 - 4x + 2 = 0$, de coefficients $a = 1$, $b = -4$ et $c = 2$, les relations somme-produit donnent
$$x_1 + x_2 = -\dfrac{b}{a} = 4 \qquad \text{et} \qquad x_1 x_2 = \dfrac{c}{a} = 2.$$
Les racines sont non nulles car leur produit vaut $2 \neq 0$. On réduit alors au même dénominateur :
$$\dfrac{1}{x_1} + \dfrac{1}{x_2} = \dfrac{x_2 + x_1}{x_1 x_2} = \dfrac{x_1 + x_2}{x_1 x_2} = \dfrac{4}{2} = 2.$$
La valeur exacte demandée est donc $2$. On peut vérifier avec les valeurs exactes $x_1 = 2 - \sqrt{2}$ et $x_2 = 2 + \sqrt{2}$ : le produit vaut $4 - 2 = 2$ et la somme vaut $4$.`,
          skills: ["Racines et coefficients", "Fractions", "Calcul littéral"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $S_2 = x_1^2 + x_2^2$. Donner la valeur exacte.`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.5,
          solution: r`On utilise l'identité remarquable
$$(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2,$$
que l'on réécrit
$$S_2 = x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2.$$
D'après la question précédente, $x_1 + x_2 = 4$ et $x_1 x_2 = 2$, donc
$$S_2 = 4^2 - 2 \times 2 = 16 - 4 = 12.$$
La valeur exacte demandée est donc $S_2 = 12$.
Vérification directe : $x_1^2 + x_2^2 = (2 - \sqrt{2})^2 + (2 + \sqrt{2})^2 = (6 - 4\sqrt{2}) + (6 + 4\sqrt{2}) = 12$.`,
          skills: ["Racines et coefficients", "Identités remarquables", "Calcul littéral"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Justifier que, pour tout entier naturel $n$ et pour $i = 1$ ou $i = 2$, $x_i^{n+2} = 4x_i^{n+1} - 2x_i^n$, puis montrer que $S_{n+2} = 4S_{n+1} - 2S_n$. En déduire $S_3$ et $S_4$. Donner la valeur exacte de $S_4$.`,
          answer: { type: "numeric", value: 136, tolerance: 0 },
          points: 1.5,
          solution: r`Comme $x_i$ est racine de $x^2 - 4x + 2 = 0$, on a $x_i^2 = 4x_i - 2$. En multipliant cette égalité par $x_i^n$ (pour tout entier naturel $n$), on obtient
$$x_i^{n+2} = 4x_i^{n+1} - 2x_i^n.$$
Ajoutons cette relation pour $i = 1$ et pour $i = 2$ :
$$x_1^{n+2} + x_2^{n+2} = 4\left(x_1^{n+1} + x_2^{n+1}\right) - 2\left(x_1^n + x_2^n\right),$$
c'est-à-dire
$$S_{n+2} = 4S_{n+1} - 2S_n.$$
On connaît $S_0 = 2$, $S_1 = 4$ et $S_2 = 12$. Pour $n = 1$ :
$$S_3 = 4S_2 - 2S_1 = 4 \times 12 - 2 \times 4 = 48 - 8 = 40.$$
Pour $n = 2$ :
$$S_4 = 4S_3 - 2S_2 = 4 \times 40 - 2 \times 12 = 160 - 24 = 136.$$
La valeur exacte demandée est donc $S_4 = 136$.`,
          skills: ["Racines et coefficients", "Suite récurrente", "Calcul exact"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant la relation de récurrence de la question précédente, calculer $S_5$. Donner la valeur exacte de $S_5$.`,
          answer: { type: "numeric", value: 464, tolerance: 0 },
          points: 1,
          solution: r`En prenant $n = 3$ dans la relation $S_{n+2} = 4S_{n+1} - 2S_n$, on obtient
$$S_5 = 4S_4 - 2S_3.$$
D'après la question précédente, $S_4 = 136$ et $S_3 = 40$, donc
$$S_5 = 4 \times 136 - 2 \times 40 = 544 - 80 = 464.$$
La valeur exacte demandée est donc $S_5 = 464$.
On peut vérifier l'ordre de grandeur : $x_2 = 2 + \sqrt{2} \approx 3,414$, donc $x_2^5 \approx 3,414^5 \approx 464$ et $x_1^5 \approx 0,586^5 \approx 0$ : $S_5$ est bien proche de $464$.`,
          skills: ["Suite récurrente", "Calcul exact", "Racines et coefficients"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Équation du second degré avec paramètre : bilan complet
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Une équation du second degré avec paramètre",
      statement: r`Pour tout réel $m$, on considère l'équation
$$(E_m) : (m - 1)x^2 + 2mx + m + 2 = 0.$$
On étudie, suivant les valeurs du réel $m$, le nombre de solutions réelles de cette équation, puis ses cas particuliers.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Pour $m \neq 1$, montrer que le discriminant de l'équation $(E_m)$ vaut $\Delta(m) = 8 - 4m$. Donner l'expression de $\Delta(m)$ en fonction de $m$ (on utilisera la lettre $m$ comme variable).`,
          answer: { type: "expression", expected: "8-4*m", variable: "m" },
          points: 1.5,
          solution: r`Pour $m \neq 1$, l'équation $(E_m)$ est une équation du second degré de coefficients
$$a = m - 1, \qquad b = 2m, \qquad c = m + 2.$$
Son discriminant vaut
$$\Delta(m) = b^2 - 4ac = (2m)^2 - 4(m - 1)(m + 2).$$
Or $(2m)^2 = 4m^2$ et $(m - 1)(m + 2) = m^2 + 2m - m - 2 = m^2 + m - 2$. Donc
$$\Delta(m) = 4m^2 - 4(m^2 + m - 2) = 4m^2 - 4m^2 - 4m + 8 = 8 - 4m.$$
L'expression demandée est donc $8 - 4m$, soit $8-4*m$.
Vérification pour $m = 2$ : l'équation s'écrit $x^2 + 4x + 4 = 0$, de discriminant $16 - 16 = 0$, et $8 - 4 \times 2 = 0$.`,
          skills: ["Discriminant", "Paramètre", "Calcul littéral"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Parmi les quatre propositions suivantes concernant le nombre de solutions réelles de $(E_m)$ suivant la valeur de $m$, laquelle est vraie ?`,
          options: [
            r`Si $m > 2$, l'équation $(E_m)$ admet deux solutions réelles distinctes.`,
            r`Si $m < 2$ et $m \neq 1$, l'équation $(E_m)$ admet deux solutions réelles distinctes.`,
            r`Si $m = 2$, l'équation $(E_m)$ n'admet aucune solution réelle.`,
            r`Si $m = 1$, l'équation $(E_m)$ admet deux solutions réelles distinctes.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Distinguons le cas $m = 1$ et le cas $m \neq 1$.

**Cas $m = 1$.** L'équation $(E_1)$ s'écrit $0 \times x^2 + 2 \times 1 \times x + 1 + 2 = 0$, soit
$$2x + 3 = 0 \iff x = -\dfrac{3}{2}.$$
C'est une équation du premier degré, qui admet une unique solution. La proposition 4 est donc fausse.

**Cas $m \neq 1$.** D'après la question 1, $\Delta(m) = 8 - 4m = 4(2 - m)$, dont le signe est celui de $2 - m$ :
- si $m < 2$ (et $m \neq 1$), alors $\Delta(m) > 0$ : l'équation admet deux solutions réelles distinctes ;
- si $m = 2$, alors $\Delta(2) = 0$ : l'équation admet une unique solution (racine double) ;
- si $m > 2$, alors $\Delta(m) < 0$ : l'équation n'admet aucune solution réelle.

Analysons les propositions :
- la proposition 1 est fausse : pour $m > 2$, $\Delta(m) < 0$, il n'y a aucune solution ;
- la proposition 2 est vraie : pour $m < 2$ et $m \neq 1$, on a $\Delta(m) > 0$ et $a = m - 1 \neq 0$, donc deux solutions réelles distinctes ;
- la proposition 3 est fausse : pour $m = 2$, $\Delta(2) = 0$, l'équation admet une solution double et non aucune ;
- la proposition 4 est fausse, comme on l'a vu pour $m = 1$.

La seule proposition vraie est donc la deuxième.`,
          skills: ["Discriminant", "Discussion paramétrique", "Cas limite"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Déterminer la somme des valeurs de $m$ pour lesquelles l'équation $(E_m)$ admet exactement une solution réelle. Donner cette somme.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1,
          solution: r`L'équation $(E_m)$ admet exactement une solution réelle dans deux situations.

**Situation 1 : l'équation est du premier degré.** Cela se produit lorsque le coefficient de $x^2$ est nul, c'est-à-dire $m - 1 = 0$, soit $m = 1$. On a vu à la question 2 que $(E_1)$ admet alors l'unique solution $x = -\dfrac{3}{2}$.

**Situation 2 : l'équation est du second degré avec discriminant nul.** Pour $m \neq 1$, l'équation admet une solution double si et seulement si
$$\Delta(m) = 8 - 4m = 0 \iff 4m = 8 \iff m = 2.$$
Pour $m = 2$, l'équation est $x^2 + 4x + 4 = (x + 2)^2 = 0$, d'unique solution $x = -2$.

Les valeurs de $m$ pour lesquelles $(E_m)$ admet exactement une solution réelle sont donc $m = 1$ et $m = 2$. Leur somme vaut
$$1 + 2 = 3.$$
La somme demandée est $3$.`,
          skills: ["Discussion paramétrique", "Discriminant", "Cas limite"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes relatives à l'équation $(E_m)$ et à ses solutions réelles, lesquelles sont vraies ?`,
          options: [
            r`Pour $m = 1$, l'unique solution de $(E_m)$ est $-\dfrac{3}{2}$.`,
            r`Pour $m = 2$, l'équation $(E_m)$ admet une solution double égale à $-2$.`,
            r`Pour tout réel $m < 2$, l'équation $(E_m)$ admet deux solutions réelles distinctes.`,
            r`Pour $m = 0$, les solutions de $(E_m)$ sont $-\sqrt{2}$ et $\sqrt{2}$.`,
            r`Il existe une valeur de $m$ pour laquelle l'équation $(E_m)$ n'admet aucune solution réelle.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 1,
          solution: r`Reprenons les résultats des questions précédentes.

- Affirmation 1 : pour $m = 1$, l'équation devient $2x + 3 = 0$, d'unique solution $x = -\dfrac{3}{2}$. Vraie.
- Affirmation 2 : pour $m = 2$, l'équation devient $x^2 + 4x + 4 = 0$, soit $(x + 2)^2 = 0$ : la solution double est $x = -2$. Vraie.
- Affirmation 3 : c'est faux pour $m = 1$ (qui vérifie pourtant $m < 2$) : l'équation est alors du premier degré et n'admet qu'une seule solution. Fausse.
- Affirmation 4 : pour $m = 0$, l'équation s'écrit $-x^2 + 2 = 0$, soit $x^2 = 2$, d'où $x = -\sqrt{2}$ ou $x = \sqrt{2}$. Vraie.
- Affirmation 5 : pour $m > 2$, par exemple $m = 3$, on a $\Delta(3) = 8 - 12 = -4 < 0$ et $a = 2 \neq 0$ : l'équation n'admet aucune solution réelle. Vraie.

Les affirmations 1, 2, 4 et 5 sont donc vraies ; seule l'affirmation 3 est fausse.`,
          skills: ["Discussion paramétrique", "Discriminant", "Racines", "Cas limite"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Un trinôme paramétrique : signe et minimum
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Un trinôme paramétrique : signe et minimum",
      statement: r`Pour tout réel $m$, on note $f_m$ la fonction polynôme du second degré définie sur $\mathbb{R}$ par
$$f_m(x) = x^2 - 2mx + 3m - 2.$$
On note $\mathcal{P}_m$ la parabole représentative de $f_m$ dans un repère orthonormé du plan. On étudie suivant les valeurs de $m$ le signe de $f_m(x)$ et le minimum de $f_m$ sur $\mathbb{R}$.`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Montrer que le discriminant de $f_m$ vaut $\Delta(m) = 4(m - 1)(m - 2)$. Donner l'expression développée de $\Delta(m)$ en fonction de $m$ (on utilisera la lettre $m$ comme variable).`,
          answer: { type: "expression", expected: "4*m^2-12*m+8", variable: "m" },
          points: 2,
          solution: r`Le trinôme $f_m(x) = x^2 - 2mx + 3m - 2$ a pour coefficients
$$a = 1, \qquad b = -2m, \qquad c = 3m - 2.$$
Son discriminant vaut donc
$$\Delta(m) = b^2 - 4ac = (-2m)^2 - 4 \times 1 \times (3m - 2) = 4m^2 - 12m + 8.$$
On factorise par $4$ :
$$\Delta(m) = 4\left(m^2 - 3m + 2\right).$$
Or le trinôme $m^2 - 3m + 2$ admet les racines évidentes $1$ et $2$ (leur somme vaut $3$ et leur produit vaut $2$), donc
$$m^2 - 3m + 2 = (m - 1)(m - 2).$$
Ainsi,
$$\Delta(m) = 4(m - 1)(m - 2),$$
dont l'expression développée demandée est $4m^2 - 12m + 8$, soit $4*m^2-12*m+8$.
Vérification pour $m = 0$ : $\Delta(0) = 8$ et $4 \times (-1) \times (-2) = 8$.`,
          skills: ["Discriminant", "Paramètre", "Factorisation"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Pour quelles valeurs de $m$ la fonction $f_m$ est-elle strictement positive sur $\mathbb{R}$ ?`,
          options: [
            r`$m \in ]1\,;\,2[$`,
            r`$m \in [1\,;\,2]$`,
            r`$m \in ]-\infty\,;\,1[ \cup ]2\,;\,+\infty[$`,
            r`$m \in ]2\,;\,+\infty[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Le coefficient dominant de $f_m$ est $a = 1 > 0$ : la parabole $\mathcal{P}_m$ est donc tournée vers le haut, et $f_m$ admet un minimum. La fonction $f_m$ est strictement positive sur $\mathbb{R}$ si et seulement si sa courbe est strictement au-dessus de l'axe des abscisses, c'est-à-dire si et seulement si le trinôme $f_m(x)$ n'admet aucune racine réelle, ce qui équivaut à $\Delta(m) < 0$.

D'après la question précédente,
$$\Delta(m) < 0 \iff 4(m - 1)(m - 2) < 0 \iff (m - 1)(m - 2) < 0.$$
Le produit $(m - 1)(m - 2)$ est un trinôme du second degré en $m$, de coefficient dominant $1 > 0$ et de racines $1$ et $2$ : il est strictement négatif entre ses racines, donc
$$\Delta(m) < 0 \iff m \in ]1\,;\,2[.$$
La bonne réponse est la première proposition. Vérifions par exemple pour $m = 1,5$ : $f_{1,5}(x) = x^2 - 3x + 2,5 = (x - 1,5)^2 + 0,25 > 0$ pour tout réel $x$. Pour $m = 0$, $f_0(x) = x^2 - 2$ s'annule en $\pm\sqrt{2}$ et n'est donc pas strictement positive sur $\mathbb{R}$.`,
          skills: ["Signe d'un trinôme", "Discriminant", "Paramètre", "Inéquation"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Montrer que le minimum de $f_m$ sur $\mathbb{R}$ est atteint en $x = m$. Donner l'expression de ce minimum en fonction de $m$ (on utilisera la lettre $m$ comme variable).`,
          answer: { type: "expression", expected: "-m^2+3*m-2", variable: "m" },
          points: 1.5,
          solution: r`Mettons $f_m(x)$ sous forme canonique. On a $f_m(x) = x^2 - 2mx + 3m - 2$ avec $a = 1$, $b = -2m$ et $c = 3m - 2$. L'abscisse du sommet de la parabole $\mathcal{P}_m$ vaut
$$\alpha = -\dfrac{b}{2a} = -\dfrac{-2m}{2 \times 1} = m.$$
On peut aussi écrire, pour tout réel $x$,
$$f_m(x) = (x - m)^2 - m^2 + 3m - 2.$$
Vérifions : $(x - m)^2 - m^2 + 3m - 2 = x^2 - 2mx + m^2 - m^2 + 3m - 2 = x^2 - 2mx + 3m - 2 = f_m(x)$.
Comme $(x - m)^2 \geqslant 0$ pour tout réel $x$, on a
$$f_m(x) \geqslant -m^2 + 3m - 2,$$
avec égalité si et seulement si $x = m$. Le minimum de $f_m$ sur $\mathbb{R}$ est donc atteint en $x = m$ et vaut
$$f_m(m) = m^2 - 2m^2 + 3m - 2 = -m^2 + 3m - 2.$$
L'expression demandée est donc $-m^2 + 3m - 2$, soit $-m^2+3*m-2$.`,
          skills: ["Forme canonique", "Minimum", "Paramètre", "Second degré"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Équation biquadratique et nombre de solutions
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Une équation biquadratique et le nombre de ses solutions",
      statement: r`Soit $m$ un réel. On considère l'équation
$$(G_m) : x^4 - 4x^2 + m = 0.$$
En posant $X = x^2$, l'équation devient $X^2 - 4X + m = 0$, dont on note $\Delta = 16 - 4m$ le discriminant. On s'intéresse au nombre de solutions réelles de $(G_m)$ suivant les valeurs de $m$.`,
      questions: [
        {
          id: "12",
          label: "1.",
          prompt: r`Résoudre l'équation $x^4 - 4x^2 + 3 = 0$, puis donner le nombre de ses solutions réelles.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Posons $X = x^2$. Pour tout réel $x$, on a $X \geqslant 0$ et $x^4 = X^2$, donc l'équation équivaut à
$$X^2 - 4X + 3 = 0 \qquad \text{avec } X \geqslant 0.$$
Le trinôme $X^2 - 4X + 3$ admet les racines évidentes $X = 1$ et $X = 3$ (somme $4$, produit $3$). Les deux racines sont positives, donc conviennent. Revenons à $x$ :
- $x^2 = 1 \iff x = 1$ ou $x = -1$ ;
- $x^2 = 3 \iff x = \sqrt{3}$ ou $x = -\sqrt{3}$.

L'ensemble des solutions est donc
$$S = \{-\sqrt{3}\,;\,-1\,;\,1\,;\,\sqrt{3}\},$$
qui comporte $4$ solutions réelles distinctes. La valeur demandée est $4$.`,
          skills: ["Changement de variable", "Équation biquadratique", "Second degré"],
        },
        {
          id: "13",
          label: "2.",
          prompt: r`Lorsque $m \in ]0\,;\,4[$, combien l'équation $x^4 - 4x^2 + m = 0$ admet-elle de solutions réelles distinctes ?`,
          options: [
            r`$0$`,
            r`$2$`,
            r`$3$`,
            r`$4$`,
          ],
          answer: { type: "qcm", correct: [3] },
          points: 1.5,
          solution: r`Posons $X = x^2 \geqslant 0$. L'équation $(G_m)$ équivaut à
$$X^2 - 4X + m = 0 \qquad \text{avec } X \geqslant 0.$$
Étudions cette équation du second degré en $X$. Son discriminant vaut $\Delta = 16 - 4m = 4(4 - m)$. Pour $m \in ]0\,;\,4[$, on a $4 - m > 0$, donc $\Delta > 0$ : l'équation en $X$ admet deux racines réelles distinctes
$$X_1 = \dfrac{4 - 2\sqrt{4 - m}}{2} = 2 - \sqrt{4 - m}, \qquad X_2 = \dfrac{4 + 2\sqrt{4 - m}}{2} = 2 + \sqrt{4 - m}.$$
Comme $0 < 4 - m < 4$, on a $0 < \sqrt{4 - m} < 2$, donc
$$X_2 = 2 + \sqrt{4 - m} > 0 \qquad \text{et} \qquad X_1 = 2 - \sqrt{4 - m} > 0.$$
Les deux racines sont strictement positives. Chacune donne deux valeurs distinctes de $x$ (puisque $x^2 = X_i$ avec $X_i > 0$ équivaut à $x = \pm\sqrt{X_i}$). L'équation $(G_m)$ admet donc exactement $4$ solutions réelles distinctes.
La bonne réponse est la quatrième proposition. Vérification avec $m = 3$ : on retrouve $x = \pm 1$ et $x = \pm\sqrt{3}$, soit $4$ solutions (question 1).`,
          skills: ["Changement de variable", "Équation biquadratique", "Discriminant", "Discussion paramétrique"],
        },
        {
          id: "14",
          label: "3.",
          prompt: r`Pour quelle valeur de $m$ l'équation $x^4 - 4x^2 + m = 0$ admet-elle exactement trois solutions réelles distinctes ? Donner cette valeur de $m$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1,
          solution: r`Reprenons l'équation en $X = x^2 \geqslant 0$ : $X^2 - 4X + m = 0$. Le nombre de solutions en $x$ dépend du nombre de racines $X$ positives :
- chaque racine $X > 0$ donne deux solutions $x = \pm\sqrt{X}$ ;
- la racine $X = 0$ donne une seule solution $x = 0$ ;
- une racine $X < 0$ ne donne aucune solution.

Pour obtenir exactement trois solutions en $x$, il faut donc que l'équation en $X$ admette la racine $X = 0$ et une autre racine strictement positive. La condition $X = 0$ racine donne, en remplaçant $X$ par $0$ dans $X^2 - 4X + m = 0$ :
$$m = 0.$$
Vérifions que $m = 0$ convient : l'équation devient
$$x^4 - 4x^2 = 0 \iff x^2(x^2 - 4) = 0 \iff x^2(x - 2)(x + 2) = 0,$$
dont les solutions sont $x = 0$, $x = 2$ et $x = -2$ : il y a bien exactement trois solutions réelles distinctes. La valeur demandée est donc $m = 0$.`,
          skills: ["Équation biquadratique", "Changement de variable", "Discussion paramétrique"],
        },
        {
          id: "15",
          label: "4.",
          prompt: r`**Pour aller plus loin.** Parmi les cinq affirmations suivantes portant sur le nombre de solutions réelles de l'équation $x^4 - 4x^2 + m = 0$ selon les valeurs de $m$, lesquelles sont vraies ?`,
          options: [
            r`Pour $m < 0$ ou pour $m = 4$, l'équation admet exactement deux solutions réelles distinctes.`,
            r`Pour $m > 4$, l'équation n'admet aucune solution réelle.`,
            r`Pour $m \in ]0\,;\,4[$, l'équation admet exactement quatre solutions réelles distinctes.`,
            r`Pour $m = 4$, l'équation admet exactement trois solutions réelles distinctes.`,
            r`Quel que soit le réel $m$, le nombre de solutions réelles de l'équation est un nombre pair.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1,
          solution: r`Étudions le trinôme $X^2 - 4X + m$, de discriminant $\Delta = 16 - 4m = 4(4 - m)$, suivant le signe de $m$ et la position des racines en $X$.

**Si $m > 4$ :** $\Delta < 0$, l'équation en $X$ n'a aucune racine réelle, donc $(G_m)$ n'a aucune solution réelle. L'affirmation 2 est vraie.

**Si $m = 4$ :** $\Delta = 0$, l'équation en $X$ admet la racine double $X = 2 > 0$, qui donne $x = \pm\sqrt{2}$ : il y a exactement deux solutions réelles. L'affirmation 4 est fausse (il y en a deux et non trois).

**Si $0 < m < 4$ :** $\Delta > 0$ et les deux racines $X_1, X_2$ sont strictement positives, comme on l'a vu à la question 2 (leur somme vaut $4 > 0$ et leur produit vaut $m > 0$). Chacune donne deux solutions en $x$ : il y a exactement quatre solutions réelles. L'affirmation 3 est vraie.

**Si $m = 0$ :** l'équation en $X$ s'écrit $X(X - 4) = 0$, de racines $X = 0$ et $X = 4$. La racine $0$ donne $x = 0$ et la racine $4$ donne $x = \pm 2$ : il y a exactement trois solutions réelles (question 3). Le nombre de solutions n'est donc pas toujours pair : l'affirmation 5 est fausse.

**Si $m < 0$ :** $\Delta > 0$ et le produit des racines $X_1 X_2 = m$ est strictement négatif : les deux racines sont de signes contraires, donc une seule est positive (l'autre est négative et ne donne pas de solution en $x$). La racine positive donne deux solutions en $x$ : il y a exactement deux solutions réelles. L'affirmation 1 est donc vraie (elle l'est aussi pour $m = 4$, traité plus haut).

Bilan : le nombre de solutions réelles de $(G_m)$ vaut $0$ si $m > 4$, $2$ si $m < 0$ ou $m = 4$, $3$ si $m = 0$, et $4$ si $0 < m < 4$. Les affirmations vraies sont les affirmations 1, 2 et 3.`,
          skills: ["Équation biquadratique", "Discussion paramétrique", "Signe d'un trinôme", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
