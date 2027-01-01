import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : trigonométrie et racines n-ièmes n°1.
 * Automatismes (module, argument, puissance, linéarisation), racines cubiques de 8i
 * et triangle équilatéral, équation trigonométrique résolue par la formule de Moivre.
 */
const exam: Exam = {
  id: "llg-exp-complexes-trigonometrie-1",
  levelId: "expertes",
  chapterId: "exp-complexes-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : trigonométrie et racines n-ièmes (Expertes) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : module, argument et linéarisation, racines cubiques et triangle équilatéral, équation trigonométrique résolue par la formule de Moivre. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Forme exponentielle",
    "Argument",
    "Racines n-ièmes",
    "Formule de Moivre",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : module, argument, puissance et linéarisation",
      statement: r`Cet exercice comporte quatre questions indépendantes. On rappelle que pour tout réel $\theta$, $e^{i\theta} = \cos\theta + i\sin\theta$, et que si $z = re^{i\theta}$ et $z' = r'e^{i\theta'}$ avec $r > 0$ et $r' > 0$, alors
$$ \dfrac{z}{z'} = \dfrac{r}{r'}\,e^{i(\theta - \theta')} \qquad \text{et} \qquad z^n = r^n e^{in\theta} \quad (n \in \mathbb{Z}). $$
On pose
$$ z_1 = 1 + i\sqrt{3}, \qquad z_2 = -\sqrt{3} + i, \qquad z = \dfrac{z_1}{z_2}. $$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le module de $z_1$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1,
          solution: r`Le module d'un complexe $z_1 = a + ib$ (avec $a, b$ réels) est $|z_1| = \sqrt{a^2 + b^2}$. Ici $a = 1$ et $b = \sqrt{3}$, donc
$$ |z_1| = \sqrt{1^2 + (\sqrt{3})^2} = \sqrt{1 + 3} = \sqrt{4} = 2. $$
Le module de $z_1$ est donc $|z_1| = 2$. On vérifie que $z_1 \neq 0$, ce qui autorise l'écriture de $z_1$ sous forme trigonométrique.`,
          skills: ["Module", "Forme algébrique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle est un argument de $z_1$ ?`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`$\dfrac{\pi}{6}$`,
            r`$\dfrac{\pi}{3}$`,
            r`$\dfrac{2\pi}{3}$`,
            r`$-\dfrac{\pi}{3}$`,
          ],
          points: 1,
          solution: r`D'après la question précédente, $|z_1| = 2$. Factorisons par le module :
$$ z_1 = 2\left(\dfrac{1}{2} + i\,\dfrac{\sqrt{3}}{2}\right). $$
On reconnaît $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$, donc
$$ z_1 = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right) = 2e^{i\frac{\pi}{3}}. $$
Ainsi $\dfrac{\pi}{3}$ est un argument de $z_1$ : la deuxième proposition est correcte. Les valeurs $\dfrac{\pi}{6}$ et $-\dfrac{\pi}{3}$ donneraient respectivement $2e^{i\pi/6} = \sqrt{3} + i$ et $2e^{-i\pi/3} = 1 - i\sqrt{3}$, et $\dfrac{2\pi}{3}$ donnerait $-1 + i\sqrt{3}$ : aucune ne convient.`,
          skills: ["Argument", "Forme trigonométrique", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer une forme exponentielle de $z_2$, puis la valeur de $z^{2027}$. Parmi les propositions suivantes, laquelle est exacte ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z^{2027} = i$`,
            r`$z^{2027} = -i$`,
            r`$z^{2027} = 1$`,
            r`$z^{2027} = -1$`,
          ],
          points: 1.5,
          solution: r`On a $|z_2| = \sqrt{(-\sqrt{3})^2 + 1^2} = \sqrt{3+1} = 2$, et
$$ z_2 = 2\left(-\dfrac{\sqrt{3}}{2} + \dfrac{i}{2}\right) = 2\left(\cos\dfrac{5\pi}{6} + i\sin\dfrac{5\pi}{6}\right) = 2e^{i\frac{5\pi}{6}}. $$
En utilisant la règle du quotient sous forme exponentielle :
$$ z = \dfrac{z_1}{z_2} = \dfrac{2e^{i\pi/3}}{2e^{i5\pi/6}} = e^{i\left(\frac{\pi}{3} - \frac{5\pi}{6}\right)} = e^{-i\frac{\pi}{2}} = -i. $$
Élevons à la puissance $2027$. Comme $(-i)^2 = -1$ et $(-i)^4 = 1$, écrivons $2027 = 4 \times 506 + 3$ :
$$ z^{2027} = (-i)^{2027} = \big((-i)^4\big)^{506} \times (-i)^3 = 1^{506} \times (-i)^3 = i, $$
car $(-i)^3 = (-i)^2 \times (-i) = (-1)(-i) = i$. La première proposition est donc exacte. On pouvait aussi écrire directement $z^{2027} = e^{-i\frac{2027\pi}{2}}$ et remarquer que $-2027 = -4 \times 507 + 1$.`,
          skills: ["Argument", "Forme exponentielle", "Puissance", "QCM"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`À l'aide des formules d'Euler, linéariser $\cos^4 x$ et exprimer $\cos^4 x$ en fonction de $x$ comme combinaison linéaire de $\cos(2kx)$.`,
          answer: { type: "expression", expected: "(cos(4*x)+4*cos(2*x)+3)/8" },
          points: 2,
          solution: r`Pour tout réel $x$, les formules d'Euler donnent
$$ \cos x = \dfrac{e^{ix} + e^{-ix}}{2}, \qquad \text{donc} \qquad \cos^4 x = \dfrac{1}{16}\left(e^{ix} + e^{-ix}\right)^4. $$
Développons le binôme à l'aide du triangle de Pascal (coefficients $1, 4, 6, 4, 1$) :
$$ \left(e^{ix} + e^{-ix}\right)^4 = e^{4ix} + 4e^{2ix} + 6 + 4e^{-2ix} + e^{-4ix}. $$
En regroupant les termes conjugués :
$$ e^{4ix} + e^{-4ix} = 2\cos(4x), \qquad 4e^{2ix} + 4e^{-2ix} = 8\cos(2x). $$
On obtient donc
$$ \cos^4 x = \dfrac{1}{16}\big(2\cos(4x) + 8\cos(2x) + 6\big) = \dfrac{1}{8}\cos(4x) + \dfrac{1}{2}\cos(2x) + \dfrac{3}{8}. $$
Ainsi $\cos^4 x = \dfrac{\cos(4x) + 4\cos(2x) + 3}{8}$. Vérification en $x = 0$ : $\dfrac{1+4+3}{8} = 1 = \cos^4 0$.`,
          skills: ["Formules d'Euler", "Linéarisation", "Binôme de Newton"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Racines cubiques et triangle équilatéral",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O;\vec{u},\vec{v})$. On considère l'équation
$$ (E) : \qquad z^3 = 8i. $$
On note $A$, $B$ et $C$ les points d'affixes respectives
$$ a = \sqrt{3} + i, \qquad b = -\sqrt{3} + i, \qquad c = -2i. $$
On rappelle que pour $z_0 = r_0e^{i\theta_0}$ avec $r_0 > 0$, les solutions de $z^n = z_0$ sont les nombres $r_0^{1/n}\exp\left(i\,\dfrac{\theta_0 + 2k\pi}{n}\right)$ pour $k \in \{0\,;\,1\,;\,\dots\,;\,n-1\}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre $(E)$ dans $\mathbb{C}$. Parmi les propositions suivantes, laquelle donne exactement l'ensemble des solutions de $(E)$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\left\{2e^{i\frac{\pi}{6}}\,;\; 2e^{i\frac{5\pi}{6}}\,;\; 2e^{i\frac{3\pi}{2}}\right\}$`,
            r`$\left\{2e^{i\frac{\pi}{6}}\,;\; 2e^{i\frac{5\pi}{6}}\,;\; 2e^{i\frac{\pi}{2}}\right\}$`,
            r`$\left\{2e^{i\frac{\pi}{3}}\,;\; 2e^{i\pi}\,;\; 2e^{i\frac{5\pi}{3}}\right\}$`,
            r`$\left\{2e^{i\frac{\pi}{6}}\,;\; 2e^{i\frac{\pi}{2}}\,;\; 2e^{i\frac{7\pi}{6}}\right\}$`,
          ],
          points: 1.5,
          solution: r`Écrivons $8i$ sous forme exponentielle : $|8i| = 8$ et $\arg(8i) \equiv \dfrac{\pi}{2} \pmod{2\pi}$, donc
$$ 8i = 8e^{i\frac{\pi}{2}}. $$
Les racines cubiques de $8i$ sont donc les nombres
$$ \zeta_k = 8^{1/3}\exp\left(i\,\dfrac{\frac{\pi}{2} + 2k\pi}{3}\right) = 2\exp\left(i\left(\dfrac{\pi}{6} + \dfrac{2k\pi}{3}\right)\right), \qquad k = 0, 1, 2. $$
Calculons les trois valeurs :
- $k = 0$ : $\zeta_0 = 2e^{i\frac{\pi}{6}} = 2\left(\dfrac{\sqrt{3}}{2} + \dfrac{i}{2}\right) = \sqrt{3} + i = a$ ;
- $k = 1$ : $\zeta_1 = 2e^{i\frac{5\pi}{6}} = 2\left(-\dfrac{\sqrt{3}}{2} + \dfrac{i}{2}\right) = -\sqrt{3} + i = b$ ;
- $k = 2$ : $\zeta_2 = 2e^{i\frac{3\pi}{2}} = 2(-i) = -2i = c$.

L'ensemble des solutions est donc $\left\{2e^{i\frac{\pi}{6}}\,;\; 2e^{i\frac{5\pi}{6}}\,;\; 2e^{i\frac{3\pi}{2}}\right\}$ : la première proposition est exacte. Les autres propositions contiennent des nombres dont le cube n'est pas $8i$ : par exemple $\left(2e^{i\frac{\pi}{2}}\right)^3 = 8e^{i\frac{3\pi}{2}} = -8i \neq 8i$.`,
          skills: ["Racines n-ièmes", "Forme exponentielle", "QCM"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer $AB^2$, $BC^2$ et $CA^2$. En déduire la nature du triangle $ABC$ et donner la valeur exacte de $AB^2$.`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.5,
          solution: r`On a $a - b = (\sqrt{3}+i) - (-\sqrt{3}+i) = 2\sqrt{3}$, donc
$$ AB^2 = |a-b|^2 = (2\sqrt{3})^2 = 12. $$
De même, $b - c = (-\sqrt{3}+i) - (-2i) = -\sqrt{3} + 3i$, donc
$$ BC^2 = |b-c|^2 = (-\sqrt{3})^2 + 3^2 = 3 + 9 = 12. $$
Enfin, $c - a = -2i - (\sqrt{3}+i) = -\sqrt{3} - 3i$, donc
$$ CA^2 = |c-a|^2 = (-\sqrt{3})^2 + (-3)^2 = 3 + 9 = 12. $$
Ainsi $AB^2 = BC^2 = CA^2 = 12$, donc $AB = BC = CA = 2\sqrt{3}$ : le triangle $ABC$ est équilatéral. La valeur exacte demandée est $AB^2 = 12$.`,
          skills: ["Géométrie complexe", "Distances", "Triangle équilatéral"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Justifier que $O$ est le centre du cercle circonscrit au triangle $ABC$, puis déterminer le rayon de ce cercle.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Les affixes $a$, $b$, $c$ sont les trois racines cubiques de $8i$, donc elles ont toutes pour module $|8i|^{1/3} = 2$ :
$$ |a| = |\sqrt{3}+i| = \sqrt{3+1} = 2, \qquad |b| = |-\sqrt{3}+i| = \sqrt{3+1} = 2, \qquad |c| = |-2i| = 2. $$
Ainsi $OA = |a| = 2$, $OB = |b| = 2$ et $OC = |c| = 2$ : le point $O$ est à égale distance de $A$, $B$ et $C$. Comme le triangle $ABC$ est équilatéral (donc non aplati), il possède un unique cercle circonscrit : c'est le cercle de centre $O$ et de rayon $2$. Le rayon du cercle circonscrit est donc $2$. On peut vérifier la cohérence avec la formule $R = \dfrac{AB}{\sqrt{3}} = \dfrac{2\sqrt{3}}{\sqrt{3}} = 2$.`,
          skills: ["Module", "Cercle circonscrit", "Racines n-ièmes"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes, laquelle donne la valeur exacte de $a^{2026} + b^{2026} + c^{2026}$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$0$`,
            r`$2^{2026}$`,
            r`$-2^{2026}$`,
            r`$3 \times 2^{2026}$`,
          ],
          points: 1.5,
          solution: r`Écrivons $a = 2e^{i\frac{\pi}{6}}$, $b = 2e^{i\frac{5\pi}{6}}$ et $c = 2e^{i\frac{3\pi}{2}}$. Pour $a^{2026}$, l'argument vaut $\dfrac{2026\pi}{6} = \dfrac{1013\pi}{3}$. Or $1013 = 6 \times 168 + 5$, donc
$$ \dfrac{1013\pi}{3} = 337\pi + \dfrac{2\pi}{3} \equiv \pi + \dfrac{2\pi}{3} = \dfrac{5\pi}{3} \pmod{2\pi}, $$
d'où $a^{2026} = 2^{2026}e^{i\frac{5\pi}{3}}$. Pour $b^{2026}$, l'argument vaut $\dfrac{5 \times 2026\pi}{6} = \dfrac{5065\pi}{3}$ et $5065 = 6 \times 844 + 1$, donc cet argument est congru à $\dfrac{\pi}{3} \pmod{2\pi}$ et $b^{2026} = 2^{2026}e^{i\frac{\pi}{3}}$. Enfin $c = 2e^{i\frac{3\pi}{2}}$, donc $c^{2026} = 2^{2026}e^{i\,3 \times 1013\pi} = 2^{2026}e^{i\,3039\pi} = -2^{2026}$, car $3039$ est impair. En additionnant :
$$ a^{2026} + b^{2026} + c^{2026} = 2^{2026}\left(e^{i\frac{5\pi}{3}} + e^{i\frac{\pi}{3}} - 1\right) = 2^{2026}\left(2\cos\dfrac{\pi}{3} - 1\right) = 2^{2026}(1 - 1) = 0. $$
La première proposition est exacte.`,
          skills: ["Racines n-ièmes", "Puissance", "Argument", "QCM"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Équation trigonométrique et formule de Moivre",
      statement: r`Pour tout réel $x$, on pose
$$ g(x) = \cos(3x) - 2\cos(x). $$
On rappelle la formule de Moivre : pour tout réel $x$ et tout entier naturel $n$,
$$ (\cos x + i\sin x)^n = \cos(nx) + i\sin(nx). $$
On rappelle également que pour tous réels $a$ et $b$, $\cos(a) = \cos(b)$ si et seulement si $a \equiv b \pmod{2\pi}$ ou $a \equiv -b \pmod{2\pi}$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`Pour tout réel $x$, $\cos(3x) = 4\cos^3 x - 3\cos x$.`,
            r`Pour tout réel $x$, $\sin(3x) = 3\sin x - 4\sin^3 x$.`,
            r`Pour tout réel $x$, $g(x) = \cos x\,(4\cos^2 x - 5)$.`,
            r`Pour tout réel $x$, $g(x) = \cos x\,(4\cos^2 x - 1)$.`,
            r`Pour tout réel $x$, $g(x) \leqslant 0$.`,
          ],
          points: 2.5,
          solution: r`Développons $\left(\cos x + i\sin x\right)^3$ par la formule du binôme :
$$ (\cos x + i\sin x)^3 = \cos^3 x + 3i\cos^2 x\sin x + 3\cos x(i\sin x)^2 + (i\sin x)^3. $$
Comme $i^2 = -1$ et $i^3 = -i$, on obtient
$$ (\cos x + i\sin x)^3 = \left(\cos^3 x - 3\cos x\sin^2 x\right) + i\left(3\cos^2 x\sin x - \sin^3 x\right). $$
La formule de Moivre identifie ce nombre à $\cos(3x) + i\sin(3x)$. En comparant les parties réelles et imaginaires, puis en remplaçant $\sin^2 x$ par $1 - \cos^2 x$ et $\cos^2 x$ par $1 - \sin^2 x$ :
$$ \cos(3x) = \cos^3 x - 3\cos x(1 - \cos^2 x) = 4\cos^3 x - 3\cos x, $$
$$ \sin(3x) = 3(1 - \sin^2 x)\sin x - \sin^3 x = 3\sin x - 4\sin^3 x. $$
Les propositions A et B sont donc vraies. Ensuite,
$$ g(x) = \cos(3x) - 2\cos(x) = (4\cos^3 x - 3\cos x) - 2\cos x = 4\cos^3 x - 5\cos x = \cos x\,(4\cos^2 x - 5). $$
La proposition C est vraie et la proposition D est fausse (en $x = 0$, $g(0) = 1 - 2 = -1$ alors que $\cos 0\,(4\cos^2 0 - 1) = 3$). Enfin, pour $x = \pi$, $g(\pi) = \cos(3\pi) - 2\cos(\pi) = -1 + 2 = 1 > 0$, donc la proposition E est fausse. Les propositions vraies sont A, B et C.`,
          skills: ["Formule de Moivre", "Binôme de Newton", "Trigonométrie", "Multi"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Résoudre dans $[0\,;\,2\pi[$ l'équation $g(x) = 0$. Combien cette équation possède-t-elle de solutions dans $[0\,;\,2\pi[$ ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 3,
          solution: r`D'après la question précédente, pour tout réel $x$,
$$ g(x) = 0 \iff \cos x\,(4\cos^2 x - 5) = 0 \iff \cos x = 0 \quad \text{ou} \quad \cos^2 x = \dfrac{5}{4}. $$
La seconde éventualité est impossible : pour tout réel $x$, $\cos^2 x \leqslant 1 < \dfrac{5}{4}$. Ainsi
$$ g(x) = 0 \iff \cos x = 0. $$
Sur $[0\,;\,2\pi[$, les solutions de $\cos x = 0$ sont $x = \dfrac{\pi}{2}$ et $x = \dfrac{3\pi}{2}$. En effet, $\cos x = 0 = \cos\dfrac{\pi}{2}$ équivaut à $x \equiv \dfrac{\pi}{2} \pmod{\pi}$, c'est-à-dire $x = \dfrac{\pi}{2} + k\pi$ avec $k \in \mathbb{Z}$ ; pour $k = 0$ on obtient $\dfrac{\pi}{2}$ et pour $k = 1$ on obtient $\dfrac{3\pi}{2}$, les valeurs suivantes sortant de $[0\,;\,2\pi[$. L'équation admet donc exactement $2$ solutions dans $[0\,;\,2\pi[$.`,
          skills: ["Équation trigonométrique", "Factorisation", "Résolution dans un intervalle"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer la somme des solutions de l'équation $g(x) = 0$ appartenant à $[0\,;\,2\pi[$.`,
          answer: { type: "numeric", value: 2 * Math.PI },
          points: 3,
          solution: r`D'après la question précédente, l'ensemble des solutions de $g(x) = 0$ dans $[0\,;\,2\pi[$ est
$$ \mathcal{S} = \left\{\dfrac{\pi}{2}\,;\; \dfrac{3\pi}{2}\right\}. $$
La somme de ces deux solutions vaut
$$ \dfrac{\pi}{2} + \dfrac{3\pi}{2} = \dfrac{4\pi}{2} = 2\pi. $$
Cette somme est cohérente avec la symétrie des solutions : si $x$ est solution, alors $2\pi - x$ l'est aussi (car $g(2\pi - x) = g(-x) = g(x)$ puisque $g$ est paire), et les deux solutions sont symétriques par rapport à $\pi$. La somme demandée est donc $2\pi$, soit environ $6{,}283$.`,
          skills: ["Équation trigonométrique", "Somme des solutions", "Symétrie"],
        },
      ],
    },
  ],
};

export default exam;
