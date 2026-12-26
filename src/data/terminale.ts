import { enrichChapter, extendChapter, makeChapter, type Chapter } from "./types";
import { coursTerminale1a } from "./cours-terminale-1a";
import { coursTerminale1b } from "./cours-terminale-1b";
import { coursTerminale2 } from "./cours-terminale-2";
import { coursTerminale3 } from "./cours-terminale-3";
import { coursTerminale4a } from "./cours-terminale-4a";
import { coursTerminale4b } from "./cours-terminale-4b";
import { terminaleExtras } from "./terminale-extras";
import { grandsLyceesTerminaleA } from "./grands-lycees-terminale-a";
import { grandsLyceesTerminaleB } from "./grands-lycees-terminale-b";
import { banqueTerminale1 } from "./banque-terminale-1";
import { banqueTerminale2 } from "./banque-terminale-2";
import { banqueTerminale3 } from "./banque-terminale-3";
import { banqueTerminale4 } from "./banque-terminale-4";

const r = String.raw;

const ch1 = makeChapter("terminale", {
  id: "tle-suites-limites",
  number: 1,
  title: "Suites : limites et raisonnement par récurrence",
  subtitle: "Démontrer par récurrence et étudier la convergence",
  theme: "Analyse",
  trimester: 1,
  description:
    "Maîtriser le raisonnement par récurrence, calculer les limites de suites et utiliser les théorèmes de comparaison et de convergence monotone.",
  objectives: [
    "Rédiger un raisonnement par récurrence",
    "Calculer la limite d'une suite en levant les indéterminations",
    "Utiliser les théorèmes de comparaison et la convergence monotone",
    "Étudier une suite géométrique et sa limite",
  ],
  course: [
    {
      title: "1. Raisonnement par récurrence",
      body: r`
Pour démontrer qu'une propriété $P(n)$ est vraie pour tout entier $n \ge n_0$ :
1. **Initialisation** : on vérifie $P(n_0)$.
2. **Hérédité** : on suppose $P(n)$ vraie pour un entier $n \ge n_0$ fixé, et on démontre $P(n+1)$.
3. **Conclusion** : par le principe de récurrence, $P(n)$ est vraie pour tout $n \ge n_0$.

**Exemple.** Montrons que pour tout $n \ge 1$, $2^n \ge n+1$. Pour $n=1$ : $2 \ge 2$, vrai. Si $2^n \ge n+1$, alors $2^{n+1} = 2 \times 2^n \ge 2(n+1) = 2n+2 \ge n+2$, donc la propriété est héréditaire.
`,
    },
    {
      title: "2. Limites de suites",
      body: r`
Une suite $(u_n)$ **converge** vers $L$ si tout intervalle ouvert contenant $L$ contient tous les termes de la suite à partir d'un certain rang ; on note $\lim_{n\to+\infty} u_n = L$. Sinon, elle **diverge**.

**Opérations.** Les limites s'additionnent, se multiplient et se divisent lorsque les limites existent (avec un dénominateur de limite non nulle). En cas de forme indéterminée ($\infty - \infty$, $\frac{\infty}{\infty}$, $\frac00$, $0 \times \infty$), on transforme l'écriture : factorisation par le terme dominant, expression conjuguée, simplification.

**Suites de référence.** Pour $q \in \mathbb{R}$ : si $q > 1$, $q^n \to +\infty$ ; si $q = 1$, $q^n = 1$ ; si $-1 < q < 1$, $q^n \to 0$ ; si $q \le -1$, $(q^n)$ diverge. De plus $\frac{1}{n^k} \to 0$ et $\sqrt n \to +\infty$.
`,
    },
    {
      title: "3. Théorèmes de comparaison et convergence",
      body: r`
**Théorèmes de comparaison.** Si $u_n \ge v_n$ à partir d'un rang et si $v_n \to +\infty$, alors $u_n \to +\infty$. Si $|u_n - L| \le v_n$ et $v_n \to 0$, alors $u_n \to L$ (théorème des gendarmes).

**Convergence monotone.** Toute suite croissante et majorée converge. Toute suite décroissante et minorée converge.

**Exemple.** $u_n = \frac{3n^2+1}{n^2+2}$. On factorise par $n^2$ : $u_n = \frac{3 + 1/n^2}{1 + 2/n^2} \to \frac31 = 3$.
`,
    },
  ],
  methods: [
    {
      title: "Rédiger une récurrence",
      body: r`
Toujours écrire les trois étapes et expliciter l'utilisation de l'hypothèse de récurrence. Pour une somme, on peut écrire $S_{n+1} = S_n + u_{n+1}$ puis remplacer $S_n$ par l'expression de l'hypothèse.
`,
    },
    {
      title: "Lever une forme indéterminée",
      body: r`
- Polynômes ou fractions rationnelles en $n$ : factoriser par le terme de plus haut degré.
- Différence de racines : multiplier par l'expression conjuguée.
- Suite définie par récurrence ? Penser à la convergence monotone ou à une transformation $v_n = u_n - L$.

**Exemple.** $\sqrt{n+1} - \sqrt n = \frac{(n+1)-n}{\sqrt{n+1}+\sqrt n} = \frac{1}{\sqrt{n+1}+\sqrt n} \to 0$.
`,
    },
    {
      title: "Étudier une suite géométrique",
      body: r`
Pour $u_n = u_0 q^n$ : si $|q| < 1$, $u_n \to 0$ ; si $q > 1$ et $u_0 > 0$, $u_n \to +\infty$ ; si $q \le -1$, divergence. La somme des termes $S_n = u_0 \frac{1-q^{n+1}}{1-q}$ a pour limite $\frac{u_0}{1-q}$ lorsque $|q| < 1$.
`,
    },
  ],
  exercises: [
    {
      title: "Limite d'une fraction rationnelle",
      prompt: r`Que vaut $\lim_{n\to+\infty} \frac{2n^2 - 3n + 1}{n^2 + 4}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: "Factorise par n² au numérateur et au dénominateur.",
      solution: r`$\frac{2n^2-3n+1}{n^2+4} = \frac{2 - 3/n + 1/n^2}{1 + 4/n^2} \to \frac21 = 2$.`,
      difficulty: 1,
      skills: ["Limites"],
    },
    {
      title: "Suite géométrique",
      prompt: r`Que vaut $\lim_{n\to+\infty} \left(\frac56\right)^n$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0 },
      hint: "La raison est comprise entre −1 et 1.",
      solution: r`Comme $-1 < \frac56 < 1$, on a $\left(\frac56\right)^n \to 0$.`,
      difficulty: 1,
      skills: ["Suite géométrique"],
    },
    {
      title: "Forme indéterminée",
      prompt: r`Que vaut $\lim_{n\to+\infty} \left(\sqrt{n+1} - \sqrt n\right)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0 },
      hint: "Multiplie et divise par l'expression conjuguée.",
      solution: r`$\sqrt{n+1}-\sqrt n = \frac{1}{\sqrt{n+1}+\sqrt n}$. Le dénominateur tend vers $+\infty$, donc la limite est $0$.`,
      difficulty: 2,
      skills: ["Expression conjuguée"],
    },
    {
      title: "Récurrence",
      prompt: r`Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 3$. Que vaut $u_4$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 61 },
      hint: "Calcule les termes de proche en proche : u₁, u₂, u₃, u₄.",
      solution: r`$u_1 = 5$, $u_2 = 13$, $u_3 = 29$, $u_4 = 61$. (On peut aussi montrer que $u_n = 4 \times 2^n - 3$.)`,
      difficulty: 1,
      skills: ["Suite récurrente"],
    },
    {
      title: "Somme d'une suite géométrique",
      prompt: r`Que vaut $\lim_{n\to+\infty} \sum_{k=0}^{n} \frac{1}{3^k}$ ?`,
      type: "qcm",
      options: [r`$+\infty$`, r`$\frac32$`, r`$1$`, r`$\frac23$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`Somme géométrique de raison $\frac13$ : $\frac{1}{1-1/3}$.`,
      solution: r`$\sum_{k=0}^{n}\left(\frac13\right)^k = \frac{1-(1/3)^{n+1}}{1-1/3} \to \frac{1}{2/3} = \frac32$ car $\left(\frac13\right)^{n+1} \to 0$.`,
      difficulty: 2,
      skills: ["Somme géométrique"],
    },
    {
      title: "Gendarmes",
      prompt: r`Pour tout $n \ge 1$, $-\frac{1}{n} \le u_n - 2 \le \frac{1}{n}$. Que peut-on dire de $(u_n)$ ?`,
      type: "qcm",
      options: [
        r`$(u_n)$ diverge vers $+\infty$.`,
        r`$(u_n)$ converge vers $2$.`,
        r`$(u_n)$ converge vers $0$.`,
        r`On ne peut pas conclure.`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Les deux bornes tendent vers 0 : théorème des gendarmes.",
      solution: r`$|u_n - 2| \le \frac1n$ et $\frac1n \to 0$. Par le théorème des gendarmes, $u_n \to 2$.`,
      difficulty: 2,
      skills: ["Gendarmes"],
    },
  ],
});

const ch2 = makeChapter("terminale", {
  id: "tle-continuite",
  number: 2,
  title: "Limites et continuité des fonctions",
  subtitle: "Étudier une limite et utiliser le théorème des valeurs intermédiaires",
  theme: "Analyse",
  trimester: 1,
  description:
    "Calculer des limites de fonctions, interpréter graphiquement les asymptotes, puis utiliser la continuité et le TVI pour résoudre des équations.",
  objectives: [
    "Calculer une limite en l'infini ou en un point",
    "Déterminer les asymptotes d'une courbe",
    "Étudier la continuité d'une fonction",
    "Appliquer le théorème des valeurs intermédiaires",
  ],
  course: [
    {
      title: "1. Limites de fonctions",
      body: r`
On note $\lim_{x \to +\infty} f(x) = L$ lorsque $f(x)$ devient arbitrairement proche de $L$ pour $x$ assez grand. Les limites en $-\infty$ et en un réel $a$ se définissent de façon analogue, avec éventuellement $a^+$ ou $a^-$.

**Limites de référence.** $\lim_{x\to+\infty} \frac1x = 0$, $\lim_{x\to+\infty} \sqrt x = +\infty$, $\lim_{x\to+\infty} x^n = +\infty$ ($n \ge 1$), $\lim_{x\to 0^+} \frac1x = +\infty$.

**Asymptotes.** Si $\lim_{x\to+\infty} f(x) = L$, la droite $y = L$ est asymptote horizontale en $+\infty$. Si $\lim_{x\to a} f(x) = \pm\infty$, la droite $x = a$ est asymptote verticale.

**Croissances comparées.** En $+\infty$ : $\lim \frac{e^x}{x} = +\infty$, $\lim \frac{\ln x}{x} = 0$, $\lim \frac{e^x}{x^n} = +\infty$, $\lim \frac{\ln x}{x^n} = 0$ pour $n \ge 1$.
`,
    },
    {
      title: "2. Continuité",
      body: r`
$f$ est **continue** en $a$ si $\lim_{x\to a} f(x) = f(a)$. Elle est continue sur un intervalle si elle l'est en tout point de cet intervalle. Les fonctions polynômes, rationnelles (hors valeurs interdites), racine carrée, $\ln$, $\exp$, $\cos$, $\sin$ sont continues sur leur domaine de définition.

**Théorème des valeurs intermédiaires (TVI).** Si $f$ est continue sur $[a;b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x) = k$ admet au moins une solution dans $[a;b]$.

**Corollaire.** Si de plus $f$ est strictement monotone sur $[a;b]$, la solution est unique.
`,
    },
    {
      title: "3. Fonction partie entière et fonctions usuelles",
      body: r`
La **partie entière** $\lfloor x \rfloor$ est le plus grand entier inférieur ou égal à $x$. Elle est continue à droite mais pas à gauche en chaque entier : elle fournit un exemple de fonction non continue.

**Fonction racine n-ième.** Pour $n \ge 2$, la fonction $x \mapsto \sqrt[n]{x}$ est la réciproque de $x \mapsto x^n$ sur $[0;+\infty[$ ; elle est définie et continue sur $[0;+\infty[$ et dérivable sur $]0;+\infty[$ avec $\left(x^{1/n}\right)' = \frac1n x^{\frac1n - 1}$.
`,
    },
  ],
  methods: [
    {
      title: "Étudier une limite avec une forme indéterminée",
      body: r`
Pour une fraction rationnelle en $\pm\infty$ : factoriser par le terme dominant. Pour une racine : expression conjuguée. Pour $\ln$ ou $\exp$ : factoriser et utiliser les croissances comparées.

**Exemple.** $\lim_{x\to+\infty} \frac{2x^2-1}{x^2+3} = \lim_{x\to+\infty} \frac{2 - 1/x^2}{1 + 3/x^2} = 2$.
`,
    },
    {
      title: "Appliquer le TVI",
      body: r`
1. Justifier la continuité de $f$ sur $[a;b]$.
2. Calculer $f(a)$ et $f(b)$ et vérifier que $k$ est entre les deux.
3. Si on veut l'unicité, justifier la stricte monotonie (souvent avec le signe de $f'$).
4. Conclure : l'équation $f(x) = k$ admet une unique solution $\alpha$ dans $[a;b]$. On peut ensuite encadrer $\alpha$ par balayage.
`,
    },
    {
      title: "Déterminer une asymptote",
      body: r`
- Asymptote verticale : chercher les valeurs interdites $a$ où $f(x) \to \pm\infty$.
- Asymptote horizontale : calculer la limite en $\pm\infty$.
- Asymptote oblique $y = ax+b$ : calculer $a = \lim \frac{f(x)}{x}$ puis $b = \lim (f(x) - ax)$.
`,
    },
  ],
  exercises: [
    {
      title: "Limite en l'infini",
      prompt: r`Que vaut $\lim_{x\to+\infty} \frac{3x-1}{x+2}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3 },
      hint: "Factorise par x.",
      solution: r`$\frac{3x-1}{x+2} = \frac{3-1/x}{1+2/x} \to 3$. La droite $y = 3$ est asymptote horizontale en $+\infty$.`,
      difficulty: 1,
      skills: ["Limites"],
    },
    {
      title: "Asymptote verticale",
      prompt: r`Quelle est l'asymptote verticale de $f(x) = \frac{2x+1}{x-3}$ ?`,
      type: "qcm",
      options: [r`$x = 3$`, r`$x = -3$`, r`$y = 3$`, r`$y = 2$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Cherche la valeur interdite.",
      solution: r`$f$ est définie pour $x \ne 3$ et $\lim_{x\to 3^+} f(x) = +\infty$, $\lim_{x\to 3^-} f(x) = -\infty$. La droite $x = 3$ est asymptote verticale.`,
      difficulty: 1,
      skills: ["Asymptotes"],
    },
    {
      title: "TVI : existence",
      prompt: r`$f(x) = x^3 + x$. Justifier que l'équation $f(x) = 5$ admet une unique solution sur $\mathbb{R}$, puis donner un encadrement à l'unité près : quelle est la partie entière de cette solution ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1 },
      hint: r`$f(1) = 2$ et $f(2) = 10$ : la solution est entre 1 et 2.`,
      solution: r`$f$ est dérivable et $f'(x) = 3x^2+1 > 0$, donc $f$ est strictement croissante et continue sur $\mathbb{R}$. Comme $f(1) = 2 < 5 < 10 = f(2)$, le TVI donne une unique solution $\alpha \in [1;2]$. Sa partie entière est $1$.`,
      difficulty: 2,
      skills: ["TVI", "Monotonie"],
    },
    {
      title: "Croissances comparées",
      prompt: r`Que vaut $\lim_{x\to+\infty} \frac{\ln x}{x}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0 },
      hint: "C'est une limite de croissance comparée à connaître.",
      solution: r`Par croissances comparées, $\lim_{x\to+\infty} \frac{\ln x}{x} = 0$.`,
      difficulty: 1,
      skills: ["Croissances comparées"],
    },
    {
      title: "Continuité en un point",
      prompt: r`Soit $f(x) = \frac{x^2-1}{x-1}$ pour $x \ne 1$. Quelle valeur donner à $f(1)$ pour que $f$ soit continue en $1$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: r`Pour $x \ne 1$, simplifie $\frac{x^2-1}{x-1}$.`,
      solution: r`Pour $x \ne 1$, $f(x) = \frac{(x-1)(x+1)}{x-1} = x+1$, donc $\lim_{x\to1} f(x) = 2$. Il faut poser $f(1) = 2$.`,
      difficulty: 1,
      skills: ["Continuité"],
    },
    {
      title: "Limite avec racine",
      prompt: r`Que vaut $\lim_{x\to+\infty} \left(\sqrt{x^2+x} - x\right)$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$\frac12$`, r`$1$`, r`$+\infty$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Multiplie par l'expression conjuguée.",
      solution: r`$\sqrt{x^2+x}-x = \frac{x^2+x-x^2}{\sqrt{x^2+x}+x} = \frac{x}{x\left(\sqrt{1+1/x}+1\right)} = \frac{1}{\sqrt{1+1/x}+1} \to \frac12$.`,
      difficulty: 3,
      skills: ["Expression conjuguée"],
    },
  ],
});

const ch3 = makeChapter("terminale", {
  id: "tle-derivation-convexite",
  number: 3,
  title: "Dérivation, convexité et applications",
  subtitle: "Dérivées composées, dérivée seconde et inégalités",
  theme: "Analyse",
  trimester: 1,
  description:
    "Calculer des dérivées de fonctions composées, utiliser la dérivée seconde pour étudier la convexité et obtenir des inégalités.",
  objectives: [
    "Dériver une fonction composée",
    "Déterminer la convexité d'une fonction avec la dérivée seconde",
    "Repérer un point d'inflexion",
    "Utiliser la convexité pour justifier une inégalité",
  ],
  course: [
    {
      title: "1. Dérivée d'une fonction composée",
      body: r`
Si $u$ est dérivable sur $I$ et $f$ dérivable sur $u(I)$, alors $f \circ u$ est dérivable et :
$$(f \circ u)' = f'(u) \times u'.$$
En particulier :
- $(u^n)' = n u' u^{n-1}$ ;
- $\left(\sqrt u\right)' = \frac{u'}{2\sqrt u}$ ;
- $\left(e^u\right)' = u' e^u$ et $(\ln u)' = \frac{u'}{u}$ ;
- $\left(\frac1u\right)' = -\frac{u'}{u^2}$.

**Exemple.** $f(x) = (3x+1)^4$ : $f'(x) = 4 \times 3(3x+1)^3 = 12(3x+1)^3$.
`,
    },
    {
      title: "2. Convexité et concavité",
      body: r`
Soit $f$ deux fois dérivable sur un intervalle $I$.
- $f$ est **convexe** sur $I$ si et seulement si $f''(x) \ge 0$ pour tout $x \in I$ : la courbe est située en dessous de ses cordes et au-dessus de ses tangentes.
- $f$ est **concave** sur $I$ si et seulement si $f''(x) \le 0$ : la courbe est au-dessus de ses cordes et en dessous de ses tangentes.
- Un point où la convexité change s'appelle **point d'inflexion** : en ce point, la tangente traverse la courbe.

**Exemples.** $x \mapsto x^2$ est convexe sur $\mathbb{R}$ ($f'' = 2 > 0$). $x \mapsto \sqrt x$ est concave sur $]0;+\infty[$ ($f''(x) = -\frac{1}{4x\sqrt x} < 0$). $x \mapsto x^3$ est concave sur $]-\infty;0]$ et convexe sur $[0;+\infty[$ : l'origine est un point d'inflexion. $x \mapsto e^x$ est convexe, $x \mapsto \ln x$ est concave.
`,
    },
    {
      title: "3. Inégalités de convexité",
      body: r`
Si $f$ est convexe sur $I$, sa courbe est au-dessus de chacune de ses tangentes : pour tout $a \in I$,
$$f(x) \ge f(a) + f'(a)(x-a).$$
Si $f$ est concave, l'inégalité est renversée. C'est un outil puissant pour démontrer des inégalités.

**Exemple.** $e^x$ est convexe, donc pour tout $x$ : $e^x \ge e^0 + e^0(x-0) = 1+x$. De même $\ln x \le x-1$ pour $x > 0$ (tangente en $1$ à la courbe concave).
`,
    },
  ],
  methods: [
    {
      title: "Dériver une fonction composée",
      body: r`
On identifie la fonction intérieure $u$ et la fonction extérieure $f$. On calcule $u'$ et $f'$, puis on multiplie $f'(u) \times u'$. On vérifie toujours le domaine de dérivabilité (racine, dénominateur, ln...).
`,
    },
    {
      title: "Étudier la convexité",
      body: r`
1. Calculer $f'$ puis $f''$.
2. Étudier le signe de $f''$ (souvent en factorisant ou avec un tableau de signes).
3. Conclure : convexité là où $f'' \ge 0$, concavité là où $f'' \le 0$, points d'inflexion là où $f''$ change de signe.
`,
    },
    {
      title: "Démontrer une inégalité",
      body: r`
On pose $g(x) = f(x) - (\text{tangente})$ ou on étudie directement la fonction différence. On peut aussi utiliser la convexité d'une fonction de référence pour conclure en une ligne.
`,
    },
  ],
  exercises: [
    {
      title: "Dérivée composée",
      prompt: r`Quelle est la dérivée de $f(x) = \sqrt{x^2+1}$ ?`,
      type: "qcm",
      options: [r`$\frac{1}{2\sqrt{x^2+1}}$`, r`$\frac{x}{\sqrt{x^2+1}}$`, r`$\frac{2x}{\sqrt{x^2+1}}$`, r`$\frac{x}{2\sqrt{x^2+1}}$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`$f = \sqrt u$ avec $u = x^2+1$ : applique $\frac{u'}{2\sqrt u}$.`,
      solution: r`$u' = 2x$, donc $f'(x) = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}$.`,
      difficulty: 1,
      skills: ["Fonction composée"],
    },
    {
      title: "Dérivée de exp(u)",
      prompt: r`Quelle est la dérivée de $f(x) = e^{x^2-3x}$ ?`,
      type: "expression",
      answer: { type: "expression", expected: "(2x-3)*exp(x^2-3x)", variable: "x" },
      hint: r`$(e^u)' = u'e^u$ avec $u = x^2-3x$.`,
      solution: r`$u' = 2x-3$, donc $f'(x) = (2x-3)e^{x^2-3x}$.`,
      difficulty: 2,
      skills: ["Fonction composée", "Exponentielle"],
    },
    {
      title: "Convexité d'un polynôme",
      prompt: r`Soit $f(x) = x^3 - 6x^2 + 5x - 1$. En quel point la courbe admet-elle un point d'inflexion ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: r`$f''(x) = 6x - 12$ : cherche où $f''$ change de signe.`,
      solution: r`$f'(x) = 3x^2-12x+5$ et $f''(x) = 6x-12$. $f''$ s'annule en $x = 2$ en changeant de signe : la courbe admet un point d'inflexion en $x = 2$ (point de coordonnées $(2;-3)$).`,
      difficulty: 2,
      skills: ["Convexité", "Point d'inflexion"],
    },
    {
      title: "Inégalité de convexité",
      prompt: r`En utilisant la convexité de la fonction exponentielle, quelle inégalité est vraie pour tout réel $x$ ?`,
      type: "qcm",
      options: [r`$e^x \le 1+x$`, r`$e^x \ge 1+x$`, r`$e^x \le x$`, r`$e^x \ge 1+x^2$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Compare la courbe de exp à sa tangente en 0.",
      solution: r`$f(x) = e^x$ est convexe ($f'' = e^x > 0$), donc sa courbe est au-dessus de sa tangente en $0$ : $y = f(0)+f'(0)(x-0) = 1+x$. Ainsi $e^x \ge 1+x$ pour tout réel $x$.`,
      difficulty: 2,
      skills: ["Convexité", "Inégalités"],
    },
    {
      title: "Concavité de ln",
      prompt: r`Sur $]0;+\infty[$, la fonction $x \mapsto \ln x$ est :`,
      type: "qcm",
      options: [
        r`Convexe sur $]0\,;\,+\infty[$`,
        r`Concave sur $]0\,;\,+\infty[$`,
        r`Concave puis convexe`,
        r`Ni l'une ni l'autre`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: r`$(\ln x)' = \frac1x$, puis calcule la dérivée seconde.`,
      solution: r`$(\ln x)' = \frac1x$ et $(\ln x)'' = -\frac{1}{x^2} < 0$ pour $x > 0$. La fonction $\ln$ est donc concave sur $]0;+\infty[$.`,
      difficulty: 1,
      skills: ["Convexité"],
    },
    {
      title: "Dérivée de ln(u)",
      prompt: r`Quelle est la dérivée de $f(x) = \ln(x^2+1)$ ?`,
      type: "expression",
      answer: { type: "expression", expected: "2x/(x^2+1)", variable: "x" },
      hint: r`$(\ln u)' = \frac{u'}{u}$.`,
      solution: r`$u = x^2+1$, $u' = 2x$, donc $f'(x) = \frac{2x}{x^2+1}$.`,
      difficulty: 1,
      skills: ["Fonction composée", "Logarithme"],
    },
  ],
});

const ch4 = makeChapter("terminale", {
  id: "tle-logarithme",
  number: 4,
  title: "Fonction logarithme népérien",
  subtitle: "La réciproque de l'exponentielle",
  theme: "Analyse",
  trimester: 2,
  description:
    "Découvrir le logarithme népérien, ses propriétés algébriques, sa dérivée et ses limites, puis résoudre des équations et inéquations.",
  objectives: [
    "Utiliser les propriétés algébriques de ln",
    "Résoudre une équation ou une inéquation avec ln",
    "Calculer des limites avec ln et utiliser les croissances comparées",
    "Étudier une fonction contenant ln",
  ],
  course: [
    {
      title: "1. Définition et propriétés",
      body: r`
La fonction $\ln$ est définie sur $]0;+\infty[$ : c'est la fonction réciproque de la fonction exponentielle. Ainsi, pour $x > 0$ et $y \in \mathbb{R}$ :
$$\ln x = y \iff x = e^y, \qquad \ln(e^y) = y, \qquad e^{\ln x} = x.$$
En particulier $\ln 1 = 0$ et $\ln e = 1$.

**Propriétés algébriques.** Pour $a,b > 0$ et $n \in \mathbb{Z}$ :
$$\ln(ab) = \ln a + \ln b, \qquad \ln\frac ab = \ln a - \ln b, \qquad \ln(a^n) = n\ln a, \qquad \ln\sqrt a = \frac12\ln a.$$

> **Attention.** Il n'y a aucune formule pour $\ln(a+b)$ ni pour $\ln(a-b)$.
`,
    },
    {
      title: "2. Étude de la fonction ln",
      body: r`
$\ln$ est dérivable sur $]0;+\infty[$ et $(\ln x)' = \frac1x > 0$ : la fonction est strictement croissante. De plus :
$$\lim_{x\to 0^+} \ln x = -\infty, \qquad \lim_{x\to+\infty} \ln x = +\infty.$$
La courbe admet l'axe des ordonnées comme asymptote verticale et coupe l'axe des abscisses en $(1;0)$.

**Croissances comparées.** $\lim_{x\to+\infty} \frac{\ln x}{x} = 0$, $\lim_{x\to 0^+} x\ln x = 0$, et plus généralement $\lim_{x\to+\infty} \frac{\ln x}{x^n} = 0$ ($n \ge 1$).

**Logarithme décimal.** $\log x = \frac{\ln x}{\ln 10}$ vérifie $\log(10^n) = n$ : il est utilisé en chimie (pH) ou en acoustique (décibels).
`,
    },
    {
      title: "3. Équations et inéquations",
      body: r`
Avant de résoudre, toujours déterminer l'ensemble de définition (arguments strictement positifs). Ensuite, on utilise la stricte croissance de $\ln$ :
$$\ln A = \ln B \iff A = B, \qquad \ln A < \ln B \iff 0 < A < B.$$
Pour éliminer un $\ln$, on peut exponentier : $\ln A \le \ln B \iff A \le B$.

**Exemple.** $\ln(x-1) + \ln(x+3) = \ln 5$ exige $x > 1$. En regroupant : $\ln((x-1)(x+3)) = \ln 5$, soit $x^2+2x-3 = 5$, $x^2+2x-8 = 0$, d'où $x = 2$ ou $x = -4$. Seule la solution $x = 2$ appartient au domaine.
`,
    },
  ],
  methods: [
    {
      title: "Résoudre une équation avec ln",
      body: r`
1. Déterminer l'ensemble de définition.
2. Regrouper les termes pour obtenir $\ln A = \ln B$ ou $\ln A = c$ (avec $c = \ln e^c$).
3. Résoudre l'équation algébrique.
4. Vérifier l'appartenance des solutions au domaine de définition.
`,
    },
    {
      title: "Lever une indétermination avec ln",
      body: r`
Mettre $\ln x$ en facteur puis utiliser $\lim_{x\to+\infty}\frac{\ln x}{x} = 0$ et $\lim_{x\to+\infty} x = +\infty$ : par exemple $\lim_{x\to+\infty} (x - \ln x) = \lim x\left(1 - \frac{\ln x}{x}\right) = +\infty$.
`,
    },
    {
      title: "Dériver ln(u)",
      body: r`
$(\ln u)' = \frac{u'}{u}$, valable là où $u > 0$. On peut ainsi étudier les variations d'une fonction contenant un logarithme et déterminer ses extremums.
`,
    },
  ],
  exercises: [
    {
      title: "Simplification",
      prompt: r`Que vaut $\ln e^3 + \ln 1 - \ln e^{-2}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5 },
      hint: r`$\ln e^a = a$ et $\ln 1 = 0$.`,
      solution: r`$\ln e^3 = 3$, $\ln 1 = 0$ et $\ln e^{-2} = -2$, donc le résultat est $3 + 0 - (-2) = 5$.`,
      difficulty: 1,
      skills: ["Propriétés de ln"],
    },
    {
      title: "Équation logarithmique",
      prompt: r`Résoudre $\ln(2x-1) = 0$. Quelle est la solution ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1 },
      hint: r`$\ln A = 0 \iff A = 1$.`,
      solution: r`Le domaine est $x > \frac12$. $\ln(2x-1) = 0 \iff 2x-1 = 1 \iff x = 1$. Cette solution est dans le domaine.`,
      difficulty: 1,
      skills: ["Équations"],
    },
    {
      title: "Inéquation logarithmique",
      prompt: r`Quel est l'ensemble des solutions de $\ln x \le 1$ ?`,
      type: "qcm",
      options: [r`$]0\,;\,e]$`, r`$]-\infty\,;\,e]$`, r`$[0\,;\,e]$`, r`$[e\,;\,+\infty[$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$\ln x \le \ln e$ et ln est croissante sur $]0;+\infty[$.`,
      solution: r`$\ln x \le 1 \iff \ln x \le \ln e \iff 0 < x \le e$. Donc $S = ]0\,;\,e]$.`,
      difficulty: 1,
      skills: ["Inéquations"],
    },
    {
      title: "Limite avec ln",
      prompt: r`Que vaut $\lim_{x\to+\infty} \frac{\ln x}{x^2}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0 },
      hint: "Croissances comparées.",
      solution: r`Par croissances comparées, $\frac{\ln x}{x^2} \to 0$ quand $x \to +\infty$.`,
      difficulty: 1,
      skills: ["Croissances comparées"],
    },
    {
      title: "Dérivée de x ln x",
      prompt: r`Soit $f(x) = x\ln x$ définie sur $]0;+\infty[$. Que vaut $f'(x)$ ?`,
      type: "qcm",
      options: [r`$\ln x$`, r`$\ln x + 1$`, r`$1$`, r`$\frac1x$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Utilise la dérivée d'un produit.",
      solution: r`$f'(x) = 1 \times \ln x + x \times \frac1x = \ln x + 1$.`,
      difficulty: 2,
      skills: ["Dérivation"],
    },
    {
      title: "Équation avec deux logarithmes",
      prompt: r`Quelle est la solution de l'équation $\ln(x-1) + \ln(x+3) = \ln 5$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: r`Regroupe en $\ln((x-1)(x+3)) = \ln 5$, puis résous $x^2+2x-8 = 0$.`,
      solution: r`Domaine : $x > 1$. L'équation équivaut à $(x-1)(x+3) = 5$, soit $x^2+2x-8 = 0$. $\Delta = 36$, solutions $x = 2$ et $x = -4$. Seule $x = 2$ est dans le domaine : $S = \{2\}$.`,
      difficulty: 3,
      skills: ["Équations", "Domaine"],
    },
  ],
});

const ch5 = makeChapter("terminale", {
  id: "tle-exponentielle",
  number: 5,
  title: "Fonction exponentielle",
  subtitle: "Croissance, dérivée et limites",
  theme: "Analyse",
  trimester: 2,
  description:
    "Étudier la fonction exponentielle, ses propriétés algébriques et analytiques, et l'utiliser dans des problèmes de modélisation.",
  objectives: [
    "Utiliser les propriétés algébriques de exp",
    "Dériver e^u et étudier les variations d'une fonction avec exp",
    "Calculer des limites avec exp et utiliser les croissances comparées",
    "Résoudre une équation ou une inéquation exponentielle",
  ],
  course: [
    {
      title: "1. Définition et propriétés",
      body: r`
La fonction exponentielle $\exp$ est définie et dérivable sur $\mathbb{R}$, strictement croissante, et c'est la fonction réciproque de $\ln$ :
$$e^x = y \iff x = \ln y\ (y>0), \qquad e^{\ln x} = x\ (x>0), \qquad \ln(e^x) = x.$$
On a $e^0 = 1$, $e^1 = e \approx 2{,}718$.

**Propriétés algébriques.** Pour $a,b \in \mathbb{R}$ :
$$e^{a+b} = e^a e^b, \qquad e^{-a} = \frac{1}{e^a}, \qquad \frac{e^a}{e^b} = e^{a-b}, \qquad (e^a)^n = e^{na}\ (n \in \mathbb{Z}).$$
La fonction exponentielle est l'unique fonction non nulle $f$ telle que $f' = f$ et $f(0) = 1$.
`,
    },
    {
      title: "2. Étude de la fonction exponentielle",
      body: r`
$\exp$ est dérivable sur $\mathbb{R}$ et $(e^x)' = e^x > 0$ : la fonction est strictement croissante et convexe. Ses limites sont :
$$\lim_{x\to-\infty} e^x = 0, \qquad \lim_{x\to+\infty} e^x = +\infty.$$
La courbe admet l'axe des abscisses comme asymptote horizontale en $-\infty$.

**Croissances comparées.** Pour tout $n \ge 1$ :
$$\lim_{x\to+\infty} \frac{e^x}{x} = +\infty, \qquad \lim_{x\to+\infty} \frac{e^x}{x^n} = +\infty, \qquad \lim_{x\to-\infty} x^n e^x = 0.$$

**Composée.** Si $u$ est dérivable, $(e^u)' = u' e^u$.
`,
    },
    {
      title: "3. Équations, inéquations et modélisation",
      body: r`
La stricte croissance de $\exp$ donne :
$$e^A = e^B \iff A = B, \qquad e^A < e^B \iff A < B.$$
Pour résoudre $e^{2x} - 3e^x + 2 = 0$, on pose $X = e^x > 0$ : $X^2-3X+2 = 0$ donne $X = 1$ ou $X = 2$, donc $x = 0$ ou $x = \ln 2$.

**Modélisation.** La solution de $y' = ay$ avec $y(0) = y_0$ est $y(x) = y_0 e^{ax}$. L'exponentielle modélise la croissance d'une population, la désintégration radioactive ou le refroidissement.
`,
    },
  ],
  methods: [
    {
      title: "Simplifier une expression avec exp",
      body: r`
Regrouper les exponentielles d'un même « bloc » : $e^{2x} \times e^{x-1} = e^{3x-1}$, $\frac{e^{3x+1}}{e^x} = e^{2x+1}$. Pour $e^{2x} = (e^x)^2$, on peut poser $X = e^x$.
`,
    },
    {
      title: "Étudier une fonction avec exp",
      body: r`
Calculer $f'(x)$ (souvent un facteur $e^{u(x)}$, toujours strictement positif, reste), étudier son signe et dresser le tableau de variations. Les limites en $\pm\infty$ s'obtiennent par factorisation et croissances comparées.
`,
    },
    {
      title: "Résoudre une inéquation avec exp",
      body: r`
On isole l'exponentielle ou on passe au logarithme : pour $A, B > 0$, $e^A \le B \iff A \le \ln B$. Ne jamais prendre le logarithme d'une quantité de signe inconnu.
`,
    },
  ],
  exercises: [
    {
      title: "Simplification",
      prompt: r`Simplifier $e^{2x} \times e^{-x}$.`,
      type: "expression",
      answer: { type: "expression", expected: "exp(x)", variable: "x" },
      hint: r`$e^a \times e^b = e^{a+b}$.`,
      solution: r`$e^{2x} \times e^{-x} = e^{2x-x} = e^x$.`,
      difficulty: 1,
      skills: ["Propriétés de exp"],
    },
    {
      title: "Équation exponentielle",
      prompt: r`Résoudre $e^{2x+1} = e^{3}$. Quelle est la valeur de $x$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1 },
      hint: "Identifie les exposants.",
      solution: r`$e^{2x+1} = e^3 \iff 2x+1 = 3 \iff x = 1$.`,
      difficulty: 1,
      skills: ["Équations"],
    },
    {
      title: "Limite en −∞",
      prompt: r`Que vaut $\lim_{x\to-\infty} x e^x$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0 },
      hint: "Croissances comparées.",
      solution: r`Par croissances comparées, $\lim_{x\to-\infty} x e^x = 0$.`,
      difficulty: 1,
      skills: ["Croissances comparées"],
    },
    {
      title: "Équation avec changement de variable",
      prompt: r`Résoudre $e^{2x} - 3e^x + 2 = 0$. Quelle est la plus grande solution ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.693147, tolerance: 0.001 },
      hint: r`Pose $X = e^x$ : $X^2-3X+2 = 0$ donne $X = 1$ ou $X = 2$.`,
      solution: r`Avec $X = e^x > 0$ : $X^2-3X+2 = 0$, donc $X = 1$ ou $X = 2$. Cela donne $x = 0$ ou $x = \ln 2$. La plus grande solution est $\ln 2 \approx 0{,}693$.`,
      difficulty: 2,
      skills: ["Changement de variable"],
    },
    {
      title: "Dérivée de x e^x",
      prompt: r`Soit $f(x) = (x+1)e^x$. Quelle est l'expression de $f'(x)$ ?`,
      type: "qcm",
      options: [r`$e^x$`, r`$(x+2)e^x$`, r`$(x+1)e^x$`, r`$xe^x$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Dérivée d'un produit : u′v + uv′.",
      solution: r`$f'(x) = 1 \times e^x + (x+1)e^x = (x+2)e^x$.`,
      difficulty: 2,
      skills: ["Dérivation"],
    },
    {
      title: "Croissance d'une population",
      prompt: r`Une population est modélisée par $P(t) = 200 e^{0{,}05t}$ (en milliers d'individus, $t$ en années). Au bout de combien d'années la population double-t-elle ? (Arrondir à l'unité.)`,
      type: "numeric",
      answer: { type: "numeric", value: 14, tolerance: 0.5 },
      hint: r`Résous $e^{0{,}05t} = 2$, donc $t = \frac{\ln 2}{0{,}05}$.`,
      solution: r`$200e^{0{,}05t} = 400 \iff e^{0{,}05t} = 2 \iff 0{,}05t = \ln 2 \iff t = \frac{\ln 2}{0{,}05} \approx 13{,}86$. La population double au bout d'environ $14$ ans.`,
      difficulty: 2,
      skills: ["Modélisation", "Équations"],
    },
  ],
});

const ch6 = makeChapter("terminale", {
  id: "tle-integration",
  number: 6,
  title: "Calcul intégral",
  subtitle: "Primitives, aires et intégration par parties",
  theme: "Analyse",
  trimester: 3,
  description:
    "Relier primitives et intégrales, calculer des intégrales et des aires, et utiliser l'intégration par parties.",
  objectives: [
    "Déterminer une primitive d'une fonction",
    "Calculer une intégrale et interpréter une aire",
    "Utiliser les propriétés de l'intégrale (linéarité, Chasles, positivité)",
    "Pratiquer une intégration par parties",
  ],
  course: [
    {
      title: "1. Primitives",
      body: r`
Une **primitive** de $f$ sur $I$ est une fonction $F$ dérivable sur $I$ telle que $F' = f$. Toutes les primitives de $f$ diffèrent d'une constante. Les primitives usuelles :
$$ \begin{array}{c|c} f(x) & F(x) \\ \hline x^n\ (n \ne -1) & \frac{x^{n+1}}{n+1} \\ \frac1x & \ln x\ (x>0) \\ e^x & e^x \\ \frac{u'}{u} & \ln u\ (u>0) \\ u'e^u & e^u \\ u'u^n & \frac{u^{n+1}}{n+1} \end{array}$$
**Exemple.** Une primitive de $2x e^{x^2}$ est $e^{x^2}$ ; une primitive de $\frac{2x}{x^2+1}$ est $\ln(x^2+1)$.
`,
    },
    {
      title: "2. Intégrale et aire",
      body: r`
Si $F$ est une primitive de $f$ sur $[a;b]$ (avec $a \le b$), l'**intégrale** de $f$ sur $[a;b]$ est :
$$\int_a^b f(x)\,dx = F(b) - F(a) = [F(x)]_a^b.$$
Si $f \ge 0$ sur $[a;b]$, cette intégrale est l'**aire** (en unités d'aire) du domaine délimité par la courbe de $f$, l'axe des abscisses et les droites $x = a$ et $x = b$.

**Propriétés.** Linéarité : $\int_a^b (\lambda f+g) = \lambda\int_a^b f + \int_a^b g$. Relation de Chasles : $\int_a^c f = \int_a^b f + \int_b^c f$. Positivité : si $f \le g$ sur $[a;b]$, alors $\int_a^b f \le \int_a^b g$.

**Valeur moyenne.** $\mu = \frac{1}{b-a}\int_a^b f(x)\,dx$.
`,
    },
    {
      title: "3. Intégration par parties",
      body: r`
Pour $u$ et $v$ dérivables avec $u'$ et $v'$ continues :
$$\int_a^b u(x)v'(x)\,dx = [u(x)v(x)]_a^b - \int_a^b u'(x)v(x)\,dx.$$
On choisit $u$ de façon à ce que $u'$ soit plus simple, et $v'$ une fonction dont on connaît une primitive.

**Exemple.** $\int_0^1 x e^x\,dx$ : on pose $u = x$ ($u' = 1$) et $v' = e^x$ ($v = e^x$). Alors $\int_0^1 x e^x dx = [xe^x]_0^1 - \int_0^1 e^x dx = e - (e-1) = 1$.
`,
    },
  ],
  methods: [
    {
      title: "Calculer une intégrale",
      body: r`
1. Chercher une primitive $F$ de $f$ (utiliser les formes $u'u^n$, $\frac{u'}{u}$, $u'e^u$).
2. Écrire $\int_a^b f(x)\,dx = [F(x)]_a^b$.
3. Calculer $F(b)-F(a)$ et simplifier la valeur exacte.
`,
    },
    {
      title: "Choisir entre u′/u et ln|u|",
      body: r`
Si le numérateur est (à un coefficient près) la dérivée du dénominateur, la primitive est un logarithme. Vérifier que le dénominateur ne s'annule pas sur l'intervalle : on écrit alors $\ln u$ sans valeur absolue.
`,
    },
    {
      title: "Choisir u et v′ pour une IPP",
      body: r`
- Pour $P(x)e^x$, $P(x)\cos x$, $P(x)\sin x$ avec $P$ polynôme : prendre $u = P(x)$ et dériver le polynôme (autant de fois que nécessaire).
- Pour $P(x)\ln x$ : prendre $u = \ln x$ et $v' = P(x)$.
- Pour $\ln x$ seul : $u = \ln x$, $v' = 1$.
`,
    },
  ],
  exercises: [
    {
      title: "Intégrale d'une puissance",
      prompt: r`Calculer $\int_0^1 x^2\,dx$.`,
      type: "numeric",
      answer: { type: "numeric", value: 0.33333, tolerance: 0.001 },
      hint: r`Une primitive de $x^2$ est $\frac{x^3}{3}$.`,
      solution: r`$\int_0^1 x^2 dx = \left[\frac{x^3}{3}\right]_0^1 = \frac13$.`,
      difficulty: 1,
      skills: ["Primitives"],
    },
    {
      title: "Primitive avec exp",
      prompt: r`Quelle est une primitive de $f(x) = 2x e^{x^2}$ sur $\mathbb{R}$ ?`,
      type: "qcm",
      options: [r`$e^{x^2}$`, r`$\frac{1}{2}e^{x^2}$`, r`$2e^{x^2}$`, r`$x^2 e^{x^2}$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`La dérivée de $e^u$ est $u'e^u$.`,
      solution: r`Avec $u = x^2$, $u' = 2x$, donc la dérivée de $e^{x^2}$ est $2x e^{x^2}$. Une primitive est $e^{x^2}$.`,
      difficulty: 1,
      skills: ["Primitives"],
    },
    {
      title: "Intégrale avec ln",
      prompt: r`Calculer $\int_1^e \frac{1}{x}\,dx$.`,
      type: "numeric",
      answer: { type: "numeric", value: 1 },
      hint: r`Une primitive de $\frac1x$ est $\ln x$ sur $]0;+\infty[$.`,
      solution: r`$\int_1^e \frac{1}{x}dx = [\ln x]_1^e = \ln e - \ln 1 = 1 - 0 = 1$.`,
      difficulty: 1,
      skills: ["Primitives"],
    },
    {
      title: "Aire sous une courbe",
      prompt: r`Soit $f(x) = x^2$ sur $[0;3]$. Quelle est l'aire, en unités d'aire, du domaine délimité par la courbe de $f$, l'axe des abscisses et les droites $x = 0$ et $x = 3$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 9 },
      hint: r`Calcule $\int_0^3 x^2\,dx$.`,
      solution: r`Comme $f \ge 0$, l'aire vaut $\int_0^3 x^2 dx = \left[\frac{x^3}{3}\right]_0^3 = \frac{27}{3} = 9$ unités d'aire.`,
      difficulty: 2,
      skills: ["Aires"],
    },
    {
      title: "Intégration par parties",
      prompt: r`Calculer $\int_1^e \ln x\,dx$.`,
      type: "numeric",
      answer: { type: "numeric", value: 1 },
      hint: r`Utilise $u = \ln x$ et $v' = 1$.`,
      solution: r`Avec $u = \ln x$, $u' = \frac1x$, $v' = 1$, $v = x$ : $\int_1^e \ln x dx = [x\ln x]_1^e - \int_1^e 1\,dx = e - (e-1) = 1$.`,
      difficulty: 3,
      skills: ["IPP"],
    },
    {
      title: "Valeur moyenne",
      prompt: r`Quelle est la valeur moyenne de $f(x) = 2x$ sur $[0;2]$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2 },
      hint: r`$\mu = \frac{1}{2-0}\int_0^2 2x\,dx$.`,
      solution: r`$\int_0^2 2x\,dx = [x^2]_0^2 = 4$, donc $\mu = \frac{4}{2} = 2$.`,
      difficulty: 2,
      skills: ["Valeur moyenne"],
    },
  ],
});

const ch7 = makeChapter("terminale", {
  id: "tle-espace",
  number: 7,
  title: "Géométrie dans l'espace",
  subtitle: "Vecteurs, plans, orthogonalité et distances",
  theme: "Géométrie",
  trimester: 2,
  description:
    "Se repérer dans l'espace, caractériser droites et plans par des équations, calculer des produits scalaires et des distances.",
  objectives: [
    "Déterminer une équation cartésienne de plan",
    "Caractériser l'orthogonalité d'une droite et d'un plan",
    "Calculer un produit scalaire et une distance dans l'espace",
    "Déterminer l'intersection de deux plans ou d'une droite et d'un plan",
  ],
  course: [
    {
      title: "1. Vecteurs et plans de l'espace",
      body: r`
Dans un repère orthonormé de l'espace, un point a trois coordonnées. Un **plan** de l'espace est défini par un point $A$ et deux vecteurs non colinéaires $\vec u$ et $\vec v$. Un vecteur $\vec n$ est **normal** au plan s'il est orthogonal à $\vec u$ et à $\vec v$.

Le plan passant par $A(x_A;y_A;z_A)$ et de vecteur normal $\vec n(a;b;c)$ a pour **équation cartésienne** :
$$a(x-x_A) + b(y-y_A) + c(z-z_A) = 0, \qquad \text{soit} \qquad ax+by+cz+d = 0.$$

**Exemple.** Le plan passant par $A(1;2;3)$ et normal à $\vec n(2;-1;4)$ : $2(x-1)-(y-2)+4(z-3) = 0$, soit $2x-y+4z-12 = 0$.
`,
    },
    {
      title: "2. Produit scalaire et orthogonalité",
      body: r`
Si $\vec u(x;y;z)$ et $\vec v(x';y';z')$, alors $\vec u \cdot \vec v = xx'+yy'+zz'$ et $\|\vec u\| = \sqrt{x^2+y^2+z^2}$.

**Orthogonalité.**
- $\vec u \perp \vec v \iff \vec u \cdot \vec v = 0$.
- Une droite de vecteur directeur $\vec u$ est orthogonale à un plan de vecteur normal $\vec n$ si et seulement si $\vec u$ et $\vec n$ sont colinéaires.
- Une droite de vecteur directeur $\vec u$ est parallèle à un plan de vecteur normal $\vec n$ si et seulement si $\vec u \cdot \vec n = 0$.
`,
    },
    {
      title: "3. Distances et intersections",
      body: r`
La distance d'un point $M(x_0;y_0;z_0)$ au plan $\mathcal P : ax+by+cz+d = 0$ est :
$$d(M,\mathcal P) = \frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}.$$
**Intersection d'une droite et d'un plan.** On écrit une représentation paramétrique de la droite, on remplace $x,y,z$ dans l'équation du plan et on résout l'équation en le paramètre $t$. Si $t$ est unique, il y a un point d'intersection ; si l'équation n'a pas de solution, la droite est strictement parallèle au plan ; si elle est toujours vraie, la droite est contenue dans le plan.
`,
    },
  ],
  methods: [
    {
      title: "Déterminer un vecteur normal à un plan",
      body: r`
Si on connaît deux vecteurs directeurs $\vec u$ et $\vec v$ du plan, un vecteur normal $\vec n(a;b;c)$ vérifie le système $\vec n\cdot\vec u = 0$ et $\vec n\cdot\vec v = 0$. On choisit une valeur simple pour une inconnue et on résout.
`,
    },
    {
      title: "Étudier la position relative de deux plans",
      body: r`
Deux plans de normaux $\vec n_1$ et $\vec n_2$ sont parallèles si et seulement si $\vec n_1$ et $\vec n_2$ sont colinéaires. Ils sont confondus si leurs équations sont proportionnelles ; sinon ils sont parallèles strictement, ou sécants suivant une droite dont on peut donner une représentation paramétrique.
`,
    },
    {
      title: "Utiliser une représentation paramétrique",
      body: r`
Une droite passant par $A(x_A;y_A;z_A)$ et de vecteur directeur $\vec u(a;b;c)$ est l'ensemble des points $M$ tels que $\overrightarrow{AM} = t\vec u$, $t \in \mathbb{R}$, soit $x = x_A+at$, $y = y_A+bt$, $z = z_A+ct$.
`,
    },
  ],
  exercises: [
    {
      title: "Équation de plan",
      prompt: r`Le plan passant par $A(1;2;3)$ et de vecteur normal $\vec n(2;-1;4)$ a pour équation $2x - y + 4z + d = 0$. Que vaut $d$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -12 },
      hint: "Remplace x, y, z par les coordonnées de A.",
      solution: r`$2(1) - 2 + 4(3) + d = 0$ donne $2 - 2 + 12 + d = 0$, donc $d = -12$.`,
      difficulty: 1,
      skills: ["Équation de plan"],
    },
    {
      title: "Produit scalaire dans l'espace",
      prompt: r`$\vec u(1;-2;3)$ et $\vec v(4;1;-2)$. Que vaut $\vec u \cdot \vec v$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -4 },
      hint: "xx′ + yy′ + zz′.",
      solution: r`$\vec u\cdot\vec v = 1 \times 4 + (-2) \times 1 + 3 \times (-2) = 4 - 2 - 6 = -4$.`,
      difficulty: 1,
      skills: ["Produit scalaire"],
    },
    {
      title: "Distance d'un point à un plan",
      prompt: r`Quelle est la distance du point $M(1;1;1)$ au plan d'équation $2x - 2y + z + 3 = 0$ ? (Donner une valeur approchée.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.33333, tolerance: 0.01 },
      hint: r`$d = \frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$.`,
      solution: r`$d = \frac{|2 - 2 + 1 + 3|}{\sqrt{4+4+1}} = \frac{4}{3} \approx 1{,}33$.`,
      difficulty: 2,
      skills: ["Distance"],
    },
    {
      title: "Droite orthogonale à un plan",
      prompt: r`Une droite a pour vecteur directeur $\vec u(1;2;-1)$. Lequel de ces vecteurs est un vecteur normal d'un plan orthogonal à cette droite ?`,
      type: "qcm",
      options: [r`$(2;1;1)$`, r`$(1;2;-1)$`, r`$(1;-2;1)$`, r`$(1;1;1)$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Le vecteur normal doit être colinéaire au vecteur directeur de la droite.",
      solution: r`Une droite est orthogonale à un plan lorsque son vecteur directeur est colinéaire au vecteur normal du plan. Ici $\vec u(1;2;-1)$ convient : c'est un vecteur normal possible.`,
      difficulty: 1,
      skills: ["Orthogonalité"],
    },
    {
      title: "Intersection droite-plan",
      prompt: r`La droite $\mathcal D$ a pour représentation paramétrique $x = 1+t$, $y = 2t$, $z = -1+t$ et le plan $\mathcal P$ a pour équation $x + y + z = 3$. En quel paramètre $t$ la droite coupe-t-elle le plan ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.75, tolerance: 0.001 },
      hint: "Remplace x, y, z par leurs expressions dans l'équation du plan.",
      solution: r`$(1+t) + 2t + (-1+t) = 3 \iff 4t = 3 \iff t = \frac34 = 0{,}75$. Le point d'intersection est $\left(\frac74;\frac32;-\frac14\right)$.`,
      difficulty: 2,
      skills: ["Intersection"],
    },
    {
      title: "Plans parallèles",
      prompt: r`Les plans d'équations $x - 2y + 3z + 1 = 0$ et $2x - 4y + 6z - 5 = 0$ sont :`,
      type: "qcm",
      options: [
        r`Sécants suivant une droite`,
        r`Confondus`,
        r`Strictement parallèles`,
        r`Orthogonaux`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: "Compare les vecteurs normaux, puis regarde si les équations sont proportionnelles.",
      solution: r`Les vecteurs normaux $(1;-2;3)$ et $(2;-4;6) = 2(1;-2;3)$ sont colinéaires : les plans sont parallèles. Mais $(2;-4;6;-5)$ n'est pas proportionnel à $(1;-2;3;1)$ (on aurait dû avoir $-5 = 2 \times 1$). Ils sont donc strictement parallèles.`,
      difficulty: 2,
      skills: ["Plans"],
    },
  ],
});

const ch8 = makeChapter("terminale", {
  id: "tle-probabilites",
  number: 8,
  title: "Combinatoire, loi binomiale et échantillonnage",
  subtitle: "Compter, modéliser et estimer",
  theme: "Probabilités",
  trimester: 3,
  description:
    "Maîtriser les outils de dénombrement, approfondir la loi binomiale et utiliser les intervalles de fluctuation pour prendre une décision.",
  objectives: [
    "Utiliser les combinaisons et la formule du binôme",
    "Reconnaître et utiliser une loi binomiale",
    "Déterminer un intervalle de fluctuation asymptotique",
    "Estimer une proportion inconnue par un intervalle de confiance",
  ],
  course: [
    {
      title: "1. Dénombrement",
      body: r`
- **Principe multiplicatif** : si une expérience se déroule en $k$ étapes avec $n_1, \dots, n_k$ possibilités, il y a $n_1 \times \dots \times n_k$ issues.
- **Factorielle** : $n! = n \times (n-1) \times \dots \times 1$ avec $0! = 1$.
- **Permutations** de $n$ objets : $n!$.
- **Arrangements** de $k$ objets parmi $n$ : $n(n-1)\dots(n-k+1) = \frac{n!}{(n-k)!}$.
- **Combinaisons** (choix de $k$ objets parmi $n$, sans ordre) : $\binom nk = \frac{n!}{k!(n-k)!}$.

**Formule du binôme.** $(a+b)^n = \sum_{k=0}^n \binom nk a^k b^{n-k}$. En particulier $\sum_{k=0}^n \binom nk = 2^n$.
`,
    },
    {
      title: "2. Loi binomiale",
      body: r`
Répéter $n$ fois, de manière indépendante, une même épreuve n'ayant que deux issues (succès de probabilité $p$, échec de probabilité $1-p$) définit un schéma de Bernoulli. La variable $X$ égale au nombre de succès suit la loi binomiale $\mathcal B(n;p)$ :
$$P(X = k) = \binom nk p^k (1-p)^{n-k}, \qquad E(X) = np, \qquad V(X) = np(1-p).$$
Pour calculer $P(X \ge a)$, on utilise souvent le complémentaire : $P(X \ge a) = 1 - P(X \le a-1)$.
`,
    },
    {
      title: "3. Fluctuation et estimation",
      body: r`
Soit $X_n$ le nombre de succès dans un schéma de Bernoulli de paramètres $n$ et $p$, et $F_n = \frac{X_n}{n}$ la fréquence de succès. L'**intervalle de fluctuation asymptotique** au seuil de $95\%$ est :
$$\left[p - 1{,}96\sqrt{\frac{p(1-p)}{n}}\,;\,p + 1{,}96\sqrt{\frac{p(1-p)}{n}}\right].$$
**Prise de décision.** Si la fréquence observée appartient à cet intervalle, on ne rejette pas l'hypothèse selon laquelle la proportion vaut $p$ (au seuil de $5\%$).

**Intervalle de confiance.** Pour estimer une proportion inconnue $p$ à partir d'une fréquence observée $f$ sur un échantillon de taille $n$, l'intervalle $\left[f - \frac{1}{\sqrt n}\,;\,f + \frac{1}{\sqrt n}\right]$ est un intervalle de confiance au niveau d'environ $95\%$.
`,
    },
  ],
  methods: [
    {
      title: "Utiliser les combinaisons",
      body: r`
Poser la question : « l'ordre compte-t-il ? »
- Oui, et on utilise tous les objets : factorielle.
- Oui, mais seulement une partie : arrangements.
- Non : combinaisons $\binom nk$.
`,
    },
    {
      title: "Calculer une probabilité binomiale",
      body: r`
Identifier $n$, $p$ et l'événement demandé, puis écrire la somme des $P(X = k)$ correspondants ou utiliser le complémentaire. Pour « au moins un », $P(X \ge 1) = 1 - P(X = 0)$.
`,
    },
    {
      title: "Prendre une décision à partir d'un échantillon",
      body: r`
1. Calculer la fréquence observée $f$.
2. Calculer l'intervalle de fluctuation asymptotique (vérifier $n \ge 30$, $np \ge 5$, $n(1-p) \ge 5$).
3. Comparer : si $f$ appartient à l'intervalle, on valide l'hypothèse ; sinon, on la rejette au seuil de $5\%$.
`,
    },
  ],
  exercises: [
    {
      title: "Combinaisons",
      prompt: r`Que vaut $\binom{6}{2}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 15 },
      hint: r`$\binom nk = \frac{n!}{k!(n-k)!}$.`,
      solution: r`$\binom62 = \frac{6 \times 5}{2} = 15$.`,
      difficulty: 1,
      skills: ["Combinaisons"],
    },
    {
      title: "Dénombrement",
      prompt: r`Un code est formé de $4$ chiffres distincts choisis parmi $0,\dots,9$. Combien de codes existe-t-il ?`,
      type: "qcm",
      options: [r`$10^4$`, r`$\binom{10}{4}$`, r`$10 \times 9 \times 8 \times 7$`, r`$4!$`],
      answer: { type: "qcm", correct: [2] },
      hint: "L'ordre compte et les chiffres ne se répètent pas.",
      solution: r`On choisit le premier chiffre ($10$ possibilités), le deuxième ($9$), le troisième ($8$), le quatrième ($7$) : $10 \times 9 \times 8 \times 7 = 5040$ codes.`,
      difficulty: 2,
      skills: ["Dénombrement"],
    },
    {
      title: "Loi binomiale",
      prompt: r`$X$ suit la loi binomiale $\mathcal B(6;0{,}2)$. Calculer $P(X = 1)$ (arrondi à $10^{-3}$).`,
      type: "numeric",
      answer: { type: "numeric", value: 0.393, tolerance: 0.002 },
      hint: r`$\binom61 \times 0{,}2 \times 0{,}8^5$.`,
      solution: r`$P(X = 1) = \binom61 \times 0{,}2^1 \times 0{,}8^5 = 6 \times 0{,}2 \times 0{,}32768 = 0{,}393216 \approx 0{,}393$.`,
      difficulty: 2,
      skills: ["Loi binomiale"],
    },
    {
      title: "Événement « au moins »",
      prompt: r`$X$ suit la loi binomiale $\mathcal B(10;0{,}3)$. Que vaut $P(X \ge 1)$ ?`,
      type: "qcm",
      options: [r`$1 - 0{,}7^{10}$`, r`$0{,}7^{10}$`, r`$1 - 0{,}3^{10}$`, r`$10 \times 0{,}3$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$P(X \ge 1) = 1 - P(X = 0)$.`,
      solution: r`$P(X \ge 1) = 1 - P(X = 0) = 1 - \binom{10}{0} 0{,}3^0 \times 0{,}7^{10} = 1 - 0{,}7^{10}$.`,
      difficulty: 2,
      skills: ["Complémentaire"],
    },
    {
      title: "Intervalle de fluctuation",
      prompt: r`Dans une population, la proportion d'un caractère vaut $p = 0{,}5$. Sur un échantillon de taille $n = 100$, quel est le rayon de l'intervalle de fluctuation asymptotique au seuil de $95\%$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.098, tolerance: 0.002 },
      hint: r`Rayon $= 1{,}96\sqrt{\frac{p(1-p)}{n}}$.`,
      solution: r`$1{,}96\sqrt{\frac{0{,}5 \times 0{,}5}{100}} = 1{,}96 \times 0{,}05 = 0{,}098$. L'intervalle est $[0{,}402\,;\,0{,}598]$.`,
      difficulty: 2,
      skills: ["Fluctuation"],
    },
    {
      title: "Intervalle de confiance",
      prompt: r`Sur un échantillon de taille $n = 400$, on observe une fréquence $f = 0{,}6$. Quel est l'intervalle de confiance au niveau $95\%$ ? (Donner la borne inférieure.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.55, tolerance: 0.001 },
      hint: r`$f - \frac{1}{\sqrt n}$.`,
      solution: r`$\frac{1}{\sqrt{400}} = \frac{1}{20} = 0{,}05$, donc l'intervalle de confiance est $[0{,}6 - 0{,}05\,;\,0{,}6 + 0{,}05] = [0{,}55\,;\,0{,}65]$. La borne inférieure est $0{,}55$.`,
      difficulty: 2,
      skills: ["Confiance"],
    },
  ],
});

const terminaleGrandsLycees = { ...grandsLyceesTerminaleA, ...grandsLyceesTerminaleB };
const terminaleBanque = {
  ...banqueTerminale1,
  ...banqueTerminale2,
  ...banqueTerminale3,
  ...banqueTerminale4,
};

const coursTerminale = {
  ...coursTerminale1a,
  ...coursTerminale1b,
  ...coursTerminale2,
  ...coursTerminale3,
  ...coursTerminale4a,
  ...coursTerminale4b,
};

export const terminaleChapters: Chapter[] = [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8].map((chapter) =>
  enrichChapter(
    extendChapter(chapter, [
      ...(terminaleExtras[chapter.id] ?? []),
      ...(terminaleGrandsLycees[chapter.id] ?? []),
      ...(terminaleBanque[chapter.id] ?? []),
    ]),
    coursTerminale[chapter.id],
  ),
);
