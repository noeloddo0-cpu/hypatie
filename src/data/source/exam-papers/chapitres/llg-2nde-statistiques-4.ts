import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Statistiques n°4.
 * Problème de synthèse : réinvestissement des pourcentages et évolutions
 * (6 pts) ; étude complète d'une série regroupée en classes (7 pts) ;
 * tableau croisé à compléter et profils (7 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-2nde-statistiques-4",
  levelId: "seconde",
  chapterId: "2nde-statistiques",
  title: "Devoir type LLG / Henry-IV — Statistiques (2de) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement des pourcentages et évolutions, étude d'une série regroupée en classes avec médiane et quartiles estimés, tableau croisé à compléter et comparaison de profils. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Pourcentages",
    "Évolutions successives",
    "Séries en classes",
    "Quartiles",
    "Tableau croisé",
    "Profils",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : pourcentages, évolutions et statistiques",
      statement: r`La population d'une commune était de $12\,500$ habitants au $1^{\text{er}}$ janvier 2019. Entre le $1^{\text{er}}$ janvier 2019 et le $1^{\text{er}}$ janvier 2020, elle a diminué de $4\,\%$. Entre le $1^{\text{er}}$ janvier 2020 et le $1^{\text{er}}$ janvier 2021, elle a augmenté de $5\,\%$. On suppose enfin qu'entre le $1^{\text{er}}$ janvier 2021 et le $1^{\text{er}}$ janvier 2022, elle augmente de $2\,\%$.

On rappelle qu'une évolution de $t\,\%$ se traduit par la multiplication par le coefficient multiplicateur $1+\dfrac{t}{100}$, et que le coefficient multiplicateur global d'évolutions successives est le produit des coefficients multiplicateurs. Le taux d'évolution global, exprimé en pourcentage, vaut $(\text{coefficient multiplicateur global}-1)\times 100$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la population de la commune au $1^{\text{er}}$ janvier 2021.`,
          answer: { type: "numeric", value: 12600, tolerance: 0 },
          points: 1.25,
          solution: r`Une baisse de $4\,\%$ correspond à la multiplication par le coefficient multiplicateur
$$1-\dfrac{4}{100}=0{,}96.$$
La population au $1^{\text{er}}$ janvier 2020 vaut donc
$$12\,500\times 0{,}96=12\,000 \text{ habitants}.$$
Une hausse de $5\,\%$ correspond ensuite à la multiplication par
$$1+\dfrac{5}{100}=1{,}05.$$
La population au $1^{\text{er}}$ janvier 2021 vaut donc
$$12\,000\times 1{,}05=12\,600 \text{ habitants}.$$
Ainsi, au $1^{\text{er}}$ janvier 2021, la commune compte $12\,600$ habitants. On peut aussi écrire directement $12\,500\times 0{,}96\times 1{,}05=12\,600$.`,
          skills: ["Pourcentage", "Coefficient multiplicateur", "Évolutions successives"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le taux d'évolution global de la population entre le $1^{\text{er}}$ janvier 2019 et le $1^{\text{er}}$ janvier 2021, en pourcentage.`,
          answer: { type: "numeric", value: 0.8 },
          points: 1.5,
          solution: r`Le coefficient multiplicateur global entre 2019 et 2021 est le produit des deux coefficients successifs :
$$k=0{,}96\times 1{,}05=1{,}008.$$
On le retrouve par $k=\dfrac{12\,600}{12\,500}=1{,}008$. Le taux d'évolution global, en pourcentage, vaut
$$t=(k-1)\times 100=(1{,}008-1)\times 100=0{,}8\,\%.$$
La population a donc augmenté de $0{,}8\,\%$ entre 2019 et 2021. Piège classique : une baisse de $4\,\%$ suivie d'une hausse de $5\,\%$ ne donne pas une hausse de $1\,\%$, car les pourcentages ne portent pas sur la même valeur initiale.`,
          skills: ["Taux d'évolution global", "Coefficient multiplicateur", "Évolutions successives", "Piège des pourcentages"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la population de la commune au $1^{\text{er}}$ janvier 2022, sachant qu'elle augmente de $2\,\%$ entre 2021 et 2022.`,
          answer: { type: "numeric", value: 12852, tolerance: 0 },
          points: 1.25,
          solution: r`La population au $1^{\text{er}}$ janvier 2021 est de $12\,600$ habitants (question 1). Une hausse de $2\,\%$ correspond à la multiplication par $1+\dfrac{2}{100}=1{,}02$, donc la population au $1^{\text{er}}$ janvier 2022 vaut
$$12\,600\times 1{,}02=12\,852 \text{ habitants}.$$
On vérifie par le coefficient global sur trois ans : $12\,500\times 0{,}96\times 1{,}05\times 1{,}02=12\,852$.`,
          skills: ["Pourcentage", "Coefficient multiplicateur", "Évolutions successives"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Cocher les affirmations qui sont vraies.`,
          options: [
            r`Le coefficient multiplicateur global de la population entre 2019 et 2021 est $1{,}008$.`,
            r`Une baisse de $4\,\%$ suivie d'une hausse de $5\,\%$ équivaut à une hausse de $1\,\%$.`,
            r`La population a augmenté de $1\,\%$ entre 2019 et 2021.`,
            r`La population de 2021 dépasse celle de 2019 de $100$ habitants.`,
            r`Si la population avait augmenté de $2\,\%$ en 2020 puis de $2\,\%$ en 2021, elle aurait été plus nombreuse en 2021 qu'avec les évolutions réelles.`,
          ],
          answer: { type: "multi", correct: [0, 3, 4] },
          points: 2,
          solution: r`- Affirmation 1 (vraie) : le coefficient multiplicateur global vaut $0{,}96\times 1{,}05=1{,}008$.
- Affirmation 2 (fausse) : le taux global vaut $(1{,}008-1)\times 100=0{,}8\,\%$, et non $1\,\%$ : on ne peut pas additionner des taux d'évolutions successives.
- Affirmation 3 (fausse) : la population a augmenté de $0{,}8\,\%$ et non de $1\,\%$.
- Affirmation 4 (vraie) : $12\,600-12\,500=100$.
- Affirmation 5 (vraie) : avec deux hausses de $2\,\%$, la population en 2021 serait $12\,500\times 1{,}02^2=13\,005$, bien supérieure aux $12\,600$ habitants obtenus.

Les affirmations 1, 4 et 5 sont donc vraies.`,
          skills: ["Coefficient multiplicateur", "Taux global", "Évolutions successives", "Comparaison", "Interprétation"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude d'une série regroupée en classes",
      statement: r`Lors de la première épreuve d'un concours, les notes (sur $20$) de $50$ candidats ont été regroupées en classes de même amplitude :

| Note | $[0\,;\,4[$ | $[4\,;\,8[$ | $[8\,;\,12[$ | $[12\,;\,16[$ | $[16\,;\,20]$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Effectif | $5$ | $10$ | $20$ | $10$ | $5$ |

On ne dispose pas des notes individuelles. On estime la moyenne en remplaçant chaque classe par son centre, et la médiane et les quartiles par interpolation linéaire à l'intérieur de la classe contenant le rang cherché, à l'aide des effectifs cumulés croissants.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Estimer la moyenne des notes de cette épreuve.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.5,
          solution: r`Les centres des classes sont
$$2, \quad 6, \quad 10, \quad 14, \quad 18.$$
La moyenne estimée vaut donc
$$\bar{x}\approx\dfrac{2\times 5+6\times 10+10\times 20+14\times 10+18\times 5}{50}=\dfrac{10+60+200+140+90}{50}=\dfrac{500}{50}=10.$$
La moyenne estimée est donc $10$ (sur $20$). On pouvait le prévoir par symétrie : les effectifs $(5\,;\,10\,;\,20\,;\,10\,;\,5)$ et les centres sont symétriques autour de $10$.`,
          skills: ["Série en classes", "Centres de classes", "Moyenne pondérée", "Symétrie"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Estimer la médiane des notes.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.75,
          solution: r`Les effectifs cumulés croissants sont $5$, $15$, $35$, $45$ et $50$. La médiane correspond au rang $N/2=50/2=25$ : l'effectif cumulé vaut $15$ à la fin de $[4\,;\,8[$ et $35$ à la fin de $[8\,;\,12[$, donc le rang $25$ est dans la classe $[8\,;\,12[$.

Par interpolation linéaire dans cette classe d'amplitude $4$ :
$$M_e\approx 8+\dfrac{25-15}{20}\times(12-8)=8+\dfrac{10}{20}\times 4=10.$$
La médiane estimée est donc $10$, milieu de la classe médiane, égale ici à la moyenne estimée.`,
          skills: ["Médiane", "Série en classes", "Effectifs cumulés", "Interpolation linéaire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Estimer le premier quartile $Q_1$ des notes.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.75,
          solution: r`Le premier quartile correspond au rang $N/4=50/4=12{,}5$. L'effectif cumulé vaut $5$ à la fin de $[0\,;\,4[$ et $15$ à la fin de $[4\,;\,8[$ : le rang $12{,}5$ est dans la classe $[4\,;\,8[$. Par interpolation linéaire :
$$Q_1\approx 4+\dfrac{12{,}5-5}{10}\times(8-4)=4+\dfrac{7{,}5}{10}\times 4=4+3=7.$$
Le premier quartile estimé est donc $Q_1=7$. (Par symétrie, on trouve $Q_3=13$ : le rang $37{,}5$ est dans $[12\,;\,16[$ et $Q_3\approx 12+\dfrac{37{,}5-35}{10}\times 4=13$.)`,
          skills: ["Quartiles", "Série en classes", "Effectifs cumulés", "Interpolation linéaire"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Cocher les affirmations qui sont vraies.`,
          options: [
            r`L'écart interquartile estimé vaut $8$.`,
            r`Au moins $75\,\%$ des candidats ont une note inférieure ou égale à $15$.`,
            r`L'égalité de la moyenne estimée et de la médiane estimée prouve que la série des notes est parfaitement symétrique.`,
            r`Environ un quart des candidats a une note inférieure ou égale à $7$.`,
            r`L'étendue des notes est exactement égale à $20$.`,
          ],
          answer: { type: "multi", correct: [1, 3] },
          points: 2,
          solution: r`Reprenons les estimations : $\bar{x}\approx 10$, $M_e\approx 10$ et $Q_1\approx 7$. Estimons $Q_3$ : le rang $3N/4=37{,}5$ est dans $[12\,;\,16[$ (effectif cumulé $35$ avant, $45$ après), donc
$$Q_3\approx 12+\dfrac{37{,}5-35}{10}\times 4=12+1=13.$$
L'écart interquartile estimé vaut donc $Q_3-Q_1\approx 13-7=6$.

- Affirmation 1 (fausse) : l'écart interquartile estimé vaut $6$ et non $8$.
- Affirmation 2 (vraie) : par définition de $Q_3$, au moins $75\,\%$ des valeurs sont inférieures ou égales à $Q_3\approx 13$, donc a fortiori à $15$.
- Affirmation 3 (fausse) : l'égalité de la moyenne et de la médiane ne prouve pas la symétrie. Par exemple, la série $1\,;\,1\,;\,6\,;\,10\,;\,12$ a pour moyenne $\dfrac{30}{5}=6$ et pour médiane $6$, mais ses écarts à la moyenne $-5,-5,0,4,6$ ne sont pas symétriques. De plus, on ne dispose ici que d'estimations par classes.
- Affirmation 4 (vraie) : par définition de $Q_1$, au moins $25\,\%$ des valeurs sont inférieures ou égales à $Q_1\approx 7$.
- Affirmation 5 (fausse) : les notes étant regroupées en classes, on sait seulement qu'elles sont comprises entre $0$ et $20$ ; l'étendue est donc inférieure ou égale à $20$, sans être nécessairement égale à $20$ (les valeurs extrêmes exactes sont inconnues).

Les affirmations 2 et 4 sont donc vraies (indices 1 et 3).`,
          skills: ["Écart interquartile", "Quartiles", "Médiane", "Moyenne", "Étendue", "Esprit critique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Tableau croisé à compléter et profils",
      statement: r`Un lycée compte $120$ élèves de Seconde. On s'intéresse à deux variables qualitatives : la langue vivante 2 étudiée (espagnol, allemand ou italien) et l'appartenance à une section européenne (oui ou non). On sait que :
- la moitié des élèves de Seconde étudient l'espagnol ;
- $30$ élèves étudient l'allemand ;
- les autres élèves étudient l'italien ;
- parmi les élèves qui étudient l'espagnol, $20\,\%$ sont en section européenne ;
- parmi les élèves qui étudient l'allemand, un tiers sont en section européenne ;
- parmi les élèves qui étudient l'italien, $40\,\%$ sont en section européenne.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer l'effectif total des élèves inscrits en section européenne.`,
          answer: { type: "numeric", value: 34, tolerance: 0 },
          points: 1.5,
          solution: r`Déterminons les effectifs de chaque langue vivante 2 : espagnol, la moitié de $120$, soit $60$ élèves ; allemand, $30$ élèves ; italien, le reste, soit $120-60-30=30$ élèves.

Effectifs en section européenne :
- parmi les $60$ hispanistes : $60\times 0{,}2=12$ ;
- parmi les $30$ germanistes : $30\times\dfrac{1}{3}=10$ ;
- parmi les $30$ italianistes : $30\times 0{,}4=12$.

L'effectif total en section européenne est donc $12+10+12=34$. On en déduit le tableau :

| | Section européenne | Hors section européenne | Total |
|:---|---:|---:|---:|
| Espagnol | $12$ | $48$ | $60$ |
| Allemand | $10$ | $20$ | $30$ |
| Italien | $12$ | $18$ | $30$ |
| Total | $34$ | $86$ | $120$ |

L'effectif demandé est $34$.`,
          skills: ["Pourcentage", "Fraction", "Tableau croisé", "Effectifs", "Calcul de sous-populations"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quelle est la proportion d'élèves en section européenne parmi l'ensemble des élèves de Seconde ? On donnera le résultat en pourcentage arrondi à $0{,}1\,\%$ près.`,
          answer: { type: "numeric", value: 28.3, tolerance: 0.05 },
          points: 1.5,
          solution: r`D'après la question 1, $34$ élèves sur $120$ sont inscrits en section européenne, donc
$$p=\dfrac{34}{120}=\dfrac{17}{60}\approx 0{,}28333\ldots\approx 28{,}3\,\%.$$
Environ $28{,}3\,\%$ des élèves de Seconde sont en section européenne. Ce résultat est cohérent : c'est une moyenne pondérée des proportions par langue ($20\,\%$ en espagnol, $33{,}3\,\%$ en allemand, $40\,\%$ en italien) par les effectifs $60$, $30$ et $30$.`,
          skills: ["Proportion", "Pourcentage", "Arrondi", "Moyenne pondérée de proportions"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les élèves inscrits en section européenne, quelle est la proportion d'élèves étudiant l'italien ? On donnera le résultat en pourcentage arrondi à $0{,}1\,\%$ près.`,
          answer: { type: "numeric", value: 35.3, tolerance: 0.05 },
          points: 1.75,
          solution: r`La sous-population de référence est l'ensemble des $34$ élèves inscrits en section européenne. Parmi eux, $12$ étudient l'italien, donc
$$p=\dfrac{12}{34}=\dfrac{6}{17}\approx 0{,}35294\ldots\approx 35{,}3\,\%.$$
Ainsi, environ $35{,}3\,\%$ des élèves de section européenne étudient l'italien. À ne pas confondre avec la proportion d'élèves de section européenne parmi les italianistes, qui vaut $40\,\%$ : les populations de référence diffèrent.`,
          skills: ["Proportion", "Profil", "Sous-population", "Arrondi", "Confusion de références"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Cocher les affirmations qui sont vraies.`,
          options: [
            r`Les élèves en section européenne sont au nombre de $34$.`,
            r`Parmi les élèves en section européenne, les germanistes sont plus nombreux que les italianistes.`,
            r`La proportion d'élèves en section européenne est plus élevée chez les italianistes ($40\,\%$) que chez les hispanistes ($20\,\%$).`,
            r`La proportion d'élèves en section européenne est la même chez les germanistes et chez les italianistes.`,
            r`Les variables « langue vivante 2 » et « appartenance à une section européenne » sont indépendantes.`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 2.25,
          solution: r`D'après le tableau de la question 1 :
- Affirmation 1 (vraie) : l'effectif total en section européenne est $12+10+12=34$.
- Affirmation 2 (fausse) : parmi les $34$ élèves de section européenne, il y a $10$ germanistes et $12$ italianistes ; les germanistes sont donc moins nombreux.
- Affirmation 3 (vraie) : chez les italianistes, la proportion est $\dfrac{12}{30}=40\,\%$ ; chez les hispanistes, elle est $\dfrac{12}{60}=20\,\%$.
- Affirmation 4 (fausse) : chez les germanistes, la proportion vaut $\dfrac{10}{30}=\dfrac{1}{3}\approx 33{,}3\,\%$, contre $40\,\%$ chez les italianistes.
- Affirmation 5 (fausse) : les proportions d'élèves en section européenne diffèrent selon la langue ($20\,\%$, $33{,}3\,\%$, $40\,\%$) ; les profils ne sont pas identiques, donc les variables ne sont pas indépendantes.

Les affirmations 1 et 3 sont donc vraies.`,
          skills: ["Tableau croisé", "Profils", "Comparaison de proportions", "Indépendance", "Interprétation"],
        },
      ],
    },
  ],
};

export default exam;
