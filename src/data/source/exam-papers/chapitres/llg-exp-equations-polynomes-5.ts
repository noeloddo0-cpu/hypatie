import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Équations du second degré et polynômes dans C n°5.
 * Défi : automatismes exigeants (racines carrées, sommes de puissances, factorisation
 * de z^3 + 8, généralités), racines cinquièmes de l'unité et calcul exact de cos(2pi/5),
 * équation (z + 1)^n = (z - 1)^n avec question pour aller plus loin sur n = 7.
 */
const exam: Exam = {
  id: "llg-exp-equations-polynomes-5",
  levelId: "expertes",
  chapterId: "exp-equations-polynomes",
  title: "Devoir type LLG / Henry-IV — Équations du second degré et polynômes dans C (Expertes) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes exigeants sur les racines carrées et les sommes de puissances, racines cinquièmes de l'unité et calcul exact de cosinus, équation (z+1)^n = (z-1)^n avec question pour aller plus loin. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Racines carrées",
    "Racines de l'unité",
    "Relations coefficients-racines",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes exigeants : racines carrées, sommes de puissances et factorisation",
      statement: r`Cet exercice comporte quatre questions indépendantes. On rappelle que tout nombre complexe non nul $\alpha$ admet exactement deux racines carrées dans $\mathbb{C}$, opposées l'une de l'autre, et que si un polynôme unitaire de degré $n \geqslant 2$ s'écrit
$$ z^n + a_{n-1}z^{n-1} + a_{n-2}z^{n-2} + \cdots + a_1 z + a_0 = \prod_{k=1}^{n}(z - z_k), $$
les racines $z_k$ étant comptées avec multiplicité, alors
$$ \sum_{k=1}^{n} z_k = -a_{n-1} \qquad \text{et} \qquad \sum_{1 \leqslant j < k \leqslant n} z_j z_k = a_{n-2}. $$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne les racines carrées dans $\mathbb{C}$ du nombre $1 + i\sqrt{3}$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\pm\left(\dfrac{\sqrt{6}}{2} + i\dfrac{\sqrt{2}}{2}\right)$`,
            r`$\pm\left(\dfrac{\sqrt{6}}{2} - i\dfrac{\sqrt{2}}{2}\right)$`,
            r`$\pm\left(\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{6}}{2}\right)$`,
            r`$\pm\left(\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right)$`,
          ],
          points: 1.5,
          solution: r`Cherchons $z = x + iy$ avec $x, y \in \mathbb{R}$ tel que $z^2 = 1 + i\sqrt{3}$. On a
$$ x^2 - y^2 = 1, \qquad 2xy = \sqrt{3}, \qquad x^2 + y^2 = |1 + i\sqrt{3}| = \sqrt{1^2 + (\sqrt{3})^2} = \sqrt{4} = 2. $$
En additionnant et en retranchant les première et troisième égalités :
$$ 2x^2 = 3 \implies x^2 = \dfrac{3}{2}, \qquad 2y^2 = 1 \implies y^2 = \dfrac{1}{2}. $$
Ainsi $x = \pm\dfrac{\sqrt{6}}{2}$ et $y = \pm\dfrac{\sqrt{2}}{2}$. Comme $2xy = \sqrt{3} > 0$, $x$ et $y$ ont le même signe, donc les deux racines carrées sont
$$ z = \dfrac{\sqrt{6}}{2} + i\dfrac{\sqrt{2}}{2} \qquad \text{et} \qquad z = -\left(\dfrac{\sqrt{6}}{2} + i\dfrac{\sqrt{2}}{2}\right). $$
Vérifions : $\left(\dfrac{\sqrt{6}}{2} + i\dfrac{\sqrt{2}}{2}\right)^2 = \dfrac{6}{4} - \dfrac{2}{4} + 2i\,\dfrac{\sqrt{12}}{4} = 1 + i\sqrt{3}$. La première proposition est exacte.`,
          skills: ["Racines carrées d'un complexe", "Méthode algébrique", "Forme exponentielle", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Soit $P(z) = z^4 - 2z^3 + 5z^2 - z + 7$. Sans déterminer ses racines, calculer la somme des carrés des racines de $P$ dans $\mathbb{C}$, comptées avec multiplicité.`,
          answer: { type: "numeric", value: -6, tolerance: 0 },
          points: 1.5,
          solution: r`Notons $z_1, z_2, z_3, z_4$ les racines de $P$, comptées avec multiplicité. Le polynôme $P$ est unitaire de degré $4$, avec $a_3 = -2$ et $a_2 = 5$. Les relations coefficients-racines donnent
$$ \sigma_1 = z_1 + z_2 + z_3 + z_4 = -a_3 = 2, \qquad \sigma_2 = \sum_{1 \leqslant j < k \leqslant 4} z_j z_k = a_2 = 5. $$
On utilise l'identité, valable dans $\mathbb{C}$,
$$ z_1^2 + z_2^2 + z_3^2 + z_4^2 = \left(\sum_{k=1}^{4} z_k\right)^2 - 2\sum_{j<k} z_j z_k = \sigma_1^2 - 2\sigma_2. $$
Donc
$$ z_1^2 + z_2^2 + z_3^2 + z_4^2 = 2^2 - 2 \times 5 = 4 - 10 = -6. $$
La somme cherchée vaut donc $-6$. Le fait que le résultat soit négatif n'est pas choquant : les carrés de complexes non réels ne sont pas positifs.`,
          skills: ["Relations coefficients-racines", "Somme des carrés", "Calcul algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne la factorisation du polynôme $z^3 + 8$ dans $\mathbb{C}[z]$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$(z + 2)\left(z - 1 - i\sqrt{3}\right)\left(z - 1 + i\sqrt{3}\right)$`,
            r`$(z - 2)\left(z + 1 - i\sqrt{3}\right)\left(z + 1 + i\sqrt{3}\right)$`,
            r`$(z + 2)\left(z + 1 - i\sqrt{3}\right)\left(z + 1 + i\sqrt{3}\right)$`,
            r`$(z + 2)\left(z - 2 - i\sqrt{3}\right)\left(z - 2 + i\sqrt{3}\right)$`,
          ],
          points: 1.25,
          solution: r`Reconnaissons une somme de cubes : pour tous $a$ et $b$,
$$ a^3 + b^3 = (a + b)\left(a^2 - ab + b^2\right). $$
Avec $a = z$ et $b = 2$ :
$$ z^3 + 8 = (z + 2)\left(z^2 - 2z + 4\right). $$
Cherchons les racines du trinôme $z^2 - 2z + 4$ : son discriminant vaut $\Delta = (-2)^2 - 4 \times 1 \times 4 = 4 - 16 = -12 < 0$, donc ses racines sont complexes conjuguées :
$$ z = \dfrac{2 \pm i\sqrt{12}}{2} = \dfrac{2 \pm 2i\sqrt{3}}{2} = 1 \pm i\sqrt{3}. $$
Ainsi $z^2 - 2z + 4 = \left(z - 1 - i\sqrt{3}\right)\left(z - 1 + i\sqrt{3}\right)$ et
$$ z^3 + 8 = (z + 2)\left(z - 1 - i\sqrt{3}\right)\left(z - 1 + i\sqrt{3}\right). $$
La première proposition est exacte. La deuxième donne la factorisation de $z^3 - 8$ ; la troisième développe $(z+2)(z^2+2z+4) = z^3 + 4z^2 + 8z + 8$ ; la quatrième ne s'annule pas en $-2$ puisque le facteur $(z+2)$ est le seul à s'annuler en $-2$.`,
          skills: ["Factorisation dans C", "Identité remarquable", "Second degré dans C", "QCM"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes sur les polynômes et leurs racines, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`Tout polynôme de degré $n \geqslant 1$ à coefficients complexes admet exactement $n$ racines dans $\mathbb{C}$, comptées avec multiplicité.`,
            r`Si $\alpha$ est racine de multiplicité $2$ d'un polynôme $P$, alors $P(\alpha) = 0$ et $P'(\alpha) = 0$.`,
            r`Tout polynôme de degré impair à coefficients réels admet au moins une racine réelle.`,
            r`Si $P(\alpha) = 0$ et $P'(\alpha) = 0$, alors $\alpha$ est racine de multiplicité exactement $2$ de $P$.`,
            r`Le polynôme $z^3 - 1$ admet trois racines réelles distinctes.`,
          ],
          points: 1.25,
          solution: r`L'affirmation A est le théorème fondamental de l'algèbre (ou théorème de d'Alembert-Gauss) : tout polynôme non constant de degré $n$ à coefficients complexes se factorise entièrement en facteurs linéaires et possède donc exactement $n$ racines comptées avec multiplicité. Vraie.

Pour l'affirmation B, si $\alpha$ est racine de multiplicité $2$ de $P$, alors $P(z) = (z - \alpha)^2 Q(z)$. En dérivant le produit : $P'(z) = 2(z - \alpha)Q(z) + (z - \alpha)^2 Q'(z)$, donc $P(\alpha) = 0$ et $P'(\alpha) = 0$. Vraie.

Pour l'affirmation C, un polynôme de degré impair à coefficients réels a des limites de signes opposés en $-\infty$ et $+\infty$ (le terme de plus haut degré, de degré impair, change de signe), donc il s'annule au moins une fois sur $\mathbb{R}$ par le théorème des valeurs intermédiaires. On peut aussi remarquer que les racines non réelles d'un polynôme réel vont par paires conjuguées ; comme le nombre total de racines comptées avec multiplicité est impair, il reste au moins une racine réelle. Vraie.

L'affirmation D est fausse : pour $P(z) = (z - 1)^3$, on a $P(1) = P'(1) = 0$, mais $1$ est racine de multiplicité $3$.

L'affirmation E est fausse : $z^3 - 1 = (z - 1)(z^2 + z + 1)$ et le trinôme $z^2 + z + 1$ a pour discriminant $-3 < 0$, donc ses racines sont $e^{\pm i\frac{2\pi}{3}}$, non réelles. Le polynôme $z^3 - 1$ n'admet qu'une seule racine réelle, $1$. Les affirmations vraies sont A, B et C.`,
          skills: ["Théorème fondamental de l'algèbre", "Multiplicité", "Racines conjuguées", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Racines cinquièmes de l'unité et calcul exact de cosinus",
      statement: r`On pose
$$ \omega = e^{i\frac{2\pi}{5}}. $$
On rappelle que pour tout entier $n \geqslant 1$ et tout nombre complexe $x \neq 1$,
$$ 1 + x + x^2 + \cdots + x^{n-1} = \dfrac{1 - x^n}{1 - x}, $$
que $\omega^5 = 1$, et que pour tout réel $\theta$, $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$. On rappelle enfin qu'un nombre complexe de module $1$ s'écrit $e^{i\theta}$ et que $\overline{e^{i\theta}} = e^{-i\theta}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer la valeur exacte de la somme $S = \omega + \omega^2 + \omega^3 + \omega^4$.`,
          answer: { type: "numeric", value: -1, tolerance: 0 },
          points: 1.5,
          solution: r`Comme $\omega = e^{i\frac{2\pi}{5}}$ et que $\dfrac{2\pi}{5} \not\equiv 0 \pmod{2\pi}$, on a $\omega \neq 1$. Appliquons la formule de somme géométrique avec $x = \omega$ et $n = 5$ :
$$ 1 + \omega + \omega^2 + \omega^3 + \omega^4 = \dfrac{1 - \omega^5}{1 - \omega}. $$
Or $\omega^5 = e^{i\frac{2\pi}{5} \times 5} = e^{i2\pi} = 1$, donc le numérateur est nul et le dénominateur $1 - \omega$ est non nul :
$$ 1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0. $$
Ainsi $S = \omega + \omega^2 + \omega^3 + \omega^4 = -1$.`,
          skills: ["Racines de l'unité", "Somme géométrique", "Relations coefficients-racines"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`On pose $A = \omega + \omega^4$ et $B = \omega^2 + \omega^3$. Calculer le produit $AB$, puis en déduire la valeur exacte de $A^2 + B^2$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Développons $AB$ en utilisant $\omega^5 = 1$ :
$$ AB = \left(\omega + \omega^4\right)\left(\omega^2 + \omega^3\right) = \omega^3 + \omega^4 + \omega^6 + \omega^7 = \omega^3 + \omega^4 + \omega + \omega^2, $$
car $\omega^6 = \omega^5 \cdot \omega = \omega$ et $\omega^7 = \omega^5 \cdot \omega^2 = \omega^2$. Donc
$$ AB = \omega + \omega^2 + \omega^3 + \omega^4 = S = -1. $$
Par ailleurs, $A + B = \omega + \omega^4 + \omega^2 + \omega^3 = S = -1$. On utilise alors l'identité $A^2 + B^2 = (A + B)^2 - 2AB$ :
$$ A^2 + B^2 = (-1)^2 - 2 \times (-1) = 1 + 2 = 3. $$
La valeur exacte demandée est donc $3$.`,
          skills: ["Racines de l'unité", "Produit et somme", "Identités remarquables"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne la valeur exacte de $\cos\dfrac{2\pi}{5}$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\cos\dfrac{2\pi}{5} = \dfrac{\sqrt{5} - 1}{4}$`,
            r`$\cos\dfrac{2\pi}{5} = \dfrac{\sqrt{5} + 1}{4}$`,
            r`$\cos\dfrac{2\pi}{5} = -\dfrac{\sqrt{5} + 1}{4}$`,
            r`$\cos\dfrac{2\pi}{5} = \dfrac{1 - \sqrt{5}}{4}$`,
          ],
          points: 1.5,
          solution: r`Comme $\omega^4 = e^{i\frac{8\pi}{5}} = e^{-i\frac{2\pi}{5}} = \overline{\omega}$, on a
$$ A = \omega + \omega^4 = e^{i\frac{2\pi}{5}} + e^{-i\frac{2\pi}{5}} = 2\cos\dfrac{2\pi}{5}. $$
De même, $\omega^3 = e^{i\frac{6\pi}{5}} = e^{-i\frac{4\pi}{5}} = \overline{\omega^2}$, donc
$$ B = \omega^2 + \omega^3 = 2\cos\dfrac{4\pi}{5}. $$
D'après les questions précédentes, $A + B = -1$ et $AB = -1$. Les nombres $A$ et $B$ sont donc les racines du trinôme
$$ t^2 - (A + B)t + AB = t^2 + t - 1. $$
Son discriminant vaut $\Delta = 1^2 - 4 \times 1 \times (-1) = 5 > 0$, donc ses racines sont
$$ \dfrac{-1 + \sqrt{5}}{2} \qquad \text{et} \qquad \dfrac{-1 - \sqrt{5}}{2}. $$
Or $0 < \dfrac{2\pi}{5} < \dfrac{\pi}{2}$, donc $\cos\dfrac{2\pi}{5} > 0$ et $A = 2\cos\dfrac{2\pi}{5} > 0$. Par conséquent
$$ A = \dfrac{-1 + \sqrt{5}}{2} \implies \cos\dfrac{2\pi}{5} = \dfrac{\sqrt{5} - 1}{4} \approx 0{,}309. $$
La première proposition est exacte. On obtient aussi $B = 2\cos\dfrac{4\pi}{5} = \dfrac{-1 - \sqrt{5}}{2}$, soit $\cos\dfrac{4\pi}{5} = -\dfrac{\sqrt{5} + 1}{4} \approx -0{,}809$, ce qui est cohérent puisque $\dfrac{4\pi}{5}$ est un angle obtus.`,
          skills: ["Racines de l'unité", "Cosinus exact", "Second degré dans C", "QCM"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer la valeur exacte de $\cos^2\dfrac{2\pi}{5} + \cos^2\dfrac{4\pi}{5}$.`,
          answer: { type: "numeric", value: 0.75, tolerance: 0 },
          points: 2,
          solution: r`Avec $A = 2\cos\dfrac{2\pi}{5}$ et $B = 2\cos\dfrac{4\pi}{5}$, on a $\cos\dfrac{2\pi}{5} = \dfrac{A}{2}$ et $\cos\dfrac{4\pi}{5} = \dfrac{B}{2}$, donc
$$ \cos^2\dfrac{2\pi}{5} + \cos^2\dfrac{4\pi}{5} = \dfrac{A^2 + B^2}{4} = \dfrac{3}{4} = 0{,}75, $$
d'après la question 6. On peut aussi remplacer par les valeurs exactes trouvées à la question 7 :
$$ \left(\dfrac{\sqrt{5} - 1}{4}\right)^2 + \left(-\dfrac{\sqrt{5} + 1}{4}\right)^2 = \dfrac{(5 - 2\sqrt{5} + 1) + (5 + 2\sqrt{5} + 1)}{16} = \dfrac{12}{16} = \dfrac{3}{4}. $$
La valeur exacte demandée est donc $\dfrac{3}{4}$. On peut relier ce résultat à la question 5 : la somme des cosinus vaut $\cos\dfrac{2\pi}{5} + \cos\dfrac{4\pi}{5} = \dfrac{A + B}{2} = -\dfrac{1}{2}$ et leur produit vaut $\dfrac{AB}{4} = -\dfrac{1}{4}$.`,
          skills: ["Valeurs exactes", "Cosinus", "Identités remarquables"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — L'équation (z + 1)^n = (z - 1)^n et question pour aller plus loin",
      statement: r`Pour tout entier $n \geqslant 2$, on considère l'équation
$$ (E_n) : \qquad (z + 1)^n = (z - 1)^n, $$
d'inconnue $z \in \mathbb{C}$. On rappelle que pour tout réel $\theta$ tel que $\theta \not\equiv 0 \pmod{2\pi}$,
$$ \dfrac{e^{i\theta} + 1}{e^{i\theta} - 1} = -i\cot\dfrac{\theta}{2} = -i\,\dfrac{\cos(\theta/2)}{\sin(\theta/2)}, $$
et que la formule du binôme de Newton donne, pour tout entier $n \geqslant 1$,
$$ (z + 1)^n = \sum_{k=0}^{n} \binom{n}{k} z^k \qquad \text{et} \qquad (z - 1)^n = \sum_{k=0}^{n} \binom{n}{k} (-1)^{n-k} z^k. $$`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $(E_3) : (z + 1)^3 = (z - 1)^3$. Parmi les quatre propositions suivantes, laquelle donne l'ensemble des solutions ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\left\{i\dfrac{\sqrt{3}}{3}\,;\; -i\dfrac{\sqrt{3}}{3}\right\}$`,
            r`$\left\{i\sqrt{3}\,;\; -i\sqrt{3}\right\}$`,
            r`$\left\{\dfrac{\sqrt{3}}{3}\,;\; -\dfrac{\sqrt{3}}{3}\right\}$`,
            r`$\left\{1 + i\dfrac{\sqrt{3}}{3}\,;\; 1 - i\dfrac{\sqrt{3}}{3}\right\}$`,
          ],
          points: 1.5,
          solution: r`Développons les deux membres à l'aide des identités remarquables :
$$ (z + 1)^3 = z^3 + 3z^2 + 3z + 1, \qquad (z - 1)^3 = z^3 - 3z^2 + 3z - 1. $$
L'équation $(E_3)$ équivaut donc à
$$ (z^3 + 3z^2 + 3z + 1) - (z^3 - 3z^2 + 3z - 1) = 0 \iff 6z^2 + 2 = 0 \iff z^2 = -\dfrac{1}{3}. $$
Les solutions dans $\mathbb{C}$ sont donc
$$ z = i\sqrt{\dfrac{1}{3}} = i\dfrac{\sqrt{3}}{3} \qquad \text{et} \qquad z = -i\dfrac{\sqrt{3}}{3}. $$
La première proposition est exacte.`,
          skills: ["Équation polynomiale", "Développement", "Racines complexes", "QCM"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $(E_4) : (z + 1)^4 = (z - 1)^4$, puis déterminer la somme des modules de ses solutions.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Développons :
$$ (z + 1)^4 = z^4 + 4z^3 + 6z^2 + 4z + 1, \qquad (z - 1)^4 = z^4 - 4z^3 + 6z^2 - 4z + 1. $$
En retranchant :
$$ (z + 1)^4 - (z - 1)^4 = 8z^3 + 8z = 8z\left(z^2 + 1\right). $$
Ainsi
$$ (E_4) \iff 8z\left(z^2 + 1\right) = 0 \iff z = 0 \quad \text{ou} \quad z^2 = -1 \iff z = i \text{ ou } z = -i. $$
L'ensemble des solutions est donc $\{0\,;\; i\,;\; -i\}$. Leurs modules valent respectivement $0$, $1$ et $1$, donc la somme des modules vaut
$$ 0 + 1 + 1 = 2. $$
La valeur demandée est $2$.`,
          skills: ["Équation polynomiale", "Formule du binôme", "Module", "Factorisation"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Développer $(z + 1)^5 - (z - 1)^5$, puis, sans résoudre $(E_5)$, déterminer la somme des carrés des quatre solutions de $(E_5)$.`,
          answer: { type: "numeric", value: -4, tolerance: 0 },
          points: 1.5,
          solution: r`Développons avec le binôme de Newton :
$$ (z + 1)^5 = z^5 + 5z^4 + 10z^3 + 10z^2 + 5z + 1, $$
$$ (z - 1)^5 = z^5 - 5z^4 + 10z^3 - 10z^2 + 5z - 1. $$
En retranchant, les termes de degré impair s'éliminent :
$$ (z + 1)^5 - (z - 1)^5 = 10z^4 + 20z^2 + 2 = 2\left(5z^4 + 10z^2 + 1\right). $$
Comme $2 \neq 0$, l'équation $(E_5)$ équivaut à
$$ 5z^4 + 10z^2 + 1 = 0 \iff z^4 + 2z^2 + \dfrac{1}{5} = 0. $$
Notons $z_1, z_2, z_3, z_4$ les quatre solutions de $(E_5)$, comptées avec multiplicité. Pour le polynôme unitaire $z^4 + 2z^2 + \dfrac{1}{5}$, les relations coefficients-racines donnent
$$ \sum_{k=1}^{4} z_k = 0 \qquad \text{et} \qquad \sum_{1 \leqslant j < k \leqslant 4} z_j z_k = 2. $$
On en déduit
$$ \sum_{k=1}^{4} z_k^2 = \left(\sum_{k=1}^{4} z_k\right)^2 - 2\sum_{j<k} z_j z_k = 0^2 - 2 \times 2 = -4. $$
La somme des carrés des quatre solutions vaut donc $-4$.`,
          skills: ["Formule du binôme", "Relations coefficients-racines", "Somme des carrés", "Changement de variable"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`**Question pour aller plus loin.** On considère l'équation $(E_7) : (z + 1)^7 = (z - 1)^7$. En posant $w = \dfrac{z + 1}{z - 1}$, montrer que $(E_7)$ équivaut à $w^7 = 1$ avec $w \neq 1$, puis que les six solutions de $(E_7)$ sont les nombres $-i\cot\dfrac{k\pi}{7}$, pour $k \in \{1, 2, 3, 4, 5, 6\}$, deux à deux opposés. Déterminer alors la valeur exacte de la somme des carrés de ces six solutions.`,
          answer: { type: "numeric", value: -10, tolerance: 0 },
          points: 3.5,
          solution: r`Le nombre $z = 1$ n'est pas solution de $(E_7)$, car $(1 + 1)^7 = 2^7 = 128 \neq 0 = (1 - 1)^7$. On peut donc poser, pour $z \neq 1$,
$$ w = \dfrac{z + 1}{z - 1}. $$
Alors $(z + 1)^7 = (z - 1)^7$ équivaut, en divisant par $(z - 1)^7 \neq 0$, à $w^7 = 1$. De plus $w \neq 1$, car $w = 1$ donnerait $z + 1 = z - 1$, soit $1 = -1$, ce qui est impossible. Réciproquement, si $w^7 = 1$ avec $w \neq 1$, alors $w - 1 \neq 0$ et le nombre $z = \dfrac{w + 1}{w - 1}$ est bien défini, différent de $1$ (sinon $w + 1 = w - 1$). Pour ce $z$,
$$ \dfrac{z + 1}{z - 1} = \dfrac{\frac{w+1}{w-1} + 1}{\frac{w+1}{w-1} - 1} = \dfrac{\frac{2w}{w-1}}{\frac{2}{w-1}} = w, $$
donc $(z + 1)^7 = w^7(z - 1)^7 = (z - 1)^7$ : $(E_7)$ équivaut bien à $w^7 = 1$ avec $w \neq 1$.

Les racines septièmes de l'unité sont $e^{i\frac{2k\pi}{7}}$ pour $k \in \{0, 1, \dots, 6\}$. En écartant $k = 0$ (qui donne $w = 1$), on obtient $w_k = e^{i\frac{2k\pi}{7}}$ pour $k \in \{1, \dots, 6\}$. Posons $\theta = \dfrac{2k\pi}{7}$ ; alors
$$ z_k = \dfrac{w_k + 1}{w_k - 1} = \dfrac{e^{i\theta} + 1}{e^{i\theta} - 1} = -i\cot\dfrac{\theta}{2} = -i\cot\dfrac{k\pi}{7}. $$
Pour $1 \leqslant k \leqslant 6$, on a $0 < \dfrac{k\pi}{7} < \pi$, donc $\cot\dfrac{k\pi}{7}$ est bien défini. De plus,
$$ \cot\dfrac{(7 - k)\pi}{7} = \cot\left(\pi - \dfrac{k\pi}{7}\right) = -\cot\dfrac{k\pi}{7}, $$
donc $z_{7-k} = -z_k$ : les six solutions sont deux à deux opposées (et aucune n'est nulle). Elles sont distinctes car la fonction $\cot$ est strictement décroissante sur $\left]0\,;\,\pi\right[$. De plus, en développant,
$$ (z + 1)^7 - (z - 1)^7 = 2\left(7z^6 + 35z^4 + 21z^2 + 1\right) = 14z^6 + 70z^4 + 42z^2 + 2, $$
donc $(E_7)$ est de degré $6$ et admet au plus six racines : les six nombres $z_k$ sont exactement les solutions.

Calculons enfin la somme des carrés. En divisant l'équation par $14$, $(E_7)$ équivaut à
$$ z^6 + 5z^4 + 3z^2 + \dfrac{1}{7} = 0. $$
Notons $\Sigma_1$ la somme des six racines et $\Sigma_2$ la somme de leurs produits deux à deux. Les relations coefficients-racines donnent $\Sigma_1 = 0$ et $\Sigma_2 = 5$. Par suite,
$$ \sum_{k=1}^{6} z_k^2 = \left(\sum_{k=1}^{6} z_k\right)^2 - 2\sum_{1 \leqslant j < k \leqslant 6} z_j z_k = \Sigma_1^2 - 2\Sigma_2 = 0 - 2 \times 5 = -10. $$
Ainsi la somme des carrés des six solutions vaut $-10$. En utilisant $z_k = -i\cot\dfrac{k\pi}{7}$ et le regroupement en paires opposées, on retrouve
$$ \sum_{k=1}^{6} z_k^2 = 2\sum_{k=1}^{3} \left(-i\cot\dfrac{k\pi}{7}\right)^2 = -2\sum_{k=1}^{3} \cot^2\dfrac{k\pi}{7} = -10, $$
soit $\cot^2\dfrac{\pi}{7} + \cot^2\dfrac{2\pi}{7} + \cot^2\dfrac{3\pi}{7} = 5$. La valeur exacte demandée est $-10$.`,
          skills: ["Changement de variable", "Racines de l'unité", "Symétrie", "Relations coefficients-racines", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
