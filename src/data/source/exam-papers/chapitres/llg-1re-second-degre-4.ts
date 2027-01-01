import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Second degré : trinômes et paraboles n°4.
 * Trois exercices : réinvestissement des suites (somme des n premiers entiers
 * impairs et seuil, 5 pts) ; équation du second degré avec paramètre k
 * (6 pts) ; problème de géométrie sur l'aire d'un carré inscrit dans un carré
 * (9 pts). Douze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-second-degre-4",
  levelId: "premiere",
  chapterId: "1re-second-degre",
  title: "Devoir type LLG / Henry-IV — Second degré : trinômes et paraboles (1re spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Problème de synthèse en trois exercices et douze questions, type grands lycées (LLG, Henry-IV) : réinvestissement du chapitre Suites (somme des entiers impairs et franchissement d'un seuil), discussion d'une équation du second degré avec paramètre, problème de géométrie sur l'aire d'un carré inscrit dans un carré. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré",
    "Suites numériques",
    "Paramètre",
    "Géométrie",
    "Optimisation",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Réinvestissement : une somme de termes et un seuil
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Une somme de termes impairs et un seuil",
      statement: r`Soit $(u_n)$ la suite arithmétique définie sur $\mathbb{N}$ par $u_0 = 1$ et, pour tout entier naturel $n$,
$$u_{n+1} = u_n + 2.$$
Pour tout entier $n \geqslant 1$, on pose
$$S_n = u_0 + u_1 + \cdots + u_{n-1},$$
la somme des $n$ premiers termes de la suite $(u_n)$. On retrouve ainsi les outils du chapitre sur les suites dans un cadre algébrique qui sera celui du second degré.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer l'expression de $u_k$ en fonction de $k$, puis montrer que $S_n = n^2$ pour tout entier $n \geqslant 1$. Donner l'expression de $S_n$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "n^2", variable: "n" },
          points: 2,
          solution: r`La suite $(u_n)$ est arithmétique de premier terme $u_0 = 1$ et de raison $r = 2$. Son terme général est donc, pour tout entier naturel $k$,
$$u_k = u_0 + kr = 1 + 2k.$$
Les termes sont donc $u_0 = 1$, $u_1 = 3$, $u_2 = 5$, etc. : ce sont les entiers impairs strictement positifs.

La somme $S_n = u_0 + u_1 + \cdots + u_{n-1}$ comporte $n$ termes consécutifs d'une suite arithmétique, de premier terme $u_0 = 1$ et de dernier terme $u_{n-1} = 1 + 2(n - 1) = 2n - 1$. La formule de la somme donne
$$S_n = n \times \dfrac{u_0 + u_{n-1}}{2} = n \times \dfrac{1 + (2n - 1)}{2} = n \times \dfrac{2n}{2} = n^2.$$
L'expression demandée est donc $S_n = n^2$.
Vérification : $S_1 = 1 = 1^2$, $S_2 = 1 + 3 = 4 = 2^2$ et $S_3 = 1 + 3 + 5 = 9 = 3^2$.`,
          skills: ["Suite arithmétique", "Somme de termes", "Terme général"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le plus petit entier $n \geqslant 1$ tel que $S_n > 2\,026$. Donner la valeur de $n$.`,
          answer: { type: "numeric", value: 46, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 1, $S_n = n^2$. L'inégalité $S_n > 2\,026$ s'écrit donc
$$n^2 > 2\,026.$$
La fonction $x \mapsto x^2$ est strictement croissante sur $[0\,;\,+\infty[$, donc il suffit de localiser $2\,026$ entre deux carrés consécutifs d'entiers. Or
$$45^2 = 2\,025 < 2\,026 \qquad \text{et} \qquad 46^2 = 2\,116 > 2\,026.$$
Ainsi $S_{45} = 2\,025$ ne convient pas, tandis que $S_{46} = 2\,116 > 2\,026$, et pour tout $n \geqslant 46$, $S_n \geqslant S_{46} > 2\,026$.
Le plus petit entier $n \geqslant 1$ tel que $S_n > 2\,026$ est donc $n = 46$.`,
          skills: ["Inéquation", "Ordre", "Somme de termes"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le plus petit entier $n \geqslant 1$ tel que $S_n > 10\,000$. Donner la valeur de $n$.`,
          answer: { type: "numeric", value: 101, tolerance: 0 },
          points: 1.5,
          solution: r`De nouveau, $S_n > 10\,000$ équivaut à $n^2 > 10\,000$. Or
$$100^2 = 10\,000,$$
qui n'est pas strictement supérieur à $10\,000$ : $n = 100$ ne convient donc pas (on a seulement $S_{100} = 10\,000$). En revanche,
$$101^2 = (100 + 1)^2 = 10\,000 + 200 + 1 = 10\,201 > 10\,000,$$
et pour tout $n \geqslant 101$, $S_n \geqslant S_{101} > 10\,000$.
Le plus petit entier $n \geqslant 1$ tel que $S_n > 10\,000$ est donc $n = 101$. On retiendra que l'inégalité est stricte : $S_{100} = 10\,000$ n'est pas $> 10\,000$.`,
          skills: ["Inéquation", "Ordre", "Somme de termes", "Calcul exact"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Une équation du second degré avec paramètre
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Une équation du second degré avec paramètre",
      statement: r`Pour tout réel $k$, on considère l'équation
$$(F_k) : kx^2 + (k + 2)x + 1 = 0.$$
On étudie, suivant les valeurs du réel $k$, le nombre de solutions réelles de cette équation, puis deux cas particuliers.`,
      questions: [
        {
          id: "4",
          label: "1.",
          prompt: r`Pour $k \neq 0$, montrer que le discriminant de l'équation $(F_k)$ vaut $k^2 + 4$. Donner l'expression de ce discriminant en fonction de $k$ (on utilisera la lettre $k$ comme variable).`,
          answer: { type: "expression", expected: "k^2+4", variable: "k" },
          points: 1.5,
          solution: r`Pour $k \neq 0$, l'équation $(F_k)$ est une équation du second degré de coefficients
$$a = k, \qquad b = k + 2, \qquad c = 1.$$
Son discriminant vaut
$$\Delta = b^2 - 4ac = (k + 2)^2 - 4 \times k \times 1.$$
Développons :
$$(k + 2)^2 = k^2 + 4k + 4, \qquad 4 \times k \times 1 = 4k.$$
Donc
$$\Delta = (k^2 + 4k + 4) - 4k = k^2 + 4.$$
L'expression demandée est donc $k^2 + 4$, soit $k^2+4$.
Vérification pour $k = 1$ : l'équation s'écrit $x^2 + 3x + 1 = 0$, de discriminant $9 - 4 = 5$, et $k^2 + 4 = 1 + 4 = 5$.`,
          skills: ["Discriminant", "Paramètre", "Calcul littéral"],
        },
        {
          id: "5",
          label: "2.",
          prompt: r`Parmi les quatre propositions suivantes sur les solutions réelles de $(F_k)$, laquelle est vraie ?`,
          options: [
            r`Pour $k = 0$, l'équation $(F_k)$ admet deux solutions réelles distinctes.`,
            r`Pour tout réel $k \neq 0$, l'équation $(F_k)$ admet deux solutions réelles distinctes.`,
            r`Il existe un réel $k \neq 0$ pour lequel l'équation $(F_k)$ admet une unique solution réelle.`,
            r`Pour tout réel $k \neq 0$, l'équation $(F_k)$ n'admet aucune solution réelle.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Distinguons le cas $k = 0$ et le cas $k \neq 0$.

**Cas $k = 0$.** L'équation $(F_0)$ s'écrit $0 \times x^2 + (0 + 2)x + 1 = 0$, soit
$$2x + 1 = 0 \iff x = -\dfrac{1}{2}.$$
C'est une équation du premier degré, qui admet une unique solution réelle. La proposition 1 est donc fausse.

**Cas $k \neq 0$.** L'équation est du second degré et, d'après la question 1, son discriminant vaut
$$\Delta = k^2 + 4.$$
Or $k^2 \geqslant 0$ pour tout réel $k$, donc $k^2 + 4 \geqslant 4 > 0$ : le discriminant est strictement positif pour tout $k \neq 0$. L'équation $(F_k)$ admet donc deux solutions réelles distinctes pour tout $k \neq 0$. La proposition 2 est vraie, les propositions 3 et 4 sont fausses (il n'y a jamais de racine double ni d'absence de solution lorsque $k \neq 0$).

La seule proposition vraie est donc la deuxième : pour tout réel $k \neq 0$, $(F_k)$ admet deux solutions réelles distinctes.`,
          skills: ["Discriminant", "Discussion paramétrique", "Cas limite"],
        },
        {
          id: "6",
          label: "3.",
          prompt: r`Résoudre l'équation $(F_1)$ (c'est-à-dire pour $k = 1$) et calculer la somme de ses deux solutions réelles. Donner la valeur exacte de cette somme.`,
          answer: { type: "numeric", value: -3, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $k = 1$, l'équation $(F_1)$ s'écrit
$$x^2 + 3x + 1 = 0.$$
Son discriminant vaut $\Delta = 3^2 - 4 \times 1 \times 1 = 9 - 4 = 5 > 0$, donc elle admet deux solutions réelles distinctes :
$$x_1 = \dfrac{-3 - \sqrt{5}}{2} \qquad \text{et} \qquad x_2 = \dfrac{-3 + \sqrt{5}}{2}.$$
Leur somme vaut
$$x_1 + x_2 = \dfrac{-3 - \sqrt{5}}{2} + \dfrac{-3 + \sqrt{5}}{2} = \dfrac{-6}{2} = -3.$$
On pouvait obtenir ce résultat directement par la formule de la somme des racines : pour $ax^2 + bx + c = 0$, $x_1 + x_2 = -\dfrac{b}{a}$. Ici,
$$x_1 + x_2 = -\dfrac{3}{1} = -3.$$
La somme demandée est donc $-3$.`,
          skills: ["Équation du second degré", "Somme des racines", "Discriminant"],
        },
        {
          id: "7",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes concernant l'équation $(F_k)$ et ses éventuelles racines, lesquelles sont vraies ?`,
          options: [
            r`Pour $k = 0$, l'équation $(F_k)$ admet une unique solution, qui vaut $-\dfrac{1}{2}$.`,
            r`Pour tout réel $k \neq 0$, l'équation $(F_k)$ admet deux solutions réelles distinctes.`,
            r`Pour $k = 1$, les deux solutions de $(F_k)$ sont $\dfrac{-3 - \sqrt{5}}{2}$ et $\dfrac{-3 + \sqrt{5}}{2}$.`,
            r`Pour tout réel $k \neq 0$, le produit des deux racines de $(F_k)$ vaut $\dfrac{1}{k}$.`,
            r`Il existe un réel $k \neq 0$ tel que le discriminant de $(F_k)$ soit nul.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.5,
          solution: r`Reprenons les résultats des questions précédentes.

- Affirmation 1 : pour $k = 0$, l'équation devient $2x + 1 = 0$, dont l'unique solution est $x = -\dfrac{1}{2}$. Vraie.
- Affirmation 2 : pour $k \neq 0$, le discriminant vaut $k^2 + 4 \geqslant 4 > 0$, donc il y a deux solutions réelles distinctes. Vraie.
- Affirmation 3 : pour $k = 1$, l'équation $x^2 + 3x + 1 = 0$ a pour solutions $\dfrac{-3 \pm \sqrt{5}}{2}$, comme calculé à la question 3. Vraie.
- Affirmation 4 : pour $k \neq 0$, le produit des racines vaut $\dfrac{c}{a} = \dfrac{1}{k}$. Vraie.
- Affirmation 5 : pour $k \neq 0$, le discriminant $k^2 + 4$ est supérieur ou égal à $4$, il ne peut jamais être nul. Fausse.

Les quatre premières affirmations sont donc vraies ; la seule affirmation fausse est la cinquième. On observe que le cas $k = 0$, qui échappe à la formule du discriminant, doit toujours être traité à part.`,
          skills: ["Discriminant", "Somme et produit des racines", "Discussion paramétrique"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Le carré inscrit dans un carré
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Le carré inscrit dans un carré",
      statement: r`$ABCD$ est un carré de côté $8$ cm. On place :
- un point $M$ sur le segment $[AB]$ tel que $AM = x$ ;
- un point $N$ sur le segment $[BC]$ tel que $BN = x$ ;
- un point $P$ sur le segment $[CD]$ tel que $CP = x$ ;
- un point $Q$ sur le segment $[DA]$ tel que $DQ = x$.

Le réel $x$ appartient donc à l'intervalle $[0\,;\,8]$. On note $\mathcal{S}(x)$ l'aire, en centimètres carrés, du quadrilatère $MNPQ$.

On se place dans le repère orthonormé $(A\,;\,\overrightarrow{AB}\,,\,\overrightarrow{AD})$, dans lequel $A(0\,;\,0)$, $B(8\,;\,0)$, $C(8\,;\,8)$ et $D(0\,;\,8)$.`,
      questions: [
        {
          id: "8",
          label: "1.",
          prompt: r`Justifier que $MNPQ$ est un carré, puis montrer que $\mathcal{S}(x) = 2x^2 - 16x + 64$. Donner l'expression de $\mathcal{S}(x)$ en fonction de $x$ (on utilisera la lettre $x$ comme variable).`,
          answer: { type: "expression", expected: "2*x^2-16*x+64", variable: "x" },
          points: 2,
          solution: r`Dans le repère $(A\,;\,\overrightarrow{AB}\,,\,\overrightarrow{AD})$, les coordonnées des points sont :
$$A(0\,;\,0), \quad B(8\,;\,0), \quad C(8\,;\,8), \quad D(0\,;\,8).$$
Comme $M \in [AB]$ et $AM = x$, on a $M(x\,;\,0)$. De même, $N \in [BC]$ et $BN = x$ donne $N(8\,;\,x)$ ; $P \in [CD]$ et $CP = x$ donne $P(8 - x\,;\,8)$ ; $Q \in [DA]$ et $DQ = x$ donne $Q(0\,;\,8 - x)$.

Calculons les longueurs des côtés :
$$MN^2 = (8 - x)^2 + (x - 0)^2 = (8 - x)^2 + x^2,$$
$$NP^2 = (8 - x - 8)^2 + (8 - x)^2 = x^2 + (8 - x)^2.$$
Par symétrie du carré $ABCD$, on obtient de même $PQ^2 = QM^2 = x^2 + (8 - x)^2$. Les quatre côtés ont donc la même longueur.
De plus, les vecteurs $\overrightarrow{MN}(8 - x\,;\,x)$ et $\overrightarrow{NP}(-x\,;\,8 - x)$ ont pour produit scalaire
$$(8 - x)(-x) + x(8 - x) = 0,$$
donc les côtés $[MN]$ et $[NP]$ sont perpendiculaires. Le quadrilatère $MNPQ$ est ainsi un carré.

Son aire est le carré de la longueur de son côté :
$$\mathcal{S}(x) = MN^2 = (8 - x)^2 + x^2 = (64 - 16x + x^2) + x^2 = 2x^2 - 16x + 64.$$
L'expression demandée est donc $\mathcal{S}(x) = 2x^2 - 16x + 64$, soit $2*x^2-16*x+64$.
Vérification : pour $x = 0$, $MNPQ$ est confondu avec $ABCD$ et $\mathcal{S}(0) = 64 = 8^2$ ; pour $x = 8$, on obtient également $\mathcal{S}(8) = 64$.`,
          skills: ["Géométrie repérée", "Carré", "Aire", "Calcul littéral"],
        },
        {
          id: "9",
          label: "2.",
          prompt: r`Montrer que, pour tout réel $x$, $\mathcal{S}(x) = 2(x - 4)^2 + 32$. En déduire l'aire minimale de $MNPQ$ et la valeur de $x$ pour laquelle elle est atteinte. Donner cette aire minimale.`,
          answer: { type: "numeric", value: 32, tolerance: 0 },
          points: 2,
          solution: r`Mettons $\mathcal{S}(x) = 2x^2 - 16x + 64$ sous forme canonique. On factorise par $2$ dans les termes contenant $x$ :
$$\mathcal{S}(x) = 2(x^2 - 8x) + 64.$$
Or $x^2 - 8x = (x - 4)^2 - 16$, donc
$$\mathcal{S}(x) = 2\left((x - 4)^2 - 16\right) + 64 = 2(x - 4)^2 - 32 + 64 = 2(x - 4)^2 + 32.$$
Pour tout réel $x$, $(x - 4)^2 \geqslant 0$, donc $2(x - 4)^2 \geqslant 0$ et
$$\mathcal{S}(x) \geqslant 32,$$
avec égalité si et seulement si $x = 4$. Cette valeur appartient bien à $[0\,;\,8]$.
L'aire minimale de $MNPQ$ est donc $32$ cm$^2$, atteinte pour $x = 4$ cm. Géométriquement, $M$, $N$, $P$ et $Q$ sont alors les milieux des côtés de $ABCD$ : le carré inscrit a pour côté $4\sqrt{2}$ cm, et son aire vaut $(4\sqrt{2})^2 = 32$ cm$^2$.
La valeur demandée est $32$.`,
          skills: ["Forme canonique", "Minimum", "Optimisation", "Géométrie"],
        },
        {
          id: "10",
          label: "3.",
          prompt: r`Résoudre l'équation $\mathcal{S}(x) = 40$ dans $[0\,;\,8]$, puis donner la somme des solutions obtenues.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`En utilisant la forme canonique de la question 2,
$$\mathcal{S}(x) = 40 \iff 2(x - 4)^2 + 32 = 40 \iff 2(x - 4)^2 = 8 \iff (x - 4)^2 = 4.$$
Or $(x - 4)^2 = 4$ équivaut à $x - 4 = 2$ ou $x - 4 = -2$, c'est-à-dire
$$x = 6 \qquad \text{ou} \qquad x = 2.$$
Les deux solutions appartiennent à $[0\,;\,8]$, donc l'ensemble des solutions est $\{2\,;\,6\}$. Leur somme vaut
$$2 + 6 = 8.$$
Vérification : $\mathcal{S}(2) = 2 \times 4 - 32 + 64 = 8 - 32 + 64 = 40$ et $\mathcal{S}(6) = 2 \times 36 - 96 + 64 = 72 - 96 + 64 = 40$. On remarque que les solutions sont symétriques par rapport à $x = 4$.
La somme demandée est $8$.`,
          skills: ["Équation du second degré", "Forme canonique", "Symétrie"],
        },
        {
          id: "11",
          label: "4.",
          prompt: r`Pour quelles valeurs de $x \in [0\,;\,8]$ l'aire $\mathcal{S}(x)$ est-elle inférieure ou égale à $50$ cm$^2$ ?`,
          options: [
            r`$x \in [1\,;\,7]$`,
            r`$x \in [0\,;\,1] \cup [7\,;\,8]$`,
            r`$x \in [2\,;\,6]$`,
            r`$x \in ]1\,;\,7[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`L'inéquation $\mathcal{S}(x) \leqslant 50$ s'écrit
$$2x^2 - 16x + 64 \leqslant 50 \iff 2x^2 - 16x + 14 \leqslant 0 \iff x^2 - 8x + 7 \leqslant 0$$
(en divisant par $2 > 0$). Le trinôme $x^2 - 8x + 7$ admet pour racines évidentes $1$ et $7$ (leur somme vaut $8$ et leur produit $7$), donc
$$x^2 - 8x + 7 = (x - 1)(x - 7).$$
Comme le coefficient dominant $1$ est positif, le trinôme est négatif ou nul entre ses racines :
$$(x - 1)(x - 7) \leqslant 0 \iff x \in [1\,;\,7].$$
Cet intervalle est bien contenu dans $[0\,;\,8]$. On peut vérifier avec la forme canonique :
$$2(x - 4)^2 + 32 \leqslant 50 \iff (x - 4)^2 \leqslant 9 \iff -3 \leqslant x - 4 \leqslant 3 \iff 1 \leqslant x \leqslant 7.$$
La bonne réponse est donc la première proposition : $x \in [1\,;\,7]$.`,
          skills: ["Inéquation du second degré", "Signe d'un trinôme", "Factorisation", "Géométrie"],
        },
        {
          id: "12",
          label: "5.",
          prompt: r`Pour quelle valeur de $x$ l'aire du carré $MNPQ$ est-elle égale à la somme des aires des quatre triangles rectangles $AMQ$, $BMN$, $CNP$ et $DPQ$ ? Donner la valeur de $x$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 2,
          solution: r`Calculons l'aire de chacun des quatre triangles rectangles. Le triangle $AMQ$ est rectangle en $A$, avec $AM = x$ et $AQ = AD - DQ = 8 - x$, donc
$$\mathcal{A}_{AMQ} = \dfrac{1}{2} \times x \times (8 - x).$$
Les triangles $BMN$, $CNP$ et $DPQ$ ont respectivement pour côtés de l'angle droit $(8 - x)$ et $x$, et ont donc la même aire. La somme des aires des quatre triangles vaut ainsi
$$4 \times \dfrac{1}{2}x(8 - x) = 2x(8 - x) = 16x - 2x^2.$$
La condition de l'énoncé s'écrit donc
$$\mathcal{S}(x) = 16x - 2x^2 \iff 2x^2 - 16x + 64 = 16x - 2x^2.$$
En regroupant tous les termes dans le membre de gauche :
$$4x^2 - 32x + 64 = 0 \iff x^2 - 8x + 16 = 0 \iff (x - 4)^2 = 0,$$
après division par $4$. L'unique solution est donc $x = 4$.
Vérification pour $x = 4$ : $\mathcal{S}(4) = 32$ cm$^2$, et la somme des aires des quatre triangles vaut $4 \times \dfrac{1}{2} \times 4 \times 4 = 32$ cm$^2$. Le carré $MNPQ$ occupe alors exactement la moitié de l'aire du carré $ABCD$.
La valeur demandée est $x = 4$.`,
          skills: ["Géométrie", "Aire", "Équation du second degré", "Identités remarquables"],
        },
      ],
    },
  ],
};

export default exam;
