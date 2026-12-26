import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'exercices inédits — Maths expertes.
 * Chapitres 1 et 2 : nombres complexes (forme algébrique, trigonométrie et géométrie).
 * 15 exercices par chapitre : 5 de difficulté 1, 6 de difficulté 2, 4 de difficulté 3.
 */
export const banqueExpertes1: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "exp-complexes-algebrique": [
    {
      title: "Partie réelle d'un produit",
      prompt: r`On pose $z = (2-3i)(1+2i)$. Quelle est la partie réelle de $z$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: r`Développe le produit en remplaçant $i^2$ par $-1$, puis regroupe partie réelle et partie imaginaire.`,
      solution: r`On développe en utilisant $i^2 = -1$ :
$$(2-3i)(1+2i) = 2 + 4i - 3i - 6i^2 = 2 + i + 6 = 8 + i.$$
La partie réelle de $z$ est donc $\operatorname{Re}(z) = 8$ (sa partie imaginaire vaut $1$).

**Réponse : $8$.**`,
      difficulty: 1,
      skills: ["Forme algébrique", "Produit"],
    },
    {
      title: "Puissances de i",
      prompt: r`Que vaut $i^{2027}$ ?`,
      type: "qcm",
      options: [r`$1$`, r`$-1$`, r`$i$`, r`$-i$`],
      answer: { type: "qcm", correct: [3] },
      hint: r`Écris $2027 = 4 \times 506 + 3$ et utilise $i^4 = 1$.`,
      solution: r`On sait que $i^4 = 1$. Or $2027 = 4 \times 506 + 3$, donc
$$i^{2027} = (i^4)^{506} \times i^3 = 1^{506} \times i^3 = i^3 = i^2 \times i = -i.$$
La bonne réponse est donc $-i$.

**Réponse : $-i$.**`,
      difficulty: 1,
      skills: ["Puissances de i"],
    },
    {
      title: "Carré d'un nombre complexe",
      prompt: r`Écrire $(1+i)^2$ sous forme algébrique.`,
      type: "short",
      answer: { type: "short", accepted: ["2i", "2 i", "0+2i", "0 + 2i", "2*i"] },
      hint: r`Développe avec l'identité remarquable $(a+b)^2 = a^2+2ab+b^2$, puis remplace $i^2$ par $-1$.`,
      solution: r`On développe :
$$(1+i)^2 = 1^2 + 2 \times 1 \times i + i^2 = 1 + 2i - 1 = 2i.$$
Le résultat est donc $2i$ (partie réelle $0$, partie imaginaire $2$).

**Réponse : $2i$.**`,
      difficulty: 1,
      skills: ["Forme algébrique", "Produit"],
    },
    {
      title: "Produit par le conjugué",
      prompt: r`Soit $z = 2+3i$. Que vaut le produit $z\bar z$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 13, tolerance: 0 },
      hint: r`Pour $z = a+ib$, on a $z\bar z = a^2+b^2$.`,
      solution: r`Le conjugué de $z = 2+3i$ est $\bar z = 2-3i$. Donc
$$z\bar z = (2+3i)(2-3i) = 2^2 + 3^2 = 4 + 9 = 13.$$
On retrouve la propriété générale $z\bar z = a^2+b^2 = |z|^2$.

**Réponse : $13$.**`,
      difficulty: 1,
      skills: ["Conjugué", "Forme algébrique"],
    },
    {
      title: "Racines carrées d'un réel négatif",
      prompt: r`Quelles sont les solutions dans $\mathbb{C}$ de l'équation $z^2 = -9$ ?`,
      type: "qcm",
      options: [
        r`$3i$ et $-3i$`,
        r`$9i$ et $-9i$`,
        r`$3$ et $-3$`,
        r`$i\sqrt3$ et $-i\sqrt3$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Cherche $z = x+iy$ tel que $z^2 = -9$, ou vérifie que $(3i)^2 = 9i^2 = -9$.`,
      solution: r`Cherchons $z = x+iy$ avec $x,y$ réels tel que $z^2 = -9$. On a $z^2 = (x^2-y^2) + 2ixy$, donc
$$x^2-y^2 = -9 \qquad \text{et} \qquad 2xy = 0.$$
- Si $x = 0$ : alors $-y^2 = -9$, donc $y = 3$ ou $y = -3$, ce qui donne $z = 3i$ ou $z = -3i$.
- Si $y = 0$ : alors $x^2 = -9$, ce qui est impossible pour $x$ réel.

Les solutions sont donc $3i$ et $-3i$. On vérifie que $(3i)^2 = 9i^2 = -9$ et $(-3i)^2 = 9i^2 = -9$.

**Réponse : $3i$ et $-3i$.**`,
      difficulty: 1,
      skills: ["Équations", "Racines carrées"],
    },
    {
      title: "Reconnaître un nombre réel",
      prompt: r`Parmi les nombres suivants, lesquels sont réels ? Cocher toutes les bonnes réponses.`,
      type: "multi",
      options: [
        r`$\frac{1+i}{1-i}$`,
        r`$(1+i)^2+(1-i)^2$`,
        r`$(2+3i)(2-3i)$`,
        r`$\frac{1}{i}$`,
        r`$i^2+(-i)^2$`,
      ],
      answer: { type: "multi", correct: [1, 2, 4] },
      hint: r`Calcule chaque expression sous forme algébrique, ou utilise les propriétés du conjugué.`,
      solution: r`Calculons chaque nombre sous forme algébrique.
- $\frac{1+i}{1-i} = \frac{(1+i)^2}{(1-i)(1+i)} = \frac{2i}{2} = i$ : imaginaire pur, donc pas réel.
- $(1+i)^2 + (1-i)^2 = 2i + (-2i) = 0$ : réel.
- $(2+3i)(2-3i) = 2^2+3^2 = 13$ : réel.
- $\frac{1}{i} = \frac{-i}{i \times (-i)} = \frac{-i}{1} = -i$ : imaginaire pur, donc pas réel.
- $i^2 + (-i)^2 = -1 + i^2 = -1 - 1 = -2$ : réel.

Les nombres réels sont donc ceux des réponses 2, 3 et 5.

**Réponse : réponses 2, 3 et 5.**`,
      difficulty: 2,
      skills: ["Forme algébrique", "Conjugué", "Nature d'un nombre"],
    },
    {
      title: "Diviser par un complexe",
      prompt: r`Écrire $z = \frac{4+3i}{2-i}$ sous forme algébrique. Quelle est sa partie imaginaire ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: r`Multiplie numérateur et dénominateur par le conjugué $2+i$ du dénominateur.`,
      solution: r`On multiplie en haut et en bas par le conjugué $2+i$ :
$$z = \frac{(4+3i)(2+i)}{(2-i)(2+i)} = \frac{8 + 4i + 6i + 3i^2}{2^2+1^2} = \frac{8 + 10i - 3}{5} = \frac{5+10i}{5} = 1+2i.$$
La partie imaginaire de $z$ est donc $\operatorname{Im}(z) = 2$.

**Réponse : $2$.**`,
      difficulty: 2,
      skills: ["Forme algébrique", "Quotient"],
    },
    {
      title: "Équation du premier degré dans ℂ",
      prompt: r`Résoudre dans $\mathbb{C}$ l'équation $(1+i)z = 3-i$. Que vaut $|z|^2$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: r`Isole $z$ puis multiplie par le conjugué $1-i$. Calcule ensuite $|z|^2 = a^2+b^2$.`,
      solution: r`On isole $z$ :
$$z = \frac{3-i}{1+i} = \frac{(3-i)(1-i)}{(1+i)(1-i)} = \frac{3 - 3i - i + i^2}{1^2+1^2} = \frac{3 - 4i - 1}{2} = \frac{2-4i}{2} = 1-2i.$$
Vérification : $(1+i)(1-2i) = 1 - 2i + i - 2i^2 = 1 - i + 2 = 3-i$.
On calcule alors
$$|z|^2 = 1^2 + (-2)^2 = 1 + 4 = 5$$
(ainsi $|z| = \sqrt5$).

**Réponse : $5$.**`,
      difficulty: 2,
      skills: ["Équations", "Module", "Quotient"],
    },
    {
      title: "Module d'une racine complexe",
      prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z^2+6z+18 = 0$. Que vaut le module d'une des solutions ? (Arrondir à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 4.243, tolerance: 0.01 },
      hint: r`Calcule $\Delta = b^2-4ac$ ; s'il est négatif, écris $\Delta = (i\sqrt{-\Delta})^2$.`,
      solution: r`On calcule le discriminant :
$$\Delta = 6^2 - 4 \times 1 \times 18 = 36 - 72 = -36 = (6i)^2.$$
Les solutions sont donc
$$z_1 = \frac{-6-6i}{2} = -3-3i, \qquad z_2 = \frac{-6+6i}{2} = -3+3i.$$
Les deux solutions sont conjuguées et ont donc le même module :
$$|z_1| = |z_2| = \sqrt{(-3)^2+3^2} = \sqrt{9+9} = \sqrt{18} = 3\sqrt2 \approx 4{,}243.$$

**Réponse : $3\sqrt2 \approx 4{,}243$.**`,
      difficulty: 2,
      skills: ["Équations", "Module", "Racines complexes"],
    },
    {
      title: "Propriétés du conjugué et du module",
      prompt: r`Soit $z$ un nombre complexe. Quelles affirmations sont toujours vraies ? Cocher toutes les bonnes réponses.`,
      type: "multi",
      options: [
        r`$z+\bar z = 2\operatorname{Re}(z)$`,
        r`$z\bar z = |z|^2$`,
        r`$|z+i| = |z|+1$`,
        r`$\overline{z^2} = (\bar z)^2$`,
        r`$|z\bar z| = |z|$`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Écris $z = a+ib$ pour tester les égalités, et cherche un contre-exemple pour celles qui semblent fausses.`,
      solution: r`Posons $z = a+ib$ avec $a,b$ réels, alors $\bar z = a-ib$.
- $z+\bar z = (a+ib)+(a-ib) = 2a = 2\operatorname{Re}(z)$ : toujours vrai.
- $z\bar z = (a+ib)(a-ib) = a^2+b^2 = |z|^2$ : toujours vrai.
- $|z+i| = |z|+1$ : faux en général. Par exemple pour $z = 1$ : $|1+i| = \sqrt2$ alors que $|1|+1 = 2$.
- $\overline{z^2} = \overline{z \times z} = \bar z \times \bar z = (\bar z)^2$ : toujours vrai.
- $|z\bar z| = |z| \times |\bar z| = |z|^2$ : faux (sauf si $|z| = 0$ ou $|z| = 1$). Par exemple pour $z = 2$ : $|z\bar z| = 4$ alors que $|z| = 2$.

Les affirmations toujours vraies sont les réponses 1, 2 et 4.

**Réponse : réponses 1, 2 et 4.**`,
      difficulty: 2,
      skills: ["Conjugué", "Module"],
    },
    {
      title: "Développer avec i",
      prompt: r`Développer et réduire $(x+i)(x-i)$ pour $x$ réel. Donner l'expression obtenue en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "x^2+1", variable: "x" },
      hint: r`Développe comme avec des réels puis remplace $i^2$ par $-1$ ; tu peux aussi utiliser $(a-b)(a+b) = a^2-b^2$.`,
      solution: r`On développe :
$$(x+i)(x-i) = x^2 - ix + ix - i^2 = x^2 - i^2 = x^2+1$$
car $i^2 = -1$. On peut aussi reconnaître l'identité $(a-b)(a+b) = a^2-b^2$ avec $a = x$ et $b = i$ : $x^2 - i^2 = x^2+1$.

**Réponse : $x^2+1$.**`,
      difficulty: 2,
      skills: ["Forme algébrique", "Calcul littéral"],
    },
    {
      title: "Module et racine carrée",
      prompt: r`Soit $z$ un nombre complexe tel que $z^2 = 2i$. Que vaut $|z|$ ?`,
      type: "qcm",
      options: [r`$\sqrt2$`, r`$2$`, r`$2\sqrt2$`, r`$4$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Passe aux modules dans l'égalité $z^2 = 2i$ : $|z^2| = |z|^2$.`,
      solution: r`On passe aux modules dans l'égalité $z^2 = 2i$ :
$$|z^2| = |2i|.$$
Or $|z^2| = |z|^2$ et $|2i| = 2$. Donc $|z|^2 = 2$. Comme $|z|$ est un nombre réel positif, $|z| = \sqrt2$.

**Réponse : $\sqrt2$.**`,
      difficulty: 3,
      skills: ["Module", "Racines carrées"],
    },
    {
      title: "Ensemble de points équidistants",
      prompt: r`Dans le plan complexe, l'ensemble des points $M$ d'affixe $z$ tels que $|z-1| = |z+1|$ est :`,
      type: "qcm",
      options: [
        r`L'axe des ordonnées`,
        r`L'axe des abscisses`,
        r`La droite d'équation $y = x$`,
        r`Le cercle de centre $O$ et de rayon $1$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Écris $z = x+iy$ et traduis l'égalité avec les carrés des modules : $|z-1|^2 = |z+1|^2$.`,
      solution: r`Posons $z = x+iy$ avec $x,y$ réels. L'égalité $|z-1| = |z+1|$ équivaut, en élevant au carré (les deux membres sont positifs), à
$$(x-1)^2 + y^2 = (x+1)^2 + y^2.$$
En développant : $x^2 - 2x + 1 + y^2 = x^2 + 2x + 1 + y^2$, d'où $-2x = 2x$, c'est-à-dire $x = 0$. L'ensemble cherché est donc la droite d'équation $x = 0$, soit l'axe des ordonnées. Géométriquement, ce sont les points équidistants des points d'affixes $1$ et $-1$ : la médiatrice du segment qui les joint.

**Réponse : l'axe des ordonnées.**`,
      difficulty: 3,
      skills: ["Module", "Ensemble de points"],
    },
    {
      title: "Binôme de Newton",
      prompt: r`En utilisant la formule du binôme de Newton, calculer la partie réelle de $(1+2i)^4$.`,
      type: "numeric",
      answer: { type: "numeric", value: -7, tolerance: 0 },
      hint: r`$(a+b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$ avec $a = 1$ et $b = 2i$.`,
      solution: r`La formule du binôme de Newton donne
$$(1+2i)^4 = 1 + 4(2i) + 6(2i)^2 + 4(2i)^3 + (2i)^4.$$
On calcule chaque puissance de $2i$ :
- $(2i)^2 = 4i^2 = -4$, donc $6(2i)^2 = -24$ ;
- $(2i)^3 = 8i^3 = -8i$, donc $4(2i)^3 = -32i$ ;
- $(2i)^4 = 16i^4 = 16$.

Ainsi
$$(1+2i)^4 = 1 + 8i - 24 - 32i + 16 = -7 - 24i.$$
La partie réelle vaut donc $-7$ (on peut vérifier en calculant $(1+2i)^2 = -3+4i$ puis $(-3+4i)^2 = 9 - 24i - 16 = -7-24i$).

**Réponse : $-7$.**`,
      difficulty: 3,
      skills: ["Binôme de Newton", "Forme algébrique"],
    },
    {
      title: "Racines carrées d'un complexe",
      prompt: r`On cherche les nombres complexes $z$ tels que $z^2 = -5+12i$. Donner la solution $z = x+iy$ dont la partie réelle $x$ est positive, sous forme algébrique.`,
      type: "short",
      answer: { type: "short", accepted: ["2+3i", "2 + 3i", "2+3 i", "2 + 3 i"] },
      hint: r`Écris $z = x+iy$ : alors $x^2-y^2 = -5$, $2xy = 12$ et $x^2+y^2 = |z^2| = |-5+12i|$.`,
      solution: r`Posons $z = x+iy$ avec $x,y$ réels. Alors
$$z^2 = (x^2-y^2) + 2ixy.$$
L'égalité $z^2 = -5+12i$ donne $x^2-y^2 = -5$ et $2xy = 12$, soit $xy = 6$.
On utilise aussi le module : $x^2+y^2 = |z|^2 = |z^2| = |-5+12i|$. Or
$$|-5+12i| = \sqrt{(-5)^2+12^2} = \sqrt{25+144} = \sqrt{169} = 13.$$
En ajoutant puis en retranchant les deux équations $x^2-y^2 = -5$ et $x^2+y^2 = 13$ :
$$2x^2 = 8 \Rightarrow x^2 = 4, \qquad 2y^2 = 18 \Rightarrow y^2 = 9.$$
Donc $x = \pm 2$ et $y = \pm 3$. Comme $xy = 6 > 0$, $x$ et $y$ ont le même signe. Les deux racines carrées de $-5+12i$ sont donc $2+3i$ et $-2-3i$.
Celle dont la partie réelle est positive est $2+3i$. Vérification : $(2+3i)^2 = 4 + 12i + 9i^2 = 4 + 12i - 9 = -5+12i$.

**Réponse : $2+3i$.**`,
      difficulty: 3,
      skills: ["Racines carrées", "Module", "Équations"],
    },
  ],

  "exp-complexes-geometrie": [
    {
      title: "Argument dans le deuxième quadrant",
      prompt: r`Le point $M$ d'affixe $z = -\sqrt3 + i$ se trouve dans le deuxième quadrant. Un argument de $z$ est :`,
      type: "qcm",
      options: [
        r`$\frac{5\pi}{6}$`,
        r`$\frac{2\pi}{3}$`,
        r`$\frac{\pi}{6}$`,
        r`$-\frac{5\pi}{6}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $|z| = 2$, puis factorise : $z = 2\left(-\frac{\sqrt3}{2} + \frac{i}{2}\right)$.`,
      solution: r`On calcule le module :
$$|z| = \sqrt{(-\sqrt3)^2 + 1^2} = \sqrt{3+1} = 2.$$
On factorise ensuite par le module :
$$z = 2\left(-\frac{\sqrt3}{2} + \frac{i}{2}\right) = 2\left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right) = 2e^{i5\pi/6},$$
car $\cos\frac{5\pi}{6} = -\frac{\sqrt3}{2}$ et $\sin\frac{5\pi}{6} = \frac12$. Le nombre $\frac{5\pi}{6}$ est donc un argument de $z$ (c'est l'argument principal, car il appartient à $]-\pi;\pi]$).

**Réponse : $\frac{5\pi}{6}$.**`,
      difficulty: 1,
      skills: ["Argument", "Forme trigonométrique"],
    },
    {
      title: "Produit de formes exponentielles",
      prompt: r`Simplifier $z = e^{i\pi/5} \times e^{i9\pi/5}$. Que vaut $z$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1, tolerance: 0 },
      hint: r`Pour multiplier deux exponentielles imaginaires, on additionne les arguments : $e^{ia} \times e^{ib} = e^{i(a+b)}$.`,
      solution: r`On additionne les arguments :
$$z = e^{i\pi/5} \times e^{i9\pi/5} = e^{i\left(\frac{\pi}{5} + \frac{9\pi}{5}\right)} = e^{i10\pi/5} = e^{i2\pi}.$$
Or $e^{i2\pi} = \cos(2\pi) + i\sin(2\pi) = 1 + 0i = 1$.

**Réponse : $1$.**`,
      difficulty: 1,
      skills: ["Forme exponentielle", "Argument"],
    },
    {
      title: "Partie réelle d'une forme trigonométrique",
      prompt: r`Soit $z = 3e^{i5\pi/6}$. Que vaut la partie réelle de $z$ ? (Arrondir à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: -2.598, tolerance: 0.01 },
      hint: r`Si $z = re^{i\theta}$, alors $\operatorname{Re}(z) = r\cos\theta$ et $\cos\frac{5\pi}{6} = -\frac{\sqrt3}{2}$.`,
      solution: r`Un nombre complexe écrit $z = re^{i\theta}$ a pour forme algébrique $z = r(\cos\theta + i\sin\theta)$. Ici $r = 3$ et $\theta = \frac{5\pi}{6}$, donc
$$\operatorname{Re}(z) = 3\cos\frac{5\pi}{6} = 3 \times \left(-\frac{\sqrt3}{2}\right) = -\frac{3\sqrt3}{2} \approx -2{,}598.$$
(Sa partie imaginaire vaut $3\sin\frac{5\pi}{6} = \frac32$.)

**Réponse : $-\frac{3\sqrt3}{2} \approx -2{,}598$.**`,
      difficulty: 1,
      skills: ["Forme exponentielle", "Forme algébrique"],
    },
    {
      title: "Exponentielle imaginaire remarquable",
      prompt: r`Donner la forme algébrique de $e^{i\pi/2}$.`,
      type: "short",
      answer: { type: "short", accepted: ["i", "0+i", "0 + i"] },
      hint: r`Utilise $e^{i\theta} = \cos\theta + i\sin\theta$ avec $\theta = \frac{\pi}{2}$.`,
      solution: r`Pour tout réel $\theta$, on a $e^{i\theta} = \cos\theta + i\sin\theta$. Avec $\theta = \frac{\pi}{2}$ :
$$e^{i\pi/2} = \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} = 0 + i \times 1 = i.$$

**Réponse : $i$.**`,
      difficulty: 1,
      skills: ["Forme exponentielle", "Angles remarquables"],
    },
    {
      title: "Forme algébrique d'une forme exponentielle",
      prompt: r`Quelle est la forme algébrique de $z = 2e^{i\pi/4}$ ?`,
      type: "qcm",
      options: [
        r`$\sqrt2 + i\sqrt2$`,
        r`$2+2i$`,
        r`$1+i$`,
        r`$\sqrt2 - i\sqrt2$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`$e^{i\pi/4} = \cos\frac{\pi}{4} + i\sin\frac{\pi}{4} = \frac{\sqrt2}{2} + i\frac{\sqrt2}{2}$.`,
      solution: r`On a
$$e^{i\pi/4} = \cos\frac{\pi}{4} + i\sin\frac{\pi}{4} = \frac{\sqrt2}{2} + i\frac{\sqrt2}{2}.$$
Donc
$$z = 2e^{i\pi/4} = 2\left(\frac{\sqrt2}{2} + i\frac{\sqrt2}{2}\right) = \sqrt2 + i\sqrt2.$$
On vérifie que $|z| = \sqrt{2+2} = 2$ et que $z$ est bien dans le premier quadrant, avec un argument de $\frac{\pi}{4}$.

**Réponse : $\sqrt2 + i\sqrt2$.**`,
      difficulty: 1,
      skills: ["Forme exponentielle", "Forme algébrique"],
    },
    {
      title: "Propriétés de la forme exponentielle",
      prompt: r`On écrit $z = re^{i\theta}$ et $z' = r'e^{i\theta'}$ avec $r > 0$ et $r' > 0$. Quelles égalités sont vraies ? Cocher toutes les bonnes réponses.`,
      type: "multi",
      options: [
        r`$zz' = rr'e^{i(\theta+\theta')}$`,
        r`$\bar z = re^{-i\theta}$`,
        r`$\frac{z}{z'} = \frac{r}{r'}e^{i(\theta+\theta')}$`,
        r`$z^n = r^n e^{in\theta}$ pour tout $n \in \mathbb{N}$`,
        r`$|e^{i\theta}| = e^{i\theta}$`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Relis les règles de calcul sur les modules et les arguments, et souviens-toi que $|e^{i\theta}| = 1$.`,
      solution: r`Reprenons les règles de calcul avec $z = re^{i\theta}$ et $z' = r'e^{i\theta'}$.
- Produit : on multiplie les modules et on ajoute les arguments, donc $zz' = rr'e^{i(\theta+\theta')}$ : vrai.
- Conjugué : $\bar z = r\overline{e^{i\theta}} = re^{-i\theta}$ : vrai.
- Quotient : on divise les modules et on retranche les arguments, donc $\frac{z}{z'} = \frac{r}{r'}e^{i(\theta-\theta')}$ : la proposition avec $e^{i(\theta+\theta')}$ est fausse.
- Puissance : $z^n = r^n e^{in\theta}$ (formule de Moivre) : vrai.
- Module : pour tout réel $\theta$, $|e^{i\theta}| = |\cos\theta + i\sin\theta| = \sqrt{\cos^2\theta+\sin^2\theta} = 1$, donc $|e^{i\theta}| \ne e^{i\theta}$ en général : faux.

Les égalités vraies sont les réponses 1, 2 et 4.

**Réponse : réponses 1, 2 et 4.**`,
      difficulty: 2,
      skills: ["Forme exponentielle", "Conjugué", "Moivre"],
    },
    {
      title: "Racines cubiques de l'unité",
      prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'équation $z^3 = 1$ ? Cocher toutes les bonnes réponses.`,
      type: "multi",
      options: [
        r`$1$`,
        r`$e^{i2\pi/3}$`,
        r`$i$`,
        r`$e^{i4\pi/3}$`,
        r`$-1$`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Les solutions de $z^3 = 1$ sont les racines cubiques de l'unité $\omega_k = e^{i2k\pi/3}$ pour $k = 0, 1, 2$.`,
      solution: r`Les racines cubiques de l'unité sont les nombres $\omega_k = e^{i2k\pi/3}$ pour $k = 0, 1, 2$ :
- $k = 0$ : $\omega_0 = e^0 = 1$ ;
- $k = 1$ : $\omega_1 = e^{i2\pi/3}$ ;
- $k = 2$ : $\omega_2 = e^{i4\pi/3}$.

Ce sont bien des solutions, car $\omega_k^3 = e^{i2k\pi} = 1$. Vérifions les autres propositions : $i^3 = i^2 \times i = -i \ne 1$ et $(-1)^3 = -1 \ne 1$. De plus, $\omega_1^3 = e^{i2\pi} = 1$ et $\omega_2^3 = e^{i4\pi} = 1$.

**Réponse : réponses 1, 2 et 4.**`,
      difficulty: 2,
      skills: ["Racines de l'unité", "Forme exponentielle"],
    },
    {
      title: "Calcul d'une puissance",
      prompt: r`Calculer $(1-i\sqrt3)^6$.`,
      type: "numeric",
      answer: { type: "numeric", value: 64, tolerance: 0 },
      hint: r`Écris $1-i\sqrt3$ sous forme exponentielle : son module est $2$ et un argument est $-\frac{\pi}{3}$.`,
      solution: r`On calcule le module : $|1-i\sqrt3| = \sqrt{1^2+(-\sqrt3)^2} = \sqrt{1+3} = 2$. On factorise :
$$1-i\sqrt3 = 2\left(\frac12 - i\frac{\sqrt3}{2}\right) = 2e^{-i\pi/3}.$$
D'après la formule de Moivre, $(re^{i\theta})^n = r^n e^{in\theta}$, donc
$$(1-i\sqrt3)^6 = 2^6 e^{i \times 6 \times (-\pi/3)} = 64\,e^{-i2\pi} = 64 \times 1 = 64.$$
Le résultat est bien un nombre réel positif.

**Réponse : $64$.**`,
      difficulty: 2,
      skills: ["Moivre", "Forme exponentielle"],
    },
    {
      title: "Linéarisation avec la formule d'Euler",
      prompt: r`À l'aide des formules d'Euler, exprimer $\cos^2 x$ en fonction de $\cos(2x)$. Donner l'expression obtenue en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "(1+cos(2*x))/2", variable: "x" },
      hint: r`$\cos x = \frac{e^{ix}+e^{-ix}}{2}$ : développe le carré puis utilise $e^{2ix}+e^{-2ix} = 2\cos(2x)$.`,
      solution: r`La formule d'Euler donne $\cos x = \frac{e^{ix}+e^{-ix}}{2}$. En élevant au carré :
$$\cos^2 x = \left(\frac{e^{ix}+e^{-ix}}{2}\right)^2 = \frac{e^{2ix} + 2e^{ix}e^{-ix} + e^{-2ix}}{4} = \frac{e^{2ix} + 2 + e^{-2ix}}{4}.$$
Or, toujours par la formule d'Euler, $e^{2ix}+e^{-2ix} = 2\cos(2x)$. Donc
$$\cos^2 x = \frac{2\cos(2x)+2}{4} = \frac{1+\cos(2x)}{2}.$$

**Réponse : $\cos^2 x = \frac{1+\cos(2x)}{2}$.**`,
      difficulty: 2,
      skills: ["Euler", "Linéarisation"],
    },
    {
      title: "Argument d'un quotient",
      prompt: r`Déterminer l'argument principal (dans $]-\pi;\pi]$) de $z = \frac{1+i}{1-i\sqrt3}$. Arrondir à $10^{-3}$ radian.`,
      type: "numeric",
      answer: { type: "numeric", value: 1.833, tolerance: 0.01 },
      hint: r`$\arg\frac{z_1}{z_2} = \arg z_1 - \arg z_2$ avec $\arg(1+i) = \frac{\pi}{4}$ et $\arg(1-i\sqrt3) = -\frac{\pi}{3}$.`,
      solution: r`On écrit le numérateur et le dénominateur sous forme exponentielle :
$$1+i = \sqrt2\,e^{i\pi/4}, \qquad 1-i\sqrt3 = 2e^{-i\pi/3}.$$
Donc, en divisant les modules et en retranchant les arguments :
$$z = \frac{\sqrt2\,e^{i\pi/4}}{2e^{-i\pi/3}} = \frac{\sqrt2}{2}\,e^{i\left(\frac{\pi}{4} + \frac{\pi}{3}\right)} = \frac{\sqrt2}{2}\,e^{i7\pi/12}.$$
L'argument principal de $z$ est $\frac{7\pi}{12}$, qui appartient bien à $]-\pi;\pi]$. Or
$$\frac{7\pi}{12} \approx 1{,}8326 \approx 1{,}833 \text{ rad}.$$
(On vérifie que $|z| = \frac{\sqrt2}{2} = \frac{1}{\sqrt2}$.)

**Réponse : $\frac{7\pi}{12} \approx 1{,}833$.**`,
      difficulty: 2,
      skills: ["Argument", "Forme exponentielle", "Quotient"],
    },
    {
      title: "Centre d'un cercle",
      prompt: r`L'ensemble des points $M$ d'affixe $z$ tels que $|z-1+2i| = 3$ est un cercle. Donner l'affixe de son centre sous forme algébrique.`,
      type: "short",
      answer: { type: "short", accepted: ["1-2i", "1 - 2i", "1-2 i", "1 - 2 i"] },
      hint: r`Écris $|z-1+2i| = |z-(1-2i)| = |z-\omega|$ : le centre est le point d'affixe $\omega$.`,
      solution: r`On écrit
$$z-1+2i = z-(1-2i).$$
L'égalité $|z-(1-2i)| = 3$ signifie que la distance de $M(z)$ au point $\Omega$ d'affixe $\omega = 1-2i$ vaut $3$. L'ensemble est donc le cercle de centre $\Omega(1\,;\,-2)$ et de rayon $3$ (et non le cercle de centre $1+2i$).

**Réponse : $1-2i$.**`,
      difficulty: 2,
      skills: ["Module", "Cercle", "Ensemble de points"],
    },
    {
      title: "Rotation de centre Ω",
      prompt: r`Dans le plan complexe, $A$ a pour affixe $z_A = 2+i$ et $\Omega$ a pour affixe $\omega = 1+i$. Le point $B$ est l'image de $A$ par la rotation de centre $\Omega$ et d'angle $\frac{\pi}{2}$. Quelle est l'affixe de $B$ ?`,
      type: "qcm",
      options: [r`$1+2i$`, r`$2+2i$`, r`$1+i$`, r`$2i$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$z_B - \omega = e^{i\pi/2}(z_A - \omega) = i(z_A - \omega)$.`,
      solution: r`La rotation de centre $\Omega$ et d'angle $\frac{\pi}{2}$ a pour écriture complexe
$$z_B - \omega = e^{i\pi/2}(z_A - \omega) = i(z_A - \omega).$$
Or $z_A - \omega = (2+i)-(1+i) = 1$. Donc $z_B - \omega = i \times 1 = i$, d'où
$$z_B = \omega + i = 1+i+i = 1+2i.$$
On vérifie que $\Omega$ est bien fixe : pour $z_A = \omega$, on obtient $z_B = \omega$.

**Réponse : $1+2i$.**`,
      difficulty: 3,
      skills: ["Rotation", "Forme exponentielle"],
    },
    {
      title: "Nature d'un triangle",
      prompt: r`Dans le plan complexe, on donne les points $A$, $B$ et $C$ d'affixes respectives $a = 1+i$, $b = 3+i$ et $c = 2+i(1+\sqrt3)$. Le triangle $ABC$ est :`,
      type: "qcm",
      options: [
        r`Équilatéral direct`,
        r`Équilatéral indirect`,
        r`Rectangle isocèle en $A$`,
        r`Isocèle en $A$ mais non équilatéral`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $\frac{c-a}{b-a}$ et compare-le à $e^{i\pi/3} = \frac12 + i\frac{\sqrt3}{2}$.`,
      solution: r`On calcule :
$$b-a = (3+i)-(1+i) = 2, \qquad c-a = 2+i(1+\sqrt3) - (1+i) = 1+i\sqrt3.$$
Donc
$$\frac{c-a}{b-a} = \frac{1+i\sqrt3}{2} = \frac12 + i\frac{\sqrt3}{2} = e^{i\pi/3}.$$
Le module de ce quotient vaut $1$, donc $AC = AB$. Son argument vaut $\frac{\pi}{3}$, donc $(\overrightarrow{AB},\overrightarrow{AC}) \equiv \frac{\pi}{3} \pmod{2\pi}$. Ainsi $AC = AB$ et l'angle en $A$ mesure $\frac{\pi}{3}$ : le triangle est équilatéral. Comme l'angle est orienté dans le sens direct, le triangle $ABC$ est équilatéral direct (géométriquement, $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\frac{\pi}{3}$, et $AB = 2$).

**Réponse : équilatéral direct.**`,
      difficulty: 3,
      skills: ["Géométrie complexe", "Triangle équilatéral", "Argument"],
    },
    {
      title: "Alignement de trois points",
      prompt: r`Dans le plan complexe, $A$ a pour affixe $a = 1+2i$, $B$ a pour affixe $b = 3+5i$ et $C$ a pour affixe $c = t+8i$ où $t$ est un réel. Pour quelle valeur de $t$ les points $A$, $B$ et $C$ sont-ils alignés ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: r`$A$, $B$, $C$ sont alignés si et seulement si $\frac{c-a}{b-a}$ est réel, c'est-à-dire si sa partie imaginaire est nulle.`,
      solution: r`On calcule
$$b-a = (3+5i)-(1+2i) = 2+3i, \qquad c-a = (t+8i)-(1+2i) = (t-1)+6i.$$
Les points $A$, $B$ et $C$ sont alignés si et seulement si le quotient $\frac{c-a}{b-a}$ est un nombre réel. On multiplie par le conjugué du dénominateur :
$$\frac{c-a}{b-a} = \frac{(t-1)+6i}{2+3i} = \frac{((t-1)+6i)(2-3i)}{2^2+3^2} = \frac{2(t-1)+18 + i\left(12 - 3(t-1)\right)}{13}.$$
Ce nombre est réel si et seulement si sa partie imaginaire est nulle :
$$12 - 3(t-1) = 0 \iff 3(t-1) = 12 \iff t-1 = 4 \iff t = 5.$$
Vérification : pour $t = 5$, $c-a = 4+6i = 2(2+3i) = 2(b-a)$, donc les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires et $A$, $B$, $C$ sont alignés.

**Réponse : $t = 5$.**`,
      difficulty: 3,
      skills: ["Alignement", "Argument", "Quotient"],
    },
    {
      title: "Distance à une droite",
      prompt: r`L'ensemble des points $M$ d'affixe $z$ tels que $|z-3| = |z-4i|$ est une droite $\mathcal{D}$. Quelle est la distance de l'origine $O$ à la droite $\mathcal{D}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.7, tolerance: 0.001 },
      hint: r`Pose $z = x+iy$ et élève l'égalité au carré : tu obtiens une équation de droite $ax+by+c = 0$. La distance de $O$ à cette droite est $\frac{|c|}{\sqrt{a^2+b^2}}$.`,
      solution: r`Posons $z = x+iy$ avec $x,y$ réels. Les deux membres de $|z-3| = |z-4i|$ sont positifs, donc l'égalité équivaut à
$$(x-3)^2 + y^2 = x^2 + (y-4)^2.$$
En développant : $x^2 - 6x + 9 + y^2 = x^2 + y^2 - 8y + 16$, d'où $-6x + 8y - 7 = 0$, c'est-à-dire
$$\mathcal{D} : 6x - 8y + 7 = 0.$$
C'est la médiatrice du segment joignant les points d'affixes $3$ et $4i$ (de coordonnées $(3\,;\,0)$ et $(0\,;\,4)$). La distance de $O(0\,;\,0)$ à la droite $ax+by+c = 0$ vaut $\frac{|c|}{\sqrt{a^2+b^2}}$, donc
$$d(O,\mathcal{D}) = \frac{|7|}{\sqrt{6^2+(-8)^2}} = \frac{7}{\sqrt{36+64}} = \frac{7}{10} = 0{,}7.$$

**Réponse : $0{,}7$.**`,
      difficulty: 3,
      skills: ["Ensemble de points", "Module", "Médiatrice"],
    },
  ],
};
