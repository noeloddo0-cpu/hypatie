import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : trigonométrie et racines n-ièmes n°2.
 * Automatismes (forme exponentielle, quotient, puissance, linéarisation),
 * racines cinquièmes de l'unité et valeurs exactes trigonométriques,
 * suite géométrique complexe z_{n+1} = (1+i)z_n et configuration géométrique.
 */
const exam: Exam = {
  id: "llg-exp-complexes-trigonometrie-2",
  levelId: "expertes",
  chapterId: "exp-complexes-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : trigonométrie et racines n-ièmes (Expertes) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : calculs en forme exponentielle, racines cinquièmes de l'unité et sommes trigonométriques, suite complexe et spirale d'un triangle isocèle rectangle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Forme exponentielle",
    "Racines de l'unité",
    "Linéarisation",
    "Géométrie complexe",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : forme exponentielle, quotient et linéarisation",
      statement: r`Cet exercice comporte quatre questions indépendantes. On rappelle que pour tout réel $\theta$, $e^{i\theta} = \cos\theta + i\sin\theta$, et que les modules se multiplient et les arguments s'additionnent. On considère les nombres complexes
$$ z_1 = \sqrt{6} + i\sqrt{2}, \qquad z_2 = 1 - i, \qquad z = \dfrac{z_1}{z_2}. $$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne la forme exponentielle de $z_1$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z_1 = 2\sqrt{2}\,e^{i\frac{\pi}{6}}$`,
            r`$z_1 = 2\sqrt{2}\,e^{i\frac{\pi}{3}}$`,
            r`$z_1 = 2\,e^{i\frac{\pi}{6}}$`,
            r`$z_1 = 2\sqrt{2}\,e^{i\frac{\pi}{4}}$`,
          ],
          points: 1.5,
          solution: r`Calculons d'abord le module de $z_1$ :
$$ |z_1| = \sqrt{(\sqrt{6})^2 + (\sqrt{2})^2} = \sqrt{6 + 2} = \sqrt{8} = 2\sqrt{2}. $$
Factorisons par ce module :
$$ z_1 = 2\sqrt{2}\left(\dfrac{\sqrt{6}}{2\sqrt{2}} + i\,\dfrac{\sqrt{2}}{2\sqrt{2}}\right) = 2\sqrt{2}\left(\dfrac{\sqrt{3}}{2} + i\,\dfrac{1}{2}\right). $$
On reconnaît $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$ et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$, donc
$$ z_1 = 2\sqrt{2}\left(\cos\dfrac{\pi}{6} + i\sin\dfrac{\pi}{6}\right) = 2\sqrt{2}\,e^{i\frac{\pi}{6}}. $$
La première proposition est exacte. Les propositions B et D correspondent à des arguments qui ne donnent pas les bons cosinus et sinus, et la proposition C à un module erroné.`,
          skills: ["Module", "Argument", "Forme exponentielle", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le module de $z = \dfrac{z_1}{z_2}$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1,
          solution: r`On utilise la propriété multiplicative des modules : pour $z_2 \neq 0$,
$$ |z| = \left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}. $$
On sait déjà que $|z_1| = 2\sqrt{2}$. Par ailleurs,
$$ |z_2| = |1 - i| = \sqrt{1^2 + (-1)^2} = \sqrt{2}. $$
Donc
$$ |z| = \dfrac{2\sqrt{2}}{\sqrt{2}} = 2. $$
Le module de $z$ est donc $|z| = 2$.`,
          skills: ["Module", "Quotient"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que $z = 2e^{i\frac{5\pi}{12}}$, puis déterminer la partie réelle de $z^2$.`,
          answer: { type: "numeric", value: -2 * Math.sqrt(3) },
          points: 1.5,
          solution: r`Déterminons un argument de chaque nombre. Pour $z_1 = 2\sqrt{2}\,e^{i\frac{\pi}{6}}$ et $z_2 = 1 - i$ :
$$ |z_2| = \sqrt{2}, \qquad z_2 = \sqrt{2}\left(\dfrac{\sqrt{2}}{2} - i\,\dfrac{\sqrt{2}}{2}\right) = \sqrt{2}\,e^{-i\frac{\pi}{4}}. $$
Ainsi, par division des formes exponentielles,
$$ z = \dfrac{2\sqrt{2}\,e^{i\frac{\pi}{6}}}{\sqrt{2}\,e^{-i\frac{\pi}{4}}} = 2e^{i\left(\frac{\pi}{6} - \left(-\frac{\pi}{4}\right)\right)} = 2e^{i\left(\frac{\pi}{6} + \frac{\pi}{4}\right)} = 2e^{i\frac{5\pi}{12}}, $$
car $\dfrac{\pi}{6} + \dfrac{\pi}{4} = \dfrac{2\pi}{12} + \dfrac{3\pi}{12} = \dfrac{5\pi}{12}$. En élevant au carré :
$$ z^2 = 4e^{i\frac{5\pi}{6}} = 4\left(\cos\dfrac{5\pi}{6} + i\sin\dfrac{5\pi}{6}\right) = 4\left(-\dfrac{\sqrt{3}}{2} + \dfrac{i}{2}\right) = -2\sqrt{3} + 2i. $$
La partie réelle de $z^2$ est donc $-2\sqrt{3}$.`,
          skills: ["Argument", "Forme exponentielle", "Puissance", "Partie réelle"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`À l'aide des formules d'Euler, exprimer $\sin^2 x \cos^2 x$ en fonction de $x$ comme combinaison linéaire de $1$ et de $\cos(4x)$.`,
          answer: { type: "expression", expected: "(1-cos(4*x))/8" },
          points: 2,
          solution: r`Pour tout réel $x$, les formules d'Euler donnent
$$ \sin x = \dfrac{e^{ix} - e^{-ix}}{2i}, \qquad \cos x = \dfrac{e^{ix} + e^{-ix}}{2}. $$
En multipliant :
$$ \sin^2 x\,\cos^2 x = \left(\dfrac{e^{ix} - e^{-ix}}{2i}\right)^2\left(\dfrac{e^{ix} + e^{-ix}}{2}\right)^2 = \dfrac{1}{16}\left(e^{2ix} - 2 + e^{-2ix}\right)\left(e^{2ix} + 2 + e^{-2ix}\right). $$
On peut aussi remarquer que $\sin x\cos x = \dfrac{1}{2}\sin(2x)$, donc
$$ \sin^2 x\,\cos^2 x = \dfrac{1}{4}\sin^2(2x). $$
Or, par la formule d'Euler appliquée à $2x$,
$$ \sin^2(2x) = \left(\dfrac{e^{2ix} - e^{-2ix}}{2i}\right)^2 = -\dfrac{1}{4}\left(e^{4ix} - 2 + e^{-4ix}\right) = \dfrac{1}{2} - \dfrac{1}{2}\cos(4x) = \dfrac{1 - \cos(4x)}{2}. $$
Ainsi, en remplaçant : $\sin^2 x\,\cos^2 x = \dfrac{1 - \cos(4x)}{8} = \dfrac{1}{8} - \dfrac{1}{8}\cos(4x)$. Vérification en $x = 0$ : les deux membres valent $0$.`,
          skills: ["Formules d'Euler", "Linéarisation", "Trigonométrie"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Racines cinquièmes de l'unité et sommes trigonométriques",
      statement: r`On pose
$$ \omega = e^{i\frac{2\pi}{5}} = \cos\dfrac{2\pi}{5} + i\sin\dfrac{2\pi}{5}. $$
Les nombres $1$, $\omega$, $\omega^2$, $\omega^3$ et $\omega^4$ sont les affixes des sommets d'un pentagone régulier inscrit dans le cercle trigonométrique. On rappelle que $\cos\dfrac{2\pi}{5} = \dfrac{\sqrt{5} - 1}{4}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Parmi les justifications suivantes, laquelle démontre correctement que $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\omega^5 = 1$ et $\omega \neq 1$, donc $(1-\omega)(1+\omega+\omega^2+\omega^3+\omega^4) = 1 - \omega^5 = 0$ ; comme $1 - \omega \neq 0$, la somme est nulle.`,
            r`$\omega^5 = 1$, donc $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 5\omega = 0$.`,
            r`$\omega$ est imaginaire pur, donc la partie réelle de la somme est nulle.`,
            r`La somme des cinq racines cinquièmes de l'unité vaut toujours $1$.`,
          ],
          points: 1.5,
          solution: r`On a $\omega^5 = \left(e^{i\frac{2\pi}{5}}\right)^5 = e^{i2\pi} = 1$, et $\omega \neq 1$ car $\dfrac{2\pi}{5} \not\equiv 0 \pmod{2\pi}$. Utilisons l'identité algébrique
$$ 1 + z + z^2 + z^3 + z^4 = \dfrac{1 - z^5}{1 - z} \qquad (z \neq 1). $$
Pour $z = \omega$ : $\omega \neq 1$ et $\omega^5 = 1$, donc
$$ (1-\omega)(1 + \omega + \omega^2 + \omega^3 + \omega^4) = 1 - \omega^5 = 0. $$
Comme $1 - \omega \neq 0$, on peut diviser par $1 - \omega$ et obtenir
$$ 1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0. $$
La première justification est correcte. La deuxième est absurde (la somme n'est pas $5\omega$) ; la troisième est fausse car $\omega$ n'est pas imaginaire pur (sa partie réelle vaut $\cos\frac{2\pi}{5} \neq 0$) ; la quatrième est fausse car la somme vaut $0$ et non $1$.`,
          skills: ["Racines de l'unité", "Somme géométrique", "QCM"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`En regroupant les termes conjugués de la somme précédente, montrer que
$$ 1 + 2\cos\dfrac{2\pi}{5} + 2\cos\dfrac{4\pi}{5} = 0. $$
En déduire la valeur exacte de $\cos\dfrac{4\pi}{5}$.`,
          answer: { type: "numeric", value: -(Math.sqrt(5) + 1) / 4 },
          points: 2,
          solution: r`On a $\omega^4 = \overline{\omega}$ et $\omega^3 = \overline{\omega^2}$, car $\overline{e^{i\theta}} = e^{-i\theta}$ et $e^{-i\frac{2\pi}{5}} = e^{i\left(2\pi - \frac{2\pi}{5}\right)} = e^{i\frac{8\pi}{5}} = \omega^4$, de même $e^{-i\frac{4\pi}{5}} = e^{i\frac{6\pi}{5}} = \omega^3$. Donc
$$ 1 + \omega + \omega^2 + \omega^3 + \omega^4 = 1 + (\omega + \overline{\omega}) + (\omega^2 + \overline{\omega^2}) = 1 + 2\cos\dfrac{2\pi}{5} + 2\cos\dfrac{4\pi}{5}. $$
Cette somme est nulle d'après la question précédente. En remplaçant $\cos\dfrac{2\pi}{5}$ par $\dfrac{\sqrt{5}-1}{4}$ :
$$ 1 + 2 \times \dfrac{\sqrt{5}-1}{4} + 2\cos\dfrac{4\pi}{5} = 0 \iff 1 + \dfrac{\sqrt{5}-1}{2} + 2\cos\dfrac{4\pi}{5} = 0. $$
Or $1 + \dfrac{\sqrt{5}-1}{2} = \dfrac{2 + \sqrt{5} - 1}{2} = \dfrac{\sqrt{5}+1}{2}$, donc
$$ 2\cos\dfrac{4\pi}{5} = -\dfrac{\sqrt{5}+1}{2} \iff \cos\dfrac{4\pi}{5} = -\dfrac{\sqrt{5}+1}{4}. $$
On vérifie que $\cos\dfrac{4\pi}{5} = -\cos\dfrac{\pi}{5} \approx -0{,}809$.`,
          skills: ["Racines de l'unité", "Conjugué", "Valeurs exactes"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer la valeur exacte du produit $\cos\dfrac{2\pi}{5} \times \cos\dfrac{4\pi}{5}$.`,
          answer: { type: "numeric", value: -0.25, tolerance: 0 },
          points: 1.5,
          solution: r`D'après les questions précédentes,
$$ \cos\dfrac{2\pi}{5} = \dfrac{\sqrt{5}-1}{4} \qquad \text{et} \qquad \cos\dfrac{4\pi}{5} = -\dfrac{\sqrt{5}+1}{4}. $$
Le produit vaut donc
$$ \cos\dfrac{2\pi}{5} \times \cos\dfrac{4\pi}{5} = \dfrac{\sqrt{5}-1}{4} \times \left(-\dfrac{\sqrt{5}+1}{4}\right) = -\dfrac{(\sqrt{5}-1)(\sqrt{5}+1)}{16}. $$
On reconnaît une identité remarquable $(a-b)(a+b) = a^2 - b^2$ avec $a = \sqrt{5}$ et $b = 1$ :
$$ (\sqrt{5}-1)(\sqrt{5}+1) = (\sqrt{5})^2 - 1^2 = 5 - 1 = 4. $$
Ainsi le produit vaut $-\dfrac{4}{16} = -\dfrac{1}{4} = -0{,}25$.`,
          skills: ["Valeurs exactes", "Identités remarquables", "Calcul"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Montrer que pour tout nombre complexe $x \neq 1$,
$$ x^4 + x^3 + x^2 + x + 1 = \prod_{k=1}^{4}\left(x - \omega^k\right), $$
puis, en faisant tendre $x$ vers $1$, déterminer la valeur exacte du produit
$$ P = (1 - \omega)(1 - \omega^2)(1 - \omega^3)(1 - \omega^4). $$`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`Comme $\omega^5 = 1$, le nombre $\omega$ est racine de $x^5 - 1$. Plus précisément, pour tout $x \neq 1$,
$$ x^4 + x^3 + x^2 + x + 1 = \dfrac{x^5 - 1}{x - 1}. $$
Les nombres $\omega$, $\omega^2$, $\omega^3$, $\omega^4$ et $1 = \omega^0$ sont les cinq racines distinctes de $x^5 - 1$, donc $x^5 - 1 = (x-1)\prod_{k=1}^{4}(x - \omega^k)$ et, après simplification par $x - 1$,
$$ x^4 + x^3 + x^2 + x + 1 = \prod_{k=1}^{4}\left(x - \omega^k\right). $$
Les deux membres sont en fait des polynômes égaux pour tout $x$. En évaluant en $x = 1$ (qui ne figure pas dans le produit, car $\omega^k \neq 1$ pour $k = 1, 2, 3, 4$), on obtient
$$ P = \prod_{k=1}^{4}\left(1 - \omega^k\right) = 1^4 + 1^3 + 1^2 + 1 + 1 = 5. $$
Le produit vaut donc $P = 5$. On peut aussi voir $P$ comme la limite en $1$ de $\dfrac{x^5-1}{x-1}$, qui vaut $5$.`,
          skills: ["Racines de l'unité", "Polynôme", "Produit"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Suite complexe et spirale de triangles isocèles rectangles",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O;\vec{u},\vec{v})$. On définit la suite de nombres complexes $(z_n)_{n \in \mathbb{N}}$ par
$$ z_0 = 1 \qquad \text{et, pour tout } n \in \mathbb{N}, \qquad z_{n+1} = (1+i)z_n. $$
Pour tout entier naturel $n$, on note $M_n$ le point d'affixe $z_n$. On rappelle que $(1+i) = \sqrt{2}\,e^{i\frac{\pi}{4}}$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne l'expression de $z_n$ pour tout $n \in \mathbb{N}$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z_n = 2^{n/2}\,e^{i\frac{n\pi}{4}}$`,
            r`$z_n = 2^n\,e^{i\frac{n\pi}{4}}$`,
            r`$z_n = 2^{n/2}\,e^{i\frac{n\pi}{2}}$`,
            r`$z_n = 2^n\,e^{i\frac{n\pi}{2}}$`,
          ],
          points: 2,
          solution: r`Écrivons $1 + i$ sous forme exponentielle : $|1+i| = \sqrt{1^2+1^2} = \sqrt{2}$ et $1 + i = \sqrt{2}\left(\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}\right) = \sqrt{2}\,e^{i\frac{\pi}{4}}$. La relation de récurrence devient
$$ z_{n+1} = \sqrt{2}\,e^{i\frac{\pi}{4}}\,z_n. $$
C'est une suite géométrique de raison $\sqrt{2}\,e^{i\frac{\pi}{4}}$ et de premier terme $z_0 = 1$, donc, pour tout $n \in \mathbb{N}$,
$$ z_n = \left(\sqrt{2}\,e^{i\frac{\pi}{4}}\right)^n z_0 = (\sqrt{2})^n\,e^{i\frac{n\pi}{4}} = 2^{n/2}\,e^{i\frac{n\pi}{4}}. $$
On vérifie pour $n = 2$ : $z_2 = (1+i)^2 = 2i = 2^{1}e^{i\frac{\pi}{2}}$, ce qui est cohérent. La première proposition est exacte.`,
          skills: ["Suite complexe", "Forme exponentielle", "Récurrence", "QCM"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer les entiers naturels $n$ tels que le point $M_n$ appartienne à l'axe des réels.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Les entiers $n$ multiples de $4$.`,
            r`Les entiers $n$ pairs.`,
            r`Les entiers $n$ multiples de $8$.`,
            r`Les entiers $n$ tels que $n \equiv 1 \pmod{4}$.`,
          ],
          points: 2,
          solution: r`D'après la question précédente, $z_n = 2^{n/2}e^{i\frac{n\pi}{4}}$, donc $\operatorname{Im}(z_n) = 2^{n/2}\sin\dfrac{n\pi}{4}$. Le point $M_n$ appartient à l'axe des réels si et seulement si $M_n$ a une affixe réelle, c'est-à-dire si et seulement si
$$ \sin\dfrac{n\pi}{4} = 0 \iff \dfrac{n\pi}{4} \equiv 0 \pmod{\pi} \iff \dfrac{n}{4} \in \mathbb{Z} \iff n \equiv 0 \pmod{4}. $$
Les entiers cherchés sont donc les multiples de $4$ : $0$, $4$, $8$, $12$, etc. Vérification : $z_0 = 1$, $z_4 = (1+i)^4 = -4$, $z_8 = 16$ sont réels, tandis que $z_2 = 2i$ et $z_6 = -8i$ sont imaginaires purs. La première proposition est exacte.`,
          skills: ["Argument", "Partie imaginaire", "Ensemble de points", "QCM"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer le plus petit entier naturel $n$ non nul tel que $M_n$ appartienne à l'axe des imaginaires purs et que $|z_n| \geqslant 100$.`,
          answer: { type: "numeric", value: 14, tolerance: 0 },
          points: 1.5,
          solution: r`Le point $M_n$ est sur l'axe des imaginaires purs si et seulement si $\operatorname{Re}(z_n) = 0$, c'est-à-dire $\cos\dfrac{n\pi}{4} = 0$, soit
$$ \dfrac{n\pi}{4} \equiv \dfrac{\pi}{2} \pmod{\pi} \iff n \equiv 2 \pmod{4}. $$
D'autre part, $|z_n| = \left|2^{n/2}e^{i\frac{n\pi}{4}}\right| = 2^{n/2}$. La condition $|z_n| \geqslant 100$ équivaut à
$$ 2^{n/2} \geqslant 100 \iff \dfrac{n}{2}\ln 2 \geqslant \ln 100 \iff n \geqslant \dfrac{2\ln 100}{\ln 2} = \dfrac{4\ln 10}{\ln 2} \approx 13{,}29. $$
Donc $n \geqslant 14$. Le plus petit entier $n \geqslant 14$ vérifiant $n \equiv 2 \pmod{4}$ est $n = 14$ (puisque $14 = 4 \times 3 + 2$ et que $14 \geqslant 14$). Vérifions : $z_{14} = 2^7 e^{i\frac{14\pi}{4}} = 128\,e^{i\frac{7\pi}{2}} = 128\,e^{i\frac{3\pi}{2}} = -128i$, qui est bien imaginaire pur de module $128 \geqslant 100$. L'entier cherché est donc $n = 14$.`,
          skills: ["Module", "Argument", "Encadrement", "Puissances"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour tout $n \in \mathbb{N}$, déterminer la nature du triangle $OM_nM_{n+1}$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Il est isocèle rectangle en $M_n$.`,
            r`Il est isocèle rectangle en $O$.`,
            r`Il est équilatéral.`,
            r`Il est rectangle en $M_{n+1}$ sans être isocèle.`,
          ],
          points: 2,
          solution: r`Posons $r = |z_n| = 2^{n/2} > 0$. Alors
$$ OM_n = |z_n| = r, \qquad OM_{n+1} = |z_{n+1}| = |(1+i)z_n| = \sqrt{2}\,r. $$
Calculons la troisième longueur :
$$ M_nM_{n+1} = |z_{n+1} - z_n| = |(1+i)z_n - z_n| = |i z_n| = |i|\,|z_n| = r. $$
Ainsi $OM_n = M_nM_{n+1} = r$ : le triangle $OM_nM_{n+1}$ est isocèle en $M_n$. De plus,
$$ OM_n^2 + M_nM_{n+1}^2 = r^2 + r^2 = 2r^2 = OM_{n+1}^2, $$
donc, d'après la réciproque du théorème de Pythagore, le triangle $OM_nM_{n+1}$ est rectangle en $M_n$. On peut aussi le voir par les arguments :
$$ \dfrac{z_{n+1} - z_n}{0 - z_n} = \dfrac{i z_n}{-z_n} = -i, $$
donc $\left(\overrightarrow{M_nO},\overrightarrow{M_nM_{n+1}}\right) \equiv \arg(-i) = -\dfrac{\pi}{2} \pmod{2\pi}$ : l'angle en $M_n$ est droit. Le triangle est donc isocèle rectangle en $M_n$ : la première proposition est exacte.`,
          skills: ["Géométrie complexe", "Module", "Triangle remarquable", "QCM"],
        },
      ],
    },
  ],
};

export default exam;
