import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Pourcentages et évolutions n°5.
 * Quatre exercices : taux d'évolution annuel moyen et question pour aller plus
 * loin (5,5 pts) ; dilution et pourcentage en fonction d'une quantité (5 pts) ;
 * changement de base d'un indice (5 pts) ; marge, remise et TVA (4,5 pts).
 * Treize questions.
 */
const exam: Exam = {
  id: "llg-2nde-pourcentages-5",
  levelId: "seconde",
  chapterId: "2nde-pourcentages",
  title: "Devoir type LLG / Henry-IV — Pourcentages et évolutions (2de) n°5",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : taux d'évolution annuel moyen et problème inverse, dilution et pourcentage littéral, changement de base d'un indice, marge commerciale avec remise et TVA. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Taux d'évolution moyen",
    "Indices",
    "Évolutions successives",
    "Pour aller plus loin",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Taux d'évolution annuel moyen",
      statement: r`Deux grandeurs $A$ et $B$ ont évolué sur deux années consécutives :

- la grandeur $A$ a augmenté de $10\,\%$ la première année, puis de $30\,\%$ la deuxième année ;
- la grandeur $B$ a augmenté de $20\,\%$ la première année, puis de $15\,\%$ la deuxième année.

On rappelle que si une grandeur passe de $V_0$ à $V_2$ en deux étapes, son coefficient multiplicateur global est $CM_{\text{global}} = \dfrac{V_2}{V_0}$ et son coefficient multiplicateur annuel moyen est l'unique nombre positif $c$ tel que $c^2 = CM_{\text{global}}$ ; le taux annuel moyen est alors $c - 1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le taux d'évolution global de la grandeur $A$ sur les deux années, exprimé en pourcentage.`,
          answer: { type: "numeric", value: 43, tolerance: 0 },
          points: 1.25,
          solution: r`La hausse de $10\,\%$ de la première année correspond au coefficient multiplicateur
$$CM_1 = 1 + \frac{10}{100} = 1{,}1.$$
La hausse de $30\,\%$ de la deuxième année correspond au coefficient multiplicateur
$$CM_2 = 1 + \frac{30}{100} = 1{,}3.$$
Le coefficient multiplicateur global est le produit :
$$CM_{\text{global}} = CM_1 \times CM_2 = 1{,}1 \times 1{,}3 = 1{,}43.$$
Le taux d'évolution global est donc :
$$t_{\text{global}} = 1{,}43 - 1 = 0{,}43,$$
soit une hausse globale de $43\,\%$ (et non de $10 + 30 = 40\,\%$ : le terme croisé $0{,}1 \times 0{,}3 = 0{,}03$ s'ajoute).`,
          skills: ["Évolutions successives", "Coefficient multiplicateur", "Taux global"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer le taux d'évolution annuel moyen de la grandeur $A$, arrondi à $0{,}01\,\%$ près.`,
          answer: { type: "numeric", value: 19.58, tolerance: 0.005 },
          points: 1.5,
          solution: r`Le coefficient multiplicateur global de $A$ sur deux ans est $CM_{\text{global}} = 1{,}43$. Le coefficient annuel moyen $c_A$ est l'unique nombre positif tel que :
$$c_A^2 = 1{,}43, \qquad\text{donc}\qquad c_A = \sqrt{1{,}43}.$$
Encadrons $\sqrt{1{,}43}$ sans calculatrice :
$$1{,}195^2 = 1{,}428\,025 < 1{,}43 \qquad\text{et}\qquad 1{,}196^2 = 1{,}430\,416 > 1{,}43,$$
donc $1{,}195 < \sqrt{1{,}43} < 1{,}196$. De même, $1{,}1958^2 = 1{,}429\,938 < 1{,}43$ et $1{,}1959^2 = 1{,}430\,177 > 1{,}43$, donc $\sqrt{1{,}43} \approx 1{,}1958$.

Le taux annuel moyen de $A$ vaut donc
$$t_A = \sqrt{1{,}43} - 1 \approx 0{,}1958 = 19{,}58\,\% \quad (\text{à } 0{,}01\,\%\text{ près}).$$
Remarquons que $19{,}58\,\%$ est strictement inférieur à la moyenne arithmétique des taux $\frac{10+30}{2} = 20\,\%$ : le taux moyen est une moyenne géométrique, pas une moyenne usuelle.`,
          skills: ["Taux d'évolution moyen", "Racine carrée", "Encadrement", "Arrondi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer le taux d'évolution annuel moyen de la grandeur $B$, arrondi à $0{,}01\,\%$ près.`,
          answer: { type: "numeric", value: 17.47, tolerance: 0.005 },
          points: 1.25,
          solution: r`Pour la grandeur $B$, le coefficient multiplicateur global vaut :
$$CM_{\text{global}} = \left(1 + \frac{20}{100}\right)\left(1 + \frac{15}{100}\right) = 1{,}2 \times 1{,}15 = 1{,}38,$$
soit une hausse globale de $38\,\%$. Son coefficient annuel moyen $c_B$ vérifie $c_B^2 = 1{,}38$, donc $c_B = \sqrt{1{,}38}$.

Encadrons : $1{,}174^2 = 1{,}378\,276 < 1{,}38$ et $1{,}175^2 = 1{,}380\,625 > 1{,}38$, donc $1{,}174 < \sqrt{1{,}38} < 1{,}175$. Plus finement, $1{,}1747^2 = 1{,}379\,920 < 1{,}38$ et $1{,}1748^2 = 1{,}380\,155 > 1{,}38$, donc $\sqrt{1{,}38} \approx 1{,}174\,73$.

Le taux annuel moyen de $B$ est donc :
$$t_B = \sqrt{1{,}38} - 1 \approx 0{,}1747 = 17{,}47\,\% \quad (\text{à } 0{,}01\,\%\text{ près}).$$
Bien que $A$ ait un taux global plus élevé que $B$ ($43\,\%$ contre $38\,\%$), l'écart entre leurs taux moyens ($19{,}58\,\%$ contre $17{,}47\,\%$) est plus modéré, car les évolutions de $A$ sont plus « inégales » ($10\,\%$ puis $30\,\%$) que celles de $B$ ($20\,\%$ puis $15\,\%$).`,
          skills: ["Taux d'évolution moyen", "Encadrement", "Comparaison"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour aller plus loin. Une grandeur a baissé de $x\,\%$ la première année (avec $0 < x < 100$), puis a augmenté de $y\,\%$ la deuxième année. Son taux d'évolution annuel moyen sur ces deux années est de $20\,\%$. Exprimer $y$ en fonction de $x$.`,
          answer: { type: "expression", expected: "100*(44+x)/(100-x)", variable: "x" },
          points: 1.5,
          solution: r`Un taux annuel moyen de $20\,\%$ signifie que le coefficient multiplicateur annuel moyen vaut
$$c = 1 + \frac{20}{100} = 1{,}2.$$
Sur deux ans, le coefficient multiplicateur global vaut donc :
$$CM_{\text{global}} = c^2 = 1{,}2^2 = 1{,}44.$$
Or, d'après les évolutions successives, ce coefficient global s'écrit aussi :
$$\left(1 - \frac{x}{100}\right)\left(1 + \frac{y}{100}\right) = 1{,}44.$$
Comme $0 < x < 100$, le nombre $1 - \frac{x}{100} = \frac{100 - x}{100}$ est strictement positif ; on peut donc diviser par lui :
$$1 + \frac{y}{100} = \frac{1{,}44}{1 - \frac{x}{100}} = \frac{1{,}44 \times 100}{100 - x} = \frac{144}{100 - x}.$$
On en déduit :
$$\frac{y}{100} = \frac{144}{100 - x} - 1 = \frac{144 - (100 - x)}{100 - x} = \frac{44 + x}{100 - x},$$
puis
$$y = \frac{100(44 + x)}{100 - x} = \frac{100(44+x)}{100-x}.$$
Ainsi $y = \dfrac{4\,400 + 100x}{100 - x}$.

Vérification : si $x = 20$, alors $y = \frac{100 \times 64}{80} = 80$. On a bien $0{,}8 \times 1{,}8 = 1{,}44$, donc un taux moyen de $20\,\%$. Cet exemple montre qu'une baisse suivie d'une hausse peut très bien donner un taux moyen positif : ici, la baisse de $20\,\%$ est compensée par une hausse de $80\,\%$.`,
          skills: ["Taux d'évolution moyen", "Équation", "Expression littérale", "Pour aller plus loin"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Dilution d'une solution sucrée",
      statement: r`Un récipient contient $20$ cL d'une solution sucrée dont la concentration en sucre est de $30\,\%$ (cela signifie que $30\,\%$ du volume total est constitué de sucre dissous). On ajoute à cette solution $x$ centilitres d'eau pure, c'est-à-dire d'une solution contenant $0\,\%$ de sucre.

On admet que les volumes s'additionnent et que le sucre est réparti de façon homogène dans le mélange obtenu.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Quelle quantité d'eau pure faut-il ajouter pour obtenir une solution contenant exactement $12\,\%$ de sucre ?`,
          answer: { type: "numeric", value: 30, tolerance: 0 },
          points: 1.5,
          solution: r`La solution initiale a un volume de $20$ cL et contient $30\,\%$ de sucre, soit un volume de sucre :
$$20 \times \frac{30}{100} = 6 \text{ cL}.$$
Après ajout de $x$ cL d'eau pure, le volume total du mélange est $20 + x$ cL, tandis que le volume de sucre reste égal à $6$ cL (l'eau pure n'apporte pas de sucre). La concentration en sucre du mélange est donc :
$$\frac{6}{20 + x}.$$
On veut que cette concentration soit égale à $12\,\%$, soit $0{,}12$. On résout donc :
$$\frac{6}{20 + x} = 0{,}12 \iff 6 = 0{,}12(20 + x) \iff 6 = 2{,}4 + 0{,}12x.$$
Ainsi,
$$0{,}12x = 6 - 2{,}4 = 3{,}6, \qquad\text{donc}\qquad x = \frac{3{,}6}{0{,}12} = 30.$$
Il faut ajouter $30$ cL d'eau pure.

Vérification : le mélange a alors un volume de $20 + 30 = 50$ cL et contient toujours $6$ cL de sucre, soit $\frac{6}{50} = 0{,}12 = 12\,\%$.`,
          skills: ["Proportion", "Équation", "Concentration"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Exprimer, en fonction de $x$, le pourcentage de sucre dans le mélange obtenu après ajout de $x$ centilitres d'eau pure.`,
          answer: { type: "expression", expected: "600/(20+x)", variable: "x" },
          points: 1.5,
          solution: r`Comme à la question précédente, le volume de sucre reste égal à $6$ cL et le volume total du mélange vaut $20 + x$ cL. La proportion (ou concentration) de sucre dans le mélange est donc :
$$\frac{6}{20 + x}.$$
Pour l'exprimer en pourcentage, on multiplie par $100$ :
$$100 \times \frac{6}{20 + x} = \frac{600}{20 + x}.$$
Le pourcentage de sucre dans le mélange est donc $\dfrac{600}{20 + x}\,\%$.

Vérification : pour $x = 0$, on retrouve $\frac{600}{20} = 30\,\%$, la concentration initiale. Pour $x = 30$, on obtient $\frac{600}{50} = 12\,\%$, ce qui correspond à la question précédente. On vérifie aussi que ce pourcentage diminue lorsque $x$ augmente, ce qui est conforme à l'idée de dilution.`,
          skills: ["Expression littérale", "Proportion", "Concentration"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Pour quelles valeurs de $x$ (en centilitres) la solution obtenue contient-elle moins de $5\,\%$ de sucre ?`,
          options: [
            r`$x > 100$`,
            r`$x < 100$`,
            r`$x > 120$`,
            r`$0 \leqslant x < 100$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`D'après la question précédente, le pourcentage de sucre dans le mélange est $\dfrac{600}{20 + x}$. On cherche les valeurs de $x \geqslant 0$ telles que :
$$\frac{600}{20 + x} < 5.$$
Comme $x \geqslant 0$, le dénominateur $20 + x$ est strictement positif : on peut multiplier les deux membres par $20 + x$ sans changer le sens de l'inégalité :
$$600 < 5(20 + x) \iff 600 < 100 + 5x \iff 500 < 5x \iff x > 100.$$
Il faut donc ajouter strictement plus de $100$ cL d'eau pure pour que la solution contienne moins de $5\,\%$ de sucre.

Vérifions : pour $x = 100$, la concentration vaut $\frac{600}{120} = 5\,\%$ exactement ; pour $x = 120$, elle vaut $\frac{600}{140} \approx 4{,}29\,\% < 5\,\%$ ; pour $x = 100{,}1$, elle est déjà strictement inférieure à $5\,\%$. La condition est donc bien $x > 100$, ce qui correspond à la première proposition.`,
          skills: ["Inéquation", "Proportion", "Dilution"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Changement de base d'un indice",
      statement: r`On suit l'évolution du prix d'un article à l'aide d'un indice base $100$ en 2020. Les valeurs de cet indice sont les suivantes :

- année 2020 : $100$ ;
- année 2022 : $110$ ;
- année 2024 : $125$.

On souhaite changer de base et prendre l'année 2024 comme nouvelle année de référence (indice $100$ en 2024). On rappelle que pour un indice $I_{\text{ancien}}$, le nouvel indice est obtenu en divisant par l'indice de la nouvelle base puis en multipliant par $100$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Calculer le nouvel indice de l'année 2020, dans la base $100$ en 2024.`,
          answer: { type: "numeric", value: 80, tolerance: 0 },
          points: 1.5,
          solution: r`Dans l'ancienne base, l'indice de 2020 vaut $100$ et celui de 2024 vaut $125$. Pour exprimer l'indice de 2020 dans la nouvelle base (où 2024 a pour indice $100$), on calcule :
$$I_{2020}^{\text{nouveau}} = \frac{I_{2020}^{\text{ancien}}}{I_{2024}^{\text{ancien}}} \times 100 = \frac{100}{125} \times 100 = 0{,}8 \times 100 = 80.$$
Le nouvel indice de 2020 est donc $80$.

Interprétation : cela signifie que le prix de 2020 représentait $80\,\%$ du prix de 2024, autrement dit que le prix a augmenté de $25\,\%$ entre 2020 et 2024, ce qui est cohérent avec le passage de l'indice $100$ à l'indice $125$.`,
          skills: ["Indice", "Changement de base", "Proportion"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Calculer le nouvel indice de l'année 2022, dans la base $100$ en 2024.`,
          answer: { type: "numeric", value: 88, tolerance: 0 },
          points: 1.5,
          solution: r`L'indice de 2022 dans l'ancienne base est $110$, et l'indice de 2024, nouvelle référence, est $125$. Le nouvel indice de 2022 vaut donc :
$$I_{2022}^{\text{nouveau}} = \frac{110}{125} \times 100 = 0{,}88 \times 100 = 88.$$
Le nouvel indice de 2022 est donc $88$.

On peut vérifier la cohérence de l'ensemble : dans la nouvelle base, les indices sont $80$ en 2020, $88$ en 2022 et $100$ en 2024. Ils sont bien croissants, comme les prix, et les rapports sont conservés : par exemple $\frac{88}{80} = 1{,}1$, ce qui correspond à la hausse de $10\,\%$ entre 2020 et 2022 (indice $110$ contre $100$ dans l'ancienne base).`,
          skills: ["Indice", "Changement de base", "Cohérence"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer le taux d'évolution du prix entre 2022 et 2024, exprimé en pourcentage et arrondi à $0{,}01\,\%$ près.`,
          options: [
            r`$13{,}64\,\%$`,
            r`$15\,\%$`,
            r`$13{,}33\,\%$`,
            r`$12{,}5\,\%$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Entre 2022 et 2024, le coefficient multiplicateur est le rapport des indices :
$$CM = \frac{I_{2024}}{I_{2022}} = \frac{125}{110} = \frac{25}{22} \approx 1{,}136\,36.$$
Le taux d'évolution vaut donc :
$$t = \frac{25}{22} - 1 = \frac{3}{22} \approx 0{,}136\,36,$$
soit une hausse d'environ $13{,}64\,\%$ (et non $15\,\%$ : la différence d'indice $125 - 110 = 15$ doit être rapportée à l'indice de départ $110$, et non à $100$).

Le calcul dans la nouvelle base donne le même résultat :
$$\frac{100}{88} - 1 = \frac{12}{88} = \frac{3}{22} \approx 0{,}136\,36.$$
Le taux d'évolution ne dépend pas de la base choisie. La bonne réponse est donc $13{,}64\,\%$.`,
          skills: ["Indice", "Taux d'évolution", "Changement de base"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Marge, remise et TVA",
      statement: r`Un commerçant achète un lot d'objets pour un prix hors taxes (HT) de $500$ €. Il fixe un prix de vente toutes taxes comprises (TTC) et souhaite qu'après avoir accordé une remise de $10\,\%$ sur ce prix TTC, sa marge soit égale à $20\,\%$ du prix d'achat HT.

On rappelle que :
- la marge est la différence entre le prix payé HT par le client et le prix d'achat HT ;
- le prix TTC est égal au prix HT multiplié par $1{,}20$ (TVA de $20\,\%$) ;
- une remise de $10\,\%$ correspond à un coefficient multiplicateur de $0{,}9$.`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Calculer le prix HT payé par le client après la remise, pour que la marge soit égale à $20\,\%$ du prix d'achat HT.`,
          answer: { type: "numeric", value: 600, tolerance: 0 },
          points: 1.5,
          solution: r`Le prix d'achat HT est de $500$ €. La marge souhaitée est égale à $20\,\%$ de ce prix d'achat, soit :
$$500 \times \frac{20}{100} = 500 \times 0{,}2 = 100\text{ €}.$$
La marge est la différence entre le prix payé HT par le client et le prix d'achat HT. Le prix payé HT doit donc être :
$$500 + 100 = 600\text{ €}.$$
Ainsi, après la remise, le client doit payer $600$ € HT.`,
          skills: ["Marge", "Pourcentage", "Prix HT"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`En admettant que le prix HT payé par le client après la remise est de $600$ €, calculer le prix TTC affiché par le commerçant avant la remise.`,
          answer: { type: "numeric", value: 800, tolerance: 0 },
          points: 1.5,
          solution: r`Le client paie $600$ € HT après la remise de $10\,\%$. Le prix TTC correspondant, TVA de $20\,\%$ comprise, est :
$$600 \times 1{,}2 = 720\text{ €}.$$
Ce prix de $720$ € TTC est le prix après remise, c'est-à-dire $90\,\%$ du prix TTC affiché. Si l'on note $P$ le prix TTC affiché, on a donc :
$$P \times 0{,}9 = 720, \qquad\text{donc}\qquad P = \frac{720}{0{,}9} = 800.$$
Le prix TTC affiché doit donc être de $800$ €.

Vérification complète : le client paie $800 \times 0{,}9 = 720$ € TTC, soit $\frac{720}{1{,}2} = 600$ € HT ; la marge vaut $600 - 500 = 100$ €, soit $\frac{100}{500} = 20\,\%$ du prix d'achat. Toutes les conditions sont respectées.`,
          skills: ["TVA", "Remise", "Équation", "Évolution réciproque"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Le commerçant se rend compte que le prix d'achat HT a en réalité augmenté de $8\,\%$. Pour conserver une marge égale à $20\,\%$ du nouveau prix d'achat HT, quel doit être le nouveau prix TTC affiché ?`,
          answer: { type: "numeric", value: 864, tolerance: 0 },
          points: 1.5,
          solution: r`Le nouveau prix d'achat HT est :
$$500 \times 1{,}08 = 540\text{ €}.$$
La marge souhaitée, égale à $20\,\%$ du nouveau prix d'achat, vaut :
$$540 \times 0{,}2 = 108\text{ €}.$$
Le client devrait donc payer après remise :
$$540 + 108 = 648\text{ € HT},$$
soit, TVA de $20\,\%$ comprise :
$$648 \times 1{,}2 = 777{,}60\text{ € TTC}.$$
Enfin, comme ce montant représente $90\,\%$ du prix TTC affiché, le nouveau prix TTC affiché est :
$$\frac{777{,}60}{0{,}9} = 864\text{ €}.$$

Vérification : $864 \times 0{,}9 = 777{,}60$ € TTC, soit $\frac{777{,}60}{1{,}2} = 648$ € HT ; la marge vaut $648 - 540 = 108$ €, et $\frac{108}{540} = 0{,}2 = 20\,\%$. Le nouveau prix TTC affiché est donc de $864$ €.

Remarque : le prix d'achat, le prix payé HT, la marge et le prix TTC sont tous multipliés par $1{,}08$ ; le prix affiché passe ainsi de $800$ € à $800 \times 1{,}08 = 864$ €, ce qui est cohérent.`,
          skills: ["Évolutions successives", "Marge", "TVA", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
