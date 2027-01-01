import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Pourcentages et évolutions n°3.
 * Quatre exercices : proportions dans une promotion (5 pts) ; taux d'évolution
 * moyen et global (5,5 pts) ; affirmations et pièges sur les pourcentages
 * (4,5 pts) ; problème de prix, remises successives et expression littérale
 * (5 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-2nde-pourcentages-3",
  levelId: "seconde",
  chapterId: "2nde-pourcentages",
  title: "Devoir type LLG / Henry-IV — Pourcentages et évolutions (2de) n°3",
  kind: "grand",
  durationMin: 105,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : effectifs et proportions, taux d'évolution moyen et global, affirmations à justifier sur les pourcentages, remises successives et expression littérale. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Proportions",
    "Taux moyen",
    "Évolutions successives",
    "Points de pourcentage",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Effectifs et proportions dans une promotion",
      statement: r`Une promotion de $400$ étudiants se répartit en deux filières : $55\,\%$ des étudiants sont inscrits en filière Économie et les autres en filière Gestion. Parmi les étudiants de la filière Économie, $30\,\%$ suivent l'option « Anglais renforcé » ; parmi ceux de la filière Gestion, $45\,\%$ suivent cette option. Chaque étudiant appartient à une seule filière et suit ou non l'option.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le nombre d'étudiants de la filière Gestion qui suivent l'option « Anglais renforcé ».`,
          answer: { type: "numeric", value: 81, tolerance: 0 },
          points: 1.5,
          solution: r`La filière Économie regroupe $55\,\%$ des $400$ étudiants, donc la filière Gestion en regroupe $100\,\% - 55\,\% = 45\,\%$. L'effectif de la filière Gestion est donc :
$$400 \times \frac{45}{100} = 400 \times 0{,}45 = 180.$$
Parmi ces $180$ étudiants, $45\,\%$ suivent l'option « Anglais renforcé », soit :
$$180 \times \frac{45}{100} = 180 \times 0{,}45 = 81.$$
Il y a donc $81$ étudiants de la filière Gestion qui suivent l'option « Anglais renforcé ».

Contrôle par la proportion de proportion : cette catégorie représente $0{,}45 \times 0{,}45 = 0{,}2025$ de la promotion, et $400 \times 0{,}2025 = 81$.`,
          skills: ["Proportion", "Proportion de proportion", "Effectifs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la proportion d'étudiants de la promotion qui suivent l'option « Anglais renforcé ». On donnera le résultat en pourcentage.`,
          answer: { type: "numeric", value: 36.75 },
          points: 1.75,
          solution: r`Calculons les effectifs des deux filières qui suivent l'option.

- Filière Économie : l'effectif est $400 \times 0{,}55 = 220$ étudiants, et $30\,\%$ d'entre eux suivent l'option, soit
$$220 \times 0{,}30 = 66.$$
- Filière Gestion : d'après la question précédente, $81$ étudiants suivent l'option.

Le nombre total d'étudiants suivant l'option « Anglais renforcé » est donc :
$$66 + 81 = 147.$$
La proportion cherchée dans la promotion est :
$$\frac{147}{400} = 0{,}3675 = 36{,}75\,\%.$$
Ainsi, $36{,}75\,\%$ des étudiants de la promotion suivent l'option « Anglais renforcé ».`,
          skills: ["Proportion", "Pourcentage", "Effectifs"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq affirmations suivantes, cocher celles qui sont vraies.`,
          options: [
            r`$36{,}75\,\%$ des étudiants de la promotion suivent l'option « Anglais renforcé ».`,
            r`Parmi les étudiants qui suivent l'option « Anglais renforcé », plus de la moitié sont en filière Gestion.`,
            r`La proportion d'étudiants de la promotion qui suivent l'option « Anglais renforcé » est la moyenne des proportions $30\,\%$ et $45\,\%$, soit $37{,}5\,\%$.`,
            r`Si l'on réunissait deux promotions identiques à celle-ci, la proportion d'étudiants suivant l'option « Anglais renforcé » serait la même.`,
            r`$30\,\%$ des étudiants de la promotion sont en filière Économie et suivent l'option « Anglais renforcé ».`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`Examinons chaque affirmation.

- Affirmation 1 (vraie) : c'est le résultat de la question 2, $\frac{147}{400} = 36{,}75\,\%$.

- Affirmation 2 (vraie) : sur les $147$ étudiants qui suivent l'option, $81$ sont en filière Gestion. Or $\frac{81}{147} = \frac{27}{49} \approx 55{,}1\,\% > 50\,\%$ (la moitié de $147$ vaut $73{,}5$). Plus de la moitié viennent donc bien de la filière Gestion, ce qui s'explique par le fait que $45\,\% > 30\,\%$.

- Affirmation 3 (fausse) : la moyenne $\frac{30+45}{2} = 37{,}5\,\%$ serait correcte si les deux filières avaient le même effectif. Ici, l'Économie compte $220$ étudiants et la Gestion $180$ : il faut pondérer par les effectifs, ce qui donne $\frac{220 \times 30 + 180 \times 45}{400} = \frac{6600 + 8100}{400} = \frac{14700}{400} = 36{,}75\,\%$.

- Affirmation 4 (vraie) : en réunissant deux promotions identiques, chaque effectif serait multiplié par $2$. La proportion deviendrait $\frac{2 \times 147}{2 \times 400} = \frac{147}{400} = 36{,}75\,\%$, inchangée.

- Affirmation 5 (fausse) : $30\,\%$ est la proportion d'étudiants suivant l'option parmi ceux de la filière Économie, pas parmi l'ensemble de la promotion. La proportion d'étudiants de la promotion qui sont en Économie et suivent l'option vaut $0{,}55 \times 0{,}30 = 0{,}165 = 16{,}5\,\%$.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Proportion", "Moyenne pondérée", "Interprétation"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Taux d'évolution moyen et global",
      statement: r`Le nombre d'abonnés d'une plateforme musicale était de $250\,000$ en 2022 et de $360\,000$ en 2024. En 2025, ce nombre d'abonnés a augmenté de $10\,\%$ par rapport à 2024.

On rappelle que si une grandeur passe de $V_0$ à $V_n$ en $n$ étapes, le coefficient multiplicateur moyen par étape est l'unique nombre positif $CM_{\text{moyen}}$ tel que $(CM_{\text{moyen}})^n = \dfrac{V_n}{V_0}$, et le taux d'évolution moyen est $CM_{\text{moyen}} - 1$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer le taux d'évolution moyen annuel du nombre d'abonnés entre 2022 et 2024, exprimé en pourcentage.`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 1.75,
          solution: r`Le nombre d'abonnés passe de $V_0 = 250\,000$ en 2022 à $V_2 = 360\,000$ en 2024, soit deux étapes (2022 $\to$ 2023 puis 2023 $\to$ 2024). Le coefficient multiplicateur global est :
$$CM_{\text{global}} = \frac{360\,000}{250\,000} = \frac{36}{25} = 1{,}44.$$
Le coefficient multiplicateur moyen $CM_{\text{moyen}}$ par an vérifie donc :
$$(CM_{\text{moyen}})^2 = 1{,}44.$$
Comme $CM_{\text{moyen}} > 0$, on a $CM_{\text{moyen}} = \sqrt{1{,}44}$. Or $1{,}2^2 = 1{,}44$, donc :
$$CM_{\text{moyen}} = 1{,}2.$$
Le taux d'évolution moyen annuel est donc :
$$t_{\text{moyen}} = 1{,}2 - 1 = 0{,}2,$$
soit $20\,\%$ par an. Vérification : $250\,000 \times 1{,}2 \times 1{,}2 = 250\,000 \times 1{,}44 = 360\,000$.`,
          skills: ["Taux d'évolution moyen", "Racine carrée", "Coefficient multiplicateur"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer le taux d'évolution global du nombre d'abonnés entre 2022 et 2025, exprimé en pourcentage.`,
          answer: { type: "numeric", value: 58.4 },
          points: 1.75,
          solution: r`Calculons d'abord le nombre d'abonnés en 2025. Il a augmenté de $10\,\%$ par rapport à 2024 :
$$360\,000 \times 1{,}1 = 396\,000.$$
Le coefficient multiplicateur global entre 2022 et 2025 est donc :
$$CM_{\text{global}} = \frac{396\,000}{250\,000} = \frac{396}{250} = \frac{1584}{1000} = 1{,}584.$$
Le taux d'évolution global vaut alors :
$$t_{\text{global}} = 1{,}584 - 1 = 0{,}584,$$
soit une hausse globale de $58{,}4\,\%$.

On pouvait aussi multiplier les coefficients successifs : le passage de 2022 à 2024 correspond à $1{,}44$, puis celui de 2024 à 2025 à $1{,}1$, et
$$1{,}44 \times 1{,}1 = 1{,}584.$$
Le nombre d'abonnés a donc augmenté de $58{,}4\,\%$ entre 2022 et 2025.`,
          skills: ["Taux global", "Évolutions successives", "Coefficient multiplicateur"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer le taux d'évolution annuel moyen du nombre d'abonnés entre 2022 et 2025, arrondi à $0{,}1\,\%$ près.`,
          options: [
            r`$16{,}6\,\%$`,
            r`$16{,}5\,\%$`,
            r`$19{,}5\,\%$`,
            r`$19{,}47\,\%$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Entre 2022 et 2025, il y a $n = 3$ étapes annuelles et le coefficient multiplicateur global vaut $CM_{\text{global}} = 1{,}584$ d'après la question précédente. Le coefficient multiplicateur moyen annuel $CM_{\text{moyen}}$ est donc l'unique nombre positif tel que :
$$(CM_{\text{moyen}})^3 = 1{,}584.$$
Calculons une valeur approchée. On cherche un nombre proche de $1{,}16$ : $1{,}16^3 = 1{,}16 \times 1{,}3456 = 1{,}560\,896$ ; $1{,}17^3 = 1{,}17 \times 1{,}3689 = 1{,}601\,613$. Le nombre cherché est donc compris entre $1{,}16$ et $1{,}17$. Plus précisément, $1{,}1657^3 \approx 1{,}5840$, donc $CM_{\text{moyen}} \approx 1{,}1657$. Le taux moyen annuel vaut alors :
$$t_{\text{moyen}} \approx 1{,}1657 - 1 = 0{,}1657 = 16{,}6\,\% \quad (\text{à } 0{,}1\,\%\text{ près}).$$
Les valeurs $19{,}5\,\%$ et $19{,}47\,\%$ proviennent de l'erreur qui consiste à diviser le taux global par le nombre d'années ($\frac{58{,}4}{3} \approx 19{,}47$), ce qui est incorrect. La bonne réponse est donc $16{,}6\,\%$.`,
          skills: ["Taux d'évolution moyen", "Encadrement", "Arrondi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Affirmations et pièges sur les pourcentages",
      statement: r`Dans cet exercice, on vérifie la maîtrise des propriétés de base des pourcentages et des évolutions. Pour chaque affirmation, on attend une justification ou un contre-exemple ; aucune calculatrice n'est autorisée.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Pour chacune des cinq affirmations suivantes sur les évolutions en pourcentage, cocher celles qui sont vraies.`,
          options: [
            r`Augmenter une grandeur de $10\,\%$ puis la diminuer de $10\,\%$ revient à la diminuer de $1\,\%$.`,
            r`Pour revenir à sa valeur initiale après une hausse de $50\,\%$, il suffit de diminuer la grandeur de $50\,\%$.`,
            r`Augmenter une grandeur de $100\,\%$ revient à la multiplier par $2$.`,
            r`Diminuer une grandeur de $20\,\%$ puis de nouveau de $20\,\%$ revient à la diminuer de $36\,\%$.`,
            r`Augmenter une grandeur de $5\,\%$ puis de nouveau de $5\,\%$ revient à l'augmenter de $10\,\%$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.5,
          solution: r`Traduisons chaque situation par un coefficient multiplicateur.

- Affirmation 1 (vraie) : la hausse de $10\,\%$ correspond à $1{,}1$, la baisse de $10\,\%$ à $0{,}9$. Le coefficient global est
$$1{,}1 \times 0{,}9 = 0{,}99 = 1 - 0{,}01,$$
soit une baisse de $1\,\%$ (et non un retour à la valeur initiale).

- Affirmation 2 (fausse) : après une hausse de $50\,\%$, le coefficient est $1{,}5$. Pour revenir à la valeur initiale, il faut multiplier par l'inverse $\frac{1}{1{,}5} = \frac{2}{3} \approx 0{,}667$, soit une baisse d'environ $33{,}3\,\%$, et non de $50\,\%$.

- Affirmation 3 (vraie) : une hausse de $100\,\%$ correspond au coefficient $1 + \frac{100}{100} = 2$. La grandeur est bien doublée.

- Affirmation 4 (vraie) : deux baisses successives de $20\,\%$ correspondent à
$$0{,}8 \times 0{,}8 = 0{,}64 = 1 - 0{,}36,$$
soit une baisse globale de $36\,\%$.

- Affirmation 5 (fausse) : deux hausses successives de $5\,\%$ donnent
$$1{,}05 \times 1{,}05 = 1{,}1025,$$
soit une hausse de $10{,}25\,\%$, supérieure à $10\,\%$.

Les affirmations vraies sont donc les affirmations 1, 3 et 4.`,
          skills: ["Évolutions successives", "Coefficient multiplicateur", "Évolution réciproque"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Un article coûte $80$ €. Son prix augmente de $25\,\%$. Pour qu'il revienne à $80$ €, il faut alors le réduire de :`,
          options: [
            r`$25\,\%$`,
            r`$20\,\%$`,
            r`$30\,\%$`,
            r`$12{,}5\,\%$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Après la hausse de $25\,\%$, le prix de l'article devient :
$$80 \times \left(1 + \frac{25}{100}\right) = 80 \times 1{,}25 = 100\text{ €}.$$
Pour revenir de $100$ € à $80$ €, il faut appliquer un coefficient multiplicateur égal à :
$$\frac{80}{100} = 0{,}8 = 1 - 0{,}2,$$
soit une baisse de $20\,\%$. En effet, $100 \times 0{,}8 = 80$.

On retrouve le résultat par le coefficient réciproque : $\frac{1}{1{,}25} = 0{,}8$. La baisse réciproque n'est pas égale à la hausse ($25\,\%$) : la valeur de référence n'est pas la même ($80$ € pour la hausse, $100$ € pour la baisse). La bonne réponse est $20\,\%$, c'est-à-dire la deuxième proposition.`,
          skills: ["Évolution réciproque", "Coefficient multiplicateur", "Pourcentage"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Dans une ville, le taux de chômage passe de $6{,}25\,\%$ à $5\,\%$. Cette évolution s'interprète comme :`,
          options: [
            r`une baisse de $1{,}25\,\%$`,
            r`une baisse de $1{,}25$ point de pourcentage, soit $20\,\%$ en relatif`,
            r`une baisse de $20$ points de pourcentage`,
            r`une baisse de $25\,\%$ en relatif`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Distinguons la variation en points de pourcentage et l'évolution relative.

Le taux de chômage passe de $6{,}25\,\%$ à $5\,\%$. La différence est :
$$6{,}25 - 5 = 1{,}25.$$
La baisse est donc de $1{,}25$ **point de pourcentage** (et non de $1{,}25\,\%$).

L'évolution relative se calcule par rapport à la valeur initiale :
$$t = \frac{5 - 6{,}25}{6{,}25} = \frac{-1{,}25}{6{,}25} = -0{,}2.$$
En effet, $6{,}25 \times 0{,}2 = 1{,}25$. La baisse relative est donc de $20\,\%$.

La proposition correcte est donc la deuxième : une baisse de $1{,}25$ point de pourcentage, soit $20\,\%$ en relatif.`,
          skills: ["Points de pourcentage", "Évolution relative", "Interprétation"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Prix, remises successives et expression littérale",
      statement: r`Un fabricant vend un vélo dont le coût de revient est de $400$ €. Le magasin applique une marge de $30\,\%$ sur ce coût de revient pour obtenir le prix hors taxes, puis ajoute une TVA de $20\,\%$ pour obtenir le prix toutes taxes comprises (TTC).

Lors des soldes, le magasin accorde une première remise de $20\,\%$ sur le prix TTC, puis une remise supplémentaire de $5\,\%$ sur le prix déjà soldé.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer le prix TTC du vélo avant les soldes.`,
          answer: { type: "numeric", value: 624, tolerance: 0 },
          points: 1.5,
          solution: r`Appliquons successivement la marge puis la TVA.

- Marge de $30\,\%$ sur le coût de revient : le prix hors taxes est
$$400 \times \left(1 + \frac{30}{100}\right) = 400 \times 1{,}3 = 520\text{ €}.$$
- TVA de $20\,\%$ sur le prix hors taxes : le prix TTC est
$$520 \times \left(1 + \frac{20}{100}\right) = 520 \times 1{,}2 = 624\text{ €}.$$

On peut aussi calculer le coefficient global : $1{,}3 \times 1{,}2 = 1{,}56$, et $400 \times 1{,}56 = 624$. Le prix TTC avant les soldes est donc de $624$ €.`,
          skills: ["Coefficient multiplicateur", "Évolutions successives", "Prix"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Calculer le prix payé par le client après les deux remises successives de $20\,\%$ et $5\,\%$.`,
          answer: { type: "numeric", value: 474.24 },
          points: 1.5,
          solution: r`Les deux remises s'appliquent l'une après l'autre sur le prix courant.

- Après la première remise de $20\,\%$ : $624 \times 0{,}8 = 499{,}20$ €.
- Après la remise supplémentaire de $5\,\%$ sur $499{,}20$ € : $499{,}20 \times 0{,}95 = 474{,}24$ €.

Le coefficient multiplicateur global des deux remises est
$$0{,}8 \times 0{,}95 = 0{,}76,$$
ce qui correspond à une remise globale de $24\,\%$ (et non de $20 + 5 = 25\,\%$). On vérifie : $624 \times 0{,}76 = 474{,}24$.

Le client paie donc $474{,}24$ €.`,
          skills: ["Évolutions successives", "Remise", "Coefficient multiplicateur"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Plus généralement, soit $x$ le prix TTC affiché (en euros). Exprimer, en fonction de $x$, le prix payé après une remise de $20\,\%$ suivie d'une remise de $5\,\%$.`,
          answer: { type: "expression", expected: "0.76*x", variable: "x" },
          points: 2,
          solution: r`Une remise de $20\,\%$ sur le prix $x$ correspond au coefficient multiplicateur
$$1 - \frac{20}{100} = 0{,}8,$$
donc le prix après la première remise est $0{,}8x$.

La remise supplémentaire de $5\,\%$ s'applique au prix déjà soldé $0{,}8x$ ; elle correspond au coefficient multiplicateur
$$1 - \frac{5}{100} = 0{,}95.$$
Le prix payé est donc :
$$0{,}8x \times 0{,}95 = (0{,}8 \times 0{,}95)x = 0{,}76x.$$
Le prix payé, exprimé en fonction de $x$, est donc $0{,}76x$.

Vérification avec le prix de la question 11 : pour $x = 624$, on obtient $0{,}76 \times 624 = 474{,}24$, ce qui est cohérent.`,
          skills: ["Expression littérale", "Évolutions successives", "Coefficient multiplicateur"],
        },
      ],
    },
  ],
};

export default exam;
