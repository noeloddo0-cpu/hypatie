import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Statistiques n°3.
 * Quatre exercices équilibrés : série discrète, variance et quartiles (5 pts) ;
 * série en classes et indicateurs estimés (5 pts) ; tableau croisé et profils
 * (5 pts) ; lecture comparée d'indicateurs et transformation affine (5 pts).
 * Douze questions.
 */
const exam: Exam = {
  id: "llg-2nde-statistiques-3",
  levelId: "seconde",
  chapterId: "2nde-statistiques",
  title: "Devoir type LLG / Henry-IV — Statistiques (2de) n°3",
  kind: "grand",
  durationMin: 105,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : série discrète avec effectifs, variance et quartiles ; série regroupée en classes et indicateurs estimés ; tableau croisé et profils ; comparaison de deux classes à partir de leurs indicateurs et transformation affine. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Variance",
    "Quartiles",
    "Séries en classes",
    "Tableau croisé",
    "Comparaison de séries",
    "Transformation affine",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Série discrète : moyenne, variance et quartiles",
      statement: r`Lors d'un contrôle noté sur $10$ points, les notes de $16$ élèves d'une classe sont récapitulées dans le tableau suivant :

| Note | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Effectif | $1$ | $2$ | $3$ | $4$ | $3$ | $2$ | $1$ |

On rappelle que pour une série de $N$ valeurs de moyenne $\bar{x}$, la variance vaut $V=\dfrac{1}{N}\sum (x_i-\bar{x})^2$ et l'écart type vaut $\sigma=\sqrt{V}$. Pour une série ordonnée, le premier quartile $Q_1$ est la plus petite valeur telle qu'au moins $25\,\%$ des valeurs soient inférieures ou égales à $Q_1$, et $Q_3$ est la plus petite valeur telle qu'au moins $75\,\%$ des valeurs soient inférieures ou égales à $Q_3$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la moyenne $\bar{x}$ de cette série.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.5,
          solution: r`La moyenne pondérée vaut
$$\bar{x}=\dfrac{4\times 1+5\times 2+6\times 3+7\times 4+8\times 3+9\times 2+10\times 1}{16}=\dfrac{4+10+18+28+24+18+10}{16}=\dfrac{112}{16}=7.$$
L'effectif total est bien $N=1+2+3+4+3+2+1=16$. La moyenne de la série est donc $7$. On pouvait le prévoir par symétrie : le tableau est symétrique autour de la note $7$ (autant d'élèves à $5$ qu'à $9$, à $6$ qu'à $8$, à $4$ qu'à $10$).`,
          skills: ["Moyenne pondérée", "Effectifs", "Symétrie d'une série"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance $V$ de la série.`,
          answer: { type: "numeric", value: 2.5, tolerance: 0 },
          points: 1.75,
          solution: r`La moyenne est $\bar{x}=7$. Les carrés des écarts à la moyenne, pondérés par les effectifs, sont :
- notes $4$ et $10$ : $(4-7)^2=9$ et $(10-7)^2=9$, effectif $1$ chacune, contribution totale $2\times 9=18$ ;
- notes $5$ et $9$ : $(5-7)^2=4$ et $(9-7)^2=4$, effectif $2$ chacune, contribution totale $2\times 2\times 4=16$ ;
- notes $6$ et $8$ : $(6-7)^2=1$ et $(8-7)^2=1$, effectif $3$ chacune, contribution totale $2\times 3\times 1=6$ ;
- note $7$ : écart nul, contribution $0$.

La somme des carrés des écarts pondérés vaut donc
$$18+16+6+0=40,$$
et la variance est la moyenne de ces carrés :
$$V=\dfrac{40}{16}=\dfrac{5}{2}=2{,}5.$$
La variance vaut donc $2{,}5$ et l'écart type $\sigma=\sqrt{2{,}5}\approx 1{,}58$.`,
          skills: ["Variance", "Écart type", "Écarts à la moyenne", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer les quartiles $Q_1$ et $Q_3$ de la série.`,
          options: [
            r`$Q_1=5$ et $Q_3=8$`,
            r`$Q_1=5$ et $Q_3=9$`,
            r`$Q_1=6$ et $Q_3=8$`,
            r`$Q_1=6$ et $Q_3=9$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`Les effectifs cumulés croissants sont $1$ (note $4$), $3$ (note $5$), $6$ (note $6$), $10$ (note $7$), $13$ (note $8$), $15$ (note $9$) et $16$ (note $10$).

Pour $Q_1$ : $N/4=16/4=4$. L'effectif cumulé vaut $3$ à la fin de la note $5$ et $6$ à la fin de la note $6$ : la $4^{\text{e}}$ valeur est donc $6$, soit $Q_1=6$.

Pour $Q_3$ : $3N/4=12$. L'effectif cumulé vaut $10$ à la fin de la note $7$ et $13$ à la fin de la note $8$ : la $12^{\text{e}}$ valeur est donc $8$, soit $Q_3=8$.

On a donc $Q_1=6$ et $Q_3=8$, ce qui correspond à la troisième proposition. L'écart interquartile vaut $8-6=2$ et l'étendue $10-4=6$.`,
          skills: ["Quartiles", "Effectifs cumulés", "Série ordonnée", "Écart interquartile"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Série regroupée en classes : temps d'attente",
      statement: r`Un service d'urgences a relevé le temps d'attente (en minutes) de $100$ patients un jour donné. Les temps sont regroupés en classes de même amplitude :

| Temps d'attente (min) | $[0\,;\,20[$ | $[20\,;\,40[$ | $[40\,;\,60[$ | $[60\,;\,80[$ | $[80\,;\,100[$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Effectif | $10$ | $20$ | $25$ | $25$ | $20$ |

On estime la moyenne en remplaçant chaque classe par son centre, et la médiane ainsi que les quartiles par interpolation linéaire à l'intérieur de la classe contenant le rang cherché, à l'aide des effectifs cumulés croissants.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Estimer la moyenne des temps d'attente de ces $100$ patients.`,
          answer: { type: "numeric", value: 55, tolerance: 0 },
          points: 1.5,
          solution: r`Les centres des classes sont $10$, $30$, $50$, $70$ et $90$. En remplaçant chaque classe par son centre, la moyenne estimée vaut
$$\bar{x}\approx\dfrac{10\times 10+30\times 20+50\times 25+70\times 25+90\times 20}{100}=\dfrac{100+600+1250+1750+1800}{100}=\dfrac{5500}{100}=55.$$
La moyenne estimée des temps d'attente est donc de $55$ minutes, valeur cohérente avec la répartition (les deux classes centrales contiennent la moitié des patients).`,
          skills: ["Série en classes", "Centres de classes", "Moyenne pondérée", "Estimation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Estimer la médiane des temps d'attente.`,
          answer: { type: "numeric", value: 56, tolerance: 0 },
          points: 1.75,
          solution: r`Les effectifs cumulés croissants sont $10$, $30$, $55$, $80$ et $100$. La médiane correspond au rang $N/2=100/2=50$ : l'effectif cumulé vaut $30$ à la fin de $[20\,;\,40[$ et $55$ à la fin de $[40\,;\,60[$, donc le rang $50$ est dans la classe médiane $[40\,;\,60[$.

Par interpolation linéaire dans cette classe d'amplitude $20$ minutes :
$$M_e\approx 40+\dfrac{50-30}{25}\times(60-40)=40+\dfrac{20}{25}\times 20=40+16=56.$$
La médiane estimée est donc d'environ $56$ minutes, proche de la moyenne estimée ($55$ min).`,
          skills: ["Médiane", "Série en classes", "Effectifs cumulés", "Interpolation linéaire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Estimer l'écart interquartile des temps d'attente.`,
          options: [
            r`$35$ minutes`,
            r`$41$ minutes`,
            r`$56$ minutes`,
            r`$76$ minutes`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Estimons $Q_1$ et $Q_3$ par interpolation linéaire.

Pour $Q_1$ : le rang est $N/4=25$, situé dans $[20\,;\,40[$ (effectif cumulé $10$ avant, $30$ après). Donc
$$Q_1\approx 20+\dfrac{25-10}{20}\times 20=20+15=35.$$

Pour $Q_3$ : le rang est $3N/4=75$, situé dans $[60\,;\,80[$ (effectif cumulé $55$ avant, $80$ après). Donc
$$Q_3\approx 60+\dfrac{75-55}{25}\times 20=60+16=76.$$

L'écart interquartile estimé vaut donc $Q_3-Q_1\approx 76-35=41$ minutes : la deuxième proposition est la bonne réponse.`,
          skills: ["Quartiles", "Écart interquartile", "Interpolation linéaire", "Série en classes"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Tableau croisé : mode de transport et cantine",
      statement: r`On interroge $300$ élèves d'un lycée sur deux variables qualitatives : le moyen de transport principal pour venir au lycée (à vélo ou autrement) et le fait de déjeuner à la cantine. Les résultats sont donnés par le tableau croisé d'effectifs suivant :

| | Déjeune à la cantine | Ne déjeune pas à la cantine | Total |
|:---|---:|---:|---:|
| **Vient à vélo** | $60$ | $90$ | $150$ |
| **Vient autrement** | $120$ | $30$ | $150$ |
| **Total** | $180$ | $120$ | $300$ |

On rappelle que la proportion d'une sous-population $A$ parmi une sous-population $B$ est le quotient de l'effectif de $A\cap B$ par l'effectif de $B$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la proportion d'élèves déjeunant à la cantine parmi les élèves qui viennent à vélo. On donnera le résultat en pourcentage.`,
          answer: { type: "numeric", value: 40, tolerance: 0 },
          points: 1.5,
          solution: r`La sous-population de référence est constituée des élèves qui viennent à vélo : d'après la première ligne du tableau, ils sont au total
$$60+90=150.$$
Parmi ces $150$ élèves, ceux qui déjeunent à la cantine sont au nombre de $60$. La proportion cherchée vaut donc
$$p_{\text{vélo}}=\dfrac{60}{150}=\dfrac{6}{15}=\dfrac{2}{5}=0{,}4=40\,\%.$$
Ainsi, $40\,\%$ des élèves venant à vélo déjeunent à la cantine. Il s'agit du profil « cantine » de la sous-population « vélo ».`,
          skills: ["Tableau croisé", "Proportion", "Profil", "Sous-population"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la proportion d'élèves déjeunant à la cantine parmi les élèves qui viennent autrement qu'à vélo. On donnera le résultat en pourcentage.`,
          answer: { type: "numeric", value: 80, tolerance: 0 },
          points: 1.5,
          solution: r`La sous-population de référence est maintenant constituée des élèves qui viennent autrement qu'à vélo : ils sont au total
$$120+30=150.$$
Parmi ces $150$ élèves, ceux qui déjeunent à la cantine sont au nombre de $120$. La proportion vaut donc
$$p_{\text{autre}}=\dfrac{120}{150}=\dfrac{12}{15}=\dfrac{4}{5}=0{,}8=80\,\%.$$
Ainsi, $80\,\%$ des élèves venant autrement qu'à vélo déjeunent à la cantine.

La comparaison des deux profils est frappante : $40\,\%$ des élèves venant à vélo déjeunent à la cantine, contre $80\,\%$ des autres élèves. Les élèves venant à vélo sont donc proportionnellement deux fois moins nombreux à déjeuner à la cantine. Les deux sous-populations de référence ayant le même effectif ($150$ chacune), la comparaison est particulièrement lisible.`,
          skills: ["Tableau croisé", "Proportion", "Profil", "Comparaison de sous-populations"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Cocher les affirmations qui sont vraies.`,
          options: [
            r`Parmi les élèves venant à vélo, $40\,\%$ déjeunent à la cantine.`,
            r`Parmi les élèves qui ne déjeunent pas à la cantine, $75\,\%$ viennent à vélo.`,
            r`Parmi les élèves qui déjeunent à la cantine, $40\,\%$ viennent à vélo.`,
            r`Les élèves venant à vélo sont proportionnellement plus nombreux à déjeuner à la cantine que les autres.`,
            r`Les variables « venir à vélo » et « déjeuner à la cantine » sont indépendantes.`,
          ],
          answer: { type: "multi", correct: [0, 1] },
          points: 2,
          solution: r`Vérifions chaque affirmation à l'aide de calculs de proportions.

- Affirmation 1 (vraie) : c'est le résultat de la question 1, $\dfrac{60}{150}=40\,\%$.
- Affirmation 2 (vraie) : les élèves qui ne déjeunent pas à la cantine sont au total $90+30=120$. Parmi eux, $90$ viennent à vélo, soit la proportion
$$\dfrac{90}{120}=\dfrac{3}{4}=75\,\%.$$
- Affirmation 3 (fausse) : parmi les $180$ élèves qui déjeunent à la cantine, $60$ viennent à vélo, soit la proportion
$$\dfrac{60}{180}=\dfrac{1}{3}\approx 33{,}3\,\%,$$
et non $40\,\%$. On confond ici « cantine parmi vélo » ($60/150=40\,\%$) et « vélo parmi cantine » ($60/180\approx 33{,}3\,\%$).
- Affirmation 4 (fausse) : d'après les questions 1 et 2, $40\,\%$ des élèves venant à vélo déjeunent à la cantine contre $80\,\%$ des autres élèves : les élèves venant à vélo sont donc proportionnellement moins nombreux à la cantine, et non plus.
- Affirmation 5 (fausse) : deux variables qualitatives sont indépendantes lorsque les profils sont identiques dans les sous-populations. Ici, les proportions de cantiniers sont $40\,\%$ chez les élèves venant à vélo et $80\,\%$ chez les autres : elles sont très différentes, donc les variables ne sont pas indépendantes. Le mode de transport et la fréquentation de la cantine sont ici fortement liés.

Les affirmations vraies sont donc les affirmations 1 et 2.`,
          skills: ["Tableau croisé", "Proportions", "Profils", "Indépendance", "Interprétation"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Comparer deux classes à partir de leurs indicateurs",
      statement: r`Deux classes de Seconde, notées A et B, ont passé le même devoir. On ne dispose pas des notes individuelles, mais seulement des indicateurs statistiques suivants (les notes sont sur $20$) :

| Indicateur | Classe A | Classe B |
|:---:|:---:|:---:|
| Minimum | $3$ | $6$ |
| Premier quartile $Q_1$ | $7$ | $10$ |
| Médiane | $10$ | $12$ |
| Troisième quartile $Q_3$ | $13$ | $14$ |
| Maximum | $19$ | $18$ |
| Moyenne | $10{,}5$ | $12{,}1$ |
| Écart type | $3{,}8$ | $2{,}1$ |

On rappelle que l'étendue vaut $\text{maximum}-\text{minimum}$ et que l'écart interquartile vaut $Q_3-Q_1$. Toute affirmation devra être justifiée à l'aide de ces indicateurs.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'écart interquartile de la classe A.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Pour la classe A, le tableau donne $Q_1=7$ et $Q_3=13$. L'écart interquartile vaut donc
$$Q_3-Q_1=13-7=6.$$
L'écart interquartile de la classe A est $6$ points.

Plus généralement, l'écart interquartile mesure la longueur de l'intervalle interquartile $[Q_1\,;\,Q_3]$, qui contient au moins $50\,\%$ des valeurs centrales de la série. Ici, au moins la moitié des élèves de la classe A ont une note comprise entre $7$ et $13$. C'est un indicateur de dispersion robuste, insensible aux valeurs extrêmes, contrairement à l'étendue. Pour comparaison, l'étendue de la classe A vaut $19-3=16$.`,
          skills: ["Écart interquartile", "Quartiles", "Dispersion", "Robustesse"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On décide d'ajouter $1{,}5$ point à toutes les notes de la classe A. Quelle est la médiane de la nouvelle série ainsi obtenue ?`,
          answer: { type: "numeric", value: 11.5, tolerance: 0 },
          points: 1.75,
          solution: r`L'opération consiste à transformer chaque note $x$ en $x'=x+1{,}5$. Il s'agit d'une transformation affine $x\mapsto ax+b$ avec $a=1$ et $b=1{,}5$.

Ajouter la même constante à toutes les valeurs translate la série sans en modifier l'ordre : la valeur médiane se décale donc exactement de la même constante. La médiane de la classe A vaut $10$ ; après l'ajout de $1{,}5$ point, elle devient
$$M_e'=M_e+1{,}5=10+1{,}5=11{,}5.$$
La médiane de la nouvelle série est donc $11{,}5$.

On peut vérifier la cohérence avec les autres indicateurs : la moyenne devient $10{,}5+1{,}5=12$, les quartiles deviennent $Q_1'=8{,}5$ et $Q_3'=14{,}5$, tandis que les indicateurs de dispersion restent inchangés (écart type $3{,}8$, écart interquartile $6$, étendue $16$).`,
          skills: ["Transformation affine", "Médiane", "Propriétés des indicateurs"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Laquelle des affirmations suivantes est exacte ?`,
          options: [
            r`La classe B a de meilleurs résultats en moyenne, mais elle est plus dispersée que la classe A.`,
            r`La classe B a des résultats globalement plus élevés et plus homogènes que la classe A.`,
            r`La classe A est plus homogène que la classe B car son étendue est plus petite.`,
            r`Les deux classes ont la même dispersion car leurs médianes sont différentes.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Comparons d'abord les indicateurs de position (centralité) :

- moyenne : $12{,}1$ pour B contre $10{,}5$ pour A ;
- médiane : $12$ pour B contre $10$ pour A ;
- quartiles : $Q_1=10$ et $Q_3=14$ pour B contre $Q_1=7$ et $Q_3=13$ pour A.

Sur tous ces indicateurs, la classe B est au-dessus de la classe A : ses résultats sont globalement plus élevés.

Comparons ensuite les indicateurs de dispersion :

- étendue : B a $18-6=12$, A a $19-3=16$ ;
- écart interquartile : B a $14-10=4$, A a $13-7=6$ ;
- écart type : B a $2{,}1$, A a $3{,}8$.

Sur tous ces indicateurs, la classe B est moins dispersée que la classe A : ses résultats sont plus homogènes, regroupés autour d'une moyenne plus élevée.

Analysons les propositions :
- Proposition 1 (fausse) : la classe B a bien de meilleurs résultats en moyenne, mais elle est moins dispersée que A, et non plus.
- Proposition 2 (vraie) : B est à la fois plus performante (moyenne et médiane plus élevées) et plus homogène (écart type, écart interquartile et étendue plus petits).
- Proposition 3 (fausse) : l'étendue de A ($16$) est plus grande que celle de B ($12$), donc A est moins homogène, et non plus.
- Proposition 4 (fausse) : la dispersion se mesure avec l'étendue, l'écart interquartile ou l'écart type, pas avec la médiane ; de plus les dispersions sont différentes.

La bonne réponse est la deuxième proposition.`,
          skills: ["Comparaison de séries", "Moyenne", "Médiane", "Écart type", "Écarts interquartiles", "Interprétation"],
        },
      ],
    },
  ],
};

export default exam;
