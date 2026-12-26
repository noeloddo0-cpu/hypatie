import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'exercices supplémentaire — Seconde (nouveau programme 2026).
 * 15 exercices par chapitre pour : statistiques, probabilités conditionnelles, Python.
 */
export const banqueSeconde4: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "2nde-statistiques": [
    {
      title: "Augmentation de 100 %",
      prompt: r`Doubler une grandeur revient à lui faire subir une hausse de :`,
      type: "qcm",
      options: [r`$50\,\%$`, r`$100\,\%$`, r`$200\,\%$`, r`$2\,\%$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`Augmenter de $t\,\%$ revient à multiplier par $1+\frac{t}{100}$. Cherche $t$ tel que ce coefficient soit égal à $2$.`,
      solution: r`Doubler une grandeur revient à la multiplier par $2$. Or une hausse de $t\,\%$ correspond au coefficient multiplicateur $1+\frac{t}{100}$.
On résout donc $1+\frac{t}{100}=2$, soit $\frac{t}{100}=1$, d'où $t=100$.
**Réponse : une hausse de $100\,\%$ (option 2).**`,
      difficulty: 1,
      skills: ["Pourcentages", "Coefficient multiplicateur"],
    },
    {
      title: "Prix soldé",
      prompt: r`Un pull coûte $60$ €. Le magasin applique une remise de $30\,\%$. Quel est le prix soldé, en euros ?`,
      type: "numeric",
      answer: { type: "numeric", value: 42, tolerance: 0 },
      hint: r`Une remise de $30\,\%$ correspond à un coefficient multiplicateur de $1-\frac{30}{100}=0{,}7$.`,
      solution: r`Une baisse de $30\,\%$ revient à multiplier le prix initial par $1-\frac{30}{100}=1-0{,}3=0{,}7$.
Le prix soldé vaut donc $60 \times 0{,}7 = 42$ €.
**Réponse : $42$ €.**`,
      difficulty: 1,
      skills: ["Pourcentages", "Prix soldé"],
    },
    {
      title: "Étendue d'une série",
      prompt: r`Quelle est l'étendue de la série statistique $12\,;\,15\,;\,11\,;\,20\,;\,14\,;\,18$ ?`,
      type: "qcm",
      options: [r`$7$`, r`$9$`, r`$11$`, r`$20$`],
      answer: { type: "qcm", correct: [1] },
      hint: "L'étendue est la différence entre la plus grande et la plus petite valeur de la série.",
      solution: r`On repère les valeurs extrêmes de la série : le maximum est $20$ et le minimum est $11$.
L'étendue vaut donc $\text{max}-\text{min} = 20-11 = 9$.
**Réponse : $9$ (option 2).**`,
      difficulty: 1,
      skills: ["Étendue", "Statistiques descriptives"],
    },
    {
      title: "Vocabulaire de la dispersion",
      prompt: r`Comment appelle-t-on, pour une série statistique, la différence entre sa plus grande valeur et sa plus petite valeur ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["étendue", "etendue", "l'étendue", "l'etendue"],
      },
      hint: "C'est l'indicateur de dispersion le plus simple : il ne dépend que des deux valeurs extrêmes.",
      solution: r`La différence $\text{max}-\text{min}$ mesure l'écart total entre les valeurs extrêmes d'une série : c'est l'étendue.
**Réponse : l'étendue.**`,
      difficulty: 1,
      skills: ["Étendue", "Vocabulaire"],
    },
    {
      title: "Coefficient d'une baisse",
      prompt: r`Quel coefficient multiplicateur correspond à une baisse de $15\,\%$ ?`,
      type: "qcm",
      options: [r`$0{,}15$`, r`$1{,}15$`, r`$0{,}85$`, r`$-0{,}85$`],
      answer: { type: "qcm", correct: [2] },
      hint: r`Baisser de $t\,\%$ revient à multiplier par $1-\frac{t}{100}$.`,
      solution: r`Une baisse de $15\,\%$ correspond au coefficient multiplicateur $1-\frac{15}{100} = 1-0{,}15 = 0{,}85$.
**Réponse : $0{,}85$ (option 3).**`,
      difficulty: 1,
      skills: ["Pourcentages", "Coefficient multiplicateur"],
    },
    {
      title: "Évolution réciproque après une baisse",
      prompt: r`Un prix a diminué de $20\,\%$. De quel pourcentage doit-il augmenter pour revenir exactement à son prix initial ? (Donner le pourcentage, sans le signe $\%$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 25, tolerance: 0.01 },
      hint: r`La baisse correspond au coefficient multiplicateur $0{,}8$. Cherche le coefficient réciproque $\frac{1}{0{,}8}$.`,
      solution: r`Une baisse de $20\,\%$ correspond à un coefficient multiplicateur de $1-\frac{20}{100}=0{,}8$.
Pour revenir à la valeur initiale, il faut multiplier par le coefficient réciproque $\frac{1}{0{,}8} = 1{,}25$.
Or $1{,}25 = 1+\frac{25}{100}$, ce qui correspond à une hausse de $25\,\%$.
**Réponse : il doit augmenter de $25\,\%$.**`,
      difficulty: 2,
      skills: ["Évolution réciproque", "Coefficient multiplicateur"],
    },
    {
      title: "Moyenne avec effectifs",
      prompt: r`Voici les notes obtenues par les élèves d'un groupe : $8$ (pour $2$ élèves), $11$ (pour $5$ élèves) et $15$ (pour $3$ élèves). Quelle est la moyenne du groupe ?`,
      type: "numeric",
      answer: { type: "numeric", value: 11.6, tolerance: 0 },
      hint: "Calcule la somme des notes pondérées par les effectifs, puis divise par l'effectif total.",
      solution: r`L'effectif total du groupe est $2+5+3=10$ élèves.
La somme des notes vaut $8 \times 2 + 11 \times 5 + 15 \times 3 = 16 + 55 + 45 = 116$.
La moyenne est donc $\bar x = \frac{116}{10} = 11{,}6$.
**Réponse : $11{,}6$.**`,
      difficulty: 2,
      skills: ["Moyenne pondérée", "Effectifs"],
    },
    {
      title: "Écart interquartile",
      prompt: r`On considère la série ordonnée : $2\,;\,3\,;\,5\,;\,6\,;\,8\,;\,9\,;\,10\,;\,11\,;\,13\,;\,14\,;\,16\,;\,18$. Quelle est l'écart interquartile $Q_3-Q_1$ de cette série ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: r`Il y a $12$ valeurs : $N/4=3$ et $3N/4=9$. $Q_1$ est la 3e valeur et $Q_3$ la 9e valeur.`,
      solution: r`La série comporte $N=12$ valeurs déjà rangées par ordre croissant.
Comme $N/4 = 3$ est entier, $Q_1$ est la 3e valeur : $Q_1 = 5$.
Comme $3N/4 = 9$ est entier, $Q_3$ est la 9e valeur : $Q_3 = 13$.
L'écart interquartile vaut donc $Q_3-Q_1 = 13-5 = 8$.
**Réponse : $8$.**`,
      difficulty: 2,
      skills: ["Quartiles", "Écart interquartile"],
    },
    {
      title: "Coefficient multiplicateur en fonction du taux",
      prompt: r`Un prix augmente de $x\,\%$, où $x$ est un nombre réel. Exprimer le coefficient multiplicateur associé à cette hausse en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "1+x/100" },
      hint: r`Utilise la formule du cours : augmenter de $t\,\%$ revient à multiplier par $1+\frac{t}{100}$. Remplace $t$ par $x$.`,
      solution: r`Augmenter une grandeur de $x\,\%$ revient à la multiplier par $1+\frac{x}{100}$.
Le coefficient multiplicateur cherché est donc $1+\frac{x}{100}$. On peut le saisir sous la forme 1+x/100, ou encore 1+0.01*x.
**Réponse : $1+\frac{x}{100}$.**`,
      difficulty: 2,
      skills: ["Coefficient multiplicateur", "Expression littérale"],
    },
    {
      title: "Propriétés des indicateurs",
      prompt: r`Parmi les affirmations suivantes sur une série statistique, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`La médiane est toujours égale à la moyenne.`,
        r`Ajouter une valeur très grande à une série peut faire augmenter fortement la moyenne.`,
        r`L'écart interquartile est peu sensible aux valeurs extrêmes.`,
        r`L'étendue est toujours inférieure ou égale à l'écart type.`,
        r`La moyenne d'une série est toujours comprise entre sa plus petite et sa plus grande valeur.`,
      ],
      answer: { type: "multi", correct: [1, 2, 4] },
      hint: r`Pense à une série très dissymétrique, par exemple $1\,;\,2\,;\,3\,;\,4\,;\,100$, et relis la définition de chaque indicateur.`,
      solution: r`Examinons chaque affirmation :
- Faux : médiane et moyenne coïncident pour une série symétrique, mais pas en général. Pour la série $1\,;\,2\,;\,3\,;\,4\,;\,100$, la médiane vaut $3$ et la moyenne vaut $22$.
- Vrai : une valeur très grande augmente beaucoup la somme des valeurs, donc tire la moyenne vers le haut (même exemple : la moyenne passe de $2{,}5$ à $22$).
- Vrai : $Q_1$ et $Q_3$ ne dépendent que du « cœur » de la série ordonnée : remplacer la plus grande valeur par une valeur encore plus grande ne change pas les quartiles.
- Faux : pour la série $0\,;\,10$, l'étendue vaut $10$ alors que l'écart type vaut $5$. L'étendue peut être bien plus grande que l'écart type.
- Vrai : la moyenne est la somme des valeurs divisée par leur nombre ; elle est nécessairement comprise entre le minimum et le maximum de la série.
**Réponse : options 2, 3 et 5.**`,
      difficulty: 2,
      skills: ["Moyenne", "Médiane", "Écart interquartile", "Étendue"],
    },
    {
      title: "Vocabulaire de la variance",
      prompt: r`Comment appelle-t-on la moyenne des carrés des écarts à la moyenne d'une série statistique ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["variance", "la variance", "variance de la serie", "variance de la série"],
      },
      hint: "C'est la grandeur dont la racine carrée est l'écart type.",
      solution: r`La variance d'une série de moyenne $\bar x$ est la moyenne des carrés des écarts à la moyenne : $V = \frac{1}{N}\sum_{i=1}^{N}(x_i-\bar x)^2$.
L'écart type est sa racine carrée : $\sigma = \sqrt{V}$.
**Réponse : la variance.**`,
      difficulty: 2,
      skills: ["Variance", "Vocabulaire"],
    },
    {
      title: "Deux hausses successives identiques",
      prompt: r`Après deux hausses successives de même taux $t\,\%$, le prix d'un article a augmenté de $21\,\%$. Quelle est la valeur de $t$ ? (Donner le nombre $t$, sans le signe $\%$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 10, tolerance: 0.01 },
      hint: r`Le coefficient multiplicateur global est $\left(1+\frac{t}{100}\right)^2$ et il vaut $1+\frac{21}{100}$.`,
      solution: r`Chaque hausse de $t\,\%$ multiplie le prix par $1+\frac{t}{100}$. Après deux hausses successives, le coefficient multiplicateur global est donc $\left(1+\frac{t}{100}\right)^2$.
Comme le prix a globalement augmenté de $21\,\%$, ce coefficient vaut $1+\frac{21}{100}=1{,}21$.
Ainsi $\left(1+\frac{t}{100}\right)^2 = 1{,}21$. Comme $1+\frac{t}{100} > 0$, on obtient $1+\frac{t}{100} = \sqrt{1{,}21} = 1{,}1$.
Donc $\frac{t}{100}=0{,}1$, soit $t = 10$.
**Réponse : $t=10$, c'est-à-dire deux hausses successives de $10\,\%$.**`,
      difficulty: 3,
      skills: ["Évolutions successives", "Racine carrée", "Mise en équation"],
    },
    {
      title: "Écart type d'une série",
      prompt: r`On considère la série statistique $3\,;\,6\,;\,7\,;\,9\,;\,10\,;\,13$. Quelle est son écart type, arrondi à $10^{-2}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3.16, tolerance: 0.01 },
      hint: r`Calcule d'abord la moyenne, puis la variance $V = \frac{1}{N}\sum (x_i-\bar x)^2$, puis l'écart type $\sigma = \sqrt{V}$.`,
      solution: r`La somme des valeurs vaut $3+6+7+9+10+13 = 48$, donc la moyenne est $\bar x = \frac{48}{6} = 8$.
Les écarts à la moyenne sont $-5\,;\,-2\,;\,-1\,;\,1\,;\,2\,;\,5$.
Leurs carrés valent $25\,;\,4\,;\,1\,;\,1\,;\,4\,;\,25$, dont la somme est $60$.
La variance vaut donc $V = \frac{60}{6} = 10$.
L'écart type est $\sigma = \sqrt{10} \approx 3{,}162$.
**Réponse : $\sigma \approx 3{,}16$.**`,
      difficulty: 3,
      skills: ["Écart type", "Variance", "Moyenne"],
    },
    {
      title: "Comparer deux séries",
      prompt: r`Deux classes de même effectif ont passé le même devoir. Pour la classe A : moyenne $11$, médiane $11$, étendue $8$. Pour la classe B : moyenne $12$, médiane $13$, étendue $4$. Parmi les affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`La classe B a une moyenne supérieure à celle de la classe A.`,
        r`Au moins la moitié des élèves de la classe B ont une note supérieure ou égale à $13$.`,
        r`Les notes de la classe A sont plus regroupées que celles de la classe B.`,
        r`La médiane $13$ de la classe B signifie que tous les élèves de B ont au moins $13$.`,
        r`L'étendue de la classe B est deux fois plus petite que celle de la classe A.`,
      ],
      answer: { type: "multi", correct: [0, 1, 4] },
      hint: "Compare d'abord les positions (moyennes), puis les dispersions (étendues). Rappelle-toi la définition de la médiane.",
      solution: r`Reprenons chaque affirmation :
- Vrai : la moyenne de B vaut $12$, celle de A vaut $11$, donc $12 > 11$.
- Vrai : par définition de la médiane, au moins $50\,\%$ des valeurs de la série B sont supérieures ou égales à sa médiane $13$.
- Faux : l'étendue de A vaut $8$ contre $4$ pour B. Les notes de B sont donc plus regroupées (plus petit étalement) que celles de A.
- Faux : la médiane ne donne aucune information sur le minimum de la série ; elle indique seulement qu'au moins la moitié des notes atteignent $13$.
- Vrai : l'étendue de B vaut $4$ et celle de A vaut $8$, or $4 = \frac{8}{2}$.
**Réponse : options 1, 2 et 5.**`,
      difficulty: 3,
      skills: ["Comparaison de séries", "Moyenne", "Médiane", "Étendue"],
    },
    {
      title: "Moyenne après suppression d'une note",
      prompt: r`Une série de $8$ notes a pour moyenne $12$. On retire une note égale à $16$. Quelle est la moyenne des $7$ notes restantes, arrondie au centième ?`,
      type: "qcm",
      options: [r`$10{,}86$`, r`$11{,}43$`, r`$12$`, r`$13{,}33$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`La somme des $8$ notes vaut $8 \times 12$. Retire $16$ à cette somme, puis divise le résultat par $7$.`,
      solution: r`La somme des $8$ notes vaut $8 \times 12 = 96$.
Après avoir retiré la note $16$, la somme des $7$ notes restantes est $96-16 = 80$.
Leur moyenne vaut donc $\frac{80}{7} \approx 11{,}4286$, soit environ $11{,}43$ au centième.
**Réponse : $11{,}43$ (option 2).**`,
      difficulty: 3,
      skills: ["Moyenne", "Somme des valeurs", "Arrondi"],
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-probabilites": [
    {
      title: "Dé supérieur à 4",
      prompt: r`On lance un dé équilibré à six faces numérotées de $1$ à $6$. Quelle est la probabilité d'obtenir un nombre strictement supérieur à $4$ ?`,
      type: "qcm",
      options: [r`$\frac{1}{6}$`, r`$\frac{1}{3}$`, r`$\frac{1}{2}$`, r`$\frac{2}{3}$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Les issues favorables sont 5 et 6. Il y a 6 issues équiprobables en tout.",
      solution: r`Les issues possibles sont $1, 2, 3, 4, 5, 6$, toutes équiprobables.
Les issues favorables à l'événement « obtenir un nombre strictement supérieur à $4$ » sont $5$ et $6$, soit $2$ issues sur $6$.
La probabilité vaut donc $\frac{2}{6} = \frac{1}{3}$.
**Réponse : $\frac{1}{3}$ (option 2).**`,
      difficulty: 1,
      skills: ["Équiprobabilité", "Probabilité"],
    },
    {
      title: "Tirage d'une bille jaune",
      prompt: r`Un sac contient $4$ billes vertes, $6$ billes jaunes et $10$ billes bleues, indiscernables au toucher. On tire une bille au hasard. Quelle est la probabilité que la bille soit jaune ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.3, tolerance: 0.001 },
      hint: "Le sac contient 20 billes en tout, dont 6 jaunes.",
      solution: r`Le sac contient $4+6+10 = 20$ billes, et le tirage est équiprobable.
Il y a $6$ billes jaunes, donc la probabilité vaut $\frac{6}{20} = \frac{3}{10} = 0{,}3$.
**Réponse : $0{,}3$ (soit $\frac{3}{10}$).**`,
      difficulty: 1,
      skills: ["Équiprobabilité", "Tirage"],
    },
    {
      title: "Probabilité du complémentaire",
      prompt: r`On donne $P(A) = 0{,}35$. Que vaut $P(\overline{A})$ ?`,
      type: "qcm",
      options: [r`$0{,}35$`, r`$0{,}55$`, r`$0{,}65$`, r`$0{,}75$`],
      answer: { type: "qcm", correct: [2] },
      hint: r`Utilise $P(\overline{A}) = 1 - P(A)$.`,
      solution: r`L'événement $\overline{A}$ est l'événement contraire de $A$. On sait que $P(A) + P(\overline{A}) = 1$.
Ainsi $P(\overline{A}) = 1 - P(A) = 1 - 0{,}35 = 0{,}65$.
**Réponse : $0{,}65$ (option 3).**`,
      difficulty: 1,
      skills: ["Événement contraire", "Probabilité"],
    },
    {
      title: "Événements incompatibles",
      prompt: r`Avec un dé équilibré, comment appelle-t-on deux événements qui ne peuvent pas se réaliser en même temps lors d'une même expérience ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "incompatibles",
          "incompatible",
          "événements incompatibles",
          "evenements incompatibles",
          "des événements incompatibles",
          "des evenements incompatibles",
        ],
      },
      hint: "Leur intersection est l'événement impossible.",
      solution: r`Deux événements qui ne peuvent pas se réaliser simultanément ont une intersection vide : $A \cap B = \varnothing$ et $P(A \cap B) = 0$.
On dit qu'ils sont incompatibles. Il ne faut pas confondre avec « indépendants ».
**Réponse : incompatibles.**`,
      difficulty: 1,
      skills: ["Événements incompatibles", "Vocabulaire"],
    },
    {
      title: "Au moins une fois pile",
      prompt: r`On lance deux fois de suite une pièce équilibrée. Quelle est la probabilité d'obtenir au moins une fois pile ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.75, tolerance: 0.001 },
      hint: "Écris les quatre issues équiprobables : PP, PF, FP, FF (P pour pile, F pour face).",
      solution: r`Les quatre issues équiprobables sont $PP$, $PF$, $FP$ et $FF$ (où $P$ désigne pile et $F$ face).
L'événement « au moins une fois pile » est réalisé par $PP$, $PF$ et $FP$, soit $3$ issues sur $4$.
Sa probabilité vaut donc $\frac34 = 0{,}75$. On pouvait aussi passer par le complémentaire : $1 - P(FF) = 1 - \frac14 = \frac34$.
**Réponse : $0{,}75$.**`,
      difficulty: 1,
      skills: ["Équiprobabilité", "Événement contraire"],
    },
    {
      title: "Conditionnement par la parité",
      prompt: r`On lance un dé équilibré à six faces et on sait que le résultat obtenu est pair. Quelle est la probabilité que ce résultat soit aussi un multiple de $3$ ? (Donner une valeur arrondie à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.333, tolerance: 0.001 },
      hint: "Les résultats pairs possibles sont 2, 4 et 6 ; combien d'entre eux sont multiples de 3 ?",
      solution: r`Notons $A$ l'événement « le résultat est pair » et $B$ l'événement « le résultat est un multiple de $3$ ».
Les issues de $A$ sont $2$, $4$ et $6$, qui sont équiprobables. Parmi elles, une seule est un multiple de $3$ : $6$.
Donc $P_A(B) = \frac{P(A \cap B)}{P(A)} = \frac{1/6}{3/6} = \frac13 \approx 0{,}333$.
**Réponse : $\frac13 \approx 0{,}333$.**`,
      difficulty: 2,
      skills: ["Probabilité conditionnelle", "Conditionnement"],
    },
    {
      title: "Arbre pondéré et formules",
      prompt: r`À propos d'un arbre pondéré modélisant une expérience aléatoire à plusieurs étapes, quelles affirmations sont vraies ?`,
      type: "multi",
      options: [
        r`La somme des probabilités des branches issues d'un même nœud vaut $1$.`,
        r`La probabilité d'un chemin est la somme des probabilités portées par ses branches.`,
        r`La probabilité d'un événement est la somme des probabilités des chemins qui le réalisent.`,
        r`Une branche peut être pondérée par une probabilité supérieure à $1$.`,
        r`Pour deux événements $A$ et $B$ tels que $P(A)>0$, on a $P(A \cap B) = P(A) \times P_A(B)$.`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: "Relis les règles d'un arbre pondéré : on multiplie le long d'un chemin et on additionne des chemins incompatibles.",
      solution: r`Reprenons les règles de construction et d'utilisation d'un arbre pondéré :
- Vrai : à chaque nœud, les branches correspondent à des issues incompatibles et exhaustives, donc la somme de leurs probabilités vaut $1$.
- Faux : la probabilité d'un chemin est le produit des probabilités de ses branches, pas leur somme.
- Vrai : un événement est réuni de chemins incompatibles entre eux ; on additionne donc leurs probabilités.
- Faux : une probabilité est toujours un nombre compris entre $0$ et $1$.
- Vrai : c'est la définition de la probabilité conditionnelle, réécrite sous la forme $P(A \cap B) = P(A) \times P_A(B)$.
**Réponse : options 1, 3 et 5.**`,
      difficulty: 2,
      skills: ["Arbre pondéré", "Probabilités totales", "Probabilité conditionnelle"],
    },
    {
      title: "Intersection par conditionnement",
      prompt: r`On donne $P(B) = 0{,}35$ et $P_B(A) = 0{,}4$. Que vaut $P(A \cap B)$ ?`,
      type: "qcm",
      options: [r`$0{,}14$`, r`$0{,}75$`, r`$0{,}875$`, r`$0{,}4$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Écris $P_B(A) = \frac{P(A \cap B)}{P(B)}$, puis isole $P(A \cap B)$.`,
      solution: r`Par définition de la probabilité conditionnelle, $P_B(A) = \frac{P(A \cap B)}{P(B)}$, donc $P(A \cap B) = P(B) \times P_B(A)$.
Ainsi $P(A \cap B) = 0{,}35 \times 0{,}4 = 0{,}14$.
**Réponse : $0{,}14$ (option 1).**`,
      difficulty: 2,
      skills: ["Probabilité conditionnelle", "Probabilité de l'intersection"],
    },
    {
      title: "Pièce défectueuse",
      prompt: r`Dans une usine, la machine A fabrique $40\,\%$ des pièces et la machine B fabrique le reste. Parmi les pièces de A, $3\,\%$ sont défectueuses ; parmi celles de B, $5\,\%$ sont défectueuses. On prélève une pièce au hasard dans la production. Quelle est la probabilité qu'elle soit défectueuse ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.042, tolerance: 0.001 },
      hint: r`Fais un arbre : $P(A)=0{,}4$, $P_A(D)=0{,}03$, $P(B)=0{,}6$, $P_B(D)=0{,}05$, puis applique la formule des probabilités totales.`,
      solution: r`Notons $A$ l'événement « la pièce vient de la machine A », $B$ l'événement « elle vient de la machine B » et $D$ l'événement « elle est défectueuse ».
On a $P(A) = 0{,}4$, donc $P(B) = 1 - 0{,}4 = 0{,}6$. L'énoncé donne $P_A(D) = 0{,}03$ et $P_B(D) = 0{,}05$.
D'après la formule des probabilités totales :
$P(D) = P(A) \times P_A(D) + P(B) \times P_B(D) = 0{,}4 \times 0{,}03 + 0{,}6 \times 0{,}05 = 0{,}012 + 0{,}03 = 0{,}042$.
**Réponse : $0{,}042$ (soit $4{,}2\,\%$).**`,
      difficulty: 2,
      skills: ["Probabilités totales", "Arbre pondéré"],
    },
    {
      title: "Vocabulaire de l'indépendance",
      prompt: r`Comment appelle-t-on deux événements $A$ et $B$ tels que $P(A \cap B) = P(A) \times P(B)$ ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "indépendants",
          "independant",
          "independants",
          "indépendant",
          "evenements independants",
          "événements indépendants",
          "indépendants l'un de l'autre",
          "independants l'un de l'autre",
        ],
      },
      hint: "Ce n'est pas « incompatibles » : ici, la réalisation de l'un ne change pas la probabilité de l'autre.",
      solution: r`Par définition, lorsque $P(A \cap B) = P(A) \times P(B)$, les événements $A$ et $B$ sont indépendants.
Cela signifie que la réalisation de l'un ne modifie pas la probabilité de réalisation de l'autre.
**Réponse : indépendants.**`,
      difficulty: 2,
      skills: ["Indépendance", "Vocabulaire"],
    },
    {
      title: "Expression de P(B) en fonction de x",
      prompt: r`Dans un arbre pondéré, on note $A$ et $\overline{A}$ deux événements complémentaires tels que $P(A) = x$, avec $0 < x < 1$. On donne $P_A(B) = 0{,}3$ et $P_{\overline{A}}(B) = 0{,}8$. Exprimer $P(B)$ en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "0.8-0.5*x" },
      hint: r`Applique la formule des probabilités totales : $P(B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B)$, puis développe et réduis.`,
      solution: r`D'après la formule des probabilités totales appliquée à la partition $A$, $\overline{A}$ :
$P(B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B)$.
Or $P(\overline{A}) = 1 - P(A) = 1 - x$. Donc :
$P(B) = x \times 0{,}3 + (1-x) \times 0{,}8 = 0{,}3x + 0{,}8 - 0{,}8x = 0{,}8 - 0{,}5x$.
**Réponse : $P(B) = 0{,}8 - 0{,}5x$ (saisir 0.8-0.5*x).**`,
      difficulty: 2,
      skills: ["Probabilités totales", "Expression littérale"],
    },
    {
      title: "Valeur prédictive d'un nouveau test",
      prompt: r`Une maladie touche $2\,\%$ d'une population. Un test de dépistage a une sensibilité de $80\,\%$ (probabilité d'être positif sachant qu'on est malade) et une spécificité de $90\,\%$ (probabilité d'être négatif sachant qu'on est sain). Quelle est la probabilité qu'une personne ayant un test positif soit réellement malade ? (Arrondir à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.14, tolerance: 0.001 },
      hint: r`Calcule $P(M \cap T^+) = 0{,}02 \times 0{,}8$, puis $P(T^+) = P(M \cap T^+) + P(\overline{M} \cap T^+)$ en utilisant $P_{\overline{M}}(T^+) = 1-0{,}90$.`,
      solution: r`Notons $M$ l'événement « la personne est malade » et $T^+$ l'événement « le test est positif ».
On a $P(M) = 0{,}02$, $P_M(T^+) = 0{,}80$. La spécificité donne $P_{\overline{M}}(T^-) = 0{,}90$, donc $P_{\overline{M}}(T^+) = 1 - 0{,}90 = 0{,}10$.
D'une part, $P(M \cap T^+) = P(M) \times P_M(T^+) = 0{,}02 \times 0{,}80 = 0{,}016$.
D'autre part, $P(\overline{M}) = 1 - 0{,}02 = 0{,}98$, donc $P(\overline{M} \cap T^+) = 0{,}98 \times 0{,}10 = 0{,}098$.
La formule des probabilités totales donne $P(T^+) = 0{,}016 + 0{,}098 = 0{,}114$.
Enfin, la probabilité cherchée est $P_{T^+}(M) = \frac{P(M \cap T^+)}{P(T^+)} = \frac{0{,}016}{0{,}114} = \frac{8}{57} \approx 0{,}140$.
**Réponse : environ $0{,}140$ (soit $14{,}0\,\%$).**`,
      difficulty: 3,
      skills: ["Probabilités totales", "Probabilité conditionnelle", "Test de dépistage"],
    },
    {
      title: "Indépendance et incompatibilité",
      prompt: r`On considère deux événements $A$ et $B$ tels que $P(A) = 0{,}3$ et $P(B) = 0{,}4$. Dans quel cas $A$ et $B$ sont-ils indépendants ?`,
      type: "qcm",
      options: [
        r`$P(A \cap B) = 0{,}12$`,
        r`$P(A \cap B) = 0$`,
        r`$P(A \cup B) = 0{,}7$`,
        r`$P_A(B) = 0{,}3$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Deux événements sont indépendants lorsque $P(A \cap B) = P(A) \times P(B)$. Calcule $0{,}3 \times 0{,}4$.`,
      solution: r`Deux événements $A$ et $B$ sont indépendants si et seulement si $P(A \cap B) = P(A) \times P(B) = 0{,}3 \times 0{,}4 = 0{,}12$.
Vérifions les autres propositions :
- si $P(A \cap B) = 0$, les événements sont incompatibles et non indépendants ;
- si $P(A \cup B) = 0{,}7$, alors $P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0{,}3 + 0{,}4 - 0{,}7 = 0$, donc ils sont encore incompatibles ;
- si $P_A(B) = 0{,}3$, alors $P(A \cap B) = P(A) \times P_A(B) = 0{,}3 \times 0{,}3 = 0{,}09$, ce qui diffère de $0{,}12$.
**Réponse : le cas $P(A \cap B) = 0{,}12$ (option 1).**`,
      difficulty: 3,
      skills: ["Indépendance", "Incompatibilité", "Probabilité conditionnelle"],
    },
    {
      title: "Tirages de couleurs différentes",
      prompt: r`Une urne contient $4$ boules rouges et $6$ boules bleues, indiscernables au toucher. On tire au hasard successivement et sans remise deux boules de l'urne. Quelle est la probabilité d'obtenir deux boules de couleurs différentes ? (Arrondir à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.533, tolerance: 0.001 },
      hint: "Deux chemins conviennent : rouge puis bleue, ou bleue puis rouge. Attention : au second tirage, il ne reste que 9 boules.",
      solution: r`Notons $R$ l'événement « la boule tirée est rouge » et $B$ l'événement « elle est bleue ».
Au premier tirage, $P(R) = \frac{4}{10}$ et $P(B) = \frac{6}{10}$. Comme le tirage est sans remise, au second tirage il reste $9$ boules : $P_R(B) = \frac{6}{9}$ et $P_B(R) = \frac{4}{9}$.
Les deux chemins donnant deux couleurs différentes sont $RB$ et $BR$ :
$P(RB) = \frac{4}{10} \times \frac{6}{9} = \frac{24}{90} = \frac{4}{15}$ et $P(BR) = \frac{6}{10} \times \frac{4}{9} = \frac{24}{90} = \frac{4}{15}$.
Ces deux chemins sont incompatibles, donc la probabilité cherchée vaut $\frac{4}{15} + \frac{4}{15} = \frac{8}{15} \approx 0{,}533$.
**Réponse : $\frac{8}{15} \approx 0{,}533$.**`,
      difficulty: 3,
      skills: ["Arbre pondéré", "Tirage sans remise", "Probabilités"],
    },
    {
      title: "Propriétés de l'indépendance",
      prompt: r`Soient $A$ et $B$ deux événements d'une expérience aléatoire, avec $P(A) > 0$ et $P(B) > 0$. Quelles affirmations sont vraies ?`,
      type: "multi",
      options: [
        r`Si $A$ et $B$ sont indépendants, alors $P_A(B) = P(B)$.`,
        r`Si $P(A \cap B) = 0$, alors $A$ et $B$ sont indépendants.`,
        r`$P_A(B) + P_A(\overline{B}) = 1$.`,
        r`Si $A$ et $B$ sont indépendants, alors $P(A \cup B) = P(A) + P(B)$.`,
        r`Si $A$ et $B$ sont incompatibles, alors $P(A \cup B) = P(A) + P(B)$.`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: "Sépare bien indépendance et incompatibilité : l'une parle de produit de probabilités, l'autre d'intersection vide.",
      solution: r`Reprenons chaque affirmation :
- Vrai : si $A$ et $B$ sont indépendants, $P(A \cap B) = P(A)P(B)$, donc $P_A(B) = \frac{P(A \cap B)}{P(A)} = P(B)$.
- Faux : $P(A \cap B) = 0$ caractérise des événements incompatibles. Comme $P(A)P(B) > 0$, ils ne sont pas indépendants.
- Vrai : conditionnellement à $A$, les événements $B$ et $\overline{B}$ sont contraires, donc $P_A(B) + P_A(\overline{B}) = 1$.
- Faux : $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Pour des événements indépendants, $P(A \cap B) = P(A)P(B) > 0$, donc $P(A \cup B)$ est strictement inférieur à $P(A) + P(B)$.
- Vrai : si $A$ et $B$ sont incompatibles, $A \cap B = \varnothing$, donc $P(A \cap B) = 0$ et $P(A \cup B) = P(A) + P(B)$.
**Réponse : options 1, 3 et 5.**`,
      difficulty: 3,
      skills: ["Indépendance", "Incompatibilité", "Probabilités totales"],
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-python": [
    {
      title: "Type du résultat d'une division",
      prompt: r`En Python, quel est le type de la valeur de l'expression [[10 / 2]] ?`,
      type: "qcm",
      options: ["int", "float", "str", "bool"],
      answer: { type: "qcm", correct: [1] },
      hint: "L'opérateur / effectue une division « réelle », même lorsque le résultat est un entier.",
      solution: r`En Python 3, l'opérateur [[/]] renvoie toujours un nombre à virgule flottante, même lorsque la division tombe juste : [[10 / 2]] vaut $5{,}0$, de type [[float]].
Pour obtenir un entier, on utiliserait la division entière [[10 // 2]], qui vaut $5$ (de type [[int]]).
**Réponse : float (option 2).**`,
      difficulty: 1,
      skills: ["Types de données", "Opérateurs"],
    },
    {
      title: "Puissance en Python",
      prompt: r`Que vaut l'expression Python [[3 ** 3]] ?`,
      type: "numeric",
      answer: { type: "numeric", value: 27, tolerance: 0 },
      hint: r`L'opérateur [[**]] est celui de la puissance : calcule $3 \times 3 \times 3$.`,
      solution: r`L'opérateur [[**]] élève le premier nombre à la puissance du second : $3 ** 3 = 3^3 = 3 \times 3 \times 3 = 27$.
**Réponse : $27$.**`,
      difficulty: 1,
      skills: ["Opérateurs", "Puissance"],
    },
    {
      title: "Mot-clé de retour",
      prompt: r`Quel mot-clé Python utilise-t-on dans une fonction pour renvoyer une valeur à l'appelant ?`,
      type: "short",
      answer: { type: "short", accepted: ["return", "le return"] },
      hint: "Ce mot-clé est suivi de la valeur à renvoyer et met fin à l'exécution de la fonction.",
      solution: r`Dans une fonction, l'instruction [[return valeur]] renvoie la valeur à l'appelant et termine immédiatement l'exécution de la fonction.
Par exemple, [[def f(x):]] suivi de [[return x + 1]] renvoie $x+1$ lorsque la fonction est appelée.
**Réponse : return.**`,
      difficulty: 1,
      skills: ["Fonctions", "Vocabulaire Python"],
    },
    {
      title: "Reste d'une division",
      prompt: r`Que vaut l'expression Python [[17 % 5]] ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: "L'opérateur % donne le reste de la division euclidienne de 17 par 5.",
      solution: r`L'opérateur [[%]] donne le reste de la division euclidienne : $17 = 5 \times 3 + 2$.
Le quotient entier vaut $3$ et le reste vaut $2$, donc [[17 % 5]] vaut $2$.
**Réponse : $2$.**`,
      difficulty: 1,
      skills: ["Opérateurs", "Division euclidienne"],
    },
    {
      title: "Instruction d'affichage",
      prompt: r`Quelle instruction Python affiche la somme des variables [[x]] et [[y]] ?`,
      type: "qcm",
      options: [
        r`[[print(x + y)]]`,
        r`[[input(x + y)]]`,
        r`[[print("x + y")]]`,
        r`[[return x + y]]`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "print sert à afficher ; sans guillemets, Python évalue l'expression avant de l'afficher.",
      solution: r`[[print(x + y)]] évalue l'expression $x+y$ puis affiche sa valeur.
[[input(x + y)]] demande une saisie à l'utilisateur, [[print("x + y")]] affiche littéralement le texte x + y car les guillemets en font une chaîne de caractères, et [[return x + y]] est une instruction de fonction qui renvoie une valeur sans rien afficher.
**Réponse : print(x + y) (option 1).**`,
      difficulty: 1,
      skills: ["Affichage", "print"],
    },
    {
      title: "Boucle for avec condition",
      prompt: r`Que vaut la variable [[s]] à la fin de ce programme ?

[code]
s = 0
for i in range(1, 6):
    if i % 2 == 0:
        s = s + i
    else:
        s = s - i
[/code]`,
      type: "numeric",
      answer: { type: "numeric", value: -3, tolerance: 0 },
      hint: "Déroule la boucle pour i = 1, 2, 3, 4, 5 : les tours pairs ajoutent i, les tours impairs le retranchent.",
      solution: r`La boucle parcourt $i = 1, 2, 3, 4, 5$. Détaillons les tours :
- $i = 1$ (impair) : $s = 0 - 1 = -1$ ;
- $i = 2$ (pair) : $s = -1 + 2 = 1$ ;
- $i = 3$ (impair) : $s = 1 - 3 = -2$ ;
- $i = 4$ (pair) : $s = -2 + 4 = 2$ ;
- $i = 5$ (impair) : $s = 2 - 5 = -3$.
À la sortie de la boucle, $s = -3$.
**Réponse : $-3$.**`,
      difficulty: 2,
      skills: ["Boucle for", "Condition", "Trace d'exécution"],
    },
    {
      title: "Accumulateur et boucle for",
      prompt: r`Que vaut la variable [[s]] à la fin de ce programme ?

[code]
s = 0
for i in range(1, 4):
    s = s + i * i
[/code]`,
      type: "qcm",
      options: [r`$9$`, r`$14$`, r`$16$`, r`$30$`],
      answer: { type: "qcm", correct: [1] },
      hint: "range(1, 4) parcourt 1, 2 et 3 (la borne 4 est exclue). Ajoute les carrés de ces trois nombres.",
      solution: r`[[range(1, 4)]] parcourt les entiers $1$, $2$ et $3$ (la borne $4$ est exclue).
La variable $s$ accumule donc $1^2 + 2^2 + 3^2 = 1 + 4 + 9 = 14$.
**Réponse : $14$ (option 2).**`,
      difficulty: 2,
      skills: ["Boucle for", "range", "Accumulateur"],
    },
    {
      title: "Boucle while et seuil",
      prompt: r`Que vaut la variable [[n]] affichée à la fin de ce programme ?

[code]
n = 0
while n * n < 50:
    n = n + 1
print(n)
[/code]`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: "Teste les carrés successifs : 7² = 49 est encore inférieur à 50, alors que 8² = 64 ne l'est plus.",
      solution: r`La boucle continue tant que $n^2 < 50$.
Pour $n = 7$, on a $7^2 = 49 < 50$ : la condition est vraie, donc on exécute encore une fois l'instruction et $n$ passe à $8$.
Pour $n = 8$, on a $8^2 = 64 \ge 50$ : la condition est fausse et la boucle s'arrête.
Le programme affiche donc $8$.
**Réponse : $8$.**`,
      difficulty: 2,
      skills: ["Boucle while", "Trace d'exécution"],
    },
    {
      title: "Longueur d'une liste",
      prompt: r`Quelle fonction Python intégrée renvoie le nombre d'éléments d'une liste [[L]] ?`,
      type: "short",
      answer: { type: "short", accepted: ["len", "len()", "len(l)", "fonction len", "la fonction len"] },
      hint: "On l'écrit par exemple len(L). C'est aussi la fonction qui donne la longueur d'une chaîne de caractères.",
      solution: r`La fonction intégrée [[len(L)]] renvoie le nombre d'éléments de la liste [[L]].
Par exemple, si la liste L vaut [3, 5, 7, 9], alors [[len(L)]] vaut $4$.
**Réponse : len.**`,
      difficulty: 2,
      skills: ["Listes", "Fonctions intégrées"],
    },
    {
      title: "Créer une liste",
      prompt: r`Parmi ces instructions Python, lesquelles créent une liste contenant exactement les entiers $1$, $2$ et $3$ dans cet ordre ?`,
      type: "multi",
      options: [
        "liste = [1, 2, 3]",
        "liste = list(range(1, 4))",
        "liste = [1, 2] + [3]",
        "liste = [1] * 3 + [2, 3]",
        "liste = [1, 2, 3] - [3]",
      ],
      answer: { type: "multi", correct: [0, 1, 2] },
      hint: "range(1, 4) vaut 1, 2, 3 ; [1] * 3 donne [1, 1, 1] ; on ne peut pas soustraire deux listes.",
      solution: r`Étudions chaque instruction :
- Vrai : liste = [1, 2, 3] crée directement la liste $[1, 2, 3]$.
- Vrai : range(1, 4) parcourt $1, 2, 3$ ; list(...) convertit ce parcours en la liste $[1, 2, 3]$.
- Vrai : liste = [1, 2] + [3] concatène les deux listes, ce qui donne $[1, 2, 3]$.
- Faux : [1] * 3 vaut $[1, 1, 1]$, donc liste = [1] * 3 + [2, 3] vaut $[1, 1, 1, 2, 3]$.
- Faux : l'opérateur [[-]] n'est pas défini entre deux listes en Python : cette instruction provoque une erreur.
**Réponse : options 1, 2 et 3.**`,
      difficulty: 2,
      skills: ["Listes", "range", "Concaténation"],
    },
    {
      title: "Expression calculée par une fonction",
      prompt: r`On définit la fonction Python suivante :

[code]
def f(x):
    return x * x - 2 * (x + 3) + 7
[/code]

Quelle est l'expression développée et réduite de $f(x)$ en fonction de $x$ ?`,
      type: "expression",
      answer: { type: "expression", expected: "x^2-2*x+1" },
      hint: r`Développe $x \times x - 2 \times (x+3) + 7$, puis regroupe les termes de même degré.`,
      solution: r`La fonction calcule $f(x) = x \times x - 2 \times (x+3) + 7$.
En développant : $f(x) = x^2 - 2x - 6 + 7$.
En regroupant les termes constants : $f(x) = x^2 - 2x + 1$.
On reconnaît l'identité remarquable $(x-1)^2$. On peut saisir la réponse sous la forme x^2-2*x+1.
**Réponse : $f(x) = x^2 - 2x + 1$.**`,
      difficulty: 2,
      skills: ["Fonction", "Développement", "Réduction"],
    },
    {
      title: "Somme des chiffres",
      prompt: r`On définit la fonction Python suivante :

[code]
def somme_chiffres(n):
    s = 0
    while n > 0:
        s = s + n % 10
        n = n // 10
    return s
[/code]

Que renvoie l'appel [[somme_chiffres(2026)]] ?`,
      type: "numeric",
      answer: { type: "numeric", value: 10, tolerance: 0 },
      hint: "À chaque tour, n % 10 récupère le dernier chiffre de n et n // 10 supprime ce dernier chiffre. Déroule la boucle chiffre par chiffre.",
      solution: r`Déroulons la boucle pour $n = 2026$ :
- tour 1 : $2026 = 202 \times 10 + 6$, donc $n \% 10 = 6$ et $s = 0 + 6 = 6$ ; puis $n = 2026 // 10 = 202$.
- tour 2 : $202 = 20 \times 10 + 2$, donc $n \% 10 = 2$ et $s = 6 + 2 = 8$ ; puis $n = 202 // 10 = 20$.
- tour 3 : $20 = 2 \times 10 + 0$, donc $n \% 10 = 0$ et $s = 8 + 0 = 8$ ; puis $n = 20 // 10 = 2$.
- tour 4 : $2 \% 10 = 2$, donc $s = 8 + 2 = 10$ ; puis $n = 2 // 10 = 0$.
La condition $n > 0$ est alors fausse et la boucle s'arrête. La fonction renvoie $s = 10$.
**Réponse : $10$.**`,
      difficulty: 3,
      skills: ["Boucle while", "Modulo", "Division entière", "Trace d'exécution"],
    },
    {
      title: "Boucle et nombres impairs",
      prompt: r`Que vaut la valeur affichée par ce programme ?

[code]
def f(n):
    s = 0
    for k in range(n):
        s = s + 2 * k + 1
    return s

print(f(5))
[/code]`,
      type: "qcm",
      options: [r`$15$`, r`$20$`, r`$25$`, r`$30$`],
      answer: { type: "qcm", correct: [2] },
      hint: "Pour k = 0, 1, 2, 3, 4, les termes ajoutés sont 1, 3, 5, 7, 9.",
      solution: r`La boucle parcourt $k = 0, 1, 2, 3, 4$, car [[range(5)]] va de $0$ à $4$.
Les termes ajoutés sont $2k+1$, soit successivement $1, 3, 5, 7, 9$.
Leur somme vaut $1+3+5+7+9 = 25$. La fonction renvoie cette valeur, qui est affichée par [[print(f(5))]].
On reconnaît la somme des $5$ premiers nombres impairs, égale à $5^2 = 25$.
**Réponse : $25$ (option 3).**`,
      difficulty: 3,
      skills: ["Boucle for", "Fonction", "Somme"],
    },
    {
      title: "Parcours d'une liste",
      prompt: r`Que vaut la valeur affichée à la fin de ce programme ?

[code]
L = [4, 8, 15, 16, 23, 42]
s = 0
for i in range(len(L)):
    if L[i] % 2 == 0:
        s = s + L[i]
print(s)
[/code]`,
      type: "numeric",
      answer: { type: "numeric", value: 70, tolerance: 0 },
      hint: "La liste contient 6 éléments. La condition teste si l'élément d'indice i est pair ; si oui, on l'ajoute à s.",
      solution: r`La liste $L$ contient $6$ éléments, donc [[len(L)]] vaut $6$ et [[range(len(L))]] parcourt les indices $i = 0, 1, 2, 3, 4, 5$.
Examinons chaque élément :
- indice 0 : $L[0] = 4$, qui est pair, donc $s = 0 + 4 = 4$ ;
- indice 1 : $L[1] = 8$, pair, donc $s = 4 + 8 = 12$ ;
- indice 2 : $L[2] = 15$, impair, il n'est pas ajouté ;
- indice 3 : $L[3] = 16$, pair, donc $s = 12 + 16 = 28$ ;
- indice 4 : $L[4] = 23$, impair, il n'est pas ajouté ;
- indice 5 : $L[5] = 42$, pair, donc $s = 28 + 42 = 70$.
À la sortie de la boucle, $s = 70$ et le programme affiche $70$.
**Réponse : $70$.**`,
      difficulty: 3,
      skills: ["Listes", "Boucle for", "Condition", "Trace d'exécution"],
    },
    {
      title: "Analyse d'une boucle while",
      prompt: r`On considère le programme Python suivant :

[code]
n = 1
while n < 30:
    n = n * 3
[/code]

Quelles affirmations sont vraies ?`,
      type: "multi",
      options: [
        r`À la sortie du programme, la variable [[n]] vaut $81$.`,
        r`La boucle s'exécute $4$ fois.`,
        r`La boucle s'exécute $5$ fois.`,
        r`La condition [[n < 30]] est testée avant chaque tour de boucle.`,
        r`Si on remplace [[n = n * 3]] par [[n = n * 1]], le programme s'arrête au bout de $4$ tours.`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: "Déroule les valeurs successives de n : 1, 3, 9, 27, puis 81. Vérifie à chaque fois si la condition est encore vraie.",
      solution: r`Déroulons le programme :
- $n$ prend successivement les valeurs $1 \to 3 \to 9 \to 27 \to 81$. La boucle s'arrête lorsque $n = 81$, car $81 < 30$ est faux. Donc « $n$ vaut $81$ à la sortie » est vrai.
- Les passages dans la boucle correspondent à $1 \to 3$, $3 \to 9$, $9 \to 27$ et $27 \to 81$ : il y a $4$ tours. « 4 fois » est vrai, « 5 fois » est faux.
- Une boucle while évalue sa condition avant chaque exécution du corps : la condition $n < 30$ est bien testée avant chaque tour. Vrai.
- Avec n = n * 1, la variable $n$ resterait égale à $1$ et la condition $1 < 30$ serait toujours vraie : la boucle ne s'arrêterait jamais. Faux.
**Réponse : options 1, 2 et 4.**`,
      difficulty: 3,
      skills: ["Boucle while", "Condition", "Lecture de code"],
    },
  ],
};
