import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Statistiques n°5.
 * Défi grand lycée : série avec paramètre et égalité moyenne-médiane (5 pts) ;
 * variance après ajout d'une valeur (5 pts) ; série en classes d'amplitudes
 * différentes et interprétation (5 pts) ; tableau croisé à reconstruire et
 * indépendance (5 pts). Quatorze questions.
 */
const exam: Exam = {
  id: "llg-2nde-statistiques-5",
  levelId: "seconde",
  chapterId: "2nde-statistiques",
  title: "Devoir type LLG / Henry-IV — Statistiques (2de) n°5",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et quatorze questions, type grands lycées (LLG, Henry-IV) : série avec paramètre, variance après ajout d'une valeur, classes d'amplitudes différentes, tableau croisé à reconstruire et indépendance. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Médiane",
    "Moyenne",
    "Variance",
    "Séries en classes",
    "Tableau croisé",
    "Indépendance",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Une série avec paramètre : moyenne contre médiane",
      statement: r`On considère la série statistique ordonnée suivante, formée de neuf nombres réels :
$$4\,;\,5\,;\,7\,;\,8\,;\,9\,;\,10\,;\,11\,;\,12\,;\,x,$$
où $x$ est un réel tel que $x\geqslant 12$ : la série est ainsi ordonnée pour tout $x\geqslant 12$. On rappelle que la médiane d'une série de $9$ valeurs ordonnées est sa $5^{\text{e}}$ valeur.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour $x=12$, déterminer la médiane de la série.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $x=12$, la série ordonnée est
$$4\,;\,5\,;\,7\,;\,8\,;\,9\,;\,10\,;\,11\,;\,12\,;\,12.$$
Elle comporte $9$ valeurs. La médiane, qui partage la série en deux groupes de $4$ valeurs, est donc la $5^{\text{e}}$ valeur : en comptant dans la liste ordonnée, $4$, $5$, $7$, $8$, puis $9$. Ainsi
$$M_e=9.$$
On vérifie qu'au moins $5$ valeurs sont inférieures ou égales à $9$ ($4,5,7,8,9$) et au moins $5$ sont supérieures ou égales à $9$ ($9,10,11,12,12$).`,
          skills: ["Médiane", "Série ordonnée", "Effectif impair", "Définition"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la valeur du réel $x$ (avec $x\geqslant 12$) pour que la moyenne de la série soit égale à sa médiane.`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 1.75,
          solution: r`Pour tout $x\geqslant 12$, les quatre premières valeurs de la série ordonnée sont $4,5,7,8$ et la $5^{\text{e}}$ valeur est toujours $9$, indépendamment de $x$. Ainsi
$$M_e=9 \qquad \text{pour tout } x\geqslant 12.$$
La somme des huit valeurs fixes vaut
$$4+5+7+8+9+10+11+12=66,$$
donc la somme des neuf valeurs est $66+x$ et la moyenne vaut $\bar{x}=\dfrac{66+x}{9}$. La condition $\bar{x}=M_e$ s'écrit
$$\dfrac{66+x}{9}=9 \iff 66+x=81 \iff x=15.$$
La valeur $x=15$ vérifie bien $x\geqslant 12$ ; la série obtenue a pour somme $81$, donc pour moyenne $81/9=9$, et pour médiane la $5^{\text{e}}$ valeur $9$. La valeur cherchée est donc $x=15$.`,
          skills: ["Médiane", "Moyenne", "Mise en équation", "Paramètre"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour aller plus loin. Déterminer l'ensemble des réels $x\geqslant 12$ tels que la moyenne de la série soit supérieure ou égale à sa médiane.`,
          options: [
            r`$\left[15\,;\,+\infty\right[$`,
            r`$\left]15\,;\,+\infty\right[$`,
            r`$\left]-\infty\,;\,15\right]$`,
            r`$\left[12\,;\,15\right]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Pour tout $x\geqslant 12$, $M_e=9$ et $\bar{x}=\dfrac{66+x}{9}$. La condition $\bar{x}\geqslant M_e$ s'écrit
$$\dfrac{66+x}{9}\geqslant 9 \iff 66+x\geqslant 81 \iff x\geqslant 15.$$
L'ensemble des réels $x\geqslant 12$ vérifiant cette condition est donc
$$S=\left[15\,;\,+\infty\right[.$$
L'intervalle est fermé en $15$ car $x=15$ donne l'égalité $\bar{x}=M_e=9$.

Les autres propositions sont incorrectes : $\left]15\,;\,+\infty\right[$ exclut à tort $x=15$ ; $\left]-\infty\,;\,15\right]$ contient des valeurs inférieures à $12$, hors du domaine considéré ; $\left[12\,;\,15\right]$ correspond au contraire à $\bar{x}\leqslant M_e$. La bonne réponse est donc $\left[15\,;\,+\infty\right[$.`,
          skills: ["Inéquation", "Médiane", "Moyenne", "Paramètre", "Intervalle", "Cas limites"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Ajout d'une valeur : calcul de la nouvelle variance",
      statement: r`Une série statistique comporte $9$ valeurs. Sa moyenne vaut $12$ et son écart type vaut $3$. On ajoute à cette série une dixième valeur égale à $22$. On note $\bar{x}'$ la moyenne et $V'$ la variance de la nouvelle série de $10$ valeurs.

On rappelle que la variance d'une série de $N$ valeurs de moyenne $\bar{x}$ est $V=\dfrac{1}{N}\sum (x_i-\bar{x})^2$, et que $\sum (x_i-\bar{x})=0$ pour toute série de moyenne $\bar{x}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la moyenne $\bar{x}'$ de la nouvelle série de $10$ valeurs.`,
          answer: { type: "numeric", value: 13, tolerance: 0 },
          points: 1.5,
          solution: r`La somme des $9$ valeurs initiales vaut $9\times 12=108$. En ajoutant la dixième valeur $22$, la somme des $10$ valeurs devient $108+22=130$, donc
$$\bar{x}'=\dfrac{130}{10}=13.$$
La moyenne de la nouvelle série est $13$. On vérifie la cohérence : $12+\dfrac{22-12}{10}=12+1=13$.`,
          skills: ["Moyenne", "Somme des valeurs", "Ajout d'une valeur"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance $V'$ de la nouvelle série de $10$ valeurs.`,
          answer: { type: "numeric", value: 17.1 },
          points: 1.75,
          solution: r`L'écart type initial vaut $3$, donc la variance initiale vaut $V=3^2=9$ et
$$\sum_{i=1}^{9}(x_i-12)^2=9\times V=81.$$
Pour la nouvelle série, de moyenne $\bar{x}'=13$,
$$V'=\dfrac{1}{10}\left[\sum_{i=1}^{9}(x_i-13)^2+(22-13)^2\right].$$
Or $x_i-13=(x_i-12)-1$, donc
$$(x_i-13)^2=(x_i-12)^2-2(x_i-12)+1.$$
En sommant sur les $9$ valeurs initiales et en utilisant $\sum_{i=1}^{9}(x_i-12)=0$ :
$$\sum_{i=1}^{9}(x_i-13)^2=81-2\times 0+9\times 1=90.$$
La dixième valeur contribue pour $(22-13)^2=81$, donc la somme totale des carrés des écarts à la nouvelle moyenne vaut $90+81=171$, et la variance de la nouvelle série est
$$V'=\dfrac{171}{10}=17{,}1.$$
La variance de la nouvelle série est donc $17{,}1$ : l'ajout d'une valeur très éloignée de la moyenne ($22$ contre $12$) augmente fortement la dispersion.`,
          skills: ["Variance", "Écart type", "Écarts à la moyenne", "Développement", "Ajout d'une valeur"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Que peut-on dire du nouvel écart type $\sigma'$ par rapport à l'ancien écart type $\sigma=3$ ?`,
          options: [
            r`Il diminue car on ajoute une valeur supérieure à la moyenne.`,
            r`Il augmente : il passe d'environ $3$ à environ $4{,}14$.`,
            r`Il reste égal à $3$.`,
            r`Il double exactement, passant de $3$ à $6$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`D'après la question 2, $V'=17{,}1$, donc
$$\sigma'=\sqrt{17{,}1}\approx 4{,}1352>3=\sigma.$$
L'écart type a donc augmenté, sans doubler (le double de $3$ serait $6$).

- Proposition 1 (fausse) : l'écart type augmente et non diminue.
- Proposition 2 (vraie) : $\sigma'\approx 4{,}14$, contre $3$ auparavant.
- Proposition 3 (fausse) : $\sigma'=3$ équivaudrait à $V'=9$.
- Proposition 4 (fausse) : $\sigma'=6$ équivaudrait à $V'=36$.

La bonne réponse est la deuxième proposition. Vérification : $4{,}13^2=17{,}0569<17{,}1<17{,}1396=4{,}14^2$, donc $4{,}13<\sigma'<4{,}14$.`,
          skills: ["Écart type", "Variance", "Comparaison", "Encadrement", "Arrondi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Série en classes d'amplitudes différentes",
      statement: r`Une enquête porte sur le temps de trajet quotidien (en minutes) de $80$ élèves d'un lycée. Les temps sont regroupés en classes dont les deux dernières ont une amplitude différente des trois premières :

| Temps de trajet (min) | $[0\,;\,10[$ | $[10\,;\,20[$ | $[20\,;\,30[$ | $[30\,;\,45[$ | $[45\,;\,60[$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Effectif | $8$ | $20$ | $24$ | $20$ | $8$ |

On estime la moyenne en remplaçant chaque classe par son centre. Pour la médiane et les quartiles, on utilise les effectifs cumulés croissants et l'interpolation linéaire à l'intérieur de la classe contenant le rang cherché.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Estimer la moyenne des temps de trajet, en remplaçant chaque classe par son centre.`,
          answer: { type: "numeric", value: 26.375, tolerance: 0 },
          points: 1.25,
          solution: r`Les centres de classes sont
$$5, \quad 15, \quad 25, \quad \dfrac{30+45}{2}=37{,}5, \quad \dfrac{45+60}{2}=52{,}5$$
(les deux dernières classes, d'amplitude $15$, ont pour centres $37{,}5$ et $52{,}5$, et non $35$ et $55$). La moyenne estimée vaut
$$\bar{x}\approx\dfrac{5\times 8+15\times 20+25\times 24+37{,}5\times 20+52{,}5\times 8}{80}=\dfrac{40+300+600+750+420}{80}=\dfrac{2110}{80}=26{,}375.$$
La moyenne estimée est donc $26{,}375$ minutes.`,
          skills: ["Série en classes", "Centres de classes", "Amplitudes différentes", "Moyenne pondérée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Estimer la médiane des temps de trajet.`,
          answer: { type: "numeric", value: 25, tolerance: 0 },
          points: 1.25,
          solution: r`Les effectifs cumulés croissants sont $8$, $28$, $52$, $72$ et $80$. La médiane correspond au rang $N/2=80/2=40$, situé dans la classe $[20\,;\,30[$ (effectif cumulé $28$ avant, $52$ après).

Interpolons linéairement dans cette classe d'amplitude $10$ minutes : il faut avancer de $40-28=12$ élèves sur les $24$ de la classe, soit la fraction $\dfrac{12}{24}=\dfrac{1}{2}$. Donc
$$M_e\approx 20+\dfrac{40-28}{24}\times(30-20)=20+\dfrac{12}{24}\times 10=20+5=25.$$
La médiane estimée est donc $25$ minutes, milieu de $[20\,;\,30[$.`,
          skills: ["Médiane", "Série en classes", "Effectifs cumulés", "Interpolation linéaire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Estimer le troisième quartile $Q_3$ des temps de trajet.`,
          answer: { type: "numeric", value: 36, tolerance: 0 },
          points: 1.25,
          solution: r`Le troisième quartile correspond au rang $3N/4=3\times 80/4=60$. L'effectif cumulé vaut $52$ à la fin de $[20\,;\,30[$ et $72$ à la fin de $[30\,;\,45[$ : le rang $60$ est donc dans la classe $[30\,;\,45[$, d'amplitude $15$ minutes et d'effectif $20$. Par interpolation linéaire :
$$Q_3\approx 30+\dfrac{60-52}{20}\times(45-30)=30+\dfrac{8}{20}\times 15=30+6=36.$$
Le troisième quartile estimé est donc $Q_3=36$ minutes. Il était essentiel d'utiliser l'amplitude $15$ de cette classe (avec $10$ on aurait obtenu $34$).`,
          skills: ["Quartiles", "Série en classes", "Interpolation linéaire", "Amplitudes différentes", "Effectifs cumulés"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Cocher les affirmations qui sont vraies.`,
          options: [
            r`La médiane estimée est $25$ minutes.`,
            r`L'écart interquartile estimé vaut $20$ minutes.`,
            r`La moyenne estimée est inférieure à la médiane estimée.`,
            r`Les centres des classes $[30\,;\,45[$ et $[45\,;\,60[$ sont $37{,}5$ et $52{,}5$.`,
            r`Si l'on ajoutait $5$ minutes à tous les temps de trajet, la médiane estimée deviendrait $35$ minutes.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.25,
          solution: r`Pour le premier quartile, le rang cherché est $N/4=80/4=20$, situé dans $[10\,;\,20[$ (effectif cumulé $8$ avant, $28$ après). Donc
$$Q_1\approx 10+\dfrac{20-8}{20}\times 10=10+6=16.$$
Ainsi $Q_1\approx 16$ et $Q_3\approx 36$, d'où un écart interquartile de $36-16=20$ minutes.

- Affirmations 1 et 2 (vraies) : médiane estimée $25$ minutes et écart interquartile $Q_3-Q_1\approx 36-16=20$ minutes.
- Affirmation 3 (fausse) : $26{,}375>25$, la moyenne estimée dépasse la médiane.
- Affirmation 4 (vraie) : les centres sont $\dfrac{30+45}{2}=37{,}5$ et $\dfrac{45+60}{2}=52{,}5$.
- Affirmation 5 (fausse) : ajouter $5$ minutes à toutes les valeurs décale la médiane de $5$ minutes : elle devient $30$ minutes, et non $35$.

Les affirmations 1, 2 et 4 sont donc vraies.`,
          skills: ["Quartiles", "Écart interquartile", "Médiane", "Moyenne", "Transformation affine", "Amplitudes différentes"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Reconstruire un tableau croisé et tester l'indépendance",
      statement: r`Dans une médiathèque, on interroge $200$ adhérents sur deux variables qualitatives : le fait d'être un lecteur régulier (oui ou non) et le fait d'être inscrit à un club de lecture (oui ou non).

On sait que :
- $60\,\%$ des adhérents interrogés sont des lecteurs réguliers ;
- parmi les adhérents inscrits à un club de lecture, $75\,\%$ sont des lecteurs réguliers ;
- parmi les adhérents qui ne sont pas inscrits à un club de lecture, la moitié sont des lecteurs réguliers.

On note $L$ l'ensemble des lecteurs réguliers et $C$ l'ensemble des adhérents inscrits à un club de lecture. On rappelle que deux variables qualitatives sont indépendantes lorsque, dans chaque sous-population définie par l'une, la proportion de l'autre est la même.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le nombre d'adhérents inscrits à un club de lecture.`,
          answer: { type: "numeric", value: 80, tolerance: 0 },
          points: 1.5,
          solution: r`L'effectif total est $N=200$ et $60\,\%$ des adhérents sont des lecteurs réguliers, donc
$$|L|=200\times 0{,}60=120.$$
Notons $c=|C|$ le nombre d'adhérents inscrits à un club de lecture. Parmi les $c$ inscrits, $75\,\%$ sont des lecteurs réguliers, soit $0{,}75\,c$ ; parmi les $200-c$ non-inscrits, la moitié sont des lecteurs réguliers, soit $0{,}5(200-c)$. Ces deux catégories étant disjointes et formant tous les lecteurs réguliers :
$$0{,}75\,c+0{,}5(200-c)=120 \iff 0{,}75c+100-0{,}5c=120 \iff 0{,}25c=20 \iff c=80.$$
Il y a donc $80$ adhérents inscrits à un club de lecture. On en déduit le tableau : $|L\cap C|=0{,}75\times 80=60$ ; lecteurs réguliers non inscrits : $120-60=60$ ; inscrits non lecteurs réguliers : $80-60=20$ ; non-inscrits non lecteurs réguliers : $120-60=60$. On vérifie $60+20+60+60=200$.`,
          skills: ["Tableau croisé", "Mise en équation", "Pourcentages", "Effectifs", "Sous-populations"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la proportion d'adhérents inscrits à un club de lecture parmi les lecteurs réguliers. On donnera le résultat en pourcentage.`,
          answer: { type: "numeric", value: 50, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la question 1, parmi les $120$ lecteurs réguliers, $60$ sont inscrits à un club, donc
$$p=\dfrac{60}{120}=\dfrac{1}{2}=50\,\%.$$
La moitié des lecteurs réguliers sont inscrits à un club. En revanche, parmi les $80$ non-lecteurs réguliers, seuls $20$ sont inscrits à un club, soit $\dfrac{20}{80}=25\,\%$ : les variables ne sont pas indépendantes (voir question 3).`,
          skills: ["Tableau croisé", "Proportion", "Profil", "Pourcentage"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Cocher les affirmations qui sont vraies.`,
          options: [
            r`Parmi les lecteurs réguliers, la moitié sont inscrits à un club de lecture.`,
            r`Parmi les adhérents qui ne sont pas des lecteurs réguliers, $25\,\%$ sont inscrits à un club de lecture.`,
            r`Les variables « être lecteur régulier » et « être inscrit à un club de lecture » sont indépendantes.`,
            r`Les adhérents inscrits à un club de lecture sont proportionnellement plus souvent des lecteurs réguliers que les adhérents non inscrits.`,
            r`Parmi les adhérents inscrits à un club de lecture, $50\,\%$ sont des lecteurs réguliers.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`D'après la question 1, les effectifs sont : $60$ lecteurs réguliers inscrits à un club, $60$ lecteurs réguliers non inscrits, $20$ non-lecteurs réguliers inscrits, $60$ non-lecteurs réguliers non inscrits (total $200$).

- Affirmation 1 (vraie) : parmi les $120$ lecteurs réguliers, $60$ sont inscrits à un club, soit $\dfrac{60}{120}=50\,\%$.
- Affirmation 2 (vraie) : parmi les $80$ non-lecteurs réguliers, $20$ sont inscrits à un club, soit $\dfrac{20}{80}=25\,\%$.
- Affirmation 3 (fausse) : la proportion de lecteurs réguliers vaut $\dfrac{60}{80}=75\,\%$ parmi les inscrits à un club contre $\dfrac{60}{120}=50\,\%$ parmi les non-inscrits ; ces proportions diffèrent, donc les variables ne sont pas indépendantes.
- Affirmation 4 (vraie) : $75\,\%$ des inscrits à un club sont des lecteurs réguliers, contre $50\,\%$ des non-inscrits.
- Affirmation 5 (fausse) : parmi les $80$ inscrits à un club, $60$ sont des lecteurs réguliers, soit $\dfrac{60}{80}=75\,\%$, et non $50\,\%$.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Tableau croisé", "Profils", "Indépendance", "Comparaison de sous-populations", "Interprétation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour aller plus loin. Dans une autre médiathèque, on interroge $100$ adhérents. $60\,\%$ d'entre eux sont des lecteurs réguliers, $50\,\%$ sont inscrits à un club de lecture, et $40$ adhérents sont à la fois lecteurs réguliers et inscrits à un club. Les variables « être lecteur régulier » et « être inscrit à un club de lecture » sont-elles indépendantes dans cette population ? Répondre par oui ou non.`,
          answer: { type: "short", accepted: ["non"] },
          points: 0.75,
          solution: r`Il y a $50$ adhérents inscrits à un club et $60\,\%$ de lecteurs réguliers parmi les $100$ adhérents. Si les variables étaient indépendantes, la proportion de lecteurs réguliers parmi les inscrits à un club vaudrait $60\,\%$, soit $50\times 0{,}6=30$ adhérents à la fois lecteurs réguliers et inscrits à un club. Or on en observe $40$. La proportion observée de lecteurs réguliers parmi les inscrits à un club vaut donc
$$\dfrac{40}{50}=80\,\%\neq 60\,\%.$$
Les variables ne sont pas indépendantes : les inscrits à un club sont proportionnellement plus souvent des lecteurs réguliers ($80\,\%$) que l'ensemble des adhérents ($60\,\%$). La réponse est donc : non.`,
          skills: ["Indépendance", "Tableau croisé", "Effectifs théoriques", "Proportion", "Raisonnement"],
        },
      ],
    },
  ],
};

export default exam;
