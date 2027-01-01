import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Statistiques n°2.
 * Exercice guidé : tableau croisé et profils (6,5 pts) ; exercice classique :
 * moyenne, variance et ajout d'une valeur (6,5 pts) ; problème : salaires,
 * médiane, dispersion et augmentation uniforme (7 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-2nde-statistiques-2",
  levelId: "seconde",
  chapterId: "2nde-statistiques",
  title: "Devoir type LLG / Henry-IV — Statistiques (2de) n°2",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : tableau croisé d'effectifs et profils, calcul de moyenne et de variance après ajout d'une valeur, problème sur les salaires et effet d'une augmentation uniforme. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Tableau croisé",
    "Profils",
    "Variance",
    "Écart type",
    "Médiane",
    "Quartiles",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Tableau croisé et comparaison de sous-populations",
      statement: r`Un lycée compte $250$ élèves. Une enquête a recensé deux activités culturelles pratiquées par ces élèves : le théâtre et la pratique d'un instrument de musique. Les résultats sont rassemblés dans le tableau croisé d'effectifs suivant :

| | Joue d'un instrument | Ne joue d'aucun instrument | Total |
|:---|---:|---:|---:|
| **Fait du théâtre** | $30$ | $50$ | $80$ |
| **Ne fait pas de théâtre** | $70$ | $100$ | $170$ |
| **Total** | $100$ | $150$ | $250$ |

On rappelle que la proportion d'une sous-population $A$ parmi une sous-population $B$ est le quotient de l'effectif de $A\cap B$ par l'effectif de $B$. Lorsqu'on compare deux sous-populations, on compare les proportions calculées dans chacune d'elles.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la proportion d'élèves qui font du théâtre parmi les élèves qui jouent d'un instrument. On donnera le résultat en pourcentage.`,
          answer: { type: "numeric", value: 30, tolerance: 0 },
          points: 1.5,
          solution: r`La sous-population de référence est l'ensemble des élèves qui jouent d'un instrument. D'après le tableau, ils sont
$$30+70=100.$$
Parmi eux, $30$ font aussi du théâtre.

La proportion cherchée vaut donc
$$p_1=\dfrac{30}{100}=0{,}30=30\,\%.$$
Ainsi, $30\,\%$ des élèves qui jouent d'un instrument font également du théâtre : c'est le profil de la sous-population des musiciens.`,
          skills: ["Tableau croisé", "Proportion", "Sous-population", "Profil"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la proportion d'élèves qui jouent d'un instrument parmi les élèves qui font du théâtre. On donnera le résultat en pourcentage.`,
          answer: { type: "numeric", value: 37.5, tolerance: 0 },
          points: 1.5,
          solution: r`Cette fois, la sous-population de référence est l'ensemble des élèves qui font du théâtre. Le total de la ligne « Fait du théâtre » donne
$$30+50=80 \text{ élèves}.$$
Parmi ces $80$ élèves, ceux qui jouent d'un instrument sont au nombre de $30$. La proportion cherchée est donc
$$p_2=\dfrac{30}{80}=\dfrac{3}{8}=0{,}375=37{,}5\,\%.$$
Ainsi, $37{,}5\,\%$ des élèves qui font du théâtre jouent d'un instrument.

Remarquons que $p_1=30\,\%$ et $p_2=37{,}5\,\%$ diffèrent : l'ordre de la question change le résultat, car les sous-populations de référence n'ont pas le même effectif ($100$ musiciens contre $80$ comédiens).`,
          skills: ["Tableau croisé", "Proportion", "Sous-population", "Profil"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Cocher les affirmations qui sont vraies.`,
          options: [
            r`Parmi les élèves qui ne jouent d'aucun instrument, environ un tiers font du théâtre.`,
            r`La proportion de musiciens est plus grande chez les élèves qui font du théâtre que chez ceux qui n'en font pas.`,
            r`Les musiciens représentent $40\,\%$ de l'effectif total du lycée.`,
            r`Parmi les élèves qui font du théâtre, $37{,}5\,\%$ jouent d'un instrument.`,
            r`Les variables « faire du théâtre » et « jouer d'un instrument » sont indépendantes.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`- Affirmation 1 (vraie) : parmi les $150$ élèves qui ne jouent d'aucun instrument, $50$ font du théâtre, soit $\dfrac{50}{150}=\dfrac{1}{3}\approx 33{,}3\,\%$.
- Affirmation 2 (fausse) : la proportion de musiciens vaut $\dfrac{30}{80}=37{,}5\,\%$ chez les comédiens contre $\dfrac{70}{170}\approx 41{,}18\,\%$ chez les non-comédiens ; elle est donc plus faible chez les comédiens.
- Affirmation 3 (vraie) : $\dfrac{100}{250}=40\,\%$ des élèves jouent d'un instrument.
- Affirmation 4 (vraie) : c'est le résultat de la question 2.
- Affirmation 5 (fausse) : les profils diffèrent ($37{,}5\,\%$ contre environ $41{,}18\,\%$), donc les variables ne sont pas indépendantes.

Les affirmations 1, 3 et 4 sont donc vraies.`,
          skills: ["Tableau croisé", "Profils", "Indépendance", "Comparaison de proportions"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les élèves qui ne font pas de théâtre, quelle est la proportion de musiciens ? On donnera le résultat en pourcentage arrondi à $0{,}1\,\%$ près.`,
          answer: { type: "numeric", value: 41.2, tolerance: 0.05 },
          points: 1.5,
          solution: r`La sous-population de référence est l'ensemble des élèves qui ne font pas de théâtre, soit
$$70+100=170 \text{ élèves}.$$
Parmi eux, $70$ jouent d'un instrument. La proportion exacte est donc
$$p=\dfrac{70}{170}=\dfrac{7}{17}.$$
Calculons la valeur décimale : $7\div 17\approx 0{,}4117647\ldots$, soit environ $41{,}176\,\%$. Arrondi à $0{,}1\,\%$ près, on obtient
$$p\approx 41{,}2\,\%.$$
Ainsi, environ $41{,}2\,\%$ des élèves qui ne font pas de théâtre jouent d'un instrument, contre $37{,}5\,\%$ chez les comédiens : les deux activités ne sont pas indépendantes, même si le lien reste modéré.`,
          skills: ["Tableau croisé", "Proportion", "Arrondi", "Comparaison de profils"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Ajout d'une valeur : moyenne et variance",
      statement: r`Une classe de $15$ élèves a obtenu une moyenne de $11$ à un devoir, avec une variance de $9$ (l'écart type vaut donc $3$). Un seizième élève, absent lors du devoir, passe l'épreuve de rattrapage et obtient la note de $15$. On ajoute sa note à la série des $15$ notes initiales pour former une nouvelle série de $16$ notes. On rappelle que la variance se calcule par $V=\dfrac{1}{N}\sum (x_i-\bar{x})^2$ et qu'on note $\sum x_i$ la somme des valeurs d'une série.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la moyenne de la nouvelle série de $16$ notes.`,
          answer: { type: "numeric", value: 11.25, tolerance: 0 },
          points: 1.5,
          solution: r`La somme des $15$ notes initiales vaut $15\times 11=165$. En ajoutant la note $15$, la somme des $16$ notes devient $165+15=180$, donc
$$\bar{x}'=\dfrac{180}{16}=\dfrac{45}{4}=11{,}25.$$
La moyenne de la nouvelle série est $11{,}25$, bien située entre l'ancienne moyenne $11$ et la note ajoutée $15$.`,
          skills: ["Moyenne", "Somme des valeurs", "Ajout d'une valeur"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance de la nouvelle série de $16$ notes.`,
          answer: { type: "numeric", value: 9.375, tolerance: 0 },
          points: 2,
          solution: r`On connaît la variance initiale $V=9$ pour $15$ notes de moyenne $11$. Donc la somme des carrés des écarts à la moyenne initiale vaut
$$\sum_{i=1}^{15}(x_i-11)^2=15\times V=15\times 9=135.$$
Pour la nouvelle série, la moyenne est $\bar{x}'=11{,}25$, et il faut calculer
$$\sum_{i=1}^{16}(x_i-\bar{x}')^2=\sum_{i=1}^{15}(x_i-11{,}25)^2+(15-11{,}25)^2.$$
Écrivons $x_i-11{,}25=(x_i-11)-0{,}25$. En développant le carré :
$$(x_i-11{,}25)^2=(x_i-11)^2-0{,}5(x_i-11)+0{,}0625.$$
En sommant sur les $15$ premières notes :
$$\sum_{i=1}^{15}(x_i-11{,}25)^2=135-0{,}5\underbrace{\sum_{i=1}^{15}(x_i-11)}_{=0}+15\times 0{,}0625=135+0{,}9375=135{,}9375.$$
La $16^{\text{e}}$ note contribue pour
$$(15-11{,}25)^2=(3{,}75)^2=14{,}0625.$$
La somme totale des carrés des écarts vaut donc
$$135{,}9375+14{,}0625=150.$$
La variance de la nouvelle série est la moyenne de ces $16$ carrés des écarts :
$$V'=\dfrac{150}{16}=\dfrac{75}{8}=9{,}375.$$
Ainsi, la variance de la nouvelle série vaut $9{,}375$. Vérification par la formule $V'=\dfrac{1}{16}\sum x_i^2-(\bar{x}')^2$ : $\sum x_i^2=15(9+11^2)+15^2=2175$ et $\dfrac{2175}{16}-11{,}25^2=9{,}375$.`,
          skills: ["Variance", "Écarts à la moyenne", "Développement", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Que peut-on dire de l'écart type de la nouvelle série par rapport à l'ancien écart type, qui valait $3$ ?`,
          options: [
            r`Il diminue car on ajoute une note supérieure à la moyenne.`,
            r`Il augmente : il passe d'environ $3$ à environ $3{,}06$.`,
            r`Il reste égal à $3$.`,
            r`Il double.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`D'après la question 2, $V'=9{,}375$, donc
$$\sigma'=\sqrt{9{,}375}\approx 3{,}0619>3=\sigma.$$
L'écart type a augmenté, mais de façon modérée.

- Proposition 1 (fausse) : l'écart type augmente et non diminue.
- Proposition 2 (vraie) : $\sigma'\approx 3{,}06$, contre $3$ auparavant.
- Proposition 3 (fausse) : $\sigma'=3$ équivaudrait à $V'=9$.
- Proposition 4 (fausse) : le double de $3$ serait $6$, très loin de $3{,}06$.

La bonne réponse est la deuxième proposition.`,
          skills: ["Écart type", "Variance", "Interprétation", "Comparaison"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Plus généralement, une série de $n$ valeurs a pour moyenne $\bar{x}$ et pour écart type $\sigma>0$. On ajoute à cette série une $(n+1)^{\text{e}}$ valeur égale à $\bar{x}$. Cocher les propositions vraies.`,
          options: [
            r`La nouvelle moyenne est inchangée et vaut toujours $\bar{x}$.`,
            r`Le nouvel écart type est inchangé et vaut toujours $\sigma$.`,
            r`La nouvelle variance vaut $\dfrac{n}{n+1}\sigma^2$.`,
            r`La nouvelle variance est strictement supérieure à $\sigma^2$.`,
            r`La somme des $n$ valeurs initiales vaut $n\bar{x}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`Notons $x_1,\ldots,x_n$ les valeurs initiales et ajoutons $x_{n+1}=\bar{x}$. On sait que $\sum_{i=1}^n x_i=n\bar{x}$ (proposition 5, vraie).

Calculons la nouvelle moyenne :
$$\bar{x}'=\dfrac{\sum_{i=1}^n x_i+x_{n+1}}{n+1}=\dfrac{n\bar{x}+\bar{x}}{n+1}=\dfrac{(n+1)\bar{x}}{n+1}=\bar{x}.$$
La moyenne est donc inchangée : proposition 1 vraie.

Calculons maintenant la somme des carrés des écarts à la nouvelle moyenne, qui est encore $\bar{x}$. Les $n$ premières valeurs contribuent pour
$$\sum_{i=1}^n(x_i-\bar{x})^2=n\sigma^2,$$
et la nouvelle valeur, égale à $\bar{x}$, contribue pour $(\bar{x}-\bar{x})^2=0$. La nouvelle variance vaut donc
$$V'=\dfrac{n\sigma^2+0}{n+1}=\dfrac{n}{n+1}\sigma^2.$$
Ainsi la proposition 3 est vraie. Comme $\dfrac{n}{n+1}<1$ et $\sigma^2>0$, on a $V'<\sigma^2$ : la proposition 4 est fausse. Enfin, le nouvel écart type vaut
$$\sigma'=\sqrt{\dfrac{n}{n+1}}\,\sigma<\sigma,$$
donc il diminue strictement (même si $\sigma>0$), et la proposition 2 est fausse.

Les propositions 1, 3 et 5 sont vraies : ajouter une valeur égale à la moyenne ne change pas la moyenne mais diminue la variance et l'écart type.`,
          skills: ["Variance", "Écart type", "Moyenne", "Propriétés", "Démonstration générale"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Salaires d'une entreprise : position, dispersion et augmentation",
      statement: r`Une petite entreprise emploie $25$ salariés. Les salaires mensuels, exprimés en centaines d'euros, sont donnés par le tableau d'effectifs suivant :

| Salaire (centaines d'euros) | $16$ | $18$ | $20$ | $24$ | $30$ | $60$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Effectif | $4$ | $6$ | $8$ | $4$ | $2$ | $1$ |

Le directeur de l'entreprise est l'unique salarié dont le salaire est de $60$ centaines d'euros. Toute affirmation devra être justifiée par un calcul ou par une propriété des indicateurs statistiques.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le salaire moyen de l'entreprise, en centaines d'euros (on donnera la valeur exacte sous forme de fraction).`,
          answer: { type: "numeric", value: 548 / 25 },
          points: 2,
          solution: r`La masse salariale totale, en centaines d'euros, vaut
$$16\times 4+18\times 6+20\times 8+24\times 4+30\times 2+60\times 1.$$
Calculons chaque terme :
$$16\times 4=64, \quad 18\times 6=108, \quad 20\times 8=160, \quad 24\times 4=96, \quad 30\times 2=60, \quad 60\times 1=60.$$
Leur somme est
$$64+108+160+96+60+60=548.$$
L'effectif total est $N=4+6+8+4+2+1=25$. Le salaire moyen vaut donc
$$\bar{x}=\dfrac{548}{25}=21{,}92.$$
Le salaire moyen est donc de $\dfrac{548}{25}=21{,}92$ centaines d'euros (environ $2\,192$ euros par mois), valeur tirée vers le haut par le salaire du directeur.`,
          skills: ["Moyenne pondérée", "Tableau d'effectifs", "Valeur exacte"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le salaire médian de l'entreprise, en centaines d'euros.`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 1.5,
          solution: r`L'effectif total est $N=25$, qui est impair. La médiane est donc la valeur de rang $\dfrac{N+1}{2}=\dfrac{26}{2}=13$ dans la série ordonnée.

Les effectifs cumulés croissants sont $4$, $10$, $18$, $22$, $24$ et $25$. Le rang $13$ se situe entre les rangs $11$ et $18$, qui correspondent au salaire $20$ : la $13^{\text{e}}$ valeur est donc $20$, et
$$M_e=20 \text{ centaines d'euros}.$$
Le salaire médian ($20$) est très inférieur au salaire moyen ($21{,}92$) : la distribution est fortement étirée à droite par le salaire du directeur. Pour décrire le salaire « typique », la médiane est ici plus pertinente que la moyenne.`,
          skills: ["Médiane", "Effectifs cumulés", "Effectif impair", "Interprétation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'écart interquartile de la série des salaires, en centaines d'euros.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`On reprend les effectifs cumulés croissants : $4$, $10$, $18$, $22$, $24$, $25$.

Pour le premier quartile $Q_1$, on calcule $N/4=25/4=6{,}25$. Le plus petit rang supérieur ou égal à $6{,}25$ est le rang $7$. Or l'effectif cumulé vaut $4$ à la fin du salaire $16$ et $10$ à la fin du salaire $18$ : la $7^{\text{e}}$ valeur est donc $18$. Ainsi $Q_1=18$.

Pour le troisième quartile $Q_3$, on calcule $3N/4=3\times 25/4=18{,}75$. Le plus petit rang supérieur ou égal à $18{,}75$ est le rang $19$. L'effectif cumulé vaut $18$ à la fin du salaire $20$ et $22$ à la fin du salaire $24$ : la $19^{\text{e}}$ valeur est donc $24$. Ainsi $Q_3=24$.

L'écart interquartile vaut
$$Q_3-Q_1=24-18=6.$$
L'écart interquartile est donc de $6$ centaines d'euros : il mesure la dispersion de la « moitié centrale » des salaires, contrairement à l'étendue ($60-16=44$), fortement influencée par le salaire du directeur.`,
          skills: ["Quartiles", "Écart interquartile", "Effectifs cumulés", "Dispersion", "Robustesse"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`La direction décide d'augmenter chaque salaire de $2$ centaines d'euros. Cocher les affirmations qui sont vraies après cette augmentation.`,
          options: [
            r`Le salaire moyen augmente de $2$ centaines d'euros.`,
            r`Le salaire médian augmente de $2$ centaines d'euros.`,
            r`L'écart type augmente de $2$ centaines d'euros.`,
            r`L'écart interquartile augmente de $2$ centaines d'euros.`,
            r`L'étendue augmente de $2$ centaines d'euros.`,
          ],
          answer: { type: "multi", correct: [0, 1] },
          points: 2,
          solution: r`L'augmentation consiste à transformer chaque salaire $x$ en $x'=x+2$. Il s'agit d'une transformation affine de la forme $x\mapsto ax+b$ avec $a=1$ et $b=2$. Rappelons les effets d'une telle transformation :
- la moyenne devient $\bar{x}'=a\bar{x}+b=\bar{x}+2$ : elle augmente de $2$ ;
- la médiane et les quartiles deviennent $Q'=Q+2$ (ou $M_e+2$), car l'ordre des valeurs est conservé et chaque valeur se décale de $2$ ;
- l'écart type devient $\sigma'=|a|\sigma=\sigma$, car les écarts à la moyenne $x_i-\bar{x}$ sont inchangés : $(x_i+2)-(\bar{x}+2)=x_i-\bar{x}$ ;
- l'écart interquartile devient $(Q_3+2)-(Q_1+2)=Q_3-Q_1$ : il est inchangé ;
- l'étendue devient $(x_{\max}+2)-(x_{\min}+2)=x_{\max}-x_{\min}$ : elle est inchangée.

Vérifions les propositions :
- Proposition 1 (vraie) : le salaire moyen passe de $21{,}92$ à $23{,}92$ centaines d'euros.
- Proposition 2 (vraie) : le salaire médian passe de $20$ à $22$ centaines d'euros.
- Proposition 3 (fausse) : l'écart type est inchangé (les écarts à la moyenne ne changent pas).
- Proposition 4 (fausse) : l'écart interquartile reste égal à $6$.
- Proposition 5 (fausse) : l'étendue reste égale à $44$.

Les propositions 1 et 2 sont donc vraies : ajouter une même constante translate les indicateurs de position mais ne modifie pas ceux de dispersion.`,
          skills: ["Transformation affine", "Moyenne", "Médiane", "Écart type", "Écart interquartile", "Étendue"],
        },
      ],
    },
  ],
};

export default exam;
