import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres et calculs n°3.
 * Quatre exercices équilibrés : rationnels et irrationnels (5 pts) ; puissances
 * et notation scientifique (5 pts) ; racines carrées et rectangle (5 pts) ;
 * valeur absolue et encadrement (5 pts). Douze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-2nde-reels-3",
  levelId: "seconde",
  chapterId: "2nde-reels",
  title: "Devoir type LLG / Henry-IV — Nombres et calculs (2de) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : rationnels et irrationnels, puissances et notation scientifique, racines carrées et géométrie, valeur absolue et encadrement. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Rationnels et irrationnels",
    "Puissances",
    "Racines carrées",
    "Valeur absolue",
    "Encadrement",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Rationnels et irrationnels",
      statement: r`On rappelle qu'un nombre réel est rationnel s'il peut s'écrire $\dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$, et irrationnel sinon. On admet que $\sqrt{2}$ est irrationnel. Toutes les réponses doivent être justifiées ; pour montrer qu'un nombre est irrationnel, on pourra raisonner par l'absurde en supposant qu'il est rationnel.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour chacune des cinq propositions suivantes, dire si elle est vraie ou fausse, en justifiant soigneusement la réponse, puis cocher les propositions vraies.`,
          options: [
            r`Le nombre $\dfrac{3\sqrt{2}}{2}$ est irrationnel.`,
            r`La somme d'un nombre rationnel et d'un nombre irrationnel est un nombre irrationnel.`,
            r`Le produit de deux nombres irrationnels est toujours irrationnel.`,
            r`L'inverse d'un nombre irrationnel non nul est irrationnel.`,
            r`Un nombre irrationnel peut être décimal.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : supposons que $\dfrac{3\sqrt{2}}{2}$ soit rationnel, disons $\dfrac{3\sqrt{2}}{2} = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$. Alors $\sqrt{2} = \dfrac{2p}{3q}$ serait rationnel, ce qui contredit l'irrationalité de $\sqrt{2}$ admise. Donc $\dfrac{3\sqrt{2}}{2}$ est irrationnel.

- Proposition 2 (vraie) : soient $r$ rationnel et $x$ irrationnel. Supposons que $r + x$ soit rationnel, disons $r + x = s$ avec $s \in \mathbb{Q}$. Alors $x = s - r$ serait la différence de deux rationnels, donc rationnel, contradiction. Ainsi $r + x$ est irrationnel.

- Proposition 3 (fausse) : le contre-exemple du cours est $\sqrt{2} \times \sqrt{2} = 2$, produit de deux irrationnels qui est un entier, donc rationnel. Un autre contre-exemple : $(1 + \sqrt{2})(1 - \sqrt{2}) = 1 - 2 = -1$.

- Proposition 4 (vraie) : soit $x$ un irrationnel non nul. S'il existait un rationnel $r \neq 0$ tel que $\dfrac{1}{x} = r$, alors $x = \dfrac{1}{r}$ serait rationnel (quotient de deux rationnels non nuls), contradiction. Donc $\dfrac{1}{x}$ est irrationnel.

- Proposition 5 (fausse) : tout nombre décimal s'écrit $\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$, c'est donc un rationnel. Un décimal ne peut pas être irrationnel.

Les propositions vraies sont les propositions 1, 2 et 4.`,
          skills: ["Rationnels et irrationnels", "Raisonnement par l'absurde", "Contre-exemple"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que $\dfrac{1}{\sqrt{2} - 1} = \sqrt{2} + 1$ et que $\dfrac{1}{\sqrt{2} + 1} = \sqrt{2} - 1$. En déduire la valeur exacte de la somme $\dfrac{1}{\sqrt{2} - 1} + \dfrac{1}{\sqrt{2} + 1}$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(2) },
          points: 1.75,
          solution: r`Multiplions le numérateur et le dénominateur de $\dfrac{1}{\sqrt{2} - 1}$ par la quantité conjuguée $\sqrt{2} + 1$ :
$$\dfrac{1}{\sqrt{2} - 1} = \dfrac{\sqrt{2} + 1}{\left(\sqrt{2} - 1\right)\left(\sqrt{2} + 1\right)} = \dfrac{\sqrt{2} + 1}{\left(\sqrt{2}\right)^2 - 1^2} = \dfrac{\sqrt{2} + 1}{2 - 1} = \sqrt{2} + 1.$$

De même, en multipliant par $\sqrt{2} - 1$ :
$$\dfrac{1}{\sqrt{2} + 1} = \dfrac{\sqrt{2} - 1}{\left(\sqrt{2} + 1\right)\left(\sqrt{2} - 1\right)} = \dfrac{\sqrt{2} - 1}{2 - 1} = \sqrt{2} - 1.$$

On remarquera que les deux nombres $\sqrt{2} - 1$ et $\sqrt{2} + 1$ sont bien non nuls, et que leurs dénominateurs après rationalisation valent $1$. En additionnant les deux égalités :
$$\dfrac{1}{\sqrt{2} - 1} + \dfrac{1}{\sqrt{2} + 1} = \left(\sqrt{2} + 1\right) + \left(\sqrt{2} - 1\right) = 2\sqrt{2}.$$

Contrôle numérique : $\sqrt{2} \approx 1{,}414$, donc $\dfrac{1}{0{,}414} \approx 2{,}414$ et $\dfrac{1}{2{,}414} \approx 0{,}414$, dont la somme vaut environ $2{,}828 = 2\sqrt{2}$. La valeur exacte cherchée est $2\sqrt{2}$.

Remarquons enfin que $\sqrt{2} + 1$ est irrationnel d'après la proposition 2 de la question 1 : $\dfrac{1}{\sqrt{2} - 1}$ est donc bien irrationnel, comme l'inverse d'un irrationnel non nul.`,
          skills: ["Racines carrées", "Quantité conjuguée", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les quatre nombres suivants, lequel est rationnel ?`,
          options: [
            r`$\sqrt{2} + \sqrt{3}$`,
            r`$\sqrt{2} \times \sqrt{8}$`,
            r`$\dfrac{\sqrt{2}}{2}$`,
            r`$\left(\sqrt{2}\right)^3$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Examinons chaque nombre.

- $\sqrt{2} + \sqrt{3}$ : la somme de deux irrationnels n'est pas nécessairement irrationnelle, mais ici elle l'est. En effet, si $\sqrt{2} + \sqrt{3} = r$ était rationnel, alors en élevant au carré : $r^2 = 5 + 2\sqrt{6}$, donc $\sqrt{6} = \dfrac{r^2 - 5}{2}$ serait rationnel. Or $\sqrt{6}$ est irrationnel (même démonstration que pour $\sqrt{2}$). Ce nombre n'est donc pas rationnel.

- $\sqrt{2} \times \sqrt{8}$ : pour $a, b \geqslant 0$, $\sqrt{a}\sqrt{b} = \sqrt{ab}$, donc
$$\sqrt{2} \times \sqrt{8} = \sqrt{16} = 4,$$
qui est un entier, donc un rationnel. C'est la bonne réponse.

- $\dfrac{\sqrt{2}}{2}$ : supposons que ce nombre soit rationnel, disons $\dfrac{\sqrt{2}}{2} = \dfrac{p}{q}$. Alors $\sqrt{2} = \dfrac{2p}{q}$ serait rationnel, ce qui est faux. Ce nombre est irrationnel.

- $\left(\sqrt{2}\right)^3 = \left(\sqrt{2}\right)^2 \times \sqrt{2} = 2\sqrt{2}$ : comme à la proposition 1 de la question 1, ce nombre est irrationnel (sinon $\sqrt{2}$ le serait).

Le seul nombre rationnel est donc $\sqrt{2} \times \sqrt{8} = 4$. La bonne réponse est la deuxième proposition.`,
          skills: ["Rationnels et irrationnels", "Racines carrées", "Raisonnement par l'absurde"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Puissances et notation scientifique",
      statement: r`On rappelle que pour tous réels non nuls $a$ et $b$ et tous entiers relatifs $m$ et $n$ :
$$a^m \times a^n = a^{m+n}, \qquad \dfrac{a^m}{a^n} = a^{m-n}, \qquad \left(a^m\right)^n = a^{mn}, \qquad (ab)^n = a^n b^n.$$
On rappelle aussi que l'écriture scientifique d'un nombre positif est de la forme $a \times 10^n$ avec $1 \leqslant a < 10$ et $n$ entier relatif.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $x \neq 0$, simplifier l'expression $\dfrac{\left(x^2\right)^3 \times x^{-4}}{x^3}$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "1/x", variable: "x" },
          points: 1.5,
          solution: r`Simplifions le numérateur en utilisant $\left(x^m\right)^n = x^{mn}$ puis $x^m \times x^n = x^{m+n}$ :
$$\left(x^2\right)^3 \times x^{-4} = x^{2 \times 3} \times x^{-4} = x^6 \times x^{-4} = x^{6 + (-4)} = x^2.$$

L'expression devient alors, pour $x \neq 0$ :
$$\dfrac{\left(x^2\right)^3 \times x^{-4}}{x^3} = \dfrac{x^2}{x^3} = x^{2 - 3} = x^{-1} = \dfrac{1}{x}.$$

La condition $x \neq 0$ est indispensable : elle assure que $x^{-4}$, $x^3$ et le quotient sont définis. On vérifie pour $x = 2$ : $\dfrac{(4)^3 \times 2^{-4}}{2^3} = \dfrac{64 \times \frac{1}{16}}{8} = \dfrac{4}{8} = \dfrac{1}{2}$, ce qui est bien $\dfrac{1}{2}$.

L'expression simplifiée est donc $\dfrac{1}{x}$.`,
          skills: ["Puissances", "Exposants négatifs", "Simplification"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Un globule rouge a un diamètre d'environ $7{,}5 \times 10^{-6}$ mètre. Quelle est l'écriture scientifique, en mètres, de la longueur obtenue en alignant un million de globules rouges ?`,
          options: [
            r`$7{,}5 \times 10^{-12}\ \text{m}$`,
            r`$7{,}5 \times 10^{-1}\ \text{m}$`,
            r`$7{,}5 \times 10^{0}\ \text{m}$`,
            r`$7{,}5 \times 10^{6}\ \text{m}$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`Un million s'écrit $10^6$. La longueur totale obtenue en alignant $10^6$ globules de diamètre $7{,}5 \times 10^{-6}$ m est donc
$$L = 10^6 \times 7{,}5 \times 10^{-6} = 7{,}5 \times 10^{6 + (-6)} = 7{,}5 \times 10^{0}\ \text{m} = 7{,}5\ \text{m}.$$

Le nombre $7{,}5$ est bien compris entre $1$ et $10$, donc $7{,}5 \times 10^{0}$ est l'écriture scientifique de $L$. C'est la troisième proposition.

Vérifions les autres : $7{,}5 \times 10^{-12}$ m serait un million de fois plus petit qu'un globule (on aurait divisé au lieu de multiplier) ; $7{,}5 \times 10^{-1}$ m $= 0{,}75$ m et $7{,}5 \times 10^{6}$ m $= 7\,500\,000$ m sont absurdes pour un alignement d'un million de globules de $7{,}5$ micromètres.`,
          skills: ["Notation scientifique", "Puissances de dix", "Ordre de grandeur"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer le nombre $B = \dfrac{10^{-8} \times \left(2 \times 10^{3}\right)^3}{4 \times 10^{2}}$ et donner son écriture décimale.`,
          answer: { type: "numeric", value: 0.2 },
          points: 1.75,
          solution: r`Commençons par élever $2 \times 10^3$ au cube :
$$\left(2 \times 10^{3}\right)^3 = 2^3 \times \left(10^{3}\right)^3 = 8 \times 10^{9}.$$

Le numérateur vaut alors
$$10^{-8} \times 8 \times 10^{9} = 8 \times 10^{-8 + 9} = 8 \times 10^{1} = 80.$$

Le quotient est donc
$$B = \dfrac{80}{4 \times 10^{2}} = \dfrac{80}{400} = \dfrac{1}{5} = 0{,}2.$$

On pouvait aussi regrouper les puissances de dix : $B = \dfrac{8}{4} \times 10^{-8+9-2} = 2 \times 10^{-1} = 0{,}2$.

L'écriture décimale de $B$ est donc $0{,}2$.`,
          skills: ["Puissances de dix", "Priorités opératoires", "Écriture décimale"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Racines carrées et rectangle",
      statement: r`On considère un rectangle $ABCD$ tel que
$$AB = \sqrt{18} \qquad \text{et} \qquad BC = \sqrt{50} - \sqrt{2}.$$
On rappelle que si $ABCD$ est un rectangle, le triangle $ABC$ est rectangle en $B$, de sorte que le théorème de Pythagore donne $AC^2 = AB^2 + BC^2$. On rappelle aussi que pour tous réels $a, b \geqslant 0$, $\sqrt{a} \times \sqrt{b} = \sqrt{ab}$, et que pour $x \geqslant 0$, $\left(\sqrt{x}\right)^2 = x$.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Simplifier $AB$ et $BC$, puis calculer l'aire du rectangle $ABCD$.`,
          answer: { type: "numeric", value: 24, tolerance: 0 },
          points: 1.5,
          solution: r`Faisons apparaître des carrés parfaits dans chaque radicande.

- $18 = 9 \times 2 = 3^2 \times 2$, donc $AB = \sqrt{18} = \sqrt{9 \times 2} = \sqrt{9} \times \sqrt{2} = 3\sqrt{2}$.
- $50 = 25 \times 2 = 5^2 \times 2$, donc $\sqrt{50} = 5\sqrt{2}$, et par conséquent
$$BC = \sqrt{50} - \sqrt{2} = 5\sqrt{2} - \sqrt{2} = 4\sqrt{2}.$$

L'aire du rectangle est le produit de ses dimensions :
$$\mathcal{A} = AB \times BC = 3\sqrt{2} \times 4\sqrt{2} = (3 \times 4) \times \left(\sqrt{2} \times \sqrt{2}\right) = 12 \times 2 = 24.$$

L'aire du rectangle $ABCD$ est donc égale à $24$ (unités d'aire).`,
          skills: ["Racines carrées", "Simplification", "Aire d'un rectangle"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Calculer la longueur de la diagonale $AC$ du rectangle $ABCD$ et donner sa valeur exacte.`,
          answer: { type: "numeric", value: 5 * Math.sqrt(2) },
          points: 1.75,
          solution: r`Le triangle $ABC$ est rectangle en $B$. D'après le théorème de Pythagore :
$$AC^2 = AB^2 + BC^2.$$
Or $AB = 3\sqrt{2}$ et $BC = 4\sqrt{2}$, donc
$$AB^2 = \left(3\sqrt{2}\right)^2 = 3^2 \times 2 = 18, \qquad BC^2 = \left(4\sqrt{2}\right)^2 = 4^2 \times 2 = 32.$$
Ainsi
$$AC^2 = 18 + 32 = 50.$$

Comme $AC$ est une longueur, $AC > 0$, et $AC$ est l'unique réel positif dont le carré vaut $50$ :
$$AC = \sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}.$$

Contrôle : $5\sqrt{2} \approx 7{,}071$, et le côté le plus long du rectangle mesure $BC = 4\sqrt{2} \approx 5{,}657$, ce qui est cohérent avec le fait que la diagonale d'un rectangle est plus longue que chacun de ses côtés. La longueur exacte de $AC$ est $5\sqrt{2}$.`,
          skills: ["Racines carrées", "Théorème de Pythagore", "Longueur"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour tout réel $x \geqslant 0$, on considère un rectangle dont les dimensions sont $\sqrt{2x}$ et $\sqrt{8x}$. Exprimer l'aire de ce rectangle en fonction de $x$.`,
          answer: { type: "expression", expected: "4*x", variable: "x" },
          points: 1.75,
          solution: r`Pour $x \geqslant 0$, les nombres $2x$ et $8x$ sont positifs ou nuls, donc les deux dimensions sont bien définies et positives ou nulles. L'aire du rectangle est le produit de ses dimensions :
$$\mathcal{A}(x) = \sqrt{2x} \times \sqrt{8x}.$$

Pour $a, b \geqslant 0$, $\sqrt{a} \times \sqrt{b} = \sqrt{ab}$, donc
$$\mathcal{A}(x) = \sqrt{2x \times 8x} = \sqrt{16x^2}.$$

Or $16x^2 = (4x)^2$, et comme $x \geqslant 0$, le nombre $4x$ est positif ou nul. Ainsi
$$\mathcal{A}(x) = \sqrt{(4x)^2} = 4x.$$

On vérifie pour $x = 2$ : les dimensions sont $\sqrt{4} = 2$ et $\sqrt{16} = 4$, l'aire vaut $8$, et $4 \times 2 = 8$. Pour $x = 0$, l'aire est nulle. L'aire cherchée est donc $4x$.`,
          skills: ["Racines carrées", "Aire", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Valeur absolue et encadrement",
      statement: r`Dans cet exercice, $x$ désigne un réel. On rappelle que pour tout réel $a$ et tout réel $r \geqslant 0$,
$$|x - a| \leqslant r \iff a - r \leqslant x \leqslant a + r,$$
et que $|x - a| \geqslant r \iff x \leqslant a - r$ ou $x \geqslant a + r$. Toutes les réponses seront justifiées.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x + 3| \geqslant 2$. L'ensemble des solutions est :`,
          options: [
            r`$\left]-\infty\,;\,-5\right] \cup \left[-1\,;\,+\infty\right[$`,
            r`$\left[-5\,;\,-1\right]$`,
            r`$\left]-\infty\,;\,-5\right[ \cup \left]-1\,;\,+\infty\right[$`,
            r`$\left[-1\,;\,+\infty\right[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Interprétons l'inéquation en termes de distance : $|x + 3| = |x - (-3)|$ est la distance entre $x$ et $-3$. Dire que cette distance est supérieure ou égale à $2$ signifie que $x$ se trouve à l'extérieur de l'intervalle ouvert $\left]-3 - 2\,;\,-3 + 2\right[ = \left]-5\,;\,-1\right[$.

Algébriquement, $|x + 3| \geqslant 2$ équivaut à
$$x + 3 \geqslant 2 \qquad \text{ou} \qquad x + 3 \leqslant -2,$$
c'est-à-dire
$$x \geqslant -1 \qquad \text{ou} \qquad x \leqslant -5.$$

Les bornes sont incluses car l'inégalité est large : pour $x = -5$, $|-5 + 3| = |-2| = 2 \geqslant 2$ ; pour $x = -1$, $|-1 + 3| = |2| = 2 \geqslant 2$. L'ensemble des solutions est donc
$$S = \left]-\infty\,;\,-5\right] \cup \left[-1\,;\,+\infty\right[.$$

C'est la première proposition. La deuxième correspond à l'inéquation inverse $|x + 3| \leqslant 2$, la troisième oublie que les bornes conviennent, et la quatrième ne tient pas compte de la branche $x \leqslant -5$.`,
          skills: ["Valeur absolue", "Inéquation", "Intervalles"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|2x - 3| = |x + 4|$, puis donner la somme des solutions.`,
          answer: { type: "numeric", value: 20 / 3 },
          points: 1.75,
          solution: r`Deux réels ont la même valeur absolue si et seulement s'ils sont égaux ou opposés. Ainsi
$$|2x - 3| = |x + 4| \iff 2x - 3 = x + 4 \qquad \text{ou} \qquad 2x - 3 = -(x + 4).$$

Premier cas : $2x - 3 = x + 4$ donne $2x - x = 4 + 3$, soit $x = 7$.
Second cas : $2x - 3 = -x - 4$ donne $2x + x = -4 + 3$, soit $3x = -1$, c'est-à-dire $x = -\dfrac{1}{3}$.

Vérifions ces deux valeurs :
- pour $x = 7$ : $|2 \times 7 - 3| = |11| = 11$ et $|7 + 4| = |11| = 11$ ;
- pour $x = -\dfrac{1}{3}$ : $\left|2 \times \left(-\dfrac{1}{3}\right) - 3\right| = \left|-\dfrac{11}{3}\right| = \dfrac{11}{3}$ et $\left|-\dfrac{1}{3} + 4\right| = \left|\dfrac{11}{3}\right| = \dfrac{11}{3}$.

L'ensemble des solutions est donc $S = \left\{-\dfrac{1}{3}\,;\,7\right\}$. La somme des solutions vaut
$$7 + \left(-\dfrac{1}{3}\right) = \dfrac{21}{3} - \dfrac{1}{3} = \dfrac{20}{3}.$$

La somme des solutions est donc $\dfrac{20}{3}$.`,
          skills: ["Valeur absolue", "Équation", "Calcul fractionnaire"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Justifier que $0 < \sqrt{101} - 10 < \dfrac{1}{20}$ (on pourra utiliser la quantité conjuguée), puis donner une valeur approchée de $\sqrt{101} - 10$ arrondie à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 0.05, tolerance: 0.005 },
          points: 1.75,
          solution: r`Posons $A = \sqrt{101} - 10$.

**Signe.** Comme $101 > 100$, la fonction racine carrée est croissante sur $\left[0\,;\,+\infty\right[$ et $\sqrt{101} > \sqrt{100} = 10$, donc $A > 0$.

**Majoration.** Multiplions et divisons par la quantité conjuguée $\sqrt{101} + 10$ :
$$A = \dfrac{\left(\sqrt{101} - 10\right)\left(\sqrt{101} + 10\right)}{\sqrt{101} + 10} = \dfrac{101 - 100}{\sqrt{101} + 10} = \dfrac{1}{\sqrt{101} + 10}.$$
Or $\sqrt{101} > 10$, donc $\sqrt{101} + 10 > 20$, et en passant à l'inverse (les deux membres sont strictement positifs) :
$$A = \dfrac{1}{\sqrt{101} + 10} < \dfrac{1}{20}.$$
On a donc bien $0 < A < \dfrac{1}{20} = 0{,}05$.

**Valeur approchée.** Encadrons $\sqrt{101}$ plus finement : $10{,}049^2 = 100{,}982\,401 < 101$ et $10{,}05^2 = 101{,}002\,5 > 101$, donc $10{,}049 < \sqrt{101} < 10{,}05$. En ajoutant $10$ et en passant à l'inverse :
$$\dfrac{1}{20{,}05} < A < \dfrac{1}{20{,}049}.$$
Or $\dfrac{1}{20{,}05} \approx 0{,}049\,875$ et $\dfrac{1}{20{,}049} \approx 0{,}049\,878$. Ainsi $A \approx 0{,}0499$, et son arrondi à $10^{-2}$ près est $0{,}05$ (puisque $0{,}0499$ est plus proche de $0{,}05$ que de $0{,}04$).

La valeur approchée demandée est donc $0{,}05$.`,
          skills: ["Encadrement", "Quantité conjuguée", "Valeur approchée"],
        },
      ],
    },
  ],
};

export default exam;
