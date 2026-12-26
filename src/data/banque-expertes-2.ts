import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'exercices supplémentaire — Terminale, spécialité Mathématiques expertes.
 * Chapitres : arithmétique (congruences) et arithmétique (PGCD, Bézout, Gauss, Fermat).
 */
export const banqueExpertes2: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "exp-arithmetique-congruences": [
    {
      title: "Congruence modulo 7 : choisir un représentant",
      prompt: r`Parmi les nombres suivants, lequel est congru à $-3$ modulo $7$ ?`,
      type: "qcm",
      options: [r`$3$`, r`$4$`, r`$7$`, r`$10$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`Ajoute $7$ à $-3$ pour te ramener à un nombre compris entre $0$ et $6$.`,
      solution: r`Deux entiers sont congrus modulo $7$ si leur différence est un multiple de $7$. On a :
$$-3 + 7 = 4,$$
donc $-3 \equiv 4 \pmod 7$, et $4$ est bien le reste de la division euclidienne de $-3$ par $7$ (écriture $-3 = 7 \times (-1) + 4$).

Vérifions les autres propositions : $3 \equiv 3 \pmod 7$, $7 \equiv 0 \pmod 7$ et $10 = 7 + 3 \equiv 3 \pmod 7$. Aucune n'est congrue à $-3$.

**Réponse finale :** $-3 \equiv 4 \pmod 7$, donc la bonne réponse est $4$.`,
      difficulty: 1,
      skills: ["Congruences", "Reste d'un entier relatif"],
    },
    {
      title: "Reste de 1234 par le critère de divisibilité par 9",
      prompt: r`Quel est le reste de la division euclidienne de $1234$ par $9$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1, tolerance: 0 },
      hint: r`$10 \equiv 1 \pmod 9$, donc un nombre est congru à la somme de ses chiffres modulo $9$.`,
      solution: r`Comme $10 \equiv 1 \pmod 9$, on a $10^k \equiv 1 \pmod 9$ pour tout $k$, donc tout nombre est congru à la somme de ses chiffres modulo $9$.
$$1234 \equiv 1 + 2 + 3 + 4 = 10 \equiv 1 \pmod 9.$$
Le reste de $1234$ par $9$ est donc $1$. On vérifie : $1234 = 9 \times 137 + 1$.

**Réponse finale :** le reste est $1$.`,
      difficulty: 1,
      skills: ["Congruences", "Critère de divisibilité"],
    },
    {
      title: "Puissance de 2 modulo 11",
      prompt: r`Quel est le reste de la division euclidienne de $2^6$ par $11$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 9, tolerance: 0 },
      hint: r`Calcule d'abord $2^5 = 32$ modulo $11$, puis multiplie par $2$.`,
      solution: r`On a $2^5 = 32 = 3 \times 11 - 1 \equiv -1 \pmod{11}$. En multipliant par $2$ :
$$2^6 = 2 \times 2^5 \equiv 2 \times (-1) = -2 \equiv 9 \pmod{11}.$$
Comme $0 \le 9 < 11$, le reste est $9$. On vérifie : $2^6 = 64 = 11 \times 5 + 9$.

**Réponse finale :** le reste est $9$.`,
      difficulty: 1,
      skills: ["Congruences", "Puissances"],
    },
    {
      title: "Chiffre des unités de 4 puissance 10",
      prompt: r`Quel est le chiffre des unités de $4^{10}$ ? (Répondre par un seul chiffre.)`,
      type: "short",
      answer: { type: "short", accepted: ["6"] },
      hint: r`Le chiffre des unités est le reste modulo $10$. Calcule $4^1$, $4^2$, $4^3$ modulo $10$ et repère le cycle.`,
      solution: r`Le chiffre des unités de $4^{10}$ est le reste de $4^{10}$ dans la division par $10$. Calculons les puissances successives modulo $10$ :
$$4^1 \equiv 4, \qquad 4^2 = 16 \equiv 6, \qquad 4^3 \equiv 6 \times 4 = 24 \equiv 4, \qquad 4^4 \equiv 6 \pmod{10}.$$
Les restes alternent $4, 6, 4, 6, \dots$ : pour un exposant pair, le reste vaut $6$. Comme $10$ est pair, $4^{10} \equiv 6 \pmod{10}$.

**Réponse finale :** le chiffre des unités de $4^{10}$ est $6$.`,
      difficulty: 1,
      skills: ["Congruences", "Cycle des puissances"],
    },
    {
      title: "Reconnaître des congruences vraies",
      prompt: r`Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`$18 \equiv 0 \pmod 6$`,
        r`$21 \equiv 1 \pmod 5$`,
        r`$14 \equiv 4 \pmod 6$`,
        r`$10 \equiv -1 \pmod 3$`,
        r`$9 \equiv 2 \pmod 4$`,
      ],
      answer: { type: "multi", correct: [0, 1] },
      hint: r`$a \equiv b \pmod n$ signifie que $n$ divise $a - b$. Teste chaque différence.`,
      solution: r`On teste si le modulus divise la différence $a - b$ :
- $18 - 0 = 18 = 6 \times 3$ : vraie.
- $21 - 1 = 20 = 5 \times 4$ : vraie.
- $14 - 4 = 10$, et $6 \nmid 10$ : fausse (en réalité $14 \equiv 2 \pmod 6$).
- $10 - (-1) = 11$, et $3 \nmid 11$ : fausse (en réalité $10 \equiv 1 \pmod 3$).
- $9 - 2 = 7$, et $4 \nmid 7$ : fausse (en réalité $9 \equiv 1 \pmod 4$).

Seules les deux premières affirmations sont vraies.

**Réponse finale :** $18 \equiv 0 \pmod 6$ et $21 \equiv 1 \pmod 5$.`,
      difficulty: 1,
      skills: ["Congruences", "Définition"],
    },
    {
      title: "Puissance de 2 modulo 9",
      prompt: r`Quel est le reste de la division euclidienne de $2^{40}$ par $9$ ?`,
      type: "qcm",
      options: [r`$1$`, r`$4$`, r`$7$`, r`$8$`],
      answer: { type: "qcm", correct: [2] },
      hint: r`Calcule $2^6 = 64$ modulo $9$, puis écris $40 = 6 \times 6 + 4$.`,
      solution: r`On cherche un reste simple : $2^6 = 64 = 9 \times 7 + 1 \equiv 1 \pmod 9$. La période divise donc $6$. Écrivons $40 = 6 \times 6 + 4$ :
$$2^{40} = (2^6)^6 \times 2^4 \equiv 1^6 \times 16 \equiv 7 \pmod 9.$$
Comme $2^4 = 16 = 9 + 7$, le reste est $7$. Les autres valeurs ne correspondent pas : $1$ serait le reste de $2^{6k}$, $4$ celui de $2^{6k+2}$ et $8$ celui de $2^{6k+3}$.

**Réponse finale :** le reste est $7$.`,
      difficulty: 2,
      skills: ["Congruences", "Puissances", "Cycle"],
    },
    {
      title: "Puissance de 3 modulo 8",
      prompt: r`Quel est le reste de la division euclidienne de $3^{100}$ par $8$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1, tolerance: 0 },
      hint: r`Remarque que $3^2 = 9 \equiv 1 \pmod 8$ et que $100$ est pair.`,
      solution: r`On a $3^2 = 9 = 8 + 1 \equiv 1 \pmod 8$. Comme $100 = 2 \times 50$,
$$3^{100} = (3^2)^{50} \equiv 1^{50} = 1 \pmod 8.$$
Le reste de $3^{100}$ par $8$ est donc $1$.

**Réponse finale :** le reste est $1$.`,
      difficulty: 2,
      skills: ["Congruences", "Puissances"],
    },
    {
      title: "Puissance de 4 modulo 7",
      prompt: r`Quel est le reste de la division euclidienne de $4^{50}$ par $7$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: r`Calcule $4^3$ modulo $7$, puis écris $50 = 3 \times 16 + 2$.`,
      solution: r`Calculons les premières puissances de $4$ modulo $7$ : $4^1 \equiv 4$, $4^2 = 16 \equiv 2$, $4^3 \equiv 2 \times 4 = 8 \equiv 1 \pmod 7$. La période divise $3$. Or $50 = 3 \times 16 + 2$, donc
$$4^{50} = (4^3)^{16} \times 4^2 \equiv 1^{16} \times 16 \equiv 2 \pmod 7.$$
Le reste est $2$.

**Réponse finale :** le reste est $2$.`,
      difficulty: 2,
      skills: ["Congruences", "Puissances", "Cycle"],
    },
    {
      title: "Inverse de 5 modulo 12",
      prompt: r`Quel entier $u$ compris entre $1$ et $11$ vérifie $5u \equiv 1 \pmod{12}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: r`Cherche un multiple de $5$ qui vaut $1$ modulo $12$, c'est-à-dire $25$, $37$, $49$…`,
      solution: r`On cherche $u \in \{1, \dots, 11\}$ tel que $12 \mid (5u - 1)$. Pour $u = 5$ :
$$5 \times 5 = 25 = 2 \times 12 + 1 \equiv 1 \pmod{12}.$$
Donc $5$ est solution. C'est la seule modulo $12$ : si $5u \equiv 5u' \equiv 1 \pmod{12}$, alors $12 \mid 5(u - u')$ et, comme $\operatorname{PGCD}(5, 12) = 1$, le théorème de Gauss donne $12 \mid (u - u')$, donc $u = u'$ dans $\{1, \dots, 11\}$.

**Réponse finale :** $u = 5$.`,
      difficulty: 2,
      skills: ["Inverse modulaire", "Congruences"],
    },
    {
      title: "Solutions d'une congruence linéaire",
      prompt: r`Les solutions de la congruence $3x \equiv 2 \pmod 7$ sont tous les entiers d'une certaine forme. Donner une expression de ces solutions en fonction d'un entier $n$ : un entier $x$ est solution si et seulement si $x = \ldots$ (utiliser la lettre $n$ comme paramètre ; par exemple $2+5*n$).`,
      type: "expression",
      answer: { type: "expression", expected: "3+7*n", variable: "n" },
      hint: r`Cherche l'inverse de $3$ modulo $7$ : c'est $5$, car $3 \times 5 = 15 \equiv 1 \pmod 7$. Multiplie les deux membres par $5$.`,
      solution: r`Comme $3 \times 5 = 15 = 2 \times 7 + 1$, on a $3 \times 5 \equiv 1 \pmod 7$ : $5$ est l'inverse de $3$ modulo $7$. En multipliant les deux membres de $3x \equiv 2 \pmod 7$ par $5$ :
$$x \equiv 5 \times 2 = 10 \equiv 3 \pmod 7.$$
Les solutions sont donc tous les entiers de la forme $x = 3 + 7n$ avec $n \in \mathbb{Z}$. Vérification : $3(3 + 7n) = 9 + 21n \equiv 2 \pmod 7$.

**Réponse finale :** $x = 3 + 7n$ avec $n \in \mathbb{Z}$.`,
      difficulty: 2,
      skills: ["Congruences", "Inverse modulaire", "Équation"],
    },
    {
      title: "Vrai ou faux : 2 puissance 10 modulo 11",
      prompt: r`L'affirmation « $2^{10} \equiv 1 \pmod{11}$ » est-elle vraie ou fausse ? (Répondre par VRAI ou FAUX.)`,
      type: "short",
      answer: { type: "short", accepted: ["vrai", "v"] },
      hint: r`$11$ est premier et ne divise pas $2$ : le petit théorème de Fermat s'applique. Sinon, calcule $2^{10} = 1024$ et divise-le par $11$.`,
      solution: r`$11$ est un nombre premier qui ne divise pas $2$. D'après le petit théorème de Fermat, $2^{10} \equiv 1 \pmod{11}$.

On le vérifie directement : $2^{10} = 1024 = 11 \times 93 + 1$, car $11 \times 93 = 1023$. Donc $2^{10} \equiv 1 \pmod{11}$ : l'affirmation est vraie.

**Réponse finale :** VRAI.`,
      difficulty: 2,
      skills: ["Petit théorème de Fermat", "Congruences"],
    },
    {
      title: "Parité et divisibilité par 3 pour tout entier n",
      prompt: r`Pour tout entier naturel $n$, quelles affirmations sont vraies ?`,
      type: "multi",
      options: [
        r`$n(n+1)$ est pair.`,
        r`$n^3 - n$ est divisible par $3$.`,
        r`$n^2 \equiv 1 \pmod 3$ pour tout $n$.`,
        r`$(n+1)^2 \equiv n^2 + 1 \pmod 2$.`,
        r`$n^2 + n + 1$ est divisible par $3$ pour tout $n$.`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Pour les affirmations fausses, cherche un contre-exemple en testant $n = 0, 1, 2$ ou $3$. Pour $n^3 - n$, factorise : $n^3 - n = n(n-1)(n+1)$.`,
      solution: r`Examinons chaque affirmation :
- $n(n+1)$ est le produit de deux entiers consécutifs : l'un des deux est pair, donc le produit est pair. Vraie.
- $n^3 - n = n(n-1)(n+1)$ est le produit de trois entiers consécutifs : l'un d'eux est divisible par $3$, donc $3 \mid (n^3 - n)$. Vraie.
- Pour $n = 3$, $n^2 = 9 \equiv 0 \pmod 3$, donc $n^2 \equiv 1 \pmod 3$ est faux en général. Fausse.
- $(n+1)^2 = n^2 + 2n + 1 \equiv n^2 + 1 \pmod 2$ car $2n$ est pair. Vraie.
- Pour $n = 0$, $n^2 + n + 1 = 1$ n'est pas divisible par $3$. Fausse (de même $n = 2$ donne $7$).

Les affirmations vraies sont donc la première, la deuxième et la quatrième.

**Réponse finale :** $n(n+1)$ pair ; $3 \mid (n^3 - n)$ ; $(n+1)^2 \equiv n^2 + 1 \pmod 2$.`,
      difficulty: 3,
      skills: ["Congruences", "Disjonction de cas", "Factorisation"],
    },
    {
      title: "Reste de 2 puissance 50 plus 3 puissance 50 modulo 5",
      prompt: r`Quel est le reste de la division euclidienne de $2^{50} + 3^{50}$ par $5$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$1$`, r`$3$`, r`$4$`],
      answer: { type: "qcm", correct: [2] },
      hint: r`$2^4 \equiv 1 \pmod 5$ et $3^4 \equiv 1 \pmod 5$ ; écris $50 = 4 \times 12 + 2$.`,
      solution: r`Modulo $5$, on a $2^4 = 16 \equiv 1$ et $3^4 = 81 \equiv 1$. Comme $50 = 4 \times 12 + 2$ :
$$2^{50} = (2^4)^{12} \times 2^2 \equiv 1 \times 4 = 4 \pmod 5,$$
$$3^{50} = (3^4)^{12} \times 3^2 \equiv 1 \times 9 \equiv 4 \pmod 5.$$
En additionnant : $2^{50} + 3^{50} \equiv 4 + 4 = 8 \equiv 3 \pmod 5$. Le reste est $3$. (Remarque : la somme n'est donc pas divisible par $5$, contrairement à ce que suggérerait l'option $0$.)

**Réponse finale :** le reste est $3$.`,
      difficulty: 3,
      skills: ["Congruences", "Puissances", "Somme"],
    },
    {
      title: "Reste de 7 puissance impaire modulo 8",
      prompt: r`Pour tout entier naturel $n$, quel est le reste de la division euclidienne de $7^{2n+1}$ par $8$ ?`,
      type: "qcm",
      options: [r`$1$`, r`$3$`, r`$5$`, r`$7$`],
      answer: { type: "qcm", correct: [3] },
      hint: r`Remplace $7$ par $-1$ : que vaut $(-1)^{2n+1}$ ?`,
      solution: r`On a $7 \equiv -1 \pmod 8$. Or $2n+1$ est un exposant impair, donc $(-1)^{2n+1} = -1$. Ainsi, pour tout $n \ge 0$ :
$$7^{2n+1} \equiv (-1)^{2n+1} = -1 \equiv 7 \pmod 8.$$
Le reste est $7$ pour tout $n$. On vérifie pour $n = 0$ : $7^1 = 7$ ; pour $n = 1$ : $7^3 = 343 = 8 \times 42 + 7$.

**Réponse finale :** le reste est $7$.`,
      difficulty: 3,
      skills: ["Congruences", "Puissances", "Exposant impair"],
    },
    {
      title: "Reste de 3 puissance 2026 modulo 100",
      prompt: r`Quel est le reste de la division euclidienne de $3^{2026}$ par $100$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 29, tolerance: 0 },
      hint: r`Calcule $3^{10}$ modulo $100$ (c'est $49$), puis $3^{20} \equiv 49^2 \pmod{100}$. Écris ensuite $2026 = 20 \times 101 + 6$.`,
      solution: r`Calculons modulo $100$ en remarquant qu'un produit ne dépend que des deux derniers chiffres. On a $3^{10} = 59049 \equiv 49 \pmod{100}$, donc
$$3^{20} = (3^{10})^2 \equiv 49^2 = 2401 \equiv 1 \pmod{100}.$$
La période divise donc $20$. Écrivons $2026 = 20 \times 101 + 6$ (car $20 \times 101 = 2020$) :
$$3^{2026} = (3^{20})^{101} \times 3^6 \equiv 1^{101} \times 729 \equiv 29 \pmod{100}.$$
Comme $0 \le 29 < 100$, le reste est $29$.

**Réponse finale :** le reste est $29$.`,
      difficulty: 3,
      skills: ["Congruences", "Puissances", "Cycle"],
    },
  ],

  // -------------------------------------------------------------------------
  "exp-arithmetique-bezout": [
    {
      title: "PGCD de 84 et 126 par les facteurs premiers",
      prompt: r`Quel est le PGCD de $84$ et $126$ ?`,
      type: "qcm",
      options: [r`$6$`, r`$14$`, r`$21$`, r`$42$`],
      answer: { type: "qcm", correct: [3] },
      hint: r`Décompose $84 = 2^2 \times 3 \times 7$ et $126 = 2 \times 3^2 \times 7$, puis prends les facteurs communs avec le plus petit exposant.`,
      solution: r`On décompose les deux nombres en facteurs premiers :
$$84 = 2^2 \times 3 \times 7, \qquad 126 = 2 \times 3^2 \times 7.$$
Le PGCD est le produit des facteurs premiers communs, chacun affecté du plus petit exposant :
$$\operatorname{PGCD}(84, 126) = 2^1 \times 3^1 \times 7^1 = 42.$$
Les autres valeurs ($6$, $14$, $21$) divisent bien $84$ et $126$, mais ce ne sont pas les plus grands diviseurs communs : $42 = 2 \times 21 = 3 \times 14 = 7 \times 6$.

**Réponse finale :** $\operatorname{PGCD}(84, 126) = 42$.`,
      difficulty: 1,
      skills: ["PGCD", "Décomposition en facteurs premiers"],
    },
    {
      title: "PGCD de 231 et 165 par Euclide",
      prompt: r`Quel est le PGCD de $231$ et $165$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 33, tolerance: 0 },
      hint: r`$231 = 1 \times 165 + 66$, puis $165 = 2 \times 66 + 33$.`,
      solution: r`Appliquons l'algorithme d'Euclide :
$$231 = 1 \times 165 + 66,$$
$$165 = 2 \times 66 + 33,$$
$$66 = 2 \times 33 + 0.$$
Le dernier reste non nul est $33$, donc $\operatorname{PGCD}(231, 165) = 33$. On vérifie : $231 = 7 \times 33$ et $165 = 5 \times 33$.

**Réponse finale :** $\operatorname{PGCD}(231, 165) = 33$.`,
      difficulty: 1,
      skills: ["Algorithme d'Euclide", "PGCD"],
    },
    {
      title: "PPCM de 12 et 18",
      prompt: r`Quel est le PPCM de $12$ et $18$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 36, tolerance: 0 },
      hint: r`Utilise $\operatorname{PGCD}(12, 18) \times \operatorname{PPCM}(12, 18) = 12 \times 18$.`,
      solution: r`On calcule d'abord le PGCD : $18 = 1 \times 12 + 6$ et $12 = 2 \times 6 + 0$, donc $\operatorname{PGCD}(12, 18) = 6$. Pour deux entiers strictement positifs :
$$\operatorname{PPCM}(12, 18) = \frac{12 \times 18}{\operatorname{PGCD}(12, 18)} = \frac{216}{6} = 36.$$
On vérifie que $36 = 3 \times 12 = 2 \times 18$ et que c'est le plus petit multiple commun positif.

**Réponse finale :** $\operatorname{PPCM}(12, 18) = 36$.`,
      difficulty: 1,
      skills: ["PPCM", "PGCD"],
    },
    {
      title: "Reconnaître des entiers premiers entre eux",
      prompt: r`Comment appelle-t-on deux entiers naturels non nuls dont le PGCD est égal à $1$ ? (Répondre par deux mots.)`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["premiers entre eux", "premiers entres eux"],
      },
      hint: r`C'est la définition de deux nombres dont le seul diviseur commun positif est $1$.`,
      solution: r`Par définition, deux entiers naturels non nuls $a$ et $b$ sont **premiers entre eux** lorsque leur seul diviseur commun positif est $1$, c'est-à-dire lorsque $\operatorname{PGCD}(a, b) = 1$.

Par exemple, $14$ et $15$ sont premiers entre eux : $14 = 2 \times 7$ et $15 = 3 \times 5$ n'ont aucun facteur premier en commun. En revanche, $12$ et $18$ ne le sont pas, car $\operatorname{PGCD}(12, 18) = 6$.

D'après le théorème de Bézout, $a$ et $b$ sont premiers entre eux si et seulement s'il existe des entiers $u, v$ tels que $au + bv = 1$.

**Réponse finale :** deux entiers **premiers entre eux**.`,
      difficulty: 1,
      skills: ["PGCD", "Nombres premiers entre eux"],
    },
    {
      title: "Reconnaître les nombres premiers parmi cinq entiers",
      prompt: r`Parmi les cinq nombres suivants, lesquels sont premiers ?`,
      type: "multi",
      options: [r`$21$`, r`$29$`, r`$37$`, r`$51$`, r`$91$`],
      answer: { type: "multi", correct: [1, 2] },
      hint: r`Teste la divisibilité par les nombres premiers $2, 3, 5, 7$ (il suffit de tester jusqu'à $\sqrt{n}$).`,
      solution: r`Un entier $n \ge 2$ est premier s'il n'a aucun diviseur autre que $1$ et lui-même ; il suffit de tester les nombres premiers $p \le \sqrt{n}$.
- $21 = 3 \times 7$ : composé.
- $29$ : non divisible par $2$, $3$ ni $5$ (et $\sqrt{29} < 6$), donc premier.
- $37$ : non divisible par $2$, $3$ ni $5$ (et $\sqrt{37} < 7$), donc premier.
- $51 = 3 \times 17$ : composé.
- $91 = 7 \times 13$ : composé.

Seuls $29$ et $37$ sont premiers.

**Réponse finale :** $29$ et $37$.`,
      difficulty: 1,
      skills: ["Nombres premiers", "Divisibilité"],
    },
    {
      title: "Inverse de 35 modulo 18",
      prompt: r`Quel entier $u$ compris entre $0$ et $17$ vérifie $35u \equiv 1 \pmod{18}$ ?`,
      type: "qcm",
      options: [r`$1$`, r`$7$`, r`$11$`, r`$17$`],
      answer: { type: "qcm", correct: [3] },
      hint: r`Réduis d'abord $35$ modulo $18$ : $35 \equiv -1 \pmod{18}$.`,
      solution: r`On a $35 = 2 \times 18 - 1$, donc $35 \equiv -1 \pmod{18}$. La congruence devient :
$$-u \equiv 1 \pmod{18}, \quad\text{soit}\quad u \equiv -1 \equiv 17 \pmod{18}.$$
Comme $0 \le 17 < 18$, la solution cherchée est $u = 17$. Vérification : $35 \times 17 = 595 = 18 \times 33 + 1$.

Les autres valeurs donnent d'autres restes : $35 \times 1 \equiv 17$, $35 \times 7 = 245 \equiv 11$, $35 \times 11 = 385 \equiv 7 \pmod{18}$.

**Réponse finale :** $u = 17$.`,
      difficulty: 2,
      skills: ["Inverse modulaire", "Bézout", "Congruences"],
    },
    {
      title: "Puissance de 2 modulo 13 par Fermat",
      prompt: r`Quel est le reste de la division euclidienne de $2^{14}$ par $13$ ?`,
      type: "qcm",
      options: [r`$1$`, r`$2$`, r`$4$`, r`$8$`],
      answer: { type: "qcm", correct: [2] },
      hint: r`$13$ est premier et $13 \nmid 2$ : le petit théorème de Fermat donne $2^{12} \equiv 1 \pmod{13}$.`,
      solution: r`$13$ est un nombre premier qui ne divise pas $2$. D'après le petit théorème de Fermat, $2^{12} \equiv 1 \pmod{13}$. Donc
$$2^{14} = 2^{12} \times 2^2 \equiv 1 \times 4 = 4 \pmod{13}.$$
Le reste est $4$. On vérifie : $2^{14} = 16384 = 13 \times 1260 + 4$.

**Réponse finale :** le reste est $4$.`,
      difficulty: 2,
      skills: ["Petit théorème de Fermat", "Congruences"],
    },
    {
      title: "PGCD de 1078 et 112",
      prompt: r`Quel est le PGCD de $1078$ et $112$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 14, tolerance: 0 },
      hint: r`$1078 = 9 \times 112 + 70$, puis poursuis l'algorithme d'Euclide.`,
      solution: r`Appliquons l'algorithme d'Euclide :
$$1078 = 9 \times 112 + 70 \quad (9 \times 112 = 1008),$$
$$112 = 1 \times 70 + 42,$$
$$70 = 1 \times 42 + 28,$$
$$42 = 1 \times 28 + 14,$$
$$28 = 2 \times 14 + 0.$$
Le dernier reste non nul est $14$, donc $\operatorname{PGCD}(1078, 112) = 14$. On vérifie : $1078 = 77 \times 14$ et $112 = 8 \times 14$.

**Réponse finale :** $\operatorname{PGCD}(1078, 112) = 14$.`,
      difficulty: 2,
      skills: ["Algorithme d'Euclide", "PGCD"],
    },
    {
      title: "Inverse de 5 modulo 17",
      prompt: r`Quel entier $u$ compris entre $1$ et $16$ vérifie $5u \equiv 1 \pmod{17}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 7, tolerance: 0 },
      hint: r`Teste les multiples de $5$ proches d'un multiple de $17$ plus $1$ : $35 = 2 \times 17 + 1$.`,
      solution: r`On cherche $u \in \{1, \dots, 16\}$ tel que $17 \mid (5u - 1)$. Pour $u = 7$ :
$$5 \times 7 = 35 = 2 \times 17 + 1 \equiv 1 \pmod{17}.$$
Donc $u = 7$ convient. L'unicité modulo $17$ vient de ce que $\operatorname{PGCD}(5, 17) = 1$ : si $5u \equiv 5u' \equiv 1 \pmod{17}$, alors $17 \mid 5(u - u')$, donc $17 \mid (u - u')$ par le théorème de Gauss.

**Réponse finale :** $u = 7$.`,
      difficulty: 2,
      skills: ["Inverse modulaire", "Bézout", "Congruences"],
    },
    {
      title: "Équation diophantienne 9x + 14y = 3",
      prompt: r`Quel est le plus petit entier naturel $x$ pour lequel il existe un entier relatif $y$ tel que $9x + 14y = 3$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: r`Raisonne modulo $14$ : $9x \equiv 3 \pmod{14}$. L'inverse de $9$ modulo $14$ est $11$, car $9 \times 11 = 99 \equiv 1 \pmod{14}$.`,
      solution: r`L'équation $9x + 14y = 3$ équivaut, modulo $14$, à
$$9x \equiv 3 \pmod{14}.$$
Comme $9 \times 11 = 99 = 7 \times 14 + 1 \equiv 1 \pmod{14}$, l'inverse de $9$ modulo $14$ est $11$. En multipliant par $11$ :
$$x \equiv 11 \times 3 = 33 \equiv 5 \pmod{14}.$$
Le plus petit entier naturel solution est donc $x = 5$. Cherchons alors $y$ : $9 \times 5 + 14y = 3$ donne $45 + 14y = 3$, soit $14y = -42$ et $y = -3$, qui est bien entier. Vérification : $9 \times 5 + 14 \times (-3) = 45 - 42 = 3$.

**Réponse finale :** $x = 5$ (avec $y = -3$).`,
      difficulty: 2,
      skills: ["Équation diophantienne", "Bézout", "Congruences"],
    },
    {
      title: "Solutions de 7x congru à 3 modulo 10",
      prompt: r`Les solutions de la congruence $7x \equiv 3 \pmod{10}$ sont tous les entiers d'une certaine forme. Donner une expression de ces solutions en fonction d'un entier $n$ : un entier $x$ est solution si et seulement si $x = \ldots$ (utiliser la lettre $n$ comme paramètre ; par exemple $2+5*n$).`,
      type: "expression",
      answer: { type: "expression", expected: "9+10*n", variable: "n" },
      hint: r`Cherche l'inverse de $7$ modulo $10$ : $7 \times 3 = 21 \equiv 1 \pmod{10}$.`,
      solution: r`On cherche l'inverse de $7$ modulo $10$. Comme $7 \times 3 = 21 = 2 \times 10 + 1 \equiv 1 \pmod{10}$, l'inverse de $7$ est $3$. En multipliant les deux membres de $7x \equiv 3 \pmod{10}$ par $3$ :
$$x \equiv 3 \times 3 = 9 \pmod{10}.$$
Les solutions sont donc les entiers $x = 9 + 10n$ avec $n \in \mathbb{Z}$. Vérification : $7(9 + 10n) = 63 + 70n \equiv 3 \pmod{10}$.

**Réponse finale :** $x = 9 + 10n$ avec $n \in \mathbb{Z}$.`,
      difficulty: 2,
      skills: ["Congruences", "Inverse modulaire", "Bézout"],
    },
    {
      title: "Reste de 3 puissance 2027 modulo 17",
      prompt: r`Quel est le reste de la division euclidienne de $3^{2027}$ par $17$ ?`,
      type: "qcm",
      options: [r`$3$`, r`$7$`, r`$9$`, r`$12$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`$17$ est premier et $17 \nmid 3$, donc $3^{16} \equiv 1 \pmod{17}$. Écris $2027 = 16 \times 126 + 11$, puis calcule $3^{11}$ par puissances successives.`,
      solution: r`$17$ est premier et ne divise pas $3$ : d'après le petit théorème de Fermat, $3^{16} \equiv 1 \pmod{17}$. Écrivons $2027 = 16 \times 126 + 11$ (car $16 \times 126 = 2016$). Alors
$$3^{2027} = (3^{16})^{126} \times 3^{11} \equiv 3^{11} \pmod{17}.$$
Calculons $3^{11}$ par puissances successives modulo $17$ :
$$3^2 = 9, \qquad 3^4 = 81 \equiv 13, \qquad 3^8 \equiv 13^2 = 169 = 9 \times 17 + 16 \equiv -1.$$
Donc
$$3^{11} = 3^8 \times 3^2 \times 3 \equiv (-1) \times 9 \times 3 = -27 \equiv -27 + 34 = 7 \pmod{17}.$$
Le reste est $7$.

**Réponse finale :** le reste est $7$.`,
      difficulty: 3,
      skills: ["Petit théorème de Fermat", "Congruences", "Puissances"],
    },
    {
      title: "Bézout, Gauss et divisibilité",
      prompt: r`Quelles affirmations sont vraies pour tous entiers naturels non nuls $a$, $b$, $c$ ?`,
      type: "multi",
      options: [
        r`Si $a \mid bc$ et $\operatorname{PGCD}(a,b)=1$, alors $a \mid c$.`,
        r`Si $\operatorname{PGCD}(a,b)=1$ et $\operatorname{PGCD}(a,c)=1$, alors $\operatorname{PGCD}(a,bc)=1$.`,
        r`Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$.`,
        r`Si $\operatorname{PGCD}(a,b)=d$, alors il existe des entiers $u,v$ tels que $au+bv=d$.`,
        r`Si $\operatorname{PGCD}(a,b)=1$, alors $\operatorname{PGCD}(a+b,ab)=ab$.`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`La deuxième se démontre avec une relation de Bézout $au+bv=1$ et $as+ct=1$. Pour les affirmations fausses, cherche un contre-exemple simple.`,
      solution: r`Reprenons chaque affirmation :
- C'est exactement le théorème de Gauss. Vraie.
- Par Bézout, $au + bv = 1$ et $as + ct = 1$. En multipliant : $a(aus + bvs + ctu) + bc(vt) = 1$, donc $\operatorname{PGCD}(a, bc) = 1$. Vraie.
- Fausse : $6 \mid (4 \times 3) = 12$, mais $6 \nmid 4$ et $6 \nmid 3$. L'hypothèse $\operatorname{PGCD}(a,b)=1$ manque.
- C'est le théorème de Bézout généralisé (l'ensemble des combinaisons $au+bv$ est l'ensemble des multiples de $d$). Vraie.
- Fausse : si $\operatorname{PGCD}(a,b)=1$, en réalité $\operatorname{PGCD}(a+b, ab)=1$. En effet, un premier $p$ divisant $a+b$ et $ab$ diviserait $a$ ou $b$ ; s'il divise $a$, il divise alors $(a+b)-a = b$, ce qui contredit $\operatorname{PGCD}(a,b)=1$. Contre-exemple direct : $a=2$, $b=3$, $a+b=5$, $ab=6$, $\operatorname{PGCD}(5,6)=1 \ne 6$.

**Réponse finale :** les affirmations 1, 2 et 4 sont vraies.`,
      difficulty: 3,
      skills: ["Théorème de Gauss", "Bézout", "PGCD"],
    },
    {
      title: "Reste de 5 puissance 2026 modulo 17",
      prompt: r`Quel est le reste de la division euclidienne de $5^{2026}$ par $17$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 9, tolerance: 0 },
      hint: r`$5^{16} \equiv 1 \pmod{17}$ par Fermat, et $2026 = 16 \times 126 + 10$. Calcule $5^{10}$ par puissances successives ($5^8 \equiv -1$).`,
      solution: r`$17$ est premier et $17 \nmid 5$, donc $5^{16} \equiv 1 \pmod{17}$ par le petit théorème de Fermat. Or $2026 = 16 \times 126 + 10$ (car $16 \times 126 = 2016$), donc
$$5^{2026} = (5^{16})^{126} \times 5^{10} \equiv 5^{10} \pmod{17}.$$
Calculons modulo $17$ :
$$5^2 = 25 \equiv 8, \qquad 5^4 \equiv 8^2 = 64 \equiv 13, \qquad 5^8 \equiv 13^2 = 169 \equiv -1.$$
Ainsi
$$5^{10} = 5^8 \times 5^2 \equiv (-1) \times 8 = -8 \equiv 9 \pmod{17}.$$
Le reste est donc $9$.

**Réponse finale :** le reste est $9$.`,
      difficulty: 3,
      skills: ["Petit théorème de Fermat", "Congruences", "Puissances"],
    },
    {
      title: "Carré d'un nombre premier modulo 24",
      prompt: r`Soit $p$ un nombre premier strictement supérieur à $3$. Quel est le reste de la division euclidienne de $p^2$ par $24$ ? (Répondre par un entier.)`,
      type: "short",
      answer: { type: "short", accepted: ["1"] },
      hint: r`$p$ est impair donc $p^2 \equiv 1 \pmod 8$ ; $p$ n'est pas divisible par $3$ donc $p^2 \equiv 1 \pmod 3$. Conclus avec $\operatorname{PGCD}(3,8)=1$.`,
      solution: r`Comme $p > 3$ est premier, $p$ est impair et $p$ n'est pas divisible par $3$.

- Modulo $8$ : $p = 2k+1$, donc $p^2 = 4k(k+1) + 1$. Or $k(k+1)$ est pair, donc $4k(k+1)$ est divisible par $8$, d'où $p^2 \equiv 1 \pmod 8$.
- Modulo $3$ : $p \equiv \pm 1 \pmod 3$, donc $p^2 \equiv 1 \pmod 3$.

Ainsi $p^2 - 1$ est divisible par $8$ et par $3$. Comme $\operatorname{PGCD}(3, 8) = 1$, le théorème de Gauss (ou la conséquence du cours) donne que $24 = 3 \times 8$ divise $p^2 - 1$. Donc $p^2 \equiv 1 \pmod{24}$ et le reste est $1$. On vérifie pour $p = 5$ : $25 = 24 + 1$ ; pour $p = 7$ : $49 = 2 \times 24 + 1$.

**Réponse finale :** le reste est $1$.`,
      difficulty: 3,
      skills: ["Nombres premiers", "Congruences", "Théorème de Gauss"],
    },
  ],
};
