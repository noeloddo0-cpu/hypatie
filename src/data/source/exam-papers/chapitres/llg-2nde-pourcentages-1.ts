import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Pourcentages et évolutions n°1.
 * Trois exercices : proportions et moyenne pondérée (6 pts) ; taux d'évolution,
 * coefficient multiplicateur et évolutions successives (7 pts) ; points de
 * pourcentage et évolution réciproque (7 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-2nde-pourcentages-1",
  levelId: "seconde",
  chapterId: "2nde-pourcentages",
  title: "Devoir type LLG / Henry-IV — Pourcentages et évolutions (2de) n°1",
  kind: "grand",
  durationMin: 75,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : proportions et moyenne pondérée, taux d'évolution et coefficient multiplicateur, points de pourcentage et évolution réciproque. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Proportions",
    "Pourcentages",
    "Taux d'évolution",
    "Coefficient multiplicateur",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Proportions et moyenne pondérée",
      statement: r`Cet exercice comporte deux parties indépendantes.

**Partie A.** Un club de natation compte $300$ licenciés : $40\,\%$ d'entre eux sont des femmes. Parmi les femmes, $60\,\%$ participent à des compétitions ; parmi les hommes, $45\,\%$ participent à des compétitions.

**Partie B.** Un professeur de mathématiques a relevé les notes suivantes pour un élève : $12$ (coefficient $1$), $15$ (coefficient $2$), $9$ (coefficient $3$) et $16$ (coefficient $2$). La moyenne pondérée est le quotient de la somme des notes multipliées par leurs coefficients par la somme des coefficients.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Partie A. Calculer le nombre de femmes licenciées qui participent à des compétitions.`,
          answer: { type: "numeric", value: 72, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par calculer l'effectif des femmes licenciées. Elles représentent $40\,\%$ des $300$ licenciés, donc :
$$300 \times \frac{40}{100} = 300 \times 0{,}4 = 120.$$
Il y a $120$ femmes licenciées. Parmi elles, $60\,\%$ participent à des compétitions, soit :
$$120 \times \frac{60}{100} = 120 \times 0{,}6 = 72.$$
Ainsi, $72$ femmes licenciées participent à des compétitions. On pouvait aussi calculer directement $300 \times 0{,}4 \times 0{,}6 = 72$ : c'est une proportion de proportion.`,
          skills: ["Proportion", "Pourcentage", "Proportion de proportion"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Partie A. Montrer que le nombre total de licenciés qui participent à des compétitions est $153$, puis calculer le pourcentage de compétiteurs parmi les licenciés du club.`,
          answer: { type: "numeric", value: 51, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, $72$ femmes participent à des compétitions.

Calculons maintenant l'effectif des hommes : puisque $40\,\%$ des licenciés sont des femmes, $60\,\%$ sont des hommes, soit
$$300 \times 0{,}6 = 180 \text{ hommes}.$$
Parmi eux, $45\,\%$ participent à des compétitions :
$$180 \times \frac{45}{100} = 180 \times 0{,}45 = 81.$$
Le nombre total de compétiteurs est donc :
$$72 + 81 = 153.$$
La proportion de compétiteurs parmi les $300$ licenciés vaut :
$$\frac{153}{300} = 0{,}51.$$
En pourcentage, cela représente $51\,\%$ des licenciés. Le résultat est cohérent : $51\,\%$ est bien compris entre $45\,\%$ et $60\,\%$, les deux proportions de compétiteurs chez les hommes et chez les femmes.`,
          skills: ["Proportion", "Pourcentage", "Effectifs"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Partie B. Calculer la moyenne pondérée de l'élève.`,
          answer: { type: "numeric", value: 12.625, tolerance: 0 },
          points: 1.5,
          solution: r`La moyenne pondérée est la somme des notes multipliées par leurs coefficients, divisée par la somme des coefficients.

La somme des produits note $\times$ coefficient vaut :
$$12 \times 1 + 15 \times 2 + 9 \times 3 + 16 \times 2 = 12 + 30 + 27 + 32 = 101.$$
La somme des coefficients vaut :
$$1 + 2 + 3 + 2 = 8.$$
La moyenne pondérée est donc :
$$\bar{x} = \frac{101}{8} = 12{,}625.$$
La moyenne pondérée de l'élève est $12{,}625$. Remarquons que la moyenne simple des quatre notes serait $\frac{12+15+9+16}{4} = 13$, ce qui n'est pas la même valeur : les coefficients n'ont pas été pris en compte.`,
          skills: ["Moyenne pondérée", "Effectifs", "Calcul numérique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes, cocher les deux qui sont vraies.`,
          options: [
            r`Comme $60\,\%$ des femmes participent aux compétitions, $60\,\%$ des compétiteurs sont des femmes.`,
            r`$45\,\%$ des licenciés du club sont des hommes qui participent à des compétitions.`,
            r`La moyenne simple des quatre notes de la partie B est égale à la moyenne pondérée.`,
            r`Si l'on ajoute $1$ point à chacune des quatre notes de la partie B, la moyenne pondérée augmente de $1$.`,
            r`Les hommes représentent $60\,\%$ des licenciés du club.`,
          ],
          answer: { type: "multi", correct: [3, 4] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (fausse) : $60\,\%$ des femmes participent aux compétitions, mais parmi les $153$ compétiteurs, il y a $72$ femmes, soit une proportion de $\frac{72}{153} = \frac{8}{17} \approx 47{,}1\,\%$. Confondre « $60\,\%$ des femmes » et « $60\,\%$ des compétiteurs » revient à échanger la partie et le tout.

- Proposition 2 (fausse) : les hommes en compétition sont $81$, ce qui représente $\frac{81}{300} = 27\,\%$ des licenciés. Le $45\,\%$ donné est la proportion de compétiteurs parmi les hommes, pas parmi l'ensemble des licenciés.

- Proposition 3 (fausse) : la moyenne simple vaut $\frac{12+15+9+16}{4} = \frac{52}{4} = 13$, alors que la moyenne pondérée vaut $12{,}625$. Les deux valeurs diffèrent car les coefficients sont inégaux.

- Proposition 4 (vraie) : ajouter $1$ à chaque note revient à remplacer chaque note $x_i$ par $x_i + 1$. La nouvelle moyenne pondérée vaut
$$\frac{\sum c_i(x_i + 1)}{\sum c_i} = \frac{\sum c_i x_i + \sum c_i}{\sum c_i} = \bar{x} + 1 = 12{,}625 + 1 = 13{,}625.$$
Elle a bien augmenté de $1$.

- Proposition 5 (vraie) : les hommes sont au nombre de $300 - 120 = 180$, soit $\frac{180}{300} = 0{,}6 = 60\,\%$ des licenciés.

Les propositions vraies sont donc les propositions 4 et 5.`,
          skills: ["Proportion", "Moyenne pondérée", "Linéarité de la moyenne"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Taux d'évolution et coefficient multiplicateur",
      statement: r`Le prix d'un abonnement annuel à une salle d'escalade était de $240$ € en 2024. En 2025, ce prix a augmenté de $12\,\%$ par rapport à 2024. En 2026, il a de nouveau augmenté de $5\,\%$ par rapport à 2025.

On rappelle que lorsqu'une grandeur passe d'une valeur initiale $V_0>0$ à une valeur finale $V_1>0$, le coefficient multiplicateur est $CM = \dfrac{V_1}{V_0} = 1 + t$, où $t = \dfrac{V_1 - V_0}{V_0}$ est le taux d'évolution. Pour des évolutions successives de coefficients $CM_1$ et $CM_2$, le coefficient multiplicateur global est $CM_1 \times CM_2$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Quel est le coefficient multiplicateur associé à une hausse de $12\,\%$ ?`,
          answer: { type: "numeric", value: 1.12 },
          points: 1.5,
          solution: r`Une hausse de $12\,\%$ signifie que la valeur finale est obtenue en ajoutant $12\,\%$ de la valeur initiale :
$$V_1 = V_0 + \frac{12}{100}V_0 = \left(1 + \frac{12}{100}\right)V_0 = 1{,}12\,V_0.$$
Le coefficient multiplicateur est donc
$$CM = \frac{V_1}{V_0} = 1 + \frac{12}{100} = 1{,}12.$$
Plus généralement, une hausse de $t\,\%$ correspond au coefficient multiplicateur $1 + \frac{t}{100}$.`,
          skills: ["Coefficient multiplicateur", "Taux d'évolution"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer le prix de l'abonnement en 2025.`,
          answer: { type: "numeric", value: 268.8 },
          points: 1.5,
          solution: r`Le prix de 2024 est $V_0 = 240$ €. La hausse de $12\,\%$ correspond au coefficient multiplicateur $1{,}12$, donc le prix en 2025 vaut :
$$V_1 = 240 \times 1{,}12 = 240 \times \left(1 + \frac{12}{100}\right) = 240 + 28{,}8 = 268{,}80\text{ €}.$$
On vérifie que la hausse est bien de $28{,}80$ €, et que $\frac{28{,}80}{240} = 0{,}12$. Le prix de l'abonnement en 2025 est donc $268{,}80$ €.`,
          skills: ["Coefficient multiplicateur", "Pourcentage d'une quantité"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Calculer le taux d'évolution global du prix entre 2024 et 2026, exprimé en pourcentage.`,
          answer: { type: "numeric", value: 17.6 },
          points: 2,
          solution: r`La hausse de $12\,\%$ de 2024 à 2025 a pour coefficient multiplicateur
$$CM_1 = 1 + \frac{12}{100} = 1{,}12.$$
La hausse de $5\,\%$ de 2025 à 2026 a pour coefficient multiplicateur
$$CM_2 = 1 + \frac{5}{100} = 1{,}05.$$
Le coefficient multiplicateur global entre 2024 et 2026 est le produit :
$$CM_{\text{global}} = CM_1 \times CM_2 = 1{,}12 \times 1{,}05 = 1{,}176.$$
Le taux d'évolution global vaut donc
$$t_{\text{global}} = CM_{\text{global}} - 1 = 1{,}176 - 1 = 0{,}176,$$
soit une hausse globale de $17{,}6\,\%$.

Contrôle : le prix en 2026 vaut $268{,}80 \times 1{,}05 = 282{,}24$ €, et $\frac{282{,}24 - 240}{240} = \frac{42{,}24}{240} = 0{,}176$. On remarque que $17{,}6\,\% \neq 12\,\% + 5\,\% = 17\,\%$ : les taux d'évolution ne s'additionnent pas.`,
          skills: ["Évolutions successives", "Coefficient multiplicateur", "Taux global"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Pour que le prix de 2026 revienne à son niveau de 2024, on applique une baisse à partir du prix de 2026. Parmi les quatre propositions suivantes, laquelle donne le pourcentage de cette baisse, arrondi à $0{,}01\,\%$ près ?`,
          options: [
            r`$17{,}60\,\%$`,
            r`$17{,}00\,\%$`,
            r`$14{,}97\,\%$`,
            r`$15{,}00\,\%$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 2,
          solution: r`Pour revenir du prix de 2026 à celui de 2024, il faut multiplier par le coefficient réciproque du coefficient global :
$$CM' = \frac{1}{CM_{\text{global}}} = \frac{1}{1{,}176}.$$
Calculons ce nombre :
$$\frac{1}{1{,}176} \approx 0{,}850\,340.$$
Le taux de l'évolution réciproque est donc
$$t' = CM' - 1 \approx 0{,}850\,340 - 1 = -0{,}149\,660,$$
soit une baisse d'environ $14{,}97\,\%$.

Vérifions : $282{,}24 \times \dfrac{1}{1{,}176} = 240$. La baisse réciproque n'est pas égale à la hausse globale ($17{,}6\,\%$), car les pourcentages ne s'appliquent pas à la même valeur de référence. La bonne réponse est donc la troisième proposition : $14{,}97\,\%$.`,
          skills: ["Évolution réciproque", "Coefficient multiplicateur", "Arrondi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Points de pourcentage et évolution réciproque",
      statement: r`Dans un lycée, le taux de réussite au baccalauréat est passé de $80\,\%$ en 2024 à $84\,\%$ en 2025.

On rappelle la distinction suivante : si une proportion passe de $p_1$ à $p_2$ (exprimées en pourcentages), sa variation en **points de pourcentage** est $p_2 - p_1$, tandis que son **évolution relative** est le taux d'évolution $\dfrac{p_2 - p_1}{p_1}$.

Dans la dernière question, $p$ désigne un taux de hausse strictement positif, exprimé en pourcentage : une grandeur subit une hausse de $p\,\%$, puis on cherche la baisse, exprimée en pourcentage, qui permet de revenir à la valeur de départ.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`De combien de points de pourcentage le taux de réussite a-t-il augmenté entre 2024 et 2025 ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 2,
          solution: r`Le taux de réussite est passé de $80\,\%$ à $84\,\%$. La variation en points de pourcentage est la différence :
$$84 - 80 = 4.$$
Le taux de réussite a donc augmenté de $4$ points de pourcentage. Attention : cela ne signifie pas une hausse de $4\,\%$ en relatif, comme le montre la question suivante.`,
          skills: ["Points de pourcentage", "Proportion"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer l'évolution relative du taux de réussite entre 2024 et 2025, exprimée en pourcentage.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 2,
          solution: r`L'évolution relative est le taux d'évolution de la proportion. La valeur initiale est $p_1 = 80\,\%$ et la valeur finale est $p_2 = 84\,\%$. Le taux d'évolution vaut :
$$t = \frac{p_2 - p_1}{p_1} = \frac{84 - 80}{80} = \frac{4}{80} = \frac{1}{20} = 0{,}05.$$
En pourcentage, cela correspond à une hausse de $5\,\%$. Ainsi, le taux de réussite a augmenté de $4$ points de pourcentage, ce qui représente une hausse relative de $5\,\%$ : les deux nombres mesurent des phénomènes différents et ne doivent pas être confondus.`,
          skills: ["Évolution relative", "Points de pourcentage", "Taux d'évolution"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Soit $p > 0$ un taux de hausse exprimé en pourcentage. Exprimer, en fonction de $p$, le taux de baisse (en pourcentage) qu'il faut appliquer après cette hausse pour revenir exactement à la valeur initiale.`,
          answer: { type: "expression", expected: "100*p/(100+p)", variable: "p" },
          points: 3,
          solution: r`Une hausse de $p\,\%$ (avec $p>0$) correspond au coefficient multiplicateur
$$CM = 1 + \frac{p}{100} = \frac{100 + p}{100}.$$
Pour revenir à la valeur initiale, il faut multiplier la valeur après hausse par le coefficient réciproque
$$CM' = \frac{1}{CM} = \frac{100}{100 + p}.$$
Comme $p > 0$, on a $100 + p > 100$, donc $CM' < 1$ : il s'agit bien d'une baisse. Le taux de cette baisse est
$$t' = CM' - 1 = \frac{100}{100 + p} - 1 = \frac{100 - (100 + p)}{100 + p} = \frac{-p}{100 + p}.$$
Le pourcentage de baisse, c'est-à-dire la valeur positive $-100\,t'$, vaut donc :
$$-100\,t' = -100 \times \left(-\frac{p}{100 + p}\right) = \frac{100p}{100 + p}.$$
Le taux de baisse, exprimé en pourcentage, est donc $\dfrac{100p}{100 + p}$.

Vérification avec $p = 25$ : la formule donne $\frac{2500}{125} = 20$, et l'on sait bien qu'après une hausse de $25\,\%$, une baisse de $20\,\%$ ramène à la valeur initiale, puisque $1{,}25 \times 0{,}8 = 1$. Avec $p = 12$ : $\frac{1200}{112} \approx 10{,}71$, et $1{,}12 \times \frac{100}{112} = 1$.`,
          skills: ["Évolution réciproque", "Coefficient multiplicateur", "Expression littérale"],
        },
      ],
    },
  ],
};

export default exam;
