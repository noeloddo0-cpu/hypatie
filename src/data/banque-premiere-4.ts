import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'exercices supplémentaire — Première spécialité.
 * Chapitres 7 et 8 : probabilités conditionnelles, variables aléatoires et loi binomiale.
 */
export const banquePremiere4: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "1re-probabilites-conditionnelles": [
    {
      title: "Lire une branche d'un arbre pondéré",
      prompt: r`Sur un arbre pondéré, on lit $P(A)=0{,}65$, $P_A(B)=0{,}4$ et $P_{\overline A}(B)=0{,}3$. Que vaut $P(A \cap B)$ ?`,
      type: "qcm",
      options: [r`$0{,}26$`, r`$0{,}39$`, r`$0{,}105$`, r`$0{,}65$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Le long d'une branche, on multiplie les probabilités : $P(A \cap B)=P(A)\times P_A(B)$.`,
      solution: r`L'événement $A \cap B$ correspond au chemin qui passe par $A$ puis par $B$. Le long de ce chemin, on multiplie les probabilités :
$$P(A \cap B)=P(A)\times P_A(B)=0{,}65\times 0{,}4=0{,}26.$$
Les autres valeurs correspondent à d'autres chemins ou à d'autres calculs : $0{,}39=0{,}65\times 0{,}6=P(A \cap \overline B)$, $0{,}105=0{,}35\times 0{,}3=P(\overline A \cap B)$ et $0{,}65=P(A)$.

**Réponse finale :** $P(A \cap B)=0{,}26$.`,
      difficulty: 1,
      skills: ["Arbre pondéré", "Probabilités composées"],
    },
    {
      title: "Conditionnelle et pourcentages d'élèves",
      prompt: r`Dans un lycée, $60\,\%$ des élèves suivent l'anglais et $25\,\%$ des élèves suivent à la fois l'anglais et le latin. On note $A$ l'événement « l'élève suit l'anglais » et $L$ l'événement « l'élève suit le latin ». Quelle égalité est vraie ?`,
      type: "qcm",
      options: [
        r`$P_A(L)=\frac{5}{12}$`,
        r`$P_A(L)=\frac14$`,
        r`$P_L(A)=\frac14$`,
        r`$P_A(L)=\frac35$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`$P_A(L)=\frac{P(A\cap L)}{P(A)}$ : au numérateur, la part des élèves qui suivent les deux langues ; au dénominateur, celle des élèves qui suivent l'anglais.`,
      solution: r`On a $P(A)=0{,}60$ et $P(A\cap L)=0{,}25$. Par définition d'une probabilité conditionnelle,
$$P_A(L)=\frac{P(A\cap L)}{P(A)}=\frac{0{,}25}{0{,}60}=\frac{25}{60}=\frac{5}{12}.$$
Les autres propositions sont fausses : $\frac14=0{,}25$ est $P(A\cap L)$ et non $P_A(L)$ ; $\frac35=0{,}60$ est $P(A)$ ; enfin $P_L(A)=\frac14$ imposerait $P(L)=4\times 0{,}25=1$, donc $P(A\cap L)=P(A)=0{,}60$, ce qui contredit $P(A\cap L)=0{,}25$.

**Réponse finale :** $P_A(L)=\frac{5}{12}$.`,
      difficulty: 1,
      skills: ["Probabilité conditionnelle", "Pourcentages"],
    },
    {
      title: "Conditionnelle par l'événement contraire",
      prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=0{,}8$ et $P(A\cap B)=0{,}2$. Que vaut $P_A(\overline B)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.75, tolerance: 0 },
      hint: r`$P_A(\overline B)=1-P_A(B)$ et $P_A(B)=\frac{P(A\cap B)}{P(A)}$.`,
      solution: r`On calcule d'abord la probabilité que $B$ se réalise sachant $A$ :
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0{,}2}{0{,}8}=0{,}25.$$
Comme $B$ et $\overline B$ sont des événements contraires, $P_A(\overline B)=1-P_A(B)=1-0{,}25=0{,}75$.

Autre méthode : $P(A\cap \overline B)=P(A)-P(A\cap B)=0{,}8-0{,}2=0{,}6$, donc $P_A(\overline B)=\frac{0{,}6}{0{,}8}=0{,}75$.

**Réponse finale :** $P_A(\overline B)=0{,}75$.`,
      difficulty: 1,
      skills: ["Probabilité conditionnelle", "Événement contraire"],
    },
    {
      title: "Articles en promotion et ventes en ligne",
      prompt: r`Un magasin vend $35\,\%$ de ses articles en promotion. Parmi les articles en promotion, $60\,\%$ sont proposés en ligne ; parmi les articles qui ne sont pas en promotion, $20\,\%$ sont proposés en ligne. Quelle est la probabilité qu'un article choisi au hasard soit proposé en ligne ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.34, tolerance: 0 },
      hint: r`Fais un arbre : première étape « promotion / pas de promotion », deuxième étape « en ligne / pas en ligne ». Utilise la formule des probabilités totales.`,
      solution: r`Notons $P$ l'événement « l'article est en promotion » et $L$ l'événement « l'article est proposé en ligne ». On a $P(P)=0{,}35$, $P_P(L)=0{,}60$ et $P_{\overline P}(L)=0{,}20$.

Les événements $P$ et $\overline P$ forment une partition de l'univers, donc d'après la formule des probabilités totales :
$$P(L)=P(P\cap L)+P(\overline P\cap L)=P(P)\,P_P(L)+P(\overline P)\,P_{\overline P}(L).$$
Or $P(\overline P)=1-0{,}35=0{,}65$, d'où
$$P(L)=0{,}35\times 0{,}60+0{,}65\times 0{,}20=0{,}21+0{,}13=0{,}34.$$

**Réponse finale :** $P(L)=0{,}34$.`,
      difficulty: 1,
      skills: ["Probabilités totales", "Arbre pondéré"],
    },
    {
      title: "Reconnaître l'indépendance",
      prompt: r`Deux événements $A$ et $B$ vérifient $P(A)=0{,}5$, $P(B)=0{,}6$ et $P(A\cap B)=0{,}3$. Recopier et compléter la phrase : « Les événements $A$ et $B$ sont ... ». Répondre par un seul mot.`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["indépendants", "independants", "indépendant", "independant"],
      },
      hint: r`Compare $P(A\cap B)$ avec $P(A)\times P(B)$.`,
      solution: r`On calcule séparément les deux membres de la définition de l'indépendance :
$$P(A)\times P(B)=0{,}5\times 0{,}6=0{,}30 \quad\text{et}\quad P(A\cap B)=0{,}3=0{,}30.$$
Comme $P(A\cap B)=P(A)\times P(B)$, les événements $A$ et $B$ sont indépendants. On remarque aussi que $P_A(B)=\frac{0{,}3}{0{,}5}=0{,}6=P(B)$ : savoir que $A$ est réalisé ne modifie pas la probabilité de $B$.

**Réponse finale :** les événements $A$ et $B$ sont **indépendants**.`,
      difficulty: 1,
      skills: ["Indépendance", "Définition"],
    },
    {
      title: "Trois ateliers et probabilité inverse",
      prompt: r`Une entreprise fabrique des pièces dans trois ateliers : l'atelier $A$ produit $50\,\%$ des pièces, l'atelier $B$ en produit $30\,\%$ et l'atelier $C$ $20\,\%$. Les proportions de pièces défectueuses sont respectivement $2\,\%$, $5\,\%$ et $1\,\%$. On prélève une pièce au hasard et on constate qu'elle est défectueuse. Quelle est la probabilité qu'elle provienne de l'atelier $B$ ? (Donner la valeur exacte ou un arrondi à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 5 / 9, tolerance: 0.001 },
      hint: r`Calcule d'abord $P(D)$ avec les trois branches de l'arbre, puis $P_D(B)=\frac{P(B\cap D)}{P(D)}$.`,
      solution: r`Notons $D$ l'événement « la pièce est défectueuse ». Les ateliers $A$, $B$ et $C$ forment une partition de l'univers. D'après la formule des probabilités totales :
$$P(D)=P(A\cap D)+P(B\cap D)+P(C\cap D)=0{,}50\times 0{,}02+0{,}30\times 0{,}05+0{,}20\times 0{,}01.$$
Ainsi $P(D)=0{,}010+0{,}015+0{,}002=0{,}027$.

Sachant que la pièce est défectueuse, la probabilité qu'elle vienne de l'atelier $B$ est
$$P_D(B)=\frac{P(B\cap D)}{P(D)}=\frac{0{,}015}{0{,}027}=\frac{15}{27}=\frac59\approx 0{,}556.$$

**Réponse finale :** $P_D(B)=\frac59\approx 0{,}556$.`,
      difficulty: 2,
      skills: ["Probabilités totales", "Bayes", "Arbre pondéré"],
    },
    {
      title: "Indépendance sur un lancer de dé",
      prompt: r`On lance un dé cubique équilibré. On considère $A$ : « le numéro obtenu est pair » et $B$ : « le numéro obtenu est un multiple de $3$ ». Que peut-on dire de $A$ et $B$ ?`,
      type: "qcm",
      options: [
        r`$A$ et $B$ sont indépendants, car $P(A\cap B)=\frac16=P(A)\times P(B)$.`,
        r`$A$ et $B$ sont indépendants, car $A\cap B=\varnothing$.`,
        r`$A$ et $B$ ne sont pas indépendants, car $P(A\cap B)\neq P(A)\times P(B)$.`,
        r`$A$ et $B$ ne sont pas indépendants, car $P(A)\neq P(B)$.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`$A=\{2\,;\,4\,;\,6\}$ et $B=\{3\,;\,6\}$ : calcule $P(A)$, $P(B)$ puis $P(A\cap B)$.`,
      solution: r`Dans l'univers $\Omega=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ muni de l'équiprobabilité, $A=\{2\,;\,4\,;\,6\}$ donc $P(A)=\frac{3}{6}=\frac12$, et $B=\{3\,;\,6\}$ donc $P(B)=\frac{2}{6}=\frac13$.

L'intersection est $A\cap B=\{6\}$, donc $P(A\cap B)=\frac16$. Par ailleurs,
$$P(A)\times P(B)=\frac12\times\frac13=\frac16=P(A\cap B).$$
Les événements $A$ et $B$ sont donc indépendants. Ils ne sont pas incompatibles puisque $6\in A\cap B$, et le fait que $P(A)\neq P(B)$ n'empêche pas l'indépendance.

**Réponse finale :** $A$ et $B$ sont indépendants, car $P(A\cap B)=\frac16=P(A)\times P(B)$.`,
      difficulty: 2,
      skills: ["Indépendance", "Lancer de dé"],
    },
    {
      title: "Propriétés de l'indépendance",
      prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)>0$ et $P(B)>0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`Si $A$ et $B$ sont indépendants, alors $P_A(B)=P(B)$.`,
        r`Si $A$ et $B$ sont indépendants, alors $\overline A$ et $\overline B$ sont indépendants.`,
        r`Si $A$ et $B$ sont incompatibles, alors $A$ et $B$ sont indépendants.`,
        r`Si $P(A\cap B)=P(A)\times P(B)$, alors $A$ et $B$ sont indépendants.`,
        r`Si $A$ et $B$ sont indépendants, alors $P(A\cup B)=P(A)+P(B)$.`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Teste chaque affirmation avec les définitions : indépendance ($P(A\cap B)=P(A)P(B)$), incompatibilité ($P(A\cap B)=0$) et formule de la réunion.`,
      solution: r`Analysons chaque affirmation.

- **Affirmation 1 (vraie).** Si $A$ et $B$ sont indépendants, $P(A\cap B)=P(A)P(B)$, donc $P_A(B)=\frac{P(A\cap B)}{P(A)}=P(B)$.
- **Affirmation 2 (vraie).** Si $A$ et $B$ sont indépendants, alors
$$P(\overline A\cap\overline B)=1-P(A\cup B)=1-\bigl(P(A)+P(B)-P(A)P(B)\bigr)=(1-P(A))(1-P(B))=P(\overline A)P(\overline B),$$
donc $\overline A$ et $\overline B$ sont indépendants.
- **Affirmation 3 (fausse).** Si $A$ et $B$ sont incompatibles, $P(A\cap B)=0$, alors que $P(A)P(B)>0$ puisque $P(A)>0$ et $P(B)>0$. Ils ne sont donc pas indépendants.
- **Affirmation 4 (vraie).** C'est exactement la définition de l'indépendance.
- **Affirmation 5 (fausse).** En général $P(A\cup B)=P(A)+P(B)-P(A)P(B)$, et $P(A)P(B)>0$, donc $P(A\cup B)<P(A)+P(B)$.

**Réponse finale :** les affirmations 1, 2 et 4.`,
      difficulty: 2,
      skills: ["Indépendance", "Probabilités"],
    },
    {
      title: "Tirages sans remise et probabilité inverse",
      prompt: r`Une urne contient $5$ boules blanches et $3$ boules noires, indiscernables au toucher. On tire successivement deux boules sans remise. Sachant que la deuxième boule tirée est blanche, quelle est la probabilité que la première boule tirée soit noire ? (Donner la valeur exacte ou un arrondi à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 3 / 7, tolerance: 0.001 },
      hint: r`Note $N_1$ : « la première boule est noire » et $B_2$ : « la deuxième est blanche ». Calcule $P(B_2)$ par la formule des probabilités totales, puis $P_{B_2}(N_1)=\frac{P(N_1\cap B_2)}{P(B_2)}$.`,
      solution: r`Notons $N_1$ l'événement « la première boule est noire » et $B_2$ l'événement « la deuxième boule est blanche ».

D'une part, $P(N_1\cap B_2)=P(N_1)\times P_{N_1}(B_2)=\frac38\times\frac57=\frac{15}{56}$.

D'autre part, en utilisant la formule des probabilités totales avec la partition $B_1$ (première boule blanche) et $N_1$ :
$$P(B_2)=P(B_1)\times P_{B_1}(B_2)+P(N_1)\times P_{N_1}(B_2)=\frac58\times\frac47+\frac38\times\frac57=\frac{20}{56}+\frac{15}{56}=\frac{35}{56}=\frac58.$$
Ainsi
$$P_{B_2}(N_1)=\frac{P(N_1\cap B_2)}{P(B_2)}=\frac{15/56}{5/8}=\frac{15}{56}\times\frac85=\frac37\approx 0{,}429.$$

**Réponse finale :** $P_{B_2}(N_1)=\frac37\approx 0{,}429$.`,
      difficulty: 2,
      skills: ["Probabilités totales", "Bayes", "Arbre pondéré"],
    },
    {
      title: "Pile ou face conditionné",
      prompt: r`On lance $4$ fois une pièce équilibrée, de façon indépendante. On note $X$ le nombre de « pile » obtenus. Sachant que $X\ge 2$, quelle est la probabilité que $X=2$ ? (Donner la valeur exacte ou un arrondi à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 6 / 11, tolerance: 0.001 },
      hint: r`$X$ suit la loi binomiale $\mathcal B\left(4\,;\,\frac12\right)$. Calcule $P(X=2)$ et $P(X\ge 2)=P(X=2)+P(X=3)+P(X=4)$.`,
      solution: r`L'expérience est la répétition de $4$ lancers indépendants ; $X$ suit donc la loi binomiale $\mathcal B\left(4\,;\,\frac12\right)$. Pour $k\in\{0\,;\,1\,;\,2\,;\,3\,;\,4\}$,
$$P(X=k)=\binom4k\left(\frac12\right)^4=\frac{\binom4k}{16}.$$
Ainsi $P(X=2)=\frac{6}{16}$, $P(X=3)=\frac{4}{16}$ et $P(X=4)=\frac{1}{16}$, d'où
$$P(X\ge 2)=\frac{6}{16}+\frac{4}{16}+\frac{1}{16}=\frac{11}{16}.$$
Comme l'événement $\{X=2\}$ est inclus dans $\{X\ge 2\}$, on a $\{X=2\}\cap\{X\ge 2\}=\{X=2\}$. Donc
$$P_{\{X\ge 2\}}(X=2)=\frac{P(X=2)}{P(X\ge 2)}=\frac{6/16}{11/16}=\frac{6}{11}\approx 0{,}545.$$

**Réponse finale :** la probabilité vaut $\frac{6}{11}\approx 0{,}545$.`,
      difficulty: 2,
      skills: ["Loi binomiale", "Probabilité conditionnelle"],
    },
    {
      title: "Détecteur automatique et faux positifs",
      prompt: r`Dans un lot de copies, $5\,\%$ contiennent au moins une erreur. Un correcteur automatique signale $92\,\%$ des copies qui contiennent une erreur et signale à tort $8\,\%$ des copies sans erreur. Une copie est signalée par le correcteur. Quelle est la probabilité qu'elle contienne réellement une erreur ? (Arrondir à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 23 / 61, tolerance: 0.001 },
      hint: r`Note $E$ : « la copie contient une erreur » et $S$ : « la copie est signalée ». Calcule $P(S)$ par la formule des probabilités totales, puis $P_S(E)=\frac{P(E\cap S)}{P(S)}$.`,
      solution: r`Notons $E$ l'événement « la copie contient au moins une erreur » et $S$ l'événement « la copie est signalée ». On sait que $P(E)=0{,}05$, $P(\overline E)=0{,}95$, $P_E(S)=0{,}92$ et $P_{\overline E}(S)=0{,}08$.

La probabilité qu'une copie soit à la fois erronée et signalée est
$$P(E\cap S)=P(E)\times P_E(S)=0{,}05\times 0{,}92=0{,}046.$$
Celle qu'une copie sans erreur soit signalée à tort est
$$P(\overline E\cap S)=P(\overline E)\times P_{\overline E}(S)=0{,}95\times 0{,}08=0{,}076.$$
Par la formule des probabilités totales,
$$P(S)=P(E\cap S)+P(\overline E\cap S)=0{,}046+0{,}076=0{,}122.$$
La probabilité cherchée est donc
$$P_S(E)=\frac{P(E\cap S)}{P(S)}=\frac{0{,}046}{0{,}122}=\frac{46}{122}=\frac{23}{61}\approx 0{,}377.$$

**Réponse finale :** $P_S(E)=\frac{23}{61}\approx 0{,}377$.`,
      difficulty: 3,
      skills: ["Probabilités totales", "Bayes", "Arbre pondéré"],
    },
    {
      title: "Probabilité totale avec un paramètre",
      prompt: r`Soient $A$ et $B$ deux événements tels que $P(A)=x$ avec $0<x<1$, $P_A(B)=\frac34$ et $P_{\overline A}(B)=\frac15$. Exprimer $P(B)$ en fonction de $x$ (forme développée et réduite).`,
      type: "expression",
      answer: { type: "expression", expected: "0.2+0.55*x" },
      hint: r`$P(B)=P(A)\,P_A(B)+P(\overline A)\,P_{\overline A}(B)$ et $P(\overline A)=1-x$.`,
      solution: r`Comme $P(A)=x$, on a $P(\overline A)=1-x$. La formule des probabilités totales donne
$$P(B)=P(A)\,P_A(B)+P(\overline A)\,P_{\overline A}(B)=x\times\frac34+(1-x)\times\frac15.$$
On développe :
$$P(B)=\frac34 x+\frac15-\frac15 x=\left(\frac34-\frac15\right)x+\frac15=\left(\frac{15}{20}-\frac{4}{20}\right)x+\frac15=\frac{11}{20}x+\frac15.$$
Ainsi $P(B)=0{,}55x+0{,}2$ (ou $\frac{11}{20}x+\frac15$).

**Réponse finale :** $P(B)=\frac{11}{20}x+\frac15=0{,}55x+0{,}2$.`,
      difficulty: 2,
      skills: ["Probabilités totales", "Calcul littéral"],
    },
    {
      title: "Vrai ou faux sur le conditionnement",
      prompt: r`Soient $A$ et $B$ deux événements tels que $0<P(A)<1$ et $P(B)>0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`Si $P_A(B)=P_{\overline A}(B)$, alors $A$ et $B$ sont indépendants.`,
        r`Si $A$ et $B$ sont indépendants, alors $P_A(B)+P_{\overline A}(B)=1$.`,
        r`Si $A$ et $B$ sont incompatibles, alors $P_A(B)=P_B(A)=0$.`,
        r`Si $A$ et $B$ sont indépendants, alors $P(A\cap\overline B)=P(A)\,(1-P(B))$.`,
        r`Si $A$ et $B$ sont indépendants, alors $A$ et $B$ sont incompatibles.`,
      ],
      answer: { type: "multi", correct: [0, 2, 3] },
      hint: r`Pour la première affirmation, utilise la formule des probabilités totales pour $P(B)$. Pour les autres, reviens à $P(A\cap B)=P(A)P(B)$ et à $P(A\cap B)=0$ en cas d'incompatibilité.`,
      solution: r`- **Affirmation 1 (vraie).** Posons $q=P_A(B)=P_{\overline A}(B)$. La formule des probabilités totales donne
$$P(B)=P(A)\,P_A(B)+P(\overline A)\,P_{\overline A}(B)=q\bigl(P(A)+P(\overline A)\bigr)=q.$$
Ainsi $P_A(B)=P(B)$, ce qui signifie que $A$ et $B$ sont indépendants.
- **Affirmation 2 (fausse).** Si $A$ et $B$ sont indépendants, $P_A(B)=P(B)$ et, de même, $P_{\overline A}(B)=P(B)$. La somme vaut donc $2P(B)$, qui n'est pas nécessairement égale à $1$ (par exemple, si $P(B)=0{,}3$, elle vaut $0{,}6$).
- **Affirmation 3 (vraie).** Si $A$ et $B$ sont incompatibles, $P(A\cap B)=0$. Comme $P(A)>0$ et $P(B)>0$,
$$P_A(B)=\frac{P(A\cap B)}{P(A)}=0 \quad\text{et}\quad P_B(A)=\frac{P(A\cap B)}{P(B)}=0.$$
- **Affirmation 4 (vraie).** $A=(A\cap B)\cup(A\cap\overline B)$, union disjointe, donc
$$P(A\cap\overline B)=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)\bigl(1-P(B)\bigr).$$
- **Affirmation 5 (fausse).** Deux événements indépendants de probabilités non nulles vérifient $P(A\cap B)=P(A)P(B)>0$, donc ils ne sont pas incompatibles.

**Réponse finale :** les affirmations 1, 3 et 4.`,
      difficulty: 3,
      skills: ["Indépendance", "Probabilités conditionnelles", "Raisonnement"],
    },
    {
      title: "Famille de deux enfants",
      prompt: r`Une famille a deux enfants. On suppose que, pour chaque enfant, la probabilité de naître garçon vaut $\frac12$, et que les sexes des deux enfants sont indépendants. On sait qu'au moins l'un des deux enfants est un garçon. Quelle est la probabilité que les deux enfants soient des garçons ?`,
      type: "qcm",
      options: [r`$\frac13$`, r`$\frac12$`, r`$\frac14$`, r`$\frac23$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Liste les quatre issues équiprobables $GG$, $GF$, $FG$, $FF$ (dans l'ordre aîné-cadet), puis restreins l'univers à l'événement « au moins un garçon ».`,
      solution: r`Notons $G$ « garçon » et $F$ « fille ». L'univers des deux naissances, dans l'ordre aîné-cadet, est
$$\Omega=\{GG\,;\,GF\,;\,FG\,;\,FF\},$$
les quatre issues étant équiprobables (probabilité $\frac14$ chacune).

Soit $C$ l'événement « au moins un enfant est un garçon » : $C=\{GG\,;\,GF\,;\,FG\}$, donc $P(C)=\frac34$. Soit $D$ l'événement « les deux enfants sont des garçons » : $D=\{GG\}$, donc $P(C\cap D)=P(D)=\frac14$. Ainsi
$$P_C(D)=\frac{P(C\cap D)}{P(C)}=\frac{1/4}{3/4}=\frac13.$$
L'erreur classique consiste à répondre $\frac12$ en oubliant que $GF$ et $FG$ sont deux issues distinctes.

**Réponse finale :** la probabilité vaut $\frac13$.`,
      difficulty: 3,
      skills: ["Probabilité conditionnelle", "Équiprobabilité", "Modélisation"],
    },
    {
      title: "Deux dés : somme et présence d'un 6",
      prompt: r`On lance deux dés cubiques équilibrés et on note $A$ l'événement « la somme des deux dés est supérieure ou égale à $10$ » et $B$ l'événement « au moins un des deux dés affiche un $6$ ». Les événements $A$ et $B$ sont-ils indépendants ? Répondre par « oui » ou par « non ».`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "non",
          "ils ne sont pas indépendants",
          "non ils ne sont pas indépendants",
          "A et B ne sont pas indépendants",
          "non pas indépendants",
        ],
      },
      hint: r`$P(A\cap B)$ se lit dans la liste des $36$ couples : compte les couples de somme au moins $10$ contenant un $6$. Compare ensuite $P(A\cap B)$ et $P(A)\times P(B)$.`,
      solution: r`Il y a $36$ couples équiprobables. L'événement $A$ contient les couples de somme $10$ : $(4\,;\,6)$, $(5\,;\,5)$, $(6\,;\,4)$ ; de somme $11$ : $(5\,;\,6)$, $(6\,;\,5)$ ; de somme $12$ : $(6\,;\,6)$. Donc $P(A)=\frac{6}{36}=\frac16$.

L'événement $B$ contient les couples dont le premier dé vaut $6$ ($6$ couples) ou dont le second vaut $6$ ($6$ couples), en retirant $(6\,;\,6)$ compté deux fois : $P(B)=\frac{11}{36}$.

L'intersection $A\cap B$ contient $(4\,;\,6)$, $(6\,;\,4)$, $(5\,;\,6)$, $(6\,;\,5)$ et $(6\,;\,6)$, soit $5$ couples : $P(A\cap B)=\frac{5}{36}$. Or
$$P(A)\times P(B)=\frac16\times\frac{11}{36}=\frac{11}{216}\neq\frac{5}{36}=\frac{30}{216}.$$
Donc $A$ et $B$ ne sont pas indépendants.

**Réponse finale :** non, $A$ et $B$ ne sont pas indépendants.`,
      difficulty: 3,
      skills: ["Indépendance", "Lancer de deux dés", "Dénombrement"],
    },
  ],

  // -------------------------------------------------------------------------
  "1re-variables-aleatoires": [
    {
      title: "Espérance d'une variable sur quatre valeurs",
      prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$, $2$ et $3$ avec les probabilités respectives $0{,}1$, $0{,}4$, $0{,}3$ et $0{,}2$. Que vaut $E(X)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1.6, tolerance: 0 },
      hint: r`$E(X)=0\times 0{,}1+1\times 0{,}4+2\times 0{,}3+3\times 0{,}2$.`,
      solution: r`Par définition de l'espérance,
$$E(X)=\sum_i x_i\,p_i=0\times 0{,}1+1\times 0{,}4+2\times 0{,}3+3\times 0{,}2=0+0{,}4+0{,}6+0{,}6=1{,}6.$$
On vérifie au passage que la somme des probabilités vaut $0{,}1+0{,}4+0{,}3+0{,}2=1$.

**Réponse finale :** $E(X)=1{,}6$.`,
      difficulty: 1,
      skills: ["Espérance", "Loi de probabilité"],
    },
    {
      title: "Calculer un coefficient binomial",
      prompt: r`Que vaut $\binom{7}{3}$ ?`,
      type: "qcm",
      options: [r`$35$`, r`$21$`, r`$210$`, r`$840$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$\binom{n}{k}=\frac{n!}{k!\,(n-k)!}$ ; ici $\binom73=\frac{7!}{3!\,4!}$.`,
      solution: r`On applique la formule :
$$\binom73=\frac{7!}{3!\,4!}=\frac{7\times 6\times 5\times 4!}{3\times 2\times 1\times 4!}=\frac{7\times 6\times 5}{6}=\frac{210}{6}=35.$$
Les valeurs $210=7\times 6\times 5$ et $840=7!$ correspondent à des erreurs de division par $3!$ ou $4!$.

**Réponse finale :** $\binom73=35$.`,
      difficulty: 1,
      skills: ["Coefficient binomial", "Dénombrement"],
    },
    {
      title: "Probabilité de zéro succès",
      prompt: r`$X$ suit la loi binomiale $\mathcal B(4\,;\,0{,}3)$. Que vaut $P(X=0)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.2401, tolerance: 0 },
      hint: r`$P(X=0)=\binom40\times 0{,}3^0\times 0{,}7^4=0{,}7^4$.`,
      solution: r`Pour $k=0$, la formule de la loi binomiale donne
$$P(X=0)=\binom40\times 0{,}3^0\times(1-0{,}3)^{4-0}=1\times 1\times 0{,}7^4.$$
Or $0{,}7^2=0{,}49$, donc $0{,}7^4=0{,}49^2=0{,}2401$.

**Réponse finale :** $P(X=0)=0{,}2401$.`,
      difficulty: 1,
      skills: ["Loi binomiale", "Calcul de probabilité"],
    },
    {
      title: "Identifier les paramètres de la loi binomiale",
      prompt: r`On lance $6$ fois un dé cubique équilibré, de façon indépendante. On note $X$ le nombre de lancers pour lesquels le numéro obtenu est supérieur ou égal à $5$. Quelle est la loi suivie par $X$ ?`,
      type: "qcm",
      options: [
        r`$\mathcal B\left(6\,;\,\frac13\right)$`,
        r`$\mathcal B\left(6\,;\,\frac23\right)$`,
        r`$\mathcal B\left(6\,;\,\frac16\right)$`,
        r`$X$ ne suit pas une loi binomiale`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Les numéros supérieurs ou égaux à $5$ sont $5$ et $6$ : il y a $2$ issues favorables sur $6$.`,
      solution: r`On répète $6$ fois la même expérience (lancer un dé) de façon indépendante. Chaque lancer n'a que deux issues utiles : le succès « obtenir $5$ ou $6$ », de probabilité $p=\frac26=\frac13$, et l'échec « obtenir $1$, $2$, $3$ ou $4$ », de probabilité $\frac46=\frac23$. Enfin $X$ compte le nombre de succès.

$X$ suit donc la loi binomiale $\mathcal B\left(6\,;\,\frac13\right)$.

**Réponse finale :** $X$ suit $\mathcal B\left(6\,;\,\frac13\right)$.`,
      difficulty: 1,
      skills: ["Loi binomiale", "Modélisation"],
    },
    {
      title: "Espérance binomiale par un calcul direct",
      prompt: r`$X$ suit la loi binomiale $\mathcal B(60\,;\,0{,}35)$. Que vaut $E(X)$ ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["21", "21,0", "21.0", "vingt et un", "vingt-et-un"],
      },
      hint: r`$E(X)=np$.`,
      solution: r`Si $X$ suit la loi binomiale $\mathcal B(n\,;\,p)$, alors $E(X)=np$. Ici $n=60$ et $p=0{,}35$, donc
$$E(X)=60\times 0{,}35=21.$$

**Réponse finale :** $E(X)=21$.`,
      difficulty: 1,
      skills: ["Loi binomiale", "Espérance"],
    },
    {
      title: "Variance d'une loi sur quatre valeurs",
      prompt: r`Une variable aléatoire $X$ prend les valeurs $0$, $1$, $2$ et $3$ avec les probabilités respectives $0{,}2$, $0{,}3$, $0{,}4$ et $0{,}1$. Que vaut $V(X)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.84, tolerance: 0 },
      hint: r`Calcule $E(X)$, puis $E(X^2)=\sum x_i^2p_i$, et enfin $V(X)=E(X^2)-\bigl(E(X)\bigr)^2$.`,
      solution: r`Commençons par l'espérance :
$$E(X)=0\times 0{,}2+1\times 0{,}3+2\times 0{,}4+3\times 0{,}1=0+0{,}3+0{,}8+0{,}3=1{,}4.$$
Calculons ensuite le moment d'ordre $2$ :
$$E(X^2)=0^2\times 0{,}2+1^2\times 0{,}3+2^2\times 0{,}4+3^2\times 0{,}1=0+0{,}3+1{,}6+0{,}9=2{,}8.$$
D'après la formule de König,
$$V(X)=E(X^2)-\bigl(E(X)\bigr)^2=2{,}8-1{,}4^2=2{,}8-1{,}96=0{,}84.$$

**Réponse finale :** $V(X)=0{,}84$.`,
      difficulty: 2,
      skills: ["Variance", "Espérance", "Formule de König"],
    },
    {
      title: "Écart type d'une transformée affine",
      prompt: r`$X$ suit la loi binomiale $\mathcal B(16\,;\,0{,}25)$ et on pose $Y=2X+5$. Que vaut l'écart type $\sigma(Y)$ ?`,
      type: "qcm",
      options: [r`$2\sqrt3$`, r`$\sqrt3$`, r`$4\sqrt3$`, r`$2\sqrt3+5$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $V(X)=np(1-p)$, puis utilise $\sigma(aX+b)=|a|\,\sigma(X)$.`,
      solution: r`On a $n=16$ et $p=0{,}25$, donc
$$V(X)=np(1-p)=16\times 0{,}25\times 0{,}75=4\times 0{,}75=3, \qquad \sigma(X)=\sqrt3.$$
Pour tous réels $a$ et $b$, $\sigma(aX+b)=|a|\,\sigma(X)$ : l'écart type est multiplié par $|a|$ et l'ajout de $b$ ne le modifie pas. Ainsi, avec $a=2$ et $b=5$,
$$\sigma(Y)=\sigma(2X+5)=2\,\sigma(X)=2\sqrt3.$$
On peut vérifier : $V(Y)=2^2V(X)=4\times 3=12$, donc $\sigma(Y)=\sqrt{12}=2\sqrt3$.

**Réponse finale :** $\sigma(Y)=2\sqrt3$.`,
      difficulty: 2,
      skills: ["Écart type", "Loi binomiale", "Transformation affine"],
    },
    {
      title: "Probabilité d'exactement deux succès",
      prompt: r`$X$ suit la loi binomiale $\mathcal B(6\,;\,0{,}4)$. Que vaut $P(X=2)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.31104, tolerance: 0 },
      hint: r`$P(X=2)=\binom62\times 0{,}4^2\times 0{,}6^4$.`,
      solution: r`D'après la formule de la loi binomiale,
$$P(X=2)=\binom62\times 0{,}4^2\times(1-0{,}4)^{6-2}=15\times 0{,}16\times 0{,}6^4.$$
Or $0{,}6^2=0{,}36$ et $0{,}6^4=0{,}36^2=0{,}1296$, donc
$$P(X=2)=15\times 0{,}16\times 0{,}1296=2{,}4\times 0{,}1296=0{,}31104.$$

**Réponse finale :** $P(X=2)=0{,}31104$.`,
      difficulty: 2,
      skills: ["Loi binomiale", "Coefficient binomial"],
    },
    {
      title: "Mise d'un jeu équitable",
      prompt: r`Un jeu consiste à payer une mise $m$ (en euros), puis à recevoir un gain brut de $15$ € avec la probabilité $0{,}1$, de $5$ € avec la probabilité $0{,}3$, et aucun gain avec la probabilité $0{,}6$. Quelle mise $m$ rend ce jeu équitable ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: r`Le gain net est $G=\text{gain brut}-m$. Le jeu est équitable si $E(G)=0$, c'est-à-dire si $m$ est égal à l'espérance du gain brut.`,
      solution: r`Notons $B$ le gain brut. Sa loi est : $P(B=15)=0{,}1$, $P(B=5)=0{,}3$ et $P(B=0)=0{,}6$. Son espérance vaut
$$E(B)=15\times 0{,}1+5\times 0{,}3+0\times 0{,}6=1{,}5+1{,}5=3.$$
Le gain net du joueur est $G=B-m$. Par linéarité de l'espérance,
$$E(G)=E(B)-m=3-m.$$
Le jeu est équitable lorsque $E(G)=0$, soit $m=3$.

**Réponse finale :** le jeu est équitable pour une mise $m=3$ €.`,
      difficulty: 2,
      skills: ["Espérance", "Jeu équitable", "Modélisation"],
    },
    {
      title: "Reconnaître un schéma de Bernoulli",
      prompt: r`Dans lesquelles des situations suivantes la variable aléatoire $X$ suit-elle une loi binomiale ?`,
      type: "multi",
      options: [
        r`On lance $10$ fois une pièce équilibrée et on compte le nombre de « face » obtenus.`,
        r`On tire simultanément $3$ boules d'une urne contenant $4$ boules blanches et $6$ boules noires et on compte les boules blanches obtenues.`,
        r`On lance un dé équilibré jusqu'à obtenir un $6$ et on compte le nombre de lancers nécessaires.`,
        r`On prélève $4$ pièces avec remise dans un lot dont $5\,\%$ des pièces sont défectueuses et on compte les pièces défectueuses.`,
        r`On répond au hasard à $8$ questions d'un QCM à $4$ choix (une seule bonne réponse par question) et on compte les bonnes réponses.`,
      ],
      answer: { type: "multi", correct: [0, 3, 4] },
      hint: r`Vérifie à chaque fois les trois conditions : $n$ épreuves identiques et indépendantes, deux issues (succès de probabilité $p$), et $X$ compte les succès.`,
      solution: r`- **Situation 1 (oui).** $10$ lancers identiques et indépendants, deux issues équiprobables, $X$ compte les succès : $X$ suit $\mathcal B\left(10\,;\,\frac12\right)$.
- **Situation 2 (non).** Les $3$ boules sont tirées simultanément, sans remise : les tirages ne sont pas indépendants et la probabilité d'obtenir une boule blanche change d'un tirage à l'autre. Ce n'est pas une répétition d'épreuves de Bernoulli identiques et indépendantes.
- **Situation 3 (non).** Le nombre de lancers n'est pas fixé à l'avance : on s'arrête au premier $6$. $X$ ne suit pas une loi binomiale.
- **Situation 4 (oui).** Les $4$ prélèvements avec remise sont indépendants, chaque pièce est défectueuse avec la même probabilité $p=0{,}05$, et $X$ compte les succès : $X$ suit $\mathcal B(4\,;\,0{,}05)$.
- **Situation 5 (oui).** Les réponses sont données au hasard, donc indépendantes, avec une probabilité de succès $p=\frac14$ à chaque question ; $X$ suit $\mathcal B\left(8\,;\,\frac14\right)$.

**Réponse finale :** les situations 1, 4 et 5.`,
      difficulty: 2,
      skills: ["Loi binomiale", "Schéma de Bernoulli", "Modélisation"],
    },
    {
      title: "Probabilité binomiale en fonction du paramètre",
      prompt: r`Soit $X$ une variable aléatoire suivant la loi binomiale $\mathcal B(5\,;\,x)$, où $x\in\,]0\,;\,1[$. Exprimer $P(X=2)$ en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "10*x^2*(1-x)^3" },
      hint: r`$P(X=2)=\binom52\,x^2\,(1-x)^{5-2}$.`,
      solution: r`D'après la formule de la loi binomiale, avec $n=5$, $p=x$ et $k=2$ :
$$P(X=2)=\binom52\,x^2\,(1-x)^{5-2}=10\,x^2\,(1-x)^3.$$
On peut laisser cette forme factorisée (ou développer : $10x^2-30x^3+30x^4-10x^5$).

**Réponse finale :** $P(X=2)=10x^2(1-x)^3$.`,
      difficulty: 2,
      skills: ["Loi binomiale", "Calcul littéral"],
    },
    {
      title: "Au moins un composant défectueux",
      prompt: r`Dans un lot très important de composants électroniques, la proportion de composants défectueux est $p=0{,}002$. On prélève $500$ composants au hasard, assimilés à des tirages indépendants avec remise. Quelle est la probabilité qu'au moins un composant soit défectueux ? (Arrondir à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.6324887451428414, tolerance: 0.001 },
      hint: r`$X\sim\mathcal B(500\,;\,0{,}002)$. Passe par l'événement contraire : $P(X\ge 1)=1-P(X=0)=1-0{,}998^{500}$.`,
      solution: r`Soit $X$ le nombre de composants défectueux parmi les $500$ prélevés. Les prélèvements sont indépendants, chacun a deux issues (défectueux avec la probabilité $p=0{,}002$, ou conforme avec la probabilité $1-p=0{,}998$), et $X$ compte les succès. Donc $X$ suit la loi binomiale $\mathcal B(500\,;\,0{,}002)$.

L'événement « au moins un composant est défectueux » est le contraire de « aucun composant n'est défectueux ». Ainsi
$$P(X\ge 1)=1-P(X=0)=1-\binom{500}{0}\,0{,}002^0\,0{,}998^{500}=1-0{,}998^{500}.$$
Or $0{,}998^{500}\approx 0{,}3675$, d'où
$$P(X\ge 1)\approx 1-0{,}3675=0{,}6325\approx 0{,}632.$$

**Réponse finale :** $P(X\ge 1)=1-0{,}998^{500}\approx 0{,}632$.`,
      difficulty: 3,
      skills: ["Loi binomiale", "Événement contraire", "Modélisation"],
    },
    {
      title: "Propriétés de l'espérance et de la variance",
      prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour toute variable aléatoire $X$ et tous réels $a$ et $b$ ?`,
      type: "multi",
      options: [
        r`$E(aX+b)=aE(X)+b$.`,
        r`$V(aX+b)=a^2V(X)+b$.`,
        r`Si $X$ suit la loi binomiale $\mathcal B(n\,;\,p)$, alors $E(X)=np$ et $V(X)=np(1-p)$.`,
        r`$\sigma(2X)=2\sigma(X)$.`,
        r`La variance d'une variable aléatoire est toujours strictement positive.`,
      ],
      answer: { type: "multi", correct: [0, 2, 3] },
      hint: r`Relis les propriétés du cours : linéarité de l'espérance, $V(aX+b)=a^2V(X)$, $\sigma(aX+b)=|a|\sigma(X)$, et pense au cas d'une variable constante.`,
      solution: r`- **Affirmation 1 (vraie).** L'espérance est linéaire : pour tous réels $a$ et $b$, $E(aX+b)=aE(X)+b$.
- **Affirmation 2 (fausse).** La bonne formule est $V(aX+b)=a^2V(X)$ : le coefficient $a$ est élevé au carré et l'ajout de $b$ ne change pas la variance, car il décale toutes les valeurs sans modifier leur dispersion.
- **Affirmation 3 (vraie).** C'est le résultat du cours pour la loi binomiale : $E(X)=np$ et $V(X)=np(1-p)$.
- **Affirmation 4 (vraie).** Comme $V(2X)=2^2V(X)=4V(X)$ et que $\sigma(X)\ge 0$, on a $\sigma(2X)=\sqrt{4V(X)}=2\sqrt{V(X)}=2\sigma(X)$.
- **Affirmation 5 (fausse).** La variance est positive ou nulle. Elle est nulle lorsque $X$ est constante : par exemple si $X=3$ toujours, $P(X=3)=1$, $E(X)=3$ et $V(X)=(3-3)^2\times 1=0$.

**Réponse finale :** les affirmations 1, 3 et 4.`,
      difficulty: 3,
      skills: ["Espérance", "Variance", "Écart type", "Loi binomiale"],
    },
    {
      title: "X au-dessus de son espérance",
      prompt: r`$X$ suit la loi binomiale $\mathcal B(4\,;\,0{,}5)$. Quelle est la probabilité que $X$ soit strictement supérieur à $E(X)$ ?`,
      type: "qcm",
      options: [r`$\frac{5}{16}$`, r`$\frac38$`, r`$\frac12$`, r`$\frac{11}{16}$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $E(X)=np$, puis remarque que $X>E(X)$ signifie que $X$ prend l'une des valeurs entières strictement supérieures à $E(X)$.`,
      solution: r`On a $E(X)=np=4\times 0{,}5=2$. Comme $X$ prend les valeurs entières de $0$ à $4$, l'événement $X>E(X)$ est l'événement $X>2$, c'est-à-dire $X=3$ ou $X=4$.

Pour $k\in\{0\,;\,1\,;\,2\,;\,3\,;\,4\}$, $P(X=k)=\binom4k\left(\frac12\right)^k\left(\frac12\right)^{4-k}=\frac{\binom4k}{16}$. Donc
$$P(X>2)=P(X=3)+P(X=4)=\frac{\binom43}{16}+\frac{\binom44}{16}=\frac{4}{16}+\frac{1}{16}=\frac{5}{16}.$$
Les événements $\{X=3\}$ et $\{X=4\}$ sont incompatibles, on additionne donc leurs probabilités.

**Réponse finale :** $P\bigl(X>E(X)\bigr)=\frac{5}{16}$.`,
      difficulty: 3,
      skills: ["Loi binomiale", "Espérance", "Calcul de probabilité"],
    },
    {
      title: "Mise équitable pour un jeu à deux dés",
      prompt: r`On lance deux dés cubiques équilibrés. Un joueur paie une mise $m$ (en euros) et reçoit : $15$ € si la somme des deux dés vaut $7$, $9$ € si la somme vaut $11$, et rien sinon. Quelle doit être la mise $m$ pour que le jeu soit équitable ? (Donner la valeur exacte en euros.)`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["3", "3,0", "3.0", "3,00", "3.00", "3 euros", "3 €", "trois", "trois euros"],
      },
      hint: r`Calcule les probabilités d'obtenir une somme égale à $7$ et une somme égale à $11$, puis l'espérance du gain brut. Le jeu est équitable si $E(\text{gain net})=0$.`,
      solution: r`Sur les $36$ couples de résultats équiprobables, la somme vaut $7$ pour les couples $(1\,;\,6)$, $(2\,;\,5)$, $(3\,;\,4)$, $(4\,;\,3)$, $(5\,;\,2)$, $(6\,;\,1)$, soit $6$ couples : $P(S=7)=\frac{6}{36}=\frac16$.

La somme vaut $11$ pour $(5\,;\,6)$ et $(6\,;\,5)$, soit $2$ couples : $P(S=11)=\frac{2}{36}=\frac{1}{18}$.

Notons $B$ le gain brut. Son espérance est
$$E(B)=15\times\frac16+9\times\frac{1}{18}=2{,}5+0{,}5=3.$$
Le gain net est $G=B-m$, donc $E(G)=E(B)-m=3-m$. Le jeu est équitable lorsque $E(G)=0$, c'est-à-dire $m=3$.

**Réponse finale :** la mise doit être $m=3$ €.`,
      difficulty: 3,
      skills: ["Espérance", "Jeu équitable", "Lancer de deux dés"],
    },
  ],
};
