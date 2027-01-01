import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Divisibilité, PGCD, Bézout et Gauss n°4.
 * Problème de synthèse : réinvestissement des nombres complexes (module,
 * conjugué), entiers de Gauss et norme, puis sommes de deux carrés et
 * critère de non-représentation par un nombre premier congru à 3 modulo 4.
 */
const exam: Exam = {
  id: "llg-exp-arithmetique-bezout-4",
  levelId: "expertes",
  chapterId: "exp-arithmetique-bezout",
  title: "Devoir type LLG / Henry-IV — Divisibilité, PGCD, Bézout et Gauss (Expertes) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement des nombres complexes, entiers de Gauss et norme multiplicative, problème de synthèse sur les sommes de deux carrés. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Nombres complexes",
    "Entiers de Gauss",
    "Sommes de deux carrés",
    "Divisibilité",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : nombres complexes et module",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On rappelle que pour tous nombres complexes $z$ et $z'$, on a $|zz'| = |z|\,|z'|$ et $z\bar z = |z|^2$. On rappelle également que, pour tout réel $\theta$, $e^{i\theta} = \cos\theta + i\sin\theta$, avec en particulier $e^{i\pi/2} = i$ et $e^{i\pi/4} = \dfrac{\sqrt{2}}{2}(1 + i)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le produit $(3 + 2i)(3 - 2i)$.`,
          answer: { type: "numeric", value: 13, tolerance: 0 },
          points: 1.5,
          solution: r`On développe en utilisant $i^2 = -1$ :
$$ (3 + 2i)(3 - 2i) = 3^2 - (2i)^2 = 9 - 4i^2 = 9 + 4 = 13. $$
Plus directement, $3 + 2i$ et $3 - 2i$ sont conjugués, donc leur produit est le carré de leur module :
$$ (3 + 2i)(3 - 2i) = |3 + 2i|^2 = 3^2 + 2^2 = 9 + 4 = 13. $$
Le résultat est le nombre réel $13$.`,
          skills: ["Nombres complexes", "Conjugué", "Module"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $(1 + i)^8$.`,
          answer: { type: "numeric", value: 16, tolerance: 0 },
          points: 1.75,
          solution: r`Deux méthodes conduisent au même résultat.

**Méthode algébrique.** On a $(1 + i)^2 = 1 + 2i + i^2 = 2i$. Donc
$$ (1 + i)^4 = \left((1 + i)^2\right)^2 = (2i)^2 = 4i^2 = -4, $$
puis
$$ (1 + i)^8 = \left((1 + i)^4\right)^2 = (-4)^2 = 16. $$

**Méthode trigonométrique.** On écrit $1 + i = \sqrt{2}\,e^{i\pi/4}$, donc par la formule de Moivre,
$$ (1 + i)^8 = (\sqrt{2})^8 e^{i\,8\pi/4} = 2^4 e^{2i\pi} = 16 \times 1 = 16. $$
Ainsi $(1 + i)^8 = 16$.`,
          skills: ["Nombres complexes", "Puissances", "Forme exponentielle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq nombres complexes suivants, lequel est un nombre réel ?`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`$(1 + i)^2$`,
            r`$(2 + i)(2 - i)$`,
            r`$(1 + 2i)(2 - i)$`,
            r`$(3 + i)^2$`,
            r`$\dfrac{1 - i}{1 + i}$`,
          ],
          points: 1.75,
          solution: r`Calculons la forme algébrique de chacun des cinq nombres proposés.

- $(1 + i)^2 = 1 + 2i + i^2 = 2i$ : ce nombre n'est pas réel (sa partie imaginaire vaut $2$).
- $(2 + i)(2 - i) = 2^2 + 1^2 = 5$ : c'est un nombre réel. Il s'agit du produit d'un nombre et de son conjugué.
- $(1 + 2i)(2 - i) = 2 - i + 4i - 2i^2 = 2 + 3i + 2 = 4 + 3i$ : ce nombre n'est pas réel.
- $(3 + i)^2 = 9 + 6i + i^2 = 8 + 6i$ : ce nombre n'est pas réel.
- $\dfrac{1 - i}{1 + i} = \dfrac{(1 - i)^2}{(1 + i)(1 - i)} = \dfrac{1 - 2i + i^2}{2} = \dfrac{-2i}{2} = -i$ : ce nombre est imaginaire pur, non réel.

Le seul nombre réel de la liste est donc $(2 + i)(2 - i) = 5$.`,
          skills: ["Nombres complexes", "Forme algébrique", "QCM"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Entiers de Gauss : norme et divisibilité",
      statement: r`On appelle **entier de Gauss** tout nombre complexe de la forme $z = a + ib$, où $a$ et $b$ sont des entiers relatifs. L'ensemble des entiers de Gauss est noté $\mathbb{Z}[i]$.

Pour $z = a + ib \in \mathbb{Z}[i]$, on appelle **norme** de $z$ le nombre
$$ N(z) = z\bar z = a^2 + b^2. $$
On dit que $z \in \mathbb{Z}[i]$ **divise** $z' \in \mathbb{Z}[i]$ s'il existe $w \in \mathbb{Z}[i]$ tel que $z' = zw$. On dit que $z \in \mathbb{Z}[i]$ est une **unité** si $z$ divise $1$ dans $\mathbb{Z}[i]$, c'est-à-dire s'il existe $w \in \mathbb{Z}[i]$ tel que $zw = 1$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la norme $N(2 + 5i)$.`,
          answer: { type: "numeric", value: 29, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $z = 2 + 5i$, on a $a = 2$ et $b = 5$, donc
$$ N(2 + 5i) = 2^2 + 5^2 = 4 + 25 = 29. $$
On peut aussi vérifier par le calcul du produit avec le conjugué :
$$ (2 + 5i)(2 - 5i) = 4 - 10i + 10i - 25i^2 = 4 + 25 = 29. $$
La norme de $2 + 5i$ vaut donc $29$.`,
          skills: ["Entiers de Gauss", "Norme", "Conjugué"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Parmi les cinq quotients suivants, lesquels sont des entiers de Gauss ?`,
          answer: { type: "multi", correct: [0, 3, 4] },
          options: [
            r`$\dfrac{7 + i}{3 + 4i}$`,
            r`$\dfrac{5 + 2i}{1 + i}$`,
            r`$\dfrac{3 + 2i}{1 + i}$`,
            r`$\dfrac{4 + 2i}{1 + i}$`,
            r`$\dfrac{2 + i}{1 - 2i}$`,
          ],
          points: 2,
          solution: r`Pour diviser par un nombre complexe, on multiplie numérateur et dénominateur par le conjugué. Rappelons que $(a + bi)(a - bi) = a^2 + b^2$.

- $\dfrac{7 + i}{3 + 4i} = \dfrac{(7 + i)(3 - 4i)}{3^2 + 4^2} = \dfrac{21 - 28i + 3i - 4i^2}{25} = \dfrac{25 - 25i}{25} = 1 - i$. C'est un entier de Gauss.
- $\dfrac{5 + 2i}{1 + i} = \dfrac{(5 + 2i)(1 - i)}{2} = \dfrac{5 - 5i + 2i - 2i^2}{2} = \dfrac{7 - 3i}{2}$. La partie réelle $\dfrac{7}{2}$ n'est pas entière : ce n'est pas un entier de Gauss.
- $\dfrac{3 + 2i}{1 + i} = \dfrac{(3 + 2i)(1 - i)}{2} = \dfrac{3 - 3i + 2i - 2i^2}{2} = \dfrac{5 - i}{2}$. La partie imaginaire $-\dfrac{1}{2}$ n'est pas entière : ce n'est pas un entier de Gauss.
- $\dfrac{4 + 2i}{1 + i} = \dfrac{(4 + 2i)(1 - i)}{2} = \dfrac{4 - 4i + 2i - 2i^2}{2} = \dfrac{6 - 2i}{2} = 3 - i$. C'est un entier de Gauss.
- $\dfrac{2 + i}{1 - 2i} = \dfrac{(2 + i)(1 + 2i)}{1^2 + 2^2} = \dfrac{2 + 4i + i + 2i^2}{5} = \dfrac{5i}{5} = i$. C'est un entier de Gauss.

Les quotients qui sont des entiers de Gauss sont donc les premier, quatrième et cinquième.`,
          skills: ["Entiers de Gauss", "Division", "Multi"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer le nombre d'unités de $\mathbb{Z}[i]$, c'est-à-dire le nombre d'entiers de Gauss $z$ tels que $z$ divise $1$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Soit $z = a + ib \in \mathbb{Z}[i]$ une unité. Il existe alors $w \in \mathbb{Z}[i]$ tel que $zw = 1$. En passant aux normes et en utilisant la multiplicativité de la norme, $N(z)N(w) = N(1) = 1$. Comme $N(z)$ et $N(w)$ sont des entiers naturels, on a nécessairement $N(z) = 1$, c'est-à-dire
$$ a^2 + b^2 = 1. $$
Les carrés d'entiers inférieurs ou égaux à $1$ sont $0$ et $1$. On a donc soit $a^2 = 1$ et $b = 0$ (ce qui donne $z = 1$ ou $z = -1$), soit $a = 0$ et $b^2 = 1$ (ce qui donne $z = i$ ou $z = -i$).

Réciproquement, $1 \times 1 = 1$, $(-1) \times (-1) = 1$, $i \times (-i) = 1$, donc ces quatre nombres sont bien des unités. Les unités de $\mathbb{Z}[i]$ sont donc $1$, $-1$, $i$ et $-i$ : il y en a $4$.`,
          skills: ["Entiers de Gauss", "Norme", "Unités"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Combien d'entiers de Gauss $z$ vérifient $N(z) = 25$ ?`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 2,
          solution: r`Soit $z = a + ib$ avec $a, b \in \mathbb{Z}$. La condition $N(z) = 25$ s'écrit $a^2 + b^2 = 25$. Comme $a^2 \leqslant 25$ et $b^2 \leqslant 25$, on a $|a| \leqslant 5$ et $|b| \leqslant 5$. Les carrés parfaits inférieurs ou égaux à $25$ sont $0$, $1$, $4$, $9$, $16$ et $25$. Cherchons les paires $(a^2, b^2)$ de somme $25$ :
- $0 + 25 = 25$, ce qui donne $(|a|, |b|) = (0, 5)$ ou $(5, 0)$ ;
- $9 + 16 = 25$, ce qui donne $(|a|, |b|) = (3, 4)$ ou $(4, 3)$.

Il n'y a pas d'autre possibilité ($1 + 24$, $4 + 21$, $16 + 9$ déjà compté). Pour chaque couple $(|a|, |b|)$ avec $|a| \neq 0$ et $|b| \neq 0$, il y a $4$ choix de signes, et pour $(0, 5)$ ou $(5, 0)$ il y a $4$ couples au total : $(5, 0)$, $(-5, 0)$, $(0, 5)$, $(0, -5)$.

Au total : $4$ solutions avec l'un des coefficients nul, et $4 + 4 = 8$ solutions de la forme $(\pm 3, \pm 4)$ ou $(\pm 4, \pm 3)$. Il y a donc $4 + 8 = 12$ entiers de Gauss de norme $25$.`,
          skills: ["Entiers de Gauss", "Norme", "Dénombrement"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : sommes de deux carrés",
      statement: r`Dans tout l'exercice, on dit qu'un entier $n$ est une **somme de deux carrés** s'il existe des entiers relatifs $a$ et $b$ tels que $n = a^2 + b^2$ (l'un des deux, ou les deux, pouvant être nuls).

On admet le lemme fondamental suivant : si un nombre premier $p$ congru à $3$ modulo $4$ divise une somme de deux carrés $a^2 + b^2$, alors $p$ divise $a$ et $p$ divise $b$.

On rappelle que $1013 = 22^2 + 23^2$, que $2025 = 45^2$, que $2026 = 2 \times 1013$, et que
$$ 2021 = 43 \times 47, \qquad 2023 = 7 \times 17^2, \qquad 2024 = 2^3 \times 11 \times 23. $$`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Démontrer le lemme pour $p = 3$ : si $3 \mid (a^2 + b^2)$, alors $3 \mid a$ et $3 \mid b$. En déduire le nombre de couples $(a, b)$ d'entiers relatifs tels que $a^2 + b^2 = 9$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`Soit $a$ et $b$ deux entiers tels que $3 \mid (a^2 + b^2)$. Examinons les restes de la division euclidienne par $3$.

- Si un entier $n$ est divisible par $3$, alors $n^2 \equiv 0 \pmod{3}$.
- Si $n$ n'est pas divisible par $3$, alors $n \equiv 1$ ou $n \equiv 2 \equiv -1 \pmod{3}$, donc dans les deux cas $n^2 \equiv 1 \pmod{3}$.

Ainsi, tout carré est congru à $0$ ou à $1$ modulo $3$. Si ni $a$ ni $b$ n'était divisible par $3$, on aurait $a^2 \equiv 1$ et $b^2 \equiv 1 \pmod{3}$, donc $a^2 + b^2 \equiv 2 \pmod{3}$, ce qui contredit $3 \mid (a^2 + b^2)$. Donc $3 \mid a$ ou $3 \mid b$ ; mais alors l'autre carré est aussi divisible par $3$, donc $3$ divise l'autre entier également.

Maintenant, si $a^2 + b^2 = 9$, le lemme appliqué à $p = 3$ donne $a = 3a'$ et $b = 3b'$ avec $a', b' \in \mathbb{Z}$. Alors $9 = 9(a'^2 + b'^2)$, soit $a'^2 + b'^2 = 1$. Les solutions sont $(a', b') \in \{(1, 0)\,;\,(-1, 0)\,;\,(0, 1)\,;\,(0, -1)\}$, d'où
$$ (a, b) \in \{(3, 0)\,;\,(-3, 0)\,;\,(0, 3)\,;\,(0, -3)\}. $$
Il y a donc exactement $4$ couples solutions.`,
          skills: ["Disjonction de cas", "Congruences", "Sommes de deux carrés"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`En utilisant $1013 = 22^2 + 23^2$, montrer que $2026 = 2 \times 1013$ est une somme de deux carrés. On admet que le couple $(a, b)$ d'entiers vérifiant $0 < a < b$ et $a^2 + b^2 = 2026$ est unique ; que vaut $a + b$ ?`,
          answer: { type: "numeric", value: 46, tolerance: 0 },
          points: 2.25,
          solution: r`On utilise l'identité de Brahmagupta :
$$ (a^2 + b^2)(c^2 + d^2) = (ac - bd)^2 + (ad + bc)^2, $$
que l'on vérifie en développant les deux membres. Avec $a = 1$, $b = 1$ (car $2 = 1^2 + 1^2$), $c = 22$ et $d = 23$ (car $1013 = 22^2 + 23^2$), on obtient
$$ 2026 = 2 \times 1013 = (1^2 + 1^2)(22^2 + 23^2) = (22 - 23)^2 + (23 + 22)^2 = (-1)^2 + 45^2 = 1^2 + 45^2. $$
Ainsi $2026 = 1^2 + 45^2$ : $2026$ est bien une somme de deux carrés.

Le couple $(a, b) = (1, 45)$ vérifie $0 < a < b$ et $a^2 + b^2 = 2026$. D'après l'unicité admise, c'est le seul, donc $a + b = 1 + 45 = 46$. Vérification directe : $45^2 = 2025$ et $2025 + 1 = 2026$.`,
          skills: ["Sommes de deux carrés", "Identité de Brahmagupta", "Calcul"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer le nombre de couples $(a, b)$ d'entiers relatifs tels que $a^2 + b^2 = 65$.`,
          answer: { type: "numeric", value: 16, tolerance: 0 },
          points: 1.75,
          solution: r`Comme $a^2 \leqslant 65$ et $b^2 \leqslant 65$, on a $|a| \leqslant 8$ et $|b| \leqslant 8$. Les carrés parfaits inférieurs ou égaux à $65$ sont
$$ 0,\ 1,\ 4,\ 9,\ 16,\ 25,\ 36,\ 49,\ 64. $$
Cherchons les paires $(a^2, b^2)$ dont la somme vaut $65$ :
- $1 + 64 = 65$, ce qui donne $|a| = 1$, $|b| = 8$ ou $|a| = 8$, $|b| = 1$ ;
- $16 + 49 = 65$, ce qui donne $|a| = 4$, $|b| = 7$ ou $|a| = 7$, $|b| = 4$ ;
- $64 + 1$ et $49 + 16$ redonnent les mêmes couples.

Il n'y a pas d'autre possibilité (on peut aussi vérifier que $65$ n'est pas un carré, donc $a$ et $b$ sont non nuls). Pour chacun des quatre couples de valeurs absolues $(|a|, |b|) \in \{(1, 8), (8, 1), (4, 7), (7, 4)\}$, il y a $2 \times 2 = 4$ choix de signes pour $a$ et $b$. Le nombre de couples est donc
$$ 4 \times 4 = 16. $$
On peut le vérifier avec les entiers de Gauss : $65 = 5 \times 13 = (2 + i)(2 - i)(3 + 2i)(3 - 2i)$ admet $16$ diviseurs de norme $65$, ce qui correspond aux $16$ couples.`,
          skills: ["Sommes de deux carrés", "Dénombrement", "Carrés parfaits"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les cinq entiers $2021$, $2023$, $2024$, $2025$ et $2026$, combien sont des sommes de deux carrés ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 2.25,
          solution: r`Utilisons le lemme admis : si un nombre premier $p \equiv 3 \pmod{4}$ divise $a^2 + b^2$, alors $p \mid a$ et $p \mid b$, donc $p^2 \mid (a^2 + b^2)$. Ainsi, si un nombre premier $p \equiv 3 \pmod{4}$ divise $n$ sans que $p^2$ divise $n$, alors $n$ n'est pas une somme de deux carrés.

- $2021 = 43 \times 47$. Le nombre $43$ est premier et $43 \equiv 3 \pmod{4}$ ; il divise $2021$, mais $43^2 = 1849$ ne divise pas $2021 = 43 \times 47$ (car $43 \nmid 47$). Donc $2021$ n'est pas une somme de deux carrés.
- $2023 = 7 \times 17^2$. Le nombre $7$ est premier, $7 \equiv 3 \pmod{4}$, et $7 \mid 2023$ mais $7^2 = 49$ ne divise pas $2023 = 7 \times 289$ (car $7 \nmid 289$). Donc $2023$ n'est pas une somme de deux carrés.
- $2024 = 2^3 \times 11 \times 23$. Le nombre $11$ est premier, $11 \equiv 3 \pmod{4}$, et $11 \mid 2024$, mais $11^2 = 121$ ne divise pas $2024$ (car $2024 = 11 \times 184$ et $11 \nmid 184$). Donc $2024$ n'est pas une somme de deux carrés.
- $2025 = 45^2 + 0^2$ : c'est une somme de deux carrés.
- $2026 = 1^2 + 45^2$ d'après la question 9 : c'est une somme de deux carrés.

Il y a donc exactement $2$ entiers parmi les cinq qui sont des sommes de deux carrés : $2025$ et $2026$.`,
          skills: ["Sommes de deux carrés", "Nombres premiers", "Divisibilité"],
        },
      ],
    },
  ],
};

export default exam;
