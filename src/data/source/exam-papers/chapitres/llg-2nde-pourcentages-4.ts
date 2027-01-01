import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Pourcentages et évolutions n°4.
 * Trois exercices : hausse et baisse d'un même taux, réinvestissement du calcul
 * littéral et des équations (6,5 pts) ; tableau de données, proportions et
 * évolutions (6 pts) ; problème long sur le chiffre d'affaires d'un artisan
 * (7,5 pts). Treize questions.
 */
const exam: Exam = {
  id: "llg-2nde-pourcentages-4",
  levelId: "seconde",
  chapterId: "2nde-pourcentages",
  title: "Devoir type LLG / Henry-IV — Pourcentages et évolutions (2de) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : hausse et baisse d'un même pourcentage avec réinvestissement du calcul littéral, proportions dans un tableau d'effectifs, problème de synthèse sur un chiffre d'affaires. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Calcul littéral",
    "Évolutions successives",
    "Proportions",
    "Problème de synthèse",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Hausse et baisse d'un même pourcentage",
      statement: r`Dans cet exercice, on réinvestit les identités remarquables et la résolution d'équations vus au chapitre de calcul littéral.

Un article a un prix initial $x > 0$ (en euros). On lui applique d'abord une hausse de $20\,\%$, puis une baisse de $10\,\%$. Dans les questions 3 et 4, on considère un taux $t > 0$ (exprimé en pourcentage) et l'on applique successivement à une grandeur une hausse de $t\,\%$ puis une baisse de $t\,\%$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer, en fonction de $x$, le prix final de l'article après la hausse de $20\,\%$ suivie de la baisse de $10\,\%$.`,
          answer: { type: "expression", expected: "1.08*x", variable: "x" },
          points: 1.5,
          solution: r`Une hausse de $20\,\%$ correspond au coefficient multiplicateur
$$1 + \frac{20}{100} = 1{,}2.$$
Après cette hausse, le prix est donc $1{,}2x$.

La baisse de $10\,\%$ s'applique au prix déjà augmenté ; elle correspond au coefficient multiplicateur
$$1 - \frac{10}{100} = 0{,}9.$$
Le prix final vaut donc :
$$1{,}2x \times 0{,}9 = (1{,}2 \times 0{,}9)x = 1{,}08x.$$
Le prix final est donc $1{,}08x$ : globalement, le prix a augmenté de $8\,\%$, et non de $20 - 10 = 10\,\%$.`,
          skills: ["Calcul littéral", "Coefficient multiplicateur", "Évolutions successives"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Le prix final après ces deux évolutions est de $270$ €. Calculer le prix initial $x$ de l'article.`,
          answer: { type: "numeric", value: 250, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, le prix final vaut $1{,}08x$. On résout donc l'équation :
$$1{,}08x = 270.$$
En divisant chaque membre par $1{,}08$, on obtient :
$$x = \frac{270}{1{,}08} = \frac{27\,000}{108} = 250.$$
Le prix initial de l'article était donc de $250$ €.

Vérifions : $250 \times 1{,}2 = 300$ € après la hausse, puis $300 \times 0{,}9 = 270$ € après la baisse. Le résultat est cohérent.`,
          skills: ["Équation", "Calcul littéral", "Coefficient multiplicateur"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour quel taux $t > 0$, exprimé en pourcentage, une hausse de $t\,\%$ suivie d'une baisse de $t\,\%$ entraîne-t-elle une baisse globale de $4\,\%$ ?`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 2,
          solution: r`Une hausse de $t\,\%$ correspond au coefficient multiplicateur $1 + \frac{t}{100}$, et une baisse de $t\,\%$ au coefficient multiplicateur $1 - \frac{t}{100}$. Le coefficient multiplicateur global est donc :
$$CM = \left(1 + \frac{t}{100}\right)\left(1 - \frac{t}{100}\right).$$
D'après l'identité remarquable $(a+b)(a-b) = a^2 - b^2$, avec $a = 1$ et $b = \frac{t}{100}$ :
$$CM = 1^2 - \left(\frac{t}{100}\right)^2 = 1 - \frac{t^2}{10\,000}.$$
Une baisse globale de $4\,\%$ signifie que $CM = 1 - 0{,}04 = 0{,}96$. On obtient donc l'équation :
$$1 - \frac{t^2}{10\,000} = 0{,}96,$$
soit
$$\frac{t^2}{10\,000} = 0{,}04, \qquad t^2 = 0{,}04 \times 10\,000 = 400.$$
Comme $t > 0$, la seule solution est $t = \sqrt{400} = 20$.

Ainsi, une hausse de $20\,\%$ suivie d'une baisse de $20\,\%$ entraîne une baisse globale de $4\,\%$. Vérification : $1{,}2 \times 0{,}8 = 0{,}96 = 1 - 0{,}04$.`,
          skills: ["Identités remarquables", "Équation", "Évolutions successives"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour $t > 0$, cocher les affirmations qui sont vraies.`,
          options: [
            r`Le coefficient multiplicateur global d'une hausse de $t\,\%$ suivie d'une baisse de $t\,\%$ est $1 - \left(\dfrac{t}{100}\right)^2$.`,
            r`Une hausse de $20\,\%$ suivie d'une baisse de $20\,\%$ ramène la grandeur à sa valeur initiale.`,
            r`Une hausse de $10\,\%$ suivie d'une baisse de $10\,\%$ fait globalement baisser la grandeur de $1\,\%$.`,
            r`Pour que la baisse globale soit de $9\,\%$, il faut $t = 30$.`,
            r`Pour tout $t > 0$, la baisse globale en pourcentage est supérieure à $t\,\%$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.5,
          solution: r`Reprenons l'expression du coefficient multiplicateur global établie à la question 3 :
$$CM = \left(1 + \frac{t}{100}\right)\left(1 - \frac{t}{100}\right) = 1 - \frac{t^2}{10\,000}.$$

- Affirmation 1 (vraie) : c'est exactement cette identité remarquable.

- Affirmation 2 (fausse) : pour $t = 20$, $CM = 1 - \frac{400}{10\,000} = 0{,}96 \neq 1$. Le coefficient est strictement inférieur à $1$ dès que $t > 0$, donc la valeur finale est toujours strictement inférieure à la valeur initiale. Avec $t = 20$, la baisse globale est de $4\,\%$.

- Affirmation 3 (vraie) : pour $t = 10$, $CM = 1 - \frac{100}{10\,000} = 1 - 0{,}01 = 0{,}99$, soit une baisse de $1\,\%$.

- Affirmation 4 (vraie) : une baisse globale de $9\,\%$ signifie $CM = 0{,}91$, donc
$$1 - \frac{t^2}{10\,000} = 0{,}91 \iff \frac{t^2}{10\,000} = 0{,}09 \iff t^2 = 900.$$
Comme $t > 0$, on obtient $t = 30$.

- Affirmation 5 (fausse) : la baisse globale en pourcentage vaut $\frac{t^2}{100}$ (car $\frac{t^2}{10\,000} \times 100 = \frac{t^2}{100}$). Pour $t = 10$, elle vaut $1\,\%$, ce qui est bien inférieur à $10\,\%$. En fait, pour $0 < t < 100$, on a $\frac{t^2}{100} < t$, donc la baisse globale est toujours inférieure à $t\,\%$.

Les affirmations vraies sont donc les affirmations 1, 3 et 4.`,
          skills: ["Identités remarquables", "Inéquation", "Évolutions successives"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Proportions et évolutions dans une entreprise",
      statement: r`En 2023, une entreprise compte $1\,000$ salariés : $48\,\%$ sont des femmes et $52\,\%$ sont des hommes. Parmi les femmes, $35\,\%$ sont cadres ; parmi les hommes, $50\,\%$ sont cadres.

En 2024, l'effectif total de l'entreprise augmente de $10\,\%$ par rapport à 2023 et le nombre de cadres augmente de $25\,\%$ par rapport à 2023. On admet que tous les salariés sont soit cadres, soit non-cadres.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer le nombre de femmes cadres dans l'entreprise en 2023.`,
          answer: { type: "numeric", value: 168, tolerance: 0 },
          points: 1.5,
          solution: r`En 2023, les femmes représentent $48\,\%$ des $1\,000$ salariés, soit :
$$1\,000 \times \frac{48}{100} = 480 \text{ femmes}.$$
Parmi ces $480$ femmes, $35\,\%$ sont cadres :
$$480 \times \frac{35}{100} = 480 \times 0{,}35 = 168.$$
Il y a donc $168$ femmes cadres dans l'entreprise en 2023.`,
          skills: ["Proportion", "Proportion de proportion", "Effectifs"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer la proportion de cadres dans l'entreprise en 2023, exprimée en pourcentage.`,
          answer: { type: "numeric", value: 42.8 },
          points: 1.5,
          solution: r`Calculons le nombre total de cadres en 2023 en additionnant les femmes cadres et les hommes cadres.

- Femmes cadres : $168$ (question précédente).
- Hommes : $1\,000 \times 0{,}52 = 520$, et parmi eux $50\,\%$ sont cadres, soit
$$520 \times 0{,}5 = 260 \text{ hommes cadres}.$$

Le nombre total de cadres en 2023 est donc :
$$168 + 260 = 428.$$
La proportion de cadres dans l'entreprise est alors :
$$\frac{428}{1\,000} = 0{,}428 = 42{,}8\,\%.$$
En 2023, $42{,}8\,\%$ des salariés sont cadres. On peut vérifier par une moyenne pondérée des proportions : $0{,}48 \times 35 + 0{,}52 \times 50 = 16{,}8 + 26 = 42{,}8$.`,
          skills: ["Proportion", "Moyenne pondérée", "Effectifs"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Calculer la proportion de cadres dans l'entreprise en 2024, arrondie à $0{,}01$ point de pourcentage près.`,
          answer: { type: "numeric", value: 48.64, tolerance: 0.005 },
          points: 1.5,
          solution: r`Calculons l'effectif total et le nombre de cadres en 2024.

- L'effectif total augmente de $10\,\%$ :
$$1\,000 \times 1{,}1 = 1\,100 \text{ salariés}.$$
- Le nombre de cadres augmente de $25\,\%$ :
$$428 \times 1{,}25 = 428 + 107 = 535 \text{ cadres}.$$

La proportion de cadres en 2024 est donc :
$$\frac{535}{1\,100} = \frac{107}{220} \approx 0{,}486\,364.$$
En pourcentage, cela donne environ $48{,}636\,\%$, soit $48{,}64\,\%$ arrondi à $0{,}01$ point de pourcentage près.

La part des cadres a donc augmenté entre 2023 et 2024, passant d'environ $42{,}8\,\%$ à environ $48{,}64\,\%$.`,
          skills: ["Proportion", "Taux d'évolution", "Arrondi"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les cinq affirmations suivantes sur l'évolution entre 2023 et 2024, cocher celles qui sont vraies.`,
          options: [
            r`Le nombre de cadres a augmenté de $25\,\%$ entre 2023 et 2024.`,
            r`La part des cadres dans l'effectif total a augmenté d'environ $5{,}84$ points de pourcentage.`,
            r`La part des cadres dans l'effectif total a augmenté d'environ $5{,}84\,\%$ en relatif.`,
            r`Si l'effectif total et le nombre de cadres augmentaient tous deux de $25\,\%$, la part des cadres resterait inchangée.`,
            r`Comme l'effectif total a augmenté de $10\,\%$, le nombre de non-cadres a lui aussi augmenté de $10\,\%$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`Examinons chaque affirmation.

- Affirmation 1 (vraie) : c'est une donnée de l'énoncé (le nombre de cadres augmente de $25\,\%$ en 2024).

- Affirmation 2 (vraie) : la part des cadres passe de $42{,}8\,\%$ à environ $48{,}636\,\%$, soit une différence de
$$48{,}636 - 42{,}8 = 5{,}836 \approx 5{,}84 \text{ points de pourcentage}.$$

- Affirmation 3 (fausse) : l'évolution relative de la part des cadres vaut
$$\frac{0{,}486\,364 - 0{,}428}{0{,}428} \approx 0{,}136\,4,$$
soit une hausse d'environ $13{,}64\,\%$ en relatif, et non de $5{,}84\,\%$. Il ne faut pas confondre points de pourcentage et pourcentage relatif.

- Affirmation 4 (vraie) : si les deux effectifs sont multipliés par $1{,}25$, la proportion devient
$$\frac{1{,}25 \times \text{cadres}}{1{,}25 \times \text{total}} = \frac{\text{cadres}}{\text{total}},$$
elle est donc inchangée.

- Affirmation 5 (fausse) : en 2023, le nombre de non-cadres est $1\,000 - 428 = 572$. En 2024, il vaut $1\,100 - 535 = 565$. Le nombre de non-cadres a donc diminué : son taux d'évolution est $\frac{565 - 572}{572} = -\frac{7}{572} \approx -1{,}22\,\%$. La hausse de l'effectif total est entièrement portée par les cadres.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Points de pourcentage", "Évolution relative", "Proportion", "Synthèse"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Le chiffre d'affaires d'un artisan",
      statement: r`Un artisan fabrique et vend des objets artisanaux.

- En 2023, il a vendu $250$ objets au prix unitaire de $40$ €.
- En 2024, il a augmenté son prix unitaire de $8\,\%$ par rapport à 2023, mais le nombre d'objets vendus a diminué de $10\,\%$ par rapport à 2023.
- Pour 2025, l'artisan envisage plusieurs stratégies, étudiées dans les questions 3 et 4.

Le chiffre d'affaires est le produit du nombre d'objets vendus par le prix unitaire. Dans tout l'exercice, les prix et les chiffres d'affaires sont exprimés en euros.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Calculer le chiffre d'affaires de l'artisan en 2024.`,
          answer: { type: "numeric", value: 9720, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons d'abord le prix unitaire et le nombre d'objets vendus en 2024.

- Prix unitaire : il augmente de $8\,\%$, donc
$$40 \times \left(1 + \frac{8}{100}\right) = 40 \times 1{,}08 = 43{,}20\text{ €}.$$
- Nombre d'objets vendus : il diminue de $10\,\%$, donc
$$250 \times \left(1 - \frac{10}{100}\right) = 250 \times 0{,}9 = 225 \text{ objets}.$$

Le chiffre d'affaires 2024 est donc :
$$225 \times 43{,}20 = 9\,720\text{ €}.$$
On vérifie le calcul : $225 \times 43 = 9\,675$ et $225 \times 0{,}20 = 45$, donc $9\,675 + 45 = 9\,720$.`,
          skills: ["Pourcentage", "Chiffre d'affaires", "Calcul numérique"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer le taux d'évolution du chiffre d'affaires de l'artisan entre 2023 et 2024, exprimé en pourcentage.`,
          answer: { type: "numeric", value: -2.8 },
          points: 1.5,
          solution: r`Le chiffre d'affaires de 2023 vaut :
$$250 \times 40 = 10\,000\text{ €}.$$
Celui de 2024 vaut $9\,720$ € d'après la question précédente. Le taux d'évolution est donc :
$$t = \frac{9\,720 - 10\,000}{10\,000} = \frac{-280}{10\,000} = -0{,}028,$$
soit une baisse de $2{,}8\,\%$.

On peut retrouver ce résultat par les coefficients multiplicateurs : le prix est multiplié par $1{,}08$, la quantité par $0{,}9$, donc le chiffre d'affaires est multiplié par
$$1{,}08 \times 0{,}9 = 0{,}972 = 1 - 0{,}028.$$
La baisse est de $2{,}8\,\%$ et non de $10 - 8 = 2\,\%$ : la baisse des quantités pèse davantage que la hausse du prix.`,
          skills: ["Taux d'évolution", "Coefficient multiplicateur", "Chiffre d'affaires"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Pour 2025, l'artisan souhaite que son chiffre d'affaires revienne à $10\,000$ €, en conservant le nombre d'objets vendus de 2024, c'est-à-dire $225$ objets. De quel pourcentage doit-il augmenter son prix unitaire de 2024 ? On donnera l'arrondi à $0{,}01\,\%$ près.`,
          answer: { type: "numeric", value: 2.88, tolerance: 0.005 },
          points: 1.5,
          solution: r`Notons $p$ le prix unitaire en 2025. Pour vendre $225$ objets et réaliser un chiffre d'affaires de $10\,000$ €, il faut :
$$225 \times p = 10\,000, \qquad\text{donc}\qquad p = \frac{10\,000}{225} = \frac{400}{9} \approx 44{,}44\text{ €}.$$
Le prix unitaire de 2024 était de $43{,}20$ €. Le taux d'évolution du prix entre 2024 et 2025 doit donc être :
$$t = \frac{\frac{400}{9} - 43{,}20}{43{,}20} = \frac{\frac{400}{9}}{\frac{216}{5}} - 1 = \frac{400}{9} \times \frac{5}{216} - 1 = \frac{2000}{1944} - 1 = \frac{56}{1944} = \frac{7}{243}.$$
Or $\frac{7}{243} \approx 0{,}028\,807$, soit environ $2{,}88\,\%$.

Vérification : $43{,}20 \times \left(1 + \frac{7}{243}\right) = 43{,}20 \times \frac{250}{243} = \frac{216}{5} \times \frac{250}{243} = \frac{400}{9}$, et $225 \times \frac{400}{9} = 25 \times 400 = 10\,000$. Le prix unitaire doit donc augmenter d'environ $2{,}88\,\%$.`,
          skills: ["Taux d'évolution", "Équation", "Arrondi"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Autre stratégie pour 2025 : l'artisan revient au prix unitaire de 2023, soit $40$ €, et souhaite que son chiffre d'affaires de 2025 soit supérieur d'au moins $10\,\%$ à celui de 2023. Quel est le nombre minimum d'objets qu'il doit vendre en 2025 ?`,
          answer: { type: "numeric", value: 275, tolerance: 0 },
          points: 1.5,
          solution: r`Le chiffre d'affaires de 2023 est de $10\,000$ €. Un chiffre d'affaires supérieur d'au moins $10\,\%$ à celui de 2023 doit être supérieur ou égal à :
$$10\,000 \times \left(1 + \frac{10}{100}\right) = 10\,000 \times 1{,}1 = 11\,000\text{ €}.$$
Si le prix unitaire est de $40$ € et que l'artisan vend $n$ objets, son chiffre d'affaires vaut $40n$. La condition s'écrit donc :
$$40n \geqslant 11\,000 \iff n \geqslant \frac{11\,000}{40} = 275.$$
Le nombre $n$ d'objets est un entier ; la plus petite valeur entière vérifiant $n \geqslant 275$ est $275$ (la division tombe juste).

Vérification : $275 \times 40 = 11\,000$ €, soit exactement $10\,\%$ de plus que $10\,000$ €. Avec $274$ objets, le chiffre d'affaires serait $274 \times 40 = 10\,960$ €, ce qui ne suffirait pas. L'artisan doit donc vendre au minimum $275$ objets.`,
          skills: ["Inéquation", "Pourcentage", "Entier minimum"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`De retour sur l'évolution entre 2023 et 2024 (prix unitaire $+8\,\%$, quantités $-10\,\%$), cocher les trois affirmations vraies parmi les cinq propositions suivantes.`,
          options: [
            r`Le chiffre d'affaires a baissé de $2{,}8\,\%$.`,
            r`Le chiffre d'affaires a baissé de $2\,\%$, car $10 - 8 = 2$.`,
            r`Pour que le chiffre d'affaires reste exactement égal à $10\,000$ € alors que les quantités baissent de $10\,\%$, il faudrait augmenter le prix unitaire de $10\,\%$.`,
            r`Avec une hausse du prix unitaire de $12\,\%$ et une baisse des quantités de $10\,\%$, le chiffre d'affaires augmenterait de $0{,}8\,\%$.`,
            r`Avec une baisse des quantités de $10\,\%$, il faut une hausse du prix unitaire d'environ $11{,}1\,\%$ pour maintenir le chiffre d'affaires.`,
          ],
          answer: { type: "multi", correct: [0, 3, 4] },
          points: 1.5,
          solution: r`Reprenons le calcul du chiffre d'affaires par les coefficients multiplicateurs.

- Affirmation 1 (vraie) : $1{,}08 \times 0{,}9 = 0{,}972 = 1 - 0{,}028$, donc le chiffre d'affaires baisse de $2{,}8\,\%$ (question 10).

- Affirmation 2 (fausse) : les taux d'évolution ne s'additionnent pas. Le calcul correct donne $0{,}972$, soit $-2{,}8\,\%$, et non $-2\,\%$.

- Affirmation 3 (fausse) : pour maintenir le chiffre d'affaires malgré une baisse des quantités de $10\,\%$, il faut un coefficient multiplicateur sur le prix égal à l'inverse de $0{,}9$, soit $\frac{1}{0{,}9} = \frac{10}{9} \approx 1{,}111$. La hausse nécessaire est donc d'environ $11{,}1\,\%$, et non de $10\,\%$. En effet, $1{,}1 \times 0{,}9 = 0{,}99 \neq 1$.

- Affirmation 4 (vraie) : avec une hausse du prix de $12\,\%$ et une baisse des quantités de $10\,\%$, le coefficient global est
$$1{,}12 \times 0{,}9 = 1{,}008 = 1 + 0{,}008,$$
soit une hausse de $0{,}8\,\%$.

- Affirmation 5 (vraie) : d'après le calcul de l'affirmation 3, il faut multiplier le prix par $\frac{10}{9} \approx 1{,}111$, donc l'augmenter d'environ $11{,}1\,\%$.

Les affirmations vraies sont donc les affirmations 1, 4 et 5.`,
          skills: ["Évolutions successives", "Coefficient multiplicateur", "Évolution réciproque", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
