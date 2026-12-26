import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'exercices — Terminale spécialité (nouveau programme 2027).
 * Chapitres 1 et 2 : 15 exercices inédits par chapitre.
 */
export const banqueTerminale1: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  // Chapitre 1 — Suites : limites et raisonnement par récurrence
  // -------------------------------------------------------------------------
  "tle-suites-limites": [
    {
      title: "Suite géométrique de raison 7/4",
      prompt: r`Que vaut $\lim_{n\to+\infty} \left(\frac{7}{4}\right)^n$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$-\infty$`],
      answer: { type: "qcm", correct: [2] },
      hint: "Regarde si la raison q = 7/4 vérifie |q| < 1, q = 1 ou q > 1.",
      solution: r`On a $q = \frac74 > 1$. Écrivons $\frac74 = 1 + \frac34$. L'inégalité de Bernoulli donne, pour tout entier naturel $n$ :
$$\left(\frac74\right)^n = \left(1 + \frac34\right)^n \ge 1 + \frac34 n.$$
Or $1 + \frac34 n \to +\infty$ quand $n \to +\infty$. Par comparaison, $\left(\frac74\right)^n \to +\infty$. La suite géométrique de raison $q > 1$ et de premier terme positif diverge donc vers $+\infty$. La bonne réponse est $+\infty$.`,
      difficulty: 1,
      skills: ["Suite géométrique", "Limite", "Comparaison"],
    },
    {
      title: "Limite d'un quotient de polynômes en n",
      prompt: r`Soit $(u_n)$ la suite définie pour tout entier naturel $n$ par $u_n = \frac{5n^2 - 2n + 3}{2n^2 + n - 1}$. Que vaut $\lim_{n\to+\infty} u_n$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2.5, tolerance: 0.001 },
      hint: "Mets n² en facteur au numérateur et au dénominateur, puis simplifie.",
      solution: r`Pour $n \ge 1$, on met $n^2$ en facteur au numérateur et au dénominateur :
$$u_n = \frac{n^2\left(5 - \frac2n + \frac{3}{n^2}\right)}{n^2\left(2 + \frac1n - \frac{1}{n^2}\right)} = \frac{5 - \frac2n + \frac{3}{n^2}}{2 + \frac1n - \frac{1}{n^2}}.$$
Or $\frac1n \to 0$ et $\frac{1}{n^2} \to 0$ quand $n \to +\infty$. Le numérateur tend donc vers $5$ et le dénominateur vers $2$, d'où
$$\lim_{n\to+\infty} u_n = \frac52 = 2{,}5.$$`,
      difficulty: 1,
      skills: ["Limite de suite", "Fraction rationnelle", "Factorisation"],
    },
    {
      title: "Sens de variation d'une suite explicite",
      prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 1$ par $u_n = \frac{n+1}{n}$. Cette suite est-elle croissante ou décroissante ? (Répondre par « croissante » ou « décroissante ».)`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "décroissante",
          "strictement décroissante",
          "décroissante stricte",
          "elle est décroissante",
          "elle est strictement décroissante",
          "suite décroissante",
          "décroît",
          "elle décroît",
        ],
      },
      hint: "Calcule u_{n+1} − u_n et réduis au même dénominateur.",
      solution: r`Pour tout $n \ge 1$ :
$$u_{n+1} - u_n = \frac{n+2}{n+1} - \frac{n+1}{n} = \frac{n(n+2) - (n+1)^2}{n(n+1)} = \frac{(n^2 + 2n) - (n^2 + 2n + 1)}{n(n+1)} = \frac{-1}{n(n+1)}.$$
Comme $n(n+1) > 0$, on a $u_{n+1} - u_n < 0$ pour tout $n \ge 1$. La suite $(u_n)$ est donc strictement décroissante.

On peut aussi l'écrire $u_n = 1 + \frac1n$ : quand $n$ augmente, $\frac1n$ diminue, donc $u_n$ diminue. La réponse est « décroissante ».`,
      difficulty: 1,
      skills: ["Sens de variation", "Suite explicite", "Calcul algébrique"],
    },
    {
      title: "Reconnaître l'étape d'hérédité",
      prompt: r`Dans un raisonnement par récurrence, on veut démontrer qu'une propriété $P(n)$ est vraie pour tout entier $n \ge n_0$. Dans l'étape d'hérédité, on se fixe un entier $n \ge n_0$ tel que $P(n)$ soit vraie. Que doit-on alors démontrer ?`,
      type: "qcm",
      options: [
        r`Que $P(n+1)$ est vraie.`,
        r`Que $P(n)$ est vraie.`,
        r`Que $P(n_0)$ est vraie.`,
        r`Que $P(n)$ est fausse.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "L'hérédité consiste à passer d'un rang n au rang n+1.",
      solution: r`Dans l'étape d'hérédité, on suppose $P(n)$ vraie pour un entier $n \ge n_0$ fixé (c'est l'hypothèse de récurrence) et on démontre que $P(n+1)$ est vraie.

- Vérifier $P(n_0)$ est l'étape d'initialisation, pas l'hérédité.
- Réaffirmer $P(n)$ ne fait pas avancer le raisonnement.
- Démontrer que $P(n)$ est fausse contredirait l'hypothèse de récurrence.

La bonne réponse est donc : « Que $P(n+1)$ est vraie. »`,
      difficulty: 1,
      skills: ["Récurrence", "Hérédité"],
    },
    {
      title: "Terme d'une suite arithmétique",
      prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0 = 7$ et de raison $r = -3$. Que vaut $u_{10}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -23, tolerance: 0 },
      hint: "Pour une suite arithmétique, u_n = u_0 + n r.",
      solution: r`Une suite arithmétique de premier terme $u_0$ et de raison $r$ vérifie $u_n = u_0 + nr$ (formule qui se démontre par récurrence : on ajoute $r$ à chaque rang). Ici $u_0 = 7$ et $r = -3$, donc
$$u_{10} = 7 + 10 \times (-3) = 7 - 30 = -23.$$
On peut aussi calculer de proche en proche : $u_1 = 4$, $u_2 = 1$, $u_3 = -2$, $u_4 = -5$, et retrouver $u_{10} = -23$. La réponse est $-23$.`,
      difficulty: 1,
      skills: ["Suite arithmétique", "Terme général"],
    },
    {
      title: "Lever une indétermination avec la quantité conjuguée",
      prompt: r`Que vaut $\lim_{n\to+\infty} \left(\sqrt{n^2 + 7n} - n\right)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3.5, tolerance: 0.001 },
      hint: "Multiplie et divise par l'expression conjuguée √(n² + 7n) + n, puis factorise par n.",
      solution: r`Pour $n \ge 1$, multiplions et divisons par l'expression conjuguée $\sqrt{n^2+7n} + n$ :
$$\sqrt{n^2+7n} - n = \frac{\left(\sqrt{n^2+7n} - n\right)\left(\sqrt{n^2+7n} + n\right)}{\sqrt{n^2+7n} + n} = \frac{(n^2+7n) - n^2}{\sqrt{n^2+7n} + n} = \frac{7n}{\sqrt{n^2+7n} + n}.$$
Comme $n > 0$, on factorise $n$ au dénominateur : $\sqrt{n^2+7n} = \sqrt{n^2\left(1+\frac7n\right)} = n\sqrt{1+\frac7n}$. Donc
$$\sqrt{n^2+7n} - n = \frac{7n}{n\left(\sqrt{1+\frac7n} + 1\right)} = \frac{7}{\sqrt{1+\frac7n} + 1}.$$
Quand $n \to +\infty$, $\frac7n \to 0$, donc l'expression tend vers $\frac{7}{\sqrt1 + 1} = \frac72 = 3{,}5$. La limite cherchée est donc $3{,}5$.`,
      difficulty: 2,
      skills: ["Forme indéterminée", "Expression conjuguée", "Limite de suite"],
    },
    {
      title: "Quelles suites convergent vers 0 ?",
      prompt: r`Parmi les cinq suites suivantes (définies pour tout entier $n \ge 1$, sauf la première qui est définie pour $n \ge 0$), lesquelles convergent vers $0$ ?`,
      type: "multi",
      options: [
        r`$u_n = \left(-\frac34\right)^n$`,
        r`$v_n = \frac{5^n}{3^n}$`,
        r`$w_n = \frac{(-1)^n}{n}$`,
        r`$t_n = \frac{n}{n+1}$`,
        r`$z_n = \frac{2n+1}{n^2}$`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: "Souviens-toi que q^n tend vers 0 lorsque |q| < 1, que (−1)^n/n tend vers 0 par gendarmes, et que 1/n tend vers 0.",
      solution: r`- $u_n = \left(-\frac34\right)^n$ : c'est une suite géométrique de raison $q = -\frac34$. Comme $|q| = \frac34 < 1$, on a $q^n \to 0$. Donc $u_n \to 0$.
- $v_n = \frac{5^n}{3^n} = \left(\frac53\right)^n$ : la raison $\frac53 > 1$, donc $v_n \to +\infty$. Cette suite ne converge pas vers $0$.
- $w_n = \frac{(-1)^n}{n}$ : on a $|w_n| = \frac1n \to 0$, donc $w_n \to 0$ (théorème des gendarmes).
- $t_n = \frac{n}{n+1} = \frac{1}{1+\frac1n} \to 1$. Cette suite ne converge pas vers $0$.
- $z_n = \frac{2n+1}{n^2} = \frac{2}{n} + \frac{1}{n^2} \to 0$.

Les suites qui convergent vers $0$ sont donc $u_n$, $w_n$ et $z_n$ (réponses 0, 2 et 4).`,
      difficulty: 2,
      skills: ["Limites de suites", "Suite géométrique", "Comparaison"],
    },
    {
      title: "Nature d'une suite récurrente",
      prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = u_n^2 + u_n$. Cette suite est-elle convergente ou divergente ? (Répondre par « convergente » ou « divergente ».)`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "divergente",
          "diverge",
          "elle diverge",
          "elle est divergente",
          "suite divergente",
          "divergence",
        ],
      },
      hint: "Montre par récurrence que u_n ≥ 1, puis calcule u_{n+1} − u_n.",
      solution: r`Montrons par récurrence que $u_n \ge 1$ pour tout entier naturel $n$.

- Initialisation : $u_0 = 1 \ge 1$.
- Hérédité : si $u_n \ge 1$, alors $u_n^2 \ge 1$ et $u_{n+1} = u_n^2 + u_n \ge 1 + 1 = 2 \ge 1$.

Par récurrence, $u_n \ge 1$ pour tout $n$.

On en déduit que, pour tout $n$,
$$u_{n+1} - u_n = u_n^2 \ge 1 > 0.$$
La suite $(u_n)$ est donc strictement croissante. De plus, en sommant ces inégalités de proche en proche :
$$u_n = u_0 + (u_1 - u_0) + \dots + (u_n - u_{n-1}) \ge 1 + n.$$
Or $1 + n \to +\infty$ quand $n \to +\infty$. Par comparaison, $u_n \to +\infty$. La suite $(u_n)$ est donc divergente. La réponse est « divergente ».`,
      difficulty: 2,
      skills: ["Récurrence", "Suite récurrente", "Divergence"],
    },
    {
      title: "Encadrement et théorème des gendarmes",
      prompt: r`Une suite $(u_n)$ vérifie, pour tout entier $n \ge 1$ :
$$\frac{5n - 2}{n + 1} \le u_n \le \frac{5n^2 + 4n}{n^2 + n}.$$
Que vaut $\lim_{n\to+\infty} u_n$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: "Calcule séparément la limite de la borne inférieure et celle de la borne supérieure.",
      solution: r`Calculons la limite de chaque borne.

- Borne inférieure : pour $n \ge 1$,
$$\frac{5n-2}{n+1} = \frac{n\left(5 - \frac2n\right)}{n\left(1 + \frac1n\right)} = \frac{5 - \frac2n}{1 + \frac1n} \xrightarrow[n\to+\infty]{} \frac51 = 5.$$
- Borne supérieure :
$$\frac{5n^2+4n}{n^2+n} = \frac{n(5n+4)}{n(n+1)} = \frac{5n+4}{n+1} = \frac{5 + \frac4n}{1+\frac1n} \xrightarrow[n\to+\infty]{} 5.$$

Les deux bornes convergent vers $5$. D'après le théorème des gendarmes, on a donc $\lim_{n\to+\infty} u_n = 5$.`,
      difficulty: 2,
      skills: ["Théorème des gendarmes", "Encadrement", "Limite de suite"],
    },
    {
      title: "Expression explicite d'une suite récurrente",
      prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 4$ et, pour tout entier naturel $n$, $u_{n+1} = u_n + 2n + 1$. Exprimer $u_n$ en fonction de $n$ pour tout entier naturel $n$.`,
      type: "expression",
      answer: { type: "expression", expected: "n^2+4", variable: "n" },
      hint: "Calcule u_1, u_2, u_3, u_4, conjecture une formule faisant intervenir n², puis démontre-la par récurrence.",
      solution: r`Calculons les premiers termes : $u_1 = 4 + 1 = 5$, $u_2 = 5 + 3 = 8$, $u_3 = 8 + 5 = 13$, $u_4 = 13 + 7 = 20$. On reconnaît $4 + 1^2$, $4 + 2^2$, $4 + 3^2$, $4 + 4^2$ : on conjecture que $u_n = n^2 + 4$ pour tout $n \ge 0$.

Démontrons-le par récurrence.

- Initialisation : pour $n = 0$, $0^2 + 4 = 4 = u_0$.
- Hérédité : supposons que $u_n = n^2 + 4$ pour un entier $n \ge 0$ fixé. Alors
$$u_{n+1} = u_n + 2n + 1 = (n^2 + 4) + 2n + 1 = (n^2 + 2n + 1) + 4 = (n+1)^2 + 4.$$
La propriété est donc vraie au rang $n+1$.
- Conclusion : par le principe de récurrence, $u_n = n^2 + 4$ pour tout entier naturel $n$.

La réponse est $u_n = n^2 + 4$.`,
      difficulty: 2,
      skills: ["Récurrence", "Suite récurrente", "Conjecture"],
    },
    {
      title: "Quotient de puissances",
      prompt: r`Que vaut $\lim_{n\to+\infty} \frac{3^n - 2^n}{3^n + 2^n}$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$\frac12$`, r`$1$`, r`$\frac32$`],
      answer: { type: "qcm", correct: [2] },
      hint: "Mets 3^n en facteur au numérateur et au dénominateur, puis utilise (2/3)^n → 0.",
      solution: r`Pour tout entier naturel $n$, on factorise par $3^n$ :
$$\frac{3^n - 2^n}{3^n + 2^n} = \frac{3^n\left(1 - \left(\frac23\right)^n\right)}{3^n\left(1 + \left(\frac23\right)^n\right)} = \frac{1 - \left(\frac23\right)^n}{1 + \left(\frac23\right)^n}.$$
Comme $-1 < \frac23 < 1$, on a $\left(\frac23\right)^n \to 0$ quand $n \to +\infty$. Le quotient tend donc vers $\frac{1-0}{1+0} = 1$. La bonne réponse est $1$.`,
      difficulty: 2,
      skills: ["Suite géométrique", "Factorisation", "Limite de suite"],
    },
    {
      title: "Propriétés de convergence des suites",
      prompt: r`Parmi les cinq affirmations suivantes sur les suites réelles, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`Si $(u_n)$ est croissante et majorée, alors $(u_n)$ converge.`,
        r`Si $(u_n)$ est majorée, alors $(u_n)$ converge.`,
        r`Si $(u_n)$ converge vers $L$, alors pour tout réel $\varepsilon > 0$, il existe un entier $N$ tel que $|u_n - L| \le \varepsilon$ pour tout $n \ge N$.`,
        r`Toute suite bornée est convergente.`,
        r`Si $(u_n)$ et $(v_n)$ divergent, alors $(u_n + v_n)$ diverge.`,
      ],
      answer: { type: "multi", correct: [0, 2] },
      hint: "Pour réfuter une affirmation, cherche un contre-exemple simple : pense à u_n = (−1)^n, ou à u_n = n et v_n = −n.",
      solution: r`- Affirmation 0 : vraie. C'est le théorème de convergence monotone : toute suite croissante et majorée converge.
- Affirmation 1 : fausse. La suite $u_n = (-1)^n$ est majorée (par $1$) mais elle diverge : elle oscille entre $-1$ et $1$.
- Affirmation 2 : vraie. C'est la définition de la convergence : pour tout $\varepsilon > 0$, les termes $u_n$ sont arbitrairement proches de $L$ à partir d'un certain rang. La définition donne même $|u_n - L| < \varepsilon$, ce qui entraîne $|u_n - L| \le \varepsilon$.
- Affirmation 3 : fausse. La suite $u_n = (-1)^n$ est bornée (entre $-1$ et $1$) mais divergente.
- Affirmation 4 : fausse. Si $u_n = n$ et $v_n = -n$, les deux suites divergent (l'une vers $+\infty$, l'autre vers $-\infty$), mais $u_n + v_n = 0$ pour tout $n$, donc $(u_n + v_n)$ converge vers $0$.

Les seules affirmations vraies sont les affirmations 0 et 2.`,
      difficulty: 3,
      skills: ["Convergence monotone", "Définition de la limite", "Contre-exemple"],
    },
    {
      title: "Croissance comparée de 2^n et de n²",
      prompt: r`Que vaut $\lim_{n\to+\infty} \frac{2^n}{n^2}$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$1$`, r`$2$`, r`$+\infty$`],
      answer: { type: "qcm", correct: [3] },
      hint: "Développe 2^n = (1+1)^n avec la formule du binôme et garde uniquement le terme en n³.",
      solution: r`Pour $n \ge 3$, la formule du binôme de Newton donne
$$2^n = (1+1)^n = \sum_{k=0}^{n} \binom{n}{k} \ge \binom{n}{3} = \frac{n(n-1)(n-2)}{6},$$
car tous les termes de la somme sont positifs. On en déduit, pour $n \ge 3$ :
$$\frac{2^n}{n^2} \ge \frac{n(n-1)(n-2)}{6n^2} = \frac{(n-1)(n-2)}{6n} = \frac{n}{6}\left(1 - \frac1n\right)\left(1 - \frac2n\right).$$
Or $\frac{n}{6} \to +\infty$ et $\left(1-\frac1n\right)\left(1-\frac2n\right) \to 1 \times 1 = 1$. Par comparaison (le quotient est positif et minoré par une quantité qui tend vers $+\infty$), on obtient $\frac{2^n}{n^2} \to +\infty$. La bonne réponse est $+\infty$ : l'exponentielle l'emporte sur le polynôme.`,
      difficulty: 3,
      skills: ["Croissances comparées", "Formule du binôme", "Comparaison"],
    },
    {
      title: "Différence de deux racines carrées",
      prompt: r`Que vaut $\lim_{n\to+\infty} \left(\sqrt{n^2 + n} - \sqrt{n^2 - n}\right)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1, tolerance: 0.001 },
      hint: "Multiplie et divise par l'expression conjuguée √(n² + n) + √(n² − n), puis factorise par n.",
      solution: r`Pour $n \ge 1$, les deux racines sont définies. Multiplions et divisons par l'expression conjuguée :
$$\sqrt{n^2+n} - \sqrt{n^2-n} = \frac{\left(\sqrt{n^2+n} - \sqrt{n^2-n}\right)\left(\sqrt{n^2+n} + \sqrt{n^2-n}\right)}{\sqrt{n^2+n} + \sqrt{n^2-n}} = \frac{(n^2+n) - (n^2-n)}{\sqrt{n^2+n} + \sqrt{n^2-n}} = \frac{2n}{\sqrt{n^2+n} + \sqrt{n^2-n}}.$$
Pour $n > 0$, factorisons $n$ dans les racines : $\sqrt{n^2+n} = n\sqrt{1+\frac1n}$ et $\sqrt{n^2-n} = n\sqrt{1-\frac1n}$. Ainsi
$$\sqrt{n^2+n} - \sqrt{n^2-n} = \frac{2n}{n\left(\sqrt{1+\frac1n} + \sqrt{1-\frac1n}\right)} = \frac{2}{\sqrt{1+\frac1n} + \sqrt{1-\frac1n}}.$$
Quand $n \to +\infty$, $\frac1n \to 0$, donc le dénominateur tend vers $\sqrt1 + \sqrt1 = 2$ et l'expression tend vers $\frac22 = 1$. La limite cherchée est donc $1$.`,
      difficulty: 3,
      skills: ["Forme indéterminée", "Expression conjuguée", "Limite de suite"],
    },
    {
      title: "Suite récurrente affine et point fixe",
      prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 0$ et, pour tout entier naturel $n$, $u_{n+1} = \frac34 u_n + 2$. Justifier que $(u_n)$ converge et déterminer sa limite.`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: "Cherche le point fixe ℓ de la relation ℓ = (3/4)ℓ + 2, puis pose v_n = u_n − ℓ et montre que (v_n) est géométrique.",
      solution: r`Cherchons un réel $\ell$ tel que $\ell = \frac34 \ell + 2$. On obtient $\frac14 \ell = 2$, soit $\ell = 8$.

Posons $v_n = u_n - 8$ pour tout entier naturel $n$. Alors
$$v_{n+1} = u_{n+1} - 8 = \frac34 u_n + 2 - 8 = \frac34 u_n - 6 = \frac34(u_n - 8) = \frac34 v_n.$$
La suite $(v_n)$ est donc géométrique de raison $\frac34$ et de premier terme $v_0 = u_0 - 8 = -8$. Ainsi, pour tout $n$,
$$v_n = -8\left(\frac34\right)^n.$$
Comme $-1 < \frac34 < 1$, on a $\left(\frac34\right)^n \to 0$, donc $v_n \to 0$. Par conséquent,
$$u_n = 8 + v_n = 8 - 8\left(\frac34\right)^n \xrightarrow[n\to+\infty]{} 8.$$
La suite $(u_n)$ converge donc vers $8$.

Vérification : on a $u_{n+1} - u_n = \left(\frac34 u_n + 2\right) - u_n = 2 - \frac14 u_n = \frac{8 - u_n}{4} = -\frac{v_n}{4} = 2\left(\frac34\right)^n > 0$, ce qui confirme que la suite est croissante et que sa limite est bien $8$.`,
      difficulty: 3,
      skills: ["Suite récurrente", "Suite géométrique auxiliaire", "Point fixe"],
    },
  ],

  // -------------------------------------------------------------------------
  // Chapitre 2 — Limites et continuité des fonctions
  // -------------------------------------------------------------------------
  "tle-continuite": [
    {
      title: "Limite d'une fraction rationnelle quand x tend vers −∞",
      prompt: r`Que vaut $\lim_{x\to-\infty} \frac{4x - 3}{x + 2}$ ?`,
      type: "qcm",
      options: [r`$-\infty$`, r`$-2$`, r`$0$`, r`$4$`],
      answer: { type: "qcm", correct: [3] },
      hint: "Mets x en facteur au numérateur et au dénominateur, puis simplifie.",
      solution: r`Pour $x \ne 0$ et $x \ne -2$ :
$$\frac{4x-3}{x+2} = \frac{x\left(4 - \frac3x\right)}{x\left(1 + \frac2x\right)} = \frac{4 - \frac3x}{1 + \frac2x}.$$
Quand $x \to -\infty$, $\frac3x \to 0$ et $\frac2x \to 0$, donc l'expression tend vers $\frac41 = 4$. La droite $y = 4$ est asymptote horizontale à la courbe en $-\infty$ (et aussi en $+\infty$). La bonne réponse est $4$.`,
      difficulty: 1,
      skills: ["Limite en −∞", "Fraction rationnelle", "Asymptote horizontale"],
    },
    {
      title: "Limite en une valeur interdite",
      prompt: r`Que vaut $\lim_{x\to 1} \frac{2x^2 + x - 3}{x - 1}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: "Vérifie que 1 est racine du numérateur, puis factorise-le par (x − 1).",
      solution: r`Pour $x = 1$, le numérateur vaut $2 + 1 - 3 = 0$ : on peut donc le factoriser par $x - 1$. Cherchons $a$ et $b$ tels que $2x^2 + x - 3 = (x-1)(ax+b)$. En développant : $(x-1)(ax+b) = ax^2 + (b-a)x - b$, d'où $a = 2$, $b = 3$ (et $b - a = 1$). Ainsi
$$2x^2 + x - 3 = (x-1)(2x+3).$$
Pour $x \ne 1$ :
$$\frac{2x^2+x-3}{x-1} = \frac{(x-1)(2x+3)}{x-1} = 2x + 3.$$
Donc $\lim_{x\to 1} \frac{2x^2+x-3}{x-1} = 2 \times 1 + 3 = 5$.`,
      difficulty: 1,
      skills: ["Limite en un point", "Factorisation"],
    },
    {
      title: "Asymptote horizontale en +∞",
      prompt: r`Soit $f(x) = \frac{7x^2 - 1}{2x^2 + 3}$. La courbe de $f$ admet en $+\infty$ une asymptote horizontale d'équation $y = a$. Que vaut $a$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3.5, tolerance: 0.001 },
      hint: "Factorise par x² au numérateur et au dénominateur, puis calcule la limite.",
      solution: r`Pour $x \ne 0$ :
$$f(x) = \frac{7x^2-1}{2x^2+3} = \frac{x^2\left(7 - \frac{1}{x^2}\right)}{x^2\left(2 + \frac{3}{x^2}\right)} = \frac{7 - \frac{1}{x^2}}{2 + \frac{3}{x^2}}.$$
Quand $x \to +\infty$, $\frac{1}{x^2} \to 0$ et $\frac{3}{x^2} \to 0$, donc $\lim_{x\to+\infty} f(x) = \frac72 = 3{,}5$. L'asymptote horizontale en $+\infty$ a pour équation $y = \frac72$, donc $a = \frac72 = 3{,}5$.`,
      difficulty: 1,
      skills: ["Limite en +∞", "Asymptote horizontale"],
    },
    {
      title: "Continuité de la partie entière en 0",
      prompt: r`La fonction partie entière $x \mapsto \lfloor x \rfloor$ est-elle continue en $0$ ? (Répondre par « oui » ou « non ».)`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "non",
          "elle n'est pas continue",
          "n'est pas continue",
          "pas continue",
          "non continue",
          "elle nest pas continue",
        ],
      },
      hint: "Calcule la limite de ⌊x⌋ quand x tend vers 0 par valeurs inférieures, puis compare avec ⌊0⌋.",
      solution: r`Rappelons que $\lfloor x \rfloor$ est le plus grand entier inférieur ou égal à $x$. En particulier $\lfloor 0 \rfloor = 0$.

- Si $-1 \le x < 0$, alors $\lfloor x \rfloor = -1$. Donc $\lim_{x\to 0^-} \lfloor x \rfloor = -1$.
- Si $0 \le x < 1$, alors $\lfloor x \rfloor = 0$. Donc $\lim_{x\to 0^+} \lfloor x \rfloor = 0$.

Les limites à gauche et à droite en $0$ sont différentes ($-1 \ne 0$), donc $\lim_{x\to 0} \lfloor x \rfloor$ n'existe pas. A fortiori, la fonction partie entière n'est pas continue en $0$. La réponse est « non ».`,
      difficulty: 1,
      skills: ["Continuité", "Partie entière", "Limite à gauche et à droite"],
    },
    {
      title: "Définition de la continuité en un point",
      prompt: r`Soit $f$ une fonction définie sur un intervalle ouvert contenant $a$. À quelle condition $f$ est-elle continue en $a$ ?`,
      type: "qcm",
      options: [
        r`Si et seulement si $\lim_{x\to a} f(x) = f(a)$.`,
        r`Si et seulement si $f$ est dérivable en $a$.`,
        r`Si et seulement si $\lim_{x\to a} f(x) = 0$.`,
        r`Si et seulement si $f(a) = 0$.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "La continuité en a signifie que la limite de f en a existe et vaut f(a).",
      solution: r`Par définition, $f$ est continue en $a$ si et seulement si $\lim_{x\to a} f(x) = f(a)$ : la limite de $f$ en $a$ existe et est égale à la valeur de $f$ en $a$.

- La dérivabilité en $a$ est une condition plus forte : elle entraîne la continuité, mais la réciproque est fausse (par exemple $x \mapsto |x|$ est continue en $0$ sans être dérivable en $0$).
- Les conditions $\lim_{x\to a} f(x) = 0$ ou $f(a) = 0$ ne sont ni nécessaires ni suffisantes : elles dépendent de la valeur de $f(a)$.

La bonne réponse est la première proposition : $\lim_{x\to a} f(x) = f(a)$.`,
      difficulty: 1,
      skills: ["Continuité", "Définition"],
    },
    {
      title: "Limite en −∞ avec une racine carrée",
      prompt: r`Que vaut $\lim_{x\to-\infty} \left(\sqrt{x^2 + 3x} + x\right)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -1.5, tolerance: 0.001 },
      hint: "Attention au signe : pour x < 0, √(x² + 3x) = −x √(1 + 3/x). Tu peux aussi multiplier par l'expression conjuguée.",
      solution: r`Pour $x$ assez négatif (par exemple $x \le -3$), on a $x^2 + 3x = x^2\left(1 + \frac3x\right) \ge 0$. Comme $x < 0$, on a $\sqrt{x^2} = |x| = -x$, donc
$$\sqrt{x^2+3x} = \sqrt{x^2\left(1+\frac3x\right)} = -x\sqrt{1+\frac3x}.$$
Pour lever l'indétermination, multiplions et divisons par l'expression conjuguée $\sqrt{x^2+3x} - x$ :
$$\sqrt{x^2+3x} + x = \frac{\left(\sqrt{x^2+3x} + x\right)\left(\sqrt{x^2+3x} - x\right)}{\sqrt{x^2+3x} - x} = \frac{(x^2+3x) - x^2}{\sqrt{x^2+3x} - x} = \frac{3x}{\sqrt{x^2+3x} - x}.$$
Au dénominateur, remplaçons $\sqrt{x^2+3x}$ par $-x\sqrt{1+\frac3x}$ :
$$\sqrt{x^2+3x} + x = \frac{3x}{-x\sqrt{1+\frac3x} - x} = \frac{3x}{-x\left(\sqrt{1+\frac3x} + 1\right)} = \frac{-3}{\sqrt{1+\frac3x} + 1}.$$
Quand $x \to -\infty$, $\frac3x \to 0$, donc l'expression tend vers $\frac{-3}{\sqrt1 + 1} = -\frac32 = -1{,}5$.

Vérification numérique : pour $x = -100$, $\sqrt{10000 - 300} - 100 = \sqrt{9700} - 100 \approx 98{,}489 - 100 = -1{,}511$, ce qui est proche de $-1{,}5$.`,
      difficulty: 2,
      skills: ["Limite en −∞", "Expression conjuguée", "Valeur absolue"],
    },
    {
      title: "Taux d'accroissement d'une fonction inverse",
      prompt: r`Que vaut $\lim_{x\to 0} \frac{\frac{1}{2+x} - \frac12}{x}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -0.25, tolerance: 0.001 },
      hint: "Mets les deux fractions du numérateur au même dénominateur, puis simplifie par x.",
      solution: r`Pour $x \ne 0$ et $x \ne -2$, on réduit le numérateur au même dénominateur :
$$\frac{1}{2+x} - \frac12 = \frac{2 - (2+x)}{2(2+x)} = \frac{-x}{2(2+x)}.$$
En divisant par $x$ :
$$\frac{\frac{1}{2+x} - \frac12}{x} = \frac{-x}{2(2+x)\,x} = \frac{-1}{2(2+x)}.$$
Quand $x \to 0$, cette expression tend vers $\frac{-1}{2 \times 2} = -\frac14 = -0{,}25$.

Remarque : ce quotient est le taux d'accroissement entre $0$ et $x$ de la fonction $t \mapsto \frac{1}{2+t}$. Sa limite en $0$ est donc le nombre dérivé de cette fonction en $0$ : $-\frac{1}{(2+0)^2} = -\frac14$. On retrouve bien le même résultat.`,
      difficulty: 2,
      skills: ["Limite en 0", "Taux d'accroissement", "Forme indéterminée"],
    },
    {
      title: "Simplification d'une expression avec racine carrée",
      prompt: r`Pour $x \ge 0$ et $x \ne 1$, simplifier l'expression $\frac{\sqrt{x} - 1}{x - 1}$ et donner l'expression obtenue en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "1/(sqrt(x)+1)", variable: "x" },
      hint: "Remarque que x − 1 = (√x)² − 1² et factorise par (√x − 1). Pour la saisie, écrire sqrt(x) pour la racine carrée.",
      solution: r`Pour $x \ge 0$, on a $x = (\sqrt{x})^2$. Donc, pour $x \ne 1$ (ce qui garantit $\sqrt{x} \ne 1$ et $x - 1 \ne 0$) :
$$x - 1 = (\sqrt{x})^2 - 1^2 = (\sqrt{x} - 1)(\sqrt{x} + 1).$$
Ainsi
$$\frac{\sqrt{x} - 1}{x - 1} = \frac{\sqrt{x} - 1}{(\sqrt{x} - 1)(\sqrt{x} + 1)} = \frac{1}{\sqrt{x} + 1}.$$
L'expression simplifiée est donc $\frac{1}{\sqrt{x} + 1}$.

Remarque : on peut aussi multiplier par l'expression conjuguée :
$$\frac{\sqrt{x}-1}{x-1} = \frac{(\sqrt{x}-1)(\sqrt{x}+1)}{(x-1)(\sqrt{x}+1)} = \frac{x-1}{(x-1)(\sqrt{x}+1)} = \frac{1}{\sqrt{x}+1}.$$
On en déduit que $\lim_{x\to 1} \frac{\sqrt{x}-1}{x-1} = \frac{1}{\sqrt1 + 1} = \frac12$.`,
      difficulty: 2,
      skills: ["Expression conjuguée", "Simplification", "Racine carrée"],
    },
    {
      title: "Asymptote horizontale d'équation y = 2",
      prompt: r`Parmi les cinq fonctions suivantes, lesquelles ont pour limite $2$ en $+\infty$ (autrement dit, la droite $y = 2$ est asymptote horizontale à leur courbe en $+\infty$) ?`,
      type: "multi",
      options: [
        r`$f(x) = \frac{4x - 1}{2x + 5}$`,
        r`$g(x) = \frac{2x^2 + 3}{x^2 + x + 1}$`,
        r`$h(x) = \frac{2x^2}{x^4 + 1}$`,
        r`$k(x) = \frac{2}{x^2} + 3$`,
        r`$m(x) = \frac{6x^2 - x + 1}{3x^2 + 2}$`,
      ],
      answer: { type: "multi", correct: [0, 1, 4] },
      hint: "Pour chaque fonction, factorise par le terme de plus haut degré au numérateur et au dénominateur.",
      solution: r`- $f(x) = \frac{4x-1}{2x+5} = \frac{4 - \frac1x}{2 + \frac5x} \to \frac42 = 2$ quand $x \to +\infty$. Vrai.
- $g(x) = \frac{2x^2+3}{x^2+x+1} = \frac{2 + \frac{3}{x^2}}{1 + \frac1x + \frac{1}{x^2}} \to \frac21 = 2$. Vrai.
- $h(x) = \frac{2x^2}{x^4+1} = \frac{\frac{2}{x^2}}{1 + \frac{1}{x^4}} \to \frac01 = 0$. Faux.
- $k(x) = \frac{2}{x^2} + 3 \to 0 + 3 = 3$. Faux.
- $m(x) = \frac{6x^2-x+1}{3x^2+2} = \frac{6 - \frac1x + \frac{1}{x^2}}{3 + \frac{2}{x^2}} \to \frac63 = 2$. Vrai.

Les fonctions qui conviennent sont $f$, $g$ et $m$ (réponses 0, 1 et 4).`,
      difficulty: 2,
      skills: ["Limite en +∞", "Asymptote horizontale", "Fraction rationnelle"],
    },
    {
      title: "Nombre de solutions d'une équation bicarrée",
      prompt: r`Combien l'équation $x^4 - 4x^2 + 1 = 0$ admet-elle de solutions réelles ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: "Pose X = x² avec X ≥ 0, résous l'équation du second degré en X, puis reviens à x.",
      solution: r`Posons $X = x^2$, avec $X \ge 0$. L'équation devient
$$X^2 - 4X + 1 = 0.$$
Son discriminant est $\Delta = (-4)^2 - 4 \times 1 \times 1 = 16 - 4 = 12 > 0$. Elle admet donc deux solutions réelles :
$$X_1 = \frac{4 - \sqrt{12}}{2} = \frac{4 - 2\sqrt3}{2} = 2 - \sqrt3, \qquad X_2 = \frac{4 + \sqrt{12}}{2} = 2 + \sqrt3.$$
Or $\sqrt3 \approx 1{,}732$, donc $X_1 = 2 - \sqrt3 \approx 0{,}268 > 0$ et $X_2 = 2 + \sqrt3 \approx 3{,}732 > 0$. Les deux valeurs de $X$ sont donc acceptables.

- $x^2 = 2 - \sqrt3$ donne deux solutions réelles : $x = \sqrt{2 - \sqrt3}$ et $x = -\sqrt{2 - \sqrt3}$.
- $x^2 = 2 + \sqrt3$ donne deux solutions réelles : $x = \sqrt{2 + \sqrt3}$ et $x = -\sqrt{2 + \sqrt3}$.

Ces quatre nombres sont deux à deux distincts (les deux valeurs de $X$ sont différentes et strictement positives). L'équation admet donc exactement $4$ solutions réelles.`,
      difficulty: 2,
      skills: ["Équation bicarrée", "Changement de variable", "Second degré"],
    },
    {
      title: "Conclusion du théorème des valeurs intermédiaires",
      prompt: r`Soit $f$ une fonction continue sur $[0\,;\,3]$ telle que $f(0) = -1$ et $f(3) = 4$. Que peut-on affirmer sur le nombre de solutions de l'équation $f(x) = 2$ dans $[0\,;\,3]$ ? (Répondre par « au moins une », « exactement une » ou « aucune ».)`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "au moins une",
          "au moins une solution",
          "au moins 1",
          "au moins une solution dans [0;3]",
        ],
      },
      hint: "Vérifie que 2 est compris entre f(0) et f(3), puis applique le TVI. L'unicité n'est pas garantie sans hypothèse de monotonie.",
      solution: r`La fonction $f$ est continue sur $[0\,;\,3]$. De plus, $f(0) = -1$ et $f(3) = 4$, donc
$$f(0) = -1 \le 2 \le 4 = f(3).$$
Le nombre $2$ est compris entre $f(0)$ et $f(3)$. D'après le théorème des valeurs intermédiaires, l'équation $f(x) = 2$ admet **au moins une** solution dans $[0\,;\,3]$.

On ne peut pas affirmer qu'elle en admet exactement une : sans hypothèse de stricte monotonie, la fonction peut osciller et couper plusieurs fois la droite d'équation $y = 2$. La réponse est donc « au moins une ».`,
      difficulty: 2,
      skills: ["Théorème des valeurs intermédiaires", "Continuité", "Existence"],
    },
    {
      title: "Asymptote oblique d'une fraction rationnelle",
      prompt: r`Soit $f(x) = \frac{2x^2 - 3x + 1}{x + 1}$. La courbe de $f$ admet en $+\infty$ (et en $-\infty$) une asymptote oblique. Quelle est son équation ?`,
      type: "qcm",
      options: [
        r`$y = 2x - 5$`,
        r`$y = 2x - 3$`,
        r`$y = 2x + 5$`,
        r`$y = -2x + 5$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "Écris f(x) sous la forme ax + b + c/(x+1) en effectuant la division euclidienne du numérateur par (x+1), ou en faisant apparaître (x+1).",
      solution: r`On effectue la division euclidienne de $2x^2 - 3x + 1$ par $x + 1$, ou plus simplement on fait apparaître le facteur $x + 1$ :
$$2x^2 - 3x + 1 = 2x(x + 1) - 5x + 1 = 2x(x+1) - 5(x+1) + 6.$$
Ainsi, pour $x \ne -1$ :
$$f(x) = \frac{2x(x+1) - 5(x+1) + 6}{x+1} = 2x - 5 + \frac{6}{x+1}.$$
Quand $x \to +\infty$ (ou $x \to -\infty$), $\frac{6}{x+1} \to 0$, donc
$$f(x) - (2x - 5) = \frac{6}{x+1} \xrightarrow[x\to\pm\infty]{} 0.$$
La droite d'équation $y = 2x - 5$ est donc une asymptote oblique à la courbe en $+\infty$ et en $-\infty$. La bonne réponse est $y = 2x - 5$.

Remarque : la droite $x = -1$ est une asymptote verticale à la courbe.`,
      difficulty: 3,
      skills: ["Asymptote oblique", "Fraction rationnelle", "Limite en ±∞"],
    },
    {
      title: "Fonctions continues sur ℝ",
      prompt: r`Parmi les cinq fonctions suivantes, lesquelles sont continues sur $\mathbb{R}$ tout entier ?`,
      type: "multi",
      options: [
        r`$f(x) = \frac{x^2 - 9}{x - 3}$ pour $x \ne 3$, prolongée par $f(3) = 6$.`,
        r`$g(x) = \lfloor x \rfloor$ (fonction partie entière).`,
        r`$h(x) = \sqrt{x^2 + 1}$.`,
        r`$k(x) = \frac{1}{x^2 + 1}$.`,
        r`$m(x) = \frac{|x|}{x}$ pour $x \ne 0$, prolongée par $m(0) = 0$.`,
      ],
      answer: { type: "multi", correct: [0, 2, 3] },
      hint: "Pour les fonctions prolongées, calcule la limite en le point suspect et compare-la à la valeur de la fonction. Pour la partie entière, pense aux limites à gauche et à droite en 0.",
      solution: r`- $f$ : pour $x \ne 3$, $f(x) = \frac{(x-3)(x+3)}{x-3} = x + 3$, donc $\lim_{x\to 3} f(x) = 6 = f(3)$. La fonction prolongée est continue en $3$ ; elle l'est aussi sur $\mathbb{R} \setminus \{3\}$ comme quotient de polynômes dont le dénominateur ne s'annule pas. Elle est donc continue sur $\mathbb{R}$. Vrai.
- $g$ : la fonction partie entière n'est pas continue en $0$ (limite à gauche égale à $-1$, limite à droite et valeur en $0$ égales à $0$). Faux.
- $h$ : la fonction $x \mapsto x^2 + 1$ est continue et strictement positive sur $\mathbb{R}$ ; par composition avec la racine carrée (continue sur $[0\,;\,+\infty[$), $h$ est continue sur $\mathbb{R}$. Vrai.
- $k$ : c'est une fonction rationnelle dont le dénominateur $x^2 + 1$ ne s'annule jamais (car $x^2 + 1 \ge 1 > 0$). Elle est donc continue sur $\mathbb{R}$. Vrai.
- $m$ : pour $x > 0$, $m(x) = 1$, donc $\lim_{x\to 0^+} m(x) = 1$ ; pour $x < 0$, $m(x) = -1$, donc $\lim_{x\to 0^-} m(x) = -1$. Ces limites sont différentes de $m(0) = 0$, donc $m$ n'est pas continue en $0$. Faux.

Les fonctions continues sur $\mathbb{R}$ sont $f$, $h$ et $k$ (réponses 0, 2 et 3).`,
      difficulty: 3,
      skills: ["Continuité", "Prolongement", "Composition", "Partie entière"],
    },
    {
      title: "TVI, unicité et encadrement de la solution",
      prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 + 2x - 2$. On admet que l'équation $f(x) = 0$ admet une unique solution réelle $\alpha$. Donner la valeur de $\alpha$ arrondie à $10^{-2}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 0.77, tolerance: 0 },
      hint: "Montre que f est strictement croissante, puis calcule f(0,77), f(0,78) et f(0,775) pour encadrer α et préciser l'arrondi.",
      solution: r`La fonction $f$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 + 2$. Pour tout réel $x$, $3x^2 \ge 0$, donc $f'(x) \ge 2 > 0$ : $f$ est strictement croissante sur $\mathbb{R}$.

De plus, $f(0) = -2 < 0$ et $f(1) = 1 + 2 - 2 = 1 > 0$. Comme $f$ est continue et strictement croissante sur $[0\,;\,1]$, le théorème des valeurs intermédiaires (version stricte) montre que l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\mathbb{R}$, et que $\alpha \in ]0\,;\,1[$.

Encadrons $\alpha$ :
- $f(0{,}77) = 0{,}77^3 + 2 \times 0{,}77 - 2 = 0{,}456533 + 1{,}54 - 2 = -0{,}003467 < 0$.
- $f(0{,}78) = 0{,}78^3 + 2 \times 0{,}78 - 2 = 0{,}474552 + 1{,}56 - 2 = 0{,}034552 > 0$.

Comme $f$ est strictement croissante, $f(0{,}77) < f(\alpha) < f(0{,}78)$ entraîne $0{,}77 < \alpha < 0{,}78$.

Précisons pour l'arrondi : $f(0{,}775) = 0{,}775^3 + 2 \times 0{,}775 - 2 = 0{,}465484375 + 1{,}55 - 2 = 0{,}015484375 > 0 = f(\alpha)$. Comme $f$ est strictement croissante, on a $\alpha < 0{,}775$. Ainsi
$$0{,}77 < \alpha < 0{,}775,$$
donc $\alpha$ est plus proche de $0{,}77$ que de $0{,}78$ : $\alpha \approx 0{,}77$ arrondi à $10^{-2}$.`,
      difficulty: 3,
      skills: ["TVI", "Fonction polynôme", "Encadrement", "Arrondi"],
    },
    {
      title: "Limite d'une suite récurrente homographique",
      prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = \frac{2u_n + 3}{u_n + 2}$. On admet que $(u_n)$ converge vers un réel $\ell$. Que vaut $\ell$ ?`,
      type: "qcm",
      options: [r`$\sqrt3$`, r`$\frac32$`, r`$3$`, r`$-\sqrt3$`],
      answer: { type: "qcm", correct: [0] },
      hint: "La fonction f(x) = (2x+3)/(x+2) est continue sur [0 ; +∞[. En passant à la limite dans u_{n+1} = f(u_n), on obtient une équation vérifiée par ℓ. N'oublie pas de vérifier le signe de ℓ.",
      solution: r`La fonction $f(x) = \frac{2x+3}{x+2}$ est définie et continue sur $[0\,;\,+\infty[$ (le dénominateur $x+2$ ne s'y annule pas). De plus, pour tout $x \ge 0$, $f(x) > 0$. Par récurrence, comme $u_0 = 1 > 0$, on a $u_n > 0$ pour tout entier naturel $n$.

La suite $(u_n)$ converge vers $\ell$ et $f$ est continue en $\ell$ (car $\ell \ge 0$). En passant à la limite dans la relation $u_{n+1} = f(u_n)$, on obtient :
$$\ell = \frac{2\ell + 3}{\ell + 2}.$$
Comme $\ell \ge 0$, on a $\ell + 2 \ne 0$ et on peut multiplier par $\ell + 2$ :
$$\ell(\ell + 2) = 2\ell + 3 \iff \ell^2 + 2\ell = 2\ell + 3 \iff \ell^2 = 3.$$
Ainsi $\ell = \sqrt3$ ou $\ell = -\sqrt3$. Or $u_n > 0$ pour tout $n$, donc $\ell \ge 0$ : on exclut $-\sqrt3$. Par conséquent, $\ell = \sqrt3$.

Vérification numérique : $u_0 = 1$, $u_1 = \frac53 \approx 1{,}667$, $u_2 = \frac{19}{11} \approx 1{,}727$, $u_3 = \frac{71}{41} \approx 1{,}7317$, ce qui est cohérent avec $\sqrt3 \approx 1{,}732$. La bonne réponse est $\sqrt3$.`,
      difficulty: 3,
      skills: ["Suite récurrente", "Point fixe", "Continuité", "Limite"],
    },
  ],
};
