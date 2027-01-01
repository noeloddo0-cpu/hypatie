import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Pourcentages et évolutions n°2.
 * Trois exercices : indices base 100 et lecture de tableau (6,5 pts) ;
 * remise, TVA et ordre des opérations (7 pts) ; problème sur l'évolution
 * d'une population (6,5 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-2nde-pourcentages-2",
  levelId: "seconde",
  chapterId: "2nde-pourcentages",
  title: "Devoir type LLG / Henry-IV — Pourcentages et évolutions (2de) n°2",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : indices base 100 et taux d'évolution, remise et TVA avec ordre des opérations, évolution d'une population et variation d'une sous-population. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Indices",
    "Taux d'évolution",
    "Évolutions successives",
    "Proportion",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Indices base 100 et taux d'évolution",
      statement: r`Le tableau suivant donne les valeurs d'un indice base $100$ en 2022 pour le chiffre d'affaires d'une entreprise :

- 2022 : indice $100$ ;
- 2023 : indice $92$ ;
- 2024 : indice $115$.

On rappelle que si une valeur $V$ est comparée à une valeur de référence $V_{\text{réf}}$, son indice base $100$ est $I = 100 \times \dfrac{V}{V_{\text{réf}}}$. Entre deux dates d'indices $I_0$ et $I_1$, le coefficient multiplicateur est $CM = \dfrac{I_1}{I_0}$ et le taux d'évolution est $t = CM - 1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le taux d'évolution du chiffre d'affaires entre 2022 et 2023, exprimé en pourcentage. On donnera une valeur négative pour une baisse.`,
          answer: { type: "numeric", value: -8, tolerance: 0 },
          points: 1.5,
          solution: r`Entre 2022 et 2023, l'indice passe de $I_0 = 100$ à $I_1 = 92$. Le coefficient multiplicateur est donc :
$$CM = \frac{I_1}{I_0} = \frac{92}{100} = 0{,}92.$$
Le taux d'évolution vaut alors :
$$t = CM - 1 = 0{,}92 - 1 = -0{,}08.$$
Exprimé en pourcentage, cela donne $-8\,\%$ : le chiffre d'affaires a baissé de $8\,\%$ entre 2022 et 2023. Le signe négatif traduit bien une diminution.`,
          skills: ["Indice", "Taux d'évolution", "Coefficient multiplicateur"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer le taux d'évolution du chiffre d'affaires entre 2023 et 2024, exprimé en pourcentage.`,
          answer: { type: "numeric", value: 25, tolerance: 0 },
          points: 1.75,
          solution: r`Ici, la valeur de référence est celle de 2023, d'indice $I_0 = 92$, et la valeur finale est celle de 2024, d'indice $I_1 = 115$. Le coefficient multiplicateur vaut :
$$CM = \frac{115}{92} = \frac{115 \div 23}{92 \div 23} = \frac{5}{4} = 1{,}25.$$
Le taux d'évolution est donc :
$$t = 1{,}25 - 1 = 0{,}25,$$
soit une hausse de $25\,\%$ entre 2023 et 2024.

Remarquons qu'il ne faut pas diviser les indices entre eux sans tenir compte de l'année de référence : $\frac{115}{92}$ et non $\frac{115}{100}$.`,
          skills: ["Indice", "Taux d'évolution", "Référence"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer le taux d'évolution global du chiffre d'affaires entre 2022 et 2024, exprimé en pourcentage.`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 1.5,
          solution: r`Entre 2022 et 2024, l'indice passe directement de $100$ à $115$. Le coefficient multiplicateur global est donc :
$$CM_{\text{global}} = \frac{115}{100} = 1{,}15.$$
Le taux d'évolution global vaut :
$$t_{\text{global}} = 1{,}15 - 1 = 0{,}15,$$
soit une hausse globale de $15\,\%$.

On peut vérifier la cohérence avec les questions précédentes : les deux évolutions successives ont pour coefficients $0{,}92$ et $1{,}25$, et
$$0{,}92 \times 1{,}25 = 1{,}15.$$
On retrouve bien le coefficient global. En revanche, la somme des taux, $-8 + 25 = 17$, ne donne pas le taux global : les taux ne s'additionnent pas.`,
          skills: ["Taux global", "Indice", "Évolutions successives"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour cet exercice sur les indices, cocher les deux affirmations qui sont vraies.`,
          options: [
            r`Entre 2022 et 2023, le chiffre d'affaires a diminué de $8\,\%$.`,
            r`Entre 2023 et 2024, l'indice a augmenté de $23$ points, ce qui correspond à une hausse de $23\,\%$ du chiffre d'affaires.`,
            r`Le taux d'évolution annuel moyen entre 2022 et 2024 est de $7{,}5\,\%$.`,
            r`Une baisse de $8\,\%$ suivie d'une hausse de $25\,\%$ équivaut à une hausse globale de $15\,\%$.`,
            r`L'indice $115$ de l'année 2024 signifie que le chiffre d'affaires a augmenté de $115\,\%$ par rapport à 2022.`,
          ],
          answer: { type: "multi", correct: [0, 3] },
          points: 1.75,
          solution: r`Reprenons chaque proposition.

- Proposition 1 (vraie) : c'est le résultat de la question 1. L'indice passe de $100$ à $92$, soit un coefficient multiplicateur de $0{,}92$ et un taux de $-8\,\%$.

- Proposition 2 (fausse) : l'indice gagne bien $115 - 92 = 23$ points, mais le taux d'évolution se rapporte à la valeur de départ : $\frac{23}{92} = 0{,}25$, soit $25\,\%$, et non $23\,\%$. Confondre points d'indice et pourcentage est une erreur classique.

- Proposition 3 (fausse) : le taux annuel moyen $t_m$ vérifie $(1 + t_m)^2 = 1{,}15$, donc $1 + t_m = \sqrt{1{,}15}$ et $t_m = \sqrt{1{,}15} - 1$. Or $1{,}072^2 = 1{,}149\,184$ et $1{,}073^2 = 1{,}151\,329$, donc $t_m \approx 7{,}24\,\%$ et non $7{,}5\,\%$. Diviser le taux global par $2$ est incorrect, car les taux ne s'additionnent pas.

- Proposition 4 (vraie) : la baisse de $8\,\%$ a pour coefficient $0{,}92$, la hausse de $25\,\%$ a pour coefficient $1{,}25$, et
$$0{,}92 \times 1{,}25 = 1{,}15,$$
soit une hausse globale de $15\,\%$, conforme à la question 3.

- Proposition 5 (fausse) : un indice $115$ base $100$ signifie un coefficient multiplicateur de $\frac{115}{100} = 1{,}15$, donc une hausse de $15\,\%$ et non de $115\,\%$.

Les propositions vraies sont donc les propositions 1 et 4.`,
          skills: ["Indice", "Points d'indice", "Taux moyen", "Évolutions successives"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Remise, TVA et ordre des opérations",
      statement: r`Le prix hors taxes (HT) d'un ordinateur est de $800$ €. Un vendeur applique une remise de $15\,\%$ sur ce prix HT, puis on ajoute la TVA de $20\,\%$ au prix remisé pour obtenir le prix toutes taxes comprises (TTC).

On rappelle qu'une remise de $t\,\%$ correspond à un coefficient multiplicateur $1 - \frac{t}{100}$ et qu'une hausse de $t\,\%$ correspond à un coefficient multiplicateur $1 + \frac{t}{100}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer le coefficient multiplicateur global permettant de passer directement du prix HT initial au prix TTC payé.`,
          answer: { type: "numeric", value: 1.02 },
          points: 1.5,
          solution: r`La remise de $15\,\%$ correspond au coefficient multiplicateur
$$CM_1 = 1 - \frac{15}{100} = 0{,}85.$$
La TVA de $20\,\%$ appliquée au prix remisé correspond au coefficient multiplicateur
$$CM_2 = 1 + \frac{20}{100} = 1{,}2.$$
Le coefficient multiplicateur global est le produit des deux coefficients :
$$CM_{\text{global}} = CM_1 \times CM_2 = 0{,}85 \times 1{,}2 = 1{,}02.$$
Le prix TTC représente donc $102\,\%$ du prix HT initial, soit une majoration globale de $2\,\%$ seulement : la remise de $15\,\%$ a presque été compensée par la TVA de $20\,\%$.`,
          skills: ["Coefficient multiplicateur", "Évolutions successives", "Remise", "TVA"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer le prix TTC payé par le client.`,
          answer: { type: "numeric", value: 816, tolerance: 0 },
          points: 1.5,
          solution: r`Le prix HT initial est $800$ € et le coefficient multiplicateur global vaut $1{,}02$, donc le prix TTC est :
$$800 \times 1{,}02 = 816\text{ €}.$$
Détaillons pour vérifier :
- remise : $800 \times 0{,}85 = 680$ € ;
- TVA : $680 \times 1{,}2 = 816$ €.

Le client paie donc $816$ € TTC. Le montant de la TVA est $816 - 680 = 136$ € et la remise accordée est $800 - 680 = 120$ €.`,
          skills: ["Coefficient multiplicateur", "Calcul numérique", "Pourcentage d'une quantité"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Le client souhaite que le prix TTC payé soit exactement égal à $800$ €. Quel pourcentage de remise supplémentaire, arrondi à $0{,}01\,\%$ près, faut-il appliquer sur le prix TTC de $816$ € ?`,
          answer: { type: "numeric", value: 1.96, tolerance: 0.005 },
          points: 2,
          solution: r`Notons $t$ le taux de remise supplémentaire, exprimé en pourcentage, à appliquer sur $816$ € pour obtenir $800$ €. Le coefficient multiplicateur associé est $1 - \frac{t}{100}$, et il doit vérifier :
$$816 \times \left(1 - \frac{t}{100}\right) = 800.$$
On isole le coefficient :
$$1 - \frac{t}{100} = \frac{800}{816} = \frac{800 \div 16}{816 \div 16} = \frac{50}{51}.$$
Ainsi,
$$\frac{t}{100} = 1 - \frac{50}{51} = \frac{1}{51}, \qquad\text{donc}\qquad t = \frac{100}{51} \approx 1{,}960\,78.$$
Arrondi à $0{,}01\,\%$ près, cela donne $1{,}96\,\%$.

Vérification : $816 \times \left(1 - 0{,}0196\right) = 816 \times 0{,}9804 = 800{,}0064 \approx 800$, l'écart étant dû à l'arrondi. Il faut donc une remise supplémentaire d'environ $1{,}96\,\%$.`,
          skills: ["Évolution réciproque", "Pourcentage", "Arrondi"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`On permute les deux opérations : on applique d'abord la TVA de $20\,\%$ au prix HT de $800$ €, puis on applique la remise de $15\,\%$ sur le prix TTC obtenu. Le prix payé est alors :`,
          options: [
            r`exactement le même : $816$ €`,
            r`plus élevé qu'avant : $824$ €`,
            r`plus faible qu'avant : $800$ €`,
            r`plus élevé qu'avant : $832$ €`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Calculons les deux étapes dans le nouvel ordre.

- TVA de $20\,\%$ sur $800$ € : $800 \times 1{,}2 = 960$ €.
- Remise de $15\,\%$ sur $960$ € : $960 \times 0{,}85 = 816$ €.

On retrouve exactement $816$ €. Ce n'est pas un hasard : la remise puis la TVA donnent
$$800 \times 0{,}85 \times 1{,}2,$$
tandis que la TVA puis la remise donnent
$$800 \times 1{,}2 \times 0{,}85.$$
Or la multiplication est commutative : $0{,}85 \times 1{,}2 = 1{,}2 \times 0{,}85 = 1{,}02$. Le coefficient global ne dépend donc pas de l'ordre des opérations, et le prix payé est le même.

La bonne réponse est la première proposition : exactement le même prix, $816$ €.`,
          skills: ["Évolutions successives", "Commutativité", "Coefficient multiplicateur"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — L'évolution d'une association",
      statement: r`En 2024, une association comptait $450$ adhérents, dont $60\,\%$ avaient moins de $30$ ans. En 2025, le nombre total d'adhérents a augmenté de $8\,\%$ par rapport à 2024, tandis que le nombre d'adhérents de moins de $30$ ans a diminué de $10\,\%$ par rapport à 2024. On suppose qu'il n'y a que deux catégories d'âge : les moins de $30$ ans et les $30$ ans ou plus.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Calculer le nombre total d'adhérents de l'association en 2025.`,
          answer: { type: "numeric", value: 486, tolerance: 0 },
          points: 1.5,
          solution: r`Le nombre d'adhérents en 2024 est $450$. Une hausse de $8\,\%$ correspond au coefficient multiplicateur
$$1 + \frac{8}{100} = 1{,}08.$$
Le nombre d'adhérents en 2025 est donc :
$$450 \times 1{,}08 = 450 + 450 \times 0{,}08 = 450 + 36 = 486.$$
L'association compte donc $486$ adhérents en 2025.`,
          skills: ["Pourcentage", "Coefficient multiplicateur", "Effectifs"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer le nombre d'adhérents de moins de $30$ ans en 2025.`,
          answer: { type: "numeric", value: 243, tolerance: 0 },
          points: 1.5,
          solution: r`En 2024, les adhérents de moins de $30$ ans représentaient $60\,\%$ des $450$ adhérents :
$$450 \times \frac{60}{100} = 450 \times 0{,}6 = 270.$$
En 2025, leur nombre a diminué de $10\,\%$, ce qui correspond au coefficient multiplicateur
$$1 - \frac{10}{100} = 0{,}9.$$
Le nombre d'adhérents de moins de $30$ ans en 2025 est donc :
$$270 \times 0{,}9 = 243.$$
Il y a donc $243$ adhérents de moins de $30$ ans en 2025.`,
          skills: ["Proportion", "Pourcentage", "Baisse"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Calculer la proportion d'adhérents de moins de $30$ ans dans l'association en 2025, exprimée en pourcentage.`,
          answer: { type: "numeric", value: 50, tolerance: 0 },
          points: 2,
          solution: r`En 2025, l'association compte $486$ adhérents, dont $243$ ont moins de $30$ ans. La proportion cherchée est donc :
$$p = \frac{243}{486}.$$
Or $486 = 2 \times 243$, donc :
$$p = \frac{243}{2 \times 243} = \frac{1}{2} = 0{,}5.$$
En pourcentage, cela donne $50\,\%$. En 2025, la moitié des adhérents a moins de $30$ ans, contre $60\,\%$ en 2024 : la part des moins de $30$ ans a donc baissé, alors même que l'association a grandi.`,
          skills: ["Proportion", "Pourcentage", "Effectifs"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Calculer le taux d'évolution du nombre d'adhérents de $30$ ans ou plus entre 2024 et 2025, exprimé en pourcentage.`,
          options: [
            r`$8\,\%$`,
            r`$18\,\%$`,
            r`$35\,\%$`,
            r`$26\,\%$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Calculons séparément les effectifs des $30$ ans ou plus.

- En 2024 : $450 - 270 = 180$ adhérents de $30$ ans ou plus.
- En 2025 : $486 - 243 = 243$ adhérents de $30$ ans ou plus.

Le coefficient multiplicateur entre 2024 et 2025 pour cette catégorie vaut donc :
$$\frac{243}{180} = \frac{243 \div 9}{180 \div 9} = \frac{27}{20} = 1{,}35.$$
Le taux d'évolution est :
$$t = 1{,}35 - 1 = 0{,}35,$$
soit une hausse de $35\,\%$.

On vérifie que la partition des adhérents est cohérente : si l'on applique aux effectifs de 2024 les coefficients $0{,}9$ (moins de $30$ ans) et $1{,}35$ ($30$ ans ou plus), on obtient $270 \times 0{,}9 = 243$ et $180 \times 1{,}35 = 243$, soit au total $486$ adhérents, et $243 + 243 = 486$.

L'augmentation de $35\,\%$ des $30$ ans ou plus est bien supérieure à l'augmentation globale de $8\,\%$ : la catégorie des $30$ ans ou plus s'est fortement développée et compense la baisse des moins de $30$ ans. La bonne réponse est donc $35\,\%$.`,
          skills: ["Taux d'évolution", "Proportion", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
