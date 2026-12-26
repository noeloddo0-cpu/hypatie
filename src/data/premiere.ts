import { enrichChapter, extendChapter, makeChapter, type Chapter } from "./types";
import { coursPremiere1 } from "./cours-premiere-1";
import { coursPremiere2 } from "./cours-premiere-2";
import { coursPremiere3 } from "./cours-premiere-3";
import { coursPremiere4 } from "./cours-premiere-4";
import { premiereExtrasA } from "./premiere-extras-a";
import { premiereExtrasB } from "./premiere-extras-b";
import { grandsLyceesPremiereA } from "./grands-lycees-premiere-a";
import { grandsLyceesPremiereB } from "./grands-lycees-premiere-b";
import { banquePremiere1 } from "./banque-premiere-1";
import { banquePremiere2 } from "./banque-premiere-2";
import { banquePremiere3 } from "./banque-premiere-3";
import { banquePremiere4 } from "./banque-premiere-4";

const r = String.raw;

const ch1 = makeChapter("premiere", {
  id: "1re-second-degre",
  number: 1,
  title: "Second degré : trinômes et paraboles",
  subtitle: "Forme canonique, discriminant et signe",
  theme: "Algèbre",
  trimester: 1,
  description:
    "Passer d'une expression développée à la forme canonique, résoudre toute équation du second degré et étudier le signe d'un trinôme.",
  objectives: [
    "Mettre un trinôme sous forme canonique",
    "Résoudre une équation du second degré avec le discriminant",
    "Factoriser un trinôme lorsque c'est possible",
    "Étudier le signe d'un trinôme et résoudre une inéquation",
  ],
  course: [
    {
      title: "1. Forme canonique",
      body: r`
Une fonction polynôme du second degré s'écrit $f(x) = ax^2 + bx + c$ avec $a \ne 0$. En factorisant par $a$ et en complétant le carré, on obtient la **forme canonique** :
$$f(x) = a(x-\alpha)^2 + \beta, \qquad \alpha = -\frac{b}{2a}, \qquad \beta = f(\alpha).$$
Cette écriture montre que la courbe est une **parabole** de sommet $S(\alpha;\beta)$ : elle est tournée vers le haut si $a>0$, vers le bas si $a<0$, et elle admet un axe de symétrie vertical d'équation $x = \alpha$.

**Exemple.** $f(x) = 2x^2 - 8x + 5 = 2(x-2)^2 - 3$. Le sommet est $S(2;-3)$ et le minimum de $f$ vaut $-3$, atteint en $x = 2$.
`,
    },
    {
      title: "2. Discriminant et résolution",
      body: r`
Pour $ax^2+bx+c = 0$ ($a\ne 0$), on pose le **discriminant** $\Delta = b^2 - 4ac$. Alors :
- si $\Delta > 0$, l'équation a deux solutions réelles distinctes $x_1 = \frac{-b-\sqrt\Delta}{2a}$ et $x_2 = \frac{-b+\sqrt\Delta}{2a}$ ;
- si $\Delta = 0$, une solution double $x_0 = -\frac{b}{2a}$ ;
- si $\Delta < 0$, aucune solution réelle.

De plus, $ax^2+bx+c = a(x-x_1)(x-x_2)$ lorsque $\Delta \ge 0$. La somme et le produit des racines vérifient $x_1+x_2 = -\frac ba$ et $x_1x_2 = \frac ca$.

**Exemple.** $2x^2 - 5x + 2$ : $\Delta = 25 - 16 = 9$, donc $x_1 = \frac{5-3}{4} = \frac12$ et $x_2 = 2$. Ainsi $2x^2-5x+2 = 2\left(x-\frac12\right)(x-2)$.
`,
    },
    {
      title: "3. Signe d'un trinôme",
      body: r`
Le signe de $f(x) = ax^2+bx+c$ ne change qu'aux racines :
- si $\Delta < 0$, $f(x)$ garde le signe de $a$ pour tout réel $x$ ;
- si $\Delta = 0$, $f(x)$ garde le signe de $a$, sauf en $x_0$ où il s'annule ;
- si $\Delta > 0$, $f(x)$ est du signe de $a$ à l'extérieur des racines et du signe opposé entre les racines.

> **Astuce.** « Signe de $a$ à l'extérieur, signe contraire à l'intérieur. » Pour résoudre $ax^2+bx+c \ge 0$, on dresse le tableau de signes puis on lit les intervalles correspondants.

**Exemple.** $x^2 - x - 6 = (x-3)(x+2)$ est positif sur $]-\infty;-2] \cup [3;+\infty[$ et négatif sur $[-2;3]$.
`,
    },
  ],
  methods: [
    {
      title: "Mettre sous forme canonique",
      body: r`
1. Factoriser par $a$ : $a\left(x^2 + \frac ba x + \frac ca\right)$.
2. Reconnaître le début de $\left(x + \frac{b}{2a}\right)^2$.
3. Ajuster le terme constant pour retrouver l'expression.

**Exemple.** $x^2 + 3x - 1 = \left(x+\frac32\right)^2 - \frac94 - 1 = \left(x+\frac32\right)^2 - \frac{13}{4}$.
`,
    },
    {
      title: "Résoudre une inéquation du second degré",
      body: r`
1. Tout ramener dans un même membre : $ax^2+bx+c \le 0$.
2. Calculer $\Delta$ et les racines éventuelles.
3. Dresser le tableau de signes en utilisant la règle du signe de $a$.
4. Conclure par une réunion d'intervalles, en respectant les inégalités strictes ou larges.
`,
    },
    {
      title: "Choisir entre forme canonique et discriminant",
      body: r`
- Pour un extremum ou une résolution graphique : la forme canonique est la plus rapide.
- Pour résoudre une équation ou étudier un signe : le discriminant est systématique.
- Si une racine évidente apparaît (souvent $1$, $-1$, $2$...), on peut factoriser directement puis utiliser $x_1x_2 = \frac ca$ pour trouver l'autre racine.
`,
    },
  ],
  exercises: [
    {
      title: "Discriminant et racines",
      prompt: r`Résoudre $x^2 - 3x - 10 = 0$. Quelle est la plus grande solution ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: r`Calcule $\Delta = (-3)^2 - 4 \times 1 \times (-10)$.`,
      solution: r`$\Delta = 9 + 40 = 49 = 7^2$. Les solutions sont $x_1 = \frac{3-7}{2} = -2$ et $x_2 = \frac{3+7}{2} = 5$. La plus grande solution est $5$.`,
      difficulty: 1,
      skills: ["Discriminant"],
    },
    {
      title: "Forme canonique",
      prompt: r`Écrire $x^2 - 4x + 7$ sous la forme $(x-\alpha)^2 + \beta$. Que vaut $\alpha + \beta$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: r`$(x-2)^2 = x^2 - 4x + 4$.`,
      solution: r`$x^2 - 4x + 7 = (x-2)^2 - 4 + 7 = (x-2)^2 + 3$. Donc $\alpha = 2$, $\beta = 3$ et $\alpha+\beta = 5$.`,
      difficulty: 1,
      skills: ["Forme canonique"],
    },
    {
      title: "Signe d'un trinôme",
      prompt: r`Quel est l'ensemble des solutions de $x^2 - x - 6 \le 0$ ?`,
      type: "qcm",
      options: [
        r`$[-2\,;\,3]$`,
        r`$]-\infty\,;\,-2] \cup [3\,;\,+\infty[$`,
        r`$[-3\,;\,2]$`,
        r`$]-\infty\,;\,-3] \cup [2\,;\,+\infty[$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "Les racines sont −2 et 3, et le coefficient de x² vaut 1 > 0.",
      solution: r`$x^2-x-6 = (x-3)(x+2)$. Comme $a = 1 > 0$, le trinôme est négatif entre ses racines : $S = [-2\,;\,3]$.`,
      difficulty: 1,
      skills: ["Signe du trinôme"],
    },
    {
      title: "Équation avec paramètre",
      prompt: r`Pour quelle valeur de $m$ l'équation $x^2 + mx + 9 = 0$ admet-elle une solution double ? (Donner la valeur positive de $m$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 6 },
      hint: r`Une solution double correspond à $\Delta = 0$.`,
      solution: r`$\Delta = m^2 - 36 = 0 \iff m = 6$ ou $m = -6$. La valeur positive est $m = 6$ (l'équation devient $(x+3)^2 = 0$).`,
      difficulty: 2,
      skills: ["Discriminant", "Paramètre"],
    },
    {
      title: "Racines et coefficients",
      prompt: r`Soit $f(x) = 2x^2 + 4x - 6$. Quelles sont les deux racines de $f$ ?`,
      type: "multi",
      options: [r`$1$`, r`$-3$`, r`$3$`, r`$-1$`, r`$\frac32$`],
      answer: { type: "multi", correct: [0, 1] },
      hint: "Teste les valeurs simples : f(1) et f(−3).",
      solution: r`$f(1) = 2+4-6 = 0$ et $f(-3) = 18-12-6 = 0$. Le produit des racines vaut $\frac ca = -3$, ce qui confirme $1 \times (-3) = -3$. Les racines sont $-3$ et $1$.`,
      difficulty: 2,
      skills: ["Racines", "Vérification"],
    },
    {
      title: "Factoriser",
      prompt: r`Factoriser $3x^2 - 7x + 2$.`,
      type: "expression",
      answer: { type: "expression", expected: "(x-2)(3x-1)", variable: "x" },
      hint: r`Cherche une racine évidente ($x = 2$), puis utilise le produit des racines.`,
      solution: r`$f(2) = 12-14+2 = 0$, donc $2$ est racine. Le produit des racines vaut $\frac ca = \frac23$, donc l'autre racine est $\frac13$. Ainsi $3x^2-7x+2 = 3(x-2)\left(x-\frac13\right) = (x-2)(3x-1)$.`,
      difficulty: 2,
      skills: ["Factorisation"],
    },
    {
      title: "Problème de maximum",
      prompt: r`Un enclos rectangulaire adossé à un mur utilise $20$ m de grillage pour trois côtés. Quelle est l'aire maximale possible, en m² ?`,
      type: "numeric",
      answer: { type: "numeric", value: 50 },
      hint: "Si la largeur vaut x, la longueur vaut 20 − 2x. Étudie −2x² + 20x.",
      solution: r`Notons $x$ la largeur ; la longueur est $20-2x$ et l'aire $A(x) = x(20-2x) = -2x^2+20x$. Forme canonique : $A(x) = -2(x-5)^2 + 50$. L'aire maximale vaut donc $50$ m², atteinte pour $x = 5$ m.`,
      difficulty: 3,
      skills: ["Forme canonique", "Modélisation"],
    },
  ],
});

const ch2 = makeChapter("premiere", {
  id: "1re-suites",
  number: 2,
  title: "Suites numériques",
  subtitle: "Arithmétiques, géométriques et somme des termes",
  theme: "Analyse",
  trimester: 1,
  description:
    "Découvrir les suites, calculer leurs termes, reconnaître une suite arithmétique ou géométrique et additionner leurs termes.",
  objectives: [
    "Calculer un terme par formule explicite ou par récurrence",
    "Reconnaître et utiliser une suite arithmétique ou géométrique",
    "Calculer la somme des n premiers termes",
    "Modéliser une situation par une suite",
  ],
  course: [
    {
      title: "1. Généralités sur les suites",
      body: r`
Une **suite** $(u_n)$ est une fonction de $\mathbb{N}$ (ou d'une partie de $\mathbb{N}$) dans $\mathbb{R}$ : à chaque entier $n$, elle associe un réel $u_n$. On peut la définir :
- de façon **explicite** : $u_n = f(n)$, par exemple $u_n = 2n+1$ ;
- par **récurrence** : $u_{n+1} = g(u_n)$ et $u_0$ donné, par exemple $u_{n+1} = 2u_n + 1$.

Une suite est **croissante** si $u_{n+1} \ge u_n$ pour tout $n$, **décroissante** si $u_{n+1} \le u_n$. Pour étudier le sens de variation, on peut étudier le signe de $u_{n+1}-u_n$, comparer $u_{n+1}/u_n$ à $1$ (termes positifs) ou étudier la fonction $f$ telle que $u_n = f(n)$.
`,
    },
    {
      title: "2. Suites arithmétiques",
      body: r`
$(u_n)$ est **arithmétique** de raison $r$ si $u_{n+1} = u_n + r$ pour tout $n$. Alors :
$$u_n = u_0 + n\,r \qquad \text{et, plus généralement,} \qquad u_n = u_p + (n-p)r.$$
La différence entre deux termes consécutifs est constante, ce qui permet de reconnaître une suite arithmétique. La somme des $n+1$ premiers termes vaut :
$$u_0 + u_1 + \dots + u_n = \frac{(n+1)(u_0+u_n)}{2} = (\text{nombre de termes}) \times \frac{\text{premier} + \text{dernier}}{2}.$$

**Exemple.** $u_0 = 3$, $r = 2$ : $u_n = 3+2n$, $u_{10} = 23$ et $u_0+\dots+u_{10} = 11 \times \frac{3+23}{2} = 143$.
`,
    },
    {
      title: "3. Suites géométriques",
      body: r`
$(u_n)$ est **géométrique** de raison $q$ ($q \ne 0$) si $u_{n+1} = q\,u_n$. Alors :
$$u_n = u_0 \times q^n = u_p \times q^{n-p}.$$
Le quotient de deux termes consécutifs est constant (non nul). La somme des $n+1$ premiers termes vaut, pour $q \ne 1$ :
$$u_0 + u_1 + \dots + u_n = u_0 \times \frac{1-q^{n+1}}{1-q}.$$

**Exemple.** Une population de $1000$ habitants augmente de $5\%$ par an : $u_{n+1} = 1{,}05\,u_n$, donc $u_n = 1000 \times 1{,}05^n$ (géométrique de raison $1{,}05$). Attention : une hausse de $5\%$ correspond à une raison de $1{,}05$ et non $0{,}05$.
`,
    },
  ],
  methods: [
    {
      title: "Montrer qu'une suite est arithmétique ou géométrique",
      body: r`
- Pour une suite arithmétique, on calcule $u_{n+1}-u_n$ et on montre que le résultat est une constante indépendante de $n$.
- Pour une suite géométrique, on calcule $u_{n+1}/u_n$ (en vérifiant que $u_n \ne 0$) et on montre que le résultat est constant.
- Pour une suite définie par $u_n = f(n)$, on peut aussi repérer que $f(n) = an+b$ (arithmétique de raison $a$) ou $f(n) = c \times q^n$ (géométrique de raison $q$).
`,
    },
    {
      title: "Calculer une somme de termes",
      body: r`
1. Identifier le type de suite et le nombre de termes : de $p$ à $n$, il y a $n-p+1$ termes.
2. Arithmétique : $\text{nombre de termes} \times \frac{\text{premier}+\text{dernier}}{2}$.
3. Géométrique : premier terme $\times \frac{1-q^{\text{nombre de termes}}}{1-q}$.

**Exemple.** $1+2+\dots+100 = 100 \times \frac{101}{2} = 5050$.
`,
    },
    {
      title: "Étudier le sens de variation",
      body: r`
On calcule $u_{n+1}-u_n$ et on étudie son signe. Pour une suite géométrique $u_n = u_0 q^n$ avec $u_0 > 0$ : croissante si $q > 1$, décroissante si $0 < q < 1$, constante si $q = 1$. La présence d'un signe alterné ($q<0$) empêche la monotonie.
`,
    },
  ],
  exercises: [
    {
      title: "Terme d'une suite arithmétique",
      prompt: r`$(u_n)$ est arithmétique de premier terme $u_0 = 5$ et de raison $r = 3$. Que vaut $u_{12}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 41 },
      hint: r`$u_n = u_0 + nr$.`,
      solution: r`$u_{12} = u_0 + 12r = 5 + 12 \times 3 = 41$.`,
      difficulty: 1,
      skills: ["Suite arithmétique"],
    },
    {
      title: "Raison d'une suite géométrique",
      prompt: r`$(v_n)$ est géométrique, $v_0 = 2$ et $v_3 = 54$. Quelle est sa raison $q$ (positive) ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3 },
      hint: r`$v_3 = v_0 \times q^3$.`,
      solution: r`$v_3 = v_0 q^3$ donne $54 = 2q^3$, donc $q^3 = 27$ et $q = 3$.`,
      difficulty: 1,
      skills: ["Suite géométrique"],
    },
    {
      title: "Somme de termes",
      prompt: r`Calculer $1 + 3 + 5 + \dots + 99$, c'est-à-dire la somme des $50$ premiers nombres impairs positifs.`,
      type: "numeric",
      answer: { type: "numeric", value: 2500 },
      hint: "Suite arithmétique de raison 2, premier terme 1, dernier terme 99.",
      solution: r`C'est la somme de $50$ termes d'une suite arithmétique de premier terme $1$ et de dernier terme $99$ : $50 \times \frac{1+99}{2} = 50 \times 50 = 2500$.`,
      difficulty: 2,
      skills: ["Somme", "Suite arithmétique"],
    },
    {
      title: "Reconnaître une suite géométrique",
      prompt: r`Parmi ces suites, laquelle est géométrique ?`,
      type: "qcm",
      options: [r`$u_n = n^2$`, r`$u_n = 3 \times 2^n$`, r`$u_n = 2n+3$`, r`$u_n = \frac{1}{n+1}$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Cherche une forme c × q puissance n.",
      solution: r`$u_n = 3 \times 2^n$ : $\frac{u_{n+1}}{u_n} = \frac{3 \times 2^{n+1}}{3 \times 2^n} = 2$. C'est une suite géométrique de raison $2$. Les autres ne le sont pas.`,
      difficulty: 1,
      skills: ["Reconnaissance"],
    },
    {
      title: "Évolution en pourcentage",
      prompt: r`Un capital de $2000$ € est placé à intérêts composés au taux annuel de $4\%$. Quelle est sa valeur, en euros, après $2$ ans ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2163.2, tolerance: 0.01 },
      hint: r`Chaque année le capital est multiplié par $1{,}04$.`,
      solution: r`$C_n = 2000 \times 1{,}04^n$. Donc $C_2 = 2000 \times 1{,}04^2 = 2000 \times 1{,}0816 = 2163{,}20$ €.`,
      difficulty: 2,
      skills: ["Modélisation", "Suite géométrique"],
    },
    {
      title: "Somme géométrique",
      prompt: r`Calculer $1 + 2 + 4 + 8 + \dots + 2^{10}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 2047 },
      hint: r`$11$ termes, premier terme $1$, raison $2$.`,
      solution: r`C'est la somme de $11$ termes d'une suite géométrique de premier terme $1$ et de raison $2$ : $\frac{1-2^{11}}{1-2} = 2^{11}-1 = 2048-1 = 2047$.`,
      difficulty: 2,
      skills: ["Somme", "Suite géométrique"],
    },
    {
      title: "Sens de variation",
      prompt: r`Pour $u_n = \frac{1}{2^n}$ ($n \ge 0$), comment varie la suite ?`,
      type: "qcm",
      options: ["Elle est croissante.", "Elle est décroissante.", "Elle est constante.", "Elle n'est pas monotone."],
      answer: { type: "qcm", correct: [1] },
      hint: r`$u_{n+1}-u_n = \frac{1}{2^{n+1}} - \frac{1}{2^n}$.`,
      solution: r`$u_{n+1}-u_n = \frac{1}{2^{n+1}} - \frac{2}{2^{n+1}} = -\frac{1}{2^{n+1}} < 0$. La suite est strictement décroissante.`,
      difficulty: 2,
      skills: ["Variations"],
    },
  ],
});

const ch3 = makeChapter("premiere", {
  id: "1re-derivation",
  number: 3,
  title: "Dérivation et tangentes",
  subtitle: "Nombre dérivé, fonction dérivée et règles de calcul",
  theme: "Analyse",
  trimester: 1,
  description:
    "Comprendre la dérivée comme coefficient directeur de la tangente, calculer des dérivées et tracer la tangente à une courbe.",
  objectives: [
    "Interpréter le nombre dérivé comme un coefficient directeur",
    "Déterminer l'équation d'une tangente",
    "Calculer la dérivée d'une somme, d'un produit, d'un quotient",
    "Dériver une fonction polynôme et une fonction rationnelle simple",
  ],
  course: [
    {
      title: "1. Nombre dérivé et tangente",
      body: r`
Soit $f$ définie sur un intervalle $I$ et $a \in I$. Le **taux d'accroissement** entre $a$ et $a+h$ est $\frac{f(a+h)-f(a)}{h}$. Si ce quotient tend vers un nombre fini $L$ quand $h$ tend vers $0$, on dit que $f$ est **dérivable en $a$** et on note $f'(a) = L$.

Graphiquement, $f'(a)$ est le **coefficient directeur de la tangente** à la courbe au point d'abscisse $a$. L'équation de cette tangente est :
$$y = f'(a)(x-a) + f(a).$$

**Exemple.** $f(x) = x^2$ : $f'(2) = 4$, donc la tangente en $A(2;4)$ a pour équation $y = 4(x-2)+4 = 4x-4$.
`,
    },
    {
      title: "2. Fonction dérivée et règles de calcul",
      body: r`
La fonction $f'$ qui à $x$ associe $f'(x)$ est la **fonction dérivée** de $f$. Dérivées de référence et opérations :
$$(x^n)' = n x^{n-1}\ (n \ge 1), \qquad \left(\frac1x\right)' = -\frac{1}{x^2}, \qquad (\sqrt x)' = \frac{1}{2\sqrt x}\ (x>0).$$
Pour $u,v$ dérivables et $k \in \mathbb{R}$ :
$$(ku)' = ku', \qquad (u+v)' = u'+v', \qquad (uv)' = u'v+uv', \qquad \left(\frac uv\right)' = \frac{u'v-uv'}{v^2}.$$

**Exemple.** $f(x) = (x^2+1)(x-3)$ : $f'(x) = 2x(x-3) + (x^2+1)\times 1 = 3x^2 - 6x + 1$. On peut vérifier en développant d'abord : $f(x) = x^3-3x^2+x-3$, de dérivée $3x^2-6x+1$.
`,
    },
    {
      title: "3. Lien dérivée – variations",
      body: r`
Si $f$ est dérivable sur $I$ :
- $f$ est croissante sur $I$ si et seulement si $f'(x) \ge 0$ pour tout $x \in I$ ;
- $f$ est décroissante sur $I$ si et seulement si $f'(x) \le 0$ pour tout $x \in I$ ;
- si $f'$ s'annule en changeant de signe en $a$, alors $f$ admet un extremum local en $a$.

**Exemple.** $f(x) = x^3 - 3x$ a pour dérivée $f'(x) = 3x^2-3 = 3(x-1)(x+1)$. Le tableau de signes montre que $f$ est croissante sur $]-\infty;-1]$, décroissante sur $[-1;1]$ et croissante sur $[1;+\infty[$ : maximum local $f(-1) = 2$, minimum local $f(1) = -2$.
`,
    },
  ],
  methods: [
    {
      title: "Équation d'une tangente",
      body: r`
1. Calculer $f(a)$.
2. Calculer $f'(x)$ puis $f'(a)$.
3. Écrire $y = f'(a)(x-a)+f(a)$ et développer si on le souhaite.
`,
    },
    {
      title: "Dériver un produit ou un quotient",
      body: r`
On nomme clairement $u$ et $v$, on calcule $u'$ et $v'$, puis on applique la formule. Pour un quotient, le signe de $f'$ se déduit du signe de $u'v-uv'$ (le dénominateur $v^2$ étant toujours strictement positif là où il est défini).
`,
    },
    {
      title: "Dresser un tableau de variations",
      body: r`
1. Déterminer l'ensemble de définition et de dérivabilité.
2. Calculer $f'(x)$ et factoriser.
3. Étudier le signe de $f'(x)$.
4. En déduire les variations et les valeurs remarquables.
`,
    },
  ],
  exercises: [
    {
      title: "Dérivée d'un polynôme",
      prompt: r`Quelle est la dérivée de $f(x) = 3x^3 - 2x^2 + 5$ ?`,
      type: "expression",
      answer: { type: "expression", expected: "9x^2-4x", variable: "x" },
      hint: "Dérive terme à terme : la dérivée d'une constante est nulle.",
      solution: r`$f'(x) = 3 \times 3x^2 - 2 \times 2x + 0 = 9x^2 - 4x$.`,
      difficulty: 1,
      skills: ["Règles de dérivation"],
    },
    {
      title: "Nombre dérivé et tangente",
      prompt: r`Soit $f(x) = x^2 - 3x$. Quelle est l'ordonnée à l'origine de la tangente à la courbe au point d'abscisse $2$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -4 },
      hint: r`Calcule $f(2)$ et $f'(2)$, puis $y = f'(2)(x-2)+f(2)$.`,
      solution: r`$f(2) = 4-6 = -2$ et $f'(x) = 2x-3$ donc $f'(2) = 1$. La tangente est $y = 1(x-2) - 2 = x-4$ : l'ordonnée à l'origine vaut $-4$.`,
      difficulty: 2,
      skills: ["Tangente"],
    },
    {
      title: "Dérivée d'un produit",
      prompt: r`Soit $f(x) = x(2x-1)^2$. Calculer $f'(1)$.`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: "Développe d'abord : (2x − 1)² = 4x² − 4x + 1.",
      solution: r`$f(x) = x(4x^2-4x+1) = 4x^3-4x^2+x$, donc $f'(x) = 12x^2-8x+1$ et $f'(1) = 12-8+1 = 5$.`,
      difficulty: 2,
      skills: ["Développement", "Dérivation"],
    },
    {
      title: "Dérivée d'un quotient",
      prompt: r`Soit $f(x) = \frac{2x+1}{x-1}$ définie sur $\mathbb{R} \setminus \{1\}$. Quelle est l'expression de $f'(x)$ ?`,
      type: "qcm",
      options: [r`$\frac{3}{(x-1)^2}$`, r`$\frac{-3}{(x-1)^2}$`, r`$\frac{2}{(x-1)^2}$`, r`$\frac{1}{(x-1)^2}$`],
      answer: { type: "qcm", correct: [1] },
      hint: "u = 2x + 1, v = x − 1 : applique (u′v − uv′)/v².",
      solution: r`$u' = 2$, $v' = 1$, donc $f'(x) = \frac{2(x-1) - (2x+1) \times 1}{(x-1)^2} = \frac{-3}{(x-1)^2}$. La fonction est strictement décroissante sur chaque intervalle de son domaine.`,
      difficulty: 3,
      skills: ["Quotient"],
    },
    {
      title: "Signe de la dérivée",
      prompt: r`Soit $f(x) = x^2 - 4x + 1$ définie sur $\mathbb{R}$. Sur quel intervalle $f$ est-elle croissante ?`,
      type: "qcm",
      options: [r`$]-\infty\,;\,2]$`, r`$[2\,;\,+\infty[$`, r`$\mathbb{R}$`, r`$[0\,;\,4]$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`$f'(x) = 2x-4$ : cherche son signe.`,
      solution: r`$f'(x) = 2x-4 \ge 0 \iff x \ge 2$. Donc $f$ est croissante sur $[2\,;\,+\infty[$ et décroissante sur $]-\infty\,;\,2]$.`,
      difficulty: 1,
      skills: ["Variations"],
    },
    {
      title: "Tangente parallèle à une droite",
      prompt: r`Soit $f(x) = x^3 - 3x$. En quel point (abscisse positive) la tangente à la courbe est-elle parallèle à la droite $y = 9x + 1$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: "Deux droites sont parallèles si elles ont le même coefficient directeur : résous f′(x) = 9.",
      solution: r`$f'(x) = 3x^2-3$. On résout $3x^2-3 = 9$, soit $x^2 = 4$, donc $x = 2$ ou $x = -2$. L'abscisse positive est $2$ ; le point est $(2;2)$.`,
      difficulty: 3,
      skills: ["Tangente", "Équations"],
    },
  ],
});

const ch4 = makeChapter("premiere", {
  id: "1re-etude-fonctions",
  number: 4,
  title: "Applications de la dérivation",
  subtitle: "Étudier une fonction et résoudre un problème d'optimisation",
  theme: "Analyse",
  trimester: 2,
  description:
    "Utiliser la dérivation pour étudier les variations d'une fonction, résoudre des inéquations et optimiser une grandeur.",
  objectives: [
    "Étudier les variations d'une fonction polynôme ou rationnelle",
    "Déterminer les extremums d'une fonction",
    "Résoudre un problème d'optimisation",
    "Utiliser le tableau de variations pour étudier un signe",
  ],
  course: [
    {
      title: "1. Méthode d'étude d'une fonction",
      body: r`
Pour étudier $f$ :
1. préciser son ensemble de définition ;
2. calculer $f'(x)$ et factoriser ;
3. déterminer le signe de $f'(x)$ ;
4. dresser le tableau de variations ;
5. utiliser ce tableau pour les extremums, le signe de $f$, ou la résolution d'équations.

**Exemple.** $f(x) = \frac{x^2+3}{x}$ sur $]0;+\infty[$ : $f'(x) = \frac{2x \times x - (x^2+3)}{x^2} = \frac{x^2-3}{x^2}$. Le signe est celui de $x^2-3$, donc $f$ décroît sur $]0;\sqrt3]$ puis croît sur $[\sqrt3;+\infty[$ ; minimum $f(\sqrt3) = 2\sqrt3$.
`,
    },
    {
      title: "2. Extremums et inégalités",
      body: r`
Le tableau de variations donne directement :
- le **minimum** et le **maximum** d'une fonction sur un intervalle ;
- le **signe** de $f(x)$ : si le maximum de $f$ sur $I$ est négatif, alors $f(x) < 0$ sur $I$ ;
- le nombre de solutions de l'équation $f(x) = k$ : une droite horizontale $y = k$ coupe la courbe autant de fois que $k$ est atteint par $f$.

> **Théorème des valeurs intermédiaires (admis).** Si $f$ est continue et strictement monotone sur $[a;b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet une unique solution dans $[a;b]$.
`,
    },
    {
      title: "3. Optimisation",
      body: r`
De nombreux problèmes reviennent à déterminer le maximum ou le minimum d'une grandeur $G(x)$ dépendant d'un paramètre $x$ :
1. choisir la variable $x$ et exprimer $G(x)$ en fonction de $x$ ;
2. déterminer l'intervalle des valeurs possibles de $x$ ;
3. calculer $G'(x)$, étudier son signe et dresser le tableau de variations ;
4. conclure : la valeur optimale est atteinte au point où la dérivée s'annule en changeant de signe.
`,
    },
  ],
  methods: [
    {
      title: "Étudier les variations d'une fonction rationnelle",
      body: r`
On dérive avec la formule du quotient, on réduit le numérateur, on factorise, puis on fait le signe du numérateur (le dénominateur est un carré, donc positif). Penser à la valeur interdite dans le tableau.
`,
    },
    {
      title: "Résoudre f(x) ≥ m",
      body: r`
1. Dresser le tableau de variations de $f$.
2. Repérer les valeurs de $x$ pour lesquelles $f(x) \ge m$ (souvent en résolvant $f(x) = m$ ou en lisant un extremum).
3. Conclure par un intervalle.

**Exemple.** Si le minimum de $f$ vaut $3$, alors $f(x) \ge 3$ pour tout $x$ du domaine.
`,
    },
    {
      title: "Problème d'optimisation",
      body: r`
Bien poser la variable et l'intervalle d'étude, exprimer la quantité à optimiser, puis utiliser la dérivée. Toujours vérifier que la valeur trouvée appartient à l'intervalle et calculer la grandeur demandée (aire, volume, coût...).
`,
    },
  ],
  exercises: [
    {
      title: "Variations d'un polynôme",
      prompt: r`Soit $f(x) = -x^3 + 3x^2 + 1$. Quelle est la valeur du minimum local de $f$ sur $\mathbb{R}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1 },
      hint: r`$f'(x) = -3x^2+6x = -3x(x-2)$.`,
      solution: r`$f'(x) = -3x^2+6x = -3x(x-2)$. Le signe de $f'$ est négatif sur $]-\infty;0[$, positif sur $]0;2[$, négatif sur $]2;+\infty[$. $f$ décroît puis croît puis décroît : le minimum local est $f(0) = 1$.`,
      difficulty: 2,
      skills: ["Variations", "Extremums"],
    },
    {
      title: "Dérivée d'une racine",
      prompt: r`Soit $f(x) = x\sqrt{x}$ définie sur $[0;+\infty[$. Pour $x>0$, que vaut $f'(x)$ ?`,
      type: "qcm",
      options: [r`$\sqrt x$`, r`$\frac{3\sqrt x}{2}$`, r`$\frac{\sqrt x}{2}$`, r`$\frac{3}{2\sqrt x}$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`Écris $f(x) = x^{3/2}$ ou utilise $(uv)'$ avec $u = x$, $v = \sqrt x$.`,
      solution: r`Avec $u = x$, $v = \sqrt x$ : $f'(x) = 1 \times \sqrt x + x \times \frac{1}{2\sqrt x} = \sqrt x + \frac{\sqrt x}{2} = \frac{3\sqrt x}{2}$.`,
      difficulty: 2,
      skills: ["Dérivation", "Racines"],
    },
    {
      title: "Inéquation et variations",
      prompt: r`Soit $f(x) = x^2 - 4x + 3$. Sur quel intervalle $f(x) \le 0$ ?`,
      type: "qcm",
      options: [r`$[1\,;\,3]$`, r`$]-\infty\,;\,1] \cup [3\,;\,+\infty[$`, r`$[-3\,;\,-1]$`, r`$[2\,;\,+\infty[$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Factorise : x² − 4x + 3 = (x − 1)(x − 3).",
      solution: r`$f(x) = (x-1)(x-3)$ et $a = 1 > 0$ : le trinôme est négatif entre ses racines, donc $f(x) \le 0$ sur $[1\,;\,3]$.`,
      difficulty: 1,
      skills: ["Inéquations"],
    },
    {
      title: "Maximum d'une fonction rationnelle",
      prompt: r`Pour $x > 0$, quel est le maximum de $f(x) = \frac{x}{x^2+1}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.5, tolerance: 0.001 },
      hint: r`$f'(x) = \frac{1-x^2}{(x^2+1)^2}$.`,
      solution: r`$f'(x) = \frac{(x^2+1) - x(2x)}{(x^2+1)^2} = \frac{1-x^2}{(x^2+1)^2}$. Sur $]0;+\infty[$, $f'$ est positif sur $]0;1[$, négatif sur $]1;+\infty[$ : maximum en $x = 1$, égal à $f(1) = \frac12$.`,
      difficulty: 3,
      skills: ["Quotient", "Extremums"],
    },
    {
      title: "Nombre de solutions",
      prompt: r`Soit $f(x) = x^3 - 3x + 1$. Combien l'équation $f(x) = 0$ admet-elle de solutions réelles ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3 },
      hint: "Étudie les variations : f est croissante sur ]−∞;−1], décroissante sur [−1;1], croissante sur [1;+∞[.",
      solution: r`$f'(x) = 3x^2-3 = 3(x-1)(x+1)$. $f(-1) = 3$ (maximum local) et $f(1) = -1$ (minimum local). Sur chacun des trois intervalles $]-\infty;-1]$, $[-1;1]$, $[1;+\infty[$, $f$ est monotone et change de signe une fois : il y a $3$ solutions.`,
      difficulty: 3,
      skills: ["Variations", "Équations"],
    },
    {
      title: "Optimisation d'un volume",
      prompt: r`Une boîte à base carrée de côté $x$ et de hauteur $h$ doit avoir un volume de $32$ cm³. Quelle valeur de $x$ minimise la surface totale $S(x) = x^2 + \frac{128}{x}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4 },
      hint: r`$S'(x) = 2x - \frac{128}{x^2}$.`,
      solution: r`$S'(x) = 2x - \frac{128}{x^2} = \frac{2(x^3-64)}{x^2}$. Sur $]0;+\infty[$, $S'$ s'annule en $x = 4$, est négatif avant et positif après : $S$ admet un minimum en $x = 4$ cm.`,
      difficulty: 3,
      skills: ["Optimisation"],
    },
  ],
});

const ch5 = makeChapter("premiere", {
  id: "1re-trigonometrie",
  number: 5,
  title: "Trigonométrie",
  subtitle: "Cercle trigonométrique, angles et formules",
  theme: "Géométrie",
  trimester: 2,
  description:
    "Enrouler la droite réelle sur le cercle trigonométrique, connaître les valeurs remarquables et utiliser les formules de trigonométrie.",
  objectives: [
    "Placer un angle sur le cercle trigonométrique et lire cosinus et sinus",
    "Connaître les valeurs remarquables et les signes par quadrant",
    "Utiliser les formules cos² + sin² = 1 et les formules d'addition",
    "Résoudre cos x = a ou sin x = b",
  ],
  course: [
    {
      title: "1. Cercle trigonométrique",
      body: r`
Le **cercle trigonométrique** est le cercle de centre $O$ et de rayon $1$ muni d'un sens de parcours positif (sens inverse des aiguilles d'une montre). Un réel $x$ correspond à un point $M$ du cercle, obtenu en parcourant une longueur $x$. On définit alors :
$$\cos x = \text{abscisse de } M, \qquad \sin x = \text{ordonnée de } M.$$
Les mesures en radians et en degrés vérifient $2\pi = 360^\circ$, d'où $180^\circ = \pi$ rad. Les réels $x$ et $x + 2k\pi$ ($k \in \mathbb{Z}$) représentent le même point du cercle.

**Valeurs remarquables.**
$$ \begin{array}{c|ccccc} x & 0 & \frac{\pi}{6} & \frac{\pi}{4} & \frac{\pi}{3} & \frac{\pi}{2} \\ \hline \cos x & 1 & \frac{\sqrt3}{2} & \frac{\sqrt2}{2} & \frac12 & 0 \\ \sin x & 0 & \frac12 & \frac{\sqrt2}{2} & \frac{\sqrt3}{2} & 1 \end{array}$$
`,
    },
    {
      title: "2. Propriétés de cosinus et sinus",
      body: r`
Pour tout réel $x$ :
$$\cos^2 x + \sin^2 x = 1, \qquad -1 \le \cos x \le 1, \qquad -1 \le \sin x \le 1.$$
**Parité et périodicité.** $\cos(-x) = \cos x$ (fonction paire), $\sin(-x) = -\sin x$ (fonction impaire), et les deux fonctions sont $2\pi$-périodiques.

**Angles associés.** $\cos(\pi - x) = -\cos x$, $\sin(\pi - x) = \sin x$ ; $\cos(x + \pi) = -\cos x$, $\sin(x + \pi) = -\sin x$ ; $\cos\left(\frac{\pi}{2} - x\right) = \sin x$ et $\sin\left(\frac{\pi}{2} - x\right) = \cos x$.

> **Astuce.** Pour retrouver les valeurs en $\frac{2\pi}{3}$, $\frac{3\pi}{4}$, $\frac{5\pi}{6}$, on se place dans le demi-cercle supérieur à partir de $\pi - x$.
`,
    },
    {
      title: "3. Formules d'addition et équations",
      body: r`
**Formules d'addition.**
$$\cos(a+b) = \cos a\cos b - \sin a\sin b, \qquad \cos(a-b) = \cos a\cos b + \sin a\sin b,$$
$$\sin(a+b) = \sin a\cos b + \cos a\sin b, \qquad \sin(a-b) = \sin a\cos b - \cos a\sin b.$$

**Équations de référence.** Pour $a \in [-1;1]$, si $\alpha$ est une solution de $\cos x = a$ :
$$\cos x = \cos\alpha \iff x = \alpha + 2k\pi \quad \text{ou} \quad x = -\alpha + 2k\pi\ (k \in \mathbb{Z}).$$
De même $\sin x = \sin\alpha \iff x = \alpha + 2k\pi$ ou $x = \pi - \alpha + 2k\pi$.

**Exemple.** $\cos\left(\frac{\pi}{12}\right) = \cos\left(\frac{\pi}{3} - \frac{\pi}{4}\right) = \frac12 \times \frac{\sqrt2}{2} + \frac{\sqrt3}{2} \times \frac{\sqrt2}{2} = \frac{\sqrt2 + \sqrt6}{4}$.
`,
    },
  ],
  methods: [
    {
      title: "Placer un angle et déterminer son quadrant",
      body: r`
On décompose l'angle en utilisant $\pi$ : par exemple $\frac{4\pi}{3} = \pi + \frac{\pi}{3}$, donc le point est diamétralement opposé à celui de $\frac{\pi}{3}$ (troisième quadrant). On en déduit les signes de $\cos$ et $\sin$.
`,
    },
    {
      title: "Résoudre sin x = 1/2 sur ℝ",
      body: r`
On cherche une solution évidente : $\sin\frac{\pi}{6} = \frac12$. Puis on applique le schéma :
$$x = \frac{\pi}{6} + 2k\pi \quad \text{ou} \quad x = \pi - \frac{\pi}{6} + 2k\pi = \frac{5\pi}{6} + 2k\pi, \qquad k \in \mathbb{Z}.$$
`,
    },
    {
      title: "Simplifier une expression trigonométrique",
      body: r`
On utilise les angles associés et la formule $\cos^2 x + \sin^2 x = 1$. Pour calculer $\cos x$ connaissant $\sin x$, on tient compte du quadrant pour choisir le signe de $\cos x$.
`,
    },
  ],
  exercises: [
    {
      title: "Valeur remarquable",
      prompt: r`Que vaut $\sin\left(\frac{2\pi}{3}\right)$ ?`,
      type: "qcm",
      options: [r`$\frac{\sqrt3}{2}$`, r`$-\frac{\sqrt3}{2}$`, r`$\frac12$`, r`$-\frac12$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$\frac{2\pi}{3} = \pi - \frac{\pi}{3}$ et $\sin(\pi - x) = \sin x$.`,
      solution: r`$\sin\left(\frac{2\pi}{3}\right) = \sin\left(\pi - \frac{\pi}{3}\right) = \sin\frac{\pi}{3} = \frac{\sqrt3}{2}$.`,
      difficulty: 1,
      skills: ["Valeurs remarquables"],
    },
    {
      title: "Conversion degrés – radians",
      prompt: r`À combien de radians correspondent $150^\circ$ ? (Donner le résultat sous la forme d'une fraction de π, par exemple 5pi/6.)`,
      type: "expression",
      answer: { type: "expression", expected: "5*pi/6", variable: "x" },
      hint: r`$150 = \frac{5}{6} \times 180$.`,
      solution: r`$150^\circ = 150 \times \frac{\pi}{180} = \frac{5\pi}{6}$ radians.`,
      difficulty: 1,
      skills: ["Radians"],
    },
    {
      title: "Utiliser cos² + sin² = 1",
      prompt: r`Soit $x \in \left[\frac{\pi}{2};\pi\right[$ tel que $\sin x = \frac35$. Que vaut $\cos x$ ?`,
      type: "qcm",
      options: [r`$\frac45$`, r`$-\frac45$`, r`$\frac{4}{5}$ ou $-\frac{4}{5}$`, r`$-\frac{3}{4}$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Dans le deuxième quadrant, le cosinus est négatif.",
      solution: r`$\cos^2 x = 1 - \sin^2 x = 1 - \frac{9}{25} = \frac{16}{25}$, donc $\cos x = \pm \frac45$. Comme $x \in ]\frac{\pi}{2};\pi[$, $\cos x < 0$, donc $\cos x = -\frac45$.`,
      difficulty: 2,
      skills: ["Formule fondamentale", "Signes"],
    },
    {
      title: "Angle associé",
      prompt: r`Que vaut $\cos\left(\frac{5\pi}{6}\right)$ ?`,
      type: "qcm",
      options: [r`$\frac{\sqrt3}{2}$`, r`$-\frac{\sqrt3}{2}$`, r`$\frac12$`, r`$-\frac12$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`$\frac{5\pi}{6} = \pi - \frac{\pi}{6}$.`,
      solution: r`$\cos\left(\frac{5\pi}{6}\right) = \cos\left(\pi - \frac{\pi}{6}\right) = -\cos\frac{\pi}{6} = -\frac{\sqrt3}{2}$.`,
      difficulty: 1,
      skills: ["Angles associés"],
    },
    {
      title: "Nombre de solutions",
      prompt: r`Combien l'équation $\sin x = \frac12$ admet-elle de solutions dans l'intervalle $[0;2\pi]$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: "Dessine le cercle trigonométrique et la droite horizontale y = 1/2.",
      solution: r`Sur $[0;2\pi]$, les solutions sont $x = \frac{\pi}{6}$ et $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$ : il y en a $2$.`,
      difficulty: 2,
      skills: ["Équations trigonométriques"],
    },
    {
      title: "Formule d'addition",
      prompt: r`En utilisant $\frac{7\pi}{12} = \frac{\pi}{3} + \frac{\pi}{4}$, quelle est la valeur de $\cos\left(\frac{7\pi}{12}\right)$ ?`,
      type: "qcm",
      options: [
        r`$\frac{\sqrt2 - \sqrt6}{4}$`,
        r`$\frac{\sqrt6 + \sqrt2}{4}$`,
        r`$\frac{\sqrt6 - \sqrt2}{4}$`,
        r`$-\frac{\sqrt2 + \sqrt6}{4}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`$\cos(a+b) = \cos a\cos b - \sin a\sin b$.`,
      solution: r`$\cos\left(\frac{7\pi}{12}\right) = \cos\frac{\pi}{3}\cos\frac{\pi}{4} - \sin\frac{\pi}{3}\sin\frac{\pi}{4} = \frac12 \times \frac{\sqrt2}{2} - \frac{\sqrt3}{2} \times \frac{\sqrt2}{2} = \frac{\sqrt2 - \sqrt6}{4}$.`,
      difficulty: 3,
      skills: ["Formules d'addition"],
    },
  ],
});

const ch6 = makeChapter("premiere", {
  id: "1re-produit-scalaire",
  number: 6,
  title: "Produit scalaire dans le plan",
  subtitle: "Projections, angles et équations de cercles",
  theme: "Géométrie",
  trimester: 3,
  description:
    "Découvrir le produit scalaire sous ses différentes expressions et l'utiliser pour calculer des longueurs, des angles et caractériser l'orthogonalité.",
  objectives: [
    "Calculer un produit scalaire par les normes, les coordonnées ou la projection",
    "Caractériser l'orthogonalité de deux vecteurs",
    "Utiliser l'égalité du parallélogramme et la formule d'Al-Kashi",
    "Déterminer une équation de cercle",
  ],
  course: [
    {
      title: "1. Définitions du produit scalaire",
      body: r`
Pour deux vecteurs $\vec u$ et $\vec v$, le **produit scalaire** $\vec u \cdot \vec v$ est un réel. On peut le calculer de plusieurs façons :
- avec les normes : $\vec u \cdot \vec v = \frac12\left(\|\vec u + \vec v\|^2 - \|\vec u\|^2 - \|\vec v\|^2\right)$ ;
- avec le cosinus : $\vec u \cdot \vec v = \|\vec u\| \times \|\vec v\| \times \cos(\vec u,\vec v)$ ;
- avec les coordonnées dans un repère orthonormé : si $\vec u(x;y)$ et $\vec v(x';y')$, alors $\vec u \cdot \vec v = xx' + yy'$.

**Propriétés.** Le produit scalaire est symétrique, distributif et linéaire : $(k\vec u)\cdot \vec v = k(\vec u\cdot\vec v)$. En particulier $\vec u \cdot \vec u = \|\vec u\|^2$.

> **Orthogonalité.** Deux vecteurs non nuls sont orthogonaux si et seulement si leur produit scalaire est nul.
`,
    },
    {
      title: "2. Applications géométriques",
      body: r`
**Théorème d'Al-Kashi.** Dans un triangle $ABC$, avec $a = BC$, $b = CA$, $c = AB$ :
$$a^2 = b^2 + c^2 - 2bc\cos\widehat A.$$
**Médiane.** Dans un triangle $ABC$ de médiane $AI$ : $AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}$ (théorème de la médiane).

**Ensemble de points.** Soient $A$ et $B$ deux points distincts :
- l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$ est le cercle de diamètre $[AB]$ ;
- l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = k$ est un cercle de centre le milieu $I$ de $[AB]$ (ou l'ensemble vide).
`,
    },
    {
      title: "3. Équation de cercle",
      body: r`
Dans un repère orthonormé, le cercle de centre $\Omega(a;b)$ et de rayon $r$ est l'ensemble des points $M(x;y)$ tels que $M\Omega = r$, c'est-à-dire :
$$(x-a)^2 + (y-b)^2 = r^2.$$
Sous forme développée : $x^2 + y^2 - 2ax - 2by + a^2+b^2-r^2 = 0$.

**Exemple.** Le cercle de centre $\Omega(1;-2)$ et de rayon $3$ a pour équation $(x-1)^2+(y+2)^2 = 9$.
`,
    },
  ],
  methods: [
    {
      title: "Calculer un produit scalaire avec les coordonnées",
      body: r`
1. Calculer les coordonnées des vecteurs concernés.
2. Appliquer $xx'+yy'$.
3. Conclure : si le résultat est nul, les vecteurs sont orthogonaux ; s'il est positif, l'angle est aigu ; s'il est négatif, l'angle est obtus.
`,
    },
    {
      title: "Montrer qu'un triangle est rectangle",
      body: r`
On calcule le produit scalaire de deux vecteurs partant du même sommet, par exemple $\overrightarrow{AB}\cdot\overrightarrow{AC}$. S'il est nul, le triangle est rectangle en $A$.
`,
    },
    {
      title: "Déterminer un ensemble de points",
      body: r`
On développe le produit scalaire en faisant apparaître le milieu $I$ de $[AB]$ : $\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}$. On reconnaît alors un cercle, un point, ou l'ensemble vide selon la valeur du second membre.
`,
    },
  ],
  exercises: [
    {
      title: "Produit scalaire par les coordonnées",
      prompt: r`Dans un repère orthonormé, $\vec u(2;3)$ et $\vec v(4;-1)$. Que vaut $\vec u \cdot \vec v$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: "xx′ + yy′.",
      solution: r`$\vec u \cdot \vec v = 2 \times 4 + 3 \times (-1) = 8 - 3 = 5$.`,
      difficulty: 1,
      skills: ["Coordonnées"],
    },
    {
      title: "Vecteurs orthogonaux",
      prompt: r`Pour quelle valeur de $t$ les vecteurs $\vec u(3;t)$ et $\vec v(2;-5)$ sont-ils orthogonaux ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1.2, tolerance: 0.001 },
      hint: "Écris que le produit scalaire est nul.",
      solution: r`$\vec u \cdot \vec v = 6 - 5t = 0$, donc $t = \frac65 = 1{,}2$.`,
      difficulty: 1,
      skills: ["Orthogonalité"],
    },
    {
      title: "Norme d'une somme",
      prompt: r`$\|\vec u\| = 2$, $\|\vec v\| = 3$ et $\vec u \cdot \vec v = 0$. Que vaut $\|\vec u + \vec v\|$ ?`,
      type: "qcm",
      options: [r`$5$`, r`$\sqrt{13}$`, r`$\sqrt{5}$`, r`$13$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`$\|\vec u+\vec v\|^2 = \|\vec u\|^2 + 2\vec u\cdot\vec v + \|\vec v\|^2$.`,
      solution: r`$\|\vec u+\vec v\|^2 = 4 + 0 + 9 = 13$, donc $\|\vec u+\vec v\| = \sqrt{13}$.`,
      difficulty: 2,
      skills: ["Normes"],
    },
    {
      title: "Triangle rectangle",
      prompt: r`$A(1;2)$, $B(4;3)$ et $C(3;6)$. Le triangle $ABC$ est-il rectangle ? Si oui, en quel sommet ?`,
      type: "qcm",
      options: ["Rectangle en A", "Rectangle en B", "Rectangle en C", "Il n'est pas rectangle"],
      answer: { type: "qcm", correct: [1] },
      hint: "Calcule les produits scalaires aux trois sommets : commence par le sommet B (vecteurs BA et BC).",
      solution: r`$\overrightarrow{CA} = (-2;-4)$ et $\overrightarrow{CB} = (1;-3)$, donc $\overrightarrow{CA}\cdot\overrightarrow{CB} = -2 + 12 = 10 \ne 0$. En $B$ : $\overrightarrow{BA} = (-3;-1)$ et $\overrightarrow{BC} = (-1;3)$, produit $3-3 = 0$. Le triangle est rectangle en $B$.`,
      difficulty: 2,
      skills: ["Orthogonalité"],
    },
    {
      title: "Al-Kashi",
      prompt: r`Dans un triangle $ABC$, $AB = 5$, $AC = 4$ et $\widehat{BAC} = 60^\circ$. Quelle est la longueur $BC$ ?`,
      type: "qcm",
      options: [r`$\sqrt{21}$`, r`$\sqrt{41}$`, r`$\sqrt{61}$`, r`$3$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$BC^2 = AB^2 + AC^2 - 2 \times AB \times AC \times \cos 60^\circ$.`,
      solution: r`$BC^2 = 25 + 16 - 2 \times 5 \times 4 \times \frac12 = 41 - 20 = 21$, donc $BC = \sqrt{21}$.`,
      difficulty: 2,
      skills: ["Al-Kashi"],
    },
    {
      title: "Cercle de diamètre",
      prompt: r`$A(0;0)$ et $B(4;2)$. Lequel de ces points appartient au cercle de diamètre $[AB]$ ?`,
      type: "qcm",
      options: [r`$M(1;3)$`, r`$M(3;1)$`, r`$M(2;2)$`, r`$M(4;4)$`],
      answer: { type: "qcm", correct: [0] },
      hint: "M appartient au cercle de diamètre [AB] si et seulement si (MA) ⊥ (MB), donc si le produit scalaire est nul.",
      solution: r`Le cercle a pour centre $I(2;1)$ et pour rayon $\frac{AB}{2} = \frac{\sqrt{20}}{2} = \sqrt5$, donc $r^2 = 5$. Pour $M(1;3)$ : $MI^2 = (1-2)^2+(3-1)^2 = 1+4 = 5$. Ce point appartient au cercle. (On vérifie aussi $\overrightarrow{MA}(-1;-3)\cdot\overrightarrow{MB}(3;-1) = -3+3 = 0$.)`,
      difficulty: 3,
      skills: ["Cercle", "Produit scalaire"],
    },
  ],
});

const ch7 = makeChapter("premiere", {
  id: "1re-probabilites-conditionnelles",
  number: 7,
  title: "Probabilités conditionnelles",
  subtitle: "Arbres pondérés, indépendance et espérance",
  theme: "Probabilités",
  trimester: 2,
  description:
    "Approfondir les probabilités : conditionnement, arbres pondérés, indépendance et répétition d'expériences identiques et indépendantes.",
  objectives: [
    "Calculer une probabilité conditionnelle",
    "Utiliser un arbre pondéré et la formule des probabilités totales",
    "Montrer que deux événements sont indépendants",
    "Modéliser une succession d'expériences indépendantes",
  ],
  course: [
    {
      title: "1. Probabilité conditionnelle",
      body: r`
Pour deux événements $A$ et $B$ avec $P(A) > 0$, la probabilité de $B$ **sachant** $A$ est :
$$P_A(B) = \frac{P(A \cap B)}{P(A)}.$$
On en déduit $P(A \cap B) = P(A) \times P_A(B)$ et $P_A(\overline B) = 1 - P_A(B)$.

**Arbre pondéré.** Un arbre représente une expérience en plusieurs étapes. Le long d'une branche, on multiplie les probabilités ; pour un événement représenté par plusieurs chemins incompatibles, on additionne les probabilités des chemins. La somme des probabilités des branches issues d'un même nœud vaut $1$.
`,
    },
    {
      title: "2. Probabilités totales et indépendance",
      body: r`
Si $A$ et $\overline A$ forment une partition de l'univers, alors pour tout événement $B$ :
$$P(B) = P(A \cap B) + P(\overline A \cap B) = P(A)\,P_A(B) + P(\overline A)\,P_{\overline A}(B).$$
Deux événements $A$ et $B$ sont **indépendants** si $P(A \cap B) = P(A) \times P(B)$. Si $P(A) > 0$, cela équivaut à $P_A(B) = P(B)$.

> **Ne pas confondre.** Deux événements incompatibles ($A \cap B = \varnothing$) ne sont pas indépendants dès que $P(A) > 0$ et $P(B) > 0$.
`,
    },
    {
      title: "3. Répétition d'expériences identiques et indépendantes",
      body: r`
Lorsqu'on répète $n$ fois la même expérience aléatoire de manière indépendante, et qu'un événement $A$ a pour probabilité $p$, la probabilité d'obtenir une issue précise (par exemple $A$ aux $k$ premières expériences et $\overline A$ aux autres) est $p^k(1-p)^{n-k}$.

**Exemple.** On lance 3 fois un dé équilibré. La probabilité d'obtenir exactement un $6$ en un ordre fixé (6 puis autre puis autre) est $\frac16 \times \frac56 \times \frac56 = \frac{25}{216}$. Comme il y a $3$ positions possibles pour le $6$, la probabilité d'obtenir exactement un $6$ vaut $3 \times \frac{25}{216} = \frac{25}{72}$.

Pour un calcul d'espérance : si une variable aléatoire prend les valeurs $x_i$ avec les probabilités $p_i$, alors $E(X) = \sum x_i p_i$.
`,
    },
  ],
  methods: [
    {
      title: "Construire un arbre pondéré",
      body: r`
1. Découper l'expérience en étapes successives.
2. À chaque nœud, écrire les probabilités conditionnelles des branches, de somme 1.
3. Pour un événement, repérer les chemins favorables, multiplier le long des chemins puis additionner.
`,
    },
    {
      title: "Calculer P(A ∩ B) puis P(B)",
      body: r`
On utilise $P(A \cap B) = P(A) P_A(B)$ puis la formule des probabilités totales. Penser à justifier que les événements $A \cap B$ et $\overline A \cap B$ sont incompatibles.
`,
    },
    {
      title: "Tester l'indépendance",
      body: r`
On calcule $P(A \cap B)$ d'un côté, $P(A) \times P(B)$ de l'autre, puis on compare les deux valeurs. Si elles sont égales, les événements sont indépendants ; sinon, ils ne le sont pas.
`,
    },
  ],
  exercises: [
    {
      title: "Conditionnement",
      prompt: r`On sait que $P(A) = 0{,}5$, $P(B) = 0{,}4$ et $P(A \cap B) = 0{,}2$. Que vaut $P_A(B)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.4, tolerance: 0.0005 },
      hint: r`$P_A(B) = \frac{P(A \cap B)}{P(A)}$.`,
      solution: r`$P_A(B) = \frac{0{,}2}{0{,}5} = 0{,}4$.`,
      difficulty: 1,
      skills: ["Probabilité conditionnelle"],
    },
    {
      title: "Arbre et probabilités totales",
      prompt: r`$P(A) = 0{,}3$, $P_A(B) = 0{,}6$ et $P_{\overline A}(B) = 0{,}1$. Que vaut $P(B)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.25, tolerance: 0.0005 },
      hint: r`$P(B) = 0{,}3 \times 0{,}6 + 0{,}7 \times 0{,}1$.`,
      solution: r`$P(B) = P(A)P_A(B) + P(\overline A)P_{\overline A}(B) = 0{,}3 \times 0{,}6 + 0{,}7 \times 0{,}1 = 0{,}18 + 0{,}07 = 0{,}25$.`,
      difficulty: 1,
      skills: ["Probabilités totales"],
    },
    {
      title: "Indépendance",
      prompt: r`$P(A) = 0{,}4$, $P(B) = 0{,}5$ et $P(A \cap B) = 0{,}18$. Les événements $A$ et $B$ sont-ils indépendants ?`,
      type: "qcm",
      options: ["Oui", "Non", "On ne peut pas savoir", "Ils sont incompatibles"],
      answer: { type: "qcm", correct: [1] },
      hint: r`Compare $P(A \cap B)$ et $P(A) \times P(B)$.`,
      solution: r`$P(A) \times P(B) = 0{,}4 \times 0{,}5 = 0{,}20 \ne 0{,}18 = P(A \cap B)$. Les événements ne sont pas indépendants.`,
      difficulty: 1,
      skills: ["Indépendance"],
    },
    {
      title: "Répétition indépendante",
      prompt: r`Un tireur touche sa cible avec une probabilité de $0{,}8$ à chaque tir, de façon indépendante. Quelle est la probabilité qu'il touche exactement $2$ fois sur $3$ tirs ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.384, tolerance: 0.0005 },
      hint: "Il y a 3 façons de placer les 2 tirs réussis : 3 × 0,8² × 0,2.",
      solution: r`Chaque configuration (réussite, réussite, échec dans un ordre donné) a pour probabilité $0{,}8^2 \times 0{,}2 = 0{,}128$. Il y a $\binom32 = 3$ ordres possibles, donc $P = 3 \times 0{,}128 = 0{,}384$.`,
      difficulty: 2,
      skills: ["Répétition", "Indépendance"],
    },
    {
      title: "Probabilité conditionnelle inverse",
      prompt: r`Dans une urne, $40\%$ des boules sont rouges et $60\%$ sont bleues. $10\%$ des boules rouges sont percées, contre $5\%$ des bleues. On tire une boule percée. Quelle est la probabilité qu'elle soit rouge ?`,
      type: "qcm",
      options: [r`$\frac{4}{7}$`, r`$\frac{3}{7}$`, r`$\frac{1}{10}$`, r`$\frac{2}{5}$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Calcule d'abord P(P) (probabilité que la boule soit percée) avec la formule des probabilités totales.",
      solution: r`$P(R \cap P) = 0{,}4 \times 0{,}1 = 0{,}04$ et $P(B \cap P) = 0{,}6 \times 0{,}05 = 0{,}03$, donc $P(P) = 0{,}07$. Alors $P_P(R) = \frac{0{,}04}{0{,}07} = \frac47$.`,
      difficulty: 3,
      skills: ["Bayes", "Probabilités totales"],
    },
    {
      title: "Espérance d'un jeu",
      prompt: "Un jeu consiste à miser 2 €. Le gain net est de +8 € avec la probabilité 1/5, et de −2 € (la mise perdue) sinon. Quelle est l'espérance du gain net ?",
      type: "qcm",
      options: [r`$0$ €`, r`$-0{,}4$ €`, r`$0{,}4$ €`, r`$1{,}6$ €`],
      answer: { type: "qcm", correct: [0] },
      hint: "Gain net : +8 avec probabilité 1/5, −2 avec probabilité 4/5.",
      solution: r`$E = 8 \times \frac15 + (-2) \times \frac45 = \frac85 - \frac85 = 0$. Le jeu est équitable.`,
      difficulty: 2,
      skills: ["Espérance"],
    },
  ],
});

const ch8 = makeChapter("premiere", {
  id: "1re-variables-aleatoires",
  number: 8,
  title: "Variables aléatoires et loi binomiale",
  subtitle: "Espérance, variance et schéma de Bernoulli",
  theme: "Probabilités",
  trimester: 3,
  description:
    "Définir une variable aléatoire, calculer son espérance et sa variance, puis découvrir la loi binomiale et son espérance.",
  objectives: [
    "Calculer la loi de probabilité, l'espérance et la variance d'une variable aléatoire",
    "Reconnaître un schéma de Bernoulli",
    "Calculer des probabilités avec la loi binomiale",
    "Calculer l'espérance d'une loi binomiale",
  ],
  course: [
    {
      title: "1. Variable aléatoire, espérance et variance",
      body: r`
Une **variable aléatoire** $X$ associe un réel à chaque issue d'une expérience aléatoire. Sa **loi de probabilité** donne les valeurs $x_i$ prises par $X$ et leurs probabilités $p_i = P(X = x_i)$ (avec $\sum p_i = 1$).

**Espérance.** $E(X) = \sum_{i} x_i p_i$. C'est la valeur moyenne obtenue sur un grand nombre de répétitions.
**Variance.** $V(X) = \sum_i (x_i - E(X))^2 p_i = \sum_i x_i^2 p_i - E(X)^2$. L'**écart type** est $\sigma(X) = \sqrt{V(X)}$.

Pour $a,b$ réels : $E(aX+b) = aE(X)+b$ et $V(aX+b) = a^2 V(X)$.

**Exemple.** $X$ prend les valeurs $0,1,2$ avec les probabilités $\frac12, \frac13, \frac16$. Alors $E(X) = 0 + \frac13 + \frac{2}{6} = \frac23$.
`,
    },
    {
      title: "2. Loi binomiale",
      body: r`
Un **schéma de Bernoulli** est la répétition de $n$ épreuves identiques et indépendantes, chacune n'ayant que deux issues : succès (probabilité $p$) et échec (probabilité $1-p$). Si $X$ compte le nombre de succès, alors $X$ suit la **loi binomiale** $\mathcal B(n;p)$ et, pour $k \in \{0,1,\dots,n\}$ :
$$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad \binom{n}{k} = \frac{n!}{k!(n-k)!}.$$
On note $\binom{n}{k}$ le nombre de chemins de l'arbre comportant $k$ succès, appelé aussi nombre de combinaisons.

> **Propriété.** Si $X \sim \mathcal B(n;p)$, alors $E(X) = np$ et $V(X) = np(1-p)$.
`,
    },
    {
      title: "3. Exemples d'utilisation",
      body: r`
Pour reconnaître une loi binomiale, on vérifie :
1. la répétition d'une même épreuve un nombre fixé $n$ de fois ;
2. l'indépendance des épreuves ;
3. la présence de deux issues (succès / échec) avec une probabilité de succès $p$ constante ;
4. la variable $X$ compte le nombre de succès.

**Exemple.** On lance 10 fois un dé équilibré et on compte les $6$ : $X \sim \mathcal B\left(10;\frac16\right)$, $E(X) = \frac{10}{6} = \frac53$, et $P(X = 2) = \binom{10}{2}\left(\frac16\right)^2\left(\frac56\right)^8$.
`,
    },
  ],
  methods: [
    {
      title: "Calculer une espérance et une variance",
      body: r`
On présente la loi sous forme de tableau, puis on calcule $\sum x_ip_i$ et $\sum x_i^2p_i - E(X)^2$. L'écart type s'obtient en prenant la racine carrée de la variance.
`,
    },
    {
      title: "Calculer P(X = k) pour une loi binomiale",
      body: r`
On identifie $n$ et $p$, puis on applique la formule. Pour $P(X \ge 1)$, on passe souvent par le complémentaire : $P(X \ge 1) = 1 - P(X = 0) = 1 - (1-p)^n$.
`,
    },
    {
      title: "Justifier qu'une variable suit une loi binomiale",
      body: r`
On rédige en trois points : « On répète $n$ fois la même épreuve de façon indépendante ; chaque épreuve n'a que deux issues (succès de probabilité $p$, échec) ; $X$ compte le nombre de succès. Donc $X$ suit la loi binomiale $\mathcal B(n;p)$. »
`,
    },
  ],
  exercises: [
    {
      title: "Espérance",
      prompt: r`$X$ prend les valeurs $1$, $3$ et $5$ avec les probabilités respectives $0{,}2$, $0{,}5$ et $0{,}3$. Que vaut $E(X)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3.2, tolerance: 0.001 },
      hint: "Fais la somme des x × p(x).",
      solution: r`$E(X) = 1 \times 0{,}2 + 3 \times 0{,}5 + 5 \times 0{,}3 = 0{,}2 + 1{,}5 + 1{,}5 = 3{,}2$.`,
      difficulty: 1,
      skills: ["Espérance"],
    },
    {
      title: "Reconnaître une loi binomiale",
      prompt: r`On tire $5$ fois de suite avec remise une boule d'une urne contenant $3$ boules rouges et $7$ boules blanches. Soit $X$ le nombre de boules rouges obtenues. Que vaut $P(X = 2)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.3087, tolerance: 0.001 },
      hint: r`$X \sim \mathcal B(5;0{,}3)$ : calcule $\binom52 \times 0{,}3^2 \times 0{,}7^3$.`,
      solution: r`Les tirages sont indépendants avec remise, la probabilité de succès est $p = 0{,}3$, donc $X \sim \mathcal B(5;0{,}3)$. $P(X=2) = \binom52 \times 0{,}3^2 \times 0{,}7^3 = 10 \times 0{,}09 \times 0{,}343 = 0{,}3087$.`,
      difficulty: 2,
      skills: ["Loi binomiale"],
    },
    {
      title: "Espérance d'une loi binomiale",
      prompt: r`$X$ suit la loi binomiale $\mathcal B(40;0{,}25)$. Que vaut $E(X)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 10 },
      hint: r`$E(X) = np$.`,
      solution: r`$E(X) = np = 40 \times 0{,}25 = 10$.`,
      difficulty: 1,
      skills: ["Loi binomiale", "Espérance"],
    },
    {
      title: "Probabilité d'au moins un succès",
      prompt: r`On lance $4$ fois un dé équilibré. Quelle est la probabilité d'obtenir au moins un $6$ ?`,
      type: "qcm",
      options: [
        r`$\left(\frac16\right)^4$`,
        r`$1 - \left(\frac56\right)^4$`,
        r`$4 \times \frac16$`,
        r`$\left(\frac56\right)^4$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Passe par l'événement contraire : aucun 6 en 4 lancers.",
      solution: r`La probabilité de n'obtenir aucun $6$ est $\left(\frac56\right)^4$. Donc $P(\text{au moins un 6}) = 1 - \left(\frac56\right)^4 = \frac{671}{1296}$.`,
      difficulty: 2,
      skills: ["Complémentaire", "Loi binomiale"],
    },
    {
      title: "Variance",
      prompt: r`$X$ suit la loi binomiale $\mathcal B(20;0{,}4)$. Que vaut $V(X)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4.8, tolerance: 0.001 },
      hint: r`$V(X) = np(1-p)$.`,
      solution: r`$V(X) = np(1-p) = 20 \times 0{,}4 \times 0{,}6 = 4{,}8$.`,
      difficulty: 1,
      skills: ["Variance"],
    },
    {
      title: "Loi binomiale et décision",
      prompt: r`Un QCM comporte $5$ questions, chacune avec $4$ réponses possibles. Un élève répond au hasard. Quelle est la probabilité qu'il obtienne au moins $3$ bonnes réponses ? (Arrondir à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.104, tolerance: 0.002 },
      hint: r`$X \sim \mathcal B(5;0{,}25)$ : calcule $P(X=3)+P(X=4)+P(X=5)$.`,
      solution: r`$X \sim \mathcal B(5;0{,}25)$. $P(X=3) = \binom53 0{,}25^3 \times 0{,}75^2 \approx 0{,}0879$, $P(X=4) = 5 \times 0{,}25^4 \times 0{,}75 \approx 0{,}0146$, $P(X=5) = 0{,}25^5 \approx 0{,}0010$. Total $\approx 0{,}1035$, soit environ $0{,}104$.`,
      difficulty: 3,
      skills: ["Loi binomiale", "Modélisation"],
    },
  ],
});

const premiereExtras = { ...premiereExtrasA, ...premiereExtrasB };
const premiereGrandsLycees = { ...grandsLyceesPremiereA, ...grandsLyceesPremiereB };
const premiereBanque = {
  ...banquePremiere1,
  ...banquePremiere2,
  ...banquePremiere3,
  ...banquePremiere4,
};

const coursPremiere = { ...coursPremiere1, ...coursPremiere2, ...coursPremiere3, ...coursPremiere4 };

export const premiereChapters: Chapter[] = [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8].map((chapter) =>
  enrichChapter(
    extendChapter(chapter, [
      ...(premiereExtras[chapter.id] ?? []),
      ...(premiereGrandsLycees[chapter.id] ?? []),
      ...(premiereBanque[chapter.id] ?? []),
    ]),
    coursPremiere[chapter.id],
  ),
);
