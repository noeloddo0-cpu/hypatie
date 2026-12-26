import { enrichChapter, extendChapter, makeChapter, type Chapter } from "./types";
import { coursExpertes1 } from "./cours-expertes-1";
import { coursExpertes2 } from "./cours-expertes-2";
import { coursExpertes3 } from "./cours-expertes-3";
import { expertesExtras } from "./expertes-extras";
import { grandsLyceesExpertes } from "./grands-lycees-expertes";
import { banqueExpertes1 } from "./banque-expertes-1";
import { banqueExpertes2 } from "./banque-expertes-2";
import { banqueExpertes3 } from "./banque-expertes-3";

const r = String.raw;

const ch1 = makeChapter("expertes", {
  id: "exp-complexes-algebrique",
  number: 1,
  title: "Nombres complexes : forme algébrique",
  subtitle: "Calculer, conjuguer, résoudre",
  theme: "Algèbre",
  trimester: 1,
  description:
    "Découvrir les nombres complexes, leurs opérations, le conjugué et le module, puis résoudre les équations du second degré à coefficients réels dans ℂ.",
  objectives: [
    "Passer d'une forme algébrique à l'autre et calculer avec les complexes",
    "Utiliser les propriétés du conjugué",
    "Calculer un module et l'interpréter géométriquement",
    "Résoudre une équation du second degré dans ℂ",
  ],
  course: [
    {
      title: "1. Forme algébrique",
      body: r`
L'ensemble $\mathbb{C}$ des nombres complexes contient $\mathbb{R}$ et un nombre $i$ tel que $i^2 = -1$. Tout complexe $z$ s'écrit de manière unique $z = a + ib$ avec $a,b \in \mathbb{R}$ : $a = \operatorname{Re}(z)$ est la partie réelle et $b = \operatorname{Im}(z)$ la partie imaginaire.

**Égalité.** $a+ib = a'+ib' \iff a = a'$ et $b = b'$. En particulier $a+ib = 0 \iff a = b = 0$.

Les calculs se font comme dans $\mathbb{R}$, en remplaçant $i^2$ par $-1$. Pour diviser par $a+ib$, on multiplie numérateur et dénominateur par le conjugué $a-ib$ :
$$\frac{1}{a+ib} = \frac{a-ib}{a^2+b^2}.$$

**Exemple.** $\frac{2+i}{1-i} = \frac{(2+i)(1+i)}{(1-i)(1+i)} = \frac{2+2i+i+i^2}{2} = \frac{1+3i}{2} = \frac12 + \frac32 i$.
`,
    },
    {
      title: "2. Conjugué et module",
      body: r`
Le **conjugué** de $z = a+ib$ est $\bar z = a-ib$. Propriétés : $\overline{z+z'} = \bar z + \bar z'$, $\overline{zz'} = \bar z\bar z'$, $\overline{z^n} = (\bar z)^n$, $z\bar z = a^2+b^2$, et $z \in \mathbb{R} \iff \bar z = z$.

Le **module** de $z = a+ib$ est $|z| = \sqrt{a^2+b^2} = \sqrt{z\bar z}$. C'est la distance $OM$ où $M$ est le point d'affixe $z$. Propriétés : $|zz'| = |z||z'|$, $\left|\frac{z}{z'}\right| = \frac{|z|}{|z'|}$ ($z'\ne 0$), $|z^n| = |z|^n$, $|\bar z| = |z|$, et **inégalité triangulaire** $|z+z'| \le |z|+|z'|$.

**Exemple.** $|3+4i| = \sqrt{9+16} = 5$.
`,
    },
    {
      title: "3. Équations du second degré dans ℂ",
      body: r`
Pour résoudre $az^2 + bz + c = 0$ avec $a,b,c \in \mathbb{R}$ et $a \ne 0$, on calcule $\Delta = b^2-4ac$ :
- si $\Delta \ge 0$, les solutions sont réelles : $\frac{-b \pm \sqrt\Delta}{2a}$ ;
- si $\Delta < 0$, on écrit $\Delta = (i\sqrt{-\Delta})^2$ et les solutions sont les complexes conjugués
$$z_1 = \frac{-b - i\sqrt{-\Delta}}{2a}, \qquad z_2 = \frac{-b + i\sqrt{-\Delta}}{2a} = \overline{z_1}.$$

Plus généralement, les racines carrées de $\Delta = \alpha + i\beta$ se trouvent en résolvant $z^2 = \Delta$, c'est-à-dire $x^2-y^2 = \alpha$, $2xy = \beta$ avec $x,y$ réels.

**Exemple.** $z^2+z+1 = 0$ : $\Delta = -3$, donc $z = \frac{-1 \pm i\sqrt3}{2}$. On vérifie que $z_1+z_2 = -1$ et $z_1z_2 = 1$.
`,
    },
  ],
  methods: [
    {
      title: "Mettre un quotient sous forme algébrique",
      body: r`
On multiplie numérateur et dénominateur par le conjugué du dénominateur, puis on remplace $i^2$ par $-1$ et on sépare partie réelle et partie imaginaire.
`,
    },
    {
      title: "Calculer un module",
      body: r`
Utiliser $|z|^2 = z\bar z$ : souvent plus rapide que la formule avec les coordonnées, en particulier pour un produit ou un quotient. Ne pas oublier que le module est un nombre réel positif.
`,
    },
    {
      title: "Résoudre z² = α + iβ",
      body: r`
On écrit $z = x+iy$ avec $x,y \in \mathbb{R}$. Alors $z^2 = (x^2-y^2) + 2ixy$, donc $x^2-y^2 = \alpha$ et $2xy = \beta$. On utilise aussi $|z|^2 = |\alpha+i\beta|$ pour obtenir $x^2+y^2$, puis on en déduit $x^2$ et $y^2$ ; le signe de $xy$ fixe le signe relatif de $x$ et $y$.
`,
    },
  ],
  exercises: [
    {
      title: "Forme algébrique d'un quotient",
      prompt: r`Écrire $\frac{2+i}{1-i}$ sous forme algébrique $a+ib$. Que vaut $a+b$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: "Multiplie par le conjugué 1 + i.",
      solution: r`$\frac{2+i}{1-i} = \frac{(2+i)(1+i)}{1^2+1^2} = \frac{2+2i+i-1}{2} = \frac{1+3i}{2} = \frac12 + \frac32 i$. Donc $a+b = \frac12 + \frac32 = 2$.`,
      difficulty: 1,
      skills: ["Forme algébrique"],
    },
    {
      title: "Module",
      prompt: r`Que vaut $|3 - 4i|$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: r`$|a+ib| = \sqrt{a^2+b^2}$.`,
      solution: r`$|3-4i| = \sqrt{3^2+(-4)^2} = \sqrt{9+16} = 5$.`,
      difficulty: 1,
      skills: ["Module"],
    },
    {
      title: "Conjugué",
      prompt: r`Soit $z = 2 - 3i$. Que vaut $z + \bar z$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4 },
      hint: r`$z + \bar z = 2\operatorname{Re}(z)$.`,
      solution: r`$\bar z = 2+3i$, donc $z + \bar z = 4$. C'est un réel, égal à $2\operatorname{Re}(z)$.`,
      difficulty: 1,
      skills: ["Conjugué"],
    },
    {
      title: "Équation du second degré",
      prompt: r`Résoudre $z^2 + z + 1 = 0$ dans $\mathbb{C}$. Que vaut la partie imaginaire de la solution de partie imaginaire positive ?`,
      type: "qcm",
      options: [r`$\frac{\sqrt3}{2}$`, r`$\frac12$`, r`$\sqrt3$`, r`$-\frac{\sqrt3}{2}$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$\Delta = -3 = (i\sqrt3)^2$.`,
      solution: r`$\Delta = 1-4 = -3$. Les solutions sont $z = \frac{-1 \pm i\sqrt3}{2}$. Celle de partie imaginaire positive est $\frac{-1+i\sqrt3}{2}$, de partie imaginaire $\frac{\sqrt3}{2}$.`,
      difficulty: 2,
      skills: ["Équations"],
    },
    {
      title: "Équation avec conjugué",
      prompt: r`Résoudre $2z - \bar z = 3 + i$ dans $\mathbb{C}$. Que vaut la partie réelle de $z$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3 },
      hint: r`Écris $z = x+iy$ : $2z - \bar z = x + 3iy$.`,
      solution: r`Avec $z = x+iy$ : $2z - \bar z = 2x+2iy - x + iy = x + 3iy$. Donc $x = 3$ et $3y = 1$, soit $y = \frac13$. Ainsi $z = 3 + \frac13 i$.`,
      difficulty: 2,
      skills: ["Conjugué", "Équations"],
    },
    {
      title: "Inégalité triangulaire",
      prompt: r`$|z| = 2$ et $|z'| = 5$. Quelle est la valeur maximale possible de $|z+z'|$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 7 },
      hint: r`$|z+z'| \le |z|+|z'|$, avec égalité quand z et z′ ont le même argument.`,
      solution: r`D'après l'inégalité triangulaire, $|z+z'| \le |z|+|z'| = 7$. L'égalité est atteinte lorsque $z$ et $z'$ sont colinéaires de même sens (par exemple $z = 2$ et $z' = 5$). Le maximum vaut $7$.`,
      difficulty: 2,
      skills: ["Module", "Inégalité triangulaire"],
    },
  ],
});

const ch2 = makeChapter("expertes", {
  id: "exp-complexes-geometrie",
  number: 2,
  title: "Nombres complexes : trigonométrie et géométrie",
  subtitle: "Argument, forme exponentielle et transformations",
  theme: "Algèbre",
  trimester: 2,
  description:
    "Représenter un complexe par son module et son argument, utiliser la forme exponentielle, les formules de Moivre et l'outil complexe en géométrie.",
  objectives: [
    "Passer de la forme algébrique à la forme trigonométrique ou exponentielle",
    "Utiliser les formules de Moivre et d'Euler",
    "Déterminer les racines n-ièmes d'un nombre complexe",
    "Utiliser les complexes pour caractériser distances, angles et transformations",
  ],
  course: [
    {
      title: "1. Argument et forme exponentielle",
      body: r`
Soit $z = a+ib \ne 0$ et $M$ le point d'affixe $z$. L'**argument** de $z$, noté $\arg z$, est une mesure de l'angle $(\vec u, \overrightarrow{OM})$ : il est défini modulo $2\pi$. On a $|z| = OM$ et :
$$z = |z|(\cos\theta + i\sin\theta) = |z|e^{i\theta}, \qquad \theta \equiv \arg z \pmod{2\pi}.$$
Les valeurs remarquables : $e^{i\pi} = -1$, $e^{i\pi/2} = i$, $e^{-i\pi/2} = -i$, $e^{i\pi/4} = \frac{\sqrt2}{2}(1+i)$, $e^{i\pi/3} = \frac12 + i\frac{\sqrt3}{2}$.

**Opérations.** Pour $z = re^{i\theta}$ et $z' = r'e^{i\theta'}$ :
$$zz' = rr'e^{i(\theta+\theta')}, \qquad \frac{z}{z'} = \frac{r}{r'}e^{i(\theta-\theta')}, \qquad z^n = r^n e^{in\theta}, \qquad \bar z = re^{-i\theta}.$$
La dernière relation $z^n = r^n e^{in\theta}$ est la **formule de Moivre** : $(\cos\theta+i\sin\theta)^n = \cos(n\theta)+i\sin(n\theta)$.
`,
    },
    {
      title: "2. Racines n-ièmes",
      body: r`
Pour $n \ge 2$, les solutions de $z^n = 1$ sont les **racines $n$-ièmes de l'unité** :
$$\omega_k = e^{i\frac{2k\pi}{n}}, \qquad k = 0,1,\dots,n-1.$$
Plus généralement, si $z_0 = r_0e^{i\theta_0}$ avec $r_0 > 0$, les solutions de $z^n = z_0$ sont $r_0^{1/n}e^{i\frac{\theta_0 + 2k\pi}{n}}$, $k = 0,\dots,n-1$.

**Exemple.** Les racines cubiques de $1$ sont $1$, $e^{i2\pi/3} = -\frac12 + i\frac{\sqrt3}{2}$ et $e^{i4\pi/3} = -\frac12 - i\frac{\sqrt3}{2}$. Leur somme est nulle.
`,
    },
    {
      title: "3. Complexes et géométrie",
      body: r`
Soient $A, B, C, D$ d'affixes $a,b,c,d$. Alors :
- $AB = |b-a|$ ;
- $\arg\left(\frac{b-a}{c-a}\right) \equiv (\overrightarrow{AC},\overrightarrow{AB}) \pmod{2\pi}$ ;
- $A, B, C$ sont alignés si et seulement si $\frac{b-a}{c-a} \in \mathbb{R}$ ;
- $(AB) \perp (AC)$ si et seulement si $\frac{b-a}{c-a}$ est imaginaire pur ;
- $ABC$ est isocèle rectangle en $A$ si $\frac{b-a}{c-a} = \pm i$ ; $ABC$ est équilatéral direct si $\frac{b-a}{c-a} = e^{i\pi/3}$.

**Transformations.** L'écriture complexe de la translation de vecteur d'affixe $t$ est $z' = z+t$. La rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ est $z' - \omega = e^{i\alpha}(z-\omega)$.
`,
    },
  ],
  methods: [
    {
      title: "Déterminer module et argument",
      body: r`
On calcule $|z| = \sqrt{a^2+b^2}$. Pour l'argument, on factorise par le module : $z = |z|\left(\frac{a}{|z|} + i\frac{b}{|z|}\right)$ puis on reconnaît un cosinus et un sinus remarquables. On s'aide du quadrant pour choisir l'argument.
`,
    },
    {
      title: "Calculer une puissance",
      body: r`
On passe à la forme exponentielle : $(re^{i\theta})^n = r^n e^{in\theta}$, puis on ramène l'argument dans $]-\pi;\pi]$ en retranchant un multiple de $2\pi$.
`,
    },
    {
      title: "Montrer qu'un triangle est équilatéral ou rectangle",
      body: r`
On calcule le rapport $\frac{b-a}{c-a}$ : son module donne un rapport de longueurs, son argument un angle. Si le rapport vaut $i$, le triangle est isocèle rectangle en $A$ ; s'il vaut $e^{i\pi/3}$, il est équilatéral. On peut aussi utiliser la rotation : $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\frac\pi3$.
`,
    },
  ],
  exercises: [
    {
      title: "Module et argument",
      prompt: r`Quel est le module de $z = 1 + i\sqrt3$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: r`$\sqrt{1+3}$.`,
      solution: r`$|z| = \sqrt{1^2+(\sqrt3)^2} = \sqrt{4} = 2$. On vérifie $z = 2e^{i\pi/3}$.`,
      difficulty: 1,
      skills: ["Module"],
    },
    {
      title: "Forme exponentielle",
      prompt: r`Le nombre $z = -1 + i$ s'écrit $re^{i\theta}$ avec $r > 0$ et $\theta \in ]-\pi;\pi]$. Que vaut $\theta$ ?`,
      type: "qcm",
      options: [r`$\frac{\pi}{4}$`, r`$\frac{3\pi}{4}$`, r`$-\frac{3\pi}{4}$`, r`$-\frac{\pi}{4}$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Le point est dans le deuxième quadrant et a un module de √2.",
      solution: r`$|z| = \sqrt2$ et $z = \sqrt2\left(-\frac{\sqrt2}{2} + i\frac{\sqrt2}{2}\right) = \sqrt2 e^{i3\pi/4}$. Donc $\theta = \frac{3\pi}{4}$.`,
      difficulty: 2,
      skills: ["Argument"],
    },
    {
      title: "Formule de Moivre",
      prompt: r`À quel réel est égal $(1+i)^8$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 16 },
      hint: r`$1+i = \sqrt2 e^{i\pi/4}$, donc $(1+i)^8 = (\sqrt2)^8 e^{i2\pi}$.`,
      solution: r`$1+i = \sqrt2 e^{i\pi/4}$, donc $(1+i)^8 = (\sqrt2)^8 e^{i2\pi} = 16 \times 1 = 16$.`,
      difficulty: 2,
      skills: ["Moivre"],
    },
    {
      title: "Racines de l'unité",
      prompt: r`Quelle est la somme des racines quatrièmes de l'unité ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0 },
      hint: r`Les racines sont $1, i, -1, -i$.`,
      solution: r`Les racines quatrièmes de l'unité sont $1, i, -1, -i$ ; leur somme vaut $0$. Plus généralement, la somme des racines $n$-ièmes de l'unité est nulle pour $n \ge 2$.`,
      difficulty: 1,
      skills: ["Racines de l'unité"],
    },
    {
      title: "Rotation",
      prompt: r`$A$ a pour affixe $1+2i$. Quelle est l'affixe de l'image $B$ de $O$ par la rotation de centre $A$ et d'angle $\frac\pi2$ ?`,
      type: "qcm",
      options: [r`$-1+3i$`, r`$1-i$`, r`$-3+i$`, r`$3+i$`],
      answer: { type: "qcm", correct: [3] },
      hint: r`$z_B - a = e^{i\pi/2}(z_O - a) = i(0-a)$.`,
      solution: r`$z_B - a = i(0-a) = i(-1-2i) = 2 - i$, donc $z_B = 2-i + 1+2i = 3+i$. L'affixe de $B$ est $3+i$.`,
      difficulty: 3,
      skills: ["Rotation"],
    },
    {
      title: "Triangle équilatéral",
      prompt: r`$A(0)$, $B(1)$ d'affixes $a = 0$, $b = 1$ dans le plan complexe. Le triangle $ABC$ est équilatéral direct (sens trigonométrique). Quelle est la partie imaginaire de l'affixe $c$ de $C$ ?`,
      type: "qcm",
      options: [r`$\frac{\sqrt3}{2}$`, r`$-\frac{\sqrt3}{2}$`, r`$\frac12$`, r`$\sqrt3$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$c - a = e^{i\pi/3}(b-a)$.`,
      solution: r`$c = e^{i\pi/3}(1-0) = \frac12 + i\frac{\sqrt3}{2}$. La partie imaginaire est $\frac{\sqrt3}{2}$.`,
      difficulty: 3,
      skills: ["Géométrie complexe"],
    },
  ],
});

const ch3 = makeChapter("expertes", {
  id: "exp-arithmetique-congruences",
  number: 3,
  title: "Arithmétique : divisibilité et congruences",
  subtitle: "Travailler avec les restes",
  theme: "Algèbre",
  trimester: 1,
  description:
    "Maîtriser la division euclidienne, la relation de congruence et leurs applications au calcul de restes et à la démonstration de divisibilités.",
  objectives: [
    "Utiliser la division euclidienne et la relation de congruence",
    "Manipuler les congruences (addition, produit, puissances)",
    "Déterminer le reste d'une puissance dans une division euclidienne",
    "Étudier la parité ou la divisibilité d'expressions",
  ],
  course: [
    {
      title: "1. Division euclidienne et divisibilité",
      body: r`
Pour $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$, il existe un unique couple $(q,r)$ tel que $a = bq+r$ et $0 \le r < b$. On dit que $b$ divise $a$ (noté $b \mid a$) si $r = 0$.

**Propriétés.** Si $a \mid b$ et $b \mid c$, alors $a \mid c$. Si $d \mid a$ et $d \mid b$, alors $d \mid (au+bv)$ pour tous entiers $u,v$. Si $a \mid b$ et $a \mid c$, alors $a \mid (b+c)$.

**Division par $b$ et congruences.** Écrire $a = bq+r$ revient à dire que $a$ et $r$ ont le même reste modulo $b$.
`,
    },
    {
      title: "2. Congruences",
      body: r`
Soit $n \in \mathbb{N}^*$, $n \ge 2$. On dit que $a$ et $b$ sont **congrus modulo $n$**, et on note $a \equiv b \ [n]$, si $n \mid (a-b)$.

**Compatibilité.** Si $a \equiv b\ [n]$ et $c \equiv d\ [n]$, alors :
$$a+c \equiv b+d\ [n], \qquad ac \equiv bd\ [n], \qquad a^k \equiv b^k\ [n]\ \text{pour tout } k \in \mathbb{N}.$$
On peut donc remplacer un nombre par son reste dans un calcul de congruences. Pour les puissances, on cherche la période des restes.

**Exemple.** $7 \equiv 1\ [3]$ donc $7^{100} \equiv 1^{100} \equiv 1\ [3]$. De même $2^3 = 8 \equiv 1\ [7]$, donc $2^{99} = (2^3)^{33} \equiv 1\ [7]$ et $2^{100} \equiv 2\ [7]$.
`,
    },
    {
      title: "3. Applications classiques",
      body: r`
- **Critère de divisibilité par 9** : $10 \equiv 1\ [9]$ donc $10^k \equiv 1\ [9]$ : un nombre est congru à la somme de ses chiffres modulo $9$.
- **Parité** : $n^2 \equiv n\ [2]$ ; plus précisément $n^2 \equiv 0$ ou $1\ [4]$ selon que $n$ est pair ou impair.
- **Étude d'expressions** : pour montrer que $n(n+1)(n+2)$ est divisible par $6$, on peut faire une disjonction de cas modulo $2$ et modulo $3$, ou remarquer qu'il y a un multiple de $2$ et un multiple de $3$ parmi trois entiers consécutifs.
- **Inverse modulo $n$** : $a$ possède un inverse modulo $n$ si et seulement si $\operatorname{PGCD}(a,n) = 1$ ; on le trouve souvent en résolvant $au \equiv 1\ [n]$.
`,
    },
  ],
  methods: [
    {
      title: "Calculer le reste de a^k modulo n",
      body: r`
1. Calculer les restes successifs de $a^1, a^2, a^3, \dots$ modulo $n$.
2. Repérer un cycle (ou un reste égal à $1$ ou $-1$).
3. Écrire l'exposant selon ce cycle et conclure.

**Exemple.** $3^{10}$ modulo $5$ : $3^2 = 9 \equiv 4 \equiv -1\ [5]$, donc $3^{10} = (3^2)^5 \equiv (-1)^5 = -1 \equiv 4\ [5]$.
`,
    },
    {
      title: "Montrer une divisibilité",
      body: r`
On calcule l'expression modulo le diviseur cherché, en utilisant les congruences. Pour un entier $n$ quelconque, on peut distinguer les cas $n \equiv 0, 1, \dots, m-1$ modulo $m$.
`,
    },
    {
      title: "Résoudre une congruence ax ≡ b [n]",
      body: r`
On simplifie si possible, puis on cherche une solution évidente ou on utilise l'algorithme d'Euclide (théorème de Bézout) pour trouver l'inverse de $a$ modulo $n$ lorsque $\operatorname{PGCD}(a,n) = 1$. Les solutions sont alors de la forme $x_0 + kn$.
`,
    },
  ],
  exercises: [
    {
      title: "Reste d'une puissance",
      prompt: r`Quel est le reste de la division euclidienne de $2^{100}$ par $7$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: r`$2^3 = 8 \equiv 1\ [7]$ et $100 = 3 \times 33 + 1$.`,
      solution: r`$2^3 \equiv 1\ [7]$, donc $2^{99} = (2^3)^{33} \equiv 1\ [7]$ et $2^{100} \equiv 2\ [7]$. Le reste est $2$.`,
      difficulty: 2,
      skills: ["Congruences", "Puissances"],
    },
    {
      title: "Congruence modulo 9",
      prompt: r`Quel est le reste de la division de $10^{2026}$ par $9$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1 },
      hint: r`$10 \equiv 1\ [9]$.`,
      solution: r`$10 \equiv 1\ [9]$, donc $10^{2026} \equiv 1^{2026} \equiv 1\ [9]$. Le reste est $1$.`,
      difficulty: 1,
      skills: ["Congruences"],
    },
    {
      title: "Parité d'un carré",
      prompt: r`Soit $n$ un entier. Parmi ces affirmations, laquelle est vraie ?`,
      type: "qcm",
      options: [
        r`$n^2 \equiv 1\ [4]$ pour tout $n$`,
        r`$n^2 \equiv 0\ [4]$ ou $n^2 \equiv 1\ [4]$`,
        r`$n^2 \equiv 2\ [4]$ pour $n$ pair`,
        r`$n^2+1$ est toujours pair`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Si n = 2k, n² = 4k² ; si n = 2k + 1, n² = 4(k² + k) + 1.",
      solution: r`Si $n = 2k$, $n^2 = 4k^2 \equiv 0\ [4]$. Si $n = 2k+1$, $n^2 = 4k^2+4k+1 \equiv 1\ [4]$. Donc tout carré est congru à $0$ ou $1$ modulo $4$.`,
      difficulty: 2,
      skills: ["Congruences", "Disjonction de cas"],
    },
    {
      title: "Divisibilité par 3",
      prompt: r`Pour tout entier naturel $n$, $n(n+1)(n+2)$ est divisible par :`,
      type: "qcm",
      options: [r`$3$ seulement`, r`$6$`, r`$12$`, r`Aucun de ces nombres`],
      answer: { type: "qcm", correct: [1] },
      hint: "Parmi trois entiers consécutifs, il y a un multiple de 2 et un multiple de 3.",
      solution: r`Parmi $n$, $n+1$, $n+2$, deux sont consécutifs donc l'un est pair : le produit est divisible par $2$. L'un des trois est divisible par $3$. Comme $2$ et $3$ sont premiers entre eux, le produit est divisible par $6$.`,
      difficulty: 2,
      skills: ["Divisibilité"],
    },
    {
      title: "Inverse modulo 7",
      prompt: r`Quel entier $u$ compris entre $1$ et $6$ vérifie $3u \equiv 1\ [7]$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: "Teste les multiples de 3 : 3 × 5 = 15.",
      solution: r`$3 \times 5 = 15 = 2 \times 7 + 1 \equiv 1\ [7]$. Donc $u = 5$ est l'inverse de $3$ modulo $7$.`,
      difficulty: 1,
      skills: ["Congruences"],
    },
    {
      title: "Reste d'une puissance de 3",
      prompt: r`Quel est le reste de $3^{2026}$ dans la division par $5$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4 },
      hint: r`$3^4 \equiv 1\ [5]$ et $2026 = 4 \times 506 + 2$.`,
      solution: r`$3^4 = 81 \equiv 1\ [5]$. Or $2026 = 4 \times 506 + 2$, donc $3^{2026} \equiv (3^4)^{506} \times 3^2 \equiv 1 \times 9 \equiv 4\ [5]$. Le reste est $4$.`,
      difficulty: 3,
      skills: ["Congruences", "Puissances"],
    },
  ],
});

const ch4 = makeChapter("expertes", {
  id: "exp-arithmetique-bezout",
  number: 4,
  title: "PGCD, Bézout, Gauss et nombres premiers",
  subtitle: "Équations diophantiennes et théorème de Fermat",
  theme: "Algèbre",
  trimester: 2,
  description:
    "Calculer un PGCD, utiliser les théorèmes de Bézout et de Gauss, résoudre des équations diophantiennes et appliquer le petit théorème de Fermat.",
  objectives: [
    "Calculer un PGCD avec l'algorithme d'Euclide",
    "Trouver une relation de Bézout et l'utiliser",
    "Appliquer le théorème de Gauss",
    "Résoudre une équation diophantienne du type ax + by = c",
  ],
  course: [
    {
      title: "1. PGCD et algorithme d'Euclide",
      body: r`
Le **PGCD** de $a$ et $b$ est le plus grand diviseur commun à $a$ et $b$. L'**algorithme d'Euclide** repose sur : $\operatorname{PGCD}(a,b) = \operatorname{PGCD}(b,r)$ où $r$ est le reste de la division euclidienne de $a$ par $b$. On s'arrête au dernier reste non nul.

Deux entiers sont **premiers entre eux** si leur PGCD vaut $1$. Pour $a,b > 0$ : $\operatorname{PGCD}(a,b) \times \operatorname{PPCM}(a,b) = ab$.

**Exemple.** $\operatorname{PGCD}(154, 33)$ : $154 = 4 \times 33 + 22$, $33 = 1 \times 22 + 11$, $22 = 2 \times 11 + 0$. Donc $\operatorname{PGCD}(154,33) = 11$.
`,
    },
    {
      title: "2. Théorèmes de Bézout et de Gauss",
      body: r`
**Théorème de Bézout.** Deux entiers $a$ et $b$ sont premiers entre eux si et seulement s'il existe des entiers $u$ et $v$ tels que
$$au + bv = 1.$$
Plus généralement, l'équation $ax+by = c$ admet des solutions entières si et seulement si $\operatorname{PGCD}(a,b) \mid c$.

**Théorème de Gauss.** Si $a \mid bc$ et si $\operatorname{PGCD}(a,b) = 1$, alors $a \mid c$.

**Conséquence.** Si $a$ et $b$ sont premiers entre eux et si $a \mid c$ et $b \mid c$, alors $ab \mid c$.
`,
    },
    {
      title: "3. Nombres premiers et petit théorème de Fermat",
      body: r`
Un entier $p \ge 2$ est **premier** s'il n'a que deux diviseurs : $1$ et $p$. Tout entier $n \ge 2$ se décompose en produit de facteurs premiers, de manière unique à l'ordre près. Il y a une infinité de nombres premiers (démonstration par l'absurde : si $p_1,\dots,p_k$ étaient tous les nombres premiers, $p_1\cdots p_k + 1$ serait divisible par un nombre premier différent de tous les $p_i$).

**Petit théorème de Fermat.** Si $p$ est premier et si $p \nmid a$, alors
$$a^{p-1} \equiv 1\ [p].$$
De façon équivalente, pour tout entier $a$ : $a^p \equiv a\ [p]$.

**Exemple.** $p = 7$ et $a = 3$ : $3^6 \equiv 1\ [7]$ ; en effet $3^6 = 729 = 104 \times 7 + 1$.
`,
    },
  ],
  methods: [
    {
      title: "Trouver une relation de Bézout",
      body: r`
On remonte l'algorithme d'Euclide : on part du dernier reste non nul et on le remplace successivement par les restes précédents, jusqu'à exprimer $1$ (ou le PGCD) comme combinaison entière de $a$ et $b$.

**Exemple.** $33 = 154 - 4 \times 33 = 154 - 4 \times 33 - 0$... Pour $154$ et $33$ : $11 = 33 - 1 \times 22 = 33 - (154 - 4 \times 33) = 5 \times 33 - 154$. Donc $154 \times (-1) + 33 \times 5 = 11$.
`,
    },
    {
      title: "Résoudre ax + by = c",
      body: r`
1. Vérifier que $\operatorname{PGCD}(a,b) \mid c$ ; sinon, pas de solution.
2. Trouver une solution particulière $(x_0,y_0)$ (par Bézout ou en observant).
3. Si $(x_1,y_1)$ est une autre solution, alors $a(x_1-x_0) = -b(y_1-y_0)$ ; avec Gauss, $x_1 = x_0 + b'k$, $y_1 = y_0 - a'k$ où $a' = a/d$, $b' = b/d$ et $d = \operatorname{PGCD}(a,b)$.
`,
    },
    {
      title: "Utiliser Fermat pour calculer un reste",
      body: r`
Modulo un nombre premier $p$, on remplace l'exposant $n$ par son reste modulo $p-1$ (si la base n'est pas divisible par $p$). Exemple : $2^{1000}$ modulo $7$ : $1000 \equiv 4\ [6]$ donc $2^{1000} \equiv 2^4 = 16 \equiv 2\ [7]$.
`,
    },
  ],
  exercises: [
    {
      title: "PGCD par Euclide",
      prompt: r`Quel est le PGCD de $154$ et $33$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 11 },
      hint: r`$154 = 4 \times 33 + 22$, puis $33 = 1 \times 22 + 11$.`,
      solution: r`$154 = 4 \times 33 + 22$, $33 = 1 \times 22 + 11$, $22 = 2 \times 11 + 0$. Le dernier reste non nul est $11$, donc $\operatorname{PGCD}(154,33) = 11$.`,
      difficulty: 1,
      skills: ["Algorithme d'Euclide"],
    },
    {
      title: "Relation de Bézout",
      prompt: r`Quel est le plus petit entier $u$ qui vérifie $33u \equiv 11\ [154]$ avec $0 < u < 154$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: r`Écris $11 = 33 - 22$, puis remplace $22 = 154 - 4 \times 33$.`,
      solution: r`$11 = 33 - 22 = 33 - (154 - 4 \times 33) = 5 \times 33 - 154$. Donc $33 \times 5 \equiv 11\ [154]$. En divisant la congruence par $11$, on obtient $3u \equiv 1\ [14]$, soit $u \equiv 5\ [14]$ : les solutions dans $]0\,;\,154[$ sont $5, 19, 33, \dots, 145$, et la plus petite est $u = 5$.`,
      difficulty: 2,
      skills: ["Bézout"],
    },
    {
      title: "Inverse modulo 26",
      prompt: r`Quel entier $u$ compris entre $0$ et $25$ vérifie $7u \equiv 1\ [26]$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 15 },
      hint: r`$26 = 3 \times 7 + 5$, $7 = 1 \times 5 + 2$, $5 = 2 \times 2 + 1$ : remonte.`,
      solution: r`$1 = 5 - 2 \times 2 = 5 - 2(7-5) = 3 \times 5 - 2 \times 7 = 3(26 - 3 \times 7) - 2 \times 7 = 3 \times 26 - 11 \times 7$. Donc $7 \times (-11) \equiv 1\ [26]$, soit $7 \times 15 \equiv 1\ [26]$ car $-11 \equiv 15\ [26]$. Ainsi $u = 15$.`,
      difficulty: 2,
      skills: ["Bézout", "Congruences"],
    },
    {
      title: "Équation diophantienne",
      prompt: r`L'équation $5x + 3y = 1$ admet-elle des solutions entières ?`,
      type: "qcm",
      options: [
        r`Non, car 5 et 3 ne sont pas premiers entre eux.`,
        r`Oui, par exemple $x = -1$, $y = 2$.`,
        r`Oui, par exemple $x = 1$, $y = 2$.`,
        r`Oui, mais seulement avec $x = y$.`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: r`$5 \times (-1) + 3 \times 2 = -5 + 6 = 1$.`,
      solution: r`$\operatorname{PGCD}(5,3) = 1$, et $5 \times (-1) + 3 \times 2 = 1$ : le couple $(-1;2)$ est une solution particulière. Toutes les solutions sont $x = -1 + 3k$, $y = 2 - 5k$ ($k \in \mathbb{Z}$).`,
      difficulty: 2,
      skills: ["Diophantienne"],
    },
    {
      title: "Petit théorème de Fermat",
      prompt: r`Quel est le reste de $3^{1000}$ dans la division par $7$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4 },
      hint: r`$3^6 \equiv 1\ [7]$ et $1000 = 6 \times 166 + 4$.`,
      solution: r`$7$ est premier et $7 \nmid 3$, donc $3^6 \equiv 1\ [7]$. Or $1000 = 6 \times 166 + 4$, donc $3^{1000} \equiv (3^6)^{166} \times 3^4 \equiv 81 \equiv 4\ [7]$.`,
      difficulty: 3,
      skills: ["Fermat", "Congruences"],
    },
    {
      title: "Théorème de Gauss",
      prompt: r`Si $a \mid bc$ et $\operatorname{PGCD}(a,b) = 1$, que peut-on conclure ?`,
      type: "qcm",
      options: [r`$a \mid c$`, r`$c \mid a$`, r`$b \mid c$`, r`$a \mid b$`],
      answer: { type: "qcm", correct: [0] },
      hint: "C'est l'énoncé du théorème de Gauss.",
      solution: r`C'est exactement le théorème de Gauss : si $a \mid bc$ et $\operatorname{PGCD}(a,b) = 1$, alors $a \mid c$.`,
      difficulty: 1,
      skills: ["Gauss"],
    },
  ],
});

const ch5 = makeChapter("expertes", {
  id: "exp-matrices",
  number: 5,
  title: "Matrices et suites",
  subtitle: "Calcul matriciel, puissances et systèmes récurrents",
  theme: "Algèbre",
  trimester: 3,
  description:
    "Calculer avec les matrices, inverser une matrice 2 × 2, calculer des puissances et modéliser des suites ou des graphes avec des matrices.",
  objectives: [
    "Additionner et multiplier des matrices",
    "Calculer l'inverse d'une matrice 2 × 2 inversible",
    "Calculer les puissances d'une matrice et les utiliser pour étudier une suite",
    "Associer une matrice à un graphe et dénombrer les chemins",
  ],
  course: [
    {
      title: "1. Opérations sur les matrices",
      body: r`
Une **matrice** $A = (a_{ij})$ de taille $n \times p$ est un tableau de nombres à $n$ lignes et $p$ colonnes. L'addition se fait terme à terme, et le produit par un réel aussi.

**Produit matriciel.** Si $A$ est de taille $n \times p$ et $B$ de taille $p \times m$, le produit $AB$ est la matrice $n \times m$ de terme général :
$$(AB)_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj}.$$
Le produit matriciel n'est pas commutatif : en général $AB \ne BA$. La matrice identité $I = \begin{pmatrix}1&0\\0&1\end{pmatrix}$ vérifie $AI = IA = A$.

**Exemple.** $\begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}3&1\\2&1\end{pmatrix} = \begin{pmatrix}1\times3+2\times2 & 1\times1+2\times1\\0\times3+1\times2 & 0\times1+1\times1\end{pmatrix} = \begin{pmatrix}7&3\\2&1\end{pmatrix}$.
`,
    },
    {
      title: "2. Inverse et puissances",
      body: r`
Une matrice carrée $A$ est **inversible** s'il existe une matrice $A^{-1}$ telle que $AA^{-1} = A^{-1}A = I$. Pour $A = \begin{pmatrix}a&b\\c&d\end{pmatrix}$, le déterminant est $\det A = ad-bc$ : $A$ est inversible si et seulement si $ad-bc \ne 0$, et alors
$$A^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$
**Puissances.** $A^n$ se calcule par récurrence ; on peut aussi diagonaliser ou décomposer $A = I + B$ avec $B^2 = 0$ ou $B^3 = 0$, puis utiliser la formule du binôme (car $I$ et $B$ commutent).

**Exemple.** Pour $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$, on a $A = I + B$ avec $B = \begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $B^2 = 0$, donc $A^n = I + nB = \begin{pmatrix}1&n\\0&1\end{pmatrix}$.
`,
    },
    {
      title: "3. Suites et graphes",
      body: r`
**Suites récurrentes.** Si $U_n = \begin{pmatrix}u_n\\v_n\end{pmatrix}$ et $U_{n+1} = AU_n$, alors $U_n = A^n U_0$. On calcule $A^n$ (souvent en conjecturant une formule et en la démontrant par récurrence).

**Graphes.** La **matrice d'adjacence** $M$ d'un graphe orienté a pour terme $m_{ij}$ le nombre d'arêtes allant du sommet $i$ vers le sommet $j$. Le terme $(M^n)_{ij}$ donne le nombre de chemins de longueur $n$ allant de $i$ vers $j$.

**Exemple.** Un graphe à deux sommets avec une arête dans chaque sens a pour matrice $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ; ses puissances $M^{2k} = I$ et $M^{2k+1} = M$.
`,
    },
  ],
  methods: [
    {
      title: "Calculer l'inverse d'une matrice 2 × 2",
      body: r`
1. Calculer $\det A = ad-bc$.
2. Si $\det A = 0$, $A$ n'est pas inversible.
3. Sinon, échanger $a$ et $d$, changer les signes de $b$ et $c$, puis diviser par $ad-bc$.
`,
    },
    {
      title: "Conjecturer puis démontrer A^n",
      body: r`
On calcule $A^2$, $A^3$ et on conjecture une formule pour $A^n$. On la démontre par récurrence : initialisation pour $n = 1$ (ou $0$), hérédité avec $A^{n+1} = A \times A^n$.
`,
    },
    {
      title: "Étudier une suite avec une matrice",
      body: r`
On écrit le système sous forme matricielle $U_{n+1} = AU_n$, on calcule $A^n$ puis $U_n = A^n U_0$. Le nombre de chemins d'un graphe se lit directement dans les puissances de la matrice d'adjacence.
`,
    },
  ],
  exercises: [
    {
      title: "Produit matriciel",
      prompt: r`Soit $A = \begin{pmatrix}1&2\\3&4\end{pmatrix}$ et $B = \begin{pmatrix}0&1\\1&0\end{pmatrix}$. Que vaut le coefficient $(AB)_{11}$ (ligne 1, colonne 1) ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: "Ligne 1 de A fois colonne 1 de B : 1 × 0 + 2 × 1.",
      solution: r`$(AB)_{11} = 1 \times 0 + 2 \times 1 = 2$. Plus complètement, $AB = \begin{pmatrix}2&1\\4&3\end{pmatrix}$.`,
      difficulty: 1,
      skills: ["Produit matriciel"],
    },
    {
      title: "Déterminant et inverse",
      prompt: r`La matrice $A = \begin{pmatrix}2&1\\5&3\end{pmatrix}$ a pour déterminant $1$, donc elle est inversible. Quelle est la somme des coefficients de $A^{-1}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -1 },
      hint: r`$A^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`,
      solution: r`$\det A = 2 \times 3 - 1 \times 5 = 1$, donc $A^{-1} = \begin{pmatrix}3&-1\\-5&2\end{pmatrix}$. La somme des coefficients vaut $3 - 1 - 5 + 2 = -1$. (Vérification : $A \times A^{-1} = I$.)`,
      difficulty: 2,
      skills: ["Inverse"],
    },
    {
      title: "Puissance d'une matrice",
      prompt: r`Soit $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$. Que vaut le coefficient $(A^{10})_{12}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 10 },
      hint: r`$A = I + B$ avec $B^2 = 0$, donc $A^n = I + nB$.`,
      solution: r`$A^{10} = \begin{pmatrix}1&10\\0&1\end{pmatrix}$, donc le coefficient $(A^{10})_{12}$ vaut $10$.`,
      difficulty: 2,
      skills: ["Puissances"],
    },
    {
      title: "Suite et matrice",
      prompt: r`Soit $(u_n)$ et $(v_n)$ définies par $u_0 = 1$, $v_0 = 1$ et $\begin{cases} u_{n+1} = u_n + v_n \\ v_{n+1} = v_n \end{cases}$. Exprimer $u_n$ en fonction de $n$.`,
      type: "expression",
      answer: { type: "expression", expected: "n+1", variable: "n" },
      hint: r`$v_n$ est constante égale à 1, donc $u_{n+1} = u_n + 1$.`,
      solution: r`$v_0 = 1$ et $v_{n+1} = v_n$ donnent $v_n = 1$ pour tout $n$. Alors $u_{n+1} = u_n + 1$ : la suite $(u_n)$ est arithmétique de raison $1$ et de premier terme $1$, donc $u_n = n+1$.`,
      difficulty: 2,
      skills: ["Suites", "Matrices"],
    },
    {
      title: "Nombre de chemins",
      prompt: r`Un graphe orienté a pour matrice d'adjacence $M = \begin{pmatrix}0&1\\1&1\end{pmatrix}$. Combien y a-t-il de chemins de longueur $3$ allant du sommet 1 au sommet 1 ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1 },
      hint: r`Calcule $M^3$ (ou compte les chemins de longueur 3 partant de 1 : $1\to2\to1\to2$, $1\to2\to2\to1$ et $1\to2\to2\to2$).`,
      solution: r`$M^2 = \begin{pmatrix}1&1\\1&2\end{pmatrix}$ et $M^3 = M^2 M = \begin{pmatrix}1&1\\1&2\end{pmatrix}\begin{pmatrix}0&1\\1&1\end{pmatrix} = \begin{pmatrix}1&2\\2&3\end{pmatrix}$. Le coefficient $(M^3)_{11} = 1 \times 0 + 1 \times 1 = 1$ : il y a $1$ chemin de longueur $3$ de $1$ vers $1$ (le chemin $1\to2\to2\to1$).`,
      difficulty: 3,
      skills: ["Graphes", "Puissances"],
    },
    {
      title: "Inversibilité",
      prompt: r`Pour quelle valeur de $t$ la matrice $\begin{pmatrix}2&t\\4&6\end{pmatrix}$ n'est-elle pas inversible ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3 },
      hint: r`$\det A = 12 - 4t$.`,
      solution: r`$\det A = 2 \times 6 - t \times 4 = 12 - 4t$. La matrice n'est pas inversible lorsque $\det A = 0$, soit $t = 3$.`,
      difficulty: 1,
      skills: ["Déterminant"],
    },
  ],
});

const ch6 = makeChapter("expertes", {
  id: "exp-graphes-markov",
  number: 6,
  title: "Graphes et chaînes de Markov",
  subtitle: "Graphes probabilistes et états stables",
  theme: "Probabilités",
  trimester: 3,
  description:
    "Modéliser une situation par un graphe, représenter une marche aléatoire par une matrice de transition et déterminer un état stable.",
  objectives: [
    "Décrire un graphe et calculer des nombres de chemins",
    "Associer une matrice de transition à un graphe probabiliste",
    "Calculer l'état probabiliste après n étapes",
    "Déterminer l'état stable d'une chaîne de Markov",
  ],
  course: [
    {
      title: "1. Graphes non orientés et orientés",
      body: r`
Un **graphe non orienté** est la donnée d'un ensemble de sommets et d'arêtes reliant deux sommets. Le **degré** d'un sommet est le nombre d'arêtes qui lui sont incidentes. Un graphe est **connexe** si deux sommets quelconques peuvent être reliés par une chaîne.

Un **graphe orienté** possède des arcs orientés. Sa **matrice d'adjacence** $M = (m_{ij})$ a pour terme $m_{ij}$ le nombre d'arcs allant du sommet $i$ vers le sommet $j$. Le nombre de chemins de longueur $n$ de $i$ vers $j$ est le coefficient $(M^n)_{ij}$.

**Exemple.** Le graphe complet à $3$ sommets (toutes les arêtes entre sommets distincts) a pour matrice d'adjacence $M = \begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$.
`,
    },
    {
      title: "2. Graphes probabilistes et matrices de transition",
      body: r`
Un **graphe probabiliste** est un graphe orienté pondéré, tel qu'en chaque sommet la somme des probabilités des arcs sortants vaut $1$. Un **état probabiliste** est une matrice ligne $P_n = (p_{n,1}\ p_{n,2}\ \dots\ p_{n,r})$ où $p_{n,i}$ est la probabilité d'être au sommet $i$ à l'étape $n$, avec $\sum p_{n,i} = 1$.

La **matrice de transition** $A$ est la matrice carrée dont le coefficient $a_{ij}$ est la probabilité d'aller du sommet $i$ au sommet $j$. Chaque ligne est de somme $1$, et :
$$P_{n+1} = P_n A, \qquad P_n = P_0 A^n.$$

**Exemple.** $A = \begin{pmatrix}0{,}8&0{,}2\\0{,}3&0{,}7\end{pmatrix}$ : depuis l'état $1$, on reste en $1$ avec probabilité $0{,}8$ ou on va en $2$ avec $0{,}2$.
`,
    },
    {
      title: "3. État stable",
      body: r`
Un état probabiliste $P = (p_1\ \dots\ p_r)$ est **stable** pour la matrice de transition $A$ si
$$PA = P \qquad \text{et} \qquad \sum_i p_i = 1.$$
Cela donne un système de $r$ équations (dont une est redondante : $r-1$ équations et la condition de somme $1$). Sous des hypothèses générales (matrice sans zéro sur une puissance), la suite $(P_n)$ converge vers cet état stable, indépendamment de l'état initial.

**Exemple.** Avec $A = \begin{pmatrix}0{,}8&0{,}2\\0{,}3&0{,}7\end{pmatrix}$ et $P = (p\ \ 1-p)$ : $0{,}8p + 0{,}3(1-p) = p \iff 0{,}1 = 0{,}5p \iff p = 0{,}2$. L'état stable est $(0{,}2\ \ 0{,}8)$.
`,
    },
  ],
  methods: [
    {
      title: "Lire une matrice de transition",
      body: r`
Le coefficient de la ligne $i$ et de la colonne $j$ est la probabilité d'aller de $i$ vers $j$. Pour écrire $A$ à partir d'un graphe, placer en ligne $i$ les probabilités des arcs partant du sommet $i$, dans l'ordre des colonnes $1,\dots,r$. Vérifier que chaque ligne somme à $1$.
`,
    },
    {
      title: "Calculer un état probabiliste",
      body: r`
Utiliser $P_{n+1} = P_n A$ de proche en proche, ou $P_n = P_0 A^n$ si on connaît $A^n$. Attention : il s'agit de matrices lignes multipliées à droite par $A$.
`,
    },
    {
      title: "Déterminer un état stable",
      body: r`
1. Écrire $P = (p\ \ 1-p)$ (pour $2$ états).
2. Traduire $PA = P$, ce qui donne une équation en $p$.
3. Résoudre et vérifier que $0 \le p \le 1$.
4. Conclure l'état stable.
`,
    },
  ],
  exercises: [
    {
      title: "Degrés d'un graphe",
      prompt: r`Dans un graphe non orienté, les degrés des $5$ sommets sont $3, 2, 2, 1, 2$. Combien ce graphe possède-t-il d'arêtes ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: "La somme des degrés vaut deux fois le nombre d'arêtes.",
      solution: r`La somme des degrés vaut $3+2+2+1+2 = 10$. Chaque arête est comptée deux fois, donc le nombre d'arêtes est $\frac{10}{2} = 5$.`,
      difficulty: 1,
      skills: ["Graphes"],
    },
    {
      title: "Matrice de transition",
      prompt: r`Un graphe probabiliste à deux états a pour matrice de transition $A = \begin{pmatrix}0{,}9&0{,}1\\0{,}4&0{,}6\end{pmatrix}$. Que vaut le coefficient ligne 2, colonne 1 ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.4, tolerance: 0.001 },
      hint: "C'est la probabilité d'aller de l'état 2 vers l'état 1.",
      solution: r`Le coefficient $a_{21}$ vaut $0{,}4$ : depuis l'état $2$, on passe à l'état $1$ avec probabilité $0{,}4$. On vérifie que la ligne 2 somme à $0{,}4+0{,}6 = 1$.`,
      difficulty: 1,
      skills: ["Matrice de transition"],
    },
    {
      title: "Évolution d'un état probabiliste",
      prompt: r`$P_0 = (0{,}5\ \ 0{,}5)$ et $A = \begin{pmatrix}0{,}8&0{,}2\\0{,}4&0{,}6\end{pmatrix}$. Que vaut $P_1 = P_0 A$ ?`,
      type: "qcm",
      options: [r`$(0{,}6\ \ 0{,}4)$`, r`$(0{,}4\ \ 0{,}6)$`, r`$(0{,}8\ \ 0{,}2)$`, r`$(0{,}5\ \ 0{,}5)$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Multiplie la matrice ligne par la matrice A.",
      solution: r`$P_1 = (0{,}5 \times 0{,}8 + 0{,}5 \times 0{,}4\ \ ;\ \ 0{,}5 \times 0{,}2 + 0{,}5 \times 0{,}6) = (0{,}6\ \ 0{,}4)$.`,
      difficulty: 2,
      skills: ["État probabiliste"],
    },
    {
      title: "État stable",
      prompt: r`$A = \begin{pmatrix}0{,}9&0{,}1\\0{,}4&0{,}6\end{pmatrix}$. Quel est l'état stable $(p\ \ 1-p)$ ?`,
      type: "qcm",
      options: [r`$(0{,}8\ \ 0{,}2)$`, r`$(0{,}2\ \ 0{,}8)$`, r`$(0{,}9\ \ 0{,}1)$`, r`$(0{,}4\ \ 0{,}6)$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$0{,}9p + 0{,}4(1-p) = p$.`,
      solution: r`$p = 0{,}9p + 0{,}4(1-p) \iff p = 0{,}9p + 0{,}4 - 0{,}4p \iff 0{,}5p = 0{,}4 \iff p = 0{,}8$. L'état stable est $(0{,}8\ \ 0{,}2)$.`,
      difficulty: 2,
      skills: ["État stable"],
    },
    {
      title: "Puissance d'une matrice stochastique",
      prompt: r`$A = \begin{pmatrix}0&1\\1&0\end{pmatrix}$. Que vaut $A^3$ ?`,
      type: "qcm",
      options: [r`$I$`, r`$A$`, r`$A^2$`, r`$0$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`$A^2 = I$, donc $A^3 = A^2 \times A$.`,
      solution: r`$A^2 = \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix} = I$, donc $A^3 = A^2 \times A = A$.`,
      difficulty: 1,
      skills: ["Puissances"],
    },
    {
      title: "Marche aléatoire",
      prompt: r`Un mobile se déplace sur deux positions $1$ et $2$. Depuis $1$, il reste en $1$ avec probabilité $0{,}6$ et va en $2$ sinon. Depuis $2$, il reste en $2$ avec probabilité $0{,}8$ et va en $1$ sinon. Il part de $1$. Quelle est la probabilité qu'il soit en $2$ après une étape ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.4, tolerance: 0.001 },
      hint: "Il part de l'état 1 : la probabilité est le coefficient (1,2) de la matrice de transition.",
      solution: r`$A = \begin{pmatrix}0{,}6&0{,}4\\0{,}2&0{,}8\end{pmatrix}$ et $P_0 = (1\ \ 0)$, donc $P_1 = (0{,}6\ \ 0{,}4)$. La probabilité d'être en $2$ après une étape est $0{,}4$.`,
      difficulty: 2,
      skills: ["Marche aléatoire"],
    },
  ],
});

const expertesBanque = { ...banqueExpertes1, ...banqueExpertes2, ...banqueExpertes3 };
const coursExpertes = { ...coursExpertes1, ...coursExpertes2, ...coursExpertes3 };

export const expertesChapters: Chapter[] = [ch1, ch2, ch3, ch4, ch5, ch6].map((chapter) =>
  enrichChapter(
    extendChapter(chapter, [
      ...(expertesExtras[chapter.id] ?? []),
      ...(grandsLyceesExpertes[chapter.id] ?? []),
      ...(expertesBanque[chapter.id] ?? []),
    ]),
    coursExpertes[chapter.id],
  ),
);
