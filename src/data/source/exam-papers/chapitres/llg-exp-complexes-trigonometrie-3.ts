import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : trigonométrie et racines n-ièmes n°3.
 * Quatre exercices : automatismes en forme exponentielle, équation trigonométrique
 * cos(3x) + cos(x) = 0, racines quatrièmes de -4 et carré, somme géométrique
 * et sommes trigonométriques.
 */
const exam: Exam = {
  id: "llg-exp-complexes-trigonometrie-3",
  levelId: "expertes",
  chapterId: "exp-complexes-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : trigonométrie et racines n-ièmes (Expertes) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes en forme exponentielle, équation trigonométrique, racines quatrièmes et configuration carrée, somme géométrique et somme de cosinus. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Forme exponentielle",
    "Équation trigonométrique",
    "Racines n-ièmes",
    "Sommes trigonométriques",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : puissances, quotients et angles remarquables",
      statement: r`Cet exercice comporte quatre questions indépendantes. Pour tout réel $\theta$, on pose $e^{i\theta} = \cos\theta + i\sin\theta$. On rappelle les règles de calcul
$$ e^{i\theta}e^{i\theta'} = e^{i(\theta+\theta')}, \qquad \dfrac{e^{i\theta}}{e^{i\theta'}} = e^{i(\theta-\theta')}, \qquad \left(e^{i\theta}\right)^n = e^{in\theta} \quad (n \in \mathbb{Z}). $$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $(\sqrt{3} + i)^{12}$.`,
          answer: { type: "numeric", value: 4096, tolerance: 0 },
          points: 1.5,
          solution: r`Mettons $\sqrt{3} + i$ sous forme exponentielle. Son module vaut
$$ |\sqrt{3} + i| = \sqrt{(\sqrt{3})^2 + 1^2} = \sqrt{4} = 2, $$
et
$$ \sqrt{3} + i = 2\left(\dfrac{\sqrt{3}}{2} + \dfrac{i}{2}\right) = 2\left(\cos\dfrac{\pi}{6} + i\sin\dfrac{\pi}{6}\right) = 2e^{i\frac{\pi}{6}}. $$
En élevant à la puissance $12$ :
$$ (\sqrt{3}+i)^{12} = 2^{12}\left(e^{i\frac{\pi}{6}}\right)^{12} = 4096\,e^{i2\pi} = 4096 \times 1 = 4096. $$
On rappelle que $2^{10} = 1024$, donc $2^{12} = 4 \times 1024 = 4096$. La valeur exacte demandée est $4096$.`,
          skills: ["Forme exponentielle", "Puissance", "Argument"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les propositions suivantes, laquelle donne la valeur exacte de $Z = \dfrac{(1+i)^8}{(1-i)^6}$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$Z = -2i$`,
            r`$Z = 2i$`,
            r`$Z = -2$`,
            r`$Z = 2$`,
          ],
          points: 1.5,
          solution: r`Écrivons $1 + i$ et $1 - i$ sous forme exponentielle :
$$ 1 + i = \sqrt{2}\,e^{i\frac{\pi}{4}}, \qquad 1 - i = \sqrt{2}\,e^{-i\frac{\pi}{4}}. $$
Alors
$$ (1+i)^8 = (\sqrt{2})^8\,e^{i\frac{8\pi}{4}} = 16\,e^{i2\pi} = 16, $$
et
$$ (1-i)^6 = (\sqrt{2})^6\,e^{-i\frac{6\pi}{4}} = 8\,e^{-i\frac{3\pi}{2}} = 8\,e^{i\frac{\pi}{2}} = 8i, $$
car $e^{-i\frac{3\pi}{2}} = e^{i\left(2\pi - \frac{3\pi}{2}\right)} = e^{i\frac{\pi}{2}} = i$. Ainsi
$$ Z = \dfrac{16}{8i} = \dfrac{2}{i} = -2i, $$
car $\dfrac{1}{i} = -i$. La première proposition est exacte. On peut vérifier autrement : $(1+i)^2 = 2i$ donc $(1+i)^8 = (2i)^4 = 16$, et $(1-i)^2 = -2i$ donc $(1-i)^6 = (-2i)^3 = 8i$.`,
          skills: ["Forme exponentielle", "Puissance", "Quotient", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant $\dfrac{\pi}{12} = \dfrac{\pi}{4} - \dfrac{\pi}{6}$, déterminer la valeur exacte de $\cos\dfrac{\pi}{12}$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\cos\dfrac{\pi}{12} = \dfrac{\sqrt{6} + \sqrt{2}}{4}$`,
            r`$\cos\dfrac{\pi}{12} = \dfrac{\sqrt{6} - \sqrt{2}}{4}$`,
            r`$\cos\dfrac{\pi}{12} = \dfrac{\sqrt{2} - \sqrt{6}}{4}$`,
            r`$\cos\dfrac{\pi}{12} = \dfrac{\sqrt{6} + \sqrt{2}}{2}$`,
          ],
          points: 1.25,
          solution: r`On utilise $e^{i\frac{\pi}{12}} = e^{i\left(\frac{\pi}{4} - \frac{\pi}{6}\right)} = e^{i\frac{\pi}{4}}e^{-i\frac{\pi}{6}}$, et on identifie les parties réelles :
$$ \cos\dfrac{\pi}{12} = \operatorname{Re}\left[\left(\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}\right)\left(\dfrac{\sqrt{3}}{2} - \dfrac{i}{2}\right)\right] = \dfrac{\sqrt{2}}{2} \times \dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{2}}{2} \times \dfrac{1}{2}, $$
car dans le produit $(a+ib)(c+id)$ la partie réelle vaut $ac - bd$ avec ici $b = \dfrac{\sqrt{2}}{2}$ et $d = -\dfrac{1}{2}$. Ainsi
$$ \cos\dfrac{\pi}{12} = \dfrac{\sqrt{6}}{4} + \dfrac{\sqrt{2}}{4} = \dfrac{\sqrt{6} + \sqrt{2}}{4}. $$
On peut aussi écrire $\cos\left(\dfrac{\pi}{4}-\dfrac{\pi}{6}\right) = \cos\dfrac{\pi}{4}\cos\dfrac{\pi}{6} + \sin\dfrac{\pi}{4}\sin\dfrac{\pi}{6} = \dfrac{\sqrt{6}+\sqrt{2}}{4}$. La première proposition est exacte.`,
          skills: ["Exponentielle imaginaire", "Angle différence", "Valeurs exactes", "QCM"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le module exact de $1 + e^{i\frac{\pi}{3}}$.`,
          answer: { type: "numeric", value: Math.sqrt(3) },
          points: 1.25,
          solution: r`On a $e^{i\frac{\pi}{3}} = \cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3} = \dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}$, donc
$$ 1 + e^{i\frac{\pi}{3}} = 1 + \dfrac{1}{2} + i\dfrac{\sqrt{3}}{2} = \dfrac{3}{2} + i\dfrac{\sqrt{3}}{2}. $$
Le module vaut
$$ \left|1 + e^{i\frac{\pi}{3}}\right| = \sqrt{\left(\dfrac{3}{2}\right)^2 + \left(\dfrac{\sqrt{3}}{2}\right)^2} = \sqrt{\dfrac{9}{4} + \dfrac{3}{4}} = \sqrt{\dfrac{12}{4}} = \sqrt{3}. $$
Une autre méthode consiste à factoriser par l'arc moitié : $1 + e^{i\theta} = e^{i\frac{\theta}{2}}\left(e^{-i\frac{\theta}{2}} + e^{i\frac{\theta}{2}}\right) = 2\cos\dfrac{\theta}{2}\,e^{i\frac{\theta}{2}}$, ce qui donne pour $\theta = \dfrac{\pi}{3}$ le module $2\cos\dfrac{\pi}{6} = 2 \times \dfrac{\sqrt{3}}{2} = \sqrt{3}$.`,
          skills: ["Module", "Arc moitié", "Forme algébrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équation trigonométrique et formule de Moivre",
      statement: r`Pour tout réel $x$, on pose
$$ f(x) = \cos(3x) + \cos(x). $$
On rappelle que pour tout réel $x$, $\cos(2x) = 2\cos^2 x - 1$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`Pour tout réel $x$, $\cos(3x) = 4\cos^3 x - 3\cos x$.`,
            r`Pour tout réel $x$, $f(x) = 4\cos^3 x - 2\cos x$.`,
            r`Pour tout réel $x$, $f(x) = 2\cos x\,\cos(2x)$.`,
            r`Pour tout réel $x$, $f(x) = -2\sin x\,\sin(2x)$.`,
            r`L'équation $f(x) = 0$ n'admet aucune solution dans $]-\pi\,;\,\pi]$.`,
          ],
          points: 1.5,
          solution: r`Par la formule de Moivre, $(\cos x + i\sin x)^3 = \cos(3x) + i\sin(3x)$. En développant le cube et en identifiant les parties réelles :
$$ \cos(3x) = \cos^3 x - 3\cos x\sin^2 x = \cos^3 x - 3\cos x(1 - \cos^2 x) = 4\cos^3 x - 3\cos x. $$
La proposition A est vraie. On en déduit
$$ f(x) = \cos(3x) + \cos(x) = (4\cos^3 x - 3\cos x) + \cos x = 4\cos^3 x - 2\cos x, $$
donc la proposition B est vraie. Ensuite,
$$ f(x) = 2\cos x\,(2\cos^2 x - 1) = 2\cos x\,\cos(2x), $$
donc la proposition C est vraie. Pour la proposition D, prenons $x = 0$ : $f(0) = \cos 0 + \cos 0 = 2$, alors que $-2\sin 0\,\sin 0 = 0$, donc D est fausse. Enfin, $f\left(\dfrac{\pi}{2}\right) = \cos\dfrac{3\pi}{2} + \cos\dfrac{\pi}{2} = 0 + 0 = 0$ : $\dfrac{\pi}{2}$ est une solution dans $]-\pi\,;\,\pi]$, donc la proposition E est fausse. Les propositions vraies sont A, B et C.`,
          skills: ["Formule de Moivre", "Factorisation trigonométrique", "Multi"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Résoudre dans $]-\pi\,;\,\pi]$ l'équation $f(x) = 0$. Combien de solutions cette équation possède-t-elle dans $]-\pi\,;\,\pi]$ ?`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, pour tout réel $x$,
$$ f(x) = 0 \iff 2\cos x\,\cos(2x) = 0 \iff \cos x = 0 \quad \text{ou} \quad \cos(2x) = 0. $$
Premier cas : $\cos x = 0 \iff x \equiv \dfrac{\pi}{2} \pmod{\pi}$, ce qui donne dans $]-\pi\,;\,\pi]$ les solutions $x = -\dfrac{\pi}{2}$ et $x = \dfrac{\pi}{2}$.
Second cas : $\cos(2x) = 0 \iff 2x \equiv \dfrac{\pi}{2} \pmod{\pi} \iff x \equiv \dfrac{\pi}{4} \pmod{\dfrac{\pi}{2}}$, c'est-à-dire $x = \dfrac{\pi}{4} + k\dfrac{\pi}{2}$ avec $k \in \mathbb{Z}$. Dans $]-\pi\,;\,\pi]$ :
- $k = -2$ : $x = -\dfrac{3\pi}{4}$ ;
- $k = -1$ : $x = -\dfrac{\pi}{4}$ ;
- $k = 0$ : $x = \dfrac{\pi}{4}$ ;
- $k = 1$ : $x = \dfrac{3\pi}{4}$ ;
- $k = 2$ : $x = \dfrac{5\pi}{4} > \pi$ (exclu) et $k = -3$ donne $-\dfrac{5\pi}{4} < -\pi$ (exclu).
Les six nombres $-\dfrac{3\pi}{4}$, $-\dfrac{\pi}{2}$, $-\dfrac{\pi}{4}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{2}$, $\dfrac{3\pi}{4}$ sont distincts et appartiennent à $]-\pi\,;\,\pi]$ : l'équation admet donc exactement $6$ solutions dans cet intervalle.`,
          skills: ["Équation trigonométrique", "Factorisation", "Ensemble de solutions"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer la plus grande solution de l'équation $f(x) = 0$ dans $]-\pi\,;\,\pi]$.`,
          answer: { type: "numeric", value: (3 * Math.PI) / 4 },
          points: 1.5,
          solution: r`D'après la question précédente, les solutions de $f(x) = 0$ dans $]-\pi\,;\,\pi]$ sont
$$ -\dfrac{3\pi}{4}, \quad -\dfrac{\pi}{2}, \quad -\dfrac{\pi}{4}, \quad \dfrac{\pi}{4}, \quad \dfrac{\pi}{2}, \quad \dfrac{3\pi}{4}. $$
Comparons-les : en réduisant au dénominateur $4$,
$$ -\dfrac{3\pi}{4} < -\dfrac{2\pi}{4} < -\dfrac{\pi}{4} < \dfrac{\pi}{4} < \dfrac{2\pi}{4} < \dfrac{3\pi}{4}. $$
La plus grande solution est donc $x = \dfrac{3\pi}{4}$. Vérification directe :
$$ f\left(\dfrac{3\pi}{4}\right) = \cos\dfrac{9\pi}{4} + \cos\dfrac{3\pi}{4} = \cos\left(2\pi + \dfrac{\pi}{4}\right) + \left(-\dfrac{\sqrt{2}}{2}\right) = \dfrac{\sqrt{2}}{2} - \dfrac{\sqrt{2}}{2} = 0. $$
La valeur exacte cherchée est $\dfrac{3\pi}{4}$, soit environ $2{,}356$.`,
          skills: ["Équation trigonométrique", "Comparaison", "Vérification"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Racines quatrièmes de -4 et configuration carrée",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O;\vec{u},\vec{v})$. On considère l'équation
$$ (E) : \qquad z^4 = -4. $$
On note $A$, $B$, $C$ et $D$ les points d'affixes respectives
$$ a = 1 + i, \qquad b = -1 + i, \qquad c = -1 - i, \qquad d = 1 - i. $$`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes, laquelle donne exactement l'ensemble des solutions de $(E)$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\left\{1+i\,;\; -1+i\,;\; -1-i\,;\; 1-i\right\}$`,
            r`$\left\{2e^{i\frac{\pi}{4}}\,;\; 2e^{i\frac{3\pi}{4}}\,;\; 2e^{i\frac{5\pi}{4}}\,;\; 2e^{i\frac{7\pi}{4}}\right\}$`,
            r`$\left\{\sqrt{2}\,e^{i\frac{\pi}{4}}\,;\; \sqrt{2}\,e^{i\frac{\pi}{2}}\,;\; \sqrt{2}\,e^{i\frac{5\pi}{4}}\,;\; \sqrt{2}\,e^{i\frac{7\pi}{4}}\right\}$`,
            r`$\left\{1+i\,;\; 1-i\right\}$`,
          ],
          points: 1.5,
          solution: r`Écrivons $-4 = 4e^{i\pi}$. Les solutions de $z^4 = 4e^{i\pi}$ sont les nombres
$$ \zeta_k = 4^{1/4}\exp\left(i\,\dfrac{\pi + 2k\pi}{4}\right) = \sqrt{2}\exp\left(i\left(\dfrac{\pi}{4} + \dfrac{k\pi}{2}\right)\right), \qquad k = 0, 1, 2, 3. $$
Calculons-les :
- $k = 0$ : $\zeta_0 = \sqrt{2}\,e^{i\frac{\pi}{4}} = \sqrt{2}\left(\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}\right) = 1 + i$ ;
- $k = 1$ : $\zeta_1 = \sqrt{2}\,e^{i\frac{3\pi}{4}} = \sqrt{2}\left(-\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}\right) = -1 + i$ ;
- $k = 2$ : $\zeta_2 = \sqrt{2}\,e^{i\frac{5\pi}{4}} = -1 - i$ ;
- $k = 3$ : $\zeta_3 = \sqrt{2}\,e^{i\frac{7\pi}{4}} = 1 - i$.

L'ensemble des solutions est donc $\{1+i\,;\; -1+i\,;\; -1-i\,;\; 1-i\}$ : la première proposition est exacte. La deuxième est fausse car ses nombres ont pour module $2$ (leur quatrième puissance vaut $16$) ; la troisième a le bon module mais des arguments erronés (par exemple $\sqrt{2}e^{i\frac{\pi}{2}} = i\sqrt{2}$ a pour quatrième puissance $4 \neq -4$) ; la quatrième oublie deux solutions.`,
          skills: ["Racines n-ièmes", "Forme exponentielle", "QCM"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que $A$, $B$, $C$, $D$ sont les sommets d'un carré dont on précisera le centre et le côté, puis déterminer l'aire de ce carré.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les longueurs des côtés et des diagonales :
$$ AB = |b - a| = |(-1+i) - (1+i)| = |-2| = 2, \qquad BC = |c - b| = |(-1-i) - (-1+i)| = |-2i| = 2, $$
$$ CD = |d - c| = |(1-i) - (-1-i)| = |2| = 2, \qquad DA = |a - d| = |(1+i) - (1-i)| = |2i| = 2. $$
De plus, $AC = |c - a| = |-2 - 2i| = \sqrt{4+4} = 2\sqrt{2}$ et $BD = |d - b| = |2 - 2i| = 2\sqrt{2}$ : les diagonales sont égales, donc $ABCD$ est un rectangle, et ses quatre côtés sont égaux à $2$, donc c'est un carré de côté $2$. Son centre est le milieu de $[AC]$, d'affixe $\dfrac{a+c}{2} = \dfrac{(1+i)+(-1-i)}{2} = 0$ : c'est le point $O$. L'aire du carré vaut
$$ \mathcal{A} = AB^2 = 2^2 = 4. $$
On pouvait aussi reconnaître l'image par homothétie de rapport $\sqrt{2}$ du carré de sommets $1$, $i$, $-1$, $-i$.`,
          skills: ["Géométrie complexe", "Distances", "Carré", "Aire"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer la somme $S = a^{2026} + b^{2026} + c^{2026} + d^{2026}$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Posons $a = 1 + i$. On vérifie que
$$ ia = i(1+i) = i + i^2 = -1 + i = b, \qquad -a = -1 - i = c, \qquad -ia = -i(1+i) = 1 - i = d. $$
Les quatre solutions de $(E)$ sont donc $a$, $ia$, $-a$, $-ia$. Comme $2026$ est pair, $(-a)^{2026} = a^{2026}$ et $(-ia)^{2026} = (ia)^{2026}$. Par ailleurs, $i^{2026} = i^{4 \times 506 + 2} = (i^4)^{506}\,i^2 = -1$, donc
$$ (ia)^{2026} = i^{2026}\,a^{2026} = -a^{2026}. $$
Ainsi
$$ S = a^{2026} + (ia)^{2026} + (-a)^{2026} + (-ia)^{2026} = a^{2026} - a^{2026} + a^{2026} - a^{2026} = 0. $$
La somme vaut donc $S = 0$. On pouvait également regrouper les racines deux à deux : $a^{2026} + (ia)^{2026} = 0$ et $(-a)^{2026} + (-ia)^{2026} = 0$ puisque $2026$ est pair.`,
          skills: ["Racines n-ièmes", "Puissance", "Symétrie"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Somme géométrique et somme de cosinus",
      statement: r`Pour tout réel $x$, on pose
$$ S(x) = 1 + e^{ix} + e^{2ix} + e^{3ix} + e^{4ix}. $$
On rappelle que pour tout réel $x$ non multiple de $2\pi$,
$$ 1 + e^{ix} + e^{2ix} + e^{3ix} + e^{4ix} = \dfrac{1 - e^{5ix}}{1 - e^{ix}}, $$
et que pour tout réel $t$, $e^{it} - e^{-it} = 2i\sin t$.`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les propositions suivantes, laquelle donne l'expression de $S(x)$ pour tout réel $x$ non multiple de $2\pi$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$S(x) = e^{2ix}\,\dfrac{\sin\left(\frac{5x}{2}\right)}{\sin\left(\frac{x}{2}\right)}$`,
            r`$S(x) = e^{2ix}\,\dfrac{\sin(5x)}{\sin(x)}$`,
            r`$S(x) = e^{\frac{5ix}{2}}\,\dfrac{\sin\left(\frac{5x}{2}\right)}{\sin\left(\frac{x}{2}\right)}$`,
            r`$S(x) = e^{2ix}\,\dfrac{\sin\left(\frac{5x}{2}\right)}{\cos\left(\frac{x}{2}\right)}$`,
          ],
          points: 1.5,
          solution: r`Pour $x$ non multiple de $2\pi$, on a $e^{ix} \neq 1$ et la formule de la somme géométrique donne
$$ S(x) = \dfrac{1 - e^{5ix}}{1 - e^{ix}}. $$
Mettons en facteur l'arc moitié au numérateur et au dénominateur :
$$ 1 - e^{5ix} = e^{\frac{5ix}{2}}\left(e^{-\frac{5ix}{2}} - e^{\frac{5ix}{2}}\right) = e^{\frac{5ix}{2}}\left(-2i\sin\dfrac{5x}{2}\right), $$
$$ 1 - e^{ix} = e^{\frac{ix}{2}}\left(e^{-\frac{ix}{2}} - e^{\frac{ix}{2}}\right) = e^{\frac{ix}{2}}\left(-2i\sin\dfrac{x}{2}\right). $$
En faisant le quotient, les facteurs $-2i$ se simplifient et
$$ S(x) = e^{\frac{5ix}{2} - \frac{ix}{2}}\,\dfrac{\sin\left(\frac{5x}{2}\right)}{\sin\left(\frac{x}{2}\right)} = e^{2ix}\,\dfrac{\sin\left(\frac{5x}{2}\right)}{\sin\left(\frac{x}{2}\right)}. $$
La première proposition est exacte. On pouvait aussi factoriser directement $S(x)$ par $e^{2ix}$ :
$$ S(x) = e^{2ix}\left(e^{-2ix} + e^{-ix} + 1 + e^{ix} + e^{2ix}\right) = e^{2ix}\big(1 + 2\cos x + 2\cos(2x)\big), $$
ce qui est cohérent avec l'identité classique $1 + 2\cos x + 2\cos(2x) = \dfrac{\sin(5x/2)}{\sin(x/2)}$.`,
          skills: ["Somme géométrique", "Arc moitié", "Exponentielle imaginaire", "QCM"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`En déduire que, pour tout réel $x$ non multiple de $2\pi$, la partie réelle de $S(x)$ est réelle et l'exprimer en fonction de $x$.`,
          answer: { type: "expression", expected: "(cos(2*x)*sin(5*x/2))/sin(x/2)" },
          points: 2,
          solution: r`D'après la question précédente,
$$ S(x) = e^{2ix}\,\dfrac{\sin\left(\frac{5x}{2}\right)}{\sin\left(\frac{x}{2}\right)}. $$
Pour $x$ non multiple de $2\pi$, on a $\sin\dfrac{x}{2} \neq 0$, donc le quotient $\dfrac{\sin\left(\frac{5x}{2}\right)}{\sin\left(\frac{x}{2}\right)}$ est un nombre réel. En écrivant $e^{2ix} = \cos(2x) + i\sin(2x)$, on obtient
$$ S(x) = \dfrac{\sin\left(\frac{5x}{2}\right)}{\sin\left(\frac{x}{2}\right)}\cos(2x) + i\,\dfrac{\sin\left(\frac{5x}{2}\right)}{\sin\left(\frac{x}{2}\right)}\sin(2x). $$
La partie réelle de $S(x)$ vaut donc
$$ \operatorname{Re}\big(S(x)\big) = \cos(2x)\,\dfrac{\sin\left(\frac{5x}{2}\right)}{\sin\left(\frac{x}{2}\right)}. $$
C'est bien une quantité réelle. Par ailleurs, $\operatorname{Re}(S(x)) = 1 + \cos x + \cos(2x) + \cos(3x) + \cos(4x)$. Vérification en $x = \dfrac{\pi}{2}$ : $\cos\pi \times \dfrac{\sin(5\pi/4)}{\sin(\pi/4)} = (-1) \times (-1) = 1$, et $1 + 0 - 1 + 0 + 1 = 1$.`,
          skills: ["Partie réelle", "Somme géométrique", "Expression littérale"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`En utilisant l'expression de la partie réelle de $S(x)$ obtenue à la question précédente, calculer la valeur exacte de
$$ A = \cos\dfrac{2\pi}{5} + \cos\dfrac{4\pi}{5}. $$`,
          answer: { type: "numeric", value: -0.5, tolerance: 0 },
          points: 2,
          solution: r`D'après la question précédente, pour tout réel $x$ non multiple de $2\pi$,
$$ \operatorname{Re}\big(S(x)\big) = \cos(2x)\,\dfrac{\sin\left(\frac{5x}{2}\right)}{\sin\left(\frac{x}{2}\right)}. $$
Prenons $x = \dfrac{2\pi}{5}$. Alors $\dfrac{5x}{2} = \pi$, donc $\sin\dfrac{5x}{2} = \sin\pi = 0$, tandis que $\sin\dfrac{x}{2} = \sin\dfrac{\pi}{5} \neq 0$. Ainsi
$$ \operatorname{Re}\left(S\left(\dfrac{2\pi}{5}\right)\right) = \cos\dfrac{4\pi}{5} \times \dfrac{0}{\sin\frac{\pi}{5}} = 0. $$
Or, par définition,
$$ \operatorname{Re}\left(S\left(\dfrac{2\pi}{5}\right)\right) = 1 + \cos\dfrac{2\pi}{5} + \cos\dfrac{4\pi}{5} + \cos\dfrac{6\pi}{5} + \cos\dfrac{8\pi}{5}. $$
Or $\cos\dfrac{6\pi}{5} = \cos\left(2\pi - \dfrac{4\pi}{5}\right) = \cos\dfrac{4\pi}{5}$ et $\cos\dfrac{8\pi}{5} = \cos\left(2\pi - \dfrac{2\pi}{5}\right) = \cos\dfrac{2\pi}{5}$. Donc
$$ 1 + 2\cos\dfrac{2\pi}{5} + 2\cos\dfrac{4\pi}{5} = 0 \iff \cos\dfrac{2\pi}{5} + \cos\dfrac{4\pi}{5} = -\dfrac{1}{2}. $$
La valeur exacte demandée est donc $A = -\dfrac{1}{2} = -0{,}5$.`,
          skills: ["Somme de cosinus", "Racines de l'unité", "Trigonométrie"],
        },
      ],
    },
  ],
};

export default exam;
