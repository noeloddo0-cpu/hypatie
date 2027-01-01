import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : trigonométrie et racines n-ièmes n°5.
 * Défi : automatismes exigeants (arc moitié, puissances), équation z^4 = conjugué de z,
 * produit des sinus d'angles multiples de pi/n et question pour aller vers plus loin.
 */
const exam: Exam = {
  id: "llg-exp-complexes-trigonometrie-5",
  levelId: "expertes",
  chapterId: "exp-complexes-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : trigonométrie et racines n-ièmes (Expertes) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes exigeants, équation z^4 = conjugué de z, produit des sinus d'angles multiples de pi sur n et question pour aller plus loin sur les produits partiels. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Arc moitié",
    "Racines n-ièmes",
    "Produits trigonométriques",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes exigeants : arc moitié, puissances et triple angle",
      statement: r`Cet exercice comporte quatre questions indépendantes. On rappelle que pour tout réel $\theta$, $e^{i\theta} = \cos\theta + i\sin\theta$, et que
$$ e^{i\theta} + e^{-i\theta} = 2\cos\theta, \qquad e^{i\theta} - e^{-i\theta} = 2i\sin\theta. $$
On donne également $\cos\dfrac{\pi}{5} = \dfrac{1 + \sqrt{5}}{4}$ et $\cos\dfrac{2\pi}{5} = \dfrac{\sqrt{5} - 1}{4}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les propositions suivantes, laquelle donne l'expression de $1 + e^{i\theta}$ pour tout réel $\theta$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$1 + e^{i\theta} = 2\cos\left(\dfrac{\theta}{2}\right) e^{i\frac{\theta}{2}}$`,
            r`$1 + e^{i\theta} = 2\cos\left(\dfrac{\theta}{2}\right) e^{i\theta}$`,
            r`$1 + e^{i\theta} = 2\sin\left(\dfrac{\theta}{2}\right) e^{i\frac{\theta}{2}}$`,
            r`$1 + e^{i\theta} = 2\cos(\theta)\, e^{i\frac{\theta}{2}}$`,
          ],
          points: 1.5,
          solution: r`L'astuce de l'arc moitié consiste à factoriser par $e^{i\frac{\theta}{2}}$ :
$$ 1 + e^{i\theta} = e^{i\frac{\theta}{2}}\left(e^{-i\frac{\theta}{2}} + e^{i\frac{\theta}{2}}\right). $$
Or $e^{i\frac{\theta}{2}} + e^{-i\frac{\theta}{2}} = 2\cos\dfrac{\theta}{2}$, donc
$$ 1 + e^{i\theta} = 2\cos\dfrac{\theta}{2}\,e^{i\frac{\theta}{2}}. $$
La première proposition est exacte. Vérifions en $\theta = \pi$ : $1 + e^{i\pi} = 0$ et $2\cos\dfrac{\pi}{2}\,e^{i\frac{\pi}{2}} = 0$ ; en $\theta = \dfrac{\pi}{3}$ : $1 + e^{i\frac{\pi}{3}} = \dfrac{3}{2} + i\dfrac{\sqrt{3}}{2}$, de module $\sqrt{3} = 2\cos\dfrac{\pi}{6}$, ce qui est cohérent.`,
          skills: ["Arc moitié", "Exponentielle imaginaire", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la valeur exacte de
$$ B = \left(2\cos\dfrac{\pi}{5}\right)^2 + \left(2\cos\dfrac{2\pi}{5}\right)^2. $$`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Posons $u = 2\cos\dfrac{\pi}{5}$ et $v = 2\cos\dfrac{2\pi}{5}$. D'après les valeurs données,
$$ u = 2 \times \dfrac{1+\sqrt{5}}{4} = \dfrac{1+\sqrt{5}}{2}, \qquad v = 2 \times \dfrac{\sqrt{5}-1}{4} = \dfrac{\sqrt{5}-1}{2}. $$
Calculons la somme et le produit :
$$ u + v = \dfrac{1+\sqrt{5} + \sqrt{5}-1}{2} = \sqrt{5}, $$
$$ uv = \dfrac{(1+\sqrt{5})(\sqrt{5}-1)}{4} = \dfrac{(\sqrt{5}+1)(\sqrt{5}-1)}{4} = \dfrac{5-1}{4} = 1. $$
On utilise alors l'identité $u^2 + v^2 = (u+v)^2 - 2uv$ :
$$ B = (\sqrt{5})^2 - 2 \times 1 = 5 - 2 = 3. $$
La valeur exacte demandée est $B = 3$. On peut vérifier numériquement : $u \approx 1{,}618$, $v \approx 0{,}618$, et $u^2 + v^2 \approx 2{,}618 + 0{,}382 = 3$.`,
          skills: ["Valeurs exactes", "Identités remarquables", "Calcul algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, laquelle donne la valeur exacte de $C = (1+i)^{2027} + (1-i)^{2027}$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$C = -2^{1014}$`,
            r`$C = 2^{1014}$`,
            r`$C = 0$`,
            r`$C = 2^{1013}(1+i)$`,
          ],
          points: 1.25,
          solution: r`Remarquons que $1 - i = \overline{1+i}$, donc $(1-i)^{2027} = \overline{(1+i)^{2027}}$. Ainsi
$$ C = (1+i)^{2027} + \overline{(1+i)^{2027}} = 2\operatorname{Re}\!\left((1+i)^{2027}\right). $$
Or $1 + i = \sqrt{2}\,e^{i\frac{\pi}{4}}$, donc
$$ (1+i)^{2027} = (\sqrt{2})^{2027}\,e^{i\frac{2027\pi}{4}} = 2^{1013}\sqrt{2}\,e^{i\frac{2027\pi}{4}}. $$
Écrivons $2027 = 8 \times 253 + 3$ : alors $\dfrac{2027\pi}{4} = 506\pi + \dfrac{3\pi}{4} \equiv \dfrac{3\pi}{4} \pmod{2\pi}$, et
$$ 2^{1013}\sqrt{2}\,e^{i\frac{3\pi}{4}} = 2^{1013}\sqrt{2}\left(-\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}\right) = 2^{1013}(-1 + i). $$
Sa partie réelle vaut $-2^{1013}$, donc
$$ C = 2 \times (-2^{1013}) = -2^{1014}. $$
La première proposition est exacte. On pouvait aussi utiliser $(1+i)^4 = (2i)^2 = -4$ : $(1+i)^{2027} = (-4)^{506}(1+i)^3 = 2^{1012}(-2+2i) = -2^{1013} + 2^{1013}i$.`,
          skills: ["Puissance", "Conjugué", "Forme exponentielle", "QCM"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $x$ tel que $\sin x \neq 0$, exprimer $\dfrac{\sin(3x)}{\sin x}$ en fonction de $\cos x$.`,
          answer: { type: "expression", expected: "4*cos(x)^2-1" },
          points: 1.25,
          solution: r`La formule de Moivre donne
$$ (\cos x + i\sin x)^3 = \cos(3x) + i\sin(3x). $$
En développant le membre de gauche et en identifiant les parties imaginaires, comme $\cos(3x)$ est la partie réelle :
$$ \sin(3x) = 3\cos^2 x\sin x - \sin^3 x. $$
Ainsi, pour $\sin x \neq 0$,
$$ \dfrac{\sin(3x)}{\sin x} = 3\cos^2 x - \sin^2 x = 3\cos^2 x - (1 - \cos^2 x) = 4\cos^2 x - 1. $$
On peut vérifier en $x = \dfrac{\pi}{6}$ : $\dfrac{\sin\frac{\pi}{2}}{\sin\frac{\pi}{6}} = \dfrac{1}{\frac{1}{2}} = 2$ et $4\cos^2\dfrac{\pi}{6} - 1 = 4 \times \dfrac{3}{4} - 1 = 2$.`,
          skills: ["Formule de Moivre", "Triple angle", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — L'équation z^4 = conjugué de z",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O;\vec{u},\vec{v})$. On considère l'équation
$$ (E) : \qquad z^4 = \overline{z}, $$
d'inconnue $z \in \mathbb{C}$. On rappelle que pour tout $z \in \mathbb{C}$, $|z|^2 = z\overline{z}$ et que si $|z| = 1$, alors $\overline{z} = \dfrac{1}{z}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre l'équation $(E)$ dans $\mathbb{C}$. Combien admet-elle de solutions ?`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Le nombre $z = 0$ est solution, car $0^4 = 0 = \overline{0}$. Cherchons maintenant les solutions $z \neq 0$. En prenant les modules dans l'égalité $z^4 = \overline{z}$ et en utilisant $|\overline{z}| = |z|$ :
$$ |z|^4 = |z| \iff |z|\big(|z|^3 - 1\big) = 0. $$
Comme $|z| \neq 0$, on obtient $|z|^3 = 1$, donc $|z| = 1$ (l'unique réel positif dont le cube vaut $1$ est $1$). Pour un tel $z$, on a $\overline{z} = \dfrac{1}{z}$ et l'équation devient
$$ z^4 = \dfrac{1}{z} \iff z^5 = 1. $$
Les solutions non nulles de $(E)$ sont donc exactement les cinq racines cinquièmes de l'unité $e^{i\frac{2k\pi}{5}}$, pour $k \in \{0\,;\,1\,;\,2\,;\,3\,;\,4\}$. Réciproquement, si $z^5 = 1$, alors $|z| = 1$ et $\overline{z} = \dfrac{1}{z} = z^4$, donc $z$ est bien solution. L'ensemble des solutions est donc
$$ \mathcal{S} = \{0\} \cup \left\{e^{i\frac{2k\pi}{5}}\,;\; k \in \{0, 1, 2, 3, 4\}\right\}, $$
soit $1 + 5 = 6$ solutions.`,
          skills: ["Équation complexe", "Module", "Racines de l'unité", "Conjugué"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Parmi les propositions suivantes, laquelle décrit exactement l'ensemble des solutions non nulles de $(E)$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\left\{e^{i\frac{2k\pi}{5}}\,;\; k \in \{0, 1, 2, 3, 4\}\right\}$`,
            r`$\left\{e^{i\frac{2k\pi}{4}}\,;\; k \in \{0, 1, 2, 3\}\right\}$`,
            r`$\left\{e^{i\frac{k\pi}{5}}\,;\; k \in \{0, 1, 2, 3, 4\}\right\}$`,
            r`$\left\{e^{i\frac{\pi + 2k\pi}{5}}\,;\; k \in \{0, 1, 2, 3, 4\}\right\}$`,
          ],
          points: 1.5,
          solution: r`D'après la question précédente, les solutions non nulles de $(E)$ sont les nombres $z$ tels que $z^5 = 1$, c'est-à-dire les racines cinquièmes de l'unité :
$$ e^{i\frac{2k\pi}{5}}, \qquad k \in \{0, 1, 2, 3, 4\}. $$
La première proposition est exacte. La deuxième donne les racines quatrièmes de l'unité ($z^4 = 1$), qui ne vérifient pas $z^5 = 1$ en général : par exemple $i$ vérifie $i^5 = i \neq 1$. La troisième donne des nombres dont la puissance cinquième vaut $e^{ik\pi} = (-1)^k$, qui n'est pas toujours $1$ (pour $k = 1$, $e^{i\frac{\pi}{5}}$ a pour cinquième puissance $-1$). La quatrième donne les racines cinquièmes de $-1$, dont la puissance cinquième vaut $-1$. Seule la première proposition convient.`,
          skills: ["Racines de l'unité", "Forme exponentielle", "QCM"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer la valeur exacte du produit de toutes les solutions non nulles de $(E)$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`Notons $\omega = e^{i\frac{2\pi}{5}}$. Les solutions non nulles de $(E)$ sont $1$, $\omega$, $\omega^2$, $\omega^3$ et $\omega^4$. Leur produit vaut
$$ 1 \times \omega \times \omega^2 \times \omega^3 \times \omega^4 = \omega^{0+1+2+3+4} = \omega^{10}. $$
Or $\omega = e^{i\frac{2\pi}{5}}$, donc
$$ \omega^{10} = e^{i\frac{2\pi}{5} \times 10} = e^{i4\pi} = 1. $$
Le produit vaut donc $1$. On peut aussi le voir avec les relations coefficients-racines : les solutions non nulles sont les racines de $z^5 - 1 = 0$, dont le produit vaut $(-1)^5 \times (-1) = 1$ (produit des racines de $z^n + a_0$ égal à $(-1)^n a_0$).`,
          skills: ["Racines de l'unité", "Produit", "Puissance"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Produit des sinus et question pour aller plus loin",
      statement: r`Pour tout entier $n \geqslant 3$, on pose
$$ \zeta_n = e^{i\frac{2\pi}{n}} \qquad \text{et} \qquad P_n = \prod_{k=1}^{n-1} \sin\dfrac{k\pi}{n}. $$
On rappelle que pour tout entier $n \geqslant 2$ et tout nombre complexe $x \neq 1$,
$$ 1 + x + x^2 + \cdots + x^{n-1} = \dfrac{1 - x^n}{1 - x}. $$
On rappelle également que $\lim\limits_{n \to +\infty} n^{1/n} = 1$ et que, pour tous réels $a$ et $b$, $|e^{ia} - e^{ib}| = 2\left|\sin\dfrac{a-b}{2}\right|$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Calculer la valeur exacte de $P_6 = \displaystyle\prod_{k=1}^{5} \sin\dfrac{k\pi}{6}$.`,
          answer: { type: "numeric", value: 0.1875, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons chaque facteur en utilisant les valeurs remarquables :
$$ \sin\dfrac{\pi}{6} = \dfrac{1}{2}, \qquad \sin\dfrac{2\pi}{6} = \sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}, \qquad \sin\dfrac{3\pi}{6} = \sin\dfrac{\pi}{2} = 1, $$
$$ \sin\dfrac{4\pi}{6} = \sin\dfrac{2\pi}{3} = \dfrac{\sqrt{3}}{2}, \qquad \sin\dfrac{5\pi}{6} = \sin\dfrac{\pi}{6} = \dfrac{1}{2}. $$
En multipliant les cinq facteurs :
$$ P_6 = \dfrac{1}{2} \times \dfrac{\sqrt{3}}{2} \times 1 \times \dfrac{\sqrt{3}}{2} \times \dfrac{1}{2} = \dfrac{1 \times \sqrt{3} \times 1 \times \sqrt{3} \times 1}{2 \times 2 \times 1 \times 2 \times 2} = \dfrac{3}{16}. $$
Plus directement : $P_6 = \left(\dfrac{1}{2}\right)^2 \times \left(\dfrac{\sqrt{3}}{2}\right)^2 = \dfrac{1}{4} \times \dfrac{3}{4} = \dfrac{3}{16} = 0{,}1875$. La valeur exacte est donc $P_6 = \dfrac{3}{16}$.`,
          skills: ["Trigonométrie", "Valeurs remarquables", "Produit"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que pour tout entier $n \geqslant 3$,
$$ P_n = \dfrac{n}{2^{n-1}}. $$
En déduire la valeur exacte de $P_{12}$.`,
          answer: { type: "numeric", value: 3 / 512, tolerance: 0 },
          points: 2.5,
          solution: r`Les nombres $1, \zeta_n, \zeta_n^2, \dots, \zeta_n^{n-1}$ sont les $n$ racines distinctes du polynôme $x^n - 1$, donc
$$ x^n - 1 = \prod_{k=0}^{n-1}\left(x - \zeta_n^k\right). $$
En divisant par $x - 1$ et en utilisant la factorisation rappelée dans l'énoncé, pour tout $x \neq 1$ :
$$ 1 + x + \cdots + x^{n-1} = \prod_{k=1}^{n-1}\left(x - \zeta_n^k\right). $$
Les deux membres sont des polynômes égaux pour tout $x$ ; en évaluant en $x = 1$ (aucun $\zeta_n^k$ n'est égal à $1$ pour $1 \leqslant k \leqslant n-1$), on obtient
$$ n = \prod_{k=1}^{n-1}\left(1 - \zeta_n^k\right). $$
Passons aux modules : pour $1 \leqslant k \leqslant n-1$,
$$ \left|1 - \zeta_n^k\right| = \left|e^{i0} - e^{i\frac{2k\pi}{n}}\right| = 2\left|\sin\dfrac{0 - \frac{2k\pi}{n}}{2}\right| = 2\left|\sin\dfrac{k\pi}{n}\right|. $$
Or, pour $1 \leqslant k \leqslant n-1$, on a $0 < \dfrac{k\pi}{n} < \pi$, donc $\sin\dfrac{k\pi}{n} > 0$ et $\left|\sin\dfrac{k\pi}{n}\right| = \sin\dfrac{k\pi}{n}$. Ainsi $\left|1 - \zeta_n^k\right| = 2\sin\dfrac{k\pi}{n}$, et en passant aux modules dans l'égalité $n = \prod_{k=1}^{n-1}(1 - \zeta_n^k)$ :
$$ n = \prod_{k=1}^{n-1} 2\sin\dfrac{k\pi}{n} = 2^{n-1}\prod_{k=1}^{n-1}\sin\dfrac{k\pi}{n} = 2^{n-1}\,P_n. $$
On en déduit $P_n = \dfrac{n}{2^{n-1}}$. Pour $n = 12$ :
$$ P_{12} = \dfrac{12}{2^{11}} = \dfrac{12}{2048} = \dfrac{3}{512}. $$
La valeur exacte demandée est $P_{12} = \dfrac{3}{512}$ (soit environ $5{,}86 \times 10^{-3}$). On vérifie la cohérence avec $n = 6$ : $\dfrac{6}{2^5} = \dfrac{6}{32} = \dfrac{3}{16}$, ce qui correspond à la question précédente.`,
          skills: ["Racines n-ièmes", "Produit", "Module", "Factorisation"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Parmi les propositions suivantes, laquelle donne la limite $\lim\limits_{n \to +\infty} \left(P_n\right)^{1/n}$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\lim\limits_{n \to +\infty} \left(P_n\right)^{1/n} = \dfrac{1}{2}$`,
            r`$\lim\limits_{n \to +\infty} \left(P_n\right)^{1/n} = 0$`,
            r`$\lim\limits_{n \to +\infty} \left(P_n\right)^{1/n} = 1$`,
            r`$\lim\limits_{n \to +\infty} \left(P_n\right)^{1/n} = 2$`,
          ],
          points: 1.5,
          solution: r`D'après la question précédente, $P_n = \dfrac{n}{2^{n-1}} > 0$ pour $n \geqslant 3$, donc
$$ \left(P_n\right)^{1/n} = \left(\dfrac{n}{2^{n-1}}\right)^{1/n} = \dfrac{n^{1/n}}{\left(2^{n-1}\right)^{1/n}} = \dfrac{n^{1/n}}{2^{\frac{n-1}{n}}}. $$
Or, par hypothèse, $\lim\limits_{n \to +\infty} n^{1/n} = 1$. D'autre part, $\dfrac{n-1}{n} = 1 - \dfrac{1}{n} \to 1$ quand $n \to +\infty$, et la fonction $t \mapsto 2^t$ est continue, donc
$$ \lim_{n \to +\infty} 2^{\frac{n-1}{n}} = 2^1 = 2. $$
Par quotient des limites (le dénominateur tend vers $2 \neq 0$) :
$$ \lim_{n \to +\infty} \left(P_n\right)^{1/n} = \dfrac{1}{2}. $$
La première proposition est exacte. On peut vérifier que $P_n \to 0$ très rapidement, mais que sa racine $n$-ième reste proche de $\dfrac{1}{2}$.`,
          skills: ["Limites", "Puissances", "Racines n-ièmes", "QCM"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`**Question pour aller plus loin.** Soit $n$ un entier impair, $n \geqslant 3$. En utilisant la symétrie $\sin\dfrac{(n-k)\pi}{n} = \sin\dfrac{k\pi}{n}$, montrer que
$$ \prod_{k=1}^{\frac{n-1}{2}} \sin\dfrac{k\pi}{n} = \dfrac{\sqrt{n}}{2^{\frac{n-1}{2}}}. $$
Pour $n = 7$, donner la valeur arrondie à $10^{-3}$ près de $\displaystyle\prod_{k=1}^{3} \sin\dfrac{k\pi}{7}$.`,
          answer: { type: "numeric", value: 0.331, tolerance: 0.0005 },
          points: 4,
          solution: r`Comme $n$ est impair, écrivons $n = 2m + 1$ avec $m = \dfrac{n-1}{2}$. Séparons le produit $P_n$ en deux parties :
$$ P_n = \left(\prod_{k=1}^{m} \sin\dfrac{k\pi}{n}\right)\left(\prod_{k=m+1}^{2m} \sin\dfrac{k\pi}{n}\right). $$
Dans la seconde partie, posons $j = n - k$. Lorsque $k$ varie de $m+1 = \dfrac{n+1}{2}$ à $2m = n-1$, l'entier $j$ varie de $\dfrac{n-1}{2} = m$ à $1$. Or
$$ \sin\dfrac{(n-j)\pi}{n} = \sin\left(\pi - \dfrac{j\pi}{n}\right) = \sin\dfrac{j\pi}{n}. $$
La seconde partie est donc égale à la première :
$$ \prod_{k=m+1}^{2m} \sin\dfrac{k\pi}{n} = \prod_{j=1}^{m} \sin\dfrac{j\pi}{n}. $$
En notant $Q = \displaystyle\prod_{k=1}^{m} \sin\dfrac{k\pi}{n} > 0$, on obtient $P_n = Q^2$. D'après la question 9, $P_n = \dfrac{n}{2^{n-1}}$, donc
$$ Q^2 = \dfrac{n}{2^{n-1}} \implies Q = \dfrac{\sqrt{n}}{\sqrt{2^{n-1}}} = \dfrac{\sqrt{n}}{2^{\frac{n-1}{2}}}, $$
car $Q > 0$ et $n - 1 = 2m$. Pour $n = 7$, on a $m = 3$ et
$$ \prod_{k=1}^{3}\sin\dfrac{k\pi}{7} = \dfrac{\sqrt{7}}{2^3} = \dfrac{\sqrt{7}}{8}. $$
Numériquement, $\sqrt{7} \approx 2{,}64575$, donc $\dfrac{\sqrt{7}}{8} \approx 0{,}33072$, qui s'arrondit à $10^{-3}$ près à $0{,}331$. On peut contrôler : $\sin\dfrac{\pi}{7} \approx 0{,}4339$, $\sin\dfrac{2\pi}{7} \approx 0{,}7818$, $\sin\dfrac{3\pi}{7} \approx 0{,}9749$, et leur produit vaut bien environ $0{,}331$.`,
          skills: ["Symétrie trigonométrique", "Produit", "Raisonnement", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
