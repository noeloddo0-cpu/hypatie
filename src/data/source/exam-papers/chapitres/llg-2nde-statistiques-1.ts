import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Statistiques n°1.
 * Série discrète avec effectifs : moyenne, écart type, quartiles (6 pts) ;
 * série regroupée en classes : moyenne, médiane, quartiles estimés (7 pts) ;
 * comparaison de deux séries et transformation affine (7 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-2nde-statistiques-1",
  levelId: "seconde",
  chapterId: "2nde-statistiques",
  title: "Devoir type LLG / Henry-IV — Statistiques (2de) n°1",
  kind: "grand",
  durationMin: 75,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : série discrète avec effectifs, moyenne, variance et quartiles ; série regroupée en classes et indicateurs estimés ; comparaison de deux séries et effet d'une transformation affine. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Moyenne",
    "Médiane",
    "Quartiles",
    "Écart type",
    "Séries en classes",
    "Transformation affine",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Série discrète : moyenne, variance et quartiles",
      statement: r`Un professeur a corrigé un devoir commun dans une classe de $16$ élèves. Les notes, toutes paires, sont récapitulées dans le tableau d'effectifs suivant :

| Note | $6$ | $8$ | $10$ | $12$ | $14$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Effectif | $1$ | $4$ | $6$ | $4$ | $1$ |

Pour une série de $N$ valeurs $x_1,\ldots,x_N$ de moyenne $\bar{x}$, on rappelle que la variance vaut
$$V=\dfrac{1}{N}\sum_{i=1}^{N}(x_i-\bar{x})^2$$
et que l'écart type est $\sigma=\sqrt{V}$. Pour une série ordonnée de $N$ valeurs, le premier quartile $Q_1$ est la plus petite valeur telle qu'au moins $25\,\%$ des valeurs soient inférieures ou égales à $Q_1$, et le troisième quartile $Q_3$ est la plus petite valeur telle qu'au moins $75\,\%$ des valeurs soient inférieures ou égales à $Q_3$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la moyenne $\bar{x}$ des notes de la classe.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.25,
          solution: r`La moyenne d'une série donnée par un tableau d'effectifs est la moyenne pondérée des valeurs par leurs effectifs :
$$\bar{x}=\dfrac{6\times 1+8\times 4+10\times 6+12\times 4+14\times 1}{1+4+6+4+1}.$$
Calculons le numérateur :
$$6\times 1=6, \quad 8\times 4=32, \quad 10\times 6=60, \quad 12\times 4=48, \quad 14\times 1=14.$$
Leur somme vaut
$$6+32+60+48+14=160.$$
L'effectif total est $N=1+4+6+4+1=16$, donc
$$\bar{x}=\dfrac{160}{16}=10.$$
La moyenne de la classe est donc $10$. On pouvait le prévoir par symétrie : la série est centrée en $10$, avec autant d'élèves à $8$ qu'à $12$ et autant à $6$ qu'à $14$.`,
          skills: ["Moyenne pondérée", "Effectifs", "Tableau statistique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'écart type $\sigma$ de la série (on calculera d'abord la variance $V$).`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`La moyenne vaut $\bar{x}=10$. Calculons les écarts à la moyenne et leurs carrés, en tenant compte des effectifs :

- note $6$ : écart $6-10=-4$, carré $16$, effectif $1$, contribution $1\times 16=16$ ;
- note $8$ : écart $8-10=-2$, carré $4$, effectif $4$, contribution $4\times 4=16$ ;
- note $10$ : écart $0$, carré $0$, effectif $6$, contribution $0$ ;
- note $12$ : écart $2$, carré $4$, effectif $4$, contribution $16$ ;
- note $14$ : écart $4$, carré $16$, effectif $1$, contribution $16$.

La somme des carrés des écarts pondérés vaut donc
$$16+16+0+16+16=64.$$
La variance est la moyenne de ces carrés :
$$V=\dfrac{64}{16}=4.$$
L'écart type est la racine carrée de la variance :
$$\sigma=\sqrt{V}=\sqrt{4}=2.$$
L'écart type vaut donc $2$ : en moyenne, les notes s'écartent de $2$ points de la moyenne $10$.`,
          skills: ["Variance", "Écart type", "Écarts à la moyenne"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer les quartiles $Q_1$ et $Q_3$ de la série.`,
          options: [
            r`$Q_1=8$ et $Q_3=12$`,
            r`$Q_1=7$ et $Q_3=13$`,
            r`$Q_1=8$ et $Q_3=14$`,
            r`$Q_1=10$ et $Q_3=12$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Écrivons la série ordonnée des $16$ notes :
$$6\,;\,8\,;\,8\,;\,8\,;\,8\,;\,10\,;\,10\,;\,10\,;\,10\,;\,10\,;\,10\,;\,12\,;\,12\,;\,12\,;\,12\,;\,14.$$
Pour $Q_1$, on calcule $N/4=16/4=4$ : $Q_1$ est la $4^{\text{e}}$ valeur de la série ordonnée. Les rangs $2$ à $5$ sont occupés par les notes $8$, donc la $4^{\text{e}}$ valeur est $8$ : $Q_1=8$.

Pour $Q_3$, on calcule $3N/4=3\times 16/4=12$ : $Q_3$ est la $12^{\text{e}}$ valeur de la série ordonnée. Les rangs $6$ à $11$ sont occupés par les notes $10$, et les rangs $12$ à $15$ par les notes $12$, donc la $12^{\text{e}}$ valeur est $12$ : $Q_3=12$.

Ainsi $Q_1=8$ et $Q_3=12$ : c'est la première proposition. On vérifie que l'écart interquartile vaut $Q_3-Q_1=12-8=4$.`,
          skills: ["Quartiles", "Série ordonnée", "Effectifs cumulés", "Écart interquartile"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Cocher les affirmations qui sont vraies.`,
          options: [
            r`Au moins $75\,\%$ des élèves ont une note supérieure ou égale à $8$.`,
            r`La médiane de la série est $10$.`,
            r`L'étendue de la série est $14$.`,
            r`L'écart interquartile vaut $4$.`,
            r`Au moins la moitié des élèves ont une note strictement inférieure à $8$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`Reprenons la série ordonnée et les indicateurs calculés aux questions précédentes.

- Affirmation 1 (vraie) : les notes supérieures ou égales à $8$ sont au nombre de $4+6+4+1=15$, soit $\dfrac{15}{16}=93{,}75\,\%$ de l'effectif. Or $93{,}75\,\%\geqslant 75\,\%$ : l'affirmation est vraie (on le savait déjà car $Q_1=8$).
- Affirmation 2 (vraie) : l'effectif total $N=16$ est pair ; la médiane est la demi-somme de la $8^{\text{e}}$ et de la $9^{\text{e}}$ valeurs. D'après la série ordonnée, ces deux valeurs valent $10$, donc la médiane vaut $\dfrac{10+10}{2}=10$.
- Affirmation 3 (fausse) : l'étendue est la différence entre la plus grande et la plus petite valeur, soit $14-6=8$, et non $14$.
- Affirmation 4 (vraie) : $Q_3-Q_1=12-8=4$.
- Affirmation 5 (fausse) : une seule élève a une note strictement inférieure à $8$ (la note $6$), soit $\dfrac{1}{16}=6{,}25\,\%$ de l'effectif, ce qui est très loin de la moitié.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Médiane", "Étendue", "Écart interquartile", "Lecture d'indicateurs", "Interprétation"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Série regroupée en classes : temps d'écran",
      statement: r`Une enquête a été menée auprès de $50$ élèves d'un lycée sur leur temps d'écran quotidien (en minutes). Les résultats sont regroupés en classes :

| Classe de temps (min) | $[0\,;\,30[$ | $[30\,;\,60[$ | $[60\,;\,90[$ | $[90\,;\,120[$ | $[120\,;\,150[$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Effectif | $5$ | $15$ | $15$ | $10$ | $5$ |

Lorsqu'une série est regroupée en classes, on estime la moyenne en remplaçant chaque classe par son centre. Pour estimer la médiane et les quartiles, on utilise les effectifs cumulés croissants et l'interpolation linéaire à l'intérieur de la classe contenant le rang cherché.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Estimer la moyenne des temps d'écran de ces $50$ élèves.`,
          answer: { type: "numeric", value: 72, tolerance: 0 },
          points: 2,
          solution: r`Les centres des classes sont respectivement
$$\dfrac{0+30}{2}=15, \quad \dfrac{30+60}{2}=45, \quad \dfrac{60+90}{2}=75, \quad \dfrac{90+120}{2}=105, \quad \dfrac{120+150}{2}=135.$$
On estime la moyenne en faisant la moyenne pondérée de ces centres par les effectifs :
$$\bar{x}\approx\dfrac{15\times 5+45\times 15+75\times 15+105\times 10+135\times 5}{50}.$$
Calculons le numérateur :
$$15\times 5=75, \quad 45\times 15=675, \quad 75\times 15=1125, \quad 105\times 10=1050, \quad 135\times 5=675.$$
Leur somme vaut
$$75+675+1125+1050+675=3600.$$
Ainsi
$$\bar{x}\approx\dfrac{3600}{50}=72.$$
La moyenne estimée des temps d'écran est donc d'environ $72$ minutes, soit $1$ h $12$ min. C'est une estimation : elle suppose que, dans chaque classe, les temps se répartissent de façon équilibrée autour du centre.`,
          skills: ["Série en classes", "Centres de classes", "Moyenne pondérée", "Estimation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Estimer la médiane des temps d'écran.`,
          answer: { type: "numeric", value: 70, tolerance: 0 },
          points: 2,
          solution: r`Commençons par calculer les effectifs cumulés croissants :
$$5 \quad (5) ; \qquad 5+15=20 \quad (20) ; \qquad 20+15=35 \quad (35) ; \qquad 35+10=45 \quad (45) ; \qquad 45+5=50 \quad (50).$$
La médiane est la valeur qui partage la série en deux parties de même effectif : ici $N/2=50/2=25$. L'effectif cumulé atteint $20$ à la fin de la classe $[30\,;\,60[$ et $35$ à la fin de la classe $[60\,;\,90[$ : le rang $25$ se situe donc dans la classe $[60\,;\,90[$, qui est la classe médiane.

On interpole linéairement dans cette classe. Sur les $15$ élèves de la classe $[60\,;\,90[$, il faut « avancer » de $25-20=5$ élèves à partir du début de la classe pour atteindre le rang $25$. La fraction correspondante de la classe est donc $\dfrac{5}{15}=\dfrac{1}{3}$, et l'amplitude de la classe est $90-60=30$ minutes. La médiane estimée vaut ainsi :
$$M_e\approx 60+\dfrac{25-20}{15}\times(90-60)=60+\dfrac{5}{15}\times 30=60+10=70.$$
La médiane estimée est donc d'environ $70$ minutes. On vérifie que $70$ appartient bien à la classe $[60\,;\,90[$ et que la moyenne estimée ($72$ min) en est proche.`,
          skills: ["Médiane", "Série en classes", "Effectifs cumulés", "Interpolation linéaire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Cocher les affirmations qui sont vraies (on utilise les estimations par interpolation linéaire).`,
          options: [
            r`Au moins $25\,\%$ des élèves ont un temps d'écran supérieur ou égal à $97{,}5$ minutes.`,
            r`La médiane appartient à la classe $[30\,;\,60[$.`,
            r`L'écart interquartile estimé vaut $52{,}5$ minutes.`,
            r`La moyenne estimée est inférieure à la médiane estimée.`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 3,
          solution: r`Estimons d'abord les deux quartiles à partir des effectifs cumulés croissants.

Pour $Q_1$ : on cherche le rang $N/4=50/4=12{,}5$. L'effectif cumulé vaut $5$ à la fin de $[0\,;\,30[$ et $20$ à la fin de $[30\,;\,60[$ : le rang $12{,}5$ est donc dans la classe $[30\,;\,60[$. Par interpolation linéaire :
$$Q_1\approx 30+\dfrac{12{,}5-5}{15}\times 30=30+\dfrac{7{,}5}{15}\times 30=30+15=45.$$

Pour $Q_3$ : on cherche le rang $3N/4=37{,}5$. L'effectif cumulé vaut $35$ à la fin de $[60\,;\,90[$ et $45$ à la fin de $[90\,;\,120[$ : le rang $37{,}5$ est dans la classe $[90\,;\,120[$. Par interpolation :
$$Q_3\approx 90+\dfrac{37{,}5-35}{10}\times 30=90+\dfrac{2{,}5}{10}\times 30=90+7{,}5=97{,}5.$$

Examinons maintenant chaque affirmation :

- Affirmation 1 (vraie) : par définition du troisième quartile, au moins $25\,\%$ des valeurs sont supérieures ou égales à $Q_3$. Ici $Q_3\approx 97{,}5$ min, donc au moins un quart des élèves ont un temps d'écran d'au moins $97{,}5$ minutes.
- Affirmation 2 (fausse) : d'après la question 2, la médiane estimée est $70$ min, qui appartient à la classe $[60\,;\,90[$ et non à $[30\,;\,60[$.
- Affirmation 3 (vraie) : l'écart interquartile vaut $Q_3-Q_1\approx 97{,}5-45=52{,}5$ minutes.
- Affirmation 4 (fausse) : la moyenne estimée vaut $72$ minutes et la médiane estimée $70$ minutes, donc la moyenne est supérieure à la médiane, et non inférieure.

Les affirmations vraies sont donc les affirmations 1 et 3.`,
          skills: ["Quartiles", "Interpolation linéaire", "Écart interquartile", "Médiane", "Moyenne", "Interprétation"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Comparaison de deux séries et transformation affine",
      statement: r`Deux classes de même effectif $7$ ont passé un contrôle. Les notes de la classe A, rangées par ordre croissant, sont
$$8\,;\,9\,;\,10\,;\,11\,;\,12\,;\,13\,;\,14,$$
et celles de la classe B, rangées par ordre croissant, sont
$$6\,;\,8\,;\,10\,;\,12\,;\,14\,;\,16\,;\,18.$$
On rappelle que pour une série de $N$ valeurs de moyenne $\bar{x}$ et d'écart type $\sigma$, la série obtenue en remplaçant chaque valeur $x$ par $ax+b$ (où $a$ et $b$ sont deux réels fixes) a pour moyenne $a\bar{x}+b$ et pour écart type $|a|\sigma$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'écart type $\sigma_A$ de la série de la classe A.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`La série de la classe A est $8\,;\,9\,;\,10\,;\,11\,;\,12\,;\,13\,;\,14$. Sa moyenne vaut
$$\bar{x}_A=\dfrac{8+9+10+11+12+13+14}{7}=\dfrac{77}{7}=11.$$
Les écarts à la moyenne sont
$$-3\,;\,-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,3.$$
Leurs carrés valent
$$9\,;\,4\,;\,1\,;\,0\,;\,1\,;\,4\,;\,9,$$
dont la somme est
$$9+4+1+0+1+4+9=28.$$
La variance de la série A est donc
$$V_A=\dfrac{28}{7}=4,$$
et son écart type vaut
$$\sigma_A=\sqrt{V_A}=\sqrt{4}=2.$$
L'écart type de la classe A est donc $2$ points.`,
          skills: ["Moyenne", "Variance", "Écart type", "Série discrète"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'écart type $\sigma_B$ de la série de la classe B.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`La série de la classe B est $6\,;\,8\,;\,10\,;\,12\,;\,14\,;\,16\,;\,18$. Sa moyenne vaut
$$\bar{x}_B=\dfrac{6+8+10+12+14+16+18}{7}=\dfrac{84}{7}=12.$$
Les écarts à la moyenne sont
$$-6\,;\,-4\,;\,-2\,;\,0\,;\,2\,;\,4\,;\,6.$$
Leurs carrés valent
$$36\,;\,16\,;\,4\,;\,0\,;\,4\,;\,16\,;\,36,$$
dont la somme est
$$36+16+4+0+4+16+36=112.$$
La variance de la série B vaut donc
$$V_B=\dfrac{112}{7}=16,$$
et son écart type est
$$\sigma_B=\sqrt{V_B}=\sqrt{16}=4.$$
L'écart type de la classe B est donc $4$ points. On remarque que la série B s'obtient à partir d'une série de même profil que A en multipliant les écarts autour de la moyenne par $2$, ce qui double l'écart type : c'est cohérent avec $\sigma_B=2\sigma_A$.`,
          skills: ["Moyenne", "Variance", "Écart type", "Série discrète"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Laquelle des affirmations suivantes justifie correctement la comparaison de la dispersion des deux classes ?`,
          options: [
            r`La classe A est plus dispersée que la classe B car sa moyenne est plus petite.`,
            r`La classe B est plus dispersée que la classe A car son écart type et son étendue sont plus grands.`,
            r`Les deux classes ont la même dispersion car elles ont le même nombre de notes.`,
            r`La classe A est plus dispersée que la classe B car son écart interquartile est plus petit.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Comparons les indicateurs de dispersion des deux séries.

Pour la classe A : l'étendue vaut $14-8=6$ et l'écart type vaut $\sigma_A=2$. Les quartiles sont $Q_1=9$ (deuxième valeur) et $Q_3=13$ (sixième valeur), donc l'écart interquartile vaut $13-9=4$.

Pour la classe B : l'étendue vaut $18-6=12$ et l'écart type vaut $\sigma_B=4$. Les quartiles sont $Q_1=8$ et $Q_3=16$, donc l'écart interquartile vaut $16-8=8$.

Ainsi, l'étendue, l'écart interquartile et l'écart type de la classe B sont tous strictement supérieurs à ceux de la classe A : la classe B est plus dispersée, c'est-à-dire que ses notes sont plus étalées autour de la moyenne.

- La proposition 1 est fausse : la moyenne mesure la position, pas la dispersion ; de plus $\bar{x}_A=11<12=\bar{x}_B$, mais cela ne dit rien sur la dispersion.
- La proposition 2 est vraie : $\sigma_B=4>2=\sigma_A$ et l'étendue de B ($12$) dépasse celle de A ($6$).
- La proposition 3 est fausse : le nombre de valeurs ne détermine pas la dispersion.
- La proposition 4 est fausse : un écart interquartile plus petit signale une dispersion plus faible, pas plus grande.

La bonne réponse est la deuxième proposition.`,
          skills: ["Comparaison de séries", "Écart type", "Étendue", "Écart interquartile", "Interprétation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On transforme chaque note $x$ de la classe A en une nouvelle note $2x+3$. Quelle est la moyenne de cette nouvelle série ?`,
          answer: { type: "numeric", value: 25, tolerance: 0 },
          points: 1.75,
          solution: r`Notons $x_1,\ldots,x_7$ les notes de la classe A et $y_i=2x_i+3$ les nouvelles notes. La moyenne de la nouvelle série vaut
$$\bar{y}=\dfrac{1}{7}\sum_{i=1}^{7}(2x_i+3)=\dfrac{1}{7}\left(2\sum_{i=1}^{7}x_i+7\times 3\right)=2\times\dfrac{1}{7}\sum_{i=1}^{7}x_i+3.$$
Or $\dfrac{1}{7}\sum_{i=1}^{7}x_i=\bar{x}_A=11$, donc
$$\bar{y}=2\times 11+3=22+3=25.$$
La moyenne de la nouvelle série est donc $25$.

Vérifions-le directement : les nouvelles notes sont
$$2\times 8+3=19, \; 21, \; 23, \; 25, \; 27, \; 29, \; 31,$$
dont la somme vaut $7\times 25=175$ (la série est symétrique autour de $25$) et la moyenne $175/7=25$. On peut noter au passage que le nouvel écart type serait $|2|\times\sigma_A=4$, mais la question porterait sur la moyenne : la réponse est $25$.`,
          skills: ["Transformation affine", "Moyenne", "Propriétés des indicateurs", "Vérification"],
        },
      ],
    },
  ],
};

export default exam;
