import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-trigonometrie (Trigonométrie). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-trigonometrie-p0-s0": [
    { title: r`Objet d'étude au lycée`, prompt: r`Au lycée, la trigonométrie est devenue principalement l'étude de quelle notion ?`, type: "qcm", options: [r`les fonctions $\cos x$ et $\sin x$ définies pour tout réel $x$`, r`l'étude des seuls triangles rectangles de la géométrie euclidienne`, r`le calcul des angles mesurés exclusivement en degrés sans conversion`, r`l'étude des statistiques à une variable d'une population`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Points obtenus avec $x+2k\pi$`, prompt: r`Pour $k$ appartenant à $\{0,1,2,3\}$, combien de points distincts du cercle trigonométrique les nombres $x+2k\pi$ représentent-ils ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Mélanger degrés et radians`, prompt: r`Peut-on mélanger des degrés et des radians dans une même formule contenant $x+2k\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Écriture des solutions`, prompt: r`Quelle écriture traduit le retour au même point du cercle après un nombre entier de tours ?`, type: "qcm", options: [r`$x+k\pi$ avec $k$ entier naturel ou relatif quelconque`, r`$x+2k\pi$ avec $k$ entier relatif`, r`$x+2k$ degrés avec $k$ entier relatif dans $\mathbb{R}$`, r`$x \times k\pi$ avec $k$ entier relatif non nul`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Un tour complet en radians`, prompt: r`Un tour complet du cercle correspond à combien de fois $\pi$ radians ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Passage du triangle au cercle`, prompt: r`Quel est l'intérêt majeur du passage du triangle au cercle en trigonométrie ?`, type: "qcm", options: [r`Limiter la trigonométrie aux seuls angles aigus d'un triangle rectangle.`, r`Remplacer les radians par des degrés dans toutes les formules.`, r`Définir $\cos x$ et $\sin x$ pour tout réel $x$.`, r`Éviter toute figure géométrique en travaillant uniquement avec des calculs algébriques.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre de tours complets`, prompt: r`Combien de tours complets du cercle trigonométrique représentent $6\pi$ radians ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Trigonométrie et triangles rectangles`, prompt: r`Au lycée, la trigonométrie se limite-t-elle aux seuls triangles rectangles pour définir $\cos x$ et $\sin x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Exigences du cours`, prompt: r`Selon le cours, lesquelles de ces exigences sont importantes en trigonométrie ?`, type: "multi", options: [r`La visualisation exacte : savoir placer un angle sur le cercle et lire les signes.`, r`La rigueur des équivalences : résoudre en radians avec les $+2k\pi$, $k \in \mathbb{Z}$.`, r`Mémoriser les formules d'addition sans chercher à les comprendre.`, r`L'autonomie dans les formules, à retrouver à partir du cercle et de la symétrie.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Compter les représentants dans un tour`, prompt: r`Pour $k \in \mathbb{Z}$, combien de valeurs de $k$ vérifient $0 \le \dfrac{\pi}{3}+2k\pi < 2\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Retrouver les formules d'addition`, prompt: r`Pourquoi les formules d'addition ne doivent-elles pas être récitées au hasard ?`, type: "qcm", options: [r`Parce qu'elles sont toutes fausses dans le cas des angles obtus.`, r`Parce qu'elles ne servent jamais dans les exercices proposés.`, r`Parce qu'elles dépendent du repère choisi dans le plan.`, r`Parce qu'elles se retrouvent avec le cercle et la symétrie.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Représentants dans un intervalle`, prompt: r`Combien y a-t-il d'entiers $k$ tels que $-4\pi \le 2k\pi \le 4\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Même point du cercle`, prompt: r`Le réel $x$ et le réel $x+2k\pi$, avec $k \in \mathbb{Z}$, donnent-ils le même point du cercle trigonométrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Affirmations sur la trigonométrie`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`À chaque réel $x$, on associe deux nombres $\cos x$ et $\sin x$.`, r`Une équation trigonométrique se résout avec des angles en degrés sans jamais convertir.`, r`Les solutions s'écrivent souvent avec $+2k\pi$, où $k \in \mathbb{Z}$.`, r`Le passage du triangle au cercle est central dans ce chapitre.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Encadrer les représentants`, prompt: r`Combien y a-t-il d'entiers $k$ tels que $-\pi \le \dfrac{\pi}{2}+2k\pi < 3\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Lire une écriture de solutions`, prompt: r`Que signifie l'écriture $x=\dfrac{\pi}{3}+2k\pi$ avec $k \in \mathbb{Z}$ ?`, type: "qcm", options: [r`Les réels de la forme $\dfrac{\pi}{3}+2k\pi$ où $k \in \mathbb{Z}$.`, r`Uniquement le réel $x=\dfrac{\pi}{3}$ et aucun autre réel de la forme demandée.`, r`Tous les réels compris entre $\dfrac{\pi}{3}$ et $2\pi$ sans aucune exception.`, r`Les réels de la forme $\dfrac{\pi}{3}+2k$ où $k$ est un entier relatif quelconque.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Compter les solutions dans un intervalle`, prompt: r`Combien y a-t-il d'entiers $k$ tels que $0 \le \dfrac{\pi}{4}+2k\pi \le 4\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Signification de $+2k\pi$`, prompt: r`L'écriture $x+2k\pi$ avec $k \in \mathbb{Z}$ traduit-elle un retour au même point après un nombre entier de tours ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Méthode et unités`, prompt: r`À propos de la méthode en trigonométrie, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour calculer, on écrit toujours les angles en radians.`, r`L'écriture $\cos(60)$ sans symbole désigne le cosinus de $60$ radians.`, r`On peut mélanger degrés et radians dans une même formule.`, r`Une équation trigonométrique se résout avec les $+2k\pi$, où $k \in \mathbb{Z}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Dernier comptage de représentants`, prompt: r`Combien y a-t-il d'entiers $k$ tels que $-\pi < \dfrac{\pi}{6}+2k\pi < 5\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p1-s0": [
    { title: r`Orientation du repère`, prompt: r`Dans un repère orthonormé direct $(O;I;J)$, quel sens de rotation de $I$ vers $J$ est le sens positif ?`, type: "qcm", options: [r`le sens positif, de $I$ vers $J$`, r`le sens négatif, de $J$ vers $I$ dans le repère`, r`le sens imposé par la droite des réels tangente au cercle`, r`aucun sens n'est privilégié dans un repère direct`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rayon du cercle trigonométrique`, prompt: r`Quel est le rayon du cercle trigonométrique $\mathcal{C}$ de centre $O$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Unité sur la droite tangente`, prompt: r`Sur la droite des réels tangente à $\mathcal{C}$ en $I$, l'unité de longueur est-elle égale au rayon du cercle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Point obtenu pour $x=\pi$`, prompt: r`Sur le cercle trigonométrique, à quel point le réel $x=\pi$ correspond-il, sachant que l'on part de $I$ ?`, type: "qcm", options: [r`le point $I$ lui-même, car $\pi$ est un tour complet`, r`le point $J$, quart de tour positif à partir de $I$`, r`le point $-I$, diamétralement opposé à $I$`, r`le point $-J$, quart de tour négatif à partir de $I$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Longueur d'un tour complet`, prompt: r`Quel est le coefficient de $\pi$ dans la longueur d'un tour complet du cercle trigonométrique ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Enroulement pour $x<0$`, prompt: r`Lorsque $x<0$, comment obtient-on le point $M(x)$ à partir de $I$ ?`, type: "qcm", options: [r`en parcourant un arc de longueur $x$ dans le sens positif`, r`en parcourant un arc de longueur $|x|$ dans le sens négatif`, r`en parcourant un arc de longueur $|x|$ dans le sens positif`, r`en tournant dans le sens positif d'une longueur égale à $2\pi-x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Tours complets pour $6\pi$`, prompt: r`Combien de tours complets effectue-t-on pour aller de $I$ à $M(6\pi)$ dans le sens positif ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Même point après $2k\pi$`, prompt: r`Les réels $x$ et $x+2k\pi$, avec $k \in \mathbb{Z}$, donnent-ils le même point $M$ du cercle trigonométrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Caractéristiques de l'enroulement`, prompt: r`Lesquelles de ces affirmations caractérisent le cercle trigonométrique et l'enroulement de la droite réelle ?`, type: "multi", options: [r`Le cercle $\mathcal{C}$ a pour centre $O$ et pour rayon $1$.`, r`Le quart de tour de $I$ vers $J$ est le sens positif.`, r`À chaque réel $x$ correspond un unique point $M(x)$ du cercle.`, r`Deux réels distincts donnent toujours deux points distincts du cercle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Représentant dans un tour`, prompt: r`Pour $k \in \mathbb{Z}$, combien de valeurs de $k$ vérifient $0 \le \dfrac{\pi}{2}+2k\pi < 2\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Égalité de deux points`, prompt: r`Pour quels réels $x$ et $y$ a-t-on $M(x)=M(y)$ ?`, type: "qcm", options: [r`$x+y=2k\pi$ avec $k\in\mathbb{Z}$`, r`$x-y=k\pi$ avec $k\in\mathbb{Z}$`, r`$x-y=2k$ avec $k\in\mathbb{Z}$`, r`$x-y=2k\pi$ avec $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Retrouver l'entier $k$`, prompt: r`Quel entier $k$ vérifie $-\dfrac{7\pi}{3}=\dfrac{5\pi}{3}+2k\pi$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Décalage d'un demi-tour`, prompt: r`Le réel $x$ et le réel $x+\pi$ donnent-ils toujours le même point du cercle trigonométrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Propriétés de l'enroulement`, prompt: r`Pour tout réel $x$ et tout entier $k$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$M(x+2k\pi)=M(x)$`, r`$M(-x)=M(x)$ pour tout réel $x$`, r`Si $M(x)=M(y)$, alors il existe $k \in \mathbb{Z}$ tel que $x-y=2k\pi$.`, r`$M(x+4\pi)=M(x)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Points obtenus avec des quarts de tour`, prompt: r`Combien de points distincts du cercle les réels $\dfrac{k\pi}{2}$, pour $k=0,1,\ldots,7$, donnent-ils ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Position de la droite des réels`, prompt: r`Dans le repère $(O;I;J)$, quelle est la droite des réels tangente au cercle trigonométrique en $I$ ?`, type: "qcm", options: [r`la droite passant par $I$ et parallèle à $(OJ)$`, r`la droite passant par $O$ et $I$, c'est-à-dire l'axe des abscisses`, r`la droite passant par $O$ et $J$, c'est-à-dire l'axe des ordonnées`, r`une droite passant par le centre $O$ du cercle et par le point $J$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Entier $k$ pour une égalité`, prompt: r`Quel entier $k$ vérifie $\dfrac{23\pi}{4}=-\dfrac{\pi}{4}+2k\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Retour au point $M$`, prompt: r`Le retour au point $M$ du cercle trigonométrique se fait-il seulement après un nombre entier de tours complets ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur l'enroulement`, prompt: r`Lesquelles de ces affirmations sur l'enroulement de la droite réelle sont vraies ?`, type: "multi", options: [r`Le tour complet du cercle a pour longueur $2\pi$.`, r`Ajouter $2k\pi$ avec $k \in \mathbb{Z}$ revient à effectuer $k$ tours complets.`, r`$M(x)=M(y)$ si et seulement si $x-y=2k\pi$ pour un certain $k \in \mathbb{Z}$.`, r`Pour $x<0$, on parcourt le cercle dans le sens positif sur une longueur $|x|$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Compter les représentants dans un intervalle`, prompt: r`Combien y a-t-il d'entiers $k$ tels que $0 \le \dfrac{7\pi}{6}+2k\pi < 4\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p1-s1": [
    { title: r`Coordonnées de $M(x)$`, prompt: r`Pour tout réel $x$, quelles sont les coordonnées du point $M(x)$ du cercle trigonométrique dans le repère $(O;I;J)$ ?`, type: "qcm", options: [r`$(\sin x;\cos x)$`, r`$(x;0)$`, r`$(\cos x;\sin x)$`, r`$(-\cos x;\sin x)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $\cos 0$`, prompt: r`Que vaut $\cos 0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Abscisse et cosinus`, prompt: r`Dans le repère $(O;I;J)$, le nombre $\cos x$ est-il l'abscisse du point $M(x)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Point associé à $\dfrac{\pi}{2}$`, prompt: r`Quelles sont les coordonnées du point $M\left(\dfrac{\pi}{2}\right)$ ?`, type: "qcm", options: [r`$(0;1)$`, r`$(1;0)$`, r`$(-1;0)$`, r`$(0;-1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de $\sin\dfrac{\pi}{2}$`, prompt: r`Que vaut $\sin\dfrac{\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Identité fondamentale`, prompt: r`Pour tout réel $x$, que vaut $\cos^2 x+\sin^2 x$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`cela dépend du réel $x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Retrouver $\sin x$`, prompt: r`On sait que $\cos x=0{,}6$ et que $\sin x>0$. Quelle est la valeur de $\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 2 },
    { title: r`Origine géométrique de l'identité`, prompt: r`L'égalité $\cos^2 x+\sin^2 x=1$ provient-elle du théorème de Pythagore appliqué au triangle rectangle construit avec $M(x)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de $\cos$ et $\sin$`, prompt: r`Lesquelles de ces égalités ou inégalités sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos^2 x+\sin^2 x=1$`, r`$\cos^2 x-\sin^2 x=1$`, r`$-1 \le \cos x \le 1$`, r`$(\cos x+\sin x)^2=1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Lire les coordonnées`, prompt: r`Le point $M(x)$ a pour coordonnées $(0{,}8\,;\,-0{,}6)$. Que vaut $\cos x+\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Ordonnée d'un point du cercle`, prompt: r`Le point $M(x)$ appartient au cercle trigonométrique et a pour abscisse $-\dfrac{3}{5}$ ; son ordonnée est positive. Que vaut $\sin x$ ?`, type: "qcm", options: [r`$-\dfrac{4}{5}$`, r`$\dfrac{3}{5}$`, r`$-\dfrac{3}{5}$`, r`$\dfrac{4}{5}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Abscisse avec ordonnée connue`, prompt: r`On sait que $\sin x=-\dfrac{4}{5}$ et que $\cos x>0$. Quelle est la valeur de $\cos x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Valeurs possibles de $\cos x$`, prompt: r`Peut-on avoir $\cos x=2$ pour un réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Vérifier des coordonnées`, prompt: r`Le point $M(x)$ a pour coordonnées $(0{,}6\,;\,-0{,}8)$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$\cos x=0{,}6$`, r`$\sin x=-0{,}8$`, r`$\cos^2 x+\sin^2 x=0{,}36+0{,}64=1$`, r`La distance $OM(x)$ vaut $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Calcul pour $\dfrac{3\pi}{2}$`, prompt: r`Pour $x=\dfrac{3\pi}{2}$, que vaut $\cos x-\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Développer $(\cos x+\sin x)^2$`, prompt: r`Pour tout réel $x$, à quoi est égal $(\cos x+\sin x)^2$ ?`, type: "qcm", options: [r`$1+2\cos x\sin x$`, r`$\cos^2 x+\sin^2 x$`, r`$1-2\cos x\sin x$`, r`$2+2\cos x\sin x$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Calcul avec un cosinus et un sinus connus`, prompt: r`On sait que $\cos x=\dfrac{\sqrt{3}}{2}$ et $\sin x=\dfrac{1}{2}$. Que vaut $\cos^2 x-\sin^2 x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Identité pour tout réel`, prompt: r`Pour tout réel $x$, a-t-on $\cos^2 x+\sin^2 x=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Définition et propriétés`, prompt: r`Lesquelles de ces affirmations sur le cosinus et le sinus sont vraies ?`, type: "multi", options: [r`$M(x)=(\cos x;\sin x)$ dans le repère $(O;I;J)$.`, r`$\cos x$ est l'ordonnée de $M(x)$.`, r`$\cos^2 x+\sin^2 x=1$ pour tout réel $x$.`, r`$-1 \le \sin x \le 1$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Plus grande abscisse possible`, prompt: r`Un point $M(x)$ du cercle trigonométrique a pour ordonnée $-\dfrac{3}{5}$. Quelle est la plus grande valeur possible de son abscisse ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p1-s2": [
    { title: r`Définition du radian`, prompt: r`Un radian est la mesure d'un angle qui intercepte, sur le cercle de rayon $1$, un arc de quelle longueur ?`, type: "qcm", options: [r`$1$`, r`$\pi$`, r`$2\pi$`, r`$180$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Conversion de $\pi$ radians`, prompt: r`Combien de degrés vaut $\pi$ radians ?`, type: "numeric", answer: { type: "numeric", value: 180 }, difficulty: 1 },
    { title: r`Mesure d'un tour complet`, prompt: r`Un tour complet du cercle correspond-il à $2\pi$ radians et à $360$ degrés ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Convertir $30^\circ$`, prompt: r`À quoi est égal l'angle de $30^\circ$ en radians ?`, type: "qcm", options: [r`$\dfrac{\pi}{3}$`, r`$\dfrac{\pi}{6}$`, r`$\dfrac{\pi}{4}$`, r`$\dfrac{\pi}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Degrés de $\dfrac{\pi}{3}$`, prompt: r`Combien de degrés vaut l'angle de $\dfrac{\pi}{3}$ radians ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 2 },
    { title: r`Convertir $45^\circ$`, prompt: r`Quelle est la valeur en radians de l'angle de $45^\circ$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{6}$`, r`$\dfrac{\pi}{3}$`, r`$\dfrac{\pi}{4}$`, r`$\dfrac{\pi}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Degrés de $\dfrac{5\pi}{6}$`, prompt: r`Combien de degrés vaut l'angle de $\dfrac{5\pi}{6}$ radians ?`, type: "numeric", answer: { type: "numeric", value: 150 }, difficulty: 2 },
    { title: r`Écriture de $\cos 60$`, prompt: r`L'écriture $\cos 60$, sans symbole de degré, désigne-t-elle le cosinus de l'angle $60^\circ$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Conversions d'angles`, prompt: r`Lesquelles de ces égalités de conversion sont vraies ?`, type: "multi", options: [r`$45^\circ=\dfrac{\pi}{4}\text{ rad}$`, r`$60^\circ=\dfrac{\pi}{3}\text{ rad}$`, r`$90^\circ=\dfrac{\pi}{4}\text{ rad}$`, r`$150^\circ=\dfrac{5\pi}{6}\text{ rad}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Degrés de $-\dfrac{\pi}{3}$`, prompt: r`Combien de degrés vaut l'angle de $-\dfrac{\pi}{3}$ radians ?`, type: "numeric", answer: { type: "numeric", value: -60 }, difficulty: 3 },
    { title: r`Degrés de $\dfrac{5\pi}{3}$`, prompt: r`Quelle est la mesure en degrés de l'angle $\dfrac{5\pi}{3}$ radians ?`, type: "qcm", options: [r`$120^\circ$`, r`$150^\circ$`, r`$240^\circ$`, r`$300^\circ$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Convertir $135^\circ$`, prompt: r`Convertir $135^\circ$ en radians. Quel est le coefficient de $\pi$ dans le résultat ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Arc de longueur $1$`, prompt: r`Sur un cercle de rayon $1$, un arc de longueur $1$ correspond-il à un angle de $1$ radian ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Conversions correctes`, prompt: r`Lesquelles de ces conversions sont correctes ?`, type: "multi", options: [r`$120^\circ=\dfrac{2\pi}{3}\text{ rad}$`, r`$210^\circ=\dfrac{7\pi}{6}\text{ rad}$`, r`$-45^\circ=-\dfrac{\pi}{4}\text{ rad}$`, r`$270^\circ=\dfrac{4\pi}{3}\text{ rad}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Degrés de $\dfrac{7\pi}{6}$`, prompt: r`Combien de degrés vaut l'angle de $\dfrac{7\pi}{6}$ radians ?`, type: "numeric", answer: { type: "numeric", value: 210 }, difficulty: 4 },
    { title: r`Valeur approchée d'un radian`, prompt: r`Quelle valeur approchée en degrés correspond à $1$ radian ?`, type: "qcm", options: [r`$57{,}3^\circ$`, r`$3{,}14^\circ$`, r`$180^\circ$`, r`$360^\circ$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Convertir $540^\circ$`, prompt: r`Convertir $540^\circ$ en radians. Combien de fois $\pi$ trouve-t-on dans le résultat ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Vérifier une conversion`, prompt: r`L'angle de $270^\circ$ correspond-il à $\dfrac{3\pi}{2}$ radians ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Formules de conversion`, prompt: r`Lesquelles de ces affirmations sur les degrés et les radians sont vraies ?`, type: "multi", options: [r`$\pi\text{ rad}=180^\circ$`, r`$1\text{ rad}=\dfrac{\pi}{180}\text{ degrés}$`, r`$x^\circ=x \times \dfrac{\pi}{180}\text{ rad}$`, r`Pour calculer en trigonométrie, on écrit toujours les angles en radians.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Convertir $72^\circ$`, prompt: r`Convertir $72^\circ$ en radians. Quel est le coefficient de $\pi$ dans le résultat ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p1-s3": [
    { title: r`Signes dans le premier quadrant`, prompt: r`Pour $x \in \left]0;\dfrac{\pi}{2}\right[$, quels sont les signes de $\cos x$ et de $\sin x$ ?`, type: "qcm", options: [r`$\cos x<0$ et $\sin x>0$`, r`$\cos x>0$ et $\sin x>0$`, r`$\cos x<0$ et $\sin x<0$`, r`$\cos x>0$ et $\sin x<0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $\cos \pi$`, prompt: r`Que vaut $\cos \pi$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Sinus en $\dfrac{\pi}{2}$`, prompt: r`Pour $x=\dfrac{\pi}{2}$, a-t-on $\sin x=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Quadrant où $\cos x>0$ et $\sin x<0$`, prompt: r`Parmi les quatre quadrants du cercle trigonométrique, combien vérifient $\cos x>0$ et $\sin x<0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Coordonnées pour $x=\dfrac{3\pi}{2}$`, prompt: r`Pour $x=\dfrac{3\pi}{2}$, que valent $\cos x$ et $\sin x$ ?`, type: "qcm", options: [r`$\cos x=0$ et $\sin x=1$`, r`$\cos x=-1$ et $\sin x=0$`, r`$\cos x=1$ et $\sin x=0$`, r`$\cos x=0$ et $\sin x=-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Signes dans le troisième quadrant`, prompt: r`Si $x \in \left]\pi;\dfrac{3\pi}{2}\right[$, quels sont les signes de $\cos x$ et de $\sin x$ ?`, type: "qcm", options: [r`$\cos x<0$ et $\sin x<0$`, r`$\cos x<0$ et $\sin x>0$`, r`$\cos x>0$ et $\sin x<0$`, r`$\cos x>0$ et $\sin x>0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur de $\cos\dfrac{3\pi}{2}$`, prompt: r`Que vaut $\cos\dfrac{3\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Signes dans le quatrième quadrant`, prompt: r`Pour $x \in \left]\dfrac{3\pi}{2};2\pi\right[$, a-t-on $\cos x>0$ et $\sin x<0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Réels ayant un cosinus négatif`, prompt: r`Lesquels de ces réels $x$ vérifient $\cos x<0$ ?`, type: "multi", options: [r`$x=\dfrac{2\pi}{3}$`, r`$x=\dfrac{\pi}{3}$`, r`$x=\dfrac{4\pi}{3}$`, r`$x=\dfrac{5\pi}{3}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Somme au point $x=\pi$`, prompt: r`Pour $x=\pi$, que vaut $\cos x+\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Quadrant associé à des signes`, prompt: r`On sait que $\cos x<0$ et $\sin x>0$. Dans lequel de ces intervalles $x$ se trouve-t-il, à un tour près ?`, type: "qcm", options: [r`$\left]0;\dfrac{\pi}{2}\right[$`, r`$\left]\dfrac{\pi}{2};\pi\right[$`, r`$\left]\pi;\dfrac{3\pi}{2}\right[$`, r`$\left]\dfrac{3\pi}{2};2\pi\right[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Sinus avec un cosinus connu`, prompt: r`On sait que $x \in \left]\pi;\dfrac{3\pi}{2}\right[$ et que $\cos x=-0{,}6$. Que vaut $\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: -0.8 }, difficulty: 3 },
    { title: r`Valeur absolue du cosinus`, prompt: r`Peut-on avoir $\lvert\cos x\rvert>1$ pour un réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Réels ayant un sinus positif`, prompt: r`Lesquels de ces réels $x$ vérifient $\sin x>0$ ?`, type: "multi", options: [r`$x=\dfrac{\pi}{6}$`, r`$x=\dfrac{5\pi}{6}$`, r`$x=\dfrac{7\pi}{6}$`, r`$x=\dfrac{11\pi}{6}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Compter les sinus strictement négatifs`, prompt: r`Parmi les réels $0$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$, $\dfrac{2\pi}{3}$, $\pi$, $\dfrac{4\pi}{3}$, $\dfrac{3\pi}{2}$, $\dfrac{5\pi}{3}$, $2\pi$, combien vérifient $\sin x<0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Écriture correcte d'un cosinus`, prompt: r`Pour désigner le cosinus de l'angle de $60^\circ$, quelle écriture est correcte ?`, type: "qcm", options: [r`$\cos 60$`, r`$\cos\dfrac{\pi}{6}$`, r`$\cos\dfrac{\pi}{3}$`, r`$\cos\dfrac{\pi}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Cosinus avec un sinus connu`, prompt: r`On sait que $x \in \left]\dfrac{3\pi}{2};2\pi\right[$ et que $\sin x=-0{,}6$. Que vaut $\cos x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 5 },
    { title: r`Écrire $\cos 60$`, prompt: r`Peut-on écrire $\cos 60$ pour désigner $\cos\dfrac{\pi}{3}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur les signes et les bornes`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Sur $\left]\dfrac{\pi}{2};\pi\right[$, on a $\cos x<0$ et $\sin x>0$.`, r`Sur $\left]\pi;\dfrac{3\pi}{2}\right[$, $\cos x$ et $\sin x$ sont tous les deux négatifs.`, r`Sur $\left]\dfrac{3\pi}{2};2\pi\right[$, on a $\cos x<0$ et $\sin x<0$.`, r`Pour tout réel $x$, $\lvert\cos x\rvert\le 1$ et $\lvert\sin x\rvert\le 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Compter dans le troisième quadrant`, prompt: r`Parmi les réels $x=\dfrac{k\pi}{6}$ pour $k=0,1,\ldots,11$, combien vérifient $\cos x<0$ et $\sin x<0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p2-s0": [
    { title: r`Valeur de la somme des carrés`, prompt: r`Pour tout réel $x$, que vaut $\cos^2 x+\sin^2 x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Reconnaître la formula fondamentale`, prompt: r`Quelle égalité est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos^2 x+\sin^2 x=1$`, r`$\cos^2 x-\sin^2 x=1$`, r`$\cos x+\sin x=1$`, r`$\cos^2 x+\sin^2 x=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Encadrement du cosinus`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos x\in[-1;1]$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Encadrements et identité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`Pour tout réel $x$, on a $-1\le \cos x\le 1$.`, r`Pour tout réel $x$, on a $-1\le \sin x\le 1$.`, r`Pour tout réel $x$, on a $\cos^2 x+\sin^2 x=1$.`, r`Pour tout réel $x$, on a $\cos^2 x+\sin^2 x=2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Somme des carrés pour une valeur donnée`, prompt: r`On sait que $\cos x=\frac12$. Que vaut $\cos^2 x+\sin^2 x$ ?`, type: "qcm", options: [r`$\frac14$`, r`$\frac12$`, r`$1$`, r`$\frac34$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Retrouver un sinus carré`, prompt: r`On sait que $\cos^2 x=0{,}36$. Que vaut $100\sin^2 x$ ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 2 },
    { title: r`Calculer un sinus carré`, prompt: r`On sait que $|\cos x|=\frac25$. Donner la valeur exacte de $\sin^2 x$ sous forme de fraction irréductible.`, type: "short", answer: { type: "short", accepted: ["21/25"] }, difficulty: 2 },
    { title: r`Quantité toujours comprise entre 0 et 1`, prompt: r`Parmi les expressions suivantes, laquelle est toujours comprise entre $0$ et $1$ pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos^2 x$`, r`$\cos x$`, r`$2\cos x$`, r`$\cos^2 x+1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Identités vraies pour tout réel`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos^2 x+\sin^2 x=1$.`, r`$(\cos x+\sin x)^2=1+2\cos x\sin x$.`, r`$\cos^2 x+\sin^2 x$ peut être strictement négatif.`, r`$\cos^2 x\ge 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Carré du cosinus`, prompt: r`On sait que $\sin^2 x=0{,}49$. Que vaut $100\cos^2 x$ ?`, type: "numeric", answer: { type: "numeric", value: 51 }, difficulty: 3 },
    { title: r`Expression multiple de l'identité`, prompt: r`Pour tout réel $x$, que vaut $3\cos^2 x+3\sin^2 x$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Résoudre cos x = 1`, prompt: r`Quels sont tous les réels $x$ tels que $\cos x=1$ ?`, type: "qcm", options: [r`$x\equiv \pi \pmod{2\pi}$`, r`$x\equiv 0 \pmod{2\pi}$`, r`$x\equiv \frac{\pi}{2} \pmod{2\pi}$`, r`$x\equiv 0 \pmod{\pi}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Résoudre cos x = -1`, prompt: r`Vrai ou faux : les réels $x$ tels que $\cos x=-1$ sont les réels de la forme $x=\pi+2k\pi$ avec $k\in\mathbb Z$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Simplifier une expression`, prompt: r`Pour tout réel $x$, que vaut $7\cos^2 x+7\sin^2 x-4$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Valeur impossible pour un cosinus`, prompt: r`Laquelle des valeurs suivantes ne peut pas être égale à $\cos x$ pour un réel $x$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-1$`, r`$-\frac{3}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Calculer avec un cosinus négatif`, prompt: r`On sait que $\cos x=-\frac13$. Que vaut $9\sin^2 x$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Propriétés des sinus et cosinus`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $\cos x$ peut être strictement supérieur à $1$.`, r`Pour tout réel $x$, $\sin^2 x\le 1$.`, r`Les réels $x$ tels que $\sin x=0$ sont les $k\pi$ avec $k\in\mathbb Z$.`, r`Les réels $x$ tels que $\cos x=1$ sont les $2k\pi$ avec $k\in\mathbb Z$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 5 },
    { title: r`Signe du cosinus`, prompt: r`Vrai ou faux : si $\cos^2 x=\frac{9}{16}$, alors nécessairement $\cos x=\frac34$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Cosinus lorsque le sinus est nul`, prompt: r`Si $\sin x=0$, que peut valoir $\cos x$ ?`, type: "qcm", options: [r`$0$`, r`$1$ ou $-1$`, r`$1$ seulement`, r`n'importe quel réel`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Expression égale à un carré`, prompt: r`Pour tout réel $x$, que vaut $\cos^4 x+\sin^4 x+2\sin^2 x\cos^2 x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p2-s1": [
    { title: r`Calculer un cosinus carré`, prompt: r`On sait que $|\sin x|=\frac45$. Que vaut $25\cos^2 x$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Valeurs possibles du cosinus`, prompt: r`On sait que $|\sin x|=\frac45$. Que peut valoir $\cos x$ ?`, type: "qcm", options: [r`$\pm\frac35$`, r`$\pm\frac45$`, r`$\pm\frac{16}{25}$`, r`$\pm\frac{9}{25}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Deux signes possibles`, prompt: r`Vrai ou faux : si $|\sin x|=\frac{5}{13}$, alors $\cos x$ peut valoir $\frac{12}{13}$ ou $-\frac{12}{13}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Affirmations sur les carrés`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $\cos^2 x=\frac14$, alors $|\cos x|=\frac12$.`, r`Si $\sin^2 x=\frac{9}{25}$, alors $\sin x=\frac35$ nécessairement.`, r`Si $\sin^2 x=\frac{9}{25}$, alors $|\sin x|=\frac35$.`, r`Pour tout réel $x$, $\sin^2 x+\cos^2 x=1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Sinus carré à partir du cosinus`, prompt: r`On sait que $|\cos x|=\frac23$. Que vaut $\sin^2 x$ ?`, type: "qcm", options: [r`$\frac19$`, r`$\frac59$`, r`$\frac49$`, r`$\frac23$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Sinus dans le premier quadrant`, prompt: r`Pour $0<x<\frac{\pi}{2}$ et $\cos x=\frac35$, que vaut $5\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Cosinus dans le troisième quadrant`, prompt: r`Pour $\pi<x<\frac{3\pi}{2}$ et $\sin x=-\frac{5}{13}$, donner la valeur exacte de $\cos x$ sous forme de fraction irréductible.`, type: "short", answer: { type: "short", accepted: ["-12/13"] }, difficulty: 2 },
    { title: r`Signes simultanément négatifs`, prompt: r`Dans lequel des cas suivants a-t-on à la fois $\cos x<0$ et $\sin x<0$ ?`, type: "qcm", options: [r`$0<x<\frac{\pi}{2}$`, r`$\frac{\pi}{2}<x<\pi$`, r`$\pi<x<\frac{3\pi}{2}$`, r`$\frac{3\pi}{2}<x<2\pi$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Cosinus dans le deuxième quadrant`, prompt: r`Pour $\frac{\pi}{2}<x<\pi$ et $\sin x=\frac{12}{13}$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\cos x<0$.`, r`$\cos^2 x=\frac{25}{169}$.`, r`$\cos x=\frac{5}{13}$.`, r`$\cos x=-\frac{5}{13}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Cosinus dans le quatrième quadrant`, prompt: r`Pour $-\frac{\pi}{2}<x<0$ et $\sin x=-\frac35$, que vaut $5\cos x$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Cosinus négatif dans le troisième quadrant`, prompt: r`Pour $\pi<x<\frac{3\pi}{2}$ et $\sin x=-\frac45$, que vaut $5\cos x$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Choisir le signe du cosinus`, prompt: r`On sait que $|\cos x|=\frac13$ et que $\frac{\pi}{2}<x<\pi$. Que vaut $\cos x$ ?`, type: "qcm", options: [r`$\frac13$`, r`$-\frac13$`, r`$\pm\frac13$`, r`$-\frac{2\sqrt2}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Sinus dans le deuxième quadrant`, prompt: r`Pour $\frac{\pi}{2}<x<\pi$ et $\cos x=-\frac45$, donner la valeur exacte de $\sin x$ sous forme de fraction irréductible.`, type: "short", answer: { type: "short", accepted: ["3/5"] }, difficulty: 4 },
    { title: r`Cosinus positif dans le quatrième quadrant`, prompt: r`Pour $\frac{3\pi}{2}<x<2\pi$ et $\sin x=-\frac{5}{13}$, que vaut $13\cos x$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Signes dans le deuxième quadrant`, prompt: r`Pour $\frac{\pi}{2}<x<\pi$, quels sont les signes de $\cos x$ et de $\sin x$ ?`, type: "qcm", options: [r`$\cos x>0$ et $\sin x>0$`, r`$\cos x>0$ et $\sin x<0$`, r`$\cos x<0$ et $\sin x>0$`, r`$\cos x<0$ et $\sin x<0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Sinus absolu et signe du cosinus`, prompt: r`Pour $\frac{\pi}{2}<x<\pi$ et $|\sin x|=\frac{\sqrt3}{2}$, que vaut $2\cos x$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Le sinus dans le quatrième quadrant`, prompt: r`Pour $\frac{3\pi}{2}<x<2\pi$ et $\cos x=\frac35$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\sin x<0$.`, r`$\sin^2 x=\frac{16}{25}$.`, r`$\sin x=\frac45$.`, r`$5\sin x=-4$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Signe du cosinus au quatrième quadrant`, prompt: r`Vrai ou faux : si $\cos^2 x=\frac{25}{169}$ et $\frac{3\pi}{2}<x<2\pi$, alors $\cos x=\frac{5}{13}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Cosinus dans le troisième quadrant`, prompt: r`Pour $\pi<x<\frac{3\pi}{2}$ et $\sin x=-\frac12$, que vaut $\cos x$ ?`, type: "qcm", options: [r`$\frac{\sqrt3}{2}$`, r`$\frac12$`, r`$-\frac12$`, r`$-\frac{\sqrt3}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Combinaison de cosinus et de sinus`, prompt: r`Pour $0<x<\frac{\pi}{2}$ et $\sin x=\frac{5}{13}$, que vaut $13\cos x-13\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p2-s2": [
    { title: r`Cosinus d'un angle opposé`, prompt: r`Que vaut $2\cos\left(-\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Reconnaître la parité`, prompt: r`Quelle égalité est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos(-x)=-\cos x$`, r`$\sin(-x)=\sin x$`, r`$\cos(-x)=\cos x$`, r`$\sin(-x)=\cos x$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Parité de la fonction cosinus`, prompt: r`Vrai ou faux : la fonction $x\mapsto \cos x$ est paire. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Affirmations sur la parité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $\cos(-x)=\cos x$.`, r`Pour tout réel $x$, $\sin(-x)=-\sin x$.`, r`La fonction sinus est paire.`, r`La fonction cosinus est paire.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Sinus d'un angle opposé`, prompt: r`Que vaut $\sin\left(-\frac{\pi}{6}\right)$ ?`, type: "qcm", options: [r`$\frac12$`, r`$-\frac12$`, r`$-\frac{\sqrt3}{2}$`, r`$\frac{\sqrt3}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Quatre fois un sinus opposé`, prompt: r`Que vaut $4\sin\left(-\frac{\pi}{6}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Somme de sinus opposés`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin(-x)+\sin x=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Somme de cosinus opposés`, prompt: r`Pour tout réel $x$, que vaut $\cos(-x)+\cos x$ ?`, type: "qcm", options: [r`$2\cos x$`, r`$\cos x$`, r`$0$`, r`$-2\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Égalités vraies pour tout réel`, prompt: r`Lesquelles des égalités suivantes sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos(-x)=\cos x$`, r`$\sin(-x)=-\sin x$`, r`$\cos(-x)+\cos x=2\cos x$`, r`$\sin(-x)+\sin x=2\sin x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur en un angle remarquable`, prompt: r`Que vaut $\cos(-\pi)+\sin(-\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Cosinus opposé et valeur connue`, prompt: r`On sait que $\cos x=\frac35$. Que vaut $5\cos(-x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Sinus opposé et valeur connue`, prompt: r`On sait que $\sin x=\frac45$. Que vaut $\sin(-x)$ ?`, type: "qcm", options: [r`$\frac45$`, r`$-\frac45$`, r`$\frac35$`, r`$-\frac35$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Cosinus et sinus opposés`, prompt: r`Vrai ou faux : pour tout réel $x$, $\cos(-x)+\sin(-x)=\cos x-\sin x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Combinaison numérique`, prompt: r`Que vaut $6\sin\left(-\frac{\pi}{6}\right)+3$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Parité des fonctions usuelles`, prompt: r`On pose $f(x)=\cos x$ et $g(x)=\sin x$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ est impaire et $g$ est paire.`, r`$f$ et $g$ sont paires.`, r`$f$ est paire et $g$ est impaire.`, r`$f$ et $g$ sont impaires.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Expression avec un sinus connu`, prompt: r`Pour un réel $x$ tel que $\sin x=\frac14$, que vaut $\cos(-x)-\cos x+4\sin(-x)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Conséquences de la parité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\cos(-x)=\cos x$ pour tout réel $x$.`, r`$\sin(-x)=-\sin x$ pour tout réel $x$.`, r`Si $\cos x=\frac12$, alors $\cos(-x)=-\frac12$.`, r`Si $\sin x=-\frac13$, alors $\sin(-x)=\frac13$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Symétrie de la courbe du sinus`, prompt: r`Vrai ou faux : la courbe de la fonction $x\mapsto \sin x$ est symétrique par rapport à l'origine du repère. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Calcul d'une somme d'angles opposés`, prompt: r`Que vaut $\sin\left(-\frac{\pi}{6}\right)+\cos\left(-\frac{\pi}{3}\right)$ ?`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$\frac12$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Simplification avec un sinus connu`, prompt: r`Pour un réel $x$ tel que $\sin x=-\frac35$, que vaut $5\left(\cos(-x)+\sin(-x)-\cos x\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p2-s3": [
    { title: r`Cosinus de deux tiers de pi`, prompt: r`Que vaut $2\cos\left(\frac{2\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Reconnaître la symétrie`, prompt: r`Quelles égalités traduisent la symétrie par rapport à l'axe des ordonnées pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$`, r`$\cos(\pi-x)=\cos x$ et $\sin(\pi-x)=-\sin x$`, r`$\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=-\sin x$`, r`$\cos(\pi-x)=\sin x$ et $\sin(\pi-x)=\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Sinus supplémentaire`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin(\pi-x)=\sin x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Affirmations sur les angles supplémentaires`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos(\pi-x)=-\cos x$.`, r`$\sin(\pi-x)=\sin x$.`, r`$\cos(\pi-x)=\cos x$.`, r`$\sin(\pi-x)=-\sin x$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Sinus de cinq sixièmes de pi`, prompt: r`Que vaut $\sin\left(\frac{5\pi}{6}\right)$ ?`, type: "qcm", options: [r`$\frac12$`, r`$-\frac12$`, r`$\frac{\sqrt3}{2}$`, r`$-\frac{\sqrt3}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Quatre sinus de cinq sixièmes de pi`, prompt: r`Que vaut $4\sin\left(\frac{5\pi}{6}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Opposés en cosinus`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos(\pi-x)+\cos x=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Cosinus de trois quarts de pi`, prompt: r`Que vaut $\cos\left(\frac{3\pi}{4}\right)$ ?`, type: "qcm", options: [r`$\frac{\sqrt2}{2}$`, r`$-\frac12$`, r`$-\frac{\sqrt2}{2}$`, r`$\frac12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Égalités vraies pour tout réel`, prompt: r`Lesquelles des égalités suivantes sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos(\pi-x)=-\cos x$`, r`$\sin(\pi-x)=\sin x$`, r`$\cos(\pi-x)+\cos x=0$`, r`$\sin(\pi-x)+\sin x=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Combinaison de deux angles`, prompt: r`Que vaut $\sin\left(\frac{5\pi}{6}\right)+\cos\left(\frac{2\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Sinus supplémentaire et valeur connue`, prompt: r`On sait que $\sin x=\frac35$. Que vaut $5\sin(\pi-x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Cosinus supplémentaire et valeur connue`, prompt: r`On sait que $\cos x=\frac45$. Que vaut $\cos(\pi-x)$ ?`, type: "qcm", options: [r`$\frac45$`, r`$\frac35$`, r`$-\frac35$`, r`$-\frac45$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Sinus de deux tiers de pi`, prompt: r`Vrai ou faux : $\sin\left(\frac{2\pi}{3}\right)=-\frac{\sqrt3}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Combinaison de sinus et de cosinus`, prompt: r`Que vaut $2\sin\left(\frac{5\pi}{6}\right)+4\cos\left(\frac{2\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Somme de cosinus supplémentaires`, prompt: r`Pour tout réel $x$, que vaut $\cos(\pi-x)+\cos x$ ?`, type: "qcm", options: [r`$0$`, r`$2\cos x$`, r`$-2\cos x$`, r`$2\sin x$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Cosinus supplémentaire et quart`, prompt: r`Pour un réel $x$ tel que $\cos x=\frac14$, que vaut $4\cos(\pi-x)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Propriétés avec un sinus connu`, prompt: r`Pour un réel $x$ tel que $\sin x=\frac34$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\sin(\pi-x)=\frac34$.`, r`$\cos(\pi-x)=\cos x$.`, r`$\sin(\pi-x)=\sin x$.`, r`$\cos(\pi-x)+\cos x=0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Récapitulatif des deux formules`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Somme de cosinus et de sinus`, prompt: r`Que vaut $\cos\left(\frac{3\pi}{4}\right)+\sin\left(\frac{3\pi}{4}\right)$ ?`, type: "qcm", options: [r`$-\sqrt2$`, r`$0$`, r`$\sqrt2$`, r`$\frac12$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Expression avec un sinus négatif`, prompt: r`Pour un réel $x$ tel que $\sin x=-\frac25$, que vaut $5\sin(\pi-x)+3\left(\cos(\pi-x)+\cos x\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p2-s4": [
    { title: r`Cosinus après un demi-tour`, prompt: r`On sait que $\cos x=\frac35$. Que vaut $5\cos(x+\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Reconnaître l'effet d'une demi-tour`, prompt: r`Quelles égalités sont vraies pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos(x+\pi)=\cos x$ et $\sin(x+\pi)=\sin x$`, r`$\cos(x+\pi)=-\cos x$ et $\sin(x+\pi)=\sin x$`, r`$\cos(x+\pi)=-\cos x$ et $\sin(x+\pi)=-\sin x$`, r`$\cos(x+\pi)=\sin x$ et $\sin(x+\pi)=\cos x$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cosinus et demi-tour`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos(x+\pi)+\cos x=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Affirmations sur le demi-tour`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos(x+\pi)=-\cos x$.`, r`$\sin(x+\pi)=-\sin x$.`, r`$\cos(x+\pi)=\cos x$.`, r`$\sin(x+\pi)=\sin x$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Sinus après une demi-tour`, prompt: r`On sait que $\sin x=\frac25$. Que vaut $5\sin(x+\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Sinus d'un angle augmenté de pi`, prompt: r`Pour $x=\frac{\pi}{6}$, que vaut $2\sin(x+\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Valeur exacte après un demi-tour`, prompt: r`Vrai ou faux : $\sin\left(\frac{\pi}{3}+\pi\right)=-\frac{\sqrt3}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Sinus de sept sixièmes de pi`, prompt: r`Que vaut $\sin\left(\frac{7\pi}{6}\right)$ ?`, type: "qcm", options: [r`$\frac12$`, r`$-\frac{\sqrt3}{2}$`, r`$\frac{\sqrt3}{2}$`, r`$-\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Demi-tour et périodicité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos(x+2\pi)=\cos x$.`, r`$\cos(x+\pi)=-\cos x$.`, r`$\sin(x+\pi)=\sin x$.`, r`$\sin(x+\pi)+\sin x=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Cosinus de quatre tiers de pi`, prompt: r`Que vaut $2\cos\left(\frac{4\pi}{3}\right)$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$\sqrt3$`, r`$-\sqrt3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Demi-tour et tours complets`, prompt: r`On sait que $\cos x=\frac23$. Que vaut $\cos(x+3\pi)$ ?`, type: "qcm", options: [r`$\frac23$`, r`$-\frac23$`, r`$\frac13$`, r`$-\frac13$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme de deux décalages`, prompt: r`Vrai ou faux : pour tout réel $x$, $\cos(x+2\pi)+\cos(x+\pi)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Sinus après trois demi-tours`, prompt: r`On sait que $\sin x=-\frac14$. Que vaut $4\sin(x+3\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Comparaison de décalages`, prompt: r`On sait que $\sin x=\frac35$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\sin(x+\pi)=-\frac35$.`, r`$\sin(x+2\pi)=-\frac35$.`, r`$\cos(x+\pi)=-\cos x$.`, r`$\sin(x+3\pi)=\frac35$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Valeur numérique d'un sinus décalé`, prompt: r`Que vaut $6\sin\left(\frac{\pi}{6}+\pi\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Cosinus après cinq demi-tours`, prompt: r`Pour tout réel $x$, que vaut $\cos(x+5\pi)$ ?`, type: "qcm", options: [r`$\cos x$`, r`$-\cos x$`, r`$\sin x$`, r`$-\sin x$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Trois demi-tours pour le sinus`, prompt: r`Vrai ou faux : pour tout réel $x$, $\sin(x+3\pi)=-\sin x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Cosinus négatif et décalage`, prompt: r`On sait que $\cos x=-\frac25$. Que vaut $5\cos(x+5\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Annulation d'une somme de cosinus`, prompt: r`Pour tout réel $x$, que vaut $\cos(x+\pi)+\cos x$ ?`, type: "qcm", options: [r`$0$`, r`$2\cos x$`, r`$-2\cos x$`, r`$2\sin x$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Expression avec un cosinus connu`, prompt: r`Pour un réel $x$ tel que $\cos x=\frac14$, que vaut $8\cos(x+5\pi)+3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p2-s5": [
    { title: r`Cosinus après un quart de tour`, prompt: r`On sait que $\sin x=\frac35$. Que vaut $5\cos\left(x+\frac{\pi}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Reconnaître un quart de tour positif`, prompt: r`Quelles égalités sont vraies pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos\left(x+\frac{\pi}{2}\right)=\sin x$ et $\sin\left(x+\frac{\pi}{2}\right)=\cos x$`, r`$\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ et $\sin\left(x+\frac{\pi}{2}\right)=-\cos x$`, r`$\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ et $\sin\left(x+\frac{\pi}{2}\right)=\cos x$`, r`$\cos\left(x+\frac{\pi}{2}\right)=\cos x$ et $\sin\left(x+\frac{\pi}{2}\right)=\sin x$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cosinus d'un angle complémentaire`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos\left(\frac{\pi}{2}-x\right)=\sin x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Affirmations sur le quart de tour`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos\left(x+\frac{\pi}{2}\right)=-\sin x$.`, r`$\sin\left(x+\frac{\pi}{2}\right)=\cos x$.`, r`$\cos\left(\frac{\pi}{2}-x\right)=-\sin x$.`, r`$\sin\left(\frac{\pi}{2}-x\right)=\cos x$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Sinus d'un quart de tour plus pi sur trois`, prompt: r`Que vaut $2\sin\left(\frac{\pi}{2}+\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Sinus après un quart de tour`, prompt: r`On sait que $\cos x=\frac14$. Que vaut $4\sin\left(x+\frac{\pi}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Sinus d'un angle complémentaire`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin\left(\frac{\pi}{2}-x\right)=\cos x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Cosinus de pi sur deux moins pi sur six`, prompt: r`Que vaut $\cos\left(\frac{\pi}{2}-\frac{\pi}{6}\right)$ ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac{\sqrt3}{2}$`, r`$-\frac12$`, r`$-\frac{\sqrt3}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Angles complémentaires`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos\left(\frac{\pi}{2}-x\right)=\sin x$.`, r`$\sin\left(\frac{\pi}{2}-x\right)=\cos x$.`, r`$\sin\left(x+\frac{\pi}{2}\right)=-\cos x$.`, r`$\cos\left(x+\frac{\pi}{2}\right)+\sin x=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Cosinus après un quart de tour`, prompt: r`On sait que $\sin x=\frac25$. Que vaut $\cos\left(x+\frac{\pi}{2}\right)$ ?`, type: "qcm", options: [r`$\frac25$`, r`$\frac35$`, r`$-\frac35$`, r`$-\frac25$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Sinus après trois quarts de tour`, prompt: r`Pour tout réel $x$, que vaut $\sin\left(x+\frac{3\pi}{2}\right)$ ?`, type: "qcm", options: [r`$\cos x$`, r`$-\cos x$`, r`$\sin x$`, r`$-\sin x$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme de deux cosinus`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos\left(x+\frac{\pi}{2}\right)+\cos\left(\frac{\pi}{2}-x\right)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Sinus après un quart de tour`, prompt: r`On sait que $\cos x=-\frac13$. Que vaut $3\sin\left(x+\frac{\pi}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Propriétés avec un sinus connu`, prompt: r`On sait que $\sin x=-\frac35$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\cos\left(x+\frac{\pi}{2}\right)=\frac35$.`, r`$\sin\left(x+\frac{\pi}{2}\right)=-\frac35$.`, r`$\cos\left(\frac{\pi}{2}-x\right)=-\frac35$.`, r`$\sin\left(\frac{\pi}{2}-x\right)=-\frac35$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Cosinus d'un angle complémentaire`, prompt: r`Que vaut $6\cos\left(\frac{\pi}{2}-\frac{\pi}{6}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Cosinus après cinq quarts de tour`, prompt: r`Pour tout réel $x$, que vaut $\cos\left(x+\frac{5\pi}{2}\right)$ ?`, type: "qcm", options: [r`$\sin x$`, r`$\cos x$`, r`$-\sin x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Sinus après cinq quarts de tour`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos\left(x+\frac{5\pi}{2}\right)=\sin x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Expression avec un sinus connu`, prompt: r`On sait que $\sin x=\frac23$. Que vaut $6\cos\left(x+\frac{5\pi}{2}\right)+1$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Annulation d'une somme`, prompt: r`Pour tout réel $x$, que vaut $\cos\left(x+\frac{\pi}{2}\right)+\sin x$ ?`, type: "qcm", options: [r`$0$`, r`$2\sin x$`, r`$-2\sin x$`, r`$2\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Combinaison de deux quarts de tour`, prompt: r`Pour un réel $x$ tel que $\sin x=\frac13$, que vaut $9\cos\left(x+\frac{3\pi}{2}\right)+6\cos\left(x+\frac{\pi}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p3-s0": [
    { title: r`Cosinus de $\frac{\pi}{3}$`, prompt: r`Quelle est la valeur exacte de $\cos\frac{\pi}{3}$ ?`, type: "qcm", options: [r`$\frac{1}{2}$`, r`$\frac{\sqrt{3}}{2}$`, r`$\frac{\sqrt{2}}{2}$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Sinus de $\frac{\pi}{6}$`, prompt: r`Quelle est la valeur exacte de $\sin\frac{\pi}{6}$ ? Donner le résultat sous forme décimale exacte.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Valeur de $\sin\frac{\pi}{2}$`, prompt: r`Que vaut $\sin\frac{\pi}{2}$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Quadrillage du premier quadrant`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $[0\,;\frac{\pi}{2}]$, le cosinus décroît de $1$ à $0$.`, r`Sur $[0\,;\frac{\pi}{2}]$, le sinus croît de $0$ à $1$.`, r`Pour tout $x$ de $[0\,;\frac{\pi}{2}]$, on a $\cos x \ge \sin x$.`, r`$\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Sinus de $\frac{\pi}{3}$`, prompt: r`Quelle est la valeur exacte de $\sin\frac{\pi}{3}$ ?`, type: "qcm", options: [r`$\frac{1}{2}$`, r`$\frac{\sqrt{3}}{2}$`, r`$\frac{\sqrt{2}}{2}$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calcul de $\cos\pi+\sin\frac{3\pi}{2}$`, prompt: r`Que vaut la somme $\cos\pi+\sin\frac{3\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Combinaison de sinus et de cosinus`, prompt: r`Que vaut $2\sin\frac{\pi}{6}+\cos\frac{\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Sens de variation du cosinus`, prompt: r`Sur $[0\,;\frac{\pi}{2}]$, le cosinus croît-il ou décroît-il ? Répondre par « croît » ou « décroît ».`, type: "short", answer: { type: "short", accepted: ["décroît"] }, difficulty: 2 },
    { title: r`Égalités entre sinus et cosinus`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos\frac{\pi}{4}=\sin\frac{\pi}{4}$`, r`$\cos\frac{\pi}{6}=\sin\frac{\pi}{3}$`, r`$\cos\frac{\pi}{3}=\sin\frac{\pi}{6}$`, r`$\cos\frac{\pi}{3}=\sin\frac{\pi}{3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Plus grande des quatre valeurs`, prompt: r`Parmi les quatre nombres suivants, lequel est le plus grand ?`, type: "qcm", options: [r`$\sin\frac{\pi}{6}$`, r`$\cos\frac{\pi}{3}$`, r`$\sin\frac{\pi}{4}$`, r`$\sin\frac{\pi}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Carré du plus grand de deux nombres`, prompt: r`On compare les nombres $\frac{\sqrt{2}}{2}$ et $\frac{\sqrt{3}}{2}$ en comparant leurs carrés. Quelle est la valeur du carré du plus grand de ces deux nombres ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Erreur sur la valeur de $\sin\frac{\pi}{3}$`, prompt: r`Un élève affirme que $\sin\frac{\pi}{3}=\frac{1}{2}$. Quelle proposition rectifie correctement cette erreur ?`, type: "qcm", options: [r`C'est exact : $\sin\frac{\pi}{3}=\frac{1}{2}$ car le côté opposé à l'angle de $\frac{\pi}{3}$ mesure la moitié de l'hypoténuse dans le triangle équilatéral coupé en deux.`, r`C'est faux : il faut écrire $\sin\frac{\pi}{3}=\frac{\sqrt{2}}{2}$.`, r`C'est faux : $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$ ; la valeur $\frac{1}{2}$ est celle de $\sin\frac{\pi}{6}$.`, r`C'est faux : $\sin\frac{\pi}{3}=1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Comparaison de $\sin\frac{\pi}{4}$ et $\cos\frac{\pi}{4}$`, prompt: r`Que peut-on dire de $\sin\frac{\pi}{4}$ et $\cos\frac{\pi}{4}$ : le premier est-il supérieur, inférieur ou égal au second ? Répondre par supérieur, inférieur ou égal.`, type: "short", answer: { type: "short", accepted: ["égal"] }, difficulty: 4 },
    { title: r`Origine géométrique des valeurs remarquables`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le triangle équilatéral coupé en deux par une hauteur donne les angles $\frac{\pi}{6}$ et $\frac{\pi}{3}$.`, r`Le triangle rectangle isocèle donne l'angle $\frac{\pi}{4}$.`, r`Dans le triangle équilatéral coupé en deux, on lit $\cos\frac{\pi}{6}=\frac{1}{2}$.`, r`Dans le triangle rectangle isocèle, $\sin\frac{\pi}{4}=\cos\frac{\pi}{4}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme de quatre sinus`, prompt: r`Que vaut $\sin 0+\sin\frac{\pi}{6}+\sin\frac{\pi}{2}+\sin\frac{3\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Quatre fois le carré de $\cos\frac{\pi}{6}$`, prompt: r`En utilisant la valeur exacte de $\cos\frac{\pi}{6}$, calculer $4\left(\cos\frac{\pi}{6}\right)^2$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Huit fois le carré de $\sin\frac{\pi}{4}$`, prompt: r`Que vaut $8\left(\sin\frac{\pi}{4}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Comparer $\frac{\sqrt{3}}{2}$ et $\frac{\sqrt{2}}{2}$`, prompt: r`En comparant les carrés de $\frac{\sqrt{3}}{2}$ et de $\frac{\sqrt{2}}{2}$, dire si $\frac{\sqrt{3}}{2}$ est supérieur ou inférieur à $\frac{\sqrt{2}}{2}$. Répondre par supérieur ou inférieur.`, type: "short", answer: { type: "short", accepted: ["supérieur"] }, difficulty: 5 },
    { title: r`Bilan sur les valeurs en $\frac{\pi}{2}$, $\pi$ et $\frac{3\pi}{2}$`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\cos\frac{\pi}{2}=0$ et $\sin\frac{\pi}{2}=1$.`, r`$\cos\pi=-1$ et $\sin\pi=0$.`, r`$\cos\frac{3\pi}{2}=1$ et $\sin\frac{3\pi}{2}=-1$.`, r`$\cos 0=0$ et $\sin 0=1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Somme des cinq cosinus de référence`, prompt: r`Que vaut $\cos 0+\cos\frac{\pi}{3}+\cos\frac{\pi}{2}+\cos\pi+\cos\frac{3\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p3-s1": [
    { title: r`Cosinus de $\frac{3\pi}{4}$`, prompt: r`Quelle est la valeur exacte de $\cos\frac{3\pi}{4}$ ?`, type: "qcm", options: [r`$\frac{\sqrt{2}}{2}$`, r`$-\frac{1}{2}$`, r`$-\frac{\sqrt{2}}{2}$`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Sinus de $\frac{7\pi}{6}$`, prompt: r`Que vaut $\sin\frac{7\pi}{6}$ ? Donner la valeur décimale exacte.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Sinus d'un angle négatif`, prompt: r`Que vaut $\sin\left(-\frac{\pi}{6}\right)$ ? Répondre par une fraction.`, type: "short", answer: { type: "short", accepted: ["-1/2"] }, difficulty: 1 },
    { title: r`Formules de symétrie vrai ou faux`, prompt: r`Quelles égalités sont vraies pour tout réel $a$ ?`, type: "multi", options: [r`$\cos(-a)=\cos a$`, r`$\sin(-a)=\sin a$`, r`$\sin(\pi-a)=\sin a$`, r`$\cos(\pi+a)=\cos a$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Quadrant de l'angle $\frac{7\pi}{6}$`, prompt: r`Dans quel quadrant du cercle trigonométrique se trouve le point associé à l'angle $\frac{7\pi}{6}$ ?`, type: "qcm", options: [r`le troisième quadrant`, r`le premier quadrant`, r`le deuxième quadrant`, r`le quatrième quadrant`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Cosinus de $\frac{5\pi}{3}$`, prompt: r`Que vaut $\cos\frac{5\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Combinaison de deux angles associés`, prompt: r`Que vaut $2\sin\frac{11\pi}{6}+3\cos\frac{5\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Vrai ou faux sur $\sin(\pi-a)$`, prompt: r`L'égalité $\sin(\pi-a)=-\sin a$ est-elle vraie pour tout réel $a$ ? Répondre par vraie ou fausse.`, type: "short", answer: { type: "short", accepted: ["fausse"] }, difficulty: 2 },
    { title: r`Écrire un angle sous une forme associée`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\frac{5\pi}{6}=\pi-\frac{\pi}{6}$`, r`$\frac{4\pi}{3}=\pi+\frac{\pi}{3}$`, r`$\frac{7\pi}{4}=2\pi-\frac{\pi}{4}$`, r`$\frac{3\pi}{4}=\pi+\frac{\pi}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Sinus de $\frac{3\pi}{4}$`, prompt: r`Quelle est la valeur exacte de $\sin\frac{3\pi}{4}$ ?`, type: "qcm", options: [r`$-\frac{\sqrt{2}}{2}$`, r`$\frac{\sqrt{2}}{2}$`, r`$-\frac{1}{2}$`, r`$\frac{\sqrt{3}}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Produit de deux sinus et cosinus associés`, prompt: r`Que vaut $\sin\frac{7\pi}{6}\times\cos\frac{5\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Repérer une erreur de signe en $\frac{2\pi}{3}$`, prompt: r`Un élève écrit $\sin\frac{2\pi}{3}=-\frac{\sqrt{3}}{2}$. Quelle proposition rectifie correctement cette erreur ?`, type: "qcm", options: [r`C'est exact : $\sin\frac{2\pi}{3}=-\frac{\sqrt{3}}{2}$.`, r`C'est faux : $\sin\frac{2\pi}{3}=\frac{\sqrt{3}}{2}$, car $\frac{2\pi}{3}$ est dans le deuxième quadrant où le sinus est positif.`, r`C'est faux : $\sin\frac{2\pi}{3}=-\frac{1}{2}$.`, r`C'est faux : $\sin\frac{2\pi}{3}=\frac{1}{2}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme d'un cosinus et d'un sinus associés`, prompt: r`Que vaut $\cos\frac{4\pi}{3}+\sin\frac{11\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Signe du sinus dans le troisième quadrant`, prompt: r`Pour un angle $x$ du troisième quadrant, le point $M(x)$ du cercle trigonométrique a une ordonnée négative. Le sinus d'un tel angle est-il positif ou négatif ? Répondre par positif ou négatif.`, type: "short", answer: { type: "short", accepted: ["négatif"] }, difficulty: 4 },
    { title: r`Astuce du tableau et signes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $x=\frac{k\pi}{6}$, les valeurs possibles de $\cos x$ sont $0$, $\pm\frac{1}{2}$, $\pm\frac{\sqrt{3}}{2}$ et $\pm 1$.`, r`Pour $x=\frac{k\pi}{4}$, les valeurs possibles de $\sin x$ sont $0$, $\pm\frac{\sqrt{2}}{2}$ et $\pm 1$.`, r`On a $\sin\frac{2\pi}{3}=-\frac{\sqrt{3}}{2}$ car $\frac{2\pi}{3}$ est dans le deuxième quadrant.`, r`L'angle $\frac{5\pi}{6}$ appartient au deuxième quadrant, où le cosinus est négatif.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme de trois sinus associés`, prompt: r`Que vaut $\sin\frac{7\pi}{6}+\sin\frac{11\pi}{6}+\sin\frac{3\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Carré d'une différence d'angles associés`, prompt: r`Que vaut $\left(2\cos\frac{5\pi}{3}-\sin\frac{7\pi}{6}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 5 },
    { title: r`Écrire $-\frac{\pi}{6}$ sous la forme $\frac{k\pi}{6}$`, prompt: r`L'angle $-\frac{\pi}{6}$ s'écrit $\frac{k\pi}{6}$ avec $k$ entier. Que vaut $k$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 5 },
    { title: r`Bilan sur les formules de symétrie`, prompt: r`Quelles égalités sont vraies pour tout réel $a$ ?`, type: "multi", options: [r`$\cos(\pi-a)=-\cos a$`, r`$\sin(\pi+a)=-\sin a$`, r`$\sin(2\pi-a)=\sin a$`, r`$\cos(-a)=\cos a$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Sinus de $-\frac{11\pi}{6}$ en deux étapes`, prompt: r`Que vaut $\sin\left(-\frac{11\pi}{6}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p4-s0": [
    { title: r`Solutions générales de $\cos x=\frac{1}{2}$`, prompt: r`On pose $\alpha=\frac{\pi}{3}$, de sorte que $\cos\alpha=\frac{1}{2}$. Quelle est l'ensemble des solutions de l'équation $\cos x=\frac{1}{2}$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$x=\frac{\pi}{3}+2k\pi$ ou $x=-\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+k\pi$ ou $x=-\frac{\pi}{3}+k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+2k\pi$ ou $x=\pi-\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=-\frac{\pi}{3}+2k\pi$ seulement, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de solutions de $\cos x=\frac{1}{2}$ sur $[0\,;2\pi]$`, prompt: r`Combien de solutions l'équation $\cos x=\frac{1}{2}$ possède-t-elle dans l'intervalle $[0\,;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Équation $\sin x=-\frac{3}{2}$`, prompt: r`L'équation $\sin x=-\frac{3}{2}$ admet-elle au moins une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Équations ayant au moins une solution`, prompt: r`Parmi les équations suivantes, lesquelles possèdent au moins une solution dans $\mathbb{R}$ ?`, type: "multi", options: [r`$\cos x=\frac{\sqrt{2}}{2}$`, r`$\sin x=1{,}2$`, r`$\cos x=-1$`, r`$\sin x=-\frac{3}{4}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Forme des solutions de $\sin x=b$`, prompt: r`Soit $b\in[-1\,;1]$ et $\beta$ un réel tel que $\sin\beta=b$. Quelle est la forme générale des solutions de l'équation $\sin x=b$ ?`, type: "qcm", options: [r`$x=\beta+2k\pi$ ou $x=-\beta+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\beta+2k\pi$ ou $x=\pi-\beta+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\beta+k\pi$ ou $x=\pi-\beta+k\pi$, $k\in\mathbb{Z}$`, r`$x=\beta+2k\pi$ seulement, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Solutions de $\sin x=\frac{\sqrt{3}}{2}$ sur $[0\,;\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=\frac{\sqrt{3}}{2}$ possède-t-elle dans l'intervalle $[0\,;\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Solutions de $\sin x=\frac{1}{2}$ sur $[0\,;\frac{\pi}{2}]$`, prompt: r`Combien de solutions l'équation $\sin x=\frac{1}{2}$ possède-t-elle dans l'intervalle $[0\,;\frac{\pi}{2}]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Vérifier qu'une valeur est solution`, prompt: r`L'équation $\cos x=\frac{\sqrt{3}}{2}$ admet-elle $x=\frac{\pi}{6}$ pour solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Interprétation géométrique de $\cos x=a$`, prompt: r`Soit $a\in[-1\,;1]$. Quelles affirmations sont vraies à propos de l'équation $\cos x=a$ ?`, type: "multi", options: [r`La droite d'équation $X=a$ coupe le cercle trigonométrique en deux points symétriques par rapport à l'axe des abscisses.`, r`Si $\cos\alpha=a$, les solutions sont $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$.`, r`La droite d'équation $X=a$ coupe le cercle trigonométrique en deux points symétriques par rapport à l'axe des ordonnées.`, r`L'équation $\cos x=-1$ possède des solutions réelles.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Symétrie pour l'équation $\sin x=b$`, prompt: r`La droite d'équation $Y=b$, avec $b\in[-1\,;1]$, coupe le cercle trigonométrique en deux points symétriques par rapport à :`, type: "qcm", options: [r`l'axe des abscisses`, r`la droite d'équation $y=x$`, r`l'axe des ordonnées`, r`l'origine du repère`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Solutions de $\sin x=\frac{1}{2}$ sur $[0\,;3\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=\frac{1}{2}$ possède-t-elle dans l'intervalle $[0\,;3\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Ensemble des solutions de $\cos x=\frac{\sqrt{2}}{2}$`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{R}$ de l'équation $\cos x=\frac{\sqrt{2}}{2}$ ?`, type: "qcm", options: [r`$x=\frac{\pi}{4}+2k\pi$ ou $x=\frac{3\pi}{4}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+k\pi$, $k\in\mathbb{Z}$`, r`$x=-\frac{\pi}{4}+k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+2k\pi$ ou $x=-\frac{\pi}{4}+2k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deuxième solution de $\sin x=\frac{\sqrt{2}}{2}$`, prompt: r`Les solutions de $\sin x=\frac{\sqrt{2}}{2}$ dans $[0\,;2\pi]$ sont $x=\frac{\pi}{4}$ et $x=\frac{k\pi}{4}$ avec $k$ entier. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Somme des deux solutions de $\sin x=\frac{\sqrt{2}}{2}$`, prompt: r`Les solutions de $\sin x=\frac{\sqrt{2}}{2}$ dans $[0\,;2\pi]$ sont $\frac{\pi}{4}$ et $\frac{3\pi}{4}$. Leur somme est-elle égale à $\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Familles de solutions de $\sin x=\frac{1}{2}$`, prompt: r`Quelles écritures donnent des solutions de l'équation $\sin x=\frac{1}{2}$ pour tout $k\in\mathbb{Z}$ ?`, type: "multi", options: [r`$x=\frac{\pi}{6}+2k\pi$`, r`$x=\frac{5\pi}{6}+2k\pi$`, r`$x=-\frac{\pi}{6}+2k\pi$`, r`$x=\frac{\pi}{6}+k\pi$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Solutions de $\cos x=\frac{\sqrt{3}}{2}$ sur $[0\,;4\pi]$`, prompt: r`Combien de solutions l'équation $\cos x=\frac{\sqrt{3}}{2}$ possède-t-elle dans l'intervalle $[0\,;4\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Plus petite solution positive de $\sin x=-\frac{1}{2}$`, prompt: r`La plus petite solution strictement positive de l'équation $\sin x=-\frac{1}{2}$ s'écrit $x=\frac{k\pi}{6}$ avec $k$ entier. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Symétrie des points d'abscisse $-\frac{\sqrt{3}}{2}$`, prompt: r`Les deux points du cercle trigonométrique d'abscisse $-\frac{\sqrt{3}}{2}$ sont symétriques par rapport à l'axe des ... Répondre par abscisses ou ordonnées.`, type: "short", answer: { type: "short", accepted: ["abscisses"] }, difficulty: 5 },
    { title: r`Théorème pour l'équation $\sin x=b$`, prompt: r`Soit $b\in[-1\,;1]$ et $\beta$ un réel tel que $\sin\beta=b$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les points du cercle d'ordonnée $b$ sont symétriques par rapport à l'axe des ordonnées.`, r`Les solutions sont $x=\beta+2k\pi$ ou $x=\pi-\beta+2k\pi$, $k\in\mathbb{Z}$.`, r`Pour $b=2$, l'équation admet deux solutions par période.`, r`Si $\beta$ est solution, alors $\pi-\beta$ est aussi solution.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Solutions de $\sin x=\frac{\sqrt{2}}{2}$ sur $[0\,;5\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=\frac{\sqrt{2}}{2}$ possède-t-elle dans l'intervalle $[0\,;5\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p4-s1": [
    { title: r`Équation $\sin x=0$`, prompt: r`Sur $\mathbb{R}$, l'équation $\sin x=0$ équivaut à :`, type: "qcm", options: [r`$x=k\pi$, $k\in\mathbb{Z}$`, r`$x=2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$`, r`$x=\pi+2k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Solutions de $\sin x=1$ sur $[0\,;2\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=1$ possède-t-elle dans l'intervalle $[0\,;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Solution de $\cos x=0$ pour $k=0$`, prompt: r`L'équation $\cos x=0$ a pour solutions $x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$. Pour $k=0$, quelle solution obtient-on ? Répondre sous la forme pi/2.`, type: "short", answer: { type: "short", accepted: ["pi/2"] }, difficulty: 1 },
    { title: r`Cas particuliers du cosinus et du sinus`, prompt: r`Quelles équivalences sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos x=1 \iff x=2k\pi$, $k\in\mathbb{Z}$`, r`$\cos x=-1 \iff x=\pi+2k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=1 \iff x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=0 \iff x=k\pi$, $k\in\mathbb{Z}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Équation $\cos x=0$`, prompt: r`Sur $\mathbb{R}$, l'équation $\cos x=0$ équivaut à :`, type: "qcm", options: [r`$x=\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=k\pi$, $k\in\mathbb{Z}$`, r`$x=\pi+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Solutions de $2\sin x-1=0$ sur $[0\,;4\pi]$`, prompt: r`Combien de solutions l'équation $2\sin x-1=0$ possède-t-elle dans l'intervalle $[0\,;4\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Plus petite solution positive de $\sin x=-\frac{\sqrt{2}}{2}$`, prompt: r`La plus petite solution strictement positive de l'équation $\sin x=-\frac{\sqrt{2}}{2}$ s'écrit $x=\frac{k\pi}{4}$ avec $k$ entier. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Équation $\sin x=1{,}5$`, prompt: r`L'équation $\sin x=1{,}5$ admet-elle une solution dans $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Cas particuliers du sinus`, prompt: r`Quelles équivalences sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\sin x=-1 \iff x=-\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=1 \iff x=\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=0 \iff x=2k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=-1 \iff x=-\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Équivalence $\cos x=\sin y$`, prompt: r`Parmi les congruences suivantes, laquelle définit une famille de solutions de l'équation $\cos x=\sin y$ pour tous réels $x$ et $y$ ?`, type: "qcm", options: [r`$x \equiv \frac{\pi}{2}+y \pmod{2\pi}$`, r`$x \equiv \pi-y \pmod{2\pi}$`, r`$x \equiv \frac{\pi}{2}-y \pmod{2\pi}$`, r`$x \equiv -y \pmod{2\pi}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Solutions de $\sin x=1$ sur $[0\,;3\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=1$ possède-t-elle dans l'intervalle $[0\,;3\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équation $2\cos x+\sqrt{2}=0$`, prompt: r`Quelles sont les solutions sur $\mathbb{R}$ de l'équation $2\cos x+\sqrt{2}=0$ ?`, type: "qcm", options: [r`$x=\frac{3\pi}{4}+2k\pi$ ou $x=\pi-\frac{3\pi}{4}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{3\pi}{4}+2k\pi$ ou $x=-\frac{3\pi}{4}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{3\pi}{4}+k\pi$ ou $x=-\frac{3\pi}{4}+k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+2k\pi$ ou $x=-\frac{\pi}{4}+2k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Solutions de $\cos x=-1$ sur $[0\,;6\pi]$`, prompt: r`Combien de solutions l'équation $\cos x=-1$ possède-t-elle dans l'intervalle $[0\,;6\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Vérifier une solution de $\sin x=-1$`, prompt: r`On sait que $x=-\frac{\pi}{2}$ est solution de $\sin x=-1$. Le réel $x=\frac{3\pi}{2}$ est-il aussi solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Pièges sur les cas particuliers et $\cos x=\sin y$`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $x \equiv \frac{\pi}{2}-y \pmod{2\pi}$, alors $\cos x=\sin y$.`, r`Si $x \equiv \frac{\pi}{2}+y \pmod{2\pi}$, alors $\cos x=\sin y$.`, r`Les solutions de $\cos x=\frac{\sqrt{3}}{2}$ sont $x=\frac{\pi}{6}+k\pi$, $k\in\mathbb{Z}$.`, r`Les solutions de $\sin x=\frac{1}{2}$ sont $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$, $k\in\mathbb{Z}$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Solutions de $\cos x=0$ sur $[0\,;5\pi]$`, prompt: r`Combien de solutions l'équation $\cos x=0$ possède-t-elle dans l'intervalle $[0\,;5\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Plus petite solution de $\cos x=\sin\frac{\pi}{5}$`, prompt: r`La plus petite solution strictement positive de l'équation $\cos x=\sin\frac{\pi}{5}$ s'écrit $x=\frac{k\pi}{10}$ avec $k$ entier. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Vérifier une solution de $\cos x=\sin\frac{\pi}{4}$`, prompt: r`L'équation $\cos x=\sin\frac{\pi}{4}$ admet-elle $x=\frac{\pi}{4}$ comme solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur les cas particuliers et $\cos x=\sin y$`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\cos x=-1 \iff x=\pi+2k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=-1 \iff x=-\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$`, r`L'écriture $x=\frac{\pi}{2}-y+2k\pi$, $k\in\mathbb{Z}$, donne des solutions de l'équation $\cos x=\sin y$.`, r`L'équation $\cos x=\frac{3}{2}$ possède deux solutions dans $[0\,;2\pi]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Solutions de $\sin x=-\frac{\sqrt{3}}{2}$ sur $[-2\pi\,;2\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=-\frac{\sqrt{3}}{2}$ possède-t-elle dans l'intervalle $[-2\pi\,;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p5-s0": [
    { title: r`Formule de $\cos(a+b)$`, prompt: r`Pour tous réels $a$ et $b$, l'égalité correcte est :`, type: "qcm", options: [r`$\cos(a+b)=\cos a\cos b-\sin a\sin b$`, r`$\cos(a+b)=\cos a\cos b+\sin a\sin b$`, r`$\cos(a+b)=\sin a\cos b-\cos a\sin b$`, r`$\cos(a+b)=\sin a\sin b-\cos a\cos b$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Formule de $\sin(a+b)$`, prompt: r`Pour tous réels $a$ et $b$, on a :`, type: "qcm", options: [r`$\sin(a+b)=\sin a\cos b-\cos a\sin b$`, r`$\sin(a+b)=\sin a\cos b+\cos a\sin b$`, r`$\sin(a+b)=\sin a\sin b+\cos a\cos b$`, r`$\sin(a+b)=\cos a\cos b-\sin a\sin b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $\sin\left(\frac{\pi}{2}-\frac{\pi}{3}\right)$`, prompt: r`En utilisant la formule d'addition du sinus, combien vaut $\sin\left(\frac{\pi}{2}-\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Signe de $\sin(a-b)$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\sin(a-b)=\sin a\cos b+\cos a\sin b$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Reconnaître $\sin(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\sin a\cos b-\cos a\sin b$ est égale à :`, type: "qcm", options: [r`$\sin(a+b)$`, r`$\cos(a-b)$`, r`$\sin(a-b)$`, r`$\cos(a+b)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur exacte de $\cos\left(\frac{\pi}{4}+\frac{\pi}{6}\right)$`, prompt: r`La valeur exacte de $\cos\left(\frac{\pi}{4}+\frac{\pi}{6}\right)$ est :`, type: "qcm", options: [r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$\frac{\sqrt3+1}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer $\sin\left(\frac{\pi}{4}+\frac{\pi}{4}\right)$`, prompt: r`En utilisant la formule d'addition du sinus, combien vaut $\sin\left(\frac{\pi}{4}+\frac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Signe dans $\cos(a-b)$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\cos(a-b)=\cos a\cos b-\sin a\sin b$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Reconnaître $\cos a\cos b+\sin a\sin b$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\cos a\cos b+\sin a\sin b$ est égale à :`, type: "qcm", options: [r`$\cos(a-b)$`, r`$\cos(a+b)$`, r`$\sin(a-b)$`, r`$\sin(a+b)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Égalités vraies pour tous réels`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos(a+b)=\cos a\cos b-\sin a\sin b$`, r`$\sin(a-b)=\sin a\cos b-\cos a\sin b$`, r`$\cos(a-b)=\cos a\cos b-\sin a\sin b$`, r`$\sin(a+b)=\sin a\sin b+\cos a\cos b$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Cosinus de $a+\frac{\pi}{3}$ connaissant $\cos a$`, prompt: r`On sait que $\cos a=\frac{1}{3}$ et que $a\in\left[0\,;\frac{\pi}{2}\right]$. Que vaut $\cos\left(a+\frac{\pi}{3}\right)$ ?`, type: "qcm", options: [r`$\frac{1-2\sqrt6}{6}$`, r`$\frac{1+2\sqrt6}{6}$`, r`$\frac{1-2\sqrt2}{6}$`, r`$\frac{1-\sqrt6}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Cosinus de $a+\pi$ connaissant $\sin a$`, prompt: r`On sait que $\sin a=\frac{3}{5}$ et que $a\in\left[0\,;\frac{\pi}{2}\right]$. Combien vaut $\cos(a+\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.8 }, difficulty: 3 },
    { title: r`Somme $\cos(a+b)+\cos(a-b)$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\cos(a+b)+\cos(a-b)=2\cos a\cos b$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Valeur de $\cos a\cos b-\sin a\sin b$`, prompt: r`On pose $a=\frac{\pi}{3}$ et $b=\frac{2\pi}{3}$. Combien vaut $\cos a\cos b-\sin a\sin b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Cosinus de $a+\frac{\pi}{2}$ en quadrature quatre`, prompt: r`On sait que $\cos a=\frac{3}{5}$ et que $a\in\left[\frac{3\pi}{2}\,;\,2\pi\right]$. Que vaut $\cos\left(a+\frac{\pi}{2}\right)$ ?`, type: "qcm", options: [r`$-\frac{4}{5}$`, r`$\frac{4}{5}$`, r`$\frac{3}{5}$`, r`$-\frac{3}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Sinus de $a+b$ avec $a$ aigu et $b$ obtus`, prompt: r`On sait que $\sin a=\frac{4}{5}$, $\cos a=\frac{3}{5}$, $\cos b=-\frac{4}{5}$ et que $b\in\left[\frac{\pi}{2}\,;\,\pi\right]$. Combien vaut $\sin(a+b)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.28 }, difficulty: 4 },
    { title: r`Somme $\sin(a+b)+\sin(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\sin(a+b)+\sin(a-b)$ est égale à :`, type: "qcm", options: [r`$2\cos a\sin b$`, r`$2\sin a\sin b$`, r`$2\cos a\cos b$`, r`$2\sin a\cos b$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Sommes et différences de cosinus et sinus`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos(a+b)+\cos(a-b)=2\cos a\cos b$`, r`$\sin(a+b)+\sin(a-b)=2\sin a\cos b$`, r`$\cos(a+b)-\cos(a-b)=-2\sin a\sin b$`, r`$\sin(a+b)-\sin(a-b)=2\cos a\cos b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Application de $\cos(a+b)+\cos(a-b)$`, prompt: r`On sait que $\cos a=\frac{3}{5}$ et $\cos b=\frac{4}{5}$. Combien vaut $\cos(a+b)+\cos(a-b)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 6 },
    { title: r`Calculs pour $a=\frac{5\pi}{6}$ et $b=\frac{\pi}{6}$`, prompt: r`On pose $a=\frac{5\pi}{6}$ et $b=\frac{\pi}{6}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos(a+b)=-1$`, r`$\sin(a+b)=0$`, r`$\sin(a-b)=\frac{1}{2}$`, r`$\cos(a-b)=-\frac{1}{2}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p5-s1": [
    { title: r`Coordonnées du point d'angle $a$`, prompt: r`Dans le repère orthonormé direct $(O;I;J)$, on note $A$ le point du cercle trigonométrique d'angle $a$. Quelles sont les coordonnées de $A$ ?`, type: "qcm", options: [r`$(\cos a\,;\sin a)$`, r`$(\sin a\,;\cos a)$`, r`$(\cos a\,;-\sin a)$`, r`$(-\cos a\,;\sin a)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coordonnées du point d'angle $a+b$`, prompt: r`Dans le repère orthonormé direct $(O;I;J)$, on note $B$ le point du cercle trigonométrique d'angle $a+b$. Quelles sont les coordonnées de $B$ ?`, type: "qcm", options: [r`$(\sin(a+b)\,;\cos(a+b))$`, r`$(\cos(a+b)\,;\sin(a+b))$`, r`$(\cos(a+b)\,;-\sin(a+b))$`, r`$(-\sin(a+b)\,;\cos(a+b))$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit scalaire pour $a=\frac{\pi}{3}$ et $b=\frac{\pi}{3}$`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $\frac{\pi}{3}$ et $B$ le point d'angle $\frac{2\pi}{3}$. Combien vaut le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Interprétation géométrique du produit scalaire`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $a$ et $B$ celui d'angle $a+b$. Vrai ou faux : le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ vaut $\cos b$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Produit scalaire par les coordonnées`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $a$ et $B$ celui d'angle $a+b$. Le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ calculé à l'aide des coordonnées vaut :`, type: "qcm", options: [r`$\sin a\sin(a+b)-\cos a\cos(a+b)$`, r`$\cos a\sin(a+b)+\sin a\cos(a+b)$`, r`$\cos a\cos(a+b)+\sin a\sin(a+b)$`, r`$\cos a\sin(a+b)-\sin a\cos(a+b)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Égalité obtenue par double calcul du produit scalaire`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $a$ et $B$ celui d'angle $a+b$. En écrivant le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ de deux manières, on obtient :`, type: "qcm", options: [r`$\cos a\cos(a+b)-\sin a\sin(a+b)=\cos b$`, r`$\sin a\cos(a+b)+\cos a\sin(a+b)=\cos b$`, r`$\cos a\cos(a+b)+\sin a\sin(a+b)=\sin b$`, r`$\cos a\cos(a+b)+\sin a\sin(a+b)=\cos b$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Produit scalaire pour $a=\frac{\pi}{2}$ et $b=\frac{2\pi}{3}$`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $\frac{\pi}{2}$ et $B$ le point d'angle $\frac{\pi}{2}+\frac{2\pi}{3}$. Combien vaut le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Passage de $a+b$ à $a-b$`, prompt: r`Vrai ou faux : pour obtenir les formules avec $a-b$, on remplace $b$ par $-b$ et on utilise $\cos(-b)=\cos b$ et $\sin(-b)=-\sin b$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Développement de $\cos(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\cos(a-b)$ est égale à :`, type: "qcm", options: [r`$\cos a\cos b-\sin a\sin b$`, r`$\cos a\cos b+\sin a\sin b$`, r`$\sin a\cos b-\cos a\sin b$`, r`$\sin a\sin b-\cos a\cos b$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Éléments de la configuration de la preuve`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $a$ et $B$ celui d'angle $a+b$ dans le repère orthonormé direct $(O;I;J)$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Le repère $(O;I;J)$ est orthonormé direct.`, r`Les vecteurs $\overrightarrow{OA}$ et $\overrightarrow{OB}$ ont pour norme $1$.`, r`L'angle orienté entre $\overrightarrow{OA}$ et $\overrightarrow{OB}$ a pour mesure $b$.`, r`Le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ vaut $\sin b$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Développement de $\sin(a-b)$`, prompt: r`En remplaçant $b$ par $-b$ dans la formule de $\sin(a+b)$, on obtient :`, type: "qcm", options: [r`$\sin(a-b)=\sin a\cos b+\cos a\sin b$`, r`$\sin(a-b)=\cos a\sin b-\sin a\cos b$`, r`$\sin(a-b)=\sin a\sin b-\cos a\cos b$`, r`$\sin(a-b)=\sin a\cos b-\cos a\sin b$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Produit scalaire pour $a=\frac{\pi}{4}$ et $b=\pi$`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $\frac{\pi}{4}$ et $B$ le point d'angle $\frac{5\pi}{4}$. Combien vaut le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Rotation d'un quart de tour et cosinus`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos\left(x+\frac{\pi}{2}\right)=\sin x$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Produit scalaire de deux points donnés par leurs coordonnées`, prompt: r`On note $A$ et $B$ les points du cercle trigonométrique de coordonnées respectives $\left(\frac{1}{2}\,;\,\frac{\sqrt3}{2}\right)$ et $\left(-\frac{\sqrt3}{2}\,;\,\frac{1}{2}\right)$. Combien vaut le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Rotation d'un quart de tour et sinus`, prompt: r`Quelle égalité traduit le fait qu'une rotation d'un quart de tour transforme le cosinus en sinus ?`, type: "qcm", options: [r`$\sin\left(x+\frac{\pi}{2}\right)=\cos x$`, r`$\sin\left(x+\frac{\pi}{2}\right)=-\cos x$`, r`$\cos\left(x+\frac{\pi}{2}\right)=\sin x$`, r`$\cos\left(x+\frac{\pi}{2}\right)=\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Arrondi du produit scalaire pour $a=\frac{\pi}{6}$ et $b=\frac{\pi}{4}$`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $\frac{\pi}{6}$ et $B$ le point d'angle $\frac{5\pi}{12}$. Combien vaut le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.71, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Expression avec un décalage de $\frac{\pi}{2}$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\cos\left(a+\frac{\pi}{2}\right)\cos b-\sin\left(a+\frac{\pi}{2}\right)\sin b$ est égale à :`, type: "qcm", options: [r`$\sin(a-b)$`, r`$\sin(a+b)$`, r`$-\sin(a+b)$`, r`$-\cos(a+b)$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Parité, imparité et formules avec $a-b$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour tous réels $a$ et $b$, $\cos(a-b)=\cos a\cos b+\sin a\sin b$.`, r`Pour tous réels $a$ et $b$, $\sin(a-b)=\sin a\cos b-\cos a\sin b$.`, r`La fonction sinus est paire, c'est-à-dire $\sin(-b)=-\sin b$.`, r`Pour tout réel $b$, $\cos(-b)=\cos b$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Retrouver $b$ à partir du produit scalaire`, prompt: r`On note $A$ le point d'angle $\frac{\pi}{6}$ et $B$ le point d'angle $\frac{\pi}{6}+b$, où $b\in\left]0\,;\,\pi\right[$. On sait que $\overrightarrow{OA}\cdot\overrightarrow{OB}=\frac{1}{2}$ et que $b$ s'écrit $\frac{\pi}{k}$ avec $k$ entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Configuration pour $a=\frac{\pi}{3}$ et $b=\frac{\pi}{2}$`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $a=\frac{\pi}{3}$ et $B$ le point d'angle $a+b$ avec $b=\frac{\pi}{2}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$A$ a pour coordonnées $\left(\frac{1}{2}\,;\,\frac{\sqrt3}{2}\right)$.`, r`$\overrightarrow{OA}\cdot\overrightarrow{OB}=0$.`, r`$B$ a pour coordonnées $\left(\frac{\sqrt3}{2}\,;\,\frac{1}{2}\right)$.`, r`Les droites $(OA)$ et $(OB)$ sont perpendiculaires.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p5-s2": [
    { title: r`Formule de $\cos 2a$ par duplication`, prompt: r`En prenant $b=a$ dans la formule $\cos(a+b)=\cos a\cos b-\sin a\sin b$, on obtient :`, type: "qcm", options: [r`$\cos 2a=\cos^2 a+\sin^2 a$`, r`$\cos 2a=\cos^2 a-\sin^2 a$`, r`$\cos 2a=\sin^2 a-\cos^2 a$`, r`$\cos 2a=2\sin a\cos a$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Formule de $\sin 2a$ par duplication`, prompt: r`En prenant $b=a$ dans la formule $\sin(a+b)=\sin a\cos b+\cos a\sin b$, on obtient :`, type: "qcm", options: [r`$\sin 2a=2\sin a$`, r`$\sin 2a=\cos^2 a-\sin^2 a$`, r`$\sin 2a=2\sin a\cos a$`, r`$\sin 2a=\sin^2 a+\cos^2 a$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $\cos\frac{2\pi}{3}$ par duplication`, prompt: r`En utilisant la formule $\cos 2a=2\cos^2 a-1$, combien vaut $\cos\frac{2\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Formule de $\sin^2 x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin^2 x=\frac{1-\cos 2x}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Reconnaître $2\cos^2 a-1$`, prompt: r`Pour tout réel $a$, l'expression $2\cos^2 a-1$ est égale à :`, type: "qcm", options: [r`$\cos 2a$`, r`$\sin 2a$`, r`$-\cos 2a$`, r`$2\sin^2 a-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Cosinus double connaissant $\cos a$`, prompt: r`On sait que $\cos a=\frac{1}{3}$. Combien vaut $\cos 2a$ ?`, type: "qcm", options: [r`$\frac{7}{9}$`, r`$-\frac{2}{9}$`, r`$-\frac{1}{9}$`, r`$-\frac{7}{9}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Cosinus double connaissant $\sin a$`, prompt: r`On sait que $\sin a=\frac{1}{4}$ et que $a\in\left[0\,;\frac{\pi}{2}\right]$. Combien vaut $\cos 2a$ ?`, type: "numeric", answer: { type: "numeric", value: 0.875 }, difficulty: 2 },
    { title: r`Formule de $\sin 2a$ sans le facteur 2`, prompt: r`Vrai ou faux : pour tout réel $a$, on a $\sin 2a=\sin a\cos a$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Reconnaître $\cos^2 x$`, prompt: r`Pour tout réel $x$, l'expression $\cos^2 x$ est égale à :`, type: "qcm", options: [r`$\frac{1-\cos 2x}{2}$`, r`$\frac{1+\cos 2x}{2}$`, r`$1+\cos 2x$`, r`$\frac{\cos 2x}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Égalités de duplication`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $a$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos 2a=2\cos^2 a-1$`, r`$\cos 2a=1-2\sin^2 a$`, r`$\sin 2a=2\sin a\cos a$`, r`$\cos 2a=\cos^2 a+\sin^2 a$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Sinus double avec deux valeurs données`, prompt: r`On sait que $\cos a=\frac{4}{5}$ et $\sin a=\frac{3}{5}$. Combien vaut $\sin 2a$ ?`, type: "qcm", options: [r`$\frac{12}{25}$`, r`$\frac{7}{25}$`, r`$-\frac{24}{25}$`, r`$\frac{24}{25}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculer $2\sin\frac{\pi}{8}\cos\frac{\pi}{8}$`, prompt: r`En utilisant la formule de duplication, combien vaut $2\sin\frac{\pi}{8}\cos\frac{\pi}{8}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.71, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Différence $\cos^2 x-\sin^2 x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos^2 x-\sin^2 x=\cos 2x$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Sinus double connaissant $\cos x$`, prompt: r`On sait que $\cos x=\frac{1}{4}$ et que $x\in\left[0\,;\frac{\pi}{2}\right]$. Combien vaut $\sin 2x$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.48, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Cosinus carré connaissant $\cos 2x$`, prompt: r`On sait que $\cos 2x=\frac{1}{3}$. Combien vaut $\cos^2 x$ ?`, type: "qcm", options: [r`$\frac{1}{3}$`, r`$\frac{1}{6}$`, r`$\frac{2}{3}$`, r`$\frac{4}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Sinus de $2x$ pour $x$ obtus`, prompt: r`On sait que $\sin x=\frac{3}{5}$ et que $x\in\left[\frac{\pi}{2}\,;\pi\right]$. Combien vaut $\sin 2x$ ?`, type: "numeric", answer: { type: "numeric", value: -0.96 }, difficulty: 4 },
    { title: r`Simplifier $\cos^4 x-\sin^4 x$`, prompt: r`Pour tout réel $x$, l'expression $\cos^4 x-\sin^4 x$ est égale à :`, type: "qcm", options: [r`$\cos 2x$`, r`$\sin 2x$`, r`$1$`, r`$\cos^2 2x$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Formules de $\cos^2 x$ et $\sin^2 x$`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $x$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos^2 x=\frac{1+\cos 2x}{2}$`, r`$\sin^2 x=\frac{1-\cos 2x}{2}$`, r`$\cos 2x=1-2\cos^2 x$`, r`$\sin 2x=2\sin x\cos x$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Retrouver $\sin 2a$ à partir de $\sin a+\cos a$`, prompt: r`On sait que $\sin a+\cos a=\frac{1}{2}$. Combien vaut $\sin 2a$ ?`, type: "numeric", answer: { type: "numeric", value: -0.75 }, difficulty: 6 },
    { title: r`Vérifications pour $\cos a=\frac{3}{5}$ et $\sin a=\frac{4}{5}$`, prompt: r`On sait que $\cos a=\frac{3}{5}$ et $\sin a=\frac{4}{5}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos 2a=-\frac{7}{25}$`, r`$\sin 2a=\frac{24}{25}$`, r`$\cos^2 a=\frac{1+\cos 2a}{2}$`, r`$\sin 2a=\frac{12}{25}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p5-s3": [
    { title: r`Décomposer $\frac{11\pi}{12}$`, prompt: r`Pour calculer $\cos\frac{11\pi}{12}$ avec les formules d'addition, quelle décomposition peut-on utiliser ?`, type: "qcm", options: [r`$\frac{11\pi}{12}=\frac{\pi}{3}+\frac{\pi}{4}$`, r`$\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$`, r`$\frac{11\pi}{12}=\frac{\pi}{2}+\frac{\pi}{4}$`, r`$\frac{11\pi}{12}=\frac{5\pi}{6}+\frac{\pi}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur exacte de $\cos\frac{5\pi}{12}$`, prompt: r`La valeur exacte de $\cos\frac{5\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt3+1}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Arrondi de $\sin\frac{7\pi}{12}$`, prompt: r`En écrivant $\frac{7\pi}{12}=\frac{\pi}{3}+\frac{\pi}{4}$, combien vaut $\sin\frac{7\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.97, tolerance: 0.005 }, difficulty: 1 },
    { title: r`Décomposition de $\frac{5\pi}{12}$`, prompt: r`Vrai ou faux : pour calculer $\sin\frac{5\pi}{12}$, on peut écrire $\frac{5\pi}{12}=\frac{\pi}{6}+\frac{\pi}{4}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Valeur exacte de $\sin\frac{11\pi}{12}$`, prompt: r`La valeur exacte de $\sin\frac{11\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$\frac{1-\sqrt3}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur exacte de $\cos\frac{11\pi}{12}$`, prompt: r`La valeur exacte de $\cos\frac{11\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$-\frac{\sqrt6+\sqrt2}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Arrondi de $\cos\frac{13\pi}{12}$`, prompt: r`En écrivant $\frac{13\pi}{12}=\frac{3\pi}{4}+\frac{\pi}{3}$, combien vaut $\cos\frac{13\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: -0.97, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Décomposition erronée de $\frac{11\pi}{12}$`, prompt: r`Vrai ou faux : on a $\cos\frac{11\pi}{12}=\cos\frac{\pi}{3}\cos\frac{\pi}{4}-\sin\frac{\pi}{3}\sin\frac{\pi}{4}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Valeur exacte de $\sin\frac{13\pi}{12}$`, prompt: r`La valeur exacte de $\sin\frac{13\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$-\frac{\sqrt6+\sqrt2}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Décompositions en angles remarquables`, prompt: r`Parmi les décompositions suivantes, lesquelles sont correctes ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\frac{5\pi}{12}=\frac{\pi}{6}+\frac{\pi}{4}$`, r`$\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$`, r`$\frac{13\pi}{12}=\frac{3\pi}{4}+\frac{\pi}{3}$`, r`$\frac{7\pi}{12}=\frac{\pi}{2}+\frac{\pi}{3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur exacte de $\sin\frac{17\pi}{12}$`, prompt: r`En écrivant $\frac{17\pi}{12}=\frac{7\pi}{6}+\frac{\pi}{4}$, la valeur exacte de $\sin\frac{17\pi}{12}$ est :`, type: "qcm", options: [r`$-\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$-\frac{\sqrt6-\sqrt2}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Arrondi de $\cos\frac{17\pi}{12}$`, prompt: r`En écrivant $\frac{17\pi}{12}=\frac{7\pi}{6}+\frac{\pi}{4}$, combien vaut $\cos\frac{17\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: -0.26, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Propriété $\sin(\pi+x)=-\sin x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin(\pi+x)=-\sin x$ ; ainsi $\sin\frac{13\pi}{12}=-\sin\frac{\pi}{12}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Somme $\sin\frac{17\pi}{12}+\sin\frac{7\pi}{12}$`, prompt: r`Combien vaut $\sin\frac{17\pi}{12}+\sin\frac{7\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Angle dont le cosinus vaut $\frac{\sqrt6-\sqrt2}{4}$`, prompt: r`Quel réel $x$ de l'intervalle $\left[0\,;\,\pi\right]$ vérifie $\cos x=\frac{\sqrt6-\sqrt2}{4}$ ?`, type: "qcm", options: [r`$\frac{\pi}{12}$`, r`$\frac{5\pi}{12}$`, r`$\frac{7\pi}{12}$`, r`$\frac{11\pi}{12}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Expression trigonométrique pour $\frac{7\pi}{12}$ et $\frac{\pi}{12}$`, prompt: r`Combien vaut $\cos\frac{7\pi}{12}\cos\frac{\pi}{12}-\sin\frac{7\pi}{12}\sin\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Égalité vraie parmi quatre valeurs exactes`, prompt: r`Parmi les égalités suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$\cos\frac{11\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\sin\frac{13\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\cos\frac{7\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\sin\frac{11\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Valeurs exactes pour $\frac{13\pi}{12}$ et $\frac{17\pi}{12}$`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos\frac{13\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$`, r`$\sin\frac{17\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$`, r`$\cos\frac{17\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\sin\frac{13\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Expression trigonométrique pour $\frac{11\pi}{12}$ et $\frac{\pi}{12}$`, prompt: r`Combien vaut $\cos\frac{11\pi}{12}\cos\frac{\pi}{12}-\sin\frac{11\pi}{12}\sin\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
    { title: r`Synthèse autour de $x=\frac{13\pi}{12}$`, prompt: r`On pose $x=\frac{13\pi}{12}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos x=-\frac{\sqrt6+\sqrt2}{4}$`, r`$\sin x=\frac{\sqrt2-\sqrt6}{4}$`, r`$x=\pi+\frac{\pi}{12}$`, r`$\cos x+\sin x=\frac{\sqrt6}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p5-s4": [
    { title: r`Produit de deux cosinus`, prompt: r`Pour tous réels $a$ et $b$, le produit $\cos a\cos b$ est égal à :`, type: "qcm", options: [r`$\frac{\cos(a+b)-\cos(a-b)}{2}$`, r`$\frac{\sin(a+b)+\sin(a-b)}{2}$`, r`$\frac{\cos(a+b)+\cos(a-b)}{2}$`, r`$\frac{\cos(a-b)-\cos(a+b)}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit de deux sinus`, prompt: r`Pour tous réels $a$ et $b$, le produit $\sin a\sin b$ est égal à :`, type: "qcm", options: [r`$\frac{\cos(a+b)+\cos(a-b)}{2}$`, r`$\frac{\cos(a+b)-\cos(a-b)}{2}$`, r`$\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\frac{\cos(a-b)-\cos(a+b)}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Calculer $\cos\frac{\pi}{4}\cos\frac{\pi}{4}$`, prompt: r`Combien vaut le produit $\cos\frac{\pi}{4}\cos\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Formule de $\cos a\cos b$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Produit $\sin a\cos b$`, prompt: r`Pour tous réels $a$ et $b$, le produit $\sin a\cos b$ est égal à :`, type: "qcm", options: [r`$\frac{\sin(a+b)+\sin(a-b)}{2}$`, r`$\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\frac{\cos(a+b)+\cos(a-b)}{2}$`, r`$\frac{\cos(a-b)-\cos(a+b)}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reconnaître $\sin a\sin b$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\frac{\cos(a-b)-\cos(a+b)}{2}$ est égale à :`, type: "qcm", options: [r`$\cos a\cos b$`, r`$\sin a\cos b$`, r`$\cos a\sin b$`, r`$\sin a\sin b$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calculer $\sin\frac{\pi}{3}\cos\frac{\pi}{6}$`, prompt: r`Combien vaut le produit $\sin\frac{\pi}{3}\cos\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Formule de $\sin a\cos b$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Produit $\cos a\sin b$`, prompt: r`Pour tous réels $a$ et $b$, le produit $\cos a\sin b$ est égal à :`, type: "qcm", options: [r`$\frac{\sin(a+b)+\sin(a-b)}{2}$`, r`$\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\frac{\sin(a-b)-\sin(a+b)}{2}$`, r`$\frac{\cos(a-b)-\cos(a+b)}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Formules de produit`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$`, r`$\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$`, r`$\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$`, r`$\cos a\sin b=\frac{\sin(a+b)+\sin(a-b)}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $\sin\frac{5\pi}{12}\sin\frac{\pi}{12}$`, prompt: r`Combien vaut le produit $\sin\frac{5\pi}{12}\sin\frac{\pi}{12}$ ?`, type: "qcm", options: [r`$-\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$\frac{1}{4}$`, r`$\frac{\sqrt3}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calculer $\cos\frac{7\pi}{12}\cos\frac{\pi}{12}$`, prompt: r`Combien vaut le produit $\cos\frac{7\pi}{12}\cos\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Arrondi de $\sin\frac{7\pi}{12}\cos\frac{\pi}{12}$`, prompt: r`Combien vaut le produit $\sin\frac{7\pi}{12}\cos\frac{\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.93, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Signe de la formule $\sin a\sin b$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\sin a\sin b=\frac{\cos(a+b)-\cos(a-b)}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Égalités de produit à vérifier`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$`, r`$\sin a\cos b=\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Produit $\cos\left(x+\frac{\pi}{3}\right)\cos\left(x-\frac{\pi}{3}\right)$`, prompt: r`Pour tout réel $x$, l'expression $\cos\left(x+\frac{\pi}{3}\right)\cos\left(x-\frac{\pi}{3}\right)$ est égale à :`, type: "qcm", options: [r`$\frac{1}{2}\cos 2x+\frac{1}{4}$`, r`$\frac{1}{2}\cos 2x-\frac{1}{4}$`, r`$\cos 2x-\frac{1}{4}$`, r`$\frac{1}{2}\cos 2x-\frac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Arrondi de $\cos\frac{5\pi}{12}\sin\frac{\pi}{12}$`, prompt: r`Combien vaut le produit $\cos\frac{5\pi}{12}\sin\frac{\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.07, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Formules de produit avec le facteur 2`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$2\cos a\cos b=\cos(a+b)+\cos(a-b)$`, r`$2\sin a\sin b=\cos(a-b)-\cos(a+b)$`, r`$2\sin a\cos b=\sin(a+b)-\sin(a-b)$`, r`$2\cos a\sin b=\sin(a+b)-\sin(a-b)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Produit $\cos(a+b)\cos(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, le produit $\cos(a+b)\cos(a-b)$ est égal à :`, type: "qcm", options: [r`$\frac{\cos 2a-\cos 2b}{2}$`, r`$\frac{\sin 2a+\sin 2b}{2}$`, r`$\cos 2a+\cos 2b$`, r`$\frac{\cos 2a+\cos 2b}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Arrondi de $\cos\frac{\pi}{8}\sin\frac{\pi}{8}$`, prompt: r`Combien vaut le produit $\cos\frac{\pi}{8}\sin\frac{\pi}{8}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.35, tolerance: 0.005 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p6-s0": [
    { title: r`Définition de la tangente`, prompt: r`Pour $x\not\equiv\frac{\pi}{2}\pmod{\pi}$, la tangente de $x$ est définie par :`, type: "qcm", options: [r`$\tan x=\frac{\cos x}{\sin x}$`, r`$\tan x=\frac{\sin x}{\cos x}$`, r`$\tan x=\frac{1}{\cos x}$`, r`$\tan x=-\frac{\sin x}{\cos x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $\tan 0$`, prompt: r`Combien vaut $\tan 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Valeur de $\tan\frac{\pi}{3}$`, prompt: r`Combien vaut $\tan\frac{\pi}{3}$ ?`, type: "qcm", options: [r`$1$`, r`$\frac{\sqrt3}{3}$`, r`$\sqrt3$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $\tan\frac{\pi}{4}$`, prompt: r`Vrai ou faux : on a $\tan\frac{\pi}{4}=1$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Arrondi de $\tan\frac{\pi}{6}$`, prompt: r`Combien vaut $\tan\frac{\pi}{6}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.58, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Domaine de définition de la tangente`, prompt: r`La tangente $\tan x$ est définie pour les réels $x$ tels que :`, type: "qcm", options: [r`$x\ne k\pi$ avec $k\in\mathbb{Z}$`, r`$x\ne\frac{\pi}{2}+k\pi$ avec $k\in\mathbb{Z}$`, r`$x\ne\frac{\pi}{2}+2k\pi$ avec $k\in\mathbb{Z}$`, r`$x\ne\frac{\pi}{4}+k\pi$ avec $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Arrondi de $\tan\left(-\frac{\pi}{3}\right)$`, prompt: r`Combien vaut $\tan\left(-\frac{\pi}{3}\right)$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: -1.73, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Période de la tangente`, prompt: r`Vrai ou faux : pour tout réel $x$ où elle est définie, $\tan(x+\pi)=\tan x$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Formule de $\tan 2a$`, prompt: r`Pour tout réel $a$ où les tangentes sont définies, $\tan 2a$ est égal à :`, type: "qcm", options: [r`$\frac{2\tan a}{1+\tan^2 a}$`, r`$2\tan a$`, r`$\frac{1-\tan^2 a}{2\tan a}$`, r`$\frac{2\tan a}{1-\tan^2 a}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeurs remarquables de la tangente`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\tan 0=0$`, r`$\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$`, r`$\tan\frac{\pi}{4}=1$`, r`$\tan\frac{\pi}{3}=\frac{\sqrt3}{3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Formule de $\tan(a+b)$`, prompt: r`Pour tous réels $a$ et $b$ où les tangentes sont définies et $1-\tan a\tan b\ne0$, $\tan(a+b)$ est égal à :`, type: "qcm", options: [r`$\frac{\tan a-\tan b}{1+\tan a\tan b}$`, r`$\frac{\tan a+\tan b}{1+\tan a\tan b}$`, r`$\frac{\tan a+\tan b}{1-\tan a\tan b}$`, r`$\frac{\tan a-\tan b}{1-\tan a\tan b}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Arrondi de $\tan\frac{5\pi}{12}$`, prompt: r`En écrivant $\frac{5\pi}{12}=\frac{\pi}{6}+\frac{\pi}{4}$, combien vaut $\tan\frac{5\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 3.73, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Lien entre tangente et cosinus`, prompt: r`Vrai ou faux : pour tout réel $x$ où $\tan x$ est définie, on a $1+\tan^2 x=\frac{1}{\cos^2 x}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Propriétés de la tangente`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies là où les tangentes sont définies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\tan(a-b)=\frac{\tan a-\tan b}{1+\tan a\tan b}$`, r`$\tan 2a=\frac{2\tan a}{1-\tan^2 a}$`, r`$\tan(-x)=\tan x$`, r`$\tan(x+\pi)=\tan x$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Tangente connaissant le cosinus`, prompt: r`On sait que $\cos x=\frac{1}{3}$ et que $\sin x>0$. Combien vaut $\tan x$ ?`, type: "qcm", options: [r`$\sqrt2$`, r`$2\sqrt2$`, r`$\frac{2\sqrt2}{3}$`, r`$\frac{\sqrt2}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Calculer $\tan 2x$ connaissant $\tan x$`, prompt: r`On sait que $\tan x=2$. Combien vaut $\tan 2x$ ?`, type: "qcm", options: [r`$-\frac{4}{3}$`, r`$\frac{4}{3}$`, r`$-\frac{3}{4}$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Arrondi du cosinus connaissant la tangente`, prompt: r`On sait que $\tan x=2$ et que $x\in\left]\pi\,;\,\frac{3\pi}{2}\right[$. Combien vaut $\cos x$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: -0.45, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Formule de $\tan(a-b)$`, prompt: r`Pour tous réels $a$ et $b$ où les tangentes sont définies et $1+\tan a\tan b\ne0$, $\tan(a-b)$ est égal à :`, type: "qcm", options: [r`$\frac{\tan a+\tan b}{1-\tan a\tan b}$`, r`$\frac{\tan a-\tan b}{1-\tan a\tan b}$`, r`$\frac{\tan a+\tan b}{1+\tan a\tan b}$`, r`$\frac{\tan a-\tan b}{1+\tan a\tan b}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Définition, parité et formule fondamentale`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies là où les tangentes sont définies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\tan x=\frac{\sin x}{\cos x}$`, r`$1+\tan^2 x=\frac{1}{\cos^2 x}$`, r`$\tan(-x)=-\tan x$`, r`$\tan(\pi-x)=\tan x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Arrondi de $\tan\frac{\pi}{12}$`, prompt: r`En écrivant $\frac{\pi}{12}=\frac{\pi}{4}-\frac{\pi}{6}$, combien vaut $\tan\frac{\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.27, tolerance: 0.005 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p6-s1": [
    { title: r`Solutions de $\tan x=\tan\alpha$`, prompt: r`Pour un réel $\alpha$ donné, les solutions de l'équation $\tan x=\tan\alpha$ sont :`, type: "qcm", options: [r`$x=\alpha+2n\pi$, $n\in\mathbb{Z}$`, r`$x=-\alpha+n\pi$, $n\in\mathbb{Z}$`, r`$x=\alpha+n\pi$, $n\in\mathbb{Z}$`, r`$x=\alpha+\frac{n\pi}{2}$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Plus petite solution positive de $\tan x=1$`, prompt: r`La plus petite solution strictement positive de $\tan x=1$ s'écrit $\frac{\pi}{k}$ avec $k$ entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Solutions de $\tan x=0$`, prompt: r`Les solutions de l'équation $\tan x=0$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{2}+n\pi$, $n\in\mathbb{Z}$`, r`$x=n\pi$, $n\in\mathbb{Z}$`, r`$x=2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solutions de $\tan x=1$`, prompt: r`Vrai ou faux : les solutions de l'équation $\tan x=1$ sont $x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Solutions de $\tan x=\sqrt3$`, prompt: r`Les solutions de l'équation $\tan x=\sqrt3$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{2\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Solution de $\tan x=-1$ dans un intervalle`, prompt: r`Dans l'intervalle $\left]-\frac{\pi}{2}\,;\,\frac{\pi}{2}\right[$, l'équation $\tan x=-1$ a pour solution :`, type: "qcm", options: [r`$\frac{\pi}{4}$`, r`$\frac{3\pi}{4}$`, r`$-\frac{\pi}{4}$`, r`$-\frac{\pi}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Plus petite solution positive de $\tan x=-1$`, prompt: r`La plus petite solution strictement positive de $\tan x=-1$ s'écrit $\frac{k\pi}{4}$ avec $k$ entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Période dans les solutions de $\tan x=\sqrt3$`, prompt: r`Vrai ou faux : les solutions de l'équation $\tan x=\sqrt3$ sont $x=\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Solutions de $\tan x=-\frac{1}{\sqrt3}$`, prompt: r`Les solutions de l'équation $\tan x=-\frac{1}{\sqrt3}$ sont :`, type: "qcm", options: [r`$x=-\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$`, r`$x=-\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$`, r`$x=-\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Tester $x=\frac{\pi}{4}$ dans plusieurs équations`, prompt: r`Parmi les équations suivantes, lesquelles admettent $x=\frac{\pi}{4}$ comme solution ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\tan x=1$`, r`$\tan 2x=1$`, r`$\tan(x+\pi)=1$`, r`$\tan(-x)=-1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Résoudre $\tan\left(x+\frac{\pi}{3}\right)=\sqrt3$`, prompt: r`Les solutions de l'équation $\tan\left(x+\frac{\pi}{3}\right)=\sqrt3$ sont :`, type: "qcm", options: [r`$x=n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{2\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=-\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus petite solution positive de $\tan 2x=1$`, prompt: r`La plus petite solution strictement positive de $\tan 2x=1$ s'écrit $\frac{\pi}{k}$ avec $k$ entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Solutions de $\tan x=\frac{\sqrt3}{3}$`, prompt: r`Vrai ou faux : les solutions de l'équation $\tan x=\frac{\sqrt3}{3}$ sont $x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Écritures des solutions de $\tan x=-\sqrt3$`, prompt: r`Parmi les écritures suivantes, lesquelles décrivent l'ensemble des solutions de $\tan x=-\sqrt3$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$x=-\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{2\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=-\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Résoudre $\tan\left(x-\frac{\pi}{4}\right)=-1$`, prompt: r`Les solutions de l'équation $\tan\left(x-\frac{\pi}{4}\right)=-1$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{2}+n\pi$, $n\in\mathbb{Z}$`, r`$x=-\frac{\pi}{2}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$`, r`$x=n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Résoudre $\tan\left(2x+\frac{\pi}{3}\right)=-1$`, prompt: r`Les solutions de l'équation $\tan\left(2x+\frac{\pi}{3}\right)=-1$ sont :`, type: "qcm", options: [r`$x=-\frac{\pi}{6}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{12}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$`, r`$x=-\frac{7\pi}{24}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$`, r`$x=-\frac{7\pi}{12}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\tan x=1$ dans $[0\,;\,3\pi[$`, prompt: r`Combien de solutions l'équation $\tan x=1$ possède-t-elle dans l'intervalle $[0\,;\,3\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Nombre de solutions de $\tan x=\sqrt3$ dans $[0\,;\,2\pi[$`, prompt: r`Combien de solutions l'équation $\tan x=\sqrt3$ possède-t-elle dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Propriétés des équations $\tan x=k$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $\tan\alpha=k$, alors $\tan x=k\iff x=\alpha+n\pi$, $n\in\mathbb{Z}$.`, r`L'équation $\tan x=2$ admet une infinité de solutions.`, r`L'équation $\tan x=\sqrt3$ admet exactement une solution dans $[0\,;\,\pi[$.`, r`L'équation $\tan x=0$ admet pour solutions $x=2n\pi$, $n\in\mathbb{Z}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des solutions de $\tan 2x=\sqrt3$ dans $[0\,;\,\pi[$`, prompt: r`La somme des solutions de l'équation $\tan 2x=\sqrt3$ dans l'intervalle $[0\,;\,\pi[$ vaut $\frac{k\pi}{6}$. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p6-s2": [
    { title: r`Amplitude $R$ de $a\cos x+b\sin x$`, prompt: r`Pour $a$ et $b$ non tous nuls, on écrit $a\cos x+b\sin x=R\cos(x-\varphi)$ avec $R>0$. Que vaut $R$ ?`, type: "qcm", options: [r`$R=\sqrt{a^2-b^2}$`, r`$R=\sqrt{a^2+b^2}$`, r`$R=a^2+b^2$`, r`$R=\frac{a+b}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coordonnées de $\varphi$`, prompt: r`Si $a\cos x+b\sin x=R\cos(x-\varphi)$ avec $R>0$, alors :`, type: "qcm", options: [r`$\cos\varphi=\frac{b}{R}$ et $\sin\varphi=\frac{a}{R}$`, r`$\cos\varphi=\frac{a}{R}$ et $\sin\varphi=-\frac{b}{R}$`, r`$\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$`, r`$\cos\varphi=a$ et $\sin\varphi=b$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Arrondi de $R$ pour $\cos x+\sin x$`, prompt: r`On écrit $\cos x+\sin x=R\cos\left(x-\frac{\pi}{4}\right)$ avec $R>0$. Combien vaut $R$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 1.41, tolerance: 0.005 }, difficulty: 1 },
    { title: r`Égalité pour $\cos x+\sin x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Forme de $\sqrt3\cos x+\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\sqrt3\cos x+\sin x$ est égale à :`, type: "qcm", options: [r`$2\cos\left(x-\frac{\pi}{6}\right)$`, r`$2\cos\left(x+\frac{\pi}{6}\right)$`, r`$2\cos\left(x-\frac{\pi}{3}\right)$`, r`$2\sin\left(x+\frac{\pi}{6}\right)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Forme de $\cos x-\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\cos x-\sin x$ est égale à :`, type: "qcm", options: [r`$\sqrt2\cos\left(x-\frac{\pi}{4}\right)$`, r`$\sqrt2\sin\left(x+\frac{\pi}{4}\right)$`, r`$\sqrt2\cos\left(x-\frac{3\pi}{4}\right)$`, r`$\sqrt2\cos\left(x+\frac{\pi}{4}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calculer $R^2$ pour $\cos x-\sin x$`, prompt: r`On écrit $\cos x-\sin x=R\cos\left(x+\frac{\pi}{4}\right)$ avec $R>0$. Combien vaut $R^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Égalité pour $\cos x-\sin x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Forme en sinus de $\sqrt3\cos x+\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\sqrt3\cos x+\sin x$ peut aussi s'écrire :`, type: "qcm", options: [r`$2\sin\left(x+\frac{\pi}{6}\right)$`, r`$2\sin\left(x-\frac{\pi}{3}\right)$`, r`$2\sin\left(x+\frac{\pi}{3}\right)$`, r`$2\sin\left(x+\frac{2\pi}{3}\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Égalités de forme $R\cos(x-\varphi)$`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $x$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$`, r`$\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$`, r`$\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$`, r`$\cos x+\sqrt3\sin x=2\cos\left(x-\frac{\pi}{6}\right)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Forme de $3\cos x+4\sin x$`, prompt: r`Pour tout réel $x$, on peut écrire $3\cos x+4\sin x=5\cos(x-\varphi)$. Quelle description de $\varphi$ convient ?`, type: "qcm", options: [r`$\cos\varphi=\frac{4}{5}$ et $\sin\varphi=\frac{3}{5}$`, r`$\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$`, r`$\cos\varphi=\frac{3}{5}$ et $\sin\varphi=-\frac{4}{5}$`, r`$\cos\varphi=\frac{5}{3}$ et $\sin\varphi=\frac{5}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Maximum de $3\cos x+4\sin x$`, prompt: r`Combien vaut la valeur maximale sur $\mathbb{R}$ de l'expression $3\cos x+4\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Égalité pour $\cos x+\sqrt3\sin x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos x+\sqrt3\sin x=2\cos\left(x-\frac{\pi}{3}\right)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Valeurs de $R$ pour différentes expressions`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour $3\cos x+4\sin x$, on a $R=5$.`, r`Pour $2\cos x-2\sin x$, on a $R=2\sqrt2$.`, r`Pour $\cos x-\sqrt3\sin x$, on a $R=2$.`, r`Pour $5\cos x+12\sin x$, on a $R=17$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Forme de $\sqrt3\cos x-\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\sqrt3\cos x-\sin x$ est égale à :`, type: "qcm", options: [r`$2\cos\left(x-\frac{\pi}{6}\right)$`, r`$2\cos\left(x+\frac{\pi}{3}\right)$`, r`$2\sin\left(x+\frac{\pi}{6}\right)$`, r`$2\cos\left(x+\frac{\pi}{6}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Forme en sinus de $\cos x+\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\cos x+\sin x$ est aussi égale à :`, type: "qcm", options: [r`$\sqrt2\sin\left(x-\frac{\pi}{4}\right)$`, r`$\sqrt2\sin\left(x+\frac{\pi}{4}\right)$`, r`$\sqrt2\sin\left(x+\frac{\pi}{2}\right)$`, r`$\sqrt2\cos\left(x+\frac{\pi}{4}\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Identifier $k$ pour $\sqrt3\cos x-\sin x$`, prompt: r`On écrit $\sqrt3\cos x-\sin x=2\cos\left(x+\frac{\pi}{k}\right)$ pour tout réel $x$, où $k$ est un entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Extrema et écritures trigonométriques`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'expression $5\cos x+12\sin x$ admet pour maximum $13$ sur $\mathbb{R}$.`, r`L'expression $5\cos x+12\sin x$ admet pour minimum $-13$ sur $\mathbb{R}$.`, r`Pour tout réel $x$, $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$.`, r`Pour tout réel $x$, $2\cos x+2\sqrt3\sin x=4\sin\left(x+\frac{\pi}{3}\right)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Identifier $k$ pour $2\cos x+2\sqrt3\sin x$`, prompt: r`On écrit $2\cos x+2\sqrt3\sin x=4\cos\left(x-\frac{\pi}{k}\right)$ pour tout réel $x$, où $k$ est un entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Calculer $\tan\varphi$ pour $5\cos x+12\sin x$`, prompt: r`On écrit $5\cos x+12\sin x=13\cos(x-\varphi)$ avec $\cos\varphi=\frac{5}{13}$ et $\sin\varphi=\frac{12}{13}$. Combien vaut $\tan\varphi$ ?`, type: "numeric", answer: { type: "numeric", value: 2.4 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p6-s3": [
    { title: r`Condition d'existence de $a\cos x+b\sin x=c$`, prompt: r`Soit $R=\sqrt{a^2+b^2}>0$. L'équation $a\cos x+b\sin x=c$ admet au moins une solution si et seulement si :`, type: "qcm", options: [r`$c\le R$`, r`$\lvert c\rvert\le R$`, r`$c\ge R$`, r`$c^2\ge a^2+b^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Équation équivalente en cosinus`, prompt: r`En posant $R=\sqrt{a^2+b^2}$ et $\varphi$ tel que $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$, l'équation $a\cos x+b\sin x=c$ équivaut à :`, type: "qcm", options: [r`$\cos(x-\varphi)=c$`, r`$\sin(x-\varphi)=\frac{c}{R}$`, r`$\cos(x-\varphi)=\frac{c}{R}$`, r`$\cos(x+\varphi)=\frac{c}{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de solutions de $2\cos x+2\sin x=3$`, prompt: r`Combien de solutions l'équation $2\cos x+2\sin x=3$ possède-t-elle sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Équation $\cos x+\sin x=2$`, prompt: r`Vrai ou faux : l'équation $\cos x+\sin x=2$ n'admet aucune solution. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Équation $\sqrt2\cos x+\sqrt2\sin x=1$`, prompt: r`L'équation $\sqrt2\cos x+\sqrt2\sin x=1$ équivaut à :`, type: "qcm", options: [r`$\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{2}$`, r`$\cos\left(x-\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$`, r`$\cos\left(x-\frac{\pi}{4}\right)=2$`, r`$\cos\left(x+\frac{\pi}{4}\right)=\frac{1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Solutions de $2\cos x+2\sin x=\sqrt6$ dans $[0\,;\,2\pi[$`, prompt: r`Dans $[0\,;\,2\pi[$, l'équation $2\cos x+2\sin x=\sqrt6$ admet pour ensemble de solutions :`, type: "qcm", options: [r`$\left\{\frac{\pi}{6}\,;\,\frac{\pi}{3}\right\}$`, r`$\left\{\frac{\pi}{12}\,;\,\frac{\pi}{4}\right\}$`, r`$\left\{\frac{\pi}{12}\,;\,\frac{7\pi}{12}\right\}$`, r`$\left\{\frac{\pi}{12}\,;\,\frac{5\pi}{12}\right\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Plus grand entier $c$ pour $3\cos x+4\sin x=c$`, prompt: r`Combien vaut le plus grand entier $c$ tel que l'équation $3\cos x+4\sin x=c$ admette au moins une solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Équation $3\cos x+4\sin x=6$`, prompt: r`Vrai ou faux : l'équation $3\cos x+4\sin x=6$ n'admet aucune solution. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Solutions de $\cos x+\sin x=1$`, prompt: r`Les solutions de l'équation $\cos x+\sin x=1$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{4}+2n\pi$ ou $x=\frac{3\pi}{4}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=2n\pi$ ou $x=\frac{\pi}{2}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Équations ayant au moins une solution`, prompt: r`Parmi les équations suivantes, lesquelles admettent au moins une solution réelle ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos x+\sin x=1$`, r`$\cos x+\sin x=\sqrt2$`, r`$\cos x+\sin x=\frac{3}{2}$`, r`$2\cos x+2\sin x=-2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Solutions de $\sqrt3\cos x+\sin x=1$`, prompt: r`Les solutions de l'équation $\sqrt3\cos x+\sin x=1$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{3}+2n\pi$ ou $x=\pi+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+2n\pi$ ou $x=-\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+2n\pi$ ou $x=\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nombre de solutions de $\cos x+\sqrt3\sin x=\sqrt3$`, prompt: r`Combien de solutions l'équation $\cos x+\sqrt3\sin x=\sqrt3$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Deux solutions pour $2\cos x+2\sin x=2$`, prompt: r`Vrai ou faux : l'équation $2\cos x+2\sin x=2$ admet exactement deux solutions dans $[0\,;\,2\pi[$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Propriétés de l'équation $a\cos x+b\sin x=c$`, prompt: r`On considère l'équation $a\cos x+b\sin x=c$, avec $R=\sqrt{a^2+b^2}>0$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Elle admet au moins une solution si et seulement si $c^2\le a^2+b^2$.`, r`Elle équivaut à $\cos(x-\varphi)=\frac{c}{R}$ où $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$.`, r`Lorsque $c=R$, ses solutions sont $x=\varphi+2n\pi$, $n\in\mathbb{Z}$.`, r`Lorsque $c=0$, elle n'admet aucune solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Solutions de $\sqrt3\cos x-\sin x=\sqrt3$`, prompt: r`Les solutions de l'équation $\sqrt3\cos x-\sin x=\sqrt3$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{3}+2n\pi$ ou $x=\pi+2n\pi$, $n\in\mathbb{Z}$`, r`$x=2n\pi$ ou $x=\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=2n\pi$ ou $x=-\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Solutions de $2\cos x+2\sin x=\sqrt2$`, prompt: r`Les solutions de l'équation $2\cos x+2\sin x=\sqrt2$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{12}+2n\pi$ ou $x=\frac{5\pi}{12}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{7\pi}{12}+2n\pi$ ou $x=\frac{\pi}{12}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{7\pi}{12}+2n\pi$ ou $x=-\frac{\pi}{12}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+2n\pi$ ou $x=\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\cos x-\sin x=1$`, prompt: r`Combien de solutions l'équation $\cos x-\sin x=1$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Somme des solutions de $2\cos x+2\sin x=\sqrt2$`, prompt: r`La somme des solutions de l'équation $2\cos x+2\sin x=\sqrt2$ dans $[0\,;\,2\pi[$ vaut $\frac{k\pi}{2}$. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Équations ayant exactement deux solutions dans $[0\,;\,2\pi[$`, prompt: r`Parmi les équations suivantes, lesquelles admettent exactement deux solutions dans $[0\,;\,2\pi[$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos x+\sin x=0$`, r`$\cos x-\sin x=1$`, r`$\sqrt3\cos x+\sin x=2$`, r`$2\cos x+2\sin x=3$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Valeurs entières de $m$ pour $3\cos x+4\sin x=m$`, prompt: r`Combien y a-t-il de valeurs entières de $m$ pour lesquelles l'équation $3\cos x+4\sin x=m$ admet au moins une solution ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p7-s0": [
    { title: r`Période de la fonction cosinus`, prompt: r`Quelle est la plus petite période strictement positive de la fonction $x\mapsto\cos x$ ?`, type: "qcm", options: [r`$2\pi$`, r`$\pi$`, r`$\frac{\pi}{2}$`, r`$4\pi$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cos(pi/3 + 2pi)`, prompt: r`Quelle est la valeur de $\cos\left(\frac{\pi}{3}+2\pi\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Valeur de sin(x + 2pi)`, prompt: r`Pour tout réel $x$, à quoi est égal $\sin(x+2\pi)$ ?`, type: "qcm", options: [r`$-\sin x$`, r`$\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Propriétés de périodicité de sin et cos`, prompt: r`Pour tout réel $x$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\cos(x+2\pi)=\cos x$.`, r`$\sin(x+2\pi)=\sin x$.`, r`$\cos(x+4\pi)=\cos x$.`, r`$\sin(x+\pi)=\sin x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus petite période de la fonction sinus`, prompt: r`Quelle est la plus petite période strictement positive de la fonction $x\mapsto\sin x$ ?`, type: "short", answer: { type: "short", accepted: ["2π"] }, difficulty: 2 },
    { title: r`Valeur de sin(5pi/6 + 2pi)`, prompt: r`Quelle est la valeur de $\sin\left(\frac{5\pi}{6}+2\pi\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Valeur de sin(pi/3 + 2pi)`, prompt: r`Quelle est la valeur de $\sin\left(\frac{\pi}{3}+2\pi\right)$ ?`, type: "qcm", options: [r`$-\frac{\sqrt3}{2}$`, r`$\frac12$`, r`$\frac{\sqrt3}{2}$`, r`$-\frac12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés de f(x) = cos(x + 2pi)`, prompt: r`Pour tout réel $x$, on pose $f(x)=\cos(x+2\pi)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)=\cos x$.`, r`$f$ est $2\pi$-périodique.`, r`$f(0)=1$.`, r`$f(\pi)=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de cos(pi + 2pi)`, prompt: r`Quelle est la valeur de $\cos(\pi+2\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Valeur de sin(pi/2 + 2pi)`, prompt: r`Quelle est la valeur de $\sin\left(\frac{\pi}{2}+2\pi\right)$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 3 },
    { title: r`Valeur de cos(2pi/3 + 2pi)`, prompt: r`Quelle est la valeur de $\cos\left(\frac{2\pi}{3}+2\pi\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Preuve de la minimalité de 2pi pour cos`, prompt: r`Pourquoi $2\pi$ est-il la plus petite période strictement positive de $\cos$ ?`, type: "qcm", options: [r`En $x=\frac{\pi}{2}$, $\cos T=0$ donc $T\in\frac{\pi}{2}+\pi\mathbb{Z}$.`, r`En $x=\pi$, $\cos T=-1$ donc $T\in\pi+2\pi\mathbb{Z}$.`, r`La fonction $\cos$ est paire, donc $T=\pi$.`, r`En $x=0$, $\cos T=1$ donc $T\in2\pi\mathbb{Z}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de f(x) = sin(x + 2pi)`, prompt: r`Pour tout réel $x$, on pose $f(x)=\sin(x+2\pi)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)=\sin x$.`, r`$f$ est $2\pi$-périodique.`, r`$f\left(\frac{\pi}{2}\right)=1$.`, r`$f(0)=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sin(-pi/6 + 2pi)`, prompt: r`Quelle est la valeur de $\sin\left(-\frac{\pi}{6}+2\pi\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Plus petite période de la fonction cosinus`, prompt: r`Quelle est la plus petite période strictement positive de la fonction $x\mapsto\cos x$ ?`, type: "short", answer: { type: "short", accepted: ["2π"] }, difficulty: 4 },
    { title: r`Valeur de sin(x + pi)`, prompt: r`Pour tout réel $x$, à quoi est égal $\sin(x+\pi)$ ?`, type: "qcm", options: [r`$-\sin x$`, r`$\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Périodes et translations`, prompt: r`Quelles affirmations sur la périodicité de $\sin$ et $\cos$ sont vraies ?`, type: "multi", options: [r`Si $T>0$ est une période de $\cos$, alors $T\in2\pi\mathbb{Z}$.`, r`La plus petite période strictement positive de $\sin$ est $2\pi$.`, r`Pour tout $k\in\mathbb{Z}$, $\sin(x+2k\pi)=\sin x$.`, r`$\pi$ est une période de $\sin$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur maximale de la fonction cosinus`, prompt: r`Quelle est la valeur maximale de la fonction $x\mapsto\cos x$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Valeur minimale de la fonction sinus`, prompt: r`Quelle est la valeur minimale de la fonction $x\mapsto\sin x$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
    { title: r`La fonction sinus est-elle 2pi-périodique ?`, prompt: r`La fonction $x\mapsto\sin x$ est-elle $2\pi$-périodique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p7-s1": [
    { title: r`Parité de la fonction cosinus`, prompt: r`La fonction $x\mapsto\cos x$ est :`, type: "qcm", options: [r`paire`, r`impaire`, r`ni paire ni impaire`, r`périodique de période $\pi$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cos(-pi/3)`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Valeur de sin(-x)`, prompt: r`Pour tout réel $x$, à quoi est égal $\sin(-x)$ ?`, type: "qcm", options: [r`$\sin x$`, r`$-\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Parité de sin et cos`, prompt: r`Quelles affirmations sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos(-x)=\cos x$.`, r`$\sin(-x)=-\sin x$.`, r`La courbe de $\cos$ est symétrique par rapport à l'axe des ordonnées.`, r`La courbe de $\sin$ est symétrique par rapport à l'axe des ordonnées.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de sin(-pi/6)`, prompt: r`Quelle est la valeur de $\sin\left(-\frac{\pi}{6}\right)$ ?`, type: "short", answer: { type: "short", accepted: ["-1/2"] }, difficulty: 2 },
    { title: r`Valeur de cos(-2pi/3)`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{2\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Égalité de parité correcte`, prompt: r`Laquelle des égalités suivantes est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos(-x)=-\cos x$`, r`$\sin(-x)=\sin x$`, r`$\cos(-x)=\cos x$`, r`$\sin(-x)=\cos x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés de la fonction sinus`, prompt: r`Pour $f(x)=\sin x$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est impaire.`, r`$f(-x)=-f(x)$ pour tout réel $x$.`, r`La courbe de $f$ est symétrique par rapport à l'origine du repère.`, r`$f(-x)=f(x)$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de sin(-pi/2)`, prompt: r`Quelle est la valeur de $\sin\left(-\frac{\pi}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Valeur de cos(-pi)`, prompt: r`Quelle est la valeur de $\cos(-\pi)$ ?`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 3 },
    { title: r`Valeur de cos(-5pi/3)`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{5\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Symétrie des courbes de sin et cos`, prompt: r`Quelle affirmation sur la symétrie des courbes de $\sin$ et $\cos$ est vraie ?`, type: "qcm", options: [r`La courbe de $\cos$ est symétrique par rapport à l'origine du repère.`, r`La courbe de $\sin$ est symétrique par rapport à l'axe des ordonnées.`, r`La courbe de $\sin$ est symétrique par rapport à l'axe des abscisses.`, r`La courbe de $\sin$ est symétrique par rapport à l'origine du repère.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Égalités de parité avec pi/3`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}$.`, r`$\sin\left(-\frac{\pi}{3}\right)=-\sin\frac{\pi}{3}$.`, r`$\cos(-x)=\cos x$ pour tout réel $x$.`, r`$\sin(-x)=\sin x$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sin(-5pi/6)`, prompt: r`Quelle est la valeur de $\sin\left(-\frac{5\pi}{6}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Valeur de cos(-4pi/3)`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{4\pi}{3}\right)$ ?`, type: "short", answer: { type: "short", accepted: ["-1/2"] }, difficulty: 4 },
    { title: r`Parité de la fonction cosinus`, prompt: r`Pour $f(x)=\cos x$, quelle affirmation est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$f(-x)=-f(x)$ pour tout réel $x$.`, r`$f(-x)=f(x)$ pour tout réel $x$.`, r`$f(-x)=\sin x$ pour tout réel $x$.`, r`$f$ n'est ni paire ni impaire.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Parité de sin et cos : synthèse`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\cos$ est paire.`, r`$\sin$ est impaire.`, r`Pour tout réel $x$, $\cos(-x)=\cos x$.`, r`Pour tout réel $x$, $\sin(-x)=\sin x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Calcul de sin(-pi/6) + cos(-pi/3)`, prompt: r`Quelle est la valeur de $\sin\left(-\frac{\pi}{6}\right)+\cos\left(-\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Calcul de cos(-pi/3) - sin(-pi/6)`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{\pi}{3}\right)-\sin\left(-\frac{\pi}{6}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Parité de la fonction sinus`, prompt: r`La fonction $x\mapsto\sin x$ est-elle paire ou impaire ?`, type: "short", answer: { type: "short", accepted: ["impaire"] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p7-s2": [
    { title: r`Intervalle d'étude de longueur 2pi`, prompt: r`Quel intervalle de longueur $2\pi$ peut-on utiliser pour étudier les fonctions $\sin$ et $\cos$ ?`, type: "qcm", options: [r`$[0;2\pi]$`, r`$[0;\pi]$`, r`$[-\frac{\pi}{2};\frac{\pi}{2}]$`, r`$[0;\frac{\pi}{2}]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Réduction de 5pi/2 modulo 2pi`, prompt: r`Combien de fois faut-il retirer $2\pi$ à $\frac{5\pi}{2}$ pour le ramener dans $[0;2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Intervalle d'étude de cos par parité`, prompt: r`Grâce à la parité de $\cos$, sur quel intervalle suffit-il d'étudier $\cos$ avant de symétriser ?`, type: "qcm", options: [r`$[0;2\pi]$`, r`$[0;\pi]$`, r`$[-\pi;\pi]$`, r`$[\frac{\pi}{2};\pi]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Restriction de l'étude et translation`, prompt: r`Quelles affirmations sur la restriction de l'étude de $\sin$ et $\cos$ sont vraies ?`, type: "multi", options: [r`On peut étudier $\sin$ sur $[0;2\pi]$ puis reproduire la courbe par translation de vecteur $2\pi\vec i$.`, r`On peut étudier $\cos$ sur $[0;\pi]$ puis symétriser par rapport à l'axe des ordonnées.`, r`La courbe de $\sin$ se déduit de celle de $\cos$ par translation de vecteur $\frac{\pi}{2}\vec i$.`, r`On peut limiter l'étude de $\cos$ à $[0;\frac{\pi}{2}]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Transformation de la courbe de cos en celle de sin`, prompt: r`La courbe de $\sin$ s'obtient à partir de celle de $\cos$ par quelle transformation ?`, type: "short", answer: { type: "short", accepted: ["translation"] }, difficulty: 2 },
    { title: r`Réduction de 7pi/3 modulo 2pi`, prompt: r`Combien de fois retire-t-on $2\pi$ pour réduire $\frac{7\pi}{3}$ dans $[0;2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Traduction de la translation de vecteur pi/2 i`, prompt: r`Quelle égalité traduit la translation de vecteur $\frac{\pi}{2}\vec i$ qui transforme la courbe de $\cos$ en celle de $\sin$ ?`, type: "qcm", options: [r`$\sin x=\cos\left(x+\frac{\pi}{2}\right)$`, r`$\sin x=-\cos x$`, r`$\sin x=\cos x$`, r`$\sin x=\cos\left(x-\frac{\pi}{2}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Étude de cos sur [0; pi]`, prompt: r`Pour l'étude de la fonction $\cos$, quelles affirmations sont vraies ?`, type: "multi", options: [r`On étudie sur $[0;\pi]$.`, r`On complète sur $[-\pi;0]$ par parité.`, r`On complète ensuite sur $\mathbb{R}$ par périodicité de période $2\pi$.`, r`On étudie seulement sur $[0;\frac{\pi}{2}]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de cos(7pi/3)`, prompt: r`Quelle est la valeur de $\cos\frac{7\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Symétrie de la courbe de cos`, prompt: r`La courbe de $\cos$ est-elle symétrique par rapport à l'axe des ordonnées ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Valeur de sin(5pi/6)`, prompt: r`Quelle est la valeur de $\sin\frac{5\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Étude de sin sur [0; pi]`, prompt: r`Quelle affirmation sur la restriction de l'étude de $\sin$ est vraie ?`, type: "qcm", options: [r`On peut étudier $\sin$ sur $[0;\frac{\pi}{2}]$ seulement, car $\sin$ est paire.`, r`On peut étudier $\sin$ sur $[0;\pi]$, puis utiliser la parité de $\sin$ pour obtenir $[-\pi;0]$.`, r`On peut étudier $\sin$ sur $[0;\pi]$, puis utiliser l'imparité pour obtenir $[-\pi;0]$.`, r`On ne peut jamais restreindre l'étude de $\sin$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Translation et décalage de pi/2`, prompt: r`Quelles égalités ou affirmations sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\sin x=\cos\left(x-\frac{\pi}{2}\right)$.`, r`La courbe de $\sin$ est l'image de celle de $\cos$ par la translation de vecteur $\frac{\pi}{2}\vec i$.`, r`$\cos\left(x+\frac{\pi}{2}\right)=-\sin x$.`, r`$\sin x=\cos\left(x+\frac{\pi}{2}\right)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sin(7pi/6)`, prompt: r`Quelle est la valeur de $\sin\frac{7\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Période de la fonction sinus`, prompt: r`Quelle est la période de la fonction $\sin$ ?`, type: "short", answer: { type: "short", accepted: ["2π"] }, difficulty: 4 },
    { title: r`Décalage de pi pour cos`, prompt: r`Quelle égalité est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos(x+\pi)=-\cos x$`, r`$\cos(x+\pi)=\cos x$ pour tout réel $x$.`, r`$\sin(x+\pi)=\sin x$ pour tout réel $x$.`, r`$\sin(x+\pi)=\cos x$ pour tout réel $x$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Reproduction de la courbe de cos`, prompt: r`Quelles affirmations sur la courbe de $\cos$ sont vraies ?`, type: "multi", options: [r`$\cos(x+2\pi)=\cos x$ pour tout réel $x$.`, r`$\sin(x+2\pi)=\sin x$ pour tout réel $x$.`, r`La courbe de $\cos$ se reproduit par translation de vecteur $2\pi\vec i$.`, r`La courbe de $\cos$ se reproduit par translation de vecteur $\pi\vec i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de sin(13pi/6)`, prompt: r`Quelle est la valeur de $\sin\frac{13\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Valeur de cos(2pi/3)`, prompt: r`Quelle est la valeur de $\cos\frac{2\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 6 },
    { title: r`Symétrie de la courbe de sin`, prompt: r`La courbe de $\sin$ est-elle symétrique par rapport à l'origine du repère ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p7-s3": [
    { title: r`Variation de cos sur [0; pi]`, prompt: r`Sur $[0;\pi]$, la fonction $x\mapsto\cos x$ est :`, type: "qcm", options: [r`décroissante`, r`croissante`, r`constante`, r`croissante puis décroissante`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cos(pi/2)`, prompt: r`Quelle est la valeur de $\cos\frac{\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Variation de sin sur [0; pi]`, prompt: r`Sur $[0;\pi]$, la fonction $x\mapsto\sin x$ est :`, type: "qcm", options: [r`décroissante`, r`croissante puis décroissante`, r`croissante seulement`, r`constante`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Variations de sin et cos sur [0; pi]`, prompt: r`Sur $[0;\pi]$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\cos$ décroît de $1$ à $-1$.`, r`$\sin$ croît de $0$ à $1$ en $\frac{\pi}{2}$ puis décroît de $1$ à $0$.`, r`$\cos\frac{\pi}{2}=0$.`, r`$\sin$ est décroissante sur tout $[0;\pi]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de sin(pi/2)`, prompt: r`Quelle est la valeur de $\sin\frac{\pi}{2}$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 2 },
    { title: r`Valeur de cos(pi)`, prompt: r`Quelle est la valeur de $\cos\pi$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Expression de sin par translation de cos`, prompt: r`Quelle égalité exprime $\sin x$ à l'aide de $\cos$ par translation ?`, type: "qcm", options: [r`$\sin x=\cos\left(x+\frac{\pi}{2}\right)$`, r`$\sin x=-\cos\left(x-\frac{\pi}{2}\right)$`, r`$\sin x=\cos\left(x-\frac{\pi}{2}\right)$`, r`$\sin x=\cos(x-\pi)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Sinus et cosinus translatés`, prompt: r`Quelles affirmations sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\sin x=\cos\left(x-\frac{\pi}{2}\right)$.`, r`$\cos\left(\frac{\pi}{2}-u\right)=\sin u$ pour tout réel $u$.`, r`La courbe de $\sin$ est la translatée de celle de $\cos$ par le vecteur $\frac{\pi}{2}\vec i$.`, r`$\sin x=\cos\left(x+\frac{\pi}{2}\right)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de sin(pi/6)`, prompt: r`Quelle est la valeur de $\sin\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Annulation de cos sur [0; pi]`, prompt: r`Sur $[0;\pi]$, en quelle valeur $\cos x$ s'annule-t-il ?`, type: "short", answer: { type: "short", accepted: ["π/2"] }, difficulty: 3 },
    { title: r`Nombre d'intervalles pour cos x >= 1/2`, prompt: r`Combien d'intervalles composent l'ensemble des solutions de $\cos x\ge\frac12$ sur $[0;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Solutions de cos x >= 1/2 sur [0; 2pi]`, prompt: r`Quel est l'ensemble des solutions de $\cos x\ge\frac12$ sur $[0;2\pi]$ ?`, type: "qcm", options: [r`$\left[\frac{\pi}{3};\frac{5\pi}{3}\right]$ (un seul intervalle)`, r`$\left[0;\frac{\pi}{3}\right]$`, r`$\left[\frac{\pi}{3};2\pi\right]$`, r`$\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de cos x >= 1/2 sur [0; 2pi]`, prompt: r`Pour l'inéquation $\cos x\ge\frac12$ sur $[0;2\pi]$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions sont $\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.`, r`$\cos\frac{\pi}{3}=\frac12$.`, r`$\cos\frac{5\pi}{3}=\frac12$.`, r`Les solutions sont $\left[\frac{\pi}{3};\frac{5\pi}{3}\right]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre d'intervalles pour sin x > sqrt2/2`, prompt: r`Combien d'intervalles composent l'ensemble des solutions de $\sin x>\frac{\sqrt2}{2}$ sur $[0;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Borne supérieure de sin x > sqrt2/2`, prompt: r`Sur $[0;2\pi]$, quelle est la borne supérieure de l'intervalle solution de $\sin x>\frac{\sqrt2}{2}$ ?`, type: "short", answer: { type: "short", accepted: ["3π/4"] }, difficulty: 4 },
    { title: r`Solutions de cos x >= 1/2 sur R`, prompt: r`Quel est l'ensemble des solutions de $\cos x\ge\frac12$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$\bigcup_{k\in\mathbb{Z}}\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$`, r`$\left[-\frac{\pi}{3};\frac{\pi}{3}\right]$`, r`$\bigcup_{k\in\mathbb{Z}}\left[\frac{\pi}{3}+2k\pi;\frac{5\pi}{3}+2k\pi\right]$`, r`$\bigcup_{k\in\mathbb{Z}}\left[-\frac{\pi}{3}+k\pi;\frac{\pi}{3}+k\pi\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Inéquations trigonométriques : synthèse`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.`, r`Sur $\mathbb{R}$, les solutions de $\cos x\ge\frac12$ sont les intervalles $\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$, $k\in\mathbb{Z}$.`, r`Sur $[0;2\pi]$, $\sin x>\frac{\sqrt2}{2}$ équivaut à $x\in\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$.`, r`On peut simplifier $\cos x\ge\frac12$ en $x\ge\frac{\pi}{3}$ sur $[0;2\pi]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de cos(pi/3)`, prompt: r`Quelle est la valeur de $\cos\frac{\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Intersections de la courbe de cos avec l'axe des abscisses`, prompt: r`Sur $[0;2\pi]$, combien de fois la courbe de $\cos$ coupe-t-elle l'axe des abscisses ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Borne inférieure du second intervalle solution`, prompt: r`Sur $[0;2\pi]$, quelle est la borne inférieure du second intervalle solution de $\cos x\ge\frac12$ ?`, type: "short", answer: { type: "short", accepted: ["5π/3"] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p8-s0": [
    { title: r`Conversion de 60 degrés en radians`, prompt: r`À combien de radians correspond un angle de $60^\circ$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{\pi}{6}$`, r`$\frac{\pi}{2}$`, r`$60\pi$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient de conversion degrés-radians`, prompt: r`Dans la conversion $x^\circ=\frac{\pi x}{180}$, par quel nombre faut-il diviser $\pi x$ ?`, type: "numeric", answer: { type: "numeric", value: 180 }, difficulty: 1 },
    { title: r`Signification de cos 60 sans degré`, prompt: r`Que désigne l'écriture $\cos 60$ lorsqu'aucun symbole de degré n'est précisé ?`, type: "qcm", options: [r`$\cos(60^\circ)$ (angle en degrés)`, r`$\cos(60)$ (angle en radians)`, r`$\cos\left(\frac{\pi}{3}\right)$`, r`$\cos\left(\frac{1}{60}\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Pièges degrés et radians`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\cos\frac{\pi}{3}=\frac12$.`, r`$\cos 60$ désigne le cosinus de $60$ radians.`, r`$x^\circ=\frac{\pi x}{180}$.`, r`$\cos 60=\frac12$ car $60^\circ=\frac{\pi}{3}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Signification de cos^2 x`, prompt: r`$\cos^2 x$ signifie $(\cos x)^2$ ou $\cos(x^2)$ ? Répondre par l'expression correcte.`, type: "short", answer: { type: "short", accepted: ["(cos x)^2"] }, difficulty: 2 },
    { title: r`Valeur de cos(pi/3)`, prompt: r`Quelle est la valeur de $\cos\frac{\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Solutions de cos x = 1/2 sur R`, prompt: r`Quel est l'ensemble des solutions de $\cos x=\frac12$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$x=\pm\frac{\pi}{3}+k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\pm\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\pm\frac{\pi}{6}+2k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Période 2pi et période de tan`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions de $\cos x=\frac12$ sont $x=\pm\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$.`, r`La période de $\tan$ est $\pi$.`, r`Écrire $x=\pm\frac{\pi}{3}+k\pi$ oublie la période $2\pi$.`, r`La période de $\cos$ est $\pi$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de tan(pi/4)`, prompt: r`Quelle est la valeur de $\tan\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Période de la fonction tangente`, prompt: r`Quelle est la période de la fonction $\tan$ ?`, type: "short", answer: { type: "short", accepted: ["pi"] }, difficulty: 3 },
    { title: r`Nombre de solutions de sin x = sin(pi/6)`, prompt: r`Combien de solutions l'équation $\sin x=\sin\frac{\pi}{6}$ admet-elle sur $[0;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Solutions de sin x = sin(pi/6) sur R`, prompt: r`Quel est l'ensemble des solutions de $\sin x=\sin\frac{\pi}{6}$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$x=\frac{\pi}{6}+2k\pi$ ou $x=-\frac{\pi}{6}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{6}+k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{7\pi}{6}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deux familles de solutions du sinus`, prompt: r`Quelles affirmations sur les équations trigonométriques sont vraies ?`, type: "multi", options: [r`$\sin x=\sin\alpha$ donne $x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$.`, r`$\cos x=\cos\alpha$ donne $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$.`, r`Écrire $x=-\alpha+2k\pi$ pour $\sin x=\sin\alpha$ est faux en général.`, r`$\sin x=\sin\alpha$ donne $x=-\alpha+2k\pi$ ou $x=\alpha+2k\pi$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de cos(pi - pi/3)`, prompt: r`Quelle est la valeur de $\cos\left(\pi-\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Autre solution de sin x = 1/2`, prompt: r`Sur $[0;2\pi]$, quelle est l'autre solution de $\sin x=\frac12$ que $\frac{\pi}{6}$ ?`, type: "short", answer: { type: "short", accepted: ["5π/6"] }, difficulty: 4 },
    { title: r`Angles associés : quelle égalité est vraie ?`, prompt: r`Quelle égalité est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos(\pi-x)=\cos x$`, r`$\sin(\pi-x)=-\sin x$`, r`$\sin(\pi+x)=\sin x$`, r`$\cos(\pi-x)=-\cos x$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Signes des angles associés`, prompt: r`Quelles égalités sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\sin(\pi-x)=\sin x$.`, r`$\sin(\pi+x)=-\sin x$.`, r`$\cos\left(\frac{\pi}{2}-x\right)=\sin x$.`, r`$\cos\left(\frac{\pi}{2}-x\right)=\cos x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Racine carrée, addition et duplication`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\cos^2 x=\frac{16}{25}$, alors $\cos x=\pm\frac45$.`, r`$\cos(a+b)=\cos a\cos b-\sin a\sin b$.`, r`$\cos 2a=2\cos^2 a-1$.`, r`$\cos 2a=2\cos a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Intervalles solutions de cos x >= 1/2`, prompt: r`Combien d'intervalles composent l'ensemble des solutions de $\cos x\ge\frac12$ sur $[0;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Domaine de définition de tan`, prompt: r`Dans $[0;\pi[$, pour quelle valeur de $x$ la fonction $\tan x$ n'est-elle pas définie ?`, type: "short", answer: { type: "short", accepted: ["π/2"] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s0": [
    { title: r`Limite de référence`, prompt: r`Que vaut $\lim_{h\to0}\frac{\sin h}{h}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$\frac{\pi}{180}$, car la conversion des degrés en radians multiplie les limites par ce facteur`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $(\cos h-1)/h$`, prompt: r`Que vaut $\lim_{h\to0}\frac{\cos h-1}{h}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Dérivée du sinus en radians`, prompt: r`Vrai ou faux : en radians, la dérivée de la fonction $x\mapsto\sin x$ est la fonction $x\mapsto\cos x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Nombre dérivé du sinus en 0`, prompt: r`Soit $f(x)=\sin x$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée du cosinus`, prompt: r`La dérivée de la fonction $x\mapsto\cos x$ est :`, type: "qcm", options: [r`$\sin x$`, r`$-\sin x$`, r`$-\cos x$`, r`$\frac{\pi}{180}\sin x$, car il faut convertir les radians en degrés avant de dériver`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée d'un produit en 0`, prompt: r`Soit $f(x)=x\cos x$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Origine de l'encadrement`, prompt: r`Pour $h\in]0\,;\,\frac{\pi}{2}[$, l'encadrement $\cos h<\frac{\sin h}{h}<1$ s'obtient à partir de :`, type: "qcm", options: [r`$\sin h<h<\tan h$`, r`$\cos h<\sin h<\tan h$`, r`$\tan h<h<\sin h$`, r`$\cos h<h<\sin h$, car le cosinus est toujours plus petit que l'angle en radians`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite avec un sinus composé`, prompt: r`Que vaut $\lim_{h\to0}\frac{\sin(3h)}{h}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Dérivée en degrés`, prompt: r`Vrai ou faux : si les angles sont mesurés en degrés, la dérivée de la fonction sinus est multipliée par $\frac{\pi}{180}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Limites de référence`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\lim_{h\to0}\frac{\sin h}{h}=1$`, r`$\lim_{h\to0}\frac{\cos h-1}{h}=0$`, r`$\lim_{h\to0}\frac{\cos h-1}{h^2}=-\frac12$`, r`$\lim_{h\to0}\frac{\tan h}{h}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Rapport de deux sinus`, prompt: r`Que vaut $\lim_{h\to0}\frac{\sin(5h)}{\sin(2h)}$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 3 },
    { title: r`Dérivée de $\sin x\cos x$`, prompt: r`La dérivée de la fonction $x\mapsto\sin x\cos x$ est :`, type: "qcm", options: [r`$\sin 2x$`, r`$-\cos 2x$`, r`$\cos 2x$`, r`$-\sin 2x$, car en dérivant le produit on obtient $-\sin^2 x+\cos^2 x$ et l'on reconnaît $-\sin 2x$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Inégalité sur le rapport sinus sur angle`, prompt: r`Vrai ou faux : pour tout $h\in]0\,;\,\frac{\pi}{2}[$, on a $\frac{\sin h}{h}>\cos h$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Limite en $0$ de $(1-\cos x)/x^2$`, prompt: r`Que vaut $\lim_{x\to0}\frac{1-\cos x}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Encadrement sur $]0\,;\,\pi/2[$`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies pour tout $h\in]0\,;\,\frac{\pi}{2}[$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin h<h$`, r`$h<\tan h$`, r`$\frac{\sin h}{h}<\cos h$`, r`$\frac{\sin h}{h}<1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Limite de $(\sin x-\tan x)/x^3$`, prompt: r`Que vaut $\lim_{x\to0}\frac{\sin x-\tan x}{x^3}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Réécriture du taux d'accroissement du sinus`, prompt: r`Le taux d'accroissement $\frac{\sin(x+h)-\sin x}{h}$ se réécrit comme :`, type: "qcm", options: [r`$\cos x\,\frac{\cos h-1}{h}-\sin x\,\frac{\sin h}{h}$`, r`$\sin x\,\frac{\sin h}{h}+\cos x\,\frac{\cos h-1}{h}$`, r`$\sin x\,\frac{\cos h-1}{h}+\cos x\,\frac{\sin h}{h}$`, r`$\frac{\sin x+\sin h-\sin x}{h}$, car $\sin(x+h)=\sin x+\sin h$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Limite de $(\tan x-\sin x)/x^3$`, prompt: r`Que vaut $\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Limite de $(\cos h-\cos 2h)/h^2$`, prompt: r`Que vaut $\lim_{h\to0}\frac{\cos h-\cos(2h)}{h^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 6 },
    { title: r`Synthèse sur la dérivabilité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La fonction sinus est dérivable sur $\mathbb{R}$ et sa dérivée est la fonction cosinus.`, r`La fonction cosinus est dérivable sur $\mathbb{R}$ et sa dérivée est la fonction sinus.`, r`Mesurer les angles en radians rend les formules de dérivation de sinus et cosinus indépendantes d'une constante de conversion.`, r`Pour tout $h\in]0\,;\,\frac{\pi}{2}[$, on a $\cos h<\frac{\sin h}{h}<1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s1": [
    { title: r`Comparaison de $\sin x$, $x$ et $\tan x$`, prompt: r`Pour tout $x\in[0\,;\,\frac{\pi}{2}]$, laquelle des inégalités suivantes est vraie ?`, type: "qcm", options: [r`$x\le\sin x\le\tan x$`, r`$\sin x\le x\le\tan x$`, r`$\tan x\le x\le\sin x$`, r`$\sin x\le\tan x\le x$, car la tangente reste toujours en dessous de l'arc de cercle`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Maximum de la valeur absolue du sinus`, prompt: r`Quelle est la plus grande valeur possible de $|\sin x|$ lorsque $x$ décrit $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalité avec le cosinus en $0$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $|\cos x|\le|x|$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Encadrement de $\sin 2$`, prompt: r`Quel est le plus petit entier strictement supérieur à $\sin 2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Encadrement de $\cos x$`, prompt: r`Pour tout $x\in[0\,;\,\frac{\pi}{2}]$, laquelle des propositions suivantes est vraie ?`, type: "qcm", options: [r`$1-\frac{x^2}{2}\le\cos x\le1-\frac{x^2}{2}+\frac{x^4}{24}$`, r`$\cos x\le1-\frac{x^2}{2}$`, r`$\cos x\ge1-\frac{x^2}{2}+\frac{x^4}{24}$`, r`$1-\frac{x^2}{2}\ge\cos x$, car la fonction cosinus resterait toujours sous sa tangente en $0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Solutions de $|\sin x|=1$`, prompt: r`Combien l'équation $|\sin x|=1$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Inégalité de concavité`, prompt: r`Pour tous réels $a$ et $b$ de $[0\,;\,\pi]$, laquelle des inégalités suivantes est vraie ?`, type: "qcm", options: [r`$\sin\frac{a+b}{2}\le\frac{\sin a+\sin b}{2}$`, r`$\sin\frac{a+b}{2}\ge\frac{\sin a+\sin b}{2}$`, r`$\sin\frac{a+b}{2}=\frac{\sin a+\sin b}{2}$`, r`$\sin\frac{a+b}{2}\le\frac{\sin a+\sin b}{2}$, car le sinus serait convexe sur $[0\,;\,\pi]$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Comparaison de $\sin x$ et $x$ pour $x\ge0$`, prompt: r`Vrai ou faux : pour tout réel $x\ge0$, on a $\sin x\ge x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Minimum de $x-\sin x$`, prompt: r`Quel est le minimum de la fonction $x\mapsto x-\sin x$ sur l'intervalle $[0\,;\,\frac{\pi}{2}]$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Inégalités vraies sur $\mathbb{R}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour $x\ge0$, on a $\sin x\le x$.`, r`Pour $x\le0$, on a $\sin x\ge x$.`, r`Pour tout réel $x$, on a $|\sin x|\le|x|$.`, r`Pour tout réel $x$, on a $\tan x\ge x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $\sin x=\frac{x}{10}$`, prompt: r`Combien l'équation $\sin x=\frac{x}{10}$ possède-t-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Solution unique de $\cos x=x$`, prompt: r`Combien l'équation $\cos x=x$ possède-t-elle de solutions dans $[0\,;\,\frac{\pi}{2}]$ ?`, type: "qcm", options: [r`$0$ solution`, r`$2$ solutions`, r`Une seule solution, car $x\mapsto\cos x-x$ est strictement décroissante sur $[0\,;\,\frac{\pi}{2}]$`, r`Une seule solution, car $x\mapsto\cos x-x$ est strictement croissante sur $[0\,;\,\frac{\pi}{2}]$, ce qui permet d'appliquer le théorème des valeurs intermédiaires`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Minorant de $\sin x$ par un polynôme`, prompt: r`Vrai ou faux : pour tout $x\in[0\,;\,\frac{\pi}{2}]$, on a $\sin x\ge x-\frac{x^3}{6}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\sin x=\frac{x}{2}$`, prompt: r`Combien l'équation $\sin x=\frac{x}{2}$ possède-t-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Inégalités sur $[0\,;\,\pi/2]$`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies pour tout $x\in[0\,;\,\frac{\pi}{2}]$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin x\le x$`, r`$x\le\tan x$`, r`$\cos x\le1-\frac{x^2}{2}+\frac{x^4}{24}$`, r`$\sin x\ge x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\sin x=\frac{x}{8}$`, prompt: r`Combien l'équation $\sin x=\frac{x}{8}$ possède-t-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Cas d'égalité dans la concavité`, prompt: r`Pour $a,b\in[0\,;\,\pi]$, à quelle condition a-t-on l'égalité $\sin\frac{a+b}{2}=\frac{\sin a+\sin b}{2}$ ?`, type: "qcm", options: [r`$a+b=\pi$`, r`$a=0$ ou $b=0$`, r`$a=b$ ou $a+b=\pi$, car la symétrie du sinus par rapport à $\frac{\pi}{2}$ donnerait deux familles de solutions`, r`$a=b$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Inégalité polynomiale sur $[0\,;\,+\infty[$`, prompt: r`Vrai ou faux : pour tout réel $x\ge0$, on a $\sin x\ge x-\frac{x^3}{6}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Minimum de $\sin x-x+\frac{x^3}{6}$`, prompt: r`Quel est le minimum de la fonction $f(x)=\sin x-x+\frac{x^3}{6}$ sur $[0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Synthèse sur les inégalités`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout réel $x$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$|\sin x|\le|x|$`, r`$|\cos x|\le1$`, r`Pour tout réel $x$, $\sin x\le x$.`, r`$|\sin x|\le2|x|$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s2": [
    { title: r`Formule de la tangente de l'angle moitié`, prompt: r`Pour tout réel $x$ non congru à $\pi$ modulo $2\pi$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$\tan\frac x2=\frac{\sin x}{1-\sin x}$, car le sinus de l'angle moitié s'obtient en divisant par $1-\sin x$`, r`$\tan\frac x2=\frac{1+\cos x}{\sin x}$`, r`$\tan\frac x2=\frac{\sin x}{1-\cos x}$`, r`$\tan\frac x2=\frac{\sin x}{1+\cos x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Linéarisation de $\cos^2$ en $\frac{\pi}{6}$`, prompt: r`Que vaut $\frac{1+\cos(2x)}{2}$ lorsque $x=\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Formule de linéarisation du cosinus carré`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos^2x=\frac{1+\cos(2x)}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Tangente de $\frac{\pi}{4}$ par l'angle moitié`, prompt: r`En utilisant $\tan\frac x2=\frac{\sin x}{1+\cos x}$ avec $x=\frac{\pi}{2}$, que vaut $\tan\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Produit $2\sin x\cos x$`, prompt: r`Pour tout réel $x$, l'expression $2\sin x\cos x$ est égale à :`, type: "qcm", options: [r`$\sin 2x$`, r`$\cos 2x$`, r`$2\sin 2x$`, r`$\frac12\sin 2x$, car le produit $2\sin x\cos x$ est deux fois trop grand pour égaler $\sin 2x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Produit trigonométrique en $\frac{\pi}{12}$`, prompt: r`Que vaut $2\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Linéarisation de $\sin^2 x$`, prompt: r`Pour tout réel $x$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$\sin^2x=\frac{1+\cos(2x)}{2}$`, r`$\sin^2x=\frac{1-\cos(2x)}{2}$`, r`$\sin^2x=\frac{\cos(2x)-1}{2}$`, r`$\sin^2x=1-\cos(2x)$, car la formule de duplication du cosinus donne directement le carré du sinus sans diviser par $2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Signe de la formule de l'angle moitié`, prompt: r`Vrai ou faux : pour tout réel $x$ tel que les quotients soient définis, on a $\tan\frac x2=\frac{\sin x}{1-\cos x}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Angle moitié avec un cosinus connu`, prompt: r`Soit $x\in]0\,;\,\frac{\pi}{2}[$ tel que $\cos x=\frac35$. Que vaut $\frac{\sin x}{1+\cos x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Formules d'angle moitié et de linéarisation`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $x$ pour lequel les expressions sont définies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\cos^2x=\frac{1+\cos(2x)}{2}$`, r`$\sin^2x=\frac{1-\cos(2x)}{2}$`, r`$\tan\frac x2=\frac{\sin x}{1+\cos x}$`, r`$\tan\frac x2=\frac{\sin x}{\cos x-1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Sinus connaissant la tangente de l'angle moitié`, prompt: r`Soit $x$ un réel non congru à $\pi$ modulo $2\pi$ tel que $\tan\frac x2=\frac13$. Que vaut $\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Cosinus connaissant la tangente de l'angle moitié`, prompt: r`Soit $x$ un réel non congru à $\pi$ modulo $2\pi$ tel que $\tan\frac x2=2$. Que vaut $\cos x$ ?`, type: "qcm", options: [r`$\frac35$`, r`$-\frac35$`, r`$-\frac45$`, r`$-\frac45$, car on calcule $\frac{2t}{1+t^2}$ avec $t=2$, ce qui donne le cosinus de l'angle`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Sinus rationnel en tangente de l'angle moitié`, prompt: r`Vrai ou faux : pour tout réel $x$ non congru à $\pi$ modulo $2\pi$, on a $\sin x=\frac{2\tan(x/2)}{1+\tan^2(x/2)}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Puissance quatrième en $\frac{\pi}{8}$`, prompt: r`En utilisant la linéarisation, que vaut $\sin^4x+\cos^4x$ lorsque $x=\frac{\pi}{8}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Reconnaître les formules`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $x$ pour lequel les expressions sont définies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin(2x)=2\sin x\cos x$`, r`$\cos x=\frac{1-\tan^2(x/2)}{1+\tan^2(x/2)}$`, r`$\sin x=\frac{2\tan(x/2)}{1+\tan^2(x/2)}$`, r`$\cos x=\frac{1+\tan^2(x/2)}{1-\tan^2(x/2)}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation $\sin x=\tan\frac x2$`, prompt: r`Combien l'équation $\sin x=\tan\frac x2$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Cosinus de $\frac{\pi}{8}$`, prompt: r`Que vaut $\cos\frac{\pi}{8}$ ?`, type: "qcm", options: [r`$\frac{\sqrt{2-\sqrt2}}{2}$`, r`$\frac{\sqrt2}{2}$`, r`$\frac{\sqrt{2+\sqrt2}}{2}$`, r`$\frac{\sqrt{2+\sqrt2}}{4}$, car la formule de l'angle moitié divise par $2$ sous la racine puis par $2$ devant`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Simplification de $\sin 2x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin(2x)=2\sin x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Équation $\cos x=\sin^2\frac x2$`, prompt: r`Combien l'équation $\cos x=\sin^2\frac x2$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Identités trigonométriques avancées`, prompt: r`Parmi les identités suivantes, lesquelles sont vraies pour tout réel $x$ pour lequel les expressions sont définies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\cos^2x=\frac{1+\cos(2x)}{2}$`, r`$\sin^4x+\cos^4x=1-\frac12\sin^2(2x)$`, r`$\tan\frac x2=\frac{\sin x}{1-\cos x}$`, r`$\sin x\cos x=\frac12\sin(2x)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s3": [
    { title: r`Valeur exacte de $\cos\frac{\pi}{5}$`, prompt: r`Que vaut $\cos\frac{\pi}{5}$ ?`, type: "qcm", options: [r`$\frac{1+\sqrt5}{4}$`, r`$\frac{-1+\sqrt5}{4}$`, r`$\frac{1+\sqrt5}{2}$`, r`$\frac{1+\sqrt5}{8}$, car la résolution de l'équation du second degré divise deux fois par $2$ le numérateur`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul à partir de $\cos\frac{\pi}{5}$`, prompt: r`Sachant que $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$, que vaut $\left(4\cos\frac{\pi}{5}-1\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Comparaison de cosinus`, prompt: r`Vrai ou faux : on a $\cos\frac{\pi}{5}>\cos\frac{\pi}{4}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Angle au centre du pentagone`, prompt: r`Dans un pentagone régulier inscrit dans un cercle, chaque angle au centre intercepte un cinquième de $360^\circ$. Combien vaut cet angle en degrés ?`, type: "numeric", answer: { type: "numeric", value: 72 }, difficulty: 1 },
    { title: r`Lien avec le nombre d'or`, prompt: r`On pose $\varphi=\frac{1+\sqrt5}{2}$. Quelle relation lie $\varphi$ et $\cos\frac{\pi}{5}$ ?`, type: "qcm", options: [r`$\cos\frac{\pi}{5}=\frac{\varphi}{2}$`, r`$\cos\frac{\pi}{5}=\varphi$`, r`$\cos\frac{\pi}{5}=2\varphi$`, r`$\cos\frac{\pi}{5}=\frac{1}{\varphi}$, car le cosinus de $\frac{\pi}{5}$ serait l'inverse du nombre d'or`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme de cosinus`, prompt: r`En utilisant $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ et $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$, que vaut $\left(4\cos\frac{\pi}{5}+4\cos\frac{2\pi}{5}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Carré du sinus de $\frac{\pi}{5}$`, prompt: r`Que vaut $\sin^2\frac{\pi}{5}$ ?`, type: "qcm", options: [r`$\frac{5+\sqrt5}{8}$`, r`$\frac{5-\sqrt5}{8}$`, r`$\frac{\sqrt5}{8}$`, r`$\frac{5-\sqrt5}{4}$, car la formule de duplication du cosinus donnerait directement le carré du sinus sans division supplémentaire`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Racine de l'équation du second degré`, prompt: r`Vrai ou faux : $\cos\frac{\pi}{5}$ est solution de l'équation $4x^2+2x-1=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Somme de carrés de cosinus`, prompt: r`En utilisant $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ et $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$, que vaut $4\cos^2\frac{\pi}{5}+4\cos^2\frac{2\pi}{5}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Propriétés angulaires du pentagone`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$`, r`$\cos\frac{3\pi}{5}=-\cos\frac{2\pi}{5}$`, r`$\sin\frac{\pi}{5}=\cos\frac{3\pi}{10}$`, r`$\cos\frac{4\pi}{5}=\cos\frac{\pi}{5}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $\cos(2x)=\cos(3x)$`, prompt: r`Combien l'équation $\cos(2x)=\cos(3x)$ possède-t-elle de solutions dans l'intervalle $[0\,;\,\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Rapport diagonale sur côté`, prompt: r`Dans un pentagone régulier, que vaut le rapport de la longueur d'une diagonale à celle d'un côté ?`, type: "qcm", options: [r`$2$`, r`$\sqrt5$`, r`$\frac{1+\sqrt5}{2}$`, r`$\frac{1+\sqrt5}{4}$, car le rapport serait la moitié du nombre d'or pour un pentagone de rayon $1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Diagonale et angle moitié`, prompt: r`Vrai ou faux : dans un pentagone régulier, le rapport de la longueur d'une diagonale à celle d'un côté est égal à $2\cos\frac{\pi}{5}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Carré d'une somme de cosinus`, prompt: r`Que vaut $\left(\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 4 },
    { title: r`Géométrie du pentagone régulier`, prompt: r`Parmi les affirmations suivantes concernant un pentagone régulier, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Chaque angle intérieur mesure $108^\circ$.`, r`Chaque angle au centre mesure $72^\circ$.`, r`Le rapport de la diagonale au côté vaut $\frac{1+\sqrt5}{2}$.`, r`Les diagonales se coupent en leur milieu.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\cos(5x)=\cos(2x)$`, prompt: r`Combien l'équation $\cos(5x)=\cos(2x)$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Produit de deux cosinus`, prompt: r`Que vaut $\cos\frac{\pi}{5}\cos\frac{2\pi}{5}$ ?`, type: "qcm", options: [r`$\frac{\sqrt5}{4}$`, r`$\frac12$`, r`$\frac18$`, r`$\frac14$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Solutions de $\cos(5\theta)=-1$`, prompt: r`Vrai ou faux : $\cos\frac{\pi}{5}$ est l'unique solution $\theta$ de l'équation $\cos(5\theta)=-1$ appartenant à $[0\,;\,\pi]$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Produit côté fois diagonale`, prompt: r`Dans un pentagone régulier inscrit dans un cercle de rayon $1$, que vaut le carré du produit de la longueur d'un côté par celle d'une diagonale ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Synthèse sur le pentagone`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$`, r`$\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$`, r`$4\cos^2\frac{\pi}{5}-2\cos\frac{\pi}{5}-1=0$`, r`$\sin\frac{\pi}{5}=\frac{\sqrt{10+2\sqrt5}}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s4": [
    { title: r`Valeur exacte de $\cos\frac{\pi}{12}$`, prompt: r`Que vaut $\cos\frac{\pi}{12}$ ?`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt3+1}{4}$`, r`$\frac{\sqrt6+\sqrt2}{8}$, car la formule de duplication divise par $2$ sous la racine puis par $2$ devant`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Identité fondamentale`, prompt: r`Que vaut $\cos^2\frac{\pi}{12}+\sin^2\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Différence des carrés`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos^2x-\sin^2x=\cos(2x)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Duplication du cosinus`, prompt: r`Sachant que $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, que vaut $\left(2\cos^2\frac{\pi}{12}-1\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Isoler le cosinus carré`, prompt: r`En partant de $\cos(2a)=2\cos^2a-1$, laquelle des égalités suivantes est vraie pour tout réel $a$ ?`, type: "qcm", options: [r`$\cos^2a=\frac{1-\cos(2a)}{2}$, car on soustrait le cosinus de la duplication au lieu de l'ajouter`, r`$\cos^2a=\frac{1-\cos(2a)}{2}$`, r`$\cos^2a=\frac{\cos(2a)-1}{2}$`, r`$\cos^2a=\frac{1+\cos(2a)}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Carré de la somme cosinus plus sinus`, prompt: r`Que vaut $\left(\cos\frac{\pi}{12}+\sin\frac{\pi}{12}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Valeur exacte de $\sin\frac{\pi}{12}$`, prompt: r`Que vaut $\sin\frac{\pi}{12}$ ?`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$\frac{\sqrt6-\sqrt2}{8}$, car le sinus de $\frac{\pi}{12}$ s'obtient en retirant un facteur $2$ supplémentaire`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur approchée du cosinus`, prompt: r`Vrai ou faux : on a $\cos\frac{\pi}{12}=\frac{\sqrt3+1}{4}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Tangente et inverse`, prompt: r`Sachant que $\tan\frac{\pi}{12}=2-\sqrt3$, que vaut $\tan\frac{\pi}{12}+\frac{1}{\tan\frac{\pi}{12}}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Valeurs associées à $\frac{\pi}{12}$`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour tout réel $x$, $\cos^2x+\sin^2x=1$.`, r`$\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$`, r`$\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\cos\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Produit du sinus et du cosinus`, prompt: r`Que vaut $\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Produit de cosinus complémentaires`, prompt: r`Que vaut $\cos\frac{\pi}{12}\cos\frac{5\pi}{12}$ ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac14$`, r`$\frac{\sqrt3}{4}$`, r`$\frac{\sqrt3}{2}$, car les deux cosinus seraient égaux et leur produit serait le carré de $\cos\frac{\pi}{12}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Carré de la somme sinus plus cosinus`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $(\cos x+\sin x)^2=1+\sin(2x)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Différence de puissances quatrièmes`, prompt: r`Que vaut $\left(\cos^4\frac{\pi}{12}-\sin^4\frac{\pi}{12}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Synthèse sur $\frac{\pi}{12}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\cos\frac{\pi}{12}\cos\frac{5\pi}{12}=\frac14$`, r`$\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$`, r`$\tan\frac{\pi}{12}=2+\sqrt3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation $\cos(2x)=\sin x$`, prompt: r`Combien l'équation $\cos(2x)=\sin x$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Racine carrée avec radical`, prompt: r`Que vaut $\sqrt{2+\sqrt3}$ ?`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{2}$`, r`$\sqrt6+\sqrt2$`, r`$\frac{\sqrt6+\sqrt2}{2}$`, r`$\frac{\sqrt6+\sqrt2}{4}$, car on divise par $2$ sous la racine puis par $2$ devant`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Racine carrée du cosinus carré`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sqrt{\cos^2x}=\cos x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Équation $\cos(2x)=\sin^2x$`, prompt: r`Combien l'équation $\cos(2x)=\sin^2x$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Identités de Pythagore et duplication`, prompt: r`Parmi les identités suivantes, lesquelles sont vraies pour tout réel $x$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\cos^2x+\sin^2x=1$`, r`$\cos(2x)=1-2\sin^2x$`, r`$(\cos x-\sin x)^2=1-\sin(2x)$`, r`$\sqrt{1-\sin^2x}=\cos x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s5": [
    { title: r`Forme complexe de $\frac{\pi}{3}$`, prompt: r`Que vaut $e^{i\pi/3}$ ?`, type: "qcm", options: [r`$\frac{\sqrt3}{2}+\frac{i}{2}$`, r`$\frac12+i\frac{\sqrt3}{2}$`, r`$\frac12-i\frac{\sqrt3}{2}$`, r`$-\frac12+i\frac{\sqrt3}{2}$, car l'angle $\frac{\pi}{3}$ se trouverait dans le deuxième quadrant du cercle trigonométrique`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie réelle de $e^{i\pi/2}$`, prompt: r`Que vaut la partie réelle du nombre complexe $e^{i\pi/2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Module d'une exponentielle imaginaire`, prompt: r`Vrai ou faux : pour tout réel $\theta$, on a $\lvert e^{i\theta}\rvert=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Exponentielle imaginaire de $\pi$`, prompt: r`Que vaut $e^{i\pi}+1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Formule de Moivre`, prompt: r`La formule de Moivre affirme que, pour tout entier naturel $n$ et tout réel $\theta$ :`, type: "qcm", options: [r`$(\cos\theta+i\sin\theta)^n=\cos(n\theta)-i\sin(n\theta)$`, r`$(\cos\theta+i\sin\theta)^n=\cos(\theta^n)+i\sin(\theta^n)$`, r`$(\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta)$`, r`$(\cos\theta+i\sin\theta)^n=n\cos(n\theta)+in\sin(n\theta)$, car l'exposant se reporte sur le module et sur l'argument`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie imaginaire de $e^{i\pi/6}$`, prompt: r`Que vaut la partie imaginaire du nombre complexe $e^{i\pi/6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Produit de deux exponentielles`, prompt: r`Que vaut $e^{i\pi/4}\times e^{i\pi/4}$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$, car la somme des arguments $\frac{\pi}{4}+\frac{\pi}{4}=\frac{\pi}{2}$ correspondrait à un angle plat`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Additivité des exponentielles`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $e^{i(a+b)}=e^{ia}+e^{ib}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Puissance sixième`, prompt: r`Que vaut $\left(e^{i\pi/6}\right)^6$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Valeurs remarquables`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$e^{i\pi/2}=i$`, r`$e^{i\pi}=-1$`, r`$e^{i2\pi}=1$`, r`$e^{i\pi/3}=-\frac12+i\frac{\sqrt3}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Partie réelle d'une puissance`, prompt: r`Que vaut la partie réelle de $\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)^4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Expression de $\cos(3\theta)$`, prompt: r`En utilisant la formule de Moivre, $\cos(3\theta)$ s'exprime comme :`, type: "qcm", options: [r`$3\cos\theta-4\cos^3\theta$`, r`$4\cos^3\theta+3\cos\theta$`, r`$2\cos^3\theta-3\cos\theta$, car la partie réelle de $(\cos\theta+i\sin\theta)^3$ ne contiendrait que des termes en $\cos\theta$`, r`$4\cos^3\theta-3\cos\theta$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Puissance et duplication`, prompt: r`Vrai ou faux : pour tout réel $\theta$, on a $e^{i2\theta}=\left(e^{i\theta}\right)^2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Somme de racines de l'unité`, prompt: r`Quelle est la partie réelle de $\sum_{k=0}^{5}e^{ik\pi/3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Exponentielles et lignes trigonométriques`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$, $b$ et $\theta$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$e^{i(a-b)}=\frac{e^{ia}}{e^{ib}}$`, r`$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$`, r`$\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$`, r`$e^{i(\theta+\pi)}=e^{i\theta}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit de trois cosinus`, prompt: r`Que vaut $\prod_{k=1}^{3}\cos\frac{k\pi}{7}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`Somme de cosinus de racines cinquièmes`, prompt: r`Que vaut $\sum_{k=1}^{4}\cos\frac{2k\pi}{5}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-1$`, r`$-\frac12$, car les termes symétriques s'annuleraient deux à deux en ne laissant que le terme correspondant à $k=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Somme d'exponentielles conjuguées`, prompt: r`Vrai ou faux : pour tout réel $\theta$, on a $e^{i\theta}+e^{-i\theta}=2i\sin\theta$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Module au carré d'une différence`, prompt: r`Que vaut $\lvert e^{i2\pi/3}-1\rvert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Synthèse sur la forme complexe`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour tout réel $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$.`, r`$e^{i\pi/2}\times e^{i\pi/2}=-1$`, r`$e^{i\pi/4}$ est une solution de l'équation $z^2=i$.`, r`Pour tout réel $\theta$, $e^{i\theta}=e^{-i\theta}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s6": [
    { title: r`Puissance quatrième de sinus et cosinus`, prompt: r`Pour tout réel $x$, quelle est la valeur de $\sin^4x+\cos^4x$ ?`, type: "qcm", options: [r`$1$`, r`$1-2\sin^2x\cos^2x$`, r`$1-4\sin^2x\cos^2x$`, r`$1-2\sin x\cos x$, car on développerait $(\sin^2x+\cos^2x)^2$ sans faire apparaître le carré du produit`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur en $\frac{\pi}{4}$`, prompt: r`Que vaut $\sin^4x+\cos^4x$ lorsque $x=\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Identité des puissances quatrièmes`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Produit des carrés en $\frac{\pi}{4}$`, prompt: r`Que vaut $\sin^2x\cos^2x$ lorsque $x=\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Somme de deux cubes`, prompt: r`Si deux réels $u$ et $v$ vérifient $u+v=1$, alors $u^3+v^3$ est égal à :`, type: "qcm", options: [r`$1-3uv$`, r`$1+3uv$`, r`$1-uv$`, r`$1-3u^2v^2$, car le cube d'une somme ferait apparaître directement le produit des carrés`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur en $\frac{\pi}{4}$ pour les puissances sixièmes`, prompt: r`Que vaut $\sin^6x+\cos^6x$ lorsque $x=\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Expression de $\sin^6x+\cos^6x$`, prompt: r`Pour tout réel $x$, $\sin^6x+\cos^6x$ est égal à :`, type: "qcm", options: [r`$1-2\sin^2x\cos^2x$`, r`$1+3\sin^2x\cos^2x$`, r`$1-3\sin^2x\cos^2x$`, r`$1-3\sin^4x\cos^4x$, car en élevant $u+v=1$ au cube, le produit $uv$ serait lui aussi élevé au cube`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Identité des puissances huitièmes`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin^8x+\cos^8x=1-2\sin^2x\cos^2x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Valeur en $\frac{\pi}{6}$ pour les puissances sixièmes`, prompt: r`Que vaut $\sin^6x+\cos^6x$ lorsque $x=\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4375 }, difficulty: 3 },
    { title: r`Premières identités symétriques`, prompt: r`Parmi les identités suivantes, lesquelles sont vraies pour tout réel $x$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$`, r`$\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$`, r`$(\sin^2x+\cos^2x)^3=1$`, r`$\sin^4x-\cos^4x=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur en $\frac{\pi}{4}$ pour les puissances huitièmes`, prompt: r`Que vaut $\sin^8x+\cos^8x$ lorsque $x=\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Expression de $\sin^8x+\cos^8x$`, prompt: r`En posant $p=\sin^2x\cos^2x$, $\sin^8x+\cos^8x$ est égal à :`, type: "qcm", options: [r`$1-2p$`, r`$1-4p$`, r`$1-2p+p^2$, car on élèverait simplement $\sin^2x+\cos^2x=1$ au carré`, r`$1-4p+2p^2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Identité des puissances huitièmes`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Puissances quatrièmes avec un produit connu`, prompt: r`Soit $x$ un réel tel que $\sin x\cos x=\frac12$. Que vaut $\sin^4x+\cos^4x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Propriétés des puissances symétriques`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$`, r`Si $\sin x\cos x=\frac12$, alors $\sin^6x+\cos^6x=\frac14$.`, r`$\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$`, r`$\sin^4x+\cos^4x\le\frac12$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Puissances huitièmes en $\frac{\pi}{8}$`, prompt: r`Que vaut $\sin^8x+\cos^8x$ lorsque $x=\frac{\pi}{8}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.53125 }, difficulty: 4 },
    { title: r`Puissances dixièmes`, prompt: r`Soit $x$ un réel tel que $\sin x\cos x=\frac12$. Que vaut $\sin^{10}x+\cos^{10}x$ ?`, type: "qcm", options: [r`$\frac18$`, r`$\frac1{32}$`, r`$\frac1{16}$`, r`$\frac1{64}$, car les puissances dixièmes diviseraient encore le résultat par un facteur $2$ supplémentaire`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Puissances douzièmes`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin^{12}x+\cos^{12}x=1-3\sin^2x\cos^2x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Retrouver le produit à partir de la somme`, prompt: r`Sachant que $\sin^6x+\cos^6x=\frac14$, que vaut $\lvert\sin x\cos x\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Synthèse sur les puissances symétriques`, prompt: r`Parmi les identités ou inégalités suivantes, lesquelles sont vraies pour tout réel $x$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$`, r`$\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$`, r`$\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$`, r`$\sin^6x+\cos^6x\le\frac14$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s0": [
    { title: r`Première identité fondamentale`, prompt: r`Quelle est la valeur de $\sin^2\left(\frac{\pi}{7}\right)+\cos^2\left(\frac{\pi}{7}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Coordonnées sur le cercle trigonométrique`, prompt: r`Sur le cercle trigonométrique, le point $M(x)$ associé au réel $x$ a pour coordonnées :`, type: "qcm", options: [r`$(\sin x\,;\,\cos x)$`, r`$(\cos x\,;\,\sin x)$`, r`$(\cos x\,;\,\tan x)$`, r`$(1\,;\,x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Conversion de $30^\circ$`, prompt: r`Un angle de $30^\circ$ correspond-il à $\frac{\pi}{6}$ rad ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`De radians en degrés`, prompt: r`Un angle de $\frac{\pi}{3}$ rad correspond à combien de degrés ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 1 },
    { title: r`Période de la fonction cosinus`, prompt: r`Laquelle de ces égalités est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos(x+\pi)=\cos x$`, r`$\sin(x+2\pi)=-\sin x$`, r`$\cos\left(x+\frac{\pi}{2}\right)=\cos x$`, r`$\cos(x+2\pi)=\cos x$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Convertir $\frac{2\pi}{3}$`, prompt: r`Un angle de $\frac{2\pi}{3}$ rad correspond à combien de degrés ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 2 },
    { title: r`Période avec $4\pi$`, prompt: r`Pour tout réel $x$, le nombre $\sin(x+4\pi)$ est égal à :`, type: "qcm", options: [r`$\sin x$`, r`$-\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Appartenance au cercle`, prompt: r`Le point de coordonnées $\left(\cos\frac{2\pi}{3}\,;\,\sin\frac{2\pi}{3}\right)$ appartient-il au cercle trigonométrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés fondamentales`, prompt: r`Parmi les affirmations suivantes, cocher celles qui sont vraies pour tout réel $x$.`, type: "multi", options: [r`$\cos^2 x+\sin^2 x=1$`, r`$-1\le \cos x\le 1$`, r`$\sin(x+6\pi)=\sin x$`, r`$\cos(x+\pi)=\cos x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Convertir $150^\circ$`, prompt: r`La mesure en radians d'un angle de $150^\circ$ est :`, type: "qcm", options: [r`$\frac{\pi}{6}$`, r`$\frac{2\pi}{3}$`, r`$\frac{5\pi}{6}$`, r`$\frac{3\pi}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Retrouver un sinus`, prompt: r`On donne $\cos x=\frac{3}{5}$ avec $x\in\left[0\,;\,\frac{\pi}{2}\right]$. Quelle est la valeur de $\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 3 },
    { title: r`Réduction d'une grande période`, prompt: r`Pour tout réel $x$, l'expression $\cos(x+2024\pi)+\sin(x+2025\pi)$ est égale à :`, type: "qcm", options: [r`$\cos x+\sin x$`, r`$\cos x-\sin x$`, r`$-\cos x-\sin x$`, r`$-\cos x+\sin x$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Compatibilité cosinus-sinus`, prompt: r`Existe-t-il un réel $x$ tel que $\cos x=\frac{1}{4}$ et $\sin x=\frac{3}{4}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Conséquences d'un cosinus connu`, prompt: r`On considère un angle $x$ tel que $\cos x=-\frac{1}{3}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$\sin^2 x=\frac{8}{9}$`, r`$\sin x=\frac{2\sqrt2}{3}$`, r`$\cos(x+2\pi)=-\frac{1}{3}$`, r`$\cos(x+\pi)=\frac{1}{3}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Calculer un carré de sinus`, prompt: r`Sachant que $\cos x=\frac{1}{4}$ et que $x\in[0\,;\,\pi]$, quelle est la valeur de $\sin^2 x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.9375 }, difficulty: 4 },
    { title: r`Signe imposé par le quadrant`, prompt: r`Un angle $x$ vérifie $\cos x=-\frac{2}{3}$ et $\sin x<0$. Quelle est la valeur de $9\sin^2 x$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Réduction de plusieurs termes`, prompt: r`Pour tout réel $x$, le nombre $N=\cos(x+6\pi)+\cos(x+8\pi)+\sin(x+3\pi)+\sin(x+5\pi)$ est égal à :`, type: "qcm", options: [r`$0$`, r`$2\cos x+2\sin x$`, r`$-2\cos x+2\sin x$`, r`$2\cos x-2\sin x$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Un cosinus ne détermine pas le sinus`, prompt: r`Soit $x$ un réel tel que $\cos x=\frac{\sqrt2}{2}$. Peut-on affirmer que $\sin x=\frac{\sqrt2}{2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Vrai ou faux sur les propriétés`, prompt: r`Soit $x$ un réel. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`si $\cos x=\frac{1}{2}$ alors $\sin x=\frac{\sqrt3}{2}$`, r`$-1\le \sin(x+8\pi)\le 1$`, r`$\cos^2(x+5\pi)+\sin^2(x+5\pi)=1$`, r`$\sin(x+\pi)=-\sin x$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Angle imposé par les signes`, prompt: r`Un angle $x\in[0\,;\,\pi]$ vérifie $\sin x=\frac{\sqrt3}{2}$ et $\cos x<0$. Quelle est sa mesure en degrés ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s1": [
    { title: r`Somme de deux valeurs remarquables`, prompt: r`Quelle est la valeur de $\cos\frac{\pi}{3}+\sin\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Cosinus de $\frac{\pi}{4}$`, prompt: r`La valeur de $\cos\frac{\pi}{4}$ est :`, type: "qcm", options: [r`$\frac12$`, r`$\frac{\sqrt3}{2}$`, r`$\frac{\sqrt2}{2}$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Sinus de $\frac{\pi}{3}$`, prompt: r`A-t-on $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Tangente et cosinus de $\pi$`, prompt: r`Quelle est la valeur de $\tan\frac{\pi}{4}+\cos\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Sinus de $\frac{3\pi}{2}$`, prompt: r`La valeur de $\sin\frac{3\pi}{2}$ est :`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$0$`, r`$-\frac12$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Produit de tangentes`, prompt: r`Quelle est la valeur de $\tan\frac{\pi}{3}\times\tan\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Sinus et cosinus en $\frac{\pi}{2}$`, prompt: r`La valeur de $\sin\frac{\pi}{6}+\cos\frac{\pi}{2}$ est :`, type: "qcm", options: [r`$1$`, r`$\frac{\sqrt3}{2}$`, r`$0$`, r`$\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Cosinus de $\frac{3\pi}{2}$`, prompt: r`Le nombre $\cos\frac{3\pi}{2}$ est-il égal à $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Valeurs remarquables à reconnaître`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$`, r`$\sin\frac{\pi}{6}=\frac12$`, r`$\cos\frac{\pi}{3}=\frac12$`, r`$\cos\pi=-\frac12$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Tangente de $\frac{\pi}{6}$`, prompt: r`La valeur de $\tan\frac{\pi}{6}$ est :`, type: "qcm", options: [r`$\sqrt3$`, r`$\frac{\sqrt3}{3}$`, r`$1$`, r`$\frac12$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Carré d'une somme`, prompt: r`Quelle est la valeur de $\left(\sin\frac{\pi}{4}+\cos\frac{\pi}{4}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Somme de trois sinus`, prompt: r`L'expression $\sin\frac{\pi}{6}+\sin\frac{\pi}{4}+\sin\frac{\pi}{3}$ est égale à :`, type: "qcm", options: [r`$\frac{1+\sqrt2}{2}$`, r`$\frac{1+\sqrt3}{2}$`, r`$\frac{1+\sqrt2+\sqrt3}{2}$`, r`$\frac{\sqrt2+\sqrt3}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Comparaison à $1$`, prompt: r`Le nombre $\sin\frac{\pi}{3}+\cos\frac{\pi}{3}$ est-il supérieur à $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeurs remarquables et signes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$\tan\frac{\pi}{3}=\sqrt3$`, r`$\cos\frac{3\pi}{2}=-1$`, r`$\sin\frac{\pi}{2}=1$`, r`$\cos\pi=-1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Produit tangente-cosinus`, prompt: r`Quelle est la valeur de $\tan\frac{\pi}{3}\times\cos\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Différence de deux carrés`, prompt: r`Quelle est la valeur de $\left(\sin\frac{\pi}{3}+\cos\frac{\pi}{6}\right)^2-\left(\cos\frac{\pi}{3}+\sin\frac{\pi}{6}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Combinaison de carrés`, prompt: r`Pour $x=\frac{\pi}{3}$, l'expression $2\cos^2 x+3\sin^2 x$ est égale à :`, type: "qcm", options: [r`$\frac{11}{4}$`, r`$\frac{7}{4}$`, r`$3$`, r`$\frac{13}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Ordre du cosinus et du sinus`, prompt: r`Pour tout réel $x\in\left[0\,;\,\frac{\pi}{4}\right]$, a-t-on $\cos x\ge \sin x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Égalités remarquables`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$\cos\frac{\pi}{4}=\frac{\sqrt3}{2}$`, r`$\sin\frac{\pi}{3}=\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$`, r`$\tan\frac{\pi}{4}=1$`, r`$\cos\frac{\pi}{2}=0$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Côté opposé d'un triangle rectangle`, prompt: r`Un triangle rectangle possède un angle aigu de $\frac{\pi}{6}$ et son hypoténuse mesure $8$. Quelle est la longueur du côté opposé à cet angle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s2": [
    { title: r`Cosinus d'un angle opposé`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Parité du sinus`, prompt: r`Pour tout réel $x$, le nombre $\sin(-x)$ est égal à :`, type: "qcm", options: [r`$\sin x$`, r`$\cos x$`, r`$-\cos x$`, r`$-\sin x$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Angles supplémentaires`, prompt: r`A-t-on $\cos(\pi-x)=-\cos x$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Cosinus avec $\pi+x$`, prompt: r`Quelle est la valeur de $\cos\left(\pi+\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Décalage de $\frac{\pi}{2}$`, prompt: r`Pour tout réel $x$, le nombre $\cos\left(\frac{\pi}{2}+x\right)$ est égal à :`, type: "qcm", options: [r`$\sin x$`, r`$-\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Cosinus de $\frac{\pi}{2}+\frac{\pi}{6}$`, prompt: r`Quelle est la valeur de $\cos\left(\frac{\pi}{2}+\frac{\pi}{6}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Sinus de $2\pi-x$`, prompt: r`Pour tout réel $x$, le nombre $\sin(2\pi-x)$ est égal à :`, type: "qcm", options: [r`$\sin x$`, r`$\cos x$`, r`$-\sin x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Angles complémentaires`, prompt: r`Le nombre $\cos\left(\frac{\pi}{2}-x\right)$ est-il égal à $\sin x$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formules des angles associés`, prompt: r`Cocher les égalités vraies pour tout réel $x$.`, type: "multi", options: [r`$\sin(\pi+x)=-\sin x$`, r`$\cos(\pi-x)=-\cos x$`, r`$\sin(\pi-x)=-\sin x$`, r`$\cos(-x)=\cos x$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Cosinus de $\pi+x$`, prompt: r`Pour tout réel $x$, le nombre $\cos(\pi+x)$ est égal à :`, type: "qcm", options: [r`$-\cos x$`, r`$\cos x$`, r`$\sin x$`, r`$-\sin x$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Annulation de deux sinus`, prompt: r`Sachant que $\sin x=\frac{1}{3}$, quelle est la valeur de $\sin(\pi-x)+\sin(\pi+x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Somme de deux cosinus`, prompt: r`Pour tout réel $x$, l'expression $\cos(\pi-x)+\cos(\pi+x)$ est égale à :`, type: "qcm", options: [r`$0$`, r`$2\cos x$`, r`$-2\sin x$`, r`$-2\cos x$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Existence d'une égalité`, prompt: r`Existe-t-il un réel $x$ tel que $\sin(\pi-x)=\sin(\pi+x)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Angles associés et cosinus connu`, prompt: r`Sachant que $\cos x=\frac{1}{4}$, cocher les affirmations vraies.`, type: "multi", options: [r`$\cos(-x)=\frac14$`, r`$\sin\left(\frac{\pi}{2}-x\right)=-\frac14$`, r`$\cos(\pi-x)=-\frac14$`, r`$\sin\left(\frac{\pi}{2}+x\right)=\frac14$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Combinaison linéaire`, prompt: r`Sachant que $\cos x=\frac{2}{5}$, quelle est la valeur de $\cos(\pi-x)+\cos(\pi+x)+2\cos(-x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Trois transformations`, prompt: r`Sachant que $\sin x=\frac{3}{5}$ et $x\in\left[0\,;\,\frac{\pi}{2}\right]$, quelle est la valeur de $\sin(\pi-x)+\cos\left(\frac{\pi}{2}-x\right)+\sin(\pi+x)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 4 },
    { title: r`Somme de deux expressions`, prompt: r`Pour tout réel $x$, l'expression $\sin\left(\frac{\pi}{2}-x\right)+\cos(\pi+x)$ est égale à :`, type: "qcm", options: [r`$2\cos x$`, r`$0$`, r`$2\sin x$`, r`$-2\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Retrouver un cosinus`, prompt: r`Un réel $x$ vérifie $\cos(\pi-x)=\frac{1}{3}$. A-t-on $\cos x=-\frac{1}{3}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Signes et angles associés`, prompt: r`Sachant que $\sin x=\frac{\sqrt3}{2}$ et $\cos x=\frac12$, cocher les affirmations vraies.`, type: "multi", options: [r`$\sin(-x)=\frac{\sqrt3}{2}$`, r`$\sin(\pi-x)=\frac{\sqrt3}{2}$`, r`$\sin\left(\frac{\pi}{2}-x\right)=\frac12$`, r`$\cos(\pi+x)=-\frac12$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Produit de deux expressions`, prompt: r`Sachant que $\cos x=\frac{3}{5}$ et $\sin x=-\frac{4}{5}$, quelle est la valeur de $\cos\left(\frac{\pi}{2}+x\right)\times\sin(\pi-x)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.64 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s3": [
    { title: r`Nombre de solutions de $\cos x=0$`, prompt: r`Combien de solutions l'équation $\cos x=0$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Équation $\cos x=\cos\alpha$`, prompt: r`L'équation $\cos x=\cos\alpha$ équivaut à :`, type: "qcm", options: [r`$x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$, $k\in\mathbb{Z}$`, r`$x=-\alpha+k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Zéro du sinus`, prompt: r`$x=0$ est-il solution de l'équation $\sin x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombre de solutions de $\sin x=0$`, prompt: r`Combien de solutions l'équation $\sin x=0$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Équation $\tan x=\tan\alpha$`, prompt: r`L'équation $\tan x=\tan\alpha$ équivaut à :`, type: "qcm", options: [r`$x=\alpha+2k\pi$, $k\in\mathbb{Z}$`, r`$x=-\alpha+k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Solutions de $\cos x=\cos\frac{\pi}{4}$`, prompt: r`Combien de solutions l'équation $\cos x=\cos\frac{\pi}{4}$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équation $\sin x=\sin\alpha$`, prompt: r`L'équation $\sin x=\sin\alpha$ équivaut à :`, type: "qcm", options: [r`$x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+k\pi$, $k\in\mathbb{Z}$`, r`$x=\pi-\alpha+2k\pi$ seulement, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Solution de $\cos x=0$`, prompt: r`Le réel $x=\frac{\pi}{2}$ est-il solution de l'équation $\cos x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Équivalences de base`, prompt: r`Cocher les équivalences vraies, avec $k\in\mathbb{Z}$.`, type: "multi", options: [r`$\cos x=0\iff x=\frac{\pi}{2}+k\pi$`, r`$\sin x=0\iff x=k\pi$`, r`$\tan x=\tan\frac{\pi}{3}\iff x=\frac{\pi}{3}+k\pi$`, r`$\cos x=\cos\alpha\iff x=\alpha+k\pi$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reconnaître une solution de $\sin x=\frac12$`, prompt: r`Parmi ces réels, lequel est solution de $\sin x=\frac12$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{\pi}{4}$`, r`$\frac{\pi}{2}$`, r`$\frac{5\pi}{6}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Solutions sur trois périodes`, prompt: r`Combien de solutions l'équation $\sin x=\frac12$ possède-t-elle dans $[0\,;\,3\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Ensemble de solutions de $\cos x=\cos\frac{2\pi}{3}$`, prompt: r`L'ensemble des solutions dans $[0\,;\,2\pi[$ de l'équation $\cos x=\cos\frac{2\pi}{3}$ est :`, type: "qcm", options: [r`$\left\{\frac{2\pi}{3}\right\}$`, r`$\left\{\frac{2\pi}{3}\,;\,\frac{5\pi}{3}\right\}$`, r`$\left\{\frac{2\pi}{3}\,;\,\frac{4\pi}{3}\right\}$`, r`$\left\{\frac{\pi}{3}\,;\,\frac{5\pi}{3}\right\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $\sin x=\frac{\sqrt2}{2}$`, prompt: r`L'équation $\sin x=\frac{\sqrt2}{2}$ possède-t-elle exactement deux solutions dans $[0\,;\,2\pi[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Équations et ensembles de solutions`, prompt: r`Cocher les affirmations vraies, avec $k\in\mathbb{Z}$.`, type: "multi", options: [r`l'équation $\cos x=0$ a pour solutions $x=\frac{\pi}{2}+k\pi$`, r`l'équation $\sin x=0$ a pour solutions $x=k\pi$`, r`l'équation $\tan x=1$ a pour solutions $x=\frac{\pi}{4}+2k\pi$`, r`l'équation $\sin x=\sin\frac{\pi}{6}$ a pour solutions $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Solutions de $\tan x=1$`, prompt: r`Combien de solutions l'équation $\tan x=1$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Équation avec angle double`, prompt: r`Combien de solutions l'équation $\cos(2x)=\frac12$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Solutions de $\sin(2x)=0$`, prompt: r`L'ensemble des solutions dans $[0\,;\,\pi]$ de l'équation $\sin(2x)=0$ est :`, type: "qcm", options: [r`$\left\{0\,;\,\frac{\pi}{2}\,;\,\pi\right\}$`, r`$\left\{0\,;\,\pi\right\}$`, r`$\left\{\frac{\pi}{2}\right\}$`, r`$\left\{0\,;\,\frac{\pi}{4}\,;\,\frac{\pi}{2}\,;\,\frac{3\pi}{4}\,;\,\pi\right\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Équation impossible`, prompt: r`L'équation $\cos x=2$ admet-elle une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Équations classiques`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`l'équation $\sin x=\frac12$ n'a aucune solution dans $[0\,;\,2\pi[$`, r`l'équation $\cos x=\frac12$ a exactement deux solutions dans $[0\,;\,2\pi[$`, r`l'équation $\tan x=0$ a pour solutions $x=k\pi$, $k\in\mathbb{Z}$`, r`l'équation $\sin x=-1$ a pour solution $x=\frac{3\pi}{2}$ dans $[0\,;\,2\pi[$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Équation $\sin(2x)=\frac{\sqrt3}{2}$`, prompt: r`Combien de solutions l'équation $\sin(2x)=\frac{\sqrt3}{2}$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s4": [
    { title: r`Cosinus d'une somme`, prompt: r`Quelle est la valeur de $\cos\frac{\pi}{3}\cos\frac{\pi}{6}-\sin\frac{\pi}{3}\sin\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Formule de $\cos(a+b)$`, prompt: r`Pour tous réels $a$ et $b$, le nombre $\cos(a+b)$ est égal à :`, type: "qcm", options: [r`$\cos a\cos b+\sin a\sin b$`, r`$\cos a\cos b-\sin a\sin b$`, r`$\sin a\cos b+\cos a\sin b$`, r`$\sin a\sin b-\cos a\cos b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Formule de $\sin(a+b)$`, prompt: r`A-t-on $\sin(a+b)=\sin a\cos b+\cos a\sin b$ pour tous réels $a$ et $b$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Sinus d'une somme`, prompt: r`Quelle est la valeur de $\sin\frac{\pi}{6}\cos\frac{\pi}{3}+\cos\frac{\pi}{6}\sin\frac{\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Formule de $\cos(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, le nombre $\cos(a-b)$ est égal à :`, type: "qcm", options: [r`$\cos a\cos b-\sin a\sin b$`, r`$\sin a\cos b-\cos a\sin b$`, r`$\sin a\cos b+\cos a\sin b$`, r`$\cos a\cos b+\sin a\sin b$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Tangente d'une somme`, prompt: r`On donne $\tan a=2$ et $\tan b=3$, avec $a+b\ne\frac{\pi}{2}+k\pi$. Quelle est la valeur de $\tan(a+b)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Formule de $\sin(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, le nombre $\sin(a-b)$ est égal à :`, type: "qcm", options: [r`$\sin a\cos b+\cos a\sin b$`, r`$\cos a\sin b-\sin a\cos b$`, r`$\sin a\cos b-\cos a\sin b$`, r`$\sin a\sin b-\cos a\cos b$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Formule de $\cos(a-b)$`, prompt: r`A-t-on $\cos(a-b)=\cos a\cos b+\sin a\sin b$ pour tous réels $a$ et $b$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formules d'addition`, prompt: r`Cocher les formules vraies pour tous réels $a$ et $b$.`, type: "multi", options: [r`$\cos(a+b)=\cos a\cos b-\sin a\sin b$`, r`$\sin(a+b)=\sin a\cos b+\cos a\sin b$`, r`$\tan(a-b)=\frac{\tan a-\tan b}{1+\tan a\tan b}$`, r`$\cos(a-b)=\cos a\cos b-\sin a\sin b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Sinus d'un angle remarquable`, prompt: r`La valeur de $\sin\left(\frac{\pi}{3}+\frac{\pi}{6}\right)$ est :`, type: "qcm", options: [r`$1$`, r`$\frac{\sqrt3}{2}$`, r`$\frac12$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Sinus d'une somme avec des cosinus connus`, prompt: r`On donne $\cos a=\frac35$, $\sin a=\frac45$, $\cos b=\frac45$ et $\sin b=\frac35$, avec $a,b\in\left[0\,;\,\frac{\pi}{2}\right]$. Quelle est la valeur de $\sin(a+b)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Développer $\cos\left(\frac{\pi}{3}+x\right)$`, prompt: r`Pour tout réel $x$, l'expression $\cos\left(\frac{\pi}{3}+x\right)$ est égale à :`, type: "qcm", options: [r`$\frac12\cos x+\frac{\sqrt3}{2}\sin x$`, r`$\frac12\cos x-\frac{\sqrt3}{2}\sin x$`, r`$\frac{\sqrt3}{2}\cos x-\frac12\sin x$`, r`$\frac{\sqrt3}{2}\cos x+\frac12\sin x$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Formule de la tangente`, prompt: r`A-t-on $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$ lorsque $1-\tan a\tan b\ne 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Applications numériques`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$\cos\left(\frac{\pi}{4}+\frac{\pi}{4}\right)=0$`, r`$\sin\left(\frac{\pi}{4}-\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$`, r`$\cos\left(\frac{\pi}{6}-\frac{\pi}{6}\right)=1$`, r`$\sin\left(\frac{\pi}{6}+\frac{\pi}{3}\right)=1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Tangente d'une somme de tangentes simples`, prompt: r`On donne $\tan a=\frac12$ et $\tan b=\frac13$. Quelle est la valeur de $\tan(a+b)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Cosinus d'une différence`, prompt: r`On donne $\cos a=\frac35$, $\sin a=\frac45$, $\cos b=\frac45$ et $\sin b=\frac35$, avec $a,b\in\left[0\,;\,\frac{\pi}{2}\right]$. Quelle est la valeur de $\cos(a-b)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 4 },
    { title: r`Développer $\sin\left(x+\frac{\pi}{6}\right)$`, prompt: r`Pour tout réel $x$, l'expression $\sin\left(x+\frac{\pi}{6}\right)$ est égale à :`, type: "qcm", options: [r`$\frac12\sin x+\frac{\sqrt3}{2}\cos x$`, r`$\frac{\sqrt3}{2}\sin x-\frac12\cos x$`, r`$\frac12\sin x-\frac{\sqrt3}{2}\cos x$`, r`$\frac{\sqrt3}{2}\sin x+\frac12\cos x$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Existence d'une égalité`, prompt: r`Existe-t-il des réels $a$ et $b$ tels que $\cos(a+b)=\cos a+\cos b$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Formules d'addition à reconnaître`, prompt: r`Cocher les formules vraies pour tous réels $a$ et $b$ lorsque les expressions sont définies.`, type: "multi", options: [r`$\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$`, r`$\cos(a-b)=\cos a\cos b+\sin a\sin b$`, r`$\sin(a-b)=\sin a\cos b+\cos a\sin b$`, r`$\sin(a+b)=\sin a\cos b+\cos a\sin b$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Tangente d'une somme mixte`, prompt: r`On donne $\cos a=\frac35$, $\sin a=\frac45$ avec $a\in\left[0\,;\,\frac{\pi}{2}\right]$, et $\tan b=\frac{5}{12}$. Quelle est la valeur de $\tan(a+b)$ ?`, type: "numeric", answer: { type: "numeric", value: 3.9375 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s5": [
    { title: r`Cosinus double avec un cosinus connu`, prompt: r`Si $\cos a=\frac12$, quelle est la valeur de $\cos 2a$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Formule de $\sin 2a$`, prompt: r`Pour tout réel $a$, le nombre $\sin 2a$ est égal à :`, type: "qcm", options: [r`$\sin^2 a-\cos^2 a$`, r`$2\sin a$`, r`$2\sin a\cos a$`, r`$\cos^2 a-\sin^2 a$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cosinus double et carré`, prompt: r`A-t-on $\cos 2a=2\cos^2 a-1$ pour tout réel $a$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Sinus double avec un angle remarquable`, prompt: r`Si $\sin a=\frac{\sqrt2}{2}$ et $\cos a=\frac{\sqrt2}{2}$, quelle est la valeur de $\sin 2a$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Linéarisation de $\cos^2 a$`, prompt: r`Pour tout réel $a$, le nombre $\cos^2 a$ est égal à :`, type: "qcm", options: [r`$\frac{1+\cos 2a}{2}$`, r`$\frac{1-\cos 2a}{2}$`, r`$2(1+\cos 2a)$`, r`$\frac{1+\cos a}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Cosinus double avec un sinus connu`, prompt: r`Si $\sin a=\frac12$, quelle est la valeur de $\cos 2a$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Linéarisation de $\sin^2 a$`, prompt: r`Pour tout réel $a$, le nombre $\sin^2 a$ est égal à :`, type: "qcm", options: [r`$\frac{1+\cos 2a}{2}$`, r`$\frac{1-\cos 2a}{2}$`, r`$\frac{\cos 2a-1}{2}$`, r`$\frac{1-\cos a}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Identité avec la tangente`, prompt: r`A-t-on $1+\tan^2 x=\frac{1}{\cos^2 x}$ pour tout réel $x$ tel que $\cos x\ne 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formules de duplication et de linéarisation`, prompt: r`Cocher les formules vraies pour tout réel $a$ et tout $x$ tel que $\cos x\ne 0$.`, type: "multi", options: [r`$\sin 2a=2\sin^2 a$`, r`$\cos^2 a=\frac{1+\cos 2a}{2}$`, r`$\sin^2 a=\frac{1-\cos 2a}{2}$`, r`$1+\tan^2 x=\frac{1}{\cos^2 x}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Sinus double en $\frac{\pi}{12}$`, prompt: r`La valeur de $2\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt3}{2}$`, r`$\frac{\sqrt2}{2}$`, r`$1$`, r`$\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Cosinus double en $\frac{\pi}{6}$`, prompt: r`Quelle est la valeur de $2\cos^2\frac{\pi}{6}-1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Produit $\sin a\cos b$`, prompt: r`Pour tous réels $a$ et $b$, le produit $\sin a\cos b$ est égal à :`, type: "qcm", options: [r`$\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\frac{\cos(a-b)+\cos(a+b)}{2}$`, r`$\frac{\sin(a+b)+\sin(a-b)}{2}$`, r`$\frac{\cos(a-b)-\cos(a+b)}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Formule de $\tan 2a$`, prompt: r`A-t-on $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$ lorsque les expressions sont définies ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Formules produit-somme`, prompt: r`Cocher les formules vraies pour tous réels $a$ et $b$.`, type: "multi", options: [r`$\cos a\cos b=\frac{\cos(a-b)+\cos(a+b)}{2}$`, r`$\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$`, r`$\sin a\cos b=\frac{\sin(a-b)-\sin(a+b)}{2}$`, r`$\sin 2a=2\sin a\cos a$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Carré d'une différence de carrés`, prompt: r`Quelle est la valeur de $\left(\cos^2\frac{\pi}{12}-\sin^2\frac{\pi}{12}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Cosinus double avec un triplet pythagoricien`, prompt: r`Sachant que $\cos a=\frac35$ et $\sin a=\frac45$, quelle est la valeur de $\cos 2a$ ?`, type: "numeric", answer: { type: "numeric", value: -0.28 }, difficulty: 4 },
    { title: r`Tangente double`, prompt: r`Sachant que $\tan a=\frac12$, la valeur de $\tan 2a$ est :`, type: "qcm", options: [r`$\frac43$`, r`$1$`, r`$\frac34$`, r`$\frac45$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Sinus double d'un angle remarquable`, prompt: r`Sachant que $\sin a=\frac12$ et $\cos a=\frac{\sqrt3}{2}$, a-t-on $\sin 2a=\frac{\sqrt3}{2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Conséquences d'un cosinus connu`, prompt: r`Sachant que $\cos a=\frac12$, cocher les affirmations vraies.`, type: "multi", options: [r`$\cos 2a=-\frac12$`, r`$\cos^2 a=\frac34$`, r`$\sin^2 a=\frac34$`, r`$1+\tan^2 a=4$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Simplification d'une expression`, prompt: r`Sachant que $\cos a=\frac23$, quelle est la valeur de $\cos 2a+2\sin^2 a$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s6": [
    { title: r`Amplitude de $3\cos x+4\sin x$`, prompt: r`Quelle est la valeur de $R$ pour l'expression $3\cos x+4\sin x$ écrite sous la forme $R\cos(x-\varphi)$ avec $R>0$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Formule de l'amplitude`, prompt: r`Pour l'expression $a\cos x+b\sin x$, l'amplitude $R$ vaut :`, type: "qcm", options: [r`$a^2+b^2$`, r`$|a|+|b|$`, r`$\sqrt{a^2-b^2}$`, r`$\sqrt{a^2+b^2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Amplitude de $\cos x+\sin x$`, prompt: r`Peut-on écrire $\cos x+\sin x$ sous la forme $R\cos(x-\varphi)$ avec $R=\sqrt2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Amplitude de $5\cos x+12\sin x$`, prompt: r`Quelle est la valeur de $R$ pour l'expression $5\cos x+12\sin x$ écrite sous la forme $R\cos(x-\varphi)$ avec $R>0$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Calcul de $\cos\varphi$`, prompt: r`Si $a\cos x+b\sin x=R\cos(x-\varphi)$, alors $\cos\varphi$ est égal à :`, type: "qcm", options: [r`$\frac{b}{R}$`, r`$\frac{a}{R}$`, r`$\frac{R}{a}$`, r`$-\frac{a}{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Carré de l'amplitude`, prompt: r`Pour $a=1$ et $b=2$, quelle est la valeur de $R^2$ dans l'écriture $a\cos x+b\sin x=R\cos(x-\varphi)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Condition d'existence de solutions`, prompt: r`L'équation $a\cos x+b\sin x=c$ possède des solutions si et seulement si :`, type: "qcm", options: [r`$c^2\le a^2+b^2$`, r`$c^2\ge a^2+b^2$`, r`$c\le a+b$`, r`$c=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Équation sans solution`, prompt: r`L'équation $\cos x+\sin x=2$ possède-t-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Forme linéaire et existence`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $a=3$ et $b=4$, alors $R=5$`, r`$a\cos x+b\sin x=R\cos(x-\varphi)$ avec $\cos\varphi=\frac{a}{R}$`, r`dans cette écriture, $\sin\varphi=\frac{b}{R}$`, r`l'équation $\cos x+\sin x=1$ n'a pas de solution`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Équation $3\cos x+4\sin x=6$`, prompt: r`L'équation $3\cos x+4\sin x=6$ :`, type: "qcm", options: [r`a une infinité de solutions`, r`a exactement une solution`, r`n'a aucune solution`, r`a exactement deux solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Amplitude de $\sqrt3\cos x+\sin x$`, prompt: r`On écrit $\sqrt3\cos x+\sin x=R\cos(x-\varphi)$ avec $R>0$. Quelle est la valeur de $R$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Réduire $\sqrt3\cos x+\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\sqrt3\cos x+\sin x$ est égale à :`, type: "qcm", options: [r`$2\cos\left(x+\frac{\pi}{6}\right)$`, r`$\cos\left(x-\frac{\pi}{3}\right)$`, r`$\sqrt2\cos\left(x-\frac{\pi}{4}\right)$`, r`$2\cos\left(x-\frac{\pi}{6}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Équation au maximum de l'amplitude`, prompt: r`L'équation $\sqrt3\cos x+\sin x=2$ possède-t-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Étude de $3\cos x+4\sin x$`, prompt: r`On considère $f(x)=3\cos x+4\sin x$. Cocher les affirmations vraies.`, type: "multi", options: [r`$R=5$`, r`l'équation $f(x)=5$ admet des solutions`, r`l'équation $f(x)=6$ admet des solutions`, r`$f(x)=5\cos(x-\varphi)$ avec $\cos\varphi=\frac35$ et $\sin\varphi=\frac45$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Nombre de solutions de $3\cos x+4\sin x=5$`, prompt: r`Combien de solutions l'équation $3\cos x+4\sin x=5$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Équation $\cos x-\sqrt3\sin x=1$`, prompt: r`Combien de solutions l'équation $\cos x-\sqrt3\sin x=1$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nombre de solutions de $2\cos x+2\sin x=1$`, prompt: r`Combien de solutions l'équation $2\cos x+2\sin x=1$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Équation au maximum pour $5$ et $12$`, prompt: r`L'équation $5\cos x+12\sin x=13$ possède-t-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur $3\cos x+4\sin x$`, prompt: r`Cocher les affirmations vraies concernant l'équation $3\cos x+4\sin x=c$.`, type: "multi", options: [r`l'équation $3\cos x+4\sin x=5$ admet une solution`, r`l'équation $3\cos x+4\sin x=5$ admet exactement deux solutions dans $[0\,;\,2\pi[$`, r`l'équation $3\cos x+4\sin x=6$ n'admet aucune solution`, r`l'équation $3\cos x+4\sin x=0$ admet deux solutions dans $[0\,;\,2\pi[$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Déterminer l'angle $\varphi$`, prompt: r`On écrit $2\cos x+2\sin x=R\cos(x-\varphi)$ avec $R>0$ et $\varphi\in[0\,;\,2\pi[$. Quelle est la valeur de $\frac{\varphi}{\pi}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s7": [
    { title: r`Dérivée de $\sin$ en $0$`, prompt: r`Quelle est la valeur de la dérivée de $\sin x$ en $x=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $\cos$`, prompt: r`La dérivée de $\cos x$ est :`, type: "qcm", options: [r`$-\sin x$`, r`$\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite usuelle du sinus`, prompt: r`A-t-on $\lim_{h\to 0}\frac{\sin h}{h}=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivée de $\cos$ en $\frac{\pi}{2}$`, prompt: r`Quelle est la valeur de la dérivée de $\cos x$ en $x=\frac{\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Limite de $(\cos h-1)/h$`, prompt: r`La limite $\lim_{h\to 0}\frac{\cos h-1}{h}$ est égale à :`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$0$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée en $0$ d'une combinaison`, prompt: r`Soit $f(x)=2\sin x+3\cos x$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Valeur exacte de $\cos\frac{\pi}{12}$`, prompt: r`La valeur de $\cos\frac{\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{2}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Cosinus de $\frac{\pi}{5}$`, prompt: r`A-t-on $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Valeurs exactes à reconnaître`, prompt: r`Cocher les égalités exactes.`, type: "multi", options: [r`$\sin\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$`, r`$\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$`, r`$\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Dérivée de $x\sin x$`, prompt: r`La dérivée de $f(x)=x\sin x$ est :`, type: "qcm", options: [r`$\cos x$`, r`$\sin x+x\cos x$`, r`$x\cos x$`, r`$\sin x-x\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite de $\sin(3h)/h$`, prompt: r`Quelle est la valeur de $\lim_{h\to 0}\frac{\sin(3h)}{h}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limite de $(\cos x-1)/x^2$`, prompt: r`La limite $\lim_{x\to 0}\frac{\cos x-1}{x^2}$ est égale à :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-1$`, r`$-\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dérivée de $\cos$`, prompt: r`La dérivée de la fonction $\cos x$ est-elle égale à $-\sin x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Limites et dérivées usuelles`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$\lim_{h\to 0}\frac{\sin h}{h}=1$`, r`$\lim_{h\to 0}\frac{\cos h-1}{h}=0$`, r`$\lim_{h\to 0}\frac{\sin h}{h}=0$`, r`la dérivée de $\sin x$ est $\cos x$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Dérivée en $\frac{\pi}{4}$`, prompt: r`Soit $f(x)=\sin x+\cos x$. Quelle est la valeur de $f'\left(\frac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Combinaison de deux limites`, prompt: r`Quelle est la valeur de $\lim_{h\to 0}\left(\frac{\sin(2h)}{h}-\frac{\cos h-1}{h}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Produit trigonométrique en $\frac{\pi}{12}$`, prompt: r`La valeur exacte de $\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ est :`, type: "qcm", options: [r`$\frac12$`, r`$\frac{\sqrt3}{4}$`, r`$\frac14$`, r`$\frac{\sqrt2}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Dérivée d'une somme`, prompt: r`La fonction $f(x)=\sin x+\cos x$ a-t-elle pour dérivée $f'(x)=\cos x-\sin x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Limites de référence`, prompt: r`Cocher les limites vraies.`, type: "multi", options: [r`$\lim_{h\to 0}\frac{\sin h}{h}=1$`, r`$\lim_{h\to 0}\frac{\cos h-1}{h}=0$`, r`$\lim_{h\to 0}\frac{\sin(2h)}{h}=2$`, r`$\lim_{h\to 0}\frac{\sin h}{h^2}=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite de $(\cos(2h)-1)/h^2$`, prompt: r`Quelle est la valeur de $\lim_{h\to 0}\frac{\cos(2h)-1}{h^2}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-trigonometrie-p0-s0": [
    r`**Étape 1 — Situer la trigonométrie du lycée.**
La trigonométrie est née de l'astronomie et de la géométrie du triangle. Cependant, au lycée, elle devient l'étude d'une fonction du réel : à chaque nombre $x$, on associe les deux nombres $\cos x$ et $\sin x$.

**Étape 2 — Comprendre le passage au cercle.**
Le point de vue du cercle trigonométrique permet de définir $\cos x$ et $\sin x$ pour tout réel $x$, et pas seulement pour les angles aigus d'un triangle rectangle. C'est ce passage du triangle au cercle qui est au cœur du chapitre.

**Étape 3 — Éliminer les distracteurs.**
B réduit la trigonométrie aux triangles rectangles. C impose les degrés, alors que le cours travaille en radians. D ne correspond pas du tout à l'objet du chapitre. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « les fonctions $\cos x$ et $\sin x$ définies pour tout réel $x$ ».`,
    r`**Étape 1 — Rappeler la propriété fondamentale.**
Pour tout réel $x$ et tout entier $k$, les réels $x$ et $x+2k\pi$ donnent le même point $M(x)$ du cercle trigonométrique. Ajouter $2k\pi$ revient à effectuer $k$ tours complets du cercle.

**Étape 2 — Appliquer aux quatre valeurs de $k$.**
Pour $k=0$, on obtient $x$. Pour $k=1$, on obtient $x+2\pi$ ; pour $k=2$, $x+4\pi$ ; pour $k=3$, $x+6\pi$. Tous ces nombres sont de la forme $x+2k\pi$ et représentent donc le même point du cercle.

**Étape 3 — Conclure.**
Les quatre nombres donnent un seul et même point. Le nombre de points distincts est donc $1$.

> **Conclusion.** Le nombre de points distincts est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la règle du cours.**
Le cours insiste sur un point de méthode : il ne faut jamais mélanger les degrés et les radians dans une même formule. Les calculs de trigonométrie se font en radians.

**Étape 2 — Justifier.**
Les degrés et les radians sont deux unités de mesure d'angle différentes. Une expression comme $x+2k\pi$ n'a de sens qu'avec $x$ en radians, car $2\pi$ représente un tour complet en radians. Écrire $x+2k\pi$ avec $x$ en degrés reviendrait à additionner des unités incompatibles.

**Étape 3 — Répondre.**
Il faut donc d'abord convertir les angles donnés en degrés, puis travailler en radians. La réponse est non.

> **Conclusion.** La réponse est « non » : on ne mélange pas degrés et radians dans une même formule, et on écrit toujours les angles en radians pour calculer.`,
    r`**Étape 1 — Interpréter un tour complet.**
Le tour complet du cercle trigonométrique a pour longueur $2\pi$. Sur la droite réelle enroulée autour du cercle, ajouter $2\pi$ correspond donc à un tour complet.

**Étape 2 — Répéter pour $k$ tours.**
Ajouter $2k\pi$ avec $k$ entier relatif correspond à $k$ tours complets, dans le sens positif si $k>0$ et dans le sens négatif si $k<0$. On revient alors au même point du cercle.

**Étape 3 — Éliminer les distracteurs.**
A utiliserait un demi-tour seulement. C mélange degrés et radians. D multiplierait $x$ par $k\pi$, ce qui ne traduit pas un retour au même point. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $x+2k\pi$ avec $k$ entier relatif ».`,
    r`**Étape 1 — Relier tours et radians.**
Un tour complet du cercle trigonométrique correspond à une longueur de $2\pi$ radians, car le cercle a pour rayon $1$ et pour périmètre $2\pi \times 1=2\pi$.

**Étape 2 — Diviser par $\pi$.**
Le nombre $2\pi$ s'écrit $2 \times \pi$. Un tour complet représente donc $2$ fois $\pi$ radians.

**Étape 3 — Conclure.**
La question demande combien de fois $\pi$ radians représentent un tour complet : la réponse est $2$.

> **Conclusion.** Un tour complet correspond à $\boxed{2}$ fois $\pi$ radians.`,
    r`**Étape 1 — Rappeler la limite du point de vue du triangle.**
Dans un triangle rectangle, les rapports trigonométriques ne concernent que des angles aigus, compris entre $0$ et $\dfrac{\pi}{2}$. Ce point de vue ne permet pas de parler de $\cos x$ ou $\sin x$ pour un réel $x$ quelconque.

**Étape 2 — Expliquer l'apport du cercle.**
En enroulant la droite réelle autour du cercle trigonométrique, on associe à tout réel $x$ un point $M(x)$. On définit alors $\cos x$ et $\sin x$ comme les coordonnées de ce point, pour tout réel $x$. On peut ainsi étudier des phénomènes périodiques, comme les mouvements de roue ou les ondes.

**Étape 3 — Éliminer les distracteurs.**
A est trop restrictive. B est l'inverse de la méthode du cours. D est faux car le cercle est une figure géométrique essentielle. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Définir $\cos x$ et $\sin x$ pour tout réel $x$. ».`,
    r`**Étape 1 — Calculer le nombre de tours.**
Un tour complet correspond à $2\pi$ radians. Pour savoir combien de tours représentent $6\pi$ radians, on divise :
$$\dfrac{6\pi}{2\pi}=3.$$

**Étape 2 — Interpréter.**
Le nombre $6\pi$ s'obtient en ajoutant trois fois $2\pi$ à $0$. Parcourir $6\pi$ radians revient donc à faire trois tours complets du cercle trigonométrique.

**Étape 3 — Conclure.**
Le nombre de tours complets est $3$.

> **Conclusion.** $6\pi$ radians représentent $\boxed{3}$ tours complets.`,
    r`**Étape 1 — Rappeler l'évolution historique.**
La trigonométrie est née de l'astronomie et de la géométrie du triangle. Elle sert encore à calculer des longueurs ou des angles dans un triangle rectangle.

**Étape 2 — Expliquer le point de vue du lycée.**
Au lycée, la trigonométrie dépasse largement les triangles rectangles : elle devient l'étude des fonctions $\cos$ et $\sin$ définies pour tout réel $x$ grâce au cercle trigonométrique. On y étudie aussi les équations trigonométriques et les phénomènes périodiques.

**Étape 3 — Répondre.**
La trigonométrie ne se limite donc pas aux triangles rectangles. La réponse est non.

> **Conclusion.** La réponse est « non » : au lycée, la trigonométrie s'étend à tout réel $x$ par l'intermédiaire du cercle trigonométrique et des fonctions $\cos$ et $\sin$.`,
    r`**Étape 1 — Vérifier A et B.**
A : le cours cite la visualisation exacte comme première exigence : savoir placer un angle sur le cercle et lire immédiatement les signes. A est vraie. B : la rigueur des équivalences impose de résoudre en radians avec les $+2k\pi$, où $k \in \mathbb{Z}$. B est vraie.

**Étape 2 — Réfuter C.**
C : le cours affirme au contraire que les formules d'addition ne se récitent pas au hasard. Elles doivent être comprises et retrouvées à partir du cercle et de la symétrie. C est fausse.

**Étape 3 — Vérifier D.**
D : l'autonomie dans les formules est la troisième exigence mise en avant. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « La visualisation exacte : savoir placer un angle sur le cercle et lire les signes. », la proposition B : « La rigueur des équivalences : résoudre en radians avec les $+2k\pi$, $k \in \mathbb{Z}$. » et la proposition D : « L'autonomie dans les formules, à retrouver à partir du cercle et de la symétrie. ».`,
    r`**Étape 1 — Isoler $k$ dans l'encadrement.**
On part de
$$0 \le \dfrac{\pi}{3}+2k\pi < 2\pi.$$
En retranchant $\dfrac{\pi}{3}$ partout, on obtient
$$-\dfrac{\pi}{3} \le 2k\pi < \dfrac{5\pi}{3}.$$

**Étape 2 — Diviser par $2\pi$.**
Comme $2\pi>0$, les inégalités sont conservées :
$$-\dfrac{1}{6} \le k < \dfrac{5}{6}.$$

**Étape 3 — Chercher les entiers.**
Le seul entier $k$ vérifiant $-\dfrac{1}{6} \le k < \dfrac{5}{6}$ est $k=0$. Il y a donc une seule valeur de $k$, qui donne le réel $\dfrac{\pi}{3}$ dans l'intervalle demandé.

> **Conclusion.** Le nombre de valeurs de $k$ est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler l'origine des formules d'addition.**
Les formules d'addition, comme $\cos(a+b)=\cos a\cos b-\sin a\sin b$, ne sont pas des formules arbitraires. Elles se démontrent et se retrouvent à partir du cercle trigonométrique et des symétries du repère.

**Étape 2 — Expliquer la démarche attendue.**
Le cours demande une autonomie dans les formules : il faut savoir les retrouver à partir du cercle et de la symétrie, plutôt que de les réciter au hasard. Cette méthode permet de contrôler les signes et de comprendre pourquoi les formules ont telle ou telle forme.

**Étape 3 — Éliminer les distracteurs.**
A est faux car les formules d'addition sont vraies. B est faux car elles servent constamment. C est faux car elles ne dépendent pas du repère choisi. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Parce qu'elles se retrouvent avec le cercle et la symétrie. ».`,
    r`**Étape 1 — Diviser par $\pi$.**
L'encadrement $-4\pi \le 2k\pi \le 4\pi$ devient, en divisant chaque membre par $\pi>0$, qui ne change pas le sens des inégalités,
$$-4 \le 2k \le 4.$$

**Étape 2 — Isoler $k$.**
En divisant chaque membre par $2>0$, on obtient
$$-2 \le k \le 2.$$
Il s'agit bien d'inégalités larges, car les bornes de l'intervalle initial sont incluses.

**Étape 3 — Lister les entiers.**
Les entiers $k$ compris entre $-2$ et $2$ inclus sont $-2,-1,0,1,2$. Ils donnent respectivement les réels $-4\pi,-2\pi,0,2\pi,4\pi$, tous situés dans l'intervalle demandé. Il y en a donc $5$.

> **Conclusion.** Le nombre d'entiers $k$ est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la propriété de périodicité.**
Lorsque l'on enroule la droite réelle sur le cercle trigonométrique, deux réels distants d'un multiple entier de $2\pi$ donnent le même point. Autrement dit, pour tout réel $x$ et tout $k \in \mathbb{Z}$,
$$M(x+2k\pi)=M(x).$$

**Étape 2 — Appliquer à l'énoncé.**
Le réel $x+2k\pi$ s'obtient à partir de $x$ en ajoutant $2k\pi$, c'est-à-dire $k$ tours complets du cercle. On revient donc au point de départ $M(x)$.

**Étape 3 — Répondre.**
Les deux réels donnent bien le même point du cercle trigonométrique. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour tout $x$ réel et tout $k \in \mathbb{Z}$, les réels $x$ et $x+2k\pi$ donnent le même point du cercle trigonométrique.`,
    r`**Étape 1 — Vérifier A.**
A : le cours définit la trigonométrie du lycée comme l'étude des deux fonctions qui, à chaque réel $x$, associent $\cos x$ et $\sin x$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
B : le cours répète qu'il ne faut jamais mélanger degrés et radians et qu'il faut écrire les angles en radians pour calculer. Une équation trigonométrique ne se résout donc pas « en degrés » sans conversion. B est fausse. C : les solutions s'écrivent avec les $+2k\pi$, où $k$ est un entier relatif, ce qui traduit la périodicité du cercle. C est vraie.

**Étape 3 — Vérifier D.**
D : le passage du triangle au cercle est explicitement présenté comme le cœur du chapitre. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « À chaque réel $x$, on associe deux nombres $\cos x$ et $\sin x$. », la proposition C : « Les solutions s'écrivent souvent avec $+2k\pi$, où $k \in \mathbb{Z}$. » et la proposition D : « Le passage du triangle au cercle est central dans ce chapitre. ».`,
    r`**Étape 1 — Diviser par $\pi$.**
L'encadrement $-\pi \le \dfrac{\pi}{2}+2k\pi < 3\pi$ devient, en divisant par $\pi>0$,
$$-1 \le \dfrac{1}{2}+2k < 3.$$

**Étape 2 — Isoler $k$.**
En retranchant $\dfrac{1}{2}$ à chaque membre :
$$-\dfrac{3}{2} \le 2k < \dfrac{5}{2}.$$
En divisant par $2$ :
$$-\dfrac{3}{4} \le k < \dfrac{5}{4}.$$

**Étape 3 — Lister les entiers.**
Les entiers qui vérifient $-\dfrac{3}{4} \le k < \dfrac{5}{4}$ sont $k=0$ et $k=1$. Il y en a donc deux.

> **Conclusion.** Le nombre d'entiers $k$ est $\boxed{2}$.`,
    r`**Étape 1 — Lire la structure de l'écriture.**
L'écriture $x=\dfrac{\pi}{3}+2k\pi$ avec $k \in \mathbb{Z}$ signifie que $k$ prend successivement toutes les valeurs entières relatives. Pour chaque valeur de $k$, on obtient un réel solution.

**Étape 2 — Décrire l'ensemble obtenu.**
On obtient donc tous les nombres de la forme $\dfrac{\pi}{3}+2k\pi$ : pour $k=0$, $\dfrac{\pi}{3}$ ; pour $k=1$, $\dfrac{\pi}{3}+2\pi$ ; pour $k=-1$, $\dfrac{\pi}{3}-2\pi$ ; et ainsi de suite. Tous ces nombres donnent le même point du cercle que $\dfrac{\pi}{3}$.

**Étape 3 — Éliminer les distracteurs.**
B oublie tous les autres représentants. C décrit un intervalle, ce qui n'est pas une suite discrète de solutions. D omet le facteur $\pi$ dans $2k\pi$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Les réels de la forme $\dfrac{\pi}{3}+2k\pi$ où $k \in \mathbb{Z}$. ».`,
    r`**Étape 1 — Isoler $k$.**
On part de
$$0 \le \dfrac{\pi}{4}+2k\pi \le 4\pi.$$
En retranchant $\dfrac{\pi}{4}$ puis en divisant par $\pi>0$ :
$$-\dfrac{1}{4} \le 2k \le 4-\dfrac{1}{4}=\dfrac{15}{4}.$$
En divisant par $2$ :
$$-\dfrac{1}{8} \le k \le \dfrac{15}{8}.$$

**Étape 2 — Chercher les entiers.**
On a $\dfrac{15}{8}=1{,}875$. Les entiers compris entre $-\dfrac{1}{8}$ et $1{,}875$ sont $k=0$ et $k=1$.

**Étape 3 — Vérifier les valeurs.**
Pour $k=0$, on obtient $\dfrac{\pi}{4}$, qui est bien dans l'intervalle. Pour $k=1$, on obtient $\dfrac{\pi}{4}+2\pi=\dfrac{9\pi}{4}$, qui est aussi dans l'intervalle. Pour $k=2$, on dépasse $4\pi$. Il y a donc deux valeurs.

> **Conclusion.** Le nombre d'entiers $k$ est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le sens de $x+2k\pi$.**
Lorsque l'on ajoute $2k\pi$ à un réel $x$, avec $k$ entier relatif, on ajoute $k$ fois la longueur d'un tour complet du cercle trigonométrique. Le point d'arrivée est donc le même que le point de départ.

**Étape 2 — Interpréter la question.**
L'écriture $x+2k\pi$ avec $k \in \mathbb{Z}$ décrit exactement l'ensemble des réels qui représentent le même point du cercle que $x$. Cela correspond à un retour au même point après un nombre entier de tours, dans un sens ou dans l'autre.

**Étape 3 — Répondre.**
L'écriture traduit bien cette idée. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $x+2k\pi$ avec $k \in \mathbb{Z}$ traduit un retour au même point du cercle après un nombre entier de tours.`,
    r`**Étape 1 — Vérifier A.**
A : le point de méthode du cours impose d'écrire les angles en radians pour calculer. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
B : sans symbole de degré, l'écriture $\cos(60)$ désigne le cosinus du réel $60$, donc de $60$ radians, et non de $60^\circ$. B est vraie. C : le cours interdit de mélanger degrés et radians dans une même formule. C est fausse.

**Étape 3 — Vérifier D.**
D : la rigueur des équivalences consiste à résoudre en radians avec les $+2k\pi$, où $k \in \mathbb{Z}$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Pour calculer, on écrit toujours les angles en radians. », la proposition B : « L'écriture $\cos(60)$ sans symbole désigne le cosinus de $60$ radians. » et la proposition D : « Une équation trigonométrique se résout avec les $+2k\pi$, où $k \in \mathbb{Z}$. ».`,
    r`**Étape 1 — Diviser par $\pi$.**
L'encadrement $-\pi < \dfrac{\pi}{6}+2k\pi < 5\pi$ devient
$$-1 < \dfrac{1}{6}+2k < 5.$$

**Étape 2 — Isoler $k$.**
En retranchant $\dfrac{1}{6}$ :
$$-\dfrac{7}{6} < 2k < \dfrac{29}{6}.$$
En divisant par $2$ :
$$-\dfrac{7}{12} < k < \dfrac{29}{12}.$$

**Étape 3 — Chercher les entiers.**
On a $-\dfrac{7}{12}\approx -0{,}583$ et $\dfrac{29}{12}\approx 2{,}417$. Les entiers strictement compris entre ces deux nombres sont $k=0$, $k=1$ et $k=2$. Il y en a donc trois.

> **Conclusion.** Le nombre d'entiers $k$ est $\boxed{3}$.`,
  ],
  "1re-trigonometrie-p1-s0": [
    r`**Étape 1 — Rappeler la définition d'un repère orthonormé direct.**
Dans un repère orthonormé direct $(O;I;J)$, le quart de tour qui transforme le vecteur $\overrightarrow{OI}$ en le vecteur $\overrightarrow{OJ}$ est orienté dans le sens positif, appelé sens trigonométrique ou sens direct.

**Étape 2 — Appliquer à $I$ et $J$.**
Le point $I$ correspond au vecteur $\overrightarrow{OI}$ et le point $J$ au vecteur $\overrightarrow{OJ}$. Aller de $I$ vers $J$ par un quart de tour correspond donc au sens positif.

**Étape 3 — Éliminer les distracteurs.**
B décrit le sens négatif, contraire à la convention. C mélange orientation du repère et droite tangente. D est faux car le caractère direct fixe précisément le sens positif. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « le sens positif, de $I$ vers $J$ ».`,
    r`**Étape 1 — Rappeler la définition du cercle trigonométrique.**
Le cercle trigonométrique $\mathcal{C}$ est le cercle de centre $O$ et de rayon $1$ dans le repère orthonormé $(O;I;J)$. L'unité de longueur est donc celle du repère.

**Étape 2 — Lire le rayon.**
Par définition, tous les points $M$ de $\mathcal{C}$ vérifient $OM=1$. Le rayon vaut donc $1$.

**Étape 3 — Vérifier la cohérence.**
Le point $I$ appartient à $\mathcal{C}$ et $OI=1$ puisque $I$ est le point de coordonnées $(1;0)$. Le rayon est bien $1$.

> **Conclusion.** Le rayon du cercle trigonométrique est $\boxed{1}$.`,
    r`**Étape 1 — Construire la droite des réels.**
La droite réelle est tangente au cercle $\mathcal{C}$ au point $I$. On choisit $I$ comme origine et pour unité de longueur le rayon du cercle.

**Étape 2 — Comparer avec le rayon.**
Le cercle trigonométrique a pour rayon $1$. L'unité choisie sur la droite des réels est donc elle aussi égale à $1$, c'est-à-dire au rayon du cercle.

**Étape 3 — Conclure.**
C'est cette égalité entre unité de la droite et rayon du cercle qui permet d'enrouler la droite sur le cercle sans déformation : un arc de longueur $x$ correspond à un réel $x$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : sur la droite des réels tangente en $I$, l'unité de longueur est égale au rayon du cercle trigonométrique.`,
    r`**Étape 1 — Interpréter $x=\pi$.**
Le réel $x$ correspond à un arc de longueur $|x|$ parcouru à partir de $I$. Pour $x=\pi>0$, on parcourt donc un arc de longueur $\pi$ dans le sens positif.

**Étape 2 — Situer ce point sur le cercle.**
Un tour complet a pour longueur $2\pi$. La longueur $\pi$ correspond donc à un demi-tour du cercle. En partant de $I$ et en tournant dans le sens positif, on arrive au point diamétralement opposé à $I$, noté $-I$.

**Étape 3 — Éliminer les distracteurs.**
A confond $\pi$ avec un tour complet $2\pi$. B correspond à $x=\dfrac{\pi}{2}$ et D à $x=-\dfrac{\pi}{2}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « le point $-I$, diamétralement opposé à $I$ ».`,
    r`**Étape 1 — Calculer la longueur du cercle.**
Le cercle trigonométrique a pour rayon $1$. La longueur d'un cercle de rayon $r$ vaut $2\pi r$. Ici $r=1$, donc la longueur totale du cercle est $2\pi \times 1=2\pi$.

**Étape 2 — Interpréter en radians.**
Un tour complet du cercle correspond donc à une longueur de $2\pi$, c'est-à-dire à $2\pi$ radians. Le nombre $2\pi$ s'écrit $2 \times \pi$.

**Étape 3 — Répondre.**
Le coefficient de $\pi$ dans la longueur d'un tour complet est donc $2$.

> **Conclusion.** Un tour complet a pour longueur $\boxed{2}$ fois $\pi$ radians.`,
    r`**Étape 1 — Interpréter le signe de $x$.**
Dans l'enroulement de la droite réelle, on part de $I$ et on parcourt un arc de longueur $|x|$. Si $x<0$, le parcours se fait dans le sens négatif, c'est-à-dire le sens inverse du sens direct.

**Étape 2 — Appliquer à $x<0$.**
On a alors $|x|=-x>0$. Le point $M(x)$ est obtenu en parcourant à partir de $I$ un arc de longueur $|x|$ dans le sens négatif.

**Étape 3 — Éliminer les distracteurs.**
A utilise la longueur $x$ qui est négative, ce qui n'a pas de sens pour une longueur, et le sens positif. C utilise le mauvais sens. D décrit un parcours positif de longueur $2\pi-x$, qui ne correspond pas à la définition. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « en parcourant un arc de longueur $|x|$ dans le sens négatif ».`,
    r`**Étape 1 — Relier $6\pi$ au tour complet.**
Un tour complet du cercle trigonométrique correspond à $2\pi$ radians. Pour trouver le nombre de tours contenus dans $6\pi$, on divise $6\pi$ par $2\pi$.

**Étape 2 — Calculer.**
$$\dfrac{6\pi}{2\pi}=3.$$
Ainsi $6\pi=3 \times 2\pi$. En partant de $I$ et en parcourant $6\pi$ dans le sens positif, on effectue trois tours complets du cercle.

**Étape 3 — Conclure.**
On revient au point $I$ après ces trois tours. Le nombre de tours complets est $3$.

> **Conclusion.** On effectue $\boxed{3}$ tours complets.`,
    r`**Étape 1 — Rappeler la propriété de l'enroulement.**
Lorsque l'on enroule la droite réelle sur le cercle trigonométrique, deux réels qui diffèrent d'un multiple entier de $2\pi$ donnent le même point. Autrement dit, pour tout réel $x$ et tout $k \in \mathbb{Z}$,
$$M(x+2k\pi)=M(x).$$

**Étape 2 — Interpréter $x+2k\pi$.**
Le réel $x+2k\pi$ s'obtient à partir de $x$ en ajoutant $k$ fois la longueur d'un tour complet. On parcourt donc $k$ tours supplémentaires, dans le sens positif si $k>0$ et dans le sens négatif si $k<0$, avant de s'arrêter.

**Étape 3 — Répondre.**
On revient au même point du cercle. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour tout réel $x$ et tout $k \in \mathbb{Z}$, les réels $x$ et $x+2k\pi$ donnent le même point du cercle trigonométrique.`,
    r`**Étape 1 — Vérifier A.**
A : le cercle trigonométrique est par définition le cercle de centre $O$ et de rayon $1$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : dans le repère orthonormé direct $(O;I;J)$, le quart de tour de $I$ vers $J$ est le sens positif. B est vraie. C : l'enroulement associe à chaque réel $x$ un unique point $M(x)$ du cercle, obtenu en parcourant un arc de longueur $|x|$ à partir de $I$. C est vraie.

**Étape 3 — Réfuter D.**
D : deux réels distincts peuvent donner le même point, par exemple $x$ et $x+2\pi$. Ils sont distincts mais donnent le même point du cercle. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Le cercle $\mathcal{C}$ a pour centre $O$ et pour rayon $1$. », la proposition B : « Le quart de tour de $I$ vers $J$ est le sens positif. » et la proposition C : « À chaque réel $x$ correspond un unique point $M(x)$ du cercle. ».`,
    r`**Étape 1 — Isoler $k$.**
On part de
$$0 \le \dfrac{\pi}{2}+2k\pi < 2\pi.$$
En retranchant $\dfrac{\pi}{2}$ à chaque membre :
$$-\dfrac{\pi}{2} \le 2k\pi < \dfrac{3\pi}{2}.$$

**Étape 2 — Diviser par $2\pi$.**
Comme $2\pi>0$, les inégalités sont conservées :
$$-\dfrac{1}{4} \le k < \dfrac{3}{4}.$$

**Étape 3 — Chercher les entiers.**
Le seul entier $k$ vérifiant $-\dfrac{1}{4} \le k < \dfrac{3}{4}$ est $k=0$. Il y a donc une seule valeur de $k$, qui donne le réel $\dfrac{\pi}{2}$ dans l'intervalle considéré.

> **Conclusion.** Le nombre de valeurs de $k$ est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la caractérisation de l'égalité.**
Deux réels $x$ et $y$ donnent le même point du cercle trigonométrique si et seulement si ils diffèrent d'un multiple entier de $2\pi$. Cela s'écrit
$$M(x)=M(y) \iff x-y=2k\pi \quad\text{pour un certain } k \in \mathbb{Z}.$$

**Étape 2 — Expliquer.**
En effet, $y$ s'obtient à partir de $x$ en ajoutant ou en retranchant un nombre entier de tours complets. Un tour complet mesure $2\pi$ radians. Le décalage doit donc être de la forme $2k\pi$ avec $k$ entier relatif.

**Étape 3 — Éliminer les distracteurs.**
A utilise une somme $x+y$ au lieu d'une différence. B autorise $k\pi$, ce qui ne donne pas toujours le même point : un décalage de $\pi$ donne le point opposé. C omet le facteur $\pi$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x-y=2k\pi$ avec $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Mettre les deux membres sous une forme comparable.**
On cherche $k \in \mathbb{Z}$ tel que
$$-\dfrac{7\pi}{3}=\dfrac{5\pi}{3}+2k\pi.$$
En retranchant $\dfrac{5\pi}{3}$ aux deux membres :
$$-\dfrac{7\pi}{3}-\dfrac{5\pi}{3}=2k\pi.$$

**Étape 2 — Calculer et résoudre.**
Le membre de gauche vaut
$$-\dfrac{7\pi}{3}-\dfrac{5\pi}{3}=-\dfrac{12\pi}{3}=-4\pi.$$
On a donc $-4\pi=2k\pi$, soit, en divisant par $2\pi$,
$$k=-2.$$

**Étape 3 — Vérifier.**
Pour $k=-2$, on a $\dfrac{5\pi}{3}+2 \times (-2)\pi=\dfrac{5\pi}{3}-4\pi=\dfrac{5\pi-12\pi}{3}=-\dfrac{7\pi}{3}$. L'entier $k$ cherché est bien $-2$.

> **Conclusion.** L'entier cherché est $\boxed{-2}$.`,
    r`**Étape 1 — Interpréter $x+\pi$.**
Ajouter $\pi$ à un réel $x$ correspond à parcourir un arc de longueur $\pi$, c'est-à-dire un demi-tour du cercle, dans le sens positif.

**Étape 2 — Comparer avec un tour complet.**
Un tour complet mesure $2\pi$. Un décalage de $\pi$ n'est pas un multiple entier de $2\pi$ : il correspond à un demi-tour seulement. Le point obtenu est donc le point diamétralement opposé au point $M(x)$, et non $M(x)$ lui-même.

**Étape 3 — Conclure.**
Par exemple, pour $x=0$, $M(0)=I$ alors que $M(\pi)=-I$, et ces deux points sont distincts. La réponse est non.

> **Conclusion.** La réponse est « non » : $x$ et $x+\pi$ donnent des points diamétralement opposés, et non le même point du cercle.`,
    r`**Étape 1 — Vérifier A.**
A : l'enroulement de la droite réelle a pour effet d'identifier tout réel $x$ à $x+2k\pi$ pour $k$ entier relatif. Donc $M(x+2k\pi)=M(x)$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
B : en général $M(-x)$ n'est pas égal à $M(x)$. Par exemple, $M(0)=I$ alors que $M(-\pi)=-I$. B est fausse. C : deux réels donnent le même point si et seulement si leur différence est un multiple entier de $2\pi$. C est vraie.

**Étape 3 — Vérifier D.**
D : $4\pi=2 \times 2\pi$, donc ajouter $4\pi$ revient à faire deux tours complets. On revient au même point : $M(x+4\pi)=M(x)$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « $M(x+2k\pi)=M(x)$ », la proposition C : « Si $M(x)=M(y)$, alors il existe $k \in \mathbb{Z}$ tel que $x-y=2k\pi$. » et la proposition D : « $M(x+4\pi)=M(x)$ ».`,
    r`**Étape 1 — Comprendre la suite de réels.**
Les réels considérés sont $\dfrac{k\pi}{2}$ pour $k=0,1,\ldots,7$. Ajouter $\dfrac{\pi}{2}$ correspond à un quart de tour du cercle dans le sens positif.

**Étape 2 — Lister les points.**
Pour $k=0$, on obtient $I$. Pour $k=1$, on obtient $J$. Pour $k=2$, on obtient le point $-I$ (demi-tour). Pour $k=3$, on obtient $-J$. Pour $k=4$, on a $\dfrac{4\pi}{2}=2\pi$, donc on revient en $I$. Les points suivants répètent alors le même cycle : $J$, $-I$, $-J$.

**Étape 3 — Compter les points distincts.**
Les seuls points distincts obtenus sont $I$, $J$, $-I$ et $-J$, soit $4$ points. On pouvait aussi remarquer que $M\left(\frac{k\pi}{2}\right)$ ne dépend que de $k$ modulo $4$.

> **Conclusion.** Le nombre de points distincts est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser la tangente au cercle.**
Le cercle trigonométrique $\mathcal{C}$ a pour centre $O$ et passe par $I$. La tangente en $I$ à un cercle est perpendiculaire au rayon $(OI)$.

**Étape 2 — Identifier la droite dans le repère.**
Dans le repère orthonormé $(O;I;J)$, la droite $(OI)$ est l'axe des abscisses et la droite $(OJ)$ est l'axe des ordonnées. La perpendiculaire à $(OI)$ passant par $I$ est donc la droite passant par $I$ et parallèle à $(OJ)$.

**Étape 3 — Éliminer les distracteurs.**
B est la droite $(OI)$ elle-même, qui passe par le centre et n'est pas tangente. C est l'axe des ordonnées, qui passe par $O$. D décrit une droite passant par le centre $O$, donc un diamètre et non une tangente. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « la droite passant par $I$ et parallèle à $(OJ)$ ».`,
    r`**Étape 1 — Isoler $k$.**
On cherche $k \in \mathbb{Z}$ tel que
$$\dfrac{23\pi}{4}=-\dfrac{\pi}{4}+2k\pi.$$
En ajoutant $\dfrac{\pi}{4}$ aux deux membres :
$$\dfrac{23\pi}{4}+\dfrac{\pi}{4}=2k\pi.$$

**Étape 2 — Calculer.**
Le membre de gauche vaut
$$\dfrac{23\pi+\pi}{4}=\dfrac{24\pi}{4}=6\pi.$$
On a donc $6\pi=2k\pi$, soit, en divisant par $2\pi$,
$$k=3.$$

**Étape 3 — Vérifier.**
Pour $k=3$, on obtient $-\dfrac{\pi}{4}+6\pi=\dfrac{-1+24}{4}\pi=\dfrac{23\pi}{4}$. L'entier cherché est bien $3$.

> **Conclusion.** L'entier cherché est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la longueur d'un tour.**
Le tour complet du cercle trigonométrique a pour longueur $2\pi$. Sur la droite réelle enroulée, revenir au même point signifie que l'on a parcouru un ou plusieurs tours complets, dans le sens positif ou négatif.

**Étape 2 — Traduire mathématiquement.**
Si $M(x)=M(y)$, alors $y$ s'obtient à partir de $x$ en ajoutant $2k\pi$ pour un certain entier $k$. Cette différence $2k\pi$ correspond à $k$ tours complets : $k>0$ dans le sens positif, $k<0$ dans le sens négatif.

**Étape 3 — Conclure.**
On ne revient donc au point $M$ qu'après un nombre entier de tours complets. La réponse est oui.

> **Conclusion.** La réponse est « oui » : le retour au point $M$ se fait seulement après un nombre entier de tours complets, c'est-à-dire un décalage de $2k\pi$ avec $k \in \mathbb{Z}$.`,
    r`**Étape 1 — Vérifier A.**
A : le cercle trigonométrique a pour rayon $1$, donc son périmètre vaut $2\pi \times 1=2\pi$. Le tour complet a bien pour longueur $2\pi$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : ajouter $2k\pi$ revient à ajouter $k$ fois $2\pi$, donc à effectuer $k$ tours complets. B est vraie. C : deux réels donnent le même point si et seulement si leur différence est un multiple entier de $2\pi$. C est vraie.

**Étape 3 — Réfuter D.**
D : pour $x<0$, on parcourt un arc de longueur $|x|$ dans le sens négatif, et non dans le sens positif. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Le tour complet du cercle a pour longueur $2\pi$. », la proposition B : « Ajouter $2k\pi$ avec $k \in \mathbb{Z}$ revient à effectuer $k$ tours complets. » et la proposition C : « $M(x)=M(y)$ si et seulement si $x-y=2k\pi$ pour un certain $k \in \mathbb{Z}$. ».`,
    r`**Étape 1 — Isoler $k$.**
On part de
$$0 \le \dfrac{7\pi}{6}+2k\pi < 4\pi.$$
En retranchant $\dfrac{7\pi}{6}$ à chaque membre :
$$-\dfrac{7\pi}{6} \le 2k\pi < 4\pi-\dfrac{7\pi}{6}=\dfrac{17\pi}{6}.$$
En divisant par $2\pi>0$ :
$$-\dfrac{7}{12} \le k < \dfrac{17}{12}.$$

**Étape 2 — Chercher les entiers.**
On a $-\dfrac{7}{12}\approx -0{,}583$ et $\dfrac{17}{12}\approx 1{,}417$. Les entiers compris entre ces deux valeurs sont $k=0$ et $k=1$.

**Étape 3 — Vérifier les valeurs.**
Pour $k=0$, on obtient $\dfrac{7\pi}{6}$, qui est bien dans $[0,4\pi[$. Pour $k=1$, on obtient $\dfrac{7\pi}{6}+2\pi=\dfrac{19\pi}{6}$, qui est aussi dans $[0,4\pi[$ car $\dfrac{19}{6}<4$. Pour $k=2$, on obtient $\dfrac{31\pi}{6}>4\pi$. Il y a donc deux valeurs.

> **Conclusion.** Le nombre d'entiers $k$ est $\boxed{2}$.`,
  ],
  "1re-trigonometrie-p1-s1": [
    r`**Étape 1 — Rappeler la définition.**
Pour tout réel $x$, on considère le point $M(x)$ du cercle trigonométrique associé par enroulement. Par définition, $\cos x$ est l'abscisse de $M(x)$ et $\sin x$ est son ordonnée dans le repère orthonormé $(O;I;J)$.

**Étape 2 — Écrire les coordonnées.**
On a donc
$$M(x)=(\cos x\,;\,\sin x).$$
L'ordre est important : la première coordonnée est l'abscisse, donc le cosinus ; la seconde est l'ordonnée, donc le sinus.

**Étape 3 — Éliminer les distracteurs.**
A échange abscisse et ordonnée. B ne donne pas un point du cercle en général. D introduit un signe moins devant le cosinus qui n'est pas dans la définition. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(\cos x;\sin x)$ ».`,
    r`**Étape 1 — Identifier le point $M(0)$.**
Le réel $x=0$ correspond à l'origine de la droite des réels enroulée, c'est-à-dire au point $I$ du cercle trigonométrique. Dans le repère $(O;I;J)$, le point $I$ a pour coordonnées $(1;0)$.

**Étape 2 — Lire le cosinus.**
Par définition, $\cos 0$ est l'abscisse de $M(0)=I$. Son abscisse vaut $1$.

**Étape 3 — Vérifier avec le sinus.**
On a aussi $\sin 0=0$, qui est l'ordonnée de $I$, et $\cos^2 0+\sin^2 0=1^2+0^2=1$. Le résultat est cohérent.

> **Conclusion.** On a $\cos 0=\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition du cosinus.**
Pour tout réel $x$, le point $M(x)$ du cercle trigonométrique a pour coordonnées $(\cos x\,;\,\sin x)$ dans le repère orthonormé $(O;I;J)$.

**Étape 2 — Identifier l'abscisse.**
La première coordonnée d'un point dans un repère du plan est son abscisse. Ici, la première coordonnée de $M(x)$ est $\cos x$. Donc $\cos x$ est bien l'abscisse de $M(x)$.

**Étape 3 — Conclure.**
Le sinus correspond, lui, à l'ordonnée. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $\cos x$ est l'abscisse du point $M(x)$ et $\sin x$ en est l'ordonnée.`,
    r`**Étape 1 — Situer $M\left(\dfrac{\pi}{2}\right)$ sur le cercle.**
Le réel $\dfrac{\pi}{2}$ correspond à un arc de longueur $\dfrac{\pi}{2}$ parcouru à partir de $I$ dans le sens positif. Comme le tour complet mesure $2\pi$, cela représente un quart de tour.

**Étape 2 — En déduire les coordonnées.**
Le quart de tour positif à partir de $I$ conduit au point $J$. Dans le repère orthonormé direct $(O;I;J)$, le point $J$ a pour coordonnées $(0;1)$.

**Étape 3 — Éliminer les distracteurs.**
B correspond à $I$, donc à $x=0$. C correspond à $-I$, donc à $x=\pi$. D correspond à $-J$, donc à $x=\dfrac{3\pi}{2}$ ou $x=-\dfrac{\pi}{2}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(0;1)$ ».`,
    r`**Étape 1 — Identifier le point associé à $\dfrac{\pi}{2}$.**
Le réel $\dfrac{\pi}{2}$ correspond à un quart de tour positif à partir de $I$. Le point obtenu est $J$, de coordonnées $(0;1)$.

**Étape 2 — Lire le sinus.**
Le sinus de $\dfrac{\pi}{2}$ est l'ordonnée de $M\left(\dfrac{\pi}{2}\right)=J$. Son ordonnée vaut $1$.

**Étape 3 — Vérifier avec le cosinus.**
On a $\cos\dfrac{\pi}{2}=0$, qui est l'abscisse de $J$. L'identité $0^2+1^2=1$ est bien vérifiée.

> **Conclusion.** On a $\sin\dfrac{\pi}{2}=\boxed{1}$.`,
    r`**Étape 1 — Utiliser les coordonnées de $M(x)$.**
Pour tout réel $x$, on a $M(x)=(\cos x\,;\,\sin x)$. La distance $OM(x)$ est donc, par la formule de la distance dans un repère orthonormé,
$$OM(x)^2=(\cos x-0)^2+(\sin x-0)^2=\cos^2 x+\sin^2 x.$$

**Étape 2 — Exploiter le rayon du cercle.**
Le point $M(x)$ appartient au cercle trigonométrique, de centre $O$ et de rayon $1$. Donc $OM(x)=1$, et par suite $OM(x)^2=1$.

**Étape 3 — Conclure et éliminer les distracteurs.**
On obtient $\cos^2 x+\sin^2 x=1$ pour tout réel $x$. A et C sont faux, D est faux car cette valeur ne dépend pas de $x$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Appliquer l'identité fondamentale.**
Pour tout réel $x$, on a
$$\cos^2 x+\sin^2 x=1.$$
En remplaçant $\cos x$ par $0{,}6$, on obtient
$$0{,}6^2+\sin^2 x=1,\qquad\text{soit}\qquad 0{,}36+\sin^2 x=1.$$

**Étape 2 — Isoler $\sin^2 x$.**
On a donc
$$\sin^2 x=1-0{,}36=0{,}64.$$

**Étape 3 — Tenir compte du signe.**
Les solutions de $t^2=0{,}64$ sont $t=-0{,}8$ et $t=0{,}8$. Comme l'énoncé précise $\sin x>0$, on conserve $\sin x=0{,}8$.

> **Conclusion.** La valeur cherchée est $\boxed{0.8}$.`,
    r`**Étape 1 — Construire le triangle rectangle.**
Soit $M(x)$ un point du cercle trigonométrique et $H$ le projeté orthogonal de $M(x)$ sur l'axe des abscisses $(OI)$. Le triangle $OHM(x)$ est rectangle en $H$.

**Étape 2 — Exprimer les longueurs des côtés.**
Dans le repère orthonormé, le point $M(x)$ a pour coordonnées $(\cos x\,;\,\sin x)$. Ainsi $OH=|\cos x|$ et $HM(x)=|\sin x|$. L'hypoténuse est $OM(x)=1$, car $M(x)$ est sur le cercle trigonométrique de rayon $1$.

**Étape 3 — Appliquer Pythagore.**
Le théorème de Pythagore donne $OH^2+HM(x)^2=OM(x)^2$, soit $\cos^2 x+\sin^2 x=1$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : l'égalité $\cos^2 x+\sin^2 x=1$ est le théorème de Pythagore appliqué au triangle rectangle dont $M(x)$ est un sommet.`,
    r`**Étape 1 — Vérifier A.**
A : pour tout réel $x$, $M(x)$ est sur le cercle de centre $O$ et de rayon $1$, donc $OM(x)^2=1$. Or $OM(x)^2=\cos^2 x+\sin^2 x$. Ainsi $\cos^2 x+\sin^2 x=1$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
B : on sait que $\cos^2 x+\sin^2 x=1$. L'égalité $\cos^2 x-\sin^2 x=1$ imposerait $\sin^2 x=0$ pour tout $x$, ce qui est faux par exemple pour $x=\dfrac{\pi}{2}$. B est fausse. C : le cosinus est l'abscisse d'un point du cercle de rayon $1$ centré en $O$, donc son abscisse est comprise entre $-1$ et $1$. C est vraie.

**Étape 3 — Réfuter D.**
D : en développant, $(\cos x+\sin x)^2=\cos^2 x+2\cos x\sin x+\sin^2 x=1+2\cos x\sin x$, qui n'est pas toujours égal à $1$. Par exemple, pour $x=\dfrac{\pi}{4}$, on obtient $2$. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos^2 x+\sin^2 x=1$ » et la proposition C : « $-1 \le \cos x \le 1$ ».`,
    r`**Étape 1 — Lire le cosinus et le sinus.**
Le point $M(x)$ a pour coordonnées $(\cos x\,;\,\sin x)$. En comparant avec $(0{,}8\,;\,-0{,}6)$, on obtient
$$\cos x=0{,}8,\qquad \sin x=-0{,}6.$$

**Étape 2 — Calculer la somme demandée.**
$$\cos x+\sin x=0{,}8+(-0{,}6)=0{,}2.$$

**Étape 3 — Vérifier la cohérence.**
On contrôle que $0{,}8^2+(-0{,}6)^2=0{,}64+0{,}36=1$ : le point est bien sur le cercle trigonométrique. La somme vaut bien $0{,}2$.

> **Conclusion.** On a $\cos x+\sin x=\boxed{0.2}$.`,
    r`**Étape 1 — Utiliser l'identité fondamentale.**
Pour tout réel $x$, $\cos^2 x+\sin^2 x=1$. Ici $\cos x=-\dfrac{3}{5}$, donc
$$\left(-\dfrac{3}{5}\right)^2+\sin^2 x=1,\qquad\text{soit}\qquad \dfrac{9}{25}+\sin^2 x=1.$$

**Étape 2 — Isoler $\sin^2 x$.**
On obtient
$$\sin^2 x=1-\dfrac{9}{25}=\dfrac{25}{25}-\dfrac{9}{25}=\dfrac{16}{25}.$$

**Étape 3 — Choisir le signe et éliminer les distracteurs.**
Les solutions sont $\sin x=-\dfrac{4}{5}$ ou $\sin x=\dfrac{4}{5}$. L'énoncé précise que l'ordonnée est positive, donc $\sin x=\dfrac{4}{5}$. A donne le signe opposé, B et C reprennent l'abscisse. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{4}{5}$ ».`,
    r`**Étape 1 — Appliquer l'identité fondamentale.**
Pour tout réel $x$, $\cos^2 x+\sin^2 x=1$. Avec $\sin x=-\dfrac{4}{5}$,
$$\cos^2 x+\left(-\dfrac{4}{5}\right)^2=1,\qquad\text{soit}\qquad \cos^2 x+\dfrac{16}{25}=1.$$

**Étape 2 — Isoler $\cos^2 x$.**
On a
$$\cos^2 x=1-\dfrac{16}{25}=\dfrac{9}{25}.$$

**Étape 3 — Tenir compte du signe.**
Donc $\cos x=\dfrac{3}{5}$ ou $\cos x=-\dfrac{3}{5}$. L'énoncé impose $\cos x>0$, donc $\cos x=\dfrac{3}{5}=0{,}6$.

> **Conclusion.** La valeur cherchée est $\boxed{0.6}$.`,
    r`**Étape 1 — Rappeler l'encadrement du cosinus.**
Le point $M(x)$ appartient au cercle de centre $O$ et de rayon $1$. Son abscisse $\cos x$ est donc comprise entre $-1$ et $1$ :
$$-1 \le \cos x \le 1.$$

**Étape 2 — Comparer avec la valeur proposée.**
Le nombre $2$ est strictement supérieur à $1$. Il ne peut donc pas être l'abscisse d'un point du cercle trigonométrique.

**Étape 3 — Conclure.**
Il n'existe aucun réel $x$ tel que $\cos x=2$. La réponse est non.

> **Conclusion.** La réponse est « non » : pour tout réel $x$, $-1 \le \cos x \le 1$, donc $\cos x$ ne peut pas valoir $2$.`,
    r`**Étape 1 — Lire le cosinus et le sinus.**
Le point $M(x)$ a pour coordonnées $(\cos x\,;\,\sin x)$. En comparant avec $(0{,}6\,;\,-0{,}8)$, on obtient $\cos x=0{,}6$ et $\sin x=-0{,}8$.

**Étape 2 — Vérifier A et B.**
A est vraie car $\cos x=0{,}6$. B est vraie car $\sin x=-0{,}8$.

**Étape 3 — Vérifier C et réfuter D.**
C : $\cos^2 x+\sin^2 x=0{,}6^2+(-0{,}8)^2=0{,}36+0{,}64=1$. C est vraie. D : la distance $OM(x)$ vaut $1$, puisque $M(x)$ est sur le cercle trigonométrique, et non $2$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos x=0{,}6$ », la proposition B : « $\sin x=-0{,}8$ » et la proposition C : « $\cos^2 x+\sin^2 x=0{,}36+0{,}64=1$ ».`,
    r`**Étape 1 — Situer $M\left(\dfrac{3\pi}{2}\right)$.**
Le réel $\dfrac{3\pi}{2}$ correspond à trois quarts de tour positifs à partir de $I$. On arrive au point $-J$, de coordonnées $(0;-1)$.

**Étape 2 — Lire le cosinus et le sinus.**
Ainsi $\cos\dfrac{3\pi}{2}=0$ et $\sin\dfrac{3\pi}{2}=-1$.

**Étape 3 — Calculer la différence.**
$$\cos\dfrac{3\pi}{2}-\sin\dfrac{3\pi}{2}=0-(-1)=1.$$
On vérifie que $0^2+(-1)^2=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Développer le carré.**
Pour tous réels $a$ et $b$, $(a+b)^2=a^2+2ab+b^2$. En posant $a=\cos x$ et $b=\sin x$, on obtient
$$(\cos x+\sin x)^2=\cos^2 x+2\cos x\sin x+\sin^2 x.$$

**Étape 2 — Utiliser l'identité fondamentale.**
Comme $\cos^2 x+\sin^2 x=1$ pour tout réel $x$, l'expression devient
$$(\cos x+\sin x)^2=1+2\cos x\sin x.$$

**Étape 3 — Éliminer les distracteurs.**
B omet le double produit. C change le signe du double produit, ce qui correspond à $(\cos x-\sin x)^2$. D ajoute $1$ en trop. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1+2\cos x\sin x$ ».`,
    r`**Étape 1 — Calculer les carrés.**
On a $\cos x=\dfrac{\sqrt{3}}{2}$, donc
$$\cos^2 x=\left(\dfrac{\sqrt{3}}{2}\right)^2=\dfrac{3}{4}.$$
De même, $\sin x=\dfrac{1}{2}$, donc $\sin^2 x=\dfrac{1}{4}$.

**Étape 2 — Calculer la différence.**
$$\cos^2 x-\sin^2 x=\dfrac{3}{4}-\dfrac{1}{4}=\dfrac{2}{4}=\dfrac{1}{2}=0{,}5.$$

**Étape 3 — Vérifier l'identité fondamentale.**
On contrôle que $\cos^2 x+\sin^2 x=\dfrac{3}{4}+\dfrac{1}{4}=1$. Le couple de valeurs est donc cohérent, et la différence demandée vaut bien $0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0.5}$.`,
    r`**Étape 1 — Relier l'égalité au cercle.**
Pour tout réel $x$, le point $M(x)$ a pour coordonnées $(\cos x\,;\,\sin x)$ dans le repère orthonormé $(O;I;J)$. Il appartient au cercle trigonométrique de centre $O$ et de rayon $1$.

**Étape 2 — Calculer $OM(x)^2$.**
La distance au centre vérifie
$$OM(x)^2=(\cos x)^2+(\sin x)^2=\cos^2 x+\sin^2 x.$$
Comme $M(x)$ est sur le cercle de rayon $1$, on a $OM(x)=1$, donc $OM(x)^2=1$.

**Étape 3 — Conclure.**
On obtient $\cos^2 x+\sin^2 x=1$ pour tout réel $x$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour tout réel $x$, $\cos^2 x+\sin^2 x=1$ d'après le théorème de Pythagore dans le cercle trigonométrique.`,
    r`**Étape 1 — Vérifier A.**
A : par définition, dans le repère $(O;I;J)$, le point $M(x)$ a pour coordonnées $(\cos x\,;\,\sin x)$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
B : le cosinus est l'abscisse de $M(x)$ et le sinus son ordonnée ; l'affirmation échange les deux rôles. B est fausse. C : le point $M(x)$ est sur le cercle de rayon $1$, donc $\cos^2 x+\sin^2 x=OM(x)^2=1$. C est vraie.

**Étape 3 — Vérifier D.**
D : l'ordonnée $\sin x$ d'un point du cercle de centre $O$ et de rayon $1$ est comprise entre $-1$ et $1$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « $M(x)=(\cos x;\sin x)$ dans le repère $(O;I;J)$. », la proposition C : « $\cos^2 x+\sin^2 x=1$ pour tout réel $x$. » et la proposition D : « $-1 \le \sin x \le 1$ pour tout réel $x$. ».`,
    r`**Étape 1 — Utiliser l'identité fondamentale.**
Le point $M(x)$ est sur le cercle trigonométrique, donc son abscisse $a=\cos x$ et son ordonnée $b=\sin x$ vérifient
$$a^2+b^2=1.$$
Ici l'ordonnée vaut $b=-\dfrac{3}{5}$, donc
$$a^2+\left(-\dfrac{3}{5}\right)^2=1,\qquad a^2+\dfrac{9}{25}=1.$$

**Étape 2 — Résoudre en $a$.**
On obtient
$$a^2=1-\dfrac{9}{25}=\dfrac{16}{25},$$
donc $a=\dfrac{4}{5}$ ou $a=-\dfrac{4}{5}$.

**Étape 3 — Choisir la plus grande valeur.**
La plus grande valeur possible de l'abscisse est donc $\dfrac{4}{5}=0{,}8$. Elle correspond au point de coordonnées $(0{,}8\,;\,-0{,}6)$, qui appartient bien au cercle trigonométrique.

> **Conclusion.** La plus grande abscisse possible est $\boxed{0.8}$.`,
  ],
  "1re-trigonometrie-p1-s2": [
    r`**Étape 1 — Rappeler la définition du radian.**
Le radian est la mesure d'un angle qui intercepte, sur le cercle de rayon $1$, un arc de longueur $1$. C'est l'unité naturelle d'angle lorsque l'on enroule la droite réelle sur le cercle trigonométrique.

**Étape 2 — Faire le lien avec le rayon.**
Sur un cercle de rayon $1$, un arc de longueur $1$ correspond exactement à un angle de $1$ radian. Plus généralement, sur un cercle de rayon $r$, un arc de longueur $r$ intercepte un angle de $1$ radian.

**Étape 3 — Éliminer les distracteurs.**
B et C donnent des longueurs d'arcs correspondant à des fractions de tour, pas à la définition du radian. D est une mesure en degrés, pas une longueur d'arc sur le cercle de rayon $1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Rappeler la correspondance fondamentale.**
Un tour complet vaut $360^\circ$ et $2\pi$ radians. La moitié d'un tour vaut donc $180^\circ$ et $\pi$ radians.

**Étape 2 — Écrire l'égalité.**
On a la correspondance
$$\pi\text{ rad}=180^\circ.$$
Ainsi, l'angle de $\pi$ radians mesure $180$ degrés.

**Étape 3 — Vérifier la cohérence.**
Le double, $2\pi$ radians, correspond bien à $360^\circ$, et le quart, $\dfrac{\pi}{2}$ radians, correspond à $90^\circ$. La conversion est cohérente.

> **Conclusion.** $\pi$ radians valent $\boxed{180}$ degrés.`,
    r`**Étape 1 — Exprimer un tour en radians.**
Le cercle trigonométrique a pour rayon $1$. Son périmètre vaut $2\pi \times 1=2\pi$. Un tour complet correspond donc à un arc de longueur $2\pi$, c'est-à-dire à un angle de $2\pi$ radians.

**Étape 2 — Exprimer un tour en degrés.**
Par définition de la mesure en degrés, un tour complet correspond à $360^\circ$. Donc $360^\circ$ équivaut à $2\pi$ radians.

**Étape 3 — Conclure.**
Les deux mesures décrivent le même angle, celui d'un tour complet. La réponse est oui.

> **Conclusion.** La réponse est « oui » : un tour complet correspond à $2\pi$ radians et à $360$ degrés.`,
    r`**Étape 1 — Utiliser la formule de conversion.**
Pour convertir $x$ degrés en radians, on utilise
$$x^\circ=x \times \dfrac{\pi}{180}\text{ rad}.$$
Pour $x=30$, on obtient
$$30^\circ=30 \times \dfrac{\pi}{180}=\dfrac{30\pi}{180}=\dfrac{\pi}{6}.$$

**Étape 2 — Simplifier la fraction.**
On divise le numérateur et le dénominateur par $30$ : $\dfrac{30}{180}=\dfrac{1}{6}$. Donc $30^\circ=\dfrac{\pi}{6}$ radians.

**Étape 3 — Éliminer les distracteurs.**
A correspond à $60^\circ$, C à $45^\circ$ et D à $90^\circ$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{\pi}{6}$ ».`,
    r`**Étape 1 — Rappeler la correspondance.**
On sait que $\pi$ radians correspondent à $180^\circ$. Pour passer des radians aux degrés, on multiplie donc par $\dfrac{180}{\pi}$.

**Étape 2 — Calculer.**
Pour $\dfrac{\pi}{3}$ radians :
$$\dfrac{\pi}{3} \times \dfrac{180}{\pi}=\dfrac{180}{3}=60^\circ.$$

**Étape 3 — Vérifier.**
Le tiers de $180^\circ$ vaut bien $60^\circ$, ce qui est cohérent avec le fait que $\dfrac{\pi}{3}$ est le sixième de $2\pi$, donc le sixième de $360^\circ$. On retrouve $60^\circ$.

> **Conclusion.** $\dfrac{\pi}{3}$ radians valent $\boxed{60}$ degrés.`,
    r`**Étape 1 — Appliquer la formule.**
On convertit $45^\circ$ en radians par
$$45^\circ=45 \times \dfrac{\pi}{180}=\dfrac{45\pi}{180}.$$

**Étape 2 — Simplifier.**
On divise le numérateur et le dénominateur par $45$ : $\dfrac{45}{180}=\dfrac{1}{4}$. Donc
$$45^\circ=\dfrac{\pi}{4}.$$

**Étape 3 — Éliminer les distracteurs.**
A correspond à $30^\circ$, B à $60^\circ$ et D à $90^\circ$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{\pi}{4}$ ».`,
    r`**Étape 1 — Passer des radians aux degrés.**
Pour convertir des radians en degrés, on multiplie par $\dfrac{180}{\pi}$ :
$$\dfrac{5\pi}{6} \times \dfrac{180}{\pi}=\dfrac{5 \times 180}{6}.$$

**Étape 2 — Calculer.**
On a $\dfrac{180}{6}=30$, donc
$$\dfrac{5 \times 180}{6}=5 \times 30=150^\circ.$$

**Étape 3 — Vérifier.**
L'angle $\dfrac{5\pi}{6}$ est $\dfrac{5}{12}$ d'un tour complet, car $2\pi=\dfrac{12\pi}{6}$. Or $\dfrac{5}{12} \times 360=150$. Le résultat est cohérent.

> **Conclusion.** $\dfrac{5\pi}{6}$ radians valent $\boxed{150}$ degrés.`,
    r`**Étape 1 — Rappeler la convention d'écriture.**
En trigonométrie, lorsque aucun symbole de degré n'est écrit, l'angle est mesuré en radians. Ainsi $\cos 60$ signifie le cosinus du réel $60$, c'est-à-dire de $60$ radians.

**Étape 2 — Comparer avec $60^\circ$.**
Pour désigner le cosinus de l'angle de $60$ degrés, il faut écrire $\cos 60^\circ$ ou, mieux, convertir en radians : $60^\circ=\dfrac{\pi}{3}$, donc on écrit $\cos\dfrac{\pi}{3}$.

**Étape 3 — Conclure.**
L'écriture $\cos 60$ sans symbole ne désigne pas le cosinus de $60^\circ$. La réponse est non.

> **Conclusion.** La réponse est « non » : l'écriture $\cos 60$ sans symbole désigne le cosinus de $60$ radians, et non celui de $60^\circ$.`,
    r`**Étape 1 — Vérifier A.**
A : $45^\circ=45 \times \dfrac{\pi}{180}=\dfrac{\pi}{4}$. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
B : $60^\circ=60 \times \dfrac{\pi}{180}=\dfrac{\pi}{3}$. B est vraie. C : $90^\circ=90 \times \dfrac{\pi}{180}=\dfrac{\pi}{2}$, et non $\dfrac{\pi}{4}$. C est fausse.

**Étape 3 — Vérifier D.**
D : $150^\circ=150 \times \dfrac{\pi}{180}=\dfrac{15\pi}{18}=\dfrac{5\pi}{6}$, en simplifiant par $3$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $45^\circ=\dfrac{\pi}{4}\text{ rad}$ », la proposition B : « $60^\circ=\dfrac{\pi}{3}\text{ rad}$ » et la proposition D : « $150^\circ=\dfrac{5\pi}{6}\text{ rad}$ ».`,
    r`**Étape 1 — Utiliser la conversion radians vers degrés.**
On multiplie par $\dfrac{180}{\pi}$ :
$$-\dfrac{\pi}{3} \times \dfrac{180}{\pi}=-\dfrac{180}{3}.$$

**Étape 2 — Calculer.**
On obtient
$$-\dfrac{180}{3}=-60^\circ.$$
Le signe moins indique que l'angle est parcouru dans le sens négatif.

**Étape 3 — Vérifier.**
On sait que $\dfrac{\pi}{3}$ radians valent $60^\circ$. L'opposé $-\dfrac{\pi}{3}$ vaut donc $-60^\circ$. Le résultat est cohérent.

> **Conclusion.** $-\dfrac{\pi}{3}$ radians valent $\boxed{-60}$ degrés.`,
    r`**Étape 1 — Convertir en degrés.**
On a
$$\dfrac{5\pi}{3} \times \dfrac{180}{\pi}=\dfrac{5 \times 180}{3}.$$

**Étape 2 — Calculer.**
Comme $\dfrac{180}{3}=60$, on obtient
$$\dfrac{5 \times 180}{3}=5 \times 60=300^\circ.$$

**Étape 3 — Éliminer les distracteurs.**
A $120^\circ$ correspond à $\dfrac{2\pi}{3}$, B $150^\circ$ à $\dfrac{5\pi}{6}$, C $240^\circ$ à $\dfrac{4\pi}{3}$. Seule D $300^\circ$ correspond à $\dfrac{5\pi}{3}$, qui est cinq douzièmes de tour. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $300^\circ$ ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour convertir $135^\circ$ en radians :
$$135^\circ=135 \times \dfrac{\pi}{180}=\dfrac{135}{180}\pi.$$

**Étape 2 — Simplifier la fraction.**
On divise le numérateur et le dénominateur par $45$ :
$$\dfrac{135}{180}=\dfrac{3}{4}.$$
Donc $135^\circ=\dfrac{3}{4}\pi$ radians.

**Étape 3 — Lire le coefficient de $\pi$.**
Le coefficient de $\pi$ est $\dfrac{3}{4}=0{,}75$.

> **Conclusion.** Le coefficient de $\pi$ est $\boxed{0.75}$.`,
    r`**Étape 1 — Rappeler la définition.**
Le radian est la mesure de l'angle qui intercepte sur le cercle de rayon $1$ un arc de longueur $1$. Sur le cercle trigonométrique, le rayon vaut $1$.

**Étape 2 — Appliquer à un arc de longueur $1$.**
Un arc de longueur $1$ sur un cercle de rayon $1$ intercepte donc, par définition, un angle de $1$ radian.

**Étape 3 — Conclure.**
La correspondance est directe : longueur d'arc $1$ sur le cercle de rayon $1$ équivaut à $1$ radian. La réponse est oui.

> **Conclusion.** La réponse est « oui » : sur un cercle de rayon $1$, un arc de longueur $1$ correspond à un angle de $1$ radian.`,
    r`**Étape 1 — Vérifier A.**
A : $120 \times \dfrac{\pi}{180}=\dfrac{120\pi}{180}=\dfrac{2\pi}{3}$. A est correcte.

**Étape 2 — Vérifier B et C.**
B : $210 \times \dfrac{\pi}{180}=\dfrac{210\pi}{180}=\dfrac{7\pi}{6}$, en simplifiant par $30$. B est correcte. C : $-45 \times \dfrac{\pi}{180}=-\dfrac{45\pi}{180}=-\dfrac{\pi}{4}$. C est correcte.

**Étape 3 — Réfuter D.**
D : $270 \times \dfrac{\pi}{180}=\dfrac{270\pi}{180}=\dfrac{3\pi}{2}$, et non $\dfrac{4\pi}{3}$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $120^\circ=\dfrac{2\pi}{3}\text{ rad}$ », la proposition B : « $210^\circ=\dfrac{7\pi}{6}\text{ rad}$ » et la proposition C : « $-45^\circ=-\dfrac{\pi}{4}\text{ rad}$ ».`,
    r`**Étape 1 — Convertir en degrés.**
On multiplie $\dfrac{7\pi}{6}$ par $\dfrac{180}{\pi}$ :
$$\dfrac{7\pi}{6} \times \dfrac{180}{\pi}=\dfrac{7 \times 180}{6}.$$

**Étape 2 — Calculer.**
Comme $\dfrac{180}{6}=30$, on obtient
$$\dfrac{7 \times 180}{6}=7 \times 30=210^\circ.$$

**Étape 3 — Vérifier.**
L'angle $\dfrac{7\pi}{6}$ s'écrit aussi $\pi+\dfrac{\pi}{6}$, c'est-à-dire $180^\circ+30^\circ=210^\circ$. Le résultat est cohérent.

> **Conclusion.** $\dfrac{7\pi}{6}$ radians valent $\boxed{210}$ degrés.`,
    r`**Étape 1 — Utiliser la valeur exacte de $\pi$ radians.**
On sait que $\pi$ radians correspondent à $180^\circ$. Pour obtenir la mesure en degrés de $1$ radian, on divise donc $180$ par $\pi$ :
$$1\text{ rad}=\dfrac{180}{\pi}^\circ.$$

**Étape 2 — Calculer une valeur approchée.**
Avec $\pi \approx 3{,}14159$, on obtient
$$\dfrac{180}{3{,}14159}\approx 57{,}2958.$$
Au dixième près, cela donne $57{,}3^\circ$.

**Étape 3 — Éliminer les distracteurs.**
B est une confusion avec la valeur approchée de $\pi$. C et D sont les mesures de $\pi$ radians et de $2\pi$ radians. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $57{,}3^\circ$ ».`,
    r`**Étape 1 — Appliquer la formule de conversion.**
Pour convertir $540^\circ$ en radians :
$$540^\circ=540 \times \dfrac{\pi}{180}=\dfrac{540}{180}\pi.$$

**Étape 2 — Simplifier.**
On a $540=3 \times 180$, donc
$$\dfrac{540}{180}=3.$$
Ainsi $540^\circ=3\pi$ radians, ce qui correspond à un tour et demi.

**Étape 3 — Lire le coefficient de $\pi$.**
Le résultat s'écrit $3\pi$ : le nombre de fois $\pi$ est donc $3$.

> **Conclusion.** $540^\circ$ radians correspondent à $\boxed{3}$ fois $\pi$.`,
    r`**Étape 1 — Convertir $270^\circ$ en radians.**
On applique
$$270^\circ=270 \times \dfrac{\pi}{180}=\dfrac{270\pi}{180}.$$

**Étape 2 — Simplifier.**
En divisant le numérateur et le dénominateur par $90$ :
$$\dfrac{270}{180}=\dfrac{3}{2}.$$
Donc $270^\circ=\dfrac{3\pi}{2}$ radians.

**Étape 3 — Conclure.**
Les deux mesures décrivent le même angle, trois quarts de tour. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $270^\circ$ correspondent à $\dfrac{3\pi}{2}$ radians.`,
    r`**Étape 1 — Vérifier A.**
A : un demi-tour vaut $180^\circ$ et $\pi$ radians. Donc $\pi\text{ rad}=180^\circ$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
B : de $\pi\text{ rad}=180^\circ$, on tire $1\text{ rad}=\dfrac{180}{\pi}$ degrés, et non $\dfrac{\pi}{180}$ degrés. B est fausse. C : pour convertir $x$ degrés en radians, on multiplie par $\dfrac{\pi}{180}$, donc $x^\circ=x \times \dfrac{\pi}{180}\text{ rad}$. C est vraie.

**Étape 3 — Vérifier D.**
D : le point de méthode du cours impose d'écrire les angles en radians pour calculer en trigonométrie, même si l'énoncé les donne en degrés. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « $\pi\text{ rad}=180^\circ$ », la proposition C : « $x^\circ=x \times \dfrac{\pi}{180}\text{ rad}$ » et la proposition D : « Pour calculer en trigonométrie, on écrit toujours les angles en radians. ».`,
    r`**Étape 1 — Appliquer la formule.**
On convertit $72^\circ$ en radians :
$$72^\circ=72 \times \dfrac{\pi}{180}=\dfrac{72}{180}\pi.$$

**Étape 2 — Simplifier la fraction.**
On divise le numérateur et le dénominateur par $36$ :
$$\dfrac{72}{180}=\dfrac{2}{5}.$$
Donc $72^\circ=\dfrac{2}{5}\pi$ radians.

**Étape 3 — Lire le coefficient de $\pi$.**
Le coefficient de $\pi$ est $\dfrac{2}{5}=0{,}4$.

> **Conclusion.** Le coefficient de $\pi$ est $\boxed{0.4}$.`,
  ],
  "1re-trigonometrie-p1-s3": [
    r`**Étape 1 — Situer $x$ dans le premier quadrant.**
Lorsque $x \in \left]0;\dfrac{\pi}{2}\right[$, le point $M(x)$ se trouve sur l'arc du cercle trigonométrique compris entre $I$ et $J$. On parcourt donc un quart de tour à partir de $I$ dans le sens positif.

**Étape 2 — Lire les signes des coordonnées.**
Sur cet arc, le point $M(x)$ est situé à droite de l'axe des ordonnées et au-dessus de l'axe des abscisses. Son abscisse est donc positive et son ordonnée est positive. Or $\cos x$ est l'abscisse de $M(x)$ et $\sin x$ son ordonnée : on a donc $\cos x>0$ et $\sin x>0$.

**Étape 3 — Éliminer les distracteurs.**
A correspond au deuxième quadrant, où seul le sinus est positif. C correspond au troisième quadrant, où les deux sont négatifs. D correspond au quatrième quadrant, où seul le cosinus est positif. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos x>0$ et $\sin x>0$ ».`,
    r`**Étape 1 — Placer le point $M(\pi)$.**
Le réel $x=\pi$ correspond à un arc de longueur $\pi$ parcouru à partir de $I$ dans le sens positif. Comme le tour complet mesure $2\pi$, la longueur $\pi$ représente un demi-tour. Le point $M(\pi)$ est donc le point diamétralement opposé à $I$, c'est-à-dire le point de coordonnées $(-1;0)$.

**Étape 2 — Lire l'abscisse.**
Par définition, $\cos \pi$ est l'abscisse du point $M(\pi)$ dans le repère orthonormé $(O;I;J)$. L'abscisse de $(-1;0)$ vaut $-1$.

**Étape 3 — Vérifier avec le sinus.**
On a aussi $\sin \pi=0$, qui est l'ordonnée de $M(\pi)$. L'identité fondamentale est bien vérifiée : $\cos^2 \pi+\sin^2 \pi=(-1)^2+0^2=1$. Le résultat est cohérent.

> **Conclusion.** On a $\cos \pi=\boxed{-1}$.`,
    r`**Étape 1 — Placer le point $M\left(\dfrac{\pi}{2}\right)$.**
Le réel $x=\dfrac{\pi}{2}$ correspond à un arc de longueur $\dfrac{\pi}{2}$ parcouru à partir de $I$ dans le sens positif. Comme $2\pi$ représente un tour complet, $\dfrac{\pi}{2}$ en représente le quart. Le point obtenu est donc $J$, de coordonnées $(0;1)$.

**Étape 2 — Lire l'ordonnée.**
Par définition, $\sin\dfrac{\pi}{2}$ est l'ordonnée du point $M\left(\dfrac{\pi}{2}\right)$ dans le repère $(O;I;J)$. L'ordonnée de $J$ vaut $1$.

**Étape 3 — Répondre et vérifier.**
On a bien $\sin\dfrac{\pi}{2}=1$. On peut contrôler avec le cosinus : $\cos\dfrac{\pi}{2}=0$ est l'abscisse de $J$, et $0^2+1^2=1$. La réponse est donc oui.

> **Conclusion.** La réponse est « oui » : pour $x=\dfrac{\pi}{2}$, on a $\sin x=1$ et $\cos x=0$.`,
    r`**Étape 1 — Rappeler les signes dans les quatre quadrants.**
Le cercle trigonométrique est partagé par les axes en quatre quarts de tour. Sur $\left]0;\dfrac{\pi}{2}\right[$, on a $\cos x>0$ et $\sin x>0$. Sur $\left]\dfrac{\pi}{2};\pi\right[$, on a $\cos x<0$ et $\sin x>0$. Sur $\left]\pi;\dfrac{3\pi}{2}\right[$, les deux sont négatifs. Sur $\left]\dfrac{3\pi}{2};2\pi\right[$, on a $\cos x>0$ et $\sin x<0$.

**Étape 2 — Chercher la condition demandée.**
On veut $\cos x>0$ et $\sin x<0$. Le cosinus positif impose d'être dans le premier ou le quatrième quadrant. Le sinus négatif impose d'être dans le troisième ou le quatrième quadrant. La seule partie du cercle qui satisfait les deux conditions à la fois est le quatrième quadrant $\left]\dfrac{3\pi}{2};2\pi\right[$.

**Étape 3 — Compter les quadrants.**
Il existe donc exactement un quadrant où $\cos x>0$ et $\sin x<0$ simultanément. Le nombre demandé est $1$.

> **Conclusion.** Le nombre de quadrants est $\boxed{1}$.`,
    r`**Étape 1 — Situer $x=\dfrac{3\pi}{2}$.**
Le réel $\dfrac{3\pi}{2}$ correspond à trois quarts de tour parcourus dans le sens positif à partir de $I$ : c'est $\dfrac{\pi}{2}+\pi$. On arrive donc au point diamétralement opposé à $J$, qui est le point $-J$. Dans le repère orthonormé $(O;I;J)$, ce point a pour coordonnées $(0;-1)$.

**Étape 2 — Lire le cosinus et le sinus.**
Le cosinus est l'abscisse de $M\left(\dfrac{3\pi}{2}\right)$ : à partir de $(0;-1)$, on lit $\cos\dfrac{3\pi}{2}=0$. Le sinus est l'ordonnée : on lit $\sin\dfrac{3\pi}{2}=-1$.

**Étape 3 — Éliminer les distracteurs.**
A correspond au point $J$, donc à $x=\dfrac{\pi}{2}$. B correspond au point $-I$, donc à $x=\pi$. C correspond au point $I$, donc à $x=0$ ou $x=2\pi$. Seule la proposition D donne le bon couple de valeurs.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos x=0$ et $\sin x=-1$ ».`,
    r`**Étape 1 — Situer $x$ dans le troisième quadrant.**
Lorsque $x \in \left]\pi;\dfrac{3\pi}{2}\right[$, le point $M(x)$ se trouve sur l'arc du cercle compris entre $-I$ et $-J$. Cet arc est situé en bas et à gauche du repère : c'est le troisième quadrant.

**Étape 2 — Lire les signes des coordonnées.**
Dans cette partie du cercle, le point $M(x)$ est à gauche de l'axe des ordonnées, donc son abscisse est négative. Il est également en dessous de l'axe des abscisses, donc son ordonnée est négative. Comme $\cos x$ est l'abscisse et $\sin x$ l'ordonnée, on obtient $\cos x<0$ et $\sin x<0$.

**Étape 3 — Éliminer les distracteurs.**
B décrit le deuxième quadrant, où seul le sinus est positif. C décrit le quatrième quadrant, où seul le cosinus est positif. D décrit le premier quadrant, où les deux sont positifs. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos x<0$ et $\sin x<0$ ».`,
    r`**Étape 1 — Situer le point $M\left(\dfrac{3\pi}{2}\right)$.**
Le réel $x=\dfrac{3\pi}{2}$ correspond à trois quarts de tour dans le sens positif à partir de $I$. On arrive au point $-J$, diamétralement opposé à $J$, dont les coordonnées sont $(0;-1)$.

**Étape 2 — Lire l'abscisse.**
Par définition, $\cos\dfrac{3\pi}{2}$ est l'abscisse de ce point dans le repère $(O;I;J)$. L'abscisse de $(0;-1)$ vaut $0$.

**Étape 3 — Vérifier la cohérence.**
On a aussi $\sin\dfrac{3\pi}{2}=-1$, qui est l'ordonnée de $-J$. L'identité fondamentale donne $0^2+(-1)^2=1$, ce qui est vérifié. Le point étant sur l'axe des ordonnées, son abscisse nulle est bien cohérente.

> **Conclusion.** On a $\cos\dfrac{3\pi}{2}=\boxed{0}$.`,
    r`**Étape 1 — Situer $x$ dans le quatrième quadrant.**
Lorsque $x \in \left]\dfrac{3\pi}{2};2\pi\right[$, le point $M(x)$ se trouve sur l'arc du cercle compris entre $-J$ et $I$. Cet arc est situé en bas et à droite du repère : c'est le quatrième quadrant.

**Étape 2 — Lire les signes.**
Dans cette partie du cercle, le point $M(x)$ est à droite de l'axe des ordonnées, donc son abscisse est positive : $\cos x>0$. Il est en dessous de l'axe des abscisses, donc son ordonnée est négative : $\sin x<0$.

**Étape 3 — Répondre et illustrer.**
Les deux conditions de l'énoncé sont bien réunies. On peut vérifier sur un exemple : pour $x=\dfrac{11\pi}{6}$, on a $\cos x=\dfrac{\sqrt{3}}{2}>0$ et $\sin x=-\dfrac{1}{2}<0$. La réponse est donc oui.

> **Conclusion.** La réponse est « oui » : pour $x \in \left]\dfrac{3\pi}{2};2\pi\right[$, on a $\cos x>0$ et $\sin x<0$.`,
    r`**Étape 1 — Tester la proposition A.**
Pour $x=\dfrac{2\pi}{3}$, on a $\dfrac{\pi}{2}<\dfrac{2\pi}{3}<\pi$ : le réel appartient au deuxième quadrant, où le cosinus est négatif. Donc $\cos\dfrac{2\pi}{3}<0$ et la proposition A convient.

**Étape 2 — Tester les propositions B et C.**
Pour $x=\dfrac{\pi}{3}$, on a $0<\dfrac{\pi}{3}<\dfrac{\pi}{2}$ : le réel appartient au premier quadrant, où le cosinus est positif. Donc $\cos\dfrac{\pi}{3}>0$ et B ne convient pas. Pour $x=\dfrac{4\pi}{3}$, on a $\pi<\dfrac{4\pi}{3}<\dfrac{3\pi}{2}$ : le réel appartient au troisième quadrant, où le cosinus est négatif. Donc $\cos\dfrac{4\pi}{3}<0$ et C convient.

**Étape 3 — Tester la proposition D et conclure.**
Pour $x=\dfrac{5\pi}{3}$, on a $\dfrac{3\pi}{2}<\dfrac{5\pi}{3}<2\pi$ : le réel appartient au quatrième quadrant, où le cosinus est positif. Donc $\cos\dfrac{5\pi}{3}>0$ et D ne convient pas. Les seules bonnes réponses sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $x=\dfrac{2\pi}{3}$ » et la proposition C : « $x=\dfrac{4\pi}{3}$ ».`,
    r`**Étape 1 — Lire le cosinus de $\pi$.**
Le point $M(\pi)$ est le point diamétralement opposé à $I$, de coordonnées $(-1;0)$. Son abscisse vaut donc $-1$, ce qui donne $\cos \pi=-1$.

**Étape 2 — Lire le sinus de $\pi$.**
Le même point $M(\pi)$ a pour ordonnée $0$, donc $\sin \pi=0$. On peut aussi remarquer que $M(\pi)$ est situé sur l'axe des abscisses : l'une des deux coordonnées est nulle, et c'est l'ordonnée.

**Étape 3 — Calculer la somme.**
On remplace alors dans l'expression demandée :
$$\cos \pi+\sin \pi=-1+0=-1.$$
On vérifie au passage que $(-1)^2+0^2=1$, ce qui confirme que $M(\pi)$ appartient bien au cercle trigonométrique.

> **Conclusion.** On a $\cos \pi+\sin \pi=\boxed{-1}$.`,
    r`**Étape 1 — Interpréter $\cos x<0$.**
Le nombre $\cos x$ est l'abscisse du point $M(x)$. Une abscisse négative signifie que $M(x)$ se trouve à gauche de l'axe des ordonnées, c'est-à-dire dans le deuxième ou dans le troisième quadrant. Ainsi $x$ appartient à $\left]\dfrac{\pi}{2};\pi\right[$ ou à $\left]\pi;\dfrac{3\pi}{2}\right[$.

**Étape 2 — Interpréter $\sin x>0$.**
Le nombre $\sin x$ est l'ordonnée de $M(x)$. Une ordonnée positive signifie que $M(x)$ se trouve au-dessus de l'axe des abscisses, c'est-à-dire dans le premier ou dans le deuxième quadrant. Ainsi $x$ appartient à $\left]0;\dfrac{\pi}{2}\right[$ ou à $\left]\dfrac{\pi}{2};\pi\right[$.

**Étape 3 — Croiser les deux conditions.**
Le seul intervalle présent dans les deux listes est le deuxième quadrant $\left]\dfrac{\pi}{2};\pi\right[$. C'est bien la proposition B. Les autres intervalles donnent au moins un signe contraire.

> **Conclusion.** La bonne réponse est la proposition B : « $\left]\dfrac{\pi}{2};\pi\right[$ ».`,
    r`**Étape 1 — Déterminer le signe de $\sin x$.**
On sait que $x \in \left]\pi;\dfrac{3\pi}{2}\right[$ : le point $M(x)$ est donc dans le troisième quadrant. Dans ce quadrant, l'ordonnée est négative, donc $\sin x<0$.

**Étape 2 — Utiliser l'identité fondamentale.**
Pour tout réel $x$, on a $\cos^2 x+\sin^2 x=1$. En remplaçant $\cos x$ par $-0{,}6$ :
$$(-0{,}6)^2+\sin^2 x=1,\qquad 0{,}36+\sin^2 x=1.$$
On isole alors $\sin^2 x$ :
$$\sin^2 x=1-0{,}36=0{,}64.$$

**Étape 3 — Choisir le signe.**
Les solutions de $t^2=0{,}64$ sont $t=-0{,}8$ et $t=0{,}8$. Comme le troisième quadrant impose $\sin x<0$, on conserve $\sin x=-0{,}8$. On peut vérifier que $(-0{,}6)^2+(-0{,}8)^2=0{,}36+0{,}64=1$.

> **Conclusion.** On a $\sin x=\boxed{-0.8}$.`,
    r`**Étape 1 — Rappeler la position des points du cercle.**
Pour tout réel $x$, le point $M(x)$ appartient au cercle trigonométrique de centre $O$ et de rayon $1$. Son abscisse est $\cos x$ et son ordonnée est $\sin x$. Ces deux nombres sont donc compris entre $-1$ et $1$ : on a toujours $-1\le\cos x\le 1$ et $-1\le\sin x\le 1$.

**Étape 2 — Traduire la condition $\lvert\cos x\rvert>1$.**
Si $\lvert\cos x\rvert>1$, alors soit $\cos x>1$, soit $\cos x<-1$. La première éventualité contredit $\cos x\le 1$ et la seconde contredit $\cos x\ge -1$. Aucune des deux n'est donc possible.

**Étape 3 — Répondre.**
Il n'existe aucun réel $x$ tel que $\lvert\cos x\rvert>1$ : la valeur absolue du cosinus ne dépasse jamais $1$. La réponse est non.

> **Conclusion.** La réponse est « non » : pour tout réel $x$, on a $\lvert\cos x\rvert\le 1$.`,
    r`**Étape 1 — Tester les propositions A et B.**
Pour $x=\dfrac{\pi}{6}$, on a $0<\dfrac{\pi}{6}<\pi$ : le réel appartient à la partie haute du cercle, où le sinus est positif. Donc $\sin\dfrac{\pi}{6}>0$ et A convient. Pour $x=\dfrac{5\pi}{6}$, on a $\dfrac{\pi}{2}<\dfrac{5\pi}{6}<\pi$ : le réel est dans le deuxième quadrant, où le sinus est encore positif. Donc $\sin\dfrac{5\pi}{6}>0$ et B convient.

**Étape 2 — Tester les propositions C et D.**
Pour $x=\dfrac{7\pi}{6}$, on a $\pi<\dfrac{7\pi}{6}<\dfrac{3\pi}{2}$ : le réel est dans le troisième quadrant, où le sinus est négatif. Donc $\sin\dfrac{7\pi}{6}<0$ et C ne convient pas. Pour $x=\dfrac{11\pi}{6}$, on a $\dfrac{3\pi}{2}<\dfrac{11\pi}{6}<2\pi$ : le réel est dans le quatrième quadrant, où le sinus est négatif. Donc $\sin\dfrac{11\pi}{6}<0$ et D ne convient pas.

**Étape 3 — Conclure.**
Les seules bonnes réponses sont A et B : ce sont les deux réels situés strictement entre $0$ et $\pi$.

> **Conclusion.** La bonne réponse est la proposition A : « $x=\dfrac{\pi}{6}$ » et la proposition B : « $x=\dfrac{5\pi}{6}$ ».`,
    r`**Étape 1 — Repérer où le sinus est strictement négatif.**
Le sinus est l'ordonnée de $M(x)$. Il est strictement négatif lorsque le point $M(x)$ se trouve strictement en dessous de l'axe des abscisses, c'est-à-dire pour $x \in \left]\pi;2\pi\right[$. Sur les axes, c'est-à-dire en $0$, $\pi$ et $2\pi$, le sinus est nul et ne convient donc pas.

**Étape 2 — Tester chacune des neuf valeurs.**
Pour $0$, $\pi$ et $2\pi$, on a $\sin x=0$, donc ces valeurs ne conviennent pas. Pour $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$ et $\dfrac{2\pi}{3}$, le sinus est strictement positif, donc elles ne conviennent pas non plus. En revanche, $\dfrac{4\pi}{3}$, $\dfrac{3\pi}{2}$ et $\dfrac{5\pi}{3}$ appartiennent à $\left]\pi;2\pi\right[$ : leur sinus est strictement négatif.

**Étape 3 — Compter les valeurs qui conviennent.**
Les valeurs favorables sont donc $\dfrac{4\pi}{3}$, $\dfrac{3\pi}{2}$ et $\dfrac{5\pi}{3}$. Il y en a exactement $3$.

> **Conclusion.** Le nombre de valeurs est $\boxed{3}$.`,
    r`**Étape 1 — Convertir l'angle de $60^\circ$ en radians.**
Pour convertir des degrés en radians, on multiplie par $\dfrac{\pi}{180}$ :
$$60^\circ=60 \times \dfrac{\pi}{180}=\dfrac{60\pi}{180}=\dfrac{\pi}{3}.$$
L'angle de $60^\circ$ correspond donc à $\dfrac{\pi}{3}$ radians.

**Étape 2 — Écarter l'écriture $\cos 60$.**
En trigonométrie, un angle écrit sans symbole de degré est mesuré en radians. Ainsi $\cos 60$ désigne le cosinus du réel $60$, c'est-à-dire le cosinus de $60$ radians, et non celui de $60^\circ$. La proposition A ne convient pas.

**Étape 3 — Comparer les autres écritures.**
La proposition B, $\cos\dfrac{\pi}{6}$, correspond à un angle de $30^\circ$. La proposition D, $\cos\dfrac{\pi}{2}$, correspond à un angle de $90^\circ$. Seule la proposition C, $\cos\dfrac{\pi}{3}$, correspond à l'angle de $60^\circ$.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos\dfrac{\pi}{3}$ ».`,
    r`**Étape 1 — Déterminer le signe de $\cos x$.**
On sait que $x \in \left]\dfrac{3\pi}{2};2\pi\right[$ : le point $M(x)$ est donc dans le quatrième quadrant. Dans ce quadrant, l'abscisse est positive, donc $\cos x>0$.

**Étape 2 — Utiliser l'identité fondamentale.**
Pour tout réel $x$, on a $\cos^2 x+\sin^2 x=1$. En remplaçant $\sin x$ par $-0{,}6$ :
$$\cos^2 x+(-0{,}6)^2=1,\qquad \cos^2 x+0{,}36=1.$$
On isole alors $\cos^2 x$ :
$$\cos^2 x=1-0{,}36=0{,}64.$$

**Étape 3 — Choisir le signe.**
Les solutions de $t^2=0{,}64$ sont $t=-0{,}8$ et $t=0{,}8$. Comme le quatrième quadrant impose $\cos x>0$, on conserve $\cos x=0{,}8$. On vérifie que $0{,}8^2+(-0{,}6)^2=0{,}64+0{,}36=1$.

> **Conclusion.** On a $\cos x=\boxed{0.8}$.`,
    r`**Étape 1 — Interpréter l'écriture $\cos 60$.**
La convention d'écriture en trigonométrie est la suivante : lorsqu'aucun symbole de degré n'est écrit, l'angle est mesuré en radians. Ainsi $\cos 60$ désigne le cosinus du réel $60$, c'est-à-dire le cosinus d'un angle de $60$ radians.

**Étape 2 — Comparer avec $\cos\dfrac{\pi}{3}$.**
L'écriture $\cos\dfrac{\pi}{3}$ désigne le cosinus du réel $\dfrac{\pi}{3}$ radians. Or $\dfrac{\pi}{3}$ radians correspond à $60^\circ$. Les deux écritures ne désignent donc pas le même angle : $60$ radians représentent près de dix tours, alors que $\dfrac{\pi}{3}$ radians représentent un sixième de tour.

**Étape 3 — Répondre et donner la bonne écriture.**
On ne peut pas écrire $\cos 60$ pour désigner $\cos\dfrac{\pi}{3}$ ; il faut écrire $\cos\dfrac{\pi}{3}$, ou éventuellement $\cos 60^\circ$ avec le symbole de degré. La réponse est non.

> **Conclusion.** La réponse est « non » : $\cos 60$ désigne le cosinus de $60$ radians et non celui de l'angle de $60^\circ$, qui s'écrit $\cos\dfrac{\pi}{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : sur $\left]\dfrac{\pi}{2};\pi\right[$, le point $M(x)$ est dans le deuxième quadrant ; son abscisse est négative et son ordonnée positive. On a donc $\cos x<0$ et $\sin x>0$. A est vraie. B : sur $\left]\pi;\dfrac{3\pi}{2}\right[$, le point est dans le troisième quadrant ; abscisse et ordonnée sont négatives. Donc $\cos x$ et $\sin x$ sont tous les deux négatifs. B est vraie.

**Étape 2 — Réfuter la proposition C.**
C : sur $\left]\dfrac{3\pi}{2};2\pi\right[$, le point est dans le quatrième quadrant ; son abscisse est positive et son ordonnée négative. On a donc $\cos x>0$ et $\sin x<0$, et non $\cos x<0$ et $\sin x<0$. C est fausse.

**Étape 3 — Vérifier la proposition D.**
D : pour tout réel $x$, le point $M(x)$ est sur le cercle de centre $O$ et de rayon $1$. Son abscisse $\cos x$ et son ordonnée $\sin x$ sont donc comprises entre $-1$ et $1$, ce qui équivaut à $\lvert\cos x\rvert\le 1$ et $\lvert\sin x\rvert\le 1$. D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Sur $\left]\dfrac{\pi}{2};\pi\right[$, on a $\cos x<0$ et $\sin x>0$. », la proposition B : « Sur $\left]\pi;\dfrac{3\pi}{2}\right[$, $\cos x$ et $\sin x$ sont tous les deux négatifs. » et la proposition D : « Pour tout réel $x$, $\lvert\cos x\rvert\le 1$ et $\lvert\sin x\rvert\le 1$. ».`,
    r`**Étape 1 — Traduire la condition sur $k$.**
On veut $\cos x<0$ et $\sin x<0$ pour $x=\dfrac{k\pi}{6}$. D'après le repère de lecture, les deux nombres sont strictement négatifs exactement dans le troisième quadrant, c'est-à-dire pour
$$\pi<x<\dfrac{3\pi}{2} \quad \text{à un tour près}.$$
Comme $x=\dfrac{k\pi}{6}$ et que $k$ varie de $0$ à $11$, on remplace :
$$\pi<\dfrac{k\pi}{6}<\dfrac{3\pi}{2}.$$

**Étape 2 — Résoudre l'encadrement.**
En divisant par $\pi>0$ puis en multipliant par $6>0$, on obtient
$$1<\dfrac{k}{6}<\dfrac{3}{2},\qquad\text{soit}\qquad 6<k<9.$$
Les seuls entiers $k$ vérifiant cet encadrement strict sont $k=7$ et $k=8$.

**Étape 3 — Vérifier les valeurs et les bornes.**
Pour $k=7$, on obtient $x=\dfrac{7\pi}{6}$, situé dans le troisième quadrant : les deux coordonnées sont négatives. Pour $k=8$, on obtient $x=\dfrac{8\pi}{6}=\dfrac{4\pi}{3}$, également dans le troisième quadrant. Les bornes $k=6$ et $k=9$ donnent $x=\pi$ et $x=\dfrac{3\pi}{2}$, pour lesquels l'une des coordonnées est nulle ; elles sont exclues par les inégalités strictes. Il y a donc $2$ valeurs.

> **Conclusion.** Le nombre de réels qui conviennent est $\boxed{2}$.`,
  ],
  "1re-trigonometrie-p2-s0": [
    r`**Étape 1 — Se placer sur le cercle unité.**
Pour tout réel $x$, le point $M(x)$ du cercle trigonométrique a pour coordonnées $(\cos x;\sin x)$. Le rayon de ce cercle vaut $1$.

**Étape 2 — Appliquer le théorème de Pythagore.**
Le triangle rectangle formé par l'origine et les coordonnées de $M(x)$ donne $\cos^2 x+\sin^2 x=1^2$.

**Étape 3 — Conclure.**
La somme des carrés vaut toujours $1$, indépendamment de $x$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la formula fondamentale.**
La relation $\cos^2 x+\sin^2 x=1$ est vraie pour tout réel $x$. Elle traduit le fait que $M(x)$ appartient au cercle unité.

**Étape 2 — Écarter les autres égalités.**
Avec $x=\frac{\pi}{4}$, on a $\cos^2 x-\sin^2 x=0$, donc la deuxième égalité est fausse. De même, $\cos x+\sin x$ n'est pas constant : il vaut $\frac{\sqrt2}{2}$ pour $x=\frac{\pi}{2}$ et $\sqrt2$ pour $x=\frac{\pi}{4}$. Enfin, $\cos^2 x+\sin^2 x$ vaut $1$ et non $0$.

**Étape 3 — Conclure.**
Seule la proposition A donne l'identité fondamentale.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos^2 x+\sin^2 x=1$ ».`,
    r`**Étape 1 — Utiliser les coordonnées du cercle unité.**
Le point $M(x)$ a pour coordonnées $(\cos x;\sin x)$ sur le cercle de rayon $1$. Son abscisse est donc comprise entre $-1$ et $1$.

**Étape 2 — Traduire cet encadrement.**
On obtient $-1\le \cos x\le 1$ pour tout réel $x$. L'extrémité gauche correspond à $x\equiv \pi \pmod{2\pi}$ et l'extrémité droite à $x\equiv 0 \pmod{2\pi}$.

**Étape 3 — Conclure.**
L'encadrement proposé est toujours vrai.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, on a $\cos x\in[-1;1]$.`,
    r`**Étape 1 — Valider A et B.**
Le point $M(x)$ est sur le cercle unité, donc son abscisse $\cos x$ et son ordonnée $\sin x$ sont comprises entre $-1$ et $1$. Les encadrements A et B sont vrais.

**Étape 2 — Valider C et réfuter D.**
La formula fondamentale donne $\cos^2 x+\sin^2 x=1$ pour tout réel $x$ : C est vraie. Elle ne peut donc pas valoir $2$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, on a $-1\le \cos x\le 1$. », la proposition B : « Pour tout réel $x$, on a $-1\le \sin x\le 1$. » et la proposition C : « Pour tout réel $x$, on a $\cos^2 x+\sin^2 x=1$. ».`,
    r`**Étape 1 — Identifier la relation à utiliser.**
La valeur de $\cos x$, ici $\frac12$, ne change pas la formula fondamentale : pour tout réel $x$, $\cos^2 x+\sin^2 x=1$.

**Étape 2 — Vérifier la cohérence.**
Si $\cos x=\frac12$, alors $\cos^2 x=\frac14$ et $\sin^2 x=\frac34$, ce qui donne bien $\frac14+\frac34=1$. Les autres propositions ne correspondent pas à cette identité.

**Étape 3 — Conclure.**
La somme demandée vaut toujours $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Isoler le sinus au carré.**
La formula fondamentale s'écrit $\sin^2 x+\cos^2 x=1$. On en déduit $\sin^2 x=1-\cos^2 x$. Cette relation ne demande pas de connaître le signe de $\cos x$ ou de $\sin x$, car seuls les carrés interviennent.

**Étape 2 — Remplacer la valeur connue.**
On sait que $\cos^2 x=0{,}36$. Ainsi $\sin^2 x=1-0{,}36=0{,}64$. On vérifie que la somme des deux carrés redonne bien $1$ : $0{,}36+0{,}64=1$.

**Étape 3 — Multiplier par 100.**
On obtient $100\sin^2 x=100\times 0{,}64=64$. Le résultat est un entier, ce qui évite toute ambiguïté d'écriture décimale.

> **Conclusion.** La valeur cherchée est $\boxed{64}$.`,
    r`**Étape 1 — Passer au carré.**
On sait que $|\cos x|=\frac25$. En élevant au carré, on obtient $\cos^2 x=\frac{4}{25}$.

**Étape 2 — Utiliser la formula fondamentale.**
Comme $\sin^2 x+\cos^2 x=1$, on a $\sin^2 x=1-\cos^2 x=1-\frac{4}{25}$.

**Étape 3 — Calculer la fraction.**
On réduit au même dénominateur : $\sin^2 x=\frac{25}{25}-\frac{4}{25}=\frac{21}{25}$. La fraction est irréductible car $21$ et $25$ n'ont pas de diviseur commun autre que $1$.

> **Conclusion.** La valeur exacte est $\frac{21}{25}$, c'est-à-dire la réponse « 21/25 ».`,
    r`**Étape 1 — Encadrer le cosinus.**
Pour tout réel $x$, on a $-1\le \cos x\le 1$. Une quantité comprise entre $-1$ et $1$ a son carré compris entre $0$ et $1$.

**Étape 2 — Examiner les autres expressions.**
$\cos x$ peut être négatif, donc il n'est pas toujours entre $0$ et $1$. De même, $2\cos x$ varie entre $-2$ et $2$. Enfin, $\cos^2 x+1$ est compris entre $1$ et $2$, ce qui dépasse $1$.

**Étape 3 — Conclure.**
La seule expression toujours comprise entre $0$ et $1$ est $\cos^2 x$.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos^2 x$ ».`,
    r`**Étape 1 — Valider A et D.**
A est vraie : c'est la formula fondamentale. D est vraie : le carré d'un réel est toujours positif ou nul, donc $\cos^2 x\ge 0$.

**Étape 2 — Valider B et réfuter C.**
En développant, $(\cos x+\sin x)^2=\cos^2 x+2\cos x\sin x+\sin^2 x=1+2\cos x\sin x$ : B est vraie. En revanche, $\cos^2 x+\sin^2 x=1$ est toujours égal à $1$, donc il ne peut pas être strictement négatif : C est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2 x+\sin^2 x=1$. », la proposition B : « $(\cos x+\sin x)^2=1+2\cos x\sin x$. » et la proposition D : « $\cos^2 x\ge 0$. ».`,
    r`**Étape 1 — Exprimer le cosinus au carré.**
D'après la formula fondamentale, $\cos^2 x+\sin^2 x=1$, donc $\cos^2 x=1-\sin^2 x$. Le cosinus au carré est déterminé par le sinus au carré, sans avoir besoin du signe des fonctions.

**Étape 2 — Remplacer par la valeur donnée.**
On sait que $\sin^2 x=0{,}49$. Donc $\cos^2 x=1-0{,}49=0{,}51$. On peut contrôler la cohérence : $0{,}49+0{,}51=1$.

**Étape 3 — Multiplier par 100.**
On obtient $100\cos^2 x=100\times 0{,}51=51$. La quantité obtenue est bien un entier positif.

> **Conclusion.** La valeur cherchée est $\boxed{51}$.`,
    r`**Étape 1 — Factoriser l'expression.**
L'expression $3\cos^2 x+3\sin^2 x$ peut s'écrire $3(\cos^2 x+\sin^2 x)$. On met ainsi en évidence la somme des carrés du cosinus et du sinus.

**Étape 2 — Utiliser la formula fondamentale.**
Pour tout réel $x$, on a $\cos^2 x+\sin^2 x=1$. L'expression devient donc $3\times 1$.

**Étape 3 — Conclure et vérifier.**
La valeur obtenue est $3$, indépendamment de $x$. Par exemple, pour $x=0$, on obtient $3\times 1^2+3\times 0^2=3$, ce qui confirme le résultat.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Identifier le point du cercle.**
La condition $\cos x=1$ signifie que le point $M(x)$ a pour abscisse $1$. Sur le cercle unité, ce point est unique : il s'agit de $(1;0)$.

**Étape 2 — Lire l'angle correspondant.**
Le point $(1;0)$ correspond à l'angle $0$, et on le retrouve après chaque tour complet, soit en ajoutant $2k\pi$ avec $k\in\mathbb Z$.

**Étape 3 — Écarter les autres propositions.**
$x\equiv \pi \pmod{2\pi}$ donne $\cos x=-1$, $x\equiv \frac{\pi}{2}$ donne $\cos x=0$, et $x\equiv 0 \pmod{\pi}$ inclut aussi $x=\pi$ qui ne convient pas. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $x\equiv 0 \pmod{2\pi}$ ».`,
    r`**Étape 1 — Identifier le point du cercle.**
Si $\cos x=-1$, le point $M(x)$ a pour abscisse $-1$. Sur le cercle unité, c'est le point $(-1;0)$.

**Étape 2 — Lire les angles correspondants.**
Le point $(-1;0)$ apparaît pour l'angle $\pi$, puis après chaque tour complet : $x=\pi+2k\pi$ avec $k\in\mathbb Z$, ce qui s'écrit aussi $x\equiv \pi \pmod{2\pi}$.

**Étape 3 — Conclure.**
L'affirmation correspond exactement à cette description.

> **Conclusion.** La réponse est « vrai » : les réels tels que $\cos x=-1$ sont les $x=\pi+2k\pi$ avec $k\in\mathbb Z$.`,
    r`**Étape 1 — Regrouper les termes.**
On factorise par $7$ : $7\cos^2 x+7\sin^2 x-4=7(\cos^2 x+\sin^2 x)-4$. Le terme entre parenthèses correspond exactement à la somme des carrés.

**Étape 2 — Appliquer la formula fondamentale.**
Pour tout réel $x$, $\cos^2 x+\sin^2 x=1$. L'expression vaut donc $7\times 1-4$.

**Étape 3 — Calculer et vérifier.**
On obtient $7-4=3$. Avec par exemple $x=\frac{\pi}{4}$, on a $\cos^2 x=\sin^2 x=\frac12$, et $7\times\frac12+7\times\frac12-4=7-4=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler l'encadrement.**
Pour tout réel $x$, le cosinus est compris entre $-1$ et $1$ : $-1\le \cos x\le 1$.

**Étape 2 — Tester les valeurs proposées.**
Les valeurs $0$, $1$ et $-1$ sont comprises dans cet intervalle et sont effectivement atteintes (par exemple pour $x=\frac{\pi}{2}$, $x=0$ et $x=\pi$). En revanche, $-\frac{3}{2}=-1{,}5$ est strictement inférieur à $-1$.

**Étape 3 — Conclure.**
La valeur $-\frac{3}{2}$ est impossible pour un cosinus.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{3}{2}$ ».`,
    r`**Étape 1 — Calculer le cosinus au carré.**
On sait que $\cos x=-\frac13$. En élevant au carré, le signe disparaît : $\cos^2 x=\frac{1}{9}$. Ce carré est bien positif, comme attendu.

**Étape 2 — Utiliser la formula fondamentale.**
Comme $\sin^2 x+\cos^2 x=1$, on a $\sin^2 x=1-\frac{1}{9}=\frac{9}{9}-\frac{1}{9}=\frac{8}{9}$. Le signe de $\cos x$ n'intervient pas dans ce calcul.

**Étape 3 — Multiplier par 9.**
On obtient $9\sin^2 x=9\times \frac{8}{9}=8$. On peut vérifier que $\cos^2 x+\sin^2 x=\frac19+\frac89=1$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Examiner A.**
Pour tout réel $x$, on a $\cos x\le 1$ : le cosinus ne peut pas être strictement supérieur à $1$. A est fausse.

**Étape 2 — Valider B.**
Comme $-1\le \sin x\le 1$, en élevant au carré on obtient $0\le \sin^2 x\le 1$. B est vraie.

**Étape 3 — Valider C et D.**
Le sinus s'annule sur l'axe des abscisses du cercle unité, aux points $(1;0)$ et $(-1;0)$, donc pour $x=k\pi$ avec $k\in\mathbb Z$ : C est vraie. Le cosinus vaut $1$ uniquement au point $(1;0)$, donc pour $x=2k\pi$ avec $k\in\mathbb Z$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tout réel $x$, $\sin^2 x\le 1$. », la proposition C : « Les réels $x$ tels que $\sin x=0$ sont les $k\pi$ avec $k\in\mathbb Z$. » et la proposition D : « Les réels $x$ tels que $\cos x=1$ sont les $2k\pi$ avec $k\in\mathbb Z$. ».`,
    r`**Étape 1 — Résoudre l'équation au carré.**
L'égalité $\cos^2 x=\frac{9}{16}$ signifie que $\cos x=\frac34$ ou $\cos x=-\frac34$.

**Étape 2 — Vérifier la possibilité du signe négatif.**
La valeur $-\frac34$ est comprise entre $-1$ et $1$, donc elle peut être atteinte par un cosinus, par exemple pour un angle du deuxième quadrant.

**Étape 3 — Conclure.**
Il n'est donc pas nécessaire d'avoir $\cos x=\frac34$ : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $\cos^2 x=\frac{9}{16}$ donne $\cos x=\frac34$ ou $\cos x=-\frac34$.`,
    r`**Étape 1 — Interpréter la condition.**
Si $\sin x=0$, le point $M(x)$ du cercle unité a pour ordonnée $0$. Il se trouve donc sur l'axe des abscisses.

**Étape 2 — Identifier les points possibles.**
Le cercle unité coupe l'axe des abscisses en deux points : $(1;0)$ et $(-1;0)$. Leur abscisse, qui est $\cos x$, vaut donc $1$ ou $-1$.

**Étape 3 — Écarter les autres propositions.**
La valeur $0$ n'est pas possible ici, et le cosinus ne peut pas être quelconque puisqu'il est imposé par les deux points d'intersection. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ou $-1$ ».`,
    r`**Étape 1 — Reconnaître un carré.**
L'expression $\cos^4 x+\sin^4 x+2\sin^2 x\cos^2 x$ est le développement de $(\cos^2 x+\sin^2 x)^2$. En effet, si l'on pose $a=\cos^2 x$ et $b=\sin^2 x$, on retrouve $a^2+b^2+2ab=(a+b)^2$.

**Étape 2 — Remplacer par la formula fondamentale.**
Comme $\cos^2 x+\sin^2 x=1$, l'expression vaut $1^2$. La valeur ne dépend donc pas de $x$.

**Étape 3 — Conclure.**
On obtient $1$, pour tout réel $x$. Par exemple, avec $x=\frac{\pi}{2}$, les deux termes dus au carré s'annulent et il reste $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "1re-trigonometrie-p2-s1": [
    r`**Étape 1 — Calculer le sinus au carré.**
On sait que $|\sin x|=\frac45$. En élevant au carré, on obtient $\sin^2 x=\frac{16}{25}$, car le carré supprime le signe éventuel.

**Étape 2 — Utiliser la formula fondamentale.**
La relation $\sin^2 x+\cos^2 x=1$ donne $\cos^2 x=1-\sin^2 x=1-\frac{16}{25}$.

**Étape 3 — Multiplier par 25.**
On obtient $\cos^2 x=\frac{9}{25}$, puis $25\cos^2 x=9$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Trouver le cosinus au carré.**
On part de $|\sin x|=\frac45$, donc $\sin^2 x=\frac{16}{25}$. La formula fondamentale donne $\cos^2 x=1-\frac{16}{25}=\frac{9}{25}$.

**Étape 2 — Prendre la racine carrée au sens des valeurs absolues.**
De $\cos^2 x=\frac{9}{25}$, on déduit $|\cos x|=\frac35$. Ainsi $\cos x$ peut valoir $\frac35$ ou $-\frac35$, ce qui s'écrit $\pm\frac35$.

**Étape 3 — Écarter les autres propositions.**
Les propositions C et D donnent des carrés et non des valeurs possibles de $\cos x$ ; la proposition B confondrait $\cos x$ avec $\sin x$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\pm\frac35$ ».`,
    r`**Étape 1 — Calculer le sinus au carré.**
La donnée $|\sin x|=\frac{5}{13}$ conduit à $\sin^2 x=\frac{25}{169}$, puisque le carré d'un nombre est toujours positif.

**Étape 2 — Trouver le cosinus au carré.**
D'après la formula fondamentale, $\cos^2 x=1-\frac{25}{169}=\frac{169}{169}-\frac{25}{169}=\frac{144}{169}$.

**Étape 3 — En déduire les valeurs possibles.**
On a donc $|\cos x|=\sqrt{\frac{144}{169}}=\frac{12}{13}$. Selon le quadrant contenant $x$, $\cos x$ vaut $\frac{12}{13}$ ou $-\frac{12}{13}$. Les deux valeurs sont possibles, par exemple dans le premier ou le deuxième quadrant.

> **Conclusion.** La réponse est « vrai » : si $|\sin x|=\frac{5}{13}$, alors $\cos x$ peut valoir $\frac{12}{13}$ ou $-\frac{12}{13}$.`,
    r`**Étape 1 — Valider A et D.**
A est vraie : si $\cos^2 x=\frac14$, alors $\cos x=\frac12$ ou $\cos x=-\frac12$, donc $|\cos x|=\frac12$. D est la formula fondamentale, vraie pour tout réel $x$.

**Étape 2 — Valider C et réfuter B.**
C est vraie : de $\sin^2 x=\frac{9}{25}$ on tire $|\sin x|=\frac35$. B est fausse car le sinus peut aussi valoir $-\frac35$ ; le carré ne permet pas de connaître le signe.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\cos^2 x=\frac14$, alors $|\cos x|=\frac12$. », la proposition C : « Si $\sin^2 x=\frac{9}{25}$, alors $|\sin x|=\frac35$. » et la proposition D : « Pour tout réel $x$, $\sin^2 x+\cos^2 x=1$. ».`,
    r`**Étape 1 — Calculer le cosinus au carré.**
On sait que $|\cos x|=\frac23$, donc $\cos^2 x=\frac49$. Le signe de $\cos x$ ne modifie pas ce carré.

**Étape 2 — Appliquer la formula fondamentale.**
Comme $\sin^2 x+\cos^2 x=1$, on isole $\sin^2 x=1-\cos^2 x$.

**Étape 3 — Effectuer le calcul.**
On obtient $\sin^2 x=1-\frac49=\frac99-\frac49=\frac59$. Les autres propositions correspondent soit à $\cos^2 x$, soit à une valeur de cosinus et non de sinus carré.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac59$ ».`,
    r`**Étape 1 — Calculer le sinus au carré.**
L'égalité $\cos x=\frac35$ donne $\cos^2 x=\frac{9}{25}$. La formula fondamentale fournit alors $\sin^2 x=1-\frac{9}{25}=\frac{16}{25}$.

**Étape 2 — Choisir le signe du sinus.**
Comme $0<x<\frac{\pi}{2}$, l'angle $x$ se situe dans le premier quadrant : son sinus est positif. Ainsi $\sin x=\frac45$ et non $-\frac45$.

**Étape 3 — Multiplier par 5.**
On obtient $5\sin x=5\times\frac45=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Calculer le sinus au carré.**
On sait que $\sin x=-\frac{5}{13}$. En élevant au carré, $\sin^2 x=\frac{25}{169}$. Le signe négatif disparaît dans le carré.

**Étape 2 — Utiliser la formula fondamentale.**
On a $\cos^2 x=1-\sin^2 x=1-\frac{25}{169}=\frac{144}{169}$. Donc $|\cos x|=\frac{12}{13}$.

**Étape 3 — Déterminer le signe.**
L'encadrement $\pi<x<\frac{3\pi}{2}$ place $x$ dans le troisième quadrant, où le cosinus est négatif. Par conséquent $\cos x=-\frac{12}{13}$.

> **Conclusion.** La valeur exacte est $\cos x=-\frac{12}{13}$, c'est-à-dire la réponse « -12/13 ».`,
    r`**Étape 1 — Situer les quadrants.**
Pour $0<x<\frac{\pi}{2}$, le point est dans le premier quadrant : $\cos x>0$ et $\sin x>0$. Pour $\frac{\pi}{2}<x<\pi$, on est dans le deuxième quadrant : $\cos x<0$ et $\sin x>0$.

**Étape 2 — Poursuivre le tour du cercle.**
Pour $\pi<x<\frac{3\pi}{2}$, le point est dans le troisième quadrant : $\cos x<0$ et $\sin x<0$. Pour $\frac{3\pi}{2}<x<2\pi$, il est dans le quatrième quadrant : $\cos x>0$ et $\sin x<0$.

**Étape 3 — Conclure.**
Les deux fonctions sont négatives pour $\pi<x<\frac{3\pi}{2}$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\pi<x<\frac{3\pi}{2}$ ».`,
    r`**Étape 1 — Valider A.**
L'encadrement $\frac{\pi}{2}<x<\pi$ place $x$ dans le deuxième quadrant. Dans ce quadrant, le cosinus est négatif : A est vraie.

**Étape 2 — Calculer le cosinus au carré.**
On a $\sin x=\frac{12}{13}$, donc $\sin^2 x=\frac{144}{169}$. La formula fondamentale donne $\cos^2 x=1-\frac{144}{169}=\frac{25}{169}$ : B est vraie.

**Étape 3 — Déterminer le signe et conclure.**
De $\cos^2 x=\frac{25}{169}$ on tire $|\cos x|=\frac{5}{13}$. Comme le cosinus est négatif, $\cos x=-\frac{5}{13}$ : C est fausse et D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x<0$. », la proposition B : « $\cos^2 x=\frac{25}{169}$. » et la proposition D : « $\cos x=-\frac{5}{13}$. ».`,
    r`**Étape 1 — Élever le sinus au carré.**
On sait que $\sin x=-\frac35$, donc $\sin^2 x=\frac{9}{25}$. Le signe de $\sin x$ n'a pas d'importance pour le carré.

**Étape 2 — Calculer le cosinus au carré.**
La formula fondamentale donne $\cos^2 x=1-\sin^2 x=1-\frac{9}{25}=\frac{16}{25}$. Ainsi $|\cos x|=\frac45$.

**Étape 3 — Choisir le signe et multiplier.**
L'encadrement $-\frac{\pi}{2}<x<0$ correspond au quatrième quadrant, où le cosinus est positif. Donc $\cos x=\frac45$, puis $5\cos x=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Calculer le cosinus au carré.**
Avec $\sin x=-\frac45$, on obtient $\sin^2 x=\frac{16}{25}$. La formula fondamentale donne $\cos^2 x=1-\frac{16}{25}=\frac{9}{25}$.

**Étape 2 — Déterminer le signe.**
L'encadrement $\pi<x<\frac{3\pi}{2}$ place $x$ dans le troisième quadrant. Dans ce quadrant, le cosinus est négatif : on retient donc $\cos x=-\frac35$.

**Étape 3 — Multiplier par 5.**
On calcule $5\cos x=5\times\left(-\frac35\right)=-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Passer à la valeur absolue du cosinus.**
On sait que $|\cos x|=\frac13$. Cela signifie que $\cos x$ vaut soit $\frac13$, soit $-\frac13$ : la donnée ne fixe pas encore le signe.

**Étape 2 — Utiliser le quadrant.**
L'encadrement $\frac{\pi}{2}<x<\pi$ place $x$ dans le deuxième quadrant. Sur le cercle unité, l'abscisse y est négative, donc $\cos x<0$.

**Étape 3 — Conclure.**
Parmi les deux possibilités, seule $-\frac13$ est négative. Les autres propositions donnent un cosinus positif ou une valeur de sinus en valeur absolue.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac13$ ».`,
    r`**Étape 1 — Calculer le cosinus au carré.**
On sait que $\cos x=-\frac45$, donc $\cos^2 x=\frac{16}{25}$. Le signe négatif disparaît lorsqu'on élève au carré.

**Étape 2 — Utiliser la formula fondamentale.**
La relation $\sin^2 x+\cos^2 x=1$ donne $\sin^2 x=1-\frac{16}{25}=\frac{9}{25}$. On en déduit $|\sin x|=\frac35$.

**Étape 3 — Choisir le signe.**
L'encadrement $\frac{\pi}{2}<x<\pi$ place $x$ dans le deuxième quadrant, où le sinus est positif. Par conséquent $\sin x=\frac35$.

> **Conclusion.** La valeur exacte est $\sin x=\frac35$, c'est-à-dire la réponse « 3/5 ».`,
    r`**Étape 1 — Calculer le sinus au carré.**
On sait que $\sin x=-\frac{5}{13}$, donc $\sin^2 x=\frac{25}{169}$. La formula fondamentale donne $\cos^2 x=1-\frac{25}{169}=\frac{144}{169}$.

**Étape 2 — Déterminer le signe du cosinus.**
L'encadrement $\frac{3\pi}{2}<x<2\pi$ place $x$ dans le quatrième quadrant. Dans ce quadrant, le cosinus est positif, donc $\cos x=\frac{12}{13}$.

**Étape 3 — Multiplier par 13.**
On obtient $13\cos x=13\times\frac{12}{13}=12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Situer l'angle.**
L'encadrement $\frac{\pi}{2}<x<\pi$ correspond au deuxième quadrant du cercle trigonométrique. Dans cette région, l'abscisse du point $M(x)$ est négative et son ordonnée est positive.

**Étape 2 — Traduire en termes de fonctions.**
L'abscisse est $\cos x$, donc $\cos x<0$. L'ordonnée est $\sin x$, donc $\sin x>0$.

**Étape 3 — Choisir la proposition.**
On cherche $\cos x<0$ et $\sin x>0$, ce qui correspond à la proposition C. Les autres propositions correspondent aux autres quadrants.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos x<0$ et $\sin x>0$ ».`,
    r`**Étape 1 — Calculer le cosinus au carré.**
On sait que $|\sin x|=\frac{\sqrt3}{2}$. En élevant au carré, $\sin^2 x=\frac34$. La formula fondamentale donne $\cos^2 x=1-\frac34=\frac14$.

**Étape 2 — Choisir le signe.**
L'encadrement $\frac{\pi}{2}<x<\pi$ place $x$ dans le deuxième quadrant, où le cosinus est négatif. Ainsi $\cos x=-\frac12$.

**Étape 3 — Multiplier par 2.**
On obtient $2\cos x=2\times\left(-\frac12\right)=-1$. Le signe négatif était essentiel : sans l'encadrement, on aurait aussi pu avoir $\cos x=\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Valider A et B.**
L'angle $x$ vérifie $\frac{3\pi}{2}<x<2\pi$ : il est dans le quatrième quadrant, où le sinus est négatif. A est donc vraie. On a $\cos x=\frac35$, donc $\cos^2 x=\frac{9}{25}$, puis $\sin^2 x=1-\frac{9}{25}=\frac{16}{25}$ : B est vraie.

**Étape 2 — Réfuter C et valider D.**
De $\sin^2 x=\frac{16}{25}$ on tire $|\sin x|=\frac45$. Comme le sinus est négatif, $\sin x=-\frac45$ et non $\frac45$ : C est fausse. Alors $5\sin x=5\times\left(-\frac45\right)=-4$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin x<0$. », la proposition B : « $\sin^2 x=\frac{16}{25}$. » et la proposition D : « $5\sin x=-4$. ».`,
    r`**Étape 1 — Prendre la valeur absolue.**
L'égalité $\cos^2 x=\frac{25}{169}$ donne $|\cos x|=\sqrt{\frac{25}{169}}=\frac{5}{13}$. Il reste à déterminer le signe de $\cos x$.

**Étape 2 — Utiliser l'encadrement.**
L'angle $x$ vérifie $\frac{3\pi}{2}<x<2\pi$ : il se trouve dans le quatrième quadrant. Dans ce quadrant, le cosinus est positif.

**Étape 3 — Conclure.**
On retient donc la valeur positive $\cos x=\frac{5}{13}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : avec $\cos^2 x=\frac{25}{169}$ et $\frac{3\pi}{2}<x<2\pi$, on a bien $\cos x=\frac{5}{13}$.`,
    r`**Étape 1 — Calculer le cosinus au carré.**
On sait que $\sin x=-\frac12$, donc $\sin^2 x=\frac14$. La formula fondamentale donne $\cos^2 x=1-\frac14=\frac34$. Ainsi $|\cos x|=\frac{\sqrt3}{2}$.

**Étape 2 — Déterminer le signe.**
L'encadrement $\pi<x<\frac{3\pi}{2}$ place $x$ dans le troisième quadrant. Dans ce quadrant, le cosinus est négatif.

**Étape 3 — Conclure.**
On obtient $\cos x=-\frac{\sqrt3}{2}$. Les propositions A et B sont positives, et $-\frac12$ correspondrait à une autre valeur du sinus.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Calculer le cosinus.**
On sait que $\sin x=\frac{5}{13}$, donc $\sin^2 x=\frac{25}{169}$. La formula fondamentale donne $\cos^2 x=1-\frac{25}{169}=\frac{144}{169}$, donc $|\cos x|=\frac{12}{13}$.

**Étape 2 — Choisir le signe.**
Comme $0<x<\frac{\pi}{2}$, l'angle est dans le premier quadrant : son cosinus est positif. Ainsi $\cos x=\frac{12}{13}$.

**Étape 3 — Calculer l'expression.**
On remplace : $13\cos x-13\sin x=13\times\frac{12}{13}-13\times\frac{5}{13}=12-5=7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
  ],
  "1re-trigonometrie-p2-s2": [
    r`**Étape 1 — Utiliser la parité du cosinus.**
Pour tout réel $x$, on a $\cos(-x)=\cos x$. Avec $x=\frac{\pi}{3}$, on obtient $\cos\left(-\frac{\pi}{3}\right)=\cos\left(\frac{\pi}{3}\right)$.

**Étape 2 — Calculer la valeur.**
On sait que $\cos\left(\frac{\pi}{3}\right)=\frac12$. Donc $\cos\left(-\frac{\pi}{3}\right)=\frac12$.

**Étape 3 — Multiplier par 2.**
On obtient $2\cos\left(-\frac{\pi}{3}\right)=2\times\frac12=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Interpréter la symétrie.**
Les points $M(x)$ et $M(-x)$ du cercle unité sont symétriques par rapport à l'axe des abscisses. Ils ont donc la même abscisse et des ordonnées opposées.

**Étape 2 — Traduire en formules.**
La même abscisse donne $\cos(-x)=\cos x$ : le cosinus est pair. Les ordonnées opposées donnent $\sin(-x)=-\sin x$ : le sinus est impair.

**Étape 3 — Écarter les autres propositions.**
Les propositions A et B contredisent ces règles, et D mélange cosinus et sinus. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos(-x)=\cos x$ ».`,
    r`**Étape 1 — Rappeler la définition d'une fonction paire.**
Une fonction $f$ est paire lorsque, pour tout réel $x$ de son domaine, $f(-x)=f(x)$.

**Étape 2 — Appliquer au cosinus.**
Ici $f(x)=\cos x$. La symétrie des points $M(x)$ et $M(-x)$ par rapport à l'axe des abscisses donne $\cos(-x)=\cos x$ pour tout réel $x$.

**Étape 3 — Conclure.**
La fonction cosinus vérifie la définition : elle est paire.

> **Conclusion.** La réponse est « vrai » : la fonction $x\mapsto \cos x$ est paire.`,
    r`**Étape 1 — Valider A et B.**
A est vraie : le cosinus est la fonction paire, donc $\cos(-x)=\cos x$. B est vraie : le sinus est impair, donc $\sin(-x)=-\sin x$.

**Étape 2 — Valider D et réfuter C.**
D est vraie : c'est la parité du cosinus. C est fausse : la fonction sinus est impaire, pas paire. Par exemple $\sin\left(-\frac{\pi}{2}\right)=-1$ alors que $\sin\left(\frac{\pi}{2}\right)=1$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $\cos(-x)=\cos x$. », la proposition B : « Pour tout réel $x$, $\sin(-x)=-\sin x$. » et la proposition D : « La fonction cosinus est paire. ».`,
    r`**Étape 1 — Appliquer l'imparité du sinus.**
Pour tout réel $x$, $\sin(-x)=-\sin x$. En prenant $x=\frac{\pi}{6}$, on obtient $\sin\left(-\frac{\pi}{6}\right)=-\sin\left(\frac{\pi}{6}\right)$.

**Étape 2 — Calculer la valeur.**
On sait que $\sin\left(\frac{\pi}{6}\right)=\frac12$. Par conséquent $\sin\left(-\frac{\pi}{6}\right)=-\frac12$.

**Étape 3 — Écarter les autres propositions.**
$\frac12$ est la valeur de $\sin\left(\frac{\pi}{6}\right)$, $\frac{\sqrt3}{2}$ est celle de $\cos\left(\frac{\pi}{6}\right)$, et $-\frac{\sqrt3}{2}$ celle de $\sin\left(-\frac{\pi}{3}\right)$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac12$ ».`,
    r`**Étape 1 — Utiliser l'imparité.**
On a $\sin\left(-\frac{\pi}{6}\right)=-\sin\left(\frac{\pi}{6}\right)$. Or $\sin\left(\frac{\pi}{6}\right)=\frac12$, donc $\sin\left(-\frac{\pi}{6}\right)=-\frac12$.

**Étape 2 — Multiplier par 4.**
On obtient $4\sin\left(-\frac{\pi}{6}\right)=4\times\left(-\frac12\right)=-2$.

**Étape 3 — Conclure.**
La valeur demandée est $-2$. Le signe négatif vient du fait que le sinus est impair.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Remplacer le sinus opposé.**
La fonction sinus est impaire : pour tout réel $x$, $\sin(-x)=-\sin x$. Cette propriété vient de la symétrie des points $M(x)$ et $M(-x)$ par rapport à l'axe des abscisses.

**Étape 2 — Additionner les deux termes.**
On a donc $\sin(-x)+\sin x=-\sin x+\sin x=0$. Les deux termes sont exactement opposés, quelle que soit la valeur de $\sin x$. Par exemple, avec $x=\frac{\pi}{6}$, on obtient $-\frac12+\frac12=0$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\sin(-x)+\sin x=0$.`,
    r`**Étape 1 — Remplacer le cosinus opposé.**
La fonction cosinus est paire : pour tout réel $x$, $\cos(-x)=\cos x$.

**Étape 2 — Simplifier la somme.**
En remplaçant, $\cos(-x)+\cos x=\cos x+\cos x=2\cos x$.

**Étape 3 — Écarter les autres propositions.**
On ne peut pas obtenir $0$ ni $-2\cos x$, car les deux termes sont égaux et non opposés. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $2\cos x$ ».`,
    r`**Étape 1 — Valider A et B.**
A est vraie : $\cos(-x)=\cos x$ par parité du cosinus. B est vraie : $\sin(-x)=-\sin x$ par imparité du sinus.

**Étape 2 — Valider C et réfuter D.**
C est vraie : $\cos(-x)+\cos x=\cos x+\cos x=2\cos x$. D est fausse : $\sin(-x)+\sin x=-\sin x+\sin x=0$, et non $2\sin x$.

**Étape 3 — Conclure.**
Les égalités A, B et C sont vraies pour tout réel $x$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(-x)=\cos x$ », la proposition B : « $\sin(-x)=-\sin x$ » et la proposition C : « $\cos(-x)+\cos x=2\cos x$ ».`,
    r`**Étape 1 — Calculer le cosinus.**
On a $\cos(-\pi)=\cos(\pi)$, par parité du cosinus. Or le point de paramètre $\pi$ sur le cercle unité est $(-1;0)$, donc $\cos(\pi)=-1$. Ainsi $\cos(-\pi)=-1$.

**Étape 2 — Calculer le sinus.**
On a $\sin(-\pi)=-\sin(\pi)$, par imparité du sinus. Comme l'ordonnée du point de paramètre $\pi$ est nulle, $\sin(\pi)=0$, donc $\sin(-\pi)=0$.

**Étape 3 — Additionner les deux valeurs.**
On obtient $\cos(-\pi)+\sin(-\pi)=-1+0=-1$. Le résultat est négatif car seul le terme en cosinus subsiste.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la parité du cosinus.**
Pour tout réel $x$, $\cos(-x)=\cos x$. Ici $\cos x=\frac35$, donc $\cos(-x)=\frac35$. La valeur du cosinus est inchangée lorsqu'on remplace l'angle par son opposé.

**Étape 2 — Multiplier par 5.**
On obtient $5\cos(-x)=5\times\frac35=3$. On aurait trouvé le même résultat en écrivant directement $5\cos(-x)=5\cos x$.

**Étape 3 — Conclure.**
La valeur est $3$. Le signe de l'angle ne modifie pas le cosinus.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer l'imparité du sinus.**
Pour tout réel $x$, on a $\sin(-x)=-\sin x$. Ici $\sin x=\frac45$, donc $\sin(-x)=-\frac45$.

**Étape 2 — Écarter les autres propositions.**
Les nombres $\frac45$ et $\frac35$ sont positifs et ne peuvent pas être le sinus d'un angle opposé à un angle de sinus positif. La valeur $-\frac35$ ne correspond pas à la donnée.

**Étape 3 — Conclure.**
La valeur exacte est $-\frac45$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac45$ ».`,
    r`**Étape 1 — Remplacer chaque terme.**
Le cosinus est pair : $\cos(-x)=\cos x$. Le sinus est impair : $\sin(-x)=-\sin x$. Ces deux règles s'appliquent à tout réel $x$.

**Étape 2 — Additionner les termes transformés.**
On obtient $\cos(-x)+\sin(-x)=\cos x+(-\sin x)=\cos x-\sin x$. Le signe ne change que devant le sinus, qui est impair.

**Étape 3 — Conclure.**
L'égalité demandée est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\cos(-x)+\sin(-x)=\cos x-\sin x$.`,
    r`**Étape 1 — Utiliser l'imparité du sinus.**
On a $\sin\left(-\frac{\pi}{6}\right)=-\sin\left(\frac{\pi}{6}\right)$. Or la valeur remarquable donne $\sin\left(\frac{\pi}{6}\right)=\frac12$, donc $\sin\left(-\frac{\pi}{6}\right)=-\frac12$.

**Étape 2 — Multiplier par 6.**
On obtient $6\sin\left(-\frac{\pi}{6}\right)+3=6\times\left(-\frac12\right)+3=-3+3$.

**Étape 3 — Calculer le résultat.**
La somme vaut $0$. Les deux termes s'annulent exactement, ce qui confirme le calcul.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier la parité de f.**
La fonction $f(x)=\cos x$ vérifie $f(-x)=\cos(-x)=\cos x=f(x)$. Elle est donc paire.

**Étape 2 — Identifier la parité de g.**
La fonction $g(x)=\sin x$ vérifie $g(-x)=\sin(-x)=-\sin x=-g(x)$. Elle est donc impaire.

**Étape 3 — Conclure.**
On a donc $f$ paire et $g$ impaire, ce qui correspond à la proposition C. Les autres propositions échangent les parités ou déclarent les deux fonctions impaires.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est paire et $g$ est impaire. ».`,
    r`**Étape 1 — Simplifier les termes en cosinus.**
Le cosinus est pair, donc $\cos(-x)=\cos x$. Ainsi $\cos(-x)-\cos x=\cos x-\cos x=0$.

**Étape 2 — Simplifier le terme en sinus.**
Le sinus est impair, donc $\sin(-x)=-\sin x$. L'expression devient $4\sin(-x)=-4\sin x$.

**Étape 3 — Remplacer la valeur connue.**
On sait que $\sin x=\frac14$. Donc l'expression vaut $-4\times\frac14=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Valider A et B.**
A est vraie : le cosinus est pair, donc $\cos(-x)=\cos x$ pour tout réel $x$. B est vraie : le sinus est impair, donc $\sin(-x)=-\sin x$ pour tout réel $x$.

**Étape 2 — Réfuter C.**
Si $\cos x=\frac12$, la parité donne $\cos(-x)=\cos x=\frac12$, et non $-\frac12$. C est fausse.

**Étape 3 — Valider D.**
Si $\sin x=-\frac13$, l'imparité donne $\sin(-x)=-\sin x=-\left(-\frac13\right)=\frac13$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(-x)=\cos x$ pour tout réel $x$. », la proposition B : « $\sin(-x)=-\sin x$ pour tout réel $x$. » et la proposition D : « Si $\sin x=-\frac13$, alors $\sin(-x)=\frac13$. ».`,
    r`**Étape 1 — Rappeler la caractérisation graphique.**
La courbe d'une fonction impaire est symétrique par rapport à l'origine du repère : si un point $(x;y)$ appartient à la courbe, alors $(-x;-y)$ aussi.

**Étape 2 — Vérifier pour la fonction sinus.**
La fonction $x\mapsto \sin x$ est impaire car, pour tout réel $x$, $\sin(-x)=-\sin x$. Ainsi le point de coordonnées $(-x;-\sin x)$ appartient bien à la courbe.

**Étape 3 — Conclure.**
La courbe de la fonction sinus est bien symétrique par rapport à l'origine.

> **Conclusion.** La réponse est « vrai » : la courbe de la fonction $x\mapsto \sin x$ est symétrique par rapport à l'origine du repère.`,
    r`**Étape 1 — Calculer le premier terme.**
Le sinus est impair : $\sin\left(-\frac{\pi}{6}\right)=-\sin\left(\frac{\pi}{6}\right)=-\frac12$.

**Étape 2 — Calculer le second terme.**
Le cosinus est pair : $\cos\left(-\frac{\pi}{3}\right)=\cos\left(\frac{\pi}{3}\right)=\frac12$.

**Étape 3 — Additionner.**
On obtient $\sin\left(-\frac{\pi}{6}\right)+\cos\left(-\frac{\pi}{3}\right)=-\frac12+\frac12=0$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Simplifier les cosinus.**
Le cosinus est pair, donc $\cos(-x)=\cos x$. Ainsi $\cos(-x)-\cos x=\cos x-\cos x=0$. L'expression entre parenthèses se réduit à $\sin(-x)$.

**Étape 2 — Utiliser l'imparité du sinus.**
On a $\sin(-x)=-\sin x$. L'expression vaut donc $5\sin(-x)=-5\sin x$.

**Étape 3 — Remplacer la valeur connue.**
On sait que $\sin x=-\frac35$. D'où $-5\times\left(-\frac35\right)=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "1re-trigonometrie-p2-s3": [
    r`**Étape 1 — Écrire l'angle comme supplémentaire.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$. La propriété de symétrie par rapport à l'axe des ordonnées donne $\cos(\pi-x)=-\cos x$ pour tout réel $x$.

**Étape 2 — Calculer le cosinus.**
Ainsi $\cos\left(\frac{2\pi}{3}\right)=-\cos\left(\frac{\pi}{3}\right)$. Comme $\cos\left(\frac{\pi}{3}\right)=\frac12$, on obtient $\cos\left(\frac{2\pi}{3}\right)=-\frac12$.

**Étape 3 — Multiplier par 2.**
On a $2\cos\left(\frac{2\pi}{3}\right)=2\times\left(-\frac12\right)=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Interpréter la symétrie.**
Les points $M(x)$ et $M(\pi-x)$ du cercle unité sont symétriques par rapport à l'axe des ordonnées. Leurs ordonnées sont égales et leurs abscisses sont opposées.

**Étape 2 — Traduire en formules.**
L'abscisse est le cosinus : $\cos(\pi-x)=-\cos x$. L'ordonnée est le sinus : $\sin(\pi-x)=\sin x$. Seul le cosinus change de signe.

**Étape 3 — Choisir la proposition.**
La proposition A reproduit exactement ces deux égalités. Les autres inversent les signes ou échangent cosinus et sinus.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$ ».`,
    r`**Étape 1 — Rappeler la symétrie.**
Les points $M(x)$ et $M(\pi-x)$ sont symétriques par rapport à l'axe des ordonnées. Ils ont donc la même ordonnée.

**Étape 2 — Traduire pour le sinus.**
L'ordonnée de $M(x)$ est $\sin x$ et celle de $M(\pi-x)$ est $\sin(\pi-x)$. L'égalité des ordonnées donne $\sin(\pi-x)=\sin x$ pour tout réel $x$.

**Étape 3 — Conclure.**
L'affirmation est vraie : le sinus ne change pas de signe pour deux angles supplémentaires.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\sin(\pi-x)=\sin x$.`,
    r`**Étape 1 — Valider A et B.**
La symétrie par rapport à l'axe des ordonnées donne $\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$. Les affirmations A et B sont donc vraies.

**Étape 2 — Réfuter C et D.**
C est fausse car le cosinus change de signe, et non le sinus. D est fausse car le sinus garde le même signe : par exemple, $\sin\left(\frac{5\pi}{6}\right)=\sin\left(\frac{\pi}{6}\right)=\frac12$.

**Étape 3 — Conclure.**
Les affirmations A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(\pi-x)=-\cos x$. » et la proposition B : « $\sin(\pi-x)=\sin x$. ».`,
    r`**Étape 1 — Reconnaître un angle supplémentaire.**
On a $\frac{5\pi}{6}=\pi-\frac{\pi}{6}$. La propriété $\sin(\pi-x)=\sin x$ donne donc $\sin\left(\frac{5\pi}{6}\right)=\sin\left(\frac{\pi}{6}\right)$.

**Étape 2 — Calculer la valeur.**
La valeur remarquable est $\sin\left(\frac{\pi}{6}\right)=\frac12$. Par conséquent $\sin\left(\frac{5\pi}{6}\right)=\frac12$, qui est positif.

**Étape 3 — Écarter les autres propositions.**
Les valeurs négatives ne conviennent pas, et $\frac{\sqrt3}{2}$ est la valeur de $\cos\left(\frac{\pi}{6}\right)$, pas celle du sinus. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac12$ ».`,
    r`**Étape 1 — Utiliser la symétrie.**
Comme $\frac{5\pi}{6}=\pi-\frac{\pi}{6}$, on a $\sin\left(\frac{5\pi}{6}\right)=\sin\left(\frac{\pi}{6}\right)$.

**Étape 2 — Remplacer par la valeur exacte.**
On sait que $\sin\left(\frac{\pi}{6}\right)=\frac12$, donc $\sin\left(\frac{5\pi}{6}\right)=\frac12$.

**Étape 3 — Multiplier par 4.**
On obtient $4\sin\left(\frac{5\pi}{6}\right)=4\times\frac12=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la formule du cosinus.**
Pour tout réel $x$, la symétrie par rapport à l'axe des ordonnées donne $\cos(\pi-x)=-\cos x$.

**Étape 2 — Additionner avec cos x.**
On a donc $\cos(\pi-x)+\cos x=-\cos x+\cos x=0$. Les deux termes sont opposés, quelle que soit la valeur de $\cos x$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\cos(\pi-x)+\cos x=0$.`,
    r`**Étape 1 — Écrire l'angle comme supplémentaire.**
On a $\frac{3\pi}{4}=\pi-\frac{\pi}{4}$. La propriété $\cos(\pi-x)=-\cos x$ donne $\cos\left(\frac{3\pi}{4}\right)=-\cos\left(\frac{\pi}{4}\right)$.

**Étape 2 — Calculer la valeur.**
La valeur remarquable est $\cos\left(\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$. On obtient donc $\cos\left(\frac{3\pi}{4}\right)=-\frac{\sqrt2}{2}$.

**Étape 3 — Écarter les autres propositions.**
La valeur $\frac{\sqrt2}{2}$ correspond à $\cos\left(\frac{\pi}{4}\right)$, et $\pm\frac12$ à des cosinus de $\frac{\pi}{3}$ ou $\frac{2\pi}{3}$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{\sqrt2}{2}$ ».`,
    r`**Étape 1 — Valider A et B.**
La symétrie par rapport à l'axe des ordonnées donne $\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$. Les égalités A et B sont vraies.

**Étape 2 — Valider C et réfuter D.**
En utilisant A, on obtient $\cos(\pi-x)+\cos x=-\cos x+\cos x=0$ : C est vraie. En utilisant B, on obtient $\sin(\pi-x)+\sin x=\sin x+\sin x=2\sin x$, qui n'est pas toujours nul : D est fausse.

**Étape 3 — Conclure.**
Les égalités A, B et C sont vraies pour tout réel $x$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(\pi-x)=-\cos x$ », la proposition B : « $\sin(\pi-x)=\sin x$ » et la proposition C : « $\cos(\pi-x)+\cos x=0$ ».`,
    r`**Étape 1 — Calculer le sinus.**
On a $\frac{5\pi}{6}=\pi-\frac{\pi}{6}$, donc $\sin\left(\frac{5\pi}{6}\right)=\sin\left(\frac{\pi}{6}\right)=\frac12$.

**Étape 2 — Calculer le cosinus.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$, donc $\cos\left(\frac{2\pi}{3}\right)=-\cos\left(\frac{\pi}{3}\right)=-\frac12$.

**Étape 3 — Additionner.**
On obtient $\sin\left(\frac{5\pi}{6}\right)+\cos\left(\frac{2\pi}{3}\right)=\frac12-\frac12=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la propriété du sinus.**
Pour tout réel $x$, on a $\sin(\pi-x)=\sin x$. Le sinus ne change donc pas lorsqu'on passe à l'angle supplémentaire.

**Étape 2 — Remplacer la valeur connue.**
Ici $\sin x=\frac35$, donc $\sin(\pi-x)=\frac35$. On peut vérifier que le résultat est positif, ce qui est cohérent avec un angle supplémentaire dont le sinus garde le signe.

**Étape 3 — Multiplier par 5.**
On obtient $5\sin(\pi-x)=5\times\frac35=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la formule.**
La symétrie par rapport à l'axe des ordonnées donne $\cos(\pi-x)=-\cos x$ pour tout réel $x$. Le cosinus change donc de signe.

**Étape 2 — Remplacer la valeur connue.**
On sait que $\cos x=\frac45$. Ainsi $\cos(\pi-x)=-\frac45$. Les valeurs $\pm\frac35$ seraient des sinus et non des cosinus.

**Étape 3 — Conclure.**
Le résultat est négatif, ce qui correspond à un angle supplémentaire de $\frac45$ : la proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac45$ ».`,
    r`**Étape 1 — Utiliser la propriété du sinus.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$. La propriété $\sin(\pi-x)=\sin x$ donne donc $\sin\left(\frac{2\pi}{3}\right)=\sin\left(\frac{\pi}{3}\right)$.

**Étape 2 — Calculer la valeur.**
On sait que $\sin\left(\frac{\pi}{3}\right)=\frac{\sqrt3}{2}$, qui est positif. Ainsi $\sin\left(\frac{2\pi}{3}\right)=\frac{\sqrt3}{2}$.

**Étape 3 — Conclure.**
L'affirmation proposait $-\frac{\sqrt3}{2}$ : le signe est incorrect. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux » : $\sin\left(\frac{2\pi}{3}\right)=\frac{\sqrt3}{2}$, et non $-\frac{\sqrt3}{2}$.`,
    r`**Étape 1 — Calculer le premier terme.**
On a $\sin\left(\frac{5\pi}{6}\right)=\sin\left(\frac{\pi}{6}\right)=\frac12$, donc $2\sin\left(\frac{5\pi}{6}\right)=2\times\frac12=1$.

**Étape 2 — Calculer le second terme.**
On a $\cos\left(\frac{2\pi}{3}\right)=-\cos\left(\frac{\pi}{3}\right)=-\frac12$, donc $4\cos\left(\frac{2\pi}{3}\right)=4\times\left(-\frac12\right)=-2$.

**Étape 3 — Additionner.**
L'expression vaut $1-2=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour tout réel $x$, la symétrie par rapport à l'axe des ordonnées donne $\cos(\pi-x)=-\cos x$.

**Étape 2 — Simplifier la somme.**
En remplaçant, $\cos(\pi-x)+\cos x=-\cos x+\cos x=0$.

**Étape 3 — Écarter les autres propositions.**
On ne peut obtenir ni $2\cos x$, ni $-2\cos x$, ni $2\sin x$ : les deux termes en cosinus s'annulent exactement. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Utiliser la formule du cosinus.**
Pour tout réel $x$, on a $\cos(\pi-x)=-\cos x$. L'angle supplémentaire change le signe du cosinus.

**Étape 2 — Remplacer la valeur connue.**
Ici $\cos x=\frac14$, donc $\cos(\pi-x)=-\frac14$. On peut vérifier que cette valeur est bien comprise entre $-1$ et $1$.

**Étape 3 — Multiplier par 4.**
On obtient $4\cos(\pi-x)=4\times\left(-\frac14\right)=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Valider A.**
Avec $\sin x=\frac34$, la propriété $\sin(\pi-x)=\sin x$ donne $\sin(\pi-x)=\frac34$. A est vraie.

**Étape 2 — Réfuter B et valider C.**
B est fausse : la formule est $\cos(\pi-x)=-\cos x$, et non $\cos x$. C est vraie : c'est la propriété générale $\sin(\pi-x)=\sin x$.

**Étape 3 — Valider D.**
D est vraie : $\cos(\pi-x)+\cos x=-\cos x+\cos x=0$, pour tout réel $x$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin(\pi-x)=\frac34$. », la proposition C : « $\sin(\pi-x)=\sin x$. » et la proposition D : « $\cos(\pi-x)+\cos x=0$. ».`,
    r`**Étape 1 — Se rappeler la symétrie des points.**
Les points $M(x)$ et $M(\pi-x)$ sont symétriques par rapport à l'axe des ordonnées. Leurs abscisses sont opposées et leurs ordonnées sont égales.

**Étape 2 — Traduire en formules.**
L'abscisse est le cosinus et l'ordonnée est le sinus. On obtient donc $\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$ pour tout réel $x$.

**Étape 3 — Conclure.**
Les deux égalités proposées sont correctes : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$.`,
    r`**Étape 1 — Calculer le cosinus.**
On a $\frac{3\pi}{4}=\pi-\frac{\pi}{4}$. Donc $\cos\left(\frac{3\pi}{4}\right)=-\cos\left(\frac{\pi}{4}\right)=-\frac{\sqrt2}{2}$.

**Étape 2 — Calculer le sinus.**
Le sinus ne change pas pour l'angle supplémentaire : $\sin\left(\frac{3\pi}{4}\right)=\sin\left(\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$.

**Étape 3 — Additionner.**
On obtient $\cos\left(\frac{3\pi}{4}\right)+\sin\left(\frac{3\pi}{4}\right)=-\frac{\sqrt2}{2}+\frac{\sqrt2}{2}=0$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Simplifier le sinus.**
La propriété du sinus supplémentaire donne $\sin(\pi-x)=\sin x$. Avec $\sin x=-\frac25$, on obtient $5\sin(\pi-x)=5\sin x=-2$.

**Étape 2 — Simplifier les cosinus.**
La propriété du cosinus donne $\cos(\pi-x)=-\cos x$. Ainsi $\cos(\pi-x)+\cos x=-\cos x+\cos x=0$. Le second terme de l'expression s'annule.

**Étape 3 — Additionner les contributions.**
L'expression vaut $-2+3\times 0=-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
  ],
  "1re-trigonometrie-p2-s4": [
    r`**Étape 1 — Appliquer la formule du demi-tour.**
Pour tout réel $x$, le point $M(x+\pi)$ est diamétralement opposé à $M(x)$. Son abscisse est donc l'opposée de celle de $M(x)$ : $\cos(x+\pi)=-\cos x$.

**Étape 2 — Remplacer la valeur connue.**
On sait que $\cos x=\frac35$. Ainsi $\cos(x+\pi)=-\frac35$. On vérifie que cette valeur reste comprise entre $-1$ et $1$.

**Étape 3 — Multiplier par 5.**
On obtient $5\cos(x+\pi)=5\times\left(-\frac35\right)=-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Interpréter le demi-tour.**
Les points $M(x)$ et $M(x+\pi)$ sont diamétralement opposés sur le cercle unité. Ils ont donc des abscisses opposées et des ordonnées opposées.

**Étape 2 — Traduire en formules.**
L'abscisse est le cosinus et l'ordonnée est le sinus. On obtient $\cos(x+\pi)=-\cos x$ et $\sin(x+\pi)=-\sin x$.

**Étape 3 — Choisir la proposition.**
Seule la proposition C associe les deux termes négatifs : $\cos(x+\pi)=-\cos x$ et $\sin(x+\pi)=-\sin x$. Les autres propositions conservent au moins un signe ou échangent les fonctions.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos(x+\pi)=-\cos x$ et $\sin(x+\pi)=-\sin x$ ».`,
    r`**Étape 1 — Écrire la formule du cosinus.**
Le demi-tour transforme le cosinus en son opposé : pour tout réel $x$, $\cos(x+\pi)=-\cos x$.

**Étape 2 — Ajouter cos x.**
En remplaçant dans la somme, on obtient $\cos(x+\pi)+\cos x=-\cos x+\cos x=0$. Les deux termes sont exactement opposés.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $x$, par exemple avec $x=0$ : $\cos(\pi)+\cos 0=-1+1=0$.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\cos(x+\pi)+\cos x=0$.`,
    r`**Étape 1 — Valider A et B.**
Le point $M(x+\pi)$ est le symétrique de $M(x)$ par rapport à l'origine du repère. Son abscisse vaut $-\cos x$ et son ordonnée vaut $-\sin x$. Les affirmations A et B sont vraies.

**Étape 2 — Réfuter C et D.**
Les égalités $\cos(x+\pi)=\cos x$ et $\sin(x+\pi)=\sin x$ sont fausses : elles décrivent une période $\pi$, alors que le cosinus et le sinus reviennent seulement à eux-mêmes après $2\pi$. Par exemple, avec $x=0$, $\cos\pi=-1\neq 1$ et $\sin\pi=0=\sin 0$ mais $\sin\left(\frac{\pi}{2}+\pi\right)=-1\neq 1$.

**Étape 3 — Conclure.**
Les affirmations A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(x+\pi)=-\cos x$. » et la proposition B : « $\sin(x+\pi)=-\sin x$. ».`,
    r`**Étape 1 — Utiliser l'effet du demi-tour sur le sinus.**
Pour tout réel $x$, on a $\sin(x+\pi)=-\sin x$. L'ordonnée du point diamétralement opposé est l'opposée de l'ordonnée initiale.

**Étape 2 — Remplacer la valeur connue.**
On sait que $\sin x=\frac25$. Donc $\sin(x+\pi)=-\frac25$.

**Étape 3 — Multiplier par 5.**
On calcule $5\sin(x+\pi)=5\times\left(-\frac25\right)=-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Appliquer la formule.**
On a $\sin(x+\pi)=-\sin x$ pour tout réel $x$. En prenant $x=\frac{\pi}{6}$, on obtient $\sin\left(\frac{\pi}{6}+\pi\right)=-\sin\left(\frac{\pi}{6}\right)$.

**Étape 2 — Calculer la valeur exacte.**
La valeur remarquable est $\sin\left(\frac{\pi}{6}\right)=\frac12$. Donc $\sin\left(\frac{\pi}{6}+\pi\right)=-\frac12$.

**Étape 3 — Multiplier par 2.**
On obtient $2\sin\left(\frac{\pi}{6}+\pi\right)=2\times\left(-\frac12\right)=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser le décalage de pi.**
Pour tout réel $x$, on a $\sin(x+\pi)=-\sin x$. Avec $x=\frac{\pi}{3}$, cela donne $\sin\left(\frac{\pi}{3}+\pi\right)=-\sin\left(\frac{\pi}{3}\right)$.

**Étape 2 — Remplacer par la valeur remarquable.**
On sait que $\sin\left(\frac{\pi}{3}\right)=\frac{\sqrt3}{2}$. Par conséquent $\sin\left(\frac{\pi}{3}+\pi\right)=-\frac{\sqrt3}{2}$.

**Étape 3 — Conclure.**
L'égalité proposée dans l'énoncé est exacte : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $\sin\left(\frac{\pi}{3}+\pi\right)=-\frac{\sqrt3}{2}$.`,
    r`**Étape 1 — Décomposer l'angle.**
On a $\frac{7\pi}{6}=\frac{\pi}{6}+\pi$. La formule du demi-tour donne donc $\sin\left(\frac{7\pi}{6}\right)=-\sin\left(\frac{\pi}{6}\right)$.

**Étape 2 — Calculer la valeur.**
Comme $\sin\left(\frac{\pi}{6}\right)=\frac12$, on obtient $\sin\left(\frac{7\pi}{6}\right)=-\frac12$.

**Étape 3 — Choisir la proposition.**
Le point de paramètre $\frac{7\pi}{6}$ appartient au troisième quadrant, où le sinus est négatif. Cela élimine les propositions A et C, puis la valeur exacte est $-\frac12$ : la proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac12$ ».`,
    r`**Étape 1 — Valider A et B.**
Le cosinus et le sinus sont périodiques de période $2\pi$ : $\cos(x+2\pi)=\cos x$, donc A est vraie. Le demi-tour donne $\cos(x+\pi)=-\cos x$, donc B est vraie.

**Étape 2 — Réfuter C et valider D.**
Le demi-tour change aussi le signe du sinus : $\sin(x+\pi)=-\sin x$, et non $\sin x$. C est fausse. En revanche, $\sin(x+\pi)+\sin x=-\sin x+\sin x=0$, donc D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(x+2\pi)=\cos x$. », la proposition B : « $\cos(x+\pi)=-\cos x$. » et la proposition D : « $\sin(x+\pi)+\sin x=0$. ».`,
    r`**Étape 1 — Décomposer l'angle.**
On a $\frac{4\pi}{3}=\frac{\pi}{3}+\pi$. Ainsi $\cos\left(\frac{4\pi}{3}\right)=-\cos\left(\frac{\pi}{3}\right)$.

**Étape 2 — Calculer le cosinus.**
On sait que $\cos\left(\frac{\pi}{3}\right)=\frac12$. Donc $\cos\left(\frac{4\pi}{3}\right)=-\frac12$.

**Étape 3 — Multiplier par 2.**
On obtient $2\cos\left(\frac{4\pi}{3}\right)=2\times\left(-\frac12\right)=-1$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Faire apparaître un tour complet.**
On écrit $x+3\pi=(x+\pi)+2\pi$. Le tour complet ne modifie pas le cosinus, donc $\cos(x+3\pi)=\cos(x+\pi)$.

**Étape 2 — Appliquer le demi-tour.**
On sait que $\cos(x+\pi)=-\cos x$. Ainsi $\cos(x+3\pi)=-\cos x$.

**Étape 3 — Remplacer la valeur connue.**
Ici $\cos x=\frac23$, donc $\cos(x+3\pi)=-\frac23$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac23$ ».`,
    r`**Étape 1 — Simplifier le premier terme.**
Le cosinus est périodique de période $2\pi$ : ajouter un tour complet ne change pas sa valeur, donc $\cos(x+2\pi)=\cos x$. Ce premier terme reste donc inchangé.

**Étape 2 — Simplifier le second terme.**
Le décalage de $\pi$ correspond à un demi-tour sur le cercle trigonométrique. Il transforme le cosinus en son opposé : $\cos(x+\pi)=-\cos x$.

**Étape 3 — Additionner et vérifier.**
On obtient $\cos(x+2\pi)+\cos(x+\pi)=\cos x-\cos x=0$. L'égalité est vraie pour tout réel $x$. Par exemple, avec $x=\frac{\pi}{3}$, on trouve $\cos\left(\frac{7\pi}{3}\right)+\cos\left(\frac{4\pi}{3}\right)=\frac12-\frac12=0$.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\cos(x+2\pi)+\cos(x+\pi)=0$.`,
    r`**Étape 1 — Faire apparaître un tour complet.**
On a $x+3\pi=(x+\pi)+2\pi$, donc $\sin(x+3\pi)=\sin(x+\pi)$. Le tour complet ne modifie pas le sinus.

**Étape 2 — Appliquer le demi-tour.**
La relation $\sin(x+\pi)=-\sin x$ donne alors $\sin(x+3\pi)=-\sin x$.

**Étape 3 — Remplacer la valeur connue.**
On sait que $\sin x=-\frac14$. Donc $\sin(x+3\pi)=-\left(-\frac14\right)=\frac14$, puis $4\sin(x+3\pi)=4\times\frac14=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Valider A et C.**
Avec $\sin x=\frac35$, la formule $\sin(x+\pi)=-\sin x$ donne $\sin(x+\pi)=-\frac35$ : A est vraie. La relation $\cos(x+\pi)=-\cos x$ est vraie pour tout réel $x$ : C est vraie.

**Étape 2 — Réfuter B et D.**
Le décalage $x+2\pi$ est un tour complet, donc $\sin(x+2\pi)=\sin x=\frac35\neq-\frac35$ : B est fausse. De plus $x+3\pi$ équivaut à $x+\pi$ modulo $2\pi$, donc $\sin(x+3\pi)=-\frac35\neq\frac35$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin(x+\pi)=-\frac35$. » et la proposition C : « $\cos(x+\pi)=-\cos x$. ».`,
    r`**Étape 1 — Appliquer la formule du sinus.**
Pour tout réel $x$, on a $\sin(x+\pi)=-\sin x$. Avec $x=\frac{\pi}{6}$, on obtient $\sin\left(\frac{\pi}{6}+\pi\right)=-\sin\left(\frac{\pi}{6}\right)$.

**Étape 2 — Calculer la valeur.**
Comme $\sin\left(\frac{\pi}{6}\right)=\frac12$, on a $\sin\left(\frac{\pi}{6}+\pi\right)=-\frac12$.

**Étape 3 — Multiplier par 6.**
On obtient $6\sin\left(\frac{\pi}{6}+\pi\right)=6\times\left(-\frac12\right)=-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Retirer les tours complets.**
On a $x+5\pi=(x+\pi)+4\pi$. Or $4\pi$ correspond à deux tours complets, donc $\cos(x+5\pi)=\cos(x+\pi)$.

**Étape 2 — Appliquer le demi-tour.**
La relation $\cos(x+\pi)=-\cos x$ donne $\cos(x+5\pi)=-\cos x$.

**Étape 3 — Choisir la proposition.**
La proposition B correspond à cette simplification. Les autres propositions sont fausses, car le décalage de $5\pi$ équivaut à un demi-tour.

> **Conclusion.** La bonne réponse est la proposition B : « $-\cos x$ ».`,
    r`**Étape 1 — Simplifier le décalage.**
On a $x+3\pi=(x+\pi)+2\pi$. Le tour complet $2\pi$ ne modifie pas le sinus, donc $\sin(x+3\pi)=\sin(x+\pi)$.

**Étape 2 — Appliquer le demi-tour.**
Pour tout réel $x$, $\sin(x+\pi)=-\sin x$. On en déduit $\sin(x+3\pi)=-\sin x$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $x$. Par exemple, avec $x=\frac{\pi}{2}$, on obtient $\sin\left(\frac{7\pi}{2}\right)=-1=-\sin\left(\frac{\pi}{2}\right)$.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\sin(x+3\pi)=-\sin x$.`,
    r`**Étape 1 — Simplifier le décalage.**
On écrit $x+5\pi=(x+\pi)+4\pi$. Les deux tours complets ne modifient pas le cosinus, donc $\cos(x+5\pi)=\cos(x+\pi)$.

**Étape 2 — Appliquer le demi-tour.**
On a $\cos(x+\pi)=-\cos x$, donc $\cos(x+5\pi)=-\cos x$. Avec $\cos x=-\frac25$, cela donne $\cos(x+5\pi)=\frac25$.

**Étape 3 — Multiplier par 5.**
On obtient $5\cos(x+5\pi)=5\times\frac25=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la formule du demi-tour.**
Pour tout réel $x$, on a $\cos(x+\pi)=-\cos x$.

**Étape 2 — Additionner avec cos x.**
En remplaçant dans l'expression, on obtient $\cos(x+\pi)+\cos x=-\cos x+\cos x=0$.

**Étape 3 — Écarter les autres propositions.**
Les deux termes sont opposés et s'annulent, quelle que soit la valeur de $\cos x$. On n'obtient donc ni $2\cos x$, ni $-2\cos x$, ni $2\sin x$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Simplifier le cosinus décalé.**
On a $x+5\pi=(x+\pi)+4\pi$. Or $4\pi$ représente deux tours complets, qui ne modifient pas le cosinus. Donc $\cos(x+5\pi)=\cos(x+\pi)$, puis la formule du demi-tour donne $\cos(x+5\pi)=-\cos x$.

**Étape 2 — Remplacer la valeur connue.**
On sait que $\cos x=\frac14$. Le signe change sous l'effet du demi-tour, donc $\cos(x+5\pi)=-\frac14$. Cette valeur est bien comprise entre $-1$ et $1$.

**Étape 3 — Calculer l'expression.**
On obtient $8\cos(x+5\pi)+3=8\times\left(-\frac14\right)+3=-2+3=1$. L'expression finale est donc égale à $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "1re-trigonometrie-p2-s5": [
    r`**Étape 1 — Appliquer la rotation d'un quart de tour.**
Le point $M\left(x+\frac{\pi}{2}\right)$ s'obtient en faisant tourner $M(x)$ d'un quart de tour positif. Son abscisse est l'opposé de l'ordonnée initiale : $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$.

**Étape 2 — Remplacer la valeur connue.**
On sait que $\sin x=\frac35$. Ainsi $\cos\left(x+\frac{\pi}{2}\right)=-\frac35$.

**Étape 3 — Multiplier par 5.**
On obtient $5\cos\left(x+\frac{\pi}{2}\right)=5\times\left(-\frac35\right)=-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Interpréter la rotation.**
Le point $M\left(x+\frac{\pi}{2}\right)$ est l'image de $M(x)$ par un quart de tour positif. Dans le repère, les coordonnées $(X;Y)$ deviennent $(-Y;X)$.

**Étape 2 — Traduire en formules.**
L'abscisse initiale est $\cos x$ et l'ordonnée initiale est $\sin x$. Après rotation, l'abscisse vaut $-\sin x$ et l'ordonnée vaut $\cos x$. Donc $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ et $\sin\left(x+\frac{\pi}{2}\right)=\cos x$.

**Étape 3 — Choisir la proposition.**
La proposition C reproduit ces deux égalités. Les autres propositions se trompent sur au moins un signe ou recopient les coordonnées sans rotation.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ et $\sin\left(x+\frac{\pi}{2}\right)=\cos x$ ».`,
    r`**Étape 1 — Utiliser la formule du quart de tour.**
Pour tout réel $u$, on a $\cos\left(u+\frac{\pi}{2}\right)=-\sin u$. En prenant $u=-x$, on obtient $\cos\left(\frac{\pi}{2}-x\right)=-\sin(-x)$.

**Étape 2 — Utiliser l'imparité du sinus.**
Comme le sinus est impair, $\sin(-x)=-\sin x$. Ainsi $-\sin(-x)=\sin x$, et l'on retrouve $\cos\left(\frac{\pi}{2}-x\right)=\sin x$.

**Étape 3 — Vérifier sur un exemple.**
Avec $x=\frac{\pi}{6}$, on a $\cos\left(\frac{\pi}{3}\right)=\frac12$ et $\sin\left(\frac{\pi}{6}\right)=\frac12$. L'égalité proposée est donc vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\cos\left(\frac{\pi}{2}-x\right)=\sin x$.`,
    r`**Étape 1 — Valider A et B.**
La rotation d'un quart de tour positif transforme les coordonnées $(\cos x;\sin x)$ en $(-\sin x;\cos x)$. On a donc $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ et $\sin\left(x+\frac{\pi}{2}\right)=\cos x$ : A et B sont vraies.

**Étape 2 — Réfuter C et valider D.**
La formule des angles complémentaires donne $\cos\left(\frac{\pi}{2}-x\right)=\sin x$, et non $-\sin x$ : C est fausse. En revanche, $\sin\left(\frac{\pi}{2}-x\right)=\cos x$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$. », la proposition B : « $\sin\left(x+\frac{\pi}{2}\right)=\cos x$. » et la proposition D : « $\sin\left(\frac{\pi}{2}-x\right)=\cos x$. ».`,
    r`**Étape 1 — Appliquer la formule du sinus.**
Pour tout réel $x$, on a $\sin\left(x+\frac{\pi}{2}\right)=\cos x$. Avec $x=\frac{\pi}{3}$, cela donne $\sin\left(\frac{\pi}{2}+\frac{\pi}{3}\right)=\cos\left(\frac{\pi}{3}\right)$.

**Étape 2 — Calculer la valeur exacte.**
La valeur remarquable est $\cos\left(\frac{\pi}{3}\right)=\frac12$. Donc $\sin\left(\frac{\pi}{2}+\frac{\pi}{3}\right)=\frac12$.

**Étape 3 — Multiplier par 2.**
On obtient $2\sin\left(\frac{\pi}{2}+\frac{\pi}{3}\right)=2\times\frac12=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la formule du sinus.**
Le quart de tour positif transforme le sinus en cosinus : pour tout réel $x$, $\sin\left(x+\frac{\pi}{2}\right)=\cos x$.

**Étape 2 — Remplacer la valeur connue.**
On sait que $\cos x=\frac14$. Ainsi $\sin\left(x+\frac{\pi}{2}\right)=\frac14$.

**Étape 3 — Multiplier par 4.**
On obtient $4\sin\left(x+\frac{\pi}{2}\right)=4\times\frac14=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Relier sinus et cosinus.**
Pour tout réel $x$, la formule des angles complémentaires donne $\sin\left(\frac{\pi}{2}-x\right)=\cos x$. Elle s'obtient aussi en prenant $x$ remplacé par $-x$ dans la formule du quart de tour et en utilisant l'imparité du sinus.

**Étape 2 — Vérifier l'égalité.**
L'égalité proposée est exactement cette formule. Prenons par exemple $x=0$ : $\sin\left(\frac{\pi}{2}\right)=1$ et $\cos 0=1$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\sin\left(\frac{\pi}{2}-x\right)=\cos x$.`,
    r`**Étape 1 — Utiliser les angles complémentaires.**
On a $\frac{\pi}{2}-\frac{\pi}{6}=\frac{3\pi}{6}-\frac{\pi}{6}=\frac{2\pi}{6}=\frac{\pi}{3}$. Donc $\cos\left(\frac{\pi}{2}-\frac{\pi}{6}\right)=\cos\left(\frac{\pi}{3}\right)$.

**Étape 2 — Calculer la valeur.**
La valeur remarquable est $\cos\left(\frac{\pi}{3}\right)=\frac12$. On peut aussi écrire directement $\cos\left(\frac{\pi}{2}-\frac{\pi}{6}\right)=\sin\left(\frac{\pi}{6}\right)=\frac12$.

**Étape 3 — Choisir la proposition.**
La valeur obtenue est positive et inférieure à $\frac{\sqrt3}{2}$ : la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac12$ ».`,
    r`**Étape 1 — Valider A et B.**
Pour tout réel $x$, les formules des angles complémentaires donnent $\cos\left(\frac{\pi}{2}-x\right)=\sin x$ et $\sin\left(\frac{\pi}{2}-x\right)=\cos x$. Les affirmations A et B sont vraies.

**Étape 2 — Réfuter C.**
Le quart de tour positif donne $\sin\left(x+\frac{\pi}{2}\right)=\cos x$, et non $-\cos x$. C est fausse ; par exemple, avec $x=0$, $\sin\left(\frac{\pi}{2}\right)=1=\cos 0$.

**Étape 3 — Valider D.**
Comme $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$, on a $\cos\left(x+\frac{\pi}{2}\right)+\sin x=-\sin x+\sin x=0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\left(\frac{\pi}{2}-x\right)=\sin x$. », la proposition B : « $\sin\left(\frac{\pi}{2}-x\right)=\cos x$. » et la proposition D : « $\cos\left(x+\frac{\pi}{2}\right)+\sin x=0$. ».`,
    r`**Étape 1 — Appliquer la formule du cosinus.**
Pour tout réel $x$, on a $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$. Le quart de tour positif change le cosinus en sinus avec un signe moins.

**Étape 2 — Remplacer la valeur connue.**
Ici $\sin x=\frac25$, donc $\cos\left(x+\frac{\pi}{2}\right)=-\frac25$. Le résultat est bien compris entre $-1$ et $1$.

**Étape 3 — Choisir la proposition.**
Les valeurs $\frac25$, $\frac35$ et $-\frac35$ ne conviennent pas : la proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac25$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
On écrit $x+\frac{3\pi}{2}=\left(x+\frac{\pi}{2}\right)+\pi$. Un demi-tour supplémentaire transforme le sinus en son opposé, donc $\sin\left(x+\frac{3\pi}{2}\right)=-\sin\left(x+\frac{\pi}{2}\right)$.

**Étape 2 — Appliquer le quart de tour.**
On sait que $\sin\left(x+\frac{\pi}{2}\right)=\cos x$. En remplaçant, on obtient $\sin\left(x+\frac{3\pi}{2}\right)=-\cos x$.

**Étape 3 — Choisir la proposition.**
La proposition B correspond à ce résultat. Les autres propositions donnent le mauvais signe ou la mauvaise fonction.

> **Conclusion.** La bonne réponse est la proposition B : « $-\cos x$ ».`,
    r`**Étape 1 — Transformer le premier cosinus.**
Le quart de tour positif donne $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$.

**Étape 2 — Transformer le second cosinus.**
Les angles complémentaires donnent $\cos\left(\frac{\pi}{2}-x\right)=\sin x$.

**Étape 3 — Additionner.**
On obtient $\cos\left(x+\frac{\pi}{2}\right)+\cos\left(\frac{\pi}{2}-x\right)=-\sin x+\sin x=0$. Les deux termes sont exactement opposés, pour tout réel $x$.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\cos\left(x+\frac{\pi}{2}\right)+\cos\left(\frac{\pi}{2}-x\right)=0$.`,
    r`**Étape 1 — Utiliser la formule du sinus.**
Pour tout réel $x$, on a $\sin\left(x+\frac{\pi}{2}\right)=\cos x$. Le quart de tour positif échange sinus et cosinus, sans signe moins pour le sinus.

**Étape 2 — Remplacer la valeur connue.**
On sait que $\cos x=-\frac13$. Ainsi $\sin\left(x+\frac{\pi}{2}\right)=-\frac13$.

**Étape 3 — Multiplier par 3.**
On obtient $3\sin\left(x+\frac{\pi}{2}\right)=3\times\left(-\frac13\right)=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Valider A et C.**
Avec $\sin x=-\frac35$, la formule $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ donne $\cos\left(x+\frac{\pi}{2}\right)=\frac35$ : A est vraie. La formule des angles complémentaires donne $\cos\left(\frac{\pi}{2}-x\right)=\sin x=-\frac35$ : C est vraie.

**Étape 2 — Réfuter B et D.**
On sait que $\sin x=-\frac35$, donc $\cos^2 x=1-\frac{9}{25}=\frac{16}{25}$, d'où $\cos x=\frac45$ ou $\cos x=-\frac45$. Ainsi $\sin\left(x+\frac{\pi}{2}\right)=\cos x$ et $\sin\left(\frac{\pi}{2}-x\right)=\cos x$ valent $\pm\frac45$, et non $-\frac35$. B et D sont fausses.

**Étape 3 — Conclure.**
Les affirmations A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\left(x+\frac{\pi}{2}\right)=\frac35$. » et la proposition C : « $\cos\left(\frac{\pi}{2}-x\right)=-\frac35$. ».`,
    r`**Étape 1 — Utiliser les angles complémentaires.**
Pour tout réel $x$, on a $\cos\left(\frac{\pi}{2}-x\right)=\sin x$. En prenant $x=\frac{\pi}{6}$, on obtient $\cos\left(\frac{\pi}{2}-\frac{\pi}{6}\right)=\sin\left(\frac{\pi}{6}\right)$.

**Étape 2 — Calculer la valeur.**
La valeur remarquable est $\sin\left(\frac{\pi}{6}\right)=\frac12$. Donc $\cos\left(\frac{\pi}{2}-\frac{\pi}{6}\right)=\frac12$.

**Étape 3 — Multiplier par 6.**
On obtient $6\cos\left(\frac{\pi}{2}-\frac{\pi}{6}\right)=6\times\frac12=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Retirer les tours complets.**
On a $x+\frac{5\pi}{2}=\left(x+\frac{\pi}{2}\right)+2\pi$. Ajouter $2\pi$ ne modifie pas le cosinus, donc $\cos\left(x+\frac{5\pi}{2}\right)=\cos\left(x+\frac{\pi}{2}\right)$.

**Étape 2 — Appliquer le quart de tour.**
La rotation d'un quart de tour positif donne $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$. Ainsi $\cos\left(x+\frac{5\pi}{2}\right)=-\sin x$.

**Étape 3 — Choisir la proposition.**
La proposition C correspond à cette expression. Les autres propositions oublient le signe moins ou choisissent la mauvaise fonction.

> **Conclusion.** La bonne réponse est la proposition C : « $-\sin x$ ».`,
    r`**Étape 1 — Simplifier le cosinus.**
On a $x+\frac{5\pi}{2}=\left(x+\frac{\pi}{2}\right)+2\pi$. Le tour complet ne modifie pas le cosinus, donc $\cos\left(x+\frac{5\pi}{2}\right)=\cos\left(x+\frac{\pi}{2}\right)$.

**Étape 2 — Appliquer la formule du quart de tour.**
On sait que $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$. Par conséquent $\cos\left(x+\frac{5\pi}{2}\right)=-\sin x$.

**Étape 3 — Conclure.**
L'énoncé affirme que ce cosinus vaut $\sin x$, ce qui est faux : il vaut son opposé. Par exemple, avec $x=\frac{\pi}{2}$, $\cos(3\pi)=-1$ alors que $\sin\left(\frac{\pi}{2}\right)=1$.

> **Conclusion.** La réponse est « faux » : pour tout réel $x$, $\cos\left(x+\frac{5\pi}{2}\right)=-\sin x$, et non $\sin x$.`,
    r`**Étape 1 — Simplifier le décalage.**
On écrit $x+\frac{5\pi}{2}=\left(x+\frac{\pi}{2}\right)+2\pi$. Le cosinus est périodique de période $2\pi$, donc $\cos\left(x+\frac{5\pi}{2}\right)=\cos\left(x+\frac{\pi}{2}\right)$.

**Étape 2 — Appliquer le quart de tour.**
La formule $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ donne $\cos\left(x+\frac{5\pi}{2}\right)=-\sin x$. Ici $\sin x=\frac23$, donc cette valeur vaut $-\frac23$.

**Étape 3 — Calculer l'expression.**
On obtient $6\cos\left(x+\frac{5\pi}{2}\right)+1=6\times\left(-\frac23\right)+1=-4+1=-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Utiliser la formule du cosinus.**
Pour tout réel $x$, le quart de tour positif donne $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$.

**Étape 2 — Additionner avec sin x.**
En remplaçant dans l'expression, on obtient $\cos\left(x+\frac{\pi}{2}\right)+\sin x=-\sin x+\sin x=0$.

**Étape 3 — Écarter les autres propositions.**
Les deux termes sont opposés et s'annulent pour tout réel $x$. On n'obtient donc ni $2\sin x$, ni $-2\sin x$, ni $2\cos x$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Transformer le premier cosinus.**
On écrit $x+\frac{3\pi}{2}=\left(x+\frac{\pi}{2}\right)+\pi$. Le demi-tour change le signe du cosinus, donc $\cos\left(x+\frac{3\pi}{2}\right)=-\cos\left(x+\frac{\pi}{2}\right)$. Or $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$, d'où $\cos\left(x+\frac{3\pi}{2}\right)=\sin x$.

**Étape 2 — Transformer le second cosinus.**
Le quart de tour positif donne directement $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$.

**Étape 3 — Remplacer la valeur connue.**
L'expression devient $9\sin x+6(-\sin x)=3\sin x$. Avec $\sin x=\frac13$, on obtient $9\times\frac13+6\times\left(-\frac13\right)=3-2=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "1re-trigonometrie-p3-s0": [
    r`**Étape 1 — Rappeler la valeur de référence.**
Dans le premier quadrant, pour $x=\frac{\pi}{3}$, le cosinus vaut $\frac{1}{2}$ et le sinus vaut $\frac{\sqrt{3}}{2}$. On a donc $\cos\frac{\pi}{3}=\frac{1}{2}$.

**Étape 2 — Éliminer les autres propositions.**
La valeur $\frac{\sqrt{3}}{2}$ est celle de $\sin\frac{\pi}{3}$ : B est fausse. La valeur $\frac{\sqrt{2}}{2}$ est celle de $\cos\frac{\pi}{4}$ : C est fausse. La valeur $1$ est celle de $\cos 0$ : D est fausse.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{2}$ ».`,
    r`**Étape 1 — Retrouver la valeur par le triangle.**
L'angle $\frac{\pi}{6}$ provient du triangle équilatéral coupé en deux par une hauteur. Dans le triangle rectangle obtenu, le côté opposé à l'angle de $\frac{\pi}{6}$ est la moitié de l'hypoténuse, donc $\sin\frac{\pi}{6}=\frac{1}{2}$.

**Étape 2 — Écrire la valeur demandée.**
La valeur exacte est $\frac{1}{2}$, qui s'écrit aussi $0{,}5$ en décimal exact.

**Étape 3 — Vérifier.**
Sur $[0\,;\frac{\pi}{2}]$, le sinus croît de $0$ à $1$ : la valeur $0{,}5$ est bien comprise entre $0$ et $1$, ce qui est cohérent.

> **Conclusion.** $\sin\frac{\pi}{6}=\frac{1}{2}=\boxed{0.5}$.`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
À l'angle $\frac{\pi}{2}$, le point du cercle trigonométrique est le point de coordonnées $(0\,;1)$.

**Étape 2 — Lire le sinus.**
Le sinus d'un angle est l'ordonnée du point correspondant sur le cercle. Ici l'ordonnée vaut $1$, donc $\sin\frac{\pi}{2}=1$.

**Étape 3 — Conclure.**
Remarquons que le cosinus, qui est l'abscisse, vaut $0$ pour ce même angle. La valeur demandée est donc $1$.

> **Conclusion.** $\sin\frac{\pi}{2}$ vaut « 1 ».`,
    r`**Étape 1 — Justifier A et B.**
Dans le premier quadrant, le cosinus décroît de $1$ à $0$ quand $x$ va de $0$ à $\frac{\pi}{2}$ : A est vraie. Le sinus, lui, croît de $0$ à $1$ sur ce même intervalle : B est vraie.

**Étape 2 — Réfuter C.**
Prenons $x=\frac{\pi}{3}$ : $\cos\frac{\pi}{3}=\frac{1}{2}$ et $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}\approx 0{,}87$. On a donc $\cos\frac{\pi}{3}<\sin\frac{\pi}{3}$, ce qui contredit l'inégalité $\cos x\ge\sin x$. C est fausse.

**Étape 3 — Justifier D et conclure.**
On a $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$ : D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Sur $[0\,;\frac{\pi}{2}]$, le cosinus décroît de $1$ à $0$. », B : « Sur $[0\,;\frac{\pi}{2}]$, le sinus croît de $0$ à $1$. » et D : « $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. ».`,
    r`**Étape 1 — Rappeler la valeur de référence.**
Pour l'angle $\frac{\pi}{3}$, issu du triangle équilatéral coupé en deux, le côté opposé mesure $\frac{\sqrt{3}}{2}$ fois l'hypoténuse. Ainsi $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$.

**Étape 2 — Éliminer les autres propositions.**
La valeur $\frac{1}{2}$ est celle de $\sin\frac{\pi}{6}$ et de $\cos\frac{\pi}{3}$ : A est fausse. La valeur $\frac{\sqrt{2}}{2}$ est celle de $\sin\frac{\pi}{4}$ : C est fausse. La valeur $1$ est celle de $\sin\frac{\pi}{2}$ : D est fausse.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sqrt{3}}{2}$ ».`,
    r`**Étape 1 — Calculer chaque terme.**
Sur le cercle trigonométrique, l'angle $\pi$ correspond au point $(-1\,;0)$, donc $\cos\pi=-1$. L'angle $\frac{3\pi}{2}$ correspond au point $(0\,;-1)$, donc $\sin\frac{3\pi}{2}=-1$.

**Étape 2 — Additionner.**
On obtient
$$\cos\pi+\sin\frac{3\pi}{2}=(-1)+(-1)=-2.$$

**Étape 3 — Vérifier.**
Les deux termes sont négatifs, la somme est donc bien négative et égale à $-2$.

> **Conclusion.** $\cos\pi+\sin\frac{3\pi}{2}=\boxed{-2}$.`,
    r`**Étape 1 — Remplacer chaque valeur remarquable.**
On sait que $\sin\frac{\pi}{6}=\frac{1}{2}$ et que $\cos\frac{\pi}{3}=\frac{1}{2}$. Ainsi,
$$2\sin\frac{\pi}{6}+\cos\frac{\pi}{3}=2\times\frac{1}{2}+\frac{1}{2}.$$

**Étape 2 — Effectuer le calcul.**
On a $2\times\frac{1}{2}=1$, puis
$$1+\frac{1}{2}=\frac{3}{2}=1{,}5.$$

**Étape 3 — Vérifier.**
Le résultat $\frac{3}{2}$ est cohérent : la somme de deux termes positifs inférieurs ou égaux à $\frac{1}{2}$ pour le second et à $1$ pour le premier.

> **Conclusion.** $2\sin\frac{\pi}{6}+\cos\frac{\pi}{3}=\boxed{1.5}$.`,
    r`**Étape 1 — Utiliser le quadrillage du premier quadrant.**
Sur l'intervalle $[0\,;\frac{\pi}{2}]$, le cosinus décroît de $1$ à $0$. On peut le vérifier sur les valeurs remarquables :
$$\cos 0=1,\quad \cos\frac{\pi}{6}=\frac{\sqrt{3}}{2},\quad \cos\frac{\pi}{4}=\frac{\sqrt{2}}{2},\quad \cos\frac{\pi}{3}=\frac{1}{2},\quad \cos\frac{\pi}{2}=0.$$

**Étape 2 — Lire le sens de variation.**
Ces valeurs sont de plus en plus petites quand l'angle augmente : $1>\frac{\sqrt{3}}{2}>\frac{\sqrt{2}}{2}>\frac{1}{2}>0$. Le cosinus décroît donc sur $[0\,;\frac{\pi}{2}]$.

**Étape 3 — Conclure.**
La réponse attendue est « décroît ».

> **Conclusion.** Sur $[0\,;\frac{\pi}{2}]$, le cosinus « décroît ».`,
    r`**Étape 1 — Justifier A.**
On sait que $\cos\frac{\pi}{4}=\frac{\sqrt{2}}{2}$ et $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. Les deux nombres sont égaux : A est vraie.

**Étape 2 — Justifier B et C.**
On a $\cos\frac{\pi}{6}=\frac{\sqrt{3}}{2}$ et $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$, donc $\cos\frac{\pi}{6}=\sin\frac{\pi}{3}$ : B est vraie. De même $\cos\frac{\pi}{3}=\frac{1}{2}$ et $\sin\frac{\pi}{6}=\frac{1}{2}$, donc $\cos\frac{\pi}{3}=\sin\frac{\pi}{6}$ : C est vraie.

**Étape 3 — Réfuter D et conclure.**
Enfin $\cos\frac{\pi}{3}=\frac{1}{2}$ tandis que $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$ ; ces valeurs sont différentes, donc D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}$ », B : « $\cos\frac{\pi}{6}=\sin\frac{\pi}{3}$ » et C : « $\cos\frac{\pi}{3}=\sin\frac{\pi}{6}$ ».`,
    r`**Étape 1 — Calculer chaque nombre.**
On utilise les valeurs remarquables : $\sin\frac{\pi}{6}=\frac{1}{2}$, $\cos\frac{\pi}{3}=\frac{1}{2}$, $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$ et $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$.

**Étape 2 — Comparer les valeurs.**
On a $\frac{1}{2}=0{,}5$, puis $\frac{\sqrt{2}}{2}\approx 0{,}707$ et $\frac{\sqrt{3}}{2}\approx 0{,}866$. On sait aussi que $\frac{\sqrt{2}}{2}<\frac{\sqrt{3}}{2}$ car leurs carrés vérifient $\frac{1}{2}<\frac{3}{4}$.

**Étape 3 — Conclure.**
Le plus grand des quatre nombres est donc $\sin\frac{\pi}{3}$, qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin\frac{\pi}{3}$ ».`,
    r`**Étape 1 — Élever les deux nombres au carré.**
On a
$$\left(\frac{\sqrt{2}}{2}\right)^2=\frac{2}{4}=\frac{1}{2}=0{,}5 \qquad\text{et}\qquad \left(\frac{\sqrt{3}}{2}\right)^2=\frac{3}{4}=0{,}75.$$

**Étape 2 — Comparer les carrés.**
Comme $0{,}5<0{,}75$, on a $\left(\frac{\sqrt{2}}{2}\right)^2<\left(\frac{\sqrt{3}}{2}\right)^2$. Les deux nombres étant positifs, on en déduit $\frac{\sqrt{2}}{2}<\frac{\sqrt{3}}{2}$ : c'est exactement l'ordre $\frac{\sqrt{2}}{2}<\frac{\sqrt{3}}{2}$ du formulaire.

**Étape 3 — Répondre à la question.**
Le plus grand des deux nombres est $\frac{\sqrt{3}}{2}$, et son carré vaut $\frac{3}{4}=0{,}75$.

> **Conclusion.** Le carré du plus grand nombre vaut $\boxed{0.75}$.`,
    r`**Étape 1 — Retrouver les valeurs de $\frac{\pi}{3}$.**
Dans le triangle équilatéral coupé en deux, le côté adjacent à l'angle de $\frac{\pi}{3}$ mesure la moitié de l'hypoténuse, donc $\cos\frac{\pi}{3}=\frac{1}{2}$. Le côté opposé mesure $\frac{\sqrt{3}}{2}$ fois l'hypoténuse, donc $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$.

**Étape 2 — Éliminer les propositions fausses.**
A est fausse puisque l'affirmation de l'élève est incorrecte. B propose $\frac{\sqrt{2}}{2}$, qui est la valeur de $\sin\frac{\pi}{4}$ : fausse. D propose $1$, qui est la valeur de $\sin\frac{\pi}{2}$ : fausse. La proposition C donne la bonne valeur $\frac{\sqrt{3}}{2}$ et rappelle que $\frac{1}{2}$ est la valeur de $\sin\frac{\pi}{6}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « C'est faux : $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$ ; la valeur $\frac{1}{2}$ est celle de $\sin\frac{\pi}{6}$. ».`,
    r`**Étape 1 — Utiliser les valeurs remarquables de $\frac{\pi}{4}$.**
Pour l'angle $\frac{\pi}{4}$, issu du triangle rectangle isocèle, on a
$$\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2} \qquad\text{et}\qquad \cos\frac{\pi}{4}=\frac{\sqrt{2}}{2}.$$

**Étape 2 — Comparer.**
Les deux nombres sont exactement égaux : $\sin\frac{\pi}{4}=\cos\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. Sur $[0\,;\frac{\pi}{2}]$, le cosinus et le sinus se rejoignent précisément en $x=\frac{\pi}{4}$.

**Étape 3 — Conclure.**
La réponse demandée est « égal ».

> **Conclusion.** $\sin\frac{\pi}{4}$ est « égal » à $\cos\frac{\pi}{4}$.`,
    r`**Étape 1 — Justifier A et B.**
En coupant un triangle équilatéral par une hauteur, on obtient deux triangles rectangles ayant pour angles $\frac{\pi}{6}$, $\frac{\pi}{3}$ et $\frac{\pi}{2}$ : A est vraie. Un triangle rectangle isocèle a deux angles aigus égaux à $\frac{\pi}{4}$ : B est vraie.

**Étape 2 — Réfuter C et justifier D.**
Dans le demi-triangle équilatéral, le côté adjacent à l'angle de $\frac{\pi}{6}$ vaut $\frac{\sqrt{3}}{2}$ fois l'hypoténuse, donc $\cos\frac{\pi}{6}=\frac{\sqrt{3}}{2}$ et non $\frac{1}{2}$ : C est fausse. Dans le triangle rectangle isocèle, $\sin\frac{\pi}{4}=\cos\frac{\pi}{4}=\frac{\sqrt{2}}{2}$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le triangle équilatéral coupé en deux par une hauteur donne les angles $\frac{\pi}{6}$ et $\frac{\pi}{3}$. », B : « Le triangle rectangle isocèle donne l'angle $\frac{\pi}{4}$. » et D : « Dans le triangle rectangle isocèle, $\sin\frac{\pi}{4}=\cos\frac{\pi}{4}$. ».`,
    r`**Étape 1 — Relever chaque valeur remarquable.**
On lit dans le formulaire : $\sin 0=0$, $\sin\frac{\pi}{6}=\frac{1}{2}$, $\sin\frac{\pi}{2}=1$ et $\sin\frac{3\pi}{2}=-1$.

**Étape 2 — Additionner les quatre termes.**
On obtient
$$\sin 0+\sin\frac{\pi}{6}+\sin\frac{\pi}{2}+\sin\frac{3\pi}{2}=0+\frac{1}{2}+1+(-1)=\frac{1}{2}.$$

**Étape 3 — Vérifier.**
Les termes $1$ et $-1$ s'annulent ; il reste $\frac{1}{2}$, soit $0{,}5$.

> **Conclusion.** $\sin 0+\sin\frac{\pi}{6}+\sin\frac{\pi}{2}+\sin\frac{3\pi}{2}=\boxed{0.5}$.`,
    r`**Étape 1 — Remplacer $\cos\frac{\pi}{6}$ par sa valeur exacte.**
On sait que $\cos\frac{\pi}{6}=\frac{\sqrt{3}}{2}$. En élevant au carré :
$$\left(\cos\frac{\pi}{6}\right)^2=\left(\frac{\sqrt{3}}{2}\right)^2=\frac{3}{4}.$$

**Étape 2 — Multiplier par $4$.**
On obtient
$$4\left(\cos\frac{\pi}{6}\right)^2=4\times\frac{3}{4}=3.$$

**Étape 3 — Vérifier.**
Le carré d'un nombre compris entre $0$ et $1$ est compris entre $0$ et $1$ ; multiplié par $4$, il donne bien un résultat entre $0$ et $4$, ici $3$.

> **Conclusion.** $4\left(\cos\frac{\pi}{6}\right)^2=\boxed{3}$.`,
    r`**Étape 1 — Remplacer $\sin\frac{\pi}{4}$ par sa valeur exacte.**
On a $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. Son carré vaut
$$\left(\sin\frac{\pi}{4}\right)^2=\left(\frac{\sqrt{2}}{2}\right)^2=\frac{2}{4}=\frac{1}{2}.$$

**Étape 2 — Multiplier par $8$.**
Ainsi,
$$8\left(\sin\frac{\pi}{4}\right)^2=8\times\frac{1}{2}=4.$$

**Étape 3 — Vérifier.**
On pouvait aussi écrire $8\times\frac{2}{4}=4$. Le résultat est bien $4$.

> **Conclusion.** $8\left(\sin\frac{\pi}{4}\right)^2=\boxed{4}$.`,
    r`**Étape 1 — Élever les deux nombres au carré.**
On calcule
$$\left(\frac{\sqrt{3}}{2}\right)^2=\frac{3}{4}=0{,}75 \qquad\text{et}\qquad \left(\frac{\sqrt{2}}{2}\right)^2=\frac{2}{4}=\frac{1}{2}=0{,}5.$$

**Étape 2 — Comparer les carrés.**
Comme $\frac{3}{4}>\frac{1}{2}$, on a $\left(\frac{\sqrt{3}}{2}\right)^2>\left(\frac{\sqrt{2}}{2}\right)^2$. Les deux nombres étant positifs, on en déduit $\frac{\sqrt{3}}{2}>\frac{\sqrt{2}}{2}$.

**Étape 3 — Conclure.**
Le nombre $\frac{\sqrt{3}}{2}$ est donc supérieur à $\frac{\sqrt{2}}{2}$. On retrouve l'ordre $\frac{\sqrt{2}}{2}<\frac{\sqrt{3}}{2}$ du formulaire.

> **Conclusion.** $\frac{\sqrt{3}}{2}$ est « supérieur » à $\frac{\sqrt{2}}{2}$.`,
    r`**Étape 1 — Justifier A et B.**
À l'angle $\frac{\pi}{2}$, le point du cercle est $(0\,;1)$ : $\cos\frac{\pi}{2}=0$ et $\sin\frac{\pi}{2}=1$, donc A est vraie. À l'angle $\pi$, le point est $(-1\,;0)$ : $\cos\pi=-1$ et $\sin\pi=0$, donc B est vraie.

**Étape 2 — Réfuter C et D.**
À l'angle $\frac{3\pi}{2}$, le point est $(0\,;-1)$ : $\sin\frac{3\pi}{2}=-1$ est correct, mais $\cos\frac{3\pi}{2}=0$ et non $1$. C est fausse. Enfin $\cos 0=1$ et $\sin 0=0$, donc D est fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\frac{\pi}{2}=0$ et $\sin\frac{\pi}{2}=1$. » et B : « $\cos\pi=-1$ et $\sin\pi=0$. ».`,
    r`**Étape 1 — Relever chaque cosinus.**
Les valeurs du formulaire donnent : $\cos 0=1$, $\cos\frac{\pi}{3}=\frac{1}{2}$, $\cos\frac{\pi}{2}=0$, $\cos\pi=-1$ et $\cos\frac{3\pi}{2}=0$.

**Étape 2 — Additionner les cinq termes.**
On obtient
$$\cos 0+\cos\frac{\pi}{3}+\cos\frac{\pi}{2}+\cos\pi+\cos\frac{3\pi}{2}=1+\frac{1}{2}+0+(-1)+0.$$

**Étape 3 — Simplifier.**
Les termes $1$ et $-1$ s'annulent, les deux zéros ne changent rien : il reste $\frac{1}{2}$, soit $0{,}5$.

> **Conclusion.** La somme vaut $\frac{1}{2}=\boxed{0.5}$.`,
  ],
  "1re-trigonometrie-p3-s1": [
    r`**Étape 1 — Écrire l'angle sous une forme associée.**
On a $\frac{3\pi}{4}=\pi-\frac{\pi}{4}$, avec $a=\frac{\pi}{4}$ dans $[0\,;\frac{\pi}{2}]$. L'angle est donc dans le deuxième quadrant.

**Étape 2 — Appliquer la formule de symétrie.**
Pour le cosinus, $\cos(\pi-a)=-\cos a$. Ainsi
$$\cos\frac{3\pi}{4}=\cos\left(\pi-\frac{\pi}{4}\right)=-\cos\frac{\pi}{4}=-\frac{\sqrt{2}}{2}.$$

**Étape 3 — Éliminer les autres propositions.**
$\frac{\sqrt{2}}{2}$ est l'opposé du résultat : A est fausse. $-\frac{1}{2}$ est la valeur de $\cos\frac{2\pi}{3}$ : B est fausse. $\frac{1}{2}$ est la valeur de $\cos\frac{\pi}{3}$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{\sqrt{2}}{2}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
On remarque que $\frac{7\pi}{6}=\pi+\frac{\pi}{6}$. L'angle est situé dans le troisième quadrant, où le sinus est négatif.

**Étape 2 — Appliquer la formule.**
Pour le sinus, $\sin(\pi+a)=-\sin a$. On obtient
$$\sin\frac{7\pi}{6}=\sin\left(\pi+\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}=-\frac{1}{2}.$$

**Étape 3 — Vérifier.**
La valeur décimale exacte de $-\frac{1}{2}$ est $-0{,}5$, ce qui est cohérent avec le signe négatif trouvé dans le troisième quadrant.

> **Conclusion.** $\sin\frac{7\pi}{6}=-\frac{1}{2}=\boxed{-0.5}$.`,
    r`**Étape 1 — Utiliser la parité du sinus.**
Pour tout réel $a$, $\sin(-a)=-\sin a$. En prenant $a=\frac{\pi}{6}$ :
$$\sin\left(-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}.$$

**Étape 2 — Remplacer la valeur remarquable.**
On sait que $\sin\frac{\pi}{6}=\frac{1}{2}$, donc
$$\sin\left(-\frac{\pi}{6}\right)=-\frac{1}{2}.$$

**Étape 3 — Conclure.**
L'angle $-\frac{\pi}{6}$ est dans le quatrième quadrant, où le sinus est négatif : le signe obtenu est cohérent. La réponse est la fraction $-\frac{1}{2}$.

> **Conclusion.** $\sin\left(-\frac{\pi}{6}\right)$ vaut « -1/2 ».`,
    r`**Étape 1 — Justifier A et C.**
La fonction cosinus est paire : $\cos(-a)=\cos a$ pour tout réel $a$, donc A est vraie. Pour le sinus, $\sin(\pi-a)=\sin a$ : C est vraie.

**Étape 2 — Réfuter B et D.**
La fonction sinus est impaire : $\sin(-a)=-\sin a$ et non $\sin a$, donc B est fausse. Pour $\cos(\pi+a)$, la formule est $\cos(\pi+a)=-\cos a$, et non $\cos a$, donc D est fausse.

**Étape 3 — Conclure.**
Les égalités correctes sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(-a)=\cos a$ » et C : « $\sin(\pi-a)=\sin a$ ».`,
    r`**Étape 1 — Situer l'angle sur le cercle.**
On a $\frac{7\pi}{6}=\pi+\frac{\pi}{6}$. Comme $\frac{\pi}{6}$ est compris entre $0$ et $\frac{\pi}{2}$, l'angle $\frac{7\pi}{6}$ est compris entre $\pi$ et $\frac{3\pi}{2}$.

**Étape 2 — Identifier le quadrant.**
Les angles compris strictement entre $\pi$ et $\frac{3\pi}{2}$ correspondent au troisième quadrant du cercle trigonométrique. Le point associé à $\frac{7\pi}{6}$ s'y trouve donc.

**Étape 3 — Éliminer les autres propositions.**
Le premier quadrant correspond à $]0\,;\frac{\pi}{2}[$, le deuxième à $]\frac{\pi}{2}\,;\pi[$, le quatrième à $]\frac{3\pi}{2}\,;2\pi[$. Aucun ne contient $\frac{7\pi}{6}$.

> **Conclusion.** La bonne réponse est la proposition A : « le troisième quadrant ».`,
    r`**Étape 1 — Écrire l'angle sous la forme $2\pi-a$.**
On a $\frac{5\pi}{3}=2\pi-\frac{\pi}{3}$, avec $a=\frac{\pi}{3}$ dans $[0\,;\frac{\pi}{2}]$. L'angle est dans le quatrième quadrant.

**Étape 2 — Appliquer la formule du cosinus.**
Pour tout réel $a$, $\cos(2\pi-a)=\cos a$. Ainsi
$$\cos\frac{5\pi}{3}=\cos\left(2\pi-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}=\frac{1}{2}.$$

**Étape 3 — Vérifier.**
Dans le quatrième quadrant, le cosinus est positif : la valeur $\frac{1}{2}$ est cohérente. Sa valeur décimale exacte est $0{,}5$.

> **Conclusion.** $\cos\frac{5\pi}{3}=\frac{1}{2}=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer $\sin\frac{11\pi}{6}$.**
On a $\frac{11\pi}{6}=2\pi-\frac{\pi}{6}$. La formule $\sin(2\pi-a)=-\sin a$ donne
$$\sin\frac{11\pi}{6}=\sin\left(2\pi-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}=-\frac{1}{2}.$$

**Étape 2 — Calculer $\cos\frac{5\pi}{3}$.**
De même, $\frac{5\pi}{3}=2\pi-\frac{\pi}{3}$, donc
$$\cos\frac{5\pi}{3}=\cos\frac{\pi}{3}=\frac{1}{2}.$$

**Étape 3 — Combiner les deux résultats.**
On obtient
$$2\sin\frac{11\pi}{6}+3\cos\frac{5\pi}{3}=2\times\left(-\frac{1}{2}\right)+3\times\frac{1}{2}=-1+\frac{3}{2}=\frac{1}{2}.$$

> **Conclusion.** La valeur demandée est $\frac{1}{2}=\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la formule de symétrie.**
Pour tout réel $a$, on a $\sin(\pi-a)=\sin a$ : la symétrie par rapport à l'axe des ordonnées conserve le sinus. L'égalité proposée $\sin(\pi-a)=-\sin a$ est donc fausse en général.

**Étape 2 — Donner un contre-exemple.**
Prenons $a=\frac{\pi}{6}$. Alors $\pi-a=\frac{5\pi}{6}$ et
$$\sin\frac{5\pi}{6}=\sin\frac{\pi}{6}=\frac{1}{2}, \qquad\text{tandis que}\qquad -\sin\frac{\pi}{6}=-\frac{1}{2}.$$
Les deux nombres sont différents, puisque $\frac{5\pi}{6}$ est dans le deuxième quadrant où le sinus est positif.

**Étape 3 — Conclure.**
L'égalité écrite est donc fausse.

> **Conclusion.** L'égalité proposée est « fausse ».`,
    r`**Étape 1 — Justifier A, B et C.**
On a $\pi-\frac{\pi}{6}=\frac{6\pi}{6}-\frac{\pi}{6}=\frac{5\pi}{6}$ : A est vraie. De même $\pi+\frac{\pi}{3}=\frac{3\pi}{3}+\frac{\pi}{3}=\frac{4\pi}{3}$ : B est vraie, et $2\pi-\frac{\pi}{4}=\frac{8\pi}{4}-\frac{\pi}{4}=\frac{7\pi}{4}$ : C est vraie.

**Étape 2 — Réfuter D.**
On a $\pi+\frac{\pi}{4}=\frac{5\pi}{4}$, qui est différent de $\frac{3\pi}{4}$. Pour obtenir $\frac{3\pi}{4}$, il faut écrire $\pi-\frac{\pi}{4}$. D est fausse.

**Étape 3 — Conclure.**
Les égalités correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\frac{5\pi}{6}=\pi-\frac{\pi}{6}$ », B : « $\frac{4\pi}{3}=\pi+\frac{\pi}{3}$ » et C : « $\frac{7\pi}{4}=2\pi-\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
On écrit $\frac{3\pi}{4}=\pi-\frac{\pi}{4}$. L'angle $\frac{3\pi}{4}$ est dans le deuxième quadrant, où le sinus est positif.

**Étape 2 — Appliquer la formule.**
Pour la forme $\pi-a$, on a $\sin(\pi-a)=\sin a$. Ainsi
$$\sin\frac{3\pi}{4}=\sin\left(\pi-\frac{\pi}{4}\right)=\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}.$$

**Étape 3 — Éliminer les autres propositions.**
$-\frac{\sqrt{2}}{2}$ est la valeur de $\sin\frac{5\pi}{4}$ : A est fausse. $-\frac{1}{2}$ est la valeur de $\sin\frac{7\pi}{6}$ : C est fausse. $\frac{\sqrt{3}}{2}$ est la valeur de $\sin\frac{\pi}{3}$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sqrt{2}}{2}$ ».`,
    r`**Étape 1 — Calculer le premier facteur.**
On a $\frac{7\pi}{6}=\pi+\frac{\pi}{6}$, donc
$$\sin\frac{7\pi}{6}=-\sin\frac{\pi}{6}=-\frac{1}{2}.$$
L'angle est dans le troisième quadrant, où le sinus est négatif.

**Étape 2 — Calculer le second facteur.**
On a $\frac{5\pi}{3}=2\pi-\frac{\pi}{3}$, donc
$$\cos\frac{5\pi}{3}=\cos\frac{\pi}{3}=\frac{1}{2}.$$

**Étape 3 — Multiplier.**
Le produit vaut
$$\sin\frac{7\pi}{6}\times\cos\frac{5\pi}{3}=\left(-\frac{1}{2}\right)\times\frac{1}{2}=-\frac{1}{4}=-0{,}25.$$

> **Conclusion.** Le produit vaut $-\frac{1}{4}=\boxed{-0.25}$.`,
    r`**Étape 1 — Décomposer l'angle $\frac{2\pi}{3}$.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$. L'angle $\frac{2\pi}{3}$ est donc dans le deuxième quadrant, où le sinus est positif.

**Étape 2 — Appliquer la formule du sinus.**
Pour la forme $\pi-a$, on a $\sin(\pi-a)=\sin a$. Ainsi
$$\sin\frac{2\pi}{3}=\sin\left(\pi-\frac{\pi}{3}\right)=\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}.$$
La valeur est bien positive, ce qui confirme la règle des signes.

**Étape 3 — Éliminer les propositions fausses.**
A est fausse car la valeur écrite est négative. C et D proposent respectivement $-\frac{1}{2}$ et $\frac{1}{2}$, qui ne sont pas les valeurs de $\sin\frac{2\pi}{3}$. La proposition B donne le bon signe et la bonne valeur.

> **Conclusion.** La bonne réponse est la proposition B : « C'est faux : $\sin\frac{2\pi}{3}=\frac{\sqrt{3}}{2}$, car $\frac{2\pi}{3}$ est dans le deuxième quadrant où le sinus est positif. ».`,
    r`**Étape 1 — Calculer $\cos\frac{4\pi}{3}$.**
On écrit $\frac{4\pi}{3}=\pi+\frac{\pi}{3}$. La formule $\cos(\pi+a)=-\cos a$ donne
$$\cos\frac{4\pi}{3}=-\cos\frac{\pi}{3}=-\frac{1}{2}.$$

**Étape 2 — Calculer $\sin\frac{11\pi}{6}$.**
On écrit $\frac{11\pi}{6}=2\pi-\frac{\pi}{6}$. La formule $\sin(2\pi-a)=-\sin a$ donne
$$\sin\frac{11\pi}{6}=-\sin\frac{\pi}{6}=-\frac{1}{2}.$$

**Étape 3 — Additionner.**
Les deux termes valent $-\frac{1}{2}$, donc
$$\cos\frac{4\pi}{3}+\sin\frac{11\pi}{6}=-\frac{1}{2}-\frac{1}{2}=-1.$$

> **Conclusion.** La somme vaut $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la lecture du sinus sur le cercle.**
Pour un angle $x$, le point associé sur le cercle trigonométrique a pour coordonnées $(\cos x\,;\sin x)$. Le sinus est donc l'ordonnée de ce point.

**Étape 2 — Appliquer au troisième quadrant.**
Dans le troisième quadrant, les abscisses et les ordonnées des points du cercle sont négatives. L'ordonnée est donc négative, ce qui signifie que le sinus d'un angle du troisième quadrant est négatif.

**Étape 3 — Vérifier sur un exemple.**
Pour $x=\frac{7\pi}{6}$, on a $\sin\frac{7\pi}{6}=\sin\left(\pi+\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}=-\frac{1}{2}<0$ : le résultat est cohérent.

> **Conclusion.** Le sinus d'un angle du troisième quadrant est « négatif ».`,
    r`**Étape 1 — Justifier A et B.**
Les angles de la forme $\frac{k\pi}{6}$ ont un cosinus parmi $0$, $\pm\frac{1}{2}$, $\pm\frac{\sqrt{3}}{2}$ et $\pm 1$ : par exemple $\cos\frac{\pi}{6}=\frac{\sqrt{3}}{2}$, $\cos\frac{\pi}{3}=\frac{1}{2}$, $\cos\frac{\pi}{2}=0$. A est vraie. De même, pour $\frac{k\pi}{4}$, le sinus vaut $0$, $\pm\frac{\sqrt{2}}{2}$ ou $\pm 1$ : B est vraie.

**Étape 2 — Réfuter C.**
L'angle $\frac{2\pi}{3}$ est dans le deuxième quadrant, où le sinus est positif. La valeur est donc $+\frac{\sqrt{3}}{2}$, et non $-\frac{\sqrt{3}}{2}$ : C est fausse.

**Étape 3 — Justifier D et conclure.**
L'angle $\frac{5\pi}{6}$ est dans le deuxième quadrant, où le cosinus est négatif : D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $x=\frac{k\pi}{6}$, les valeurs possibles de $\cos x$ sont $0$, $\pm\frac{1}{2}$, $\pm\frac{\sqrt{3}}{2}$ et $\pm 1$. », B : « Pour $x=\frac{k\pi}{4}$, les valeurs possibles de $\sin x$ sont $0$, $\pm\frac{\sqrt{2}}{2}$ et $\pm 1$. » et D : « L'angle $\frac{5\pi}{6}$ appartient au deuxième quadrant, où le cosinus est négatif. ».`,
    r`**Étape 1 — Calculer chaque sinus.**
On a $\frac{7\pi}{6}=\pi+\frac{\pi}{6}$, donc $\sin\frac{7\pi}{6}=-\sin\frac{\pi}{6}=-\frac{1}{2}$. De même $\frac{11\pi}{6}=2\pi-\frac{\pi}{6}$, donc $\sin\frac{11\pi}{6}=-\sin\frac{\pi}{6}=-\frac{1}{2}$. Enfin $\sin\frac{3\pi}{2}=-1$.

**Étape 2 — Additionner les trois termes.**
On obtient
$$\sin\frac{7\pi}{6}+\sin\frac{11\pi}{6}+\sin\frac{3\pi}{2}=-\frac{1}{2}-\frac{1}{2}+(-1)=-1-1=-2.$$

**Étape 3 — Vérifier.**
Les trois angles sont dans des quadrants où le sinus est négatif (troisième, quatrième et axe vertical inférieur) : la somme est bien négative et vaut $-2$.

> **Conclusion.** La somme vaut $\boxed{-2}$.`,
    r`**Étape 1 — Calculer $\cos\frac{5\pi}{3}$.**
On a $\frac{5\pi}{3}=2\pi-\frac{\pi}{3}$, donc
$$\cos\frac{5\pi}{3}=\cos\frac{\pi}{3}=\frac{1}{2}.$$

**Étape 2 — Calculer $\sin\frac{7\pi}{6}$.**
On a $\frac{7\pi}{6}=\pi+\frac{\pi}{6}$, donc
$$\sin\frac{7\pi}{6}=-\sin\frac{\pi}{6}=-\frac{1}{2}.$$

**Étape 3 — Calculer la différence puis son carré.**
Ainsi
$$2\cos\frac{5\pi}{3}-\sin\frac{7\pi}{6}=2\times\frac{1}{2}-\left(-\frac{1}{2}\right)=1+\frac{1}{2}=\frac{3}{2}.$$
Le carré vaut donc
$$\left(\frac{3}{2}\right)^2=\frac{9}{4}=2{,}25.$$

> **Conclusion.** La valeur demandée est $\frac{9}{4}=\boxed{2.25}$.`,
    r`**Étape 1 — Identifier la forme de l'angle.**
L'angle $-\frac{\pi}{6}$ s'écrit $\frac{-1\times\pi}{6}$, c'est-à-dire $\frac{k\pi}{6}$ avec $k=-1$. C'est un angle de la forme $-a$ avec $a=\frac{\pi}{6}$.

**Étape 2 — Vérifier la valeur du coefficient.**
On peut aussi vérifier que $\frac{k\pi}{6}=-\frac{\pi}{6}$ conduit à $k=-1$ en multipliant les deux membres par $\frac{6}{\pi}$. Le coefficient est donc bien l'entier négatif $-1$.

**Étape 3 — Conclure.**
L'entier cherché est $-1$.

> **Conclusion.** L'entier cherché est « -1 ».`,
    r`**Étape 1 — Justifier A et B.**
Pour la forme $\pi-a$, le cosinus change de signe : $\cos(\pi-a)=-\cos a$, donc A est vraie. Pour la forme $\pi+a$, $\sin(\pi+a)=-\sin a$ : B est vraie.

**Étape 2 — Réfuter C et justifier D.**
Pour la forme $2\pi-a$, le sinus change de signe : $\sin(2\pi-a)=-\sin a$, et non $\sin a$. C est fausse. Enfin la fonction cosinus est paire : $\cos(-a)=\cos a$, donc D est vraie.

**Étape 3 — Conclure.**
Les égalités correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(\pi-a)=-\cos a$ », B : « $\sin(\pi+a)=-\sin a$ » et D : « $\cos(-a)=\cos a$ ».`,
    r`**Étape 1 — Utiliser la parité du sinus.**
Pour tout réel $a$, $\sin(-a)=-\sin a$. En prenant $a=\frac{11\pi}{6}$ :
$$\sin\left(-\frac{11\pi}{6}\right)=-\sin\frac{11\pi}{6}.$$

**Étape 2 — Calculer $\sin\frac{11\pi}{6}$.**
On a $\frac{11\pi}{6}=2\pi-\frac{\pi}{6}$, donc
$$\sin\frac{11\pi}{6}=\sin\left(2\pi-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}=-\frac{1}{2}.$$

**Étape 3 — Conclure.**
On obtient
$$\sin\left(-\frac{11\pi}{6}\right)=-\left(-\frac{1}{2}\right)=\frac{1}{2}=0{,}5.$$

> **Conclusion.** $\sin\left(-\frac{11\pi}{6}\right)=\frac{1}{2}=\boxed{0.5}$.`,
  ],
  "1re-trigonometrie-p4-s0": [
    r`**Étape 1 — Rappeler le théorème pour le cosinus.**
Si $\alpha$ est un réel tel que $\cos\alpha=a$, alors
$$\cos x=a \iff x=\alpha+2k\pi \quad\text{ou}\quad x=-\alpha+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Appliquer avec $\alpha=\frac{\pi}{3}$.**
Comme $\cos\frac{\pi}{3}=\frac{1}{2}$, les solutions sont
$$x=\frac{\pi}{3}+2k\pi \quad\text{ou}\quad x=-\frac{\pi}{3}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Éliminer les autres propositions.**
B utilise $k\pi$ au lieu de $2k\pi$ : la période de $\cos$ est $2\pi$, donc B est fausse. C utilise la forme $\pi-\alpha$, propre au sinus : C est fausse. D oublie la famille $-\alpha+2k\pi$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $x=\frac{\pi}{3}+2k\pi$ ou $x=-\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Pour $\cos x=\frac{1}{2}=\cos\frac{\pi}{3}$, le théorème donne
$$x=\frac{\pi}{3}+2k\pi \quad\text{ou}\quad x=-\frac{\pi}{3}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Chercher les solutions dans $[0\,;2\pi]$.**
Dans la première famille : pour $k=0$, $x=\frac{\pi}{3}$ convient ; pour $k=1$, $x=\frac{7\pi}{3}>2\pi$. Dans la seconde famille : pour $k=1$, $x=-\frac{\pi}{3}+2\pi=\frac{5\pi}{3}$ convient.

**Étape 3 — Compter.**
Les seules solutions dans $[0\,;2\pi]$ sont $\frac{\pi}{3}$ et $\frac{5\pi}{3}$. Il y en a donc $2$, ce qui correspond aux deux points d'abscisse $\frac{1}{2}$ sur le cercle.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions dans $[0\,;2\pi]$.`,
    r`**Étape 1 — Rappeler l'encadrement du sinus.**
Pour tout réel $x$, on a $-1\le\sin x\le 1$. Le sinus d'un réel ne peut donc jamais être égal à $-\frac{3}{2}$.

**Étape 2 — Conclure sur l'équation.**
Ici $-\frac{3}{2}=-1{,}5<-1$ : la valeur est en dehors de l'intervalle $[-1\,;1]$. L'équation $\sin x=-\frac{3}{2}$ n'admet donc aucune solution réelle.

**Étape 3 — Vérifier la condition d'existence.**
Le théorème des équations de référence ne s'applique que pour $b\in[-1\,;1]$. Comme $-\frac{3}{2}\notin[-1\,;1]$, il n'y a rien à résoudre.

> **Conclusion.** L'équation n'admet aucune solution : la réponse est « non ».`,
    r`**Étape 1 — Énoncer la condition d'existence.**
Les équations $\cos x=a$ et $\sin x=b$ possèdent des solutions si et seulement si $a\in[-1\,;1]$ et $b\in[-1\,;1]$, car le cosinus et le sinus prennent toutes les valeurs de cet intervalle.

**Étape 2 — Tester chaque équation.**
Pour A, $\frac{\sqrt{2}}{2}\approx 0{,}71\in[-1\,;1]$ : il y a des solutions. Pour B, $1{,}2>1$ : aucune solution. Pour C, $-1\in[-1\,;1]$, et $\cos\pi=-1$ : il y a des solutions. Pour D, $-\frac{3}{4}=-0{,}75\in[-1\,;1]$ : il y a des solutions.

**Étape 3 — Conclure.**
Les équations qui possèdent au moins une solution sont A, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos x=\frac{\sqrt{2}}{2}$ », C : « $\cos x=-1$ » et D : « $\sin x=-\frac{3}{4}$ ».`,
    r`**Étape 1 — Rappeler le théorème pour le sinus.**
Si $\sin\beta=b$, alors
$$\sin x=b \iff x=\beta+2k\pi \quad\text{ou}\quad x=\pi-\beta+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Justifier la seconde famille.**
Les deux points du cercle d'ordonnée $b$ sont symétriques par rapport à l'axe des ordonnées. Si l'un correspond à $\beta$, l'autre correspond à $\pi-\beta$, car $\sin(\pi-\beta)=\sin\beta$. Les solutions sont donc $\beta+2k\pi$ et $\pi-\beta+2k\pi$.

**Étape 3 — Éliminer les autres propositions.**
A est la forme valable pour le cosinus, pas pour le sinus. C remplace $2k\pi$ par $k\pi$, ce qui est faux car la période du sinus est $2\pi$. D omet la deuxième famille. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $x=\beta+2k\pi$ ou $x=\pi-\beta+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Repérer une solution particulière.**
On sait que $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$. On peut donc prendre $\beta=\frac{\pi}{3}$ dans le théorème.

**Étape 2 — Écrire les deux familles.**
Les solutions sont $x=\frac{\pi}{3}+2k\pi$ et $x=\pi-\frac{\pi}{3}+2k\pi=\frac{2\pi}{3}+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 3 — Sélectionner celles de $[0\,;\pi]$.**
Pour $k=0$, on obtient $\frac{\pi}{3}$ et $\frac{2\pi}{3}$, qui appartiennent bien à $[0\,;\pi]$. Pour $k=1$, les valeurs dépassent $2\pi$ ; pour $k\le -1$, elles sont négatives. Il y a donc $2$ solutions.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions dans $[0\,;\pi]$.`,
    r`**Étape 1 — Écrire les solutions générales.**
Comme $\sin\frac{\pi}{6}=\frac{1}{2}$, le théorème donne
$$x=\frac{\pi}{6}+2k\pi \quad\text{ou}\quad x=\pi-\frac{\pi}{6}+2k\pi=\frac{5\pi}{6}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Restreindre à $[0\,;\frac{\pi}{2}]$.**
Pour $k=0$, la première famille donne $x=\frac{\pi}{6}$, qui appartient à $[0\,;\frac{\pi}{2}]$. La seconde donne $x=\frac{5\pi}{6}$, qui est supérieur à $\frac{\pi}{2}$ et ne convient pas.

**Étape 3 — Vérifier qu'aucun autre $k$ ne convient.**
Pour $k=1$, les solutions dépassent $2\pi$ ; pour $k=-1$, elles sont négatives. Il n'y a donc qu'une seule solution dans l'intervalle demandé.

> **Conclusion.** L'équation possède $\boxed{1}$ solution dans $[0\,;\frac{\pi}{2}]$.`,
    r`**Étape 1 — Calculer le cosinus de $\frac{\pi}{6}$.**
$\frac{\pi}{6}$ est un angle remarquable du premier quadrant : $\cos\frac{\pi}{6}=\frac{\sqrt{3}}{2}$.

**Étape 2 — Confronter à l'équation.**
L'équation est $\cos x=\frac{\sqrt{3}}{2}$. En remplaçant $x$ par $\frac{\pi}{6}$, le membre de gauche vaut $\frac{\sqrt{3}}{2}$, qui est égal au membre de droite. L'égalité est donc vérifiée.

**Étape 3 — Conclure.**
Le réel $\frac{\pi}{6}$ est bien une solution de l'équation.

> **Conclusion.** L'équation admet $x=\frac{\pi}{6}$ pour solution : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
L'équation $\cos x=a$ signifie que le point $M(x)$ du cercle a pour abscisse $a$. La droite verticale d'équation $X=a$ coupe le cercle en deux points qui ont la même abscisse et des ordonnées opposées : ils sont symétriques par rapport à l'axe des abscisses. A est vraie. Le théorème donne alors les solutions $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$ : B est vraie.

**Étape 2 — Réfuter C.**
La symétrie par rapport à l'axe des ordonnées concerne les points de même ordonnée, donc l'équation $\sin x=b$, et non $\cos x=a$. C est fausse.

**Étape 3 — Justifier D et conclure.**
Pour $a=-1$, qui appartient à $[-1\,;1]$, l'équation $\cos x=-1$ admet $x=\pi$ comme solution : D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La droite d'équation $X=a$ coupe le cercle trigonométrique en deux points symétriques par rapport à l'axe des abscisses. », B : « Si $\cos\alpha=a$, les solutions sont $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$. » et D : « L'équation $\cos x=-1$ possède des solutions réelles. ».`,
    r`**Étape 1 — Interpréter l'équation $\sin x=b$.**
L'équation $\sin x=b$ signifie que le point $M(x)$ du cercle trigonométrique a pour ordonnée $b$. Les points du cercle d'ordonnée $b$ sont les intersections du cercle avec la droite horizontale d'équation $Y=b$.

**Étape 2 — Identifier l'axe de symétrie.**
Deux points de même ordonnée sont symétriques par rapport à l'axe des ordonnées. C'est d'ailleurs ce qui échange $\beta$ et $\pi-\beta$ dans le théorème du sinus.

**Étape 3 — Éliminer les autres propositions.**
L'axe des abscisses correspond à la symétrie des points de même abscisse, donc à $\cos x=a$ : A est fausse. La droite d'équation $y=x$ et l'origine du repère ne sont pas les axes de symétrie de ces deux points : B et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « l'axe des ordonnées ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Comme $\sin\frac{\pi}{6}=\frac{1}{2}$, les solutions sont
$$x=\frac{\pi}{6}+2k\pi \quad\text{ou}\quad x=\frac{5\pi}{6}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Chercher les solutions dans $[0\,;3\pi]$.**
Première famille : $k=0$ donne $\frac{\pi}{6}$ et $k=1$ donne $\frac{13\pi}{6}\approx 2{,}17\pi$ ; pour $k=2$, $\frac{25\pi}{6}>3\pi$. Deuxième famille : $k=0$ donne $\frac{5\pi}{6}$ et $k=1$ donne $\frac{17\pi}{6}\approx 2{,}83\pi$ ; pour $k=2$, $\frac{29\pi}{6}>3\pi$.

**Étape 3 — Compter.**
Les solutions sont $\frac{\pi}{6}$, $\frac{5\pi}{6}$, $\frac{13\pi}{6}$ et $\frac{17\pi}{6}$, soit $4$ solutions.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions dans $[0\,;3\pi]$.`,
    r`**Étape 1 — Reconnaître une valeur remarquable.**
On a $\cos\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. L'équation s'écrit donc $\cos x=\cos\frac{\pi}{4}$.

**Étape 2 — Appliquer le théorème du cosinus.**
Avec $\alpha=\frac{\pi}{4}$, les solutions sont
$$x=\frac{\pi}{4}+2k\pi \quad\text{ou}\quad x=-\frac{\pi}{4}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Éliminer les autres propositions.**
A utilise la forme $\beta$ et $\pi-\beta$ : c'est celle du sinus, car $\cos\frac{3\pi}{4}=-\frac{\sqrt{2}}{2}$ et non $\frac{\sqrt{2}}{2}$. B et C remplacent $2k\pi$ par $k\pi$, ce qui est faux puisque la période du cosinus est $2\pi$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x=\frac{\pi}{4}+2k\pi$ ou $x=-\frac{\pi}{4}+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser le théorème du sinus.**
On sait que $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. Avec $\beta=\frac{\pi}{4}$, les solutions sont
$$x=\frac{\pi}{4}+2k\pi \quad\text{ou}\quad x=\pi-\frac{\pi}{4}+2k\pi=\frac{3\pi}{4}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Restreindre à $[0\,;2\pi]$.**
Pour $k=0$, on obtient $\frac{\pi}{4}$ et $\frac{3\pi}{4}$. Pour $k=1$, les valeurs dépassent $2\pi$ ; pour $k=-1$, elles sont négatives. Les deux seules solutions dans $[0\,;2\pi]$ sont donc $\frac{\pi}{4}$ et $\frac{3\pi}{4}$.

**Étape 3 — Lire $k$.**
La seconde solution s'écrit $\frac{3\pi}{4}$, donc $k=3$.

> **Conclusion.** La valeur demandée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler les deux solutions.**
Pour $\sin x=\frac{\sqrt{2}}{2}$ sur $[0\,;2\pi]$, le théorème du sinus avec $\beta=\frac{\pi}{4}$ donne les solutions $x=\frac{\pi}{4}$ et $x=\pi-\frac{\pi}{4}=\frac{3\pi}{4}$.

**Étape 2 — Additionner.**
Leur somme vaut
$$\frac{\pi}{4}+\frac{3\pi}{4}=\frac{4\pi}{4}=\pi.$$

**Étape 3 — Vérifier.**
La seconde solution s'écrit bien $\pi-\beta$, et la somme $\beta+(\pi-\beta)=\pi$ est générale pour les deux solutions d'une équation $\sin x=b$ dans $[0\,;2\pi]$ quand $\beta\in[0\,;\frac{\pi}{2}]$.

> **Conclusion.** La somme des deux solutions est égale à $\pi$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Comme $\sin\frac{\pi}{6}=\frac{1}{2}$, la famille $x=\frac{\pi}{6}+2k\pi$ donne des solutions : A est correcte. La seconde famille du théorème est $x=\pi-\frac{\pi}{6}+2k\pi=\frac{5\pi}{6}+2k\pi$ : B est correcte.

**Étape 2 — Réfuter C et D.**
Pour $x=-\frac{\pi}{6}+2k\pi$, on obtient $\sin\left(-\frac{\pi}{6}\right)=-\frac{1}{2}$, et non $\frac{1}{2}$ : C est fausse. Pour $x=\frac{\pi}{6}+k\pi$ avec $k=1$, $x=\frac{7\pi}{6}$ et $\sin\frac{7\pi}{6}=-\frac{1}{2}$ : la période est $2\pi$ et non $\pi$, donc D est fausse.

**Étape 3 — Conclure.**
Les bonnes familles de solutions sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=\frac{\pi}{6}+2k\pi$ » et B : « $x=\frac{5\pi}{6}+2k\pi$ ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Comme $\cos\frac{\pi}{6}=\frac{\sqrt{3}}{2}$, le théorème donne
$$x=\frac{\pi}{6}+2k\pi \quad\text{ou}\quad x=-\frac{\pi}{6}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Chercher les solutions dans $[0\,;4\pi]$.**
Première famille : $k=0$ donne $\frac{\pi}{6}$ et $k=1$ donne $\frac{13\pi}{6}$ ; pour $k=2$, $\frac{25\pi}{6}>4\pi$. Seconde famille : $k=1$ donne $\frac{11\pi}{6}$ et $k=2$ donne $\frac{23\pi}{6}$ ; pour $k=3$, $\frac{35\pi}{6}>4\pi$.

**Étape 3 — Compter.**
Les solutions sont $\frac{\pi}{6}$, $\frac{11\pi}{6}$, $\frac{13\pi}{6}$ et $\frac{23\pi}{6}$, soit $4$ solutions, deux par période de longueur $2\pi$.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions dans $[0\,;4\pi]$.`,
    r`**Étape 1 — Repérer une solution particulière.**
On a $\sin\left(-\frac{\pi}{6}\right)=-\frac{1}{2}$. On peut donc prendre $\beta=-\frac{\pi}{6}$ dans le théorème du sinus.

**Étape 2 — Écrire les deux familles.**
Les solutions sont
$$x=-\frac{\pi}{6}+2k\pi \quad\text{ou}\quad x=\pi-\left(-\frac{\pi}{6}\right)+2k\pi=\frac{7\pi}{6}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Chercher la plus petite solution positive.**
Dans la seconde famille, $k=0$ donne $x=\frac{7\pi}{6}>0$. Dans la première famille, il faut $k=1$, ce qui donne $x=\frac{11\pi}{6}$. Comme $\frac{7\pi}{6}<\frac{11\pi}{6}$, la plus petite solution positive est $\frac{7\pi}{6}$, donc $k=7$.

> **Conclusion.** La valeur demandée est $\boxed{7}$.`,
    r`**Étape 1 — Interpréter l'équation.**
Chercher les points du cercle d'abscisse $-\frac{\sqrt{3}}{2}$ revient à résoudre $\cos x=-\frac{\sqrt{3}}{2}$. Ces points sont les intersections du cercle avec la droite verticale d'équation $X=-\frac{\sqrt{3}}{2}$.

**Étape 2 — Identifier l'axe de symétrie.**
Deux points de même abscisse ont des ordonnées opposées : ils sont symétriques par rapport à l'axe des abscisses. Les solutions associées sont de la forme $\alpha+2k\pi$ et $-\alpha+2k\pi$, par exemple $\frac{5\pi}{6}$ et $\frac{7\pi}{6}$.

**Étape 3 — Conclure.**
L'axe de symétrie est donc l'axe des abscisses.

> **Conclusion.** Les deux points sont symétriques par rapport à l'axe des « abscisses ».`,
    r`**Étape 1 — Justifier A et B.**
L'équation $\sin x=b$ signifie que le point $M(x)$ a pour ordonnée $b$. Les points du cercle d'ordonnée $b$ sont symétriques par rapport à l'axe des ordonnées : A est vraie. Le théorème du sinus donne alors $x=\beta+2k\pi$ ou $x=\pi-\beta+2k\pi$ : B est vraie.

**Étape 2 — Réfuter C.**
Pour $b=2$, on a $b>1$ : l'équation $\sin x=2$ n'a aucune solution, car $\sin x\le 1$ pour tout réel $x$. C est fausse.

**Étape 3 — Justifier D et conclure.**
Si $\sin\beta=b$, alors $\sin(\pi-\beta)=\sin\beta=b$ : le réel $\pi-\beta$ est aussi solution. D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les points du cercle d'ordonnée $b$ sont symétriques par rapport à l'axe des ordonnées. », B : « Les solutions sont $x=\beta+2k\pi$ ou $x=\pi-\beta+2k\pi$, $k\in\mathbb{Z}$. » et D : « Si $\beta$ est solution, alors $\pi-\beta$ est aussi solution. ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Comme $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$, les solutions sont
$$x=\frac{\pi}{4}+2k\pi \quad\text{ou}\quad x=\pi-\frac{\pi}{4}+2k\pi=\frac{3\pi}{4}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Chercher les solutions dans $[0\,;5\pi]$.**
Première famille : $k=0$ donne $\frac{\pi}{4}$, $k=1$ donne $\frac{9\pi}{4}$, $k=2$ donne $\frac{17\pi}{4}\approx 4{,}25\pi$ ; pour $k=3$, $\frac{25\pi}{4}>5\pi$. Seconde famille : $k=0$ donne $\frac{3\pi}{4}$, $k=1$ donne $\frac{11\pi}{4}$, $k=2$ donne $\frac{19\pi}{4}\approx 4{,}75\pi$ ; pour $k=3$, $\frac{27\pi}{4}>5\pi$.

**Étape 3 — Compter.**
On obtient trois solutions par famille, soit $6$ solutions au total.

> **Conclusion.** L'équation possède $\boxed{6}$ solutions dans $[0\,;5\pi]$.`,
  ],
  "1re-trigonometrie-p4-s1": [
    r`**Étape 1 — Lire l'équation sur le cercle.**
L'équation $\sin x=0$ signifie que le point $M(x)$ du cercle trigonométrique a pour ordonnée $0$. Les deux points du cercle vérifiant cette condition sont $(1\,;0)$ et $(-1\,;0)$.

**Étape 2 — Associer les angles.**
Le point $(1\,;0)$ correspond aux angles $0+2k\pi=2k\pi$, et le point $(-1\,;0)$ aux angles $\pi+2k\pi$. En réunissant les deux familles, on obtient tous les multiples entiers de $\pi$, c'est-à-dire $x=k\pi$ avec $k\in\mathbb{Z}$.

**Étape 3 — Éliminer les autres propositions.**
B ne donne que les angles pairs, donc oublie $x=\pi$. C correspond aux points $(0\,;1)$ et $(0\,;-1)$, où le sinus vaut $\pm 1$ et non $0$. D ne donne que l'angle $\pi$ et ses tours complets. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $x=k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Appliquer le cas particulier $\sin x=1$.**
Pour tout réel $x$, on a l'équivalence $\sin x=1 \iff x=\frac{\pi}{2}+2k\pi$, avec $k\in\mathbb{Z}$. En effet, le seul point du cercle d'ordonnée $1$ est $(0\,;1)$, associé aux angles $\frac{\pi}{2}+2k\pi$.

**Étape 2 — Restreindre à $[0\,;2\pi]$.**
Pour $k=0$, on obtient $x=\frac{\pi}{2}$, qui appartient à $[0\,;2\pi]$. Pour $k=1$, $x=\frac{5\pi}{2}>2\pi$ ; pour $k=-1$, $x=-\frac{3\pi}{2}<0$. Aucun autre entier $k$ ne convient.

**Étape 3 — Compter.**
Il y a donc une seule solution dans $[0\,;2\pi]$, et non deux, car la période est $2\pi$ et l'équation n'est pas symétrique comme $\sin x=\frac{1}{2}$.

> **Conclusion.** L'équation possède $\boxed{1}$ solution dans $[0\,;2\pi]$.`,
    r`**Étape 1 — Rappeler le cas particulier $\cos x=0$.**
L'équation $\cos x=0$ signifie que le point du cercle a pour abscisse $0$. Les points correspondants sont $(0\,;1)$ et $(0\,;-1)$, d'angles $\frac{\pi}{2}+2k\pi$ et $-\frac{\pi}{2}+2k\pi$. La réunion de ces deux familles s'écrit $x=\frac{\pi}{2}+k\pi$.

**Étape 2 — Prendre $k=0$.**
En remplaçant $k$ par $0$ dans $x=\frac{\pi}{2}+k\pi$, on obtient $x=\frac{\pi}{2}$.

**Étape 3 — Vérifier.**
On a bien $\cos\frac{\pi}{2}=0$ : le point associé est $(0\,;1)$. La solution demandée est donc $\frac{\pi}{2}$, à écrire « pi/2 ».

> **Conclusion.** Pour $k=0$, la solution obtenue est « pi/2 ».`,
    r`**Étape 1 — Justifier A et B.**
$\cos x=1$ signifie que le point du cercle a pour abscisse $1$ : seul le point $(1\,;0)$ convient, d'où $x=2k\pi$ : A est vraie. De même, $\cos x=-1$ correspond au seul point $(-1\,;0)$, d'où $x=\pi+2k\pi$ : B est vraie.

**Étape 2 — Réfuter C.**
$\sin x=1$ correspond au seul point $(0\,;1)$, donc $x=\frac{\pi}{2}+2k\pi$. L'écriture $\frac{\pi}{2}+k\pi$ est fausse : pour $k=1$, elle donne $\frac{3\pi}{2}$ et $\sin\frac{3\pi}{2}=-1$. C est fausse.

**Étape 3 — Justifier D et conclure.**
$\sin x=0$ correspond aux points $(1\,;0)$ et $(-1\,;0)$, soit $x=k\pi$ : D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos x=1 \iff x=2k\pi$, $k\in\mathbb{Z}$ », B : « $\cos x=-1 \iff x=\pi+2k\pi$, $k\in\mathbb{Z}$ » et D : « $\sin x=0 \iff x=k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Interpréter $\cos x=0$ sur le cercle.**
L'équation $\cos x=0$ signifie que le point $M(x)$ a pour abscisse $0$. Les deux points du cercle sont $(0\,;1)$, d'angle $\frac{\pi}{2}$, et $(0\,;-1)$, d'angle $-\frac{\pi}{2}$.

**Étape 2 — Réunir les deux familles.**
Les solutions sont $x=\frac{\pi}{2}+2k\pi$ ou $x=-\frac{\pi}{2}+2k\pi$. Les angles pairs de la forme $\frac{\pi}{2}+2m\pi$ et les angles impairs de la forme $\frac{\pi}{2}+(2m+1)\pi=\frac{3\pi}{2}+2m\pi$ se regroupent en $x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$.

**Étape 3 — Éliminer les autres propositions.**
A oublie la moitié des solutions : elle ne donne que $(0\,;1)$. B correspond à $\sin x=0$. C ne donne que le point $(0\,;-1)$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Isoler le sinus.**
L'équation $2\sin x-1=0$ équivaut à $2\sin x=1$, puis à $\sin x=\frac{1}{2}$. On reconnaît la valeur remarquable $\sin\frac{\pi}{6}=\frac{1}{2}$.

**Étape 2 — Écrire les solutions générales.**
Le théorème du sinus donne
$$x=\frac{\pi}{6}+2k\pi \quad\text{ou}\quad x=\pi-\frac{\pi}{6}+2k\pi=\frac{5\pi}{6}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Sélectionner celles de $[0\,;4\pi]$.**
Pour $k=0$ : $\frac{\pi}{6}$ et $\frac{5\pi}{6}$. Pour $k=1$ : $\frac{13\pi}{6}\approx 2{,}17\pi$ et $\frac{17\pi}{6}\approx 2{,}83\pi$. Pour $k=2$ : $\frac{25\pi}{6}>4\pi$ et $\frac{29\pi}{6}>4\pi$. Il y a donc $4$ solutions, réparties sur deux périodes.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions dans $[0\,;4\pi]$.`,
    r`**Étape 1 — Repérer une solution particulière.**
On sait que $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$, donc $\sin\left(-\frac{\pi}{4}\right)=-\frac{\sqrt{2}}{2}$. On peut prendre $\beta=-\frac{\pi}{4}$ dans le théorème du sinus.

**Étape 2 — Écrire les deux familles.**
Les solutions sont
$$x=-\frac{\pi}{4}+2k\pi \quad\text{ou}\quad x=\pi-\left(-\frac{\pi}{4}\right)+2k\pi=\frac{5\pi}{4}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Trouver la plus petite solution positive.**
Dans la seconde famille, $k=0$ donne $x=\frac{5\pi}{4}>0$. Dans la première famille, $k=1$ donne $x=\frac{7\pi}{4}$. Comme $\frac{5\pi}{4}<\frac{7\pi}{4}$, la plus petite solution positive est $\frac{5\pi}{4}$, qui s'écrit $\frac{k\pi}{4}$ avec $k=5$.

> **Conclusion.** La valeur demandée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler l'encadrement du sinus.**
Pour tout réel $x$, le sinus vérifie $-1\le\sin x\le 1$. Les valeurs possibles du sinus sont donc exactement l'intervalle $[-1\,;1]$.

**Étape 2 — Comparer la valeur à l'encadrement.**
Ici la valeur proposée est $1{,}5$, qui est strictement supérieur à $1$. Elle est donc en dehors de l'intervalle $[-1\,;1]$ : aucun réel $x$ ne peut vérifier $\sin x=1{,}5$.

**Étape 3 — Conclure.**
L'équation n'admet aucune solution dans $\mathbb{R}$.

> **Conclusion.** L'équation n'admet aucune solution : la réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Pour $\sin x=-1$, le seul point du cercle d'ordonnée $-1$ est $(0\,;-1)$, d'angle $-\frac{\pi}{2}+2k\pi$ : A est vraie. Pour $\sin x=1$, le seul point est $(0\,;1)$, d'angle $\frac{\pi}{2}+2k\pi$ : B est vraie.

**Étape 2 — Réfuter C et D.**
$\sin x=0$ correspond aux points $(1\,;0)$ et $(-1\,;0)$, donc $x=k\pi$ et non seulement $x=2k\pi$ : C est fausse. Pour D, l'écriture $-\frac{\pi}{2}+k\pi$ donne, avec $k=1$, $x=\frac{\pi}{2}$ et $\sin\frac{\pi}{2}=1\neq -1$ : D est fausse.

**Étape 3 — Conclure.**
Les équivalences correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin x=-1 \iff x=-\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$ » et B : « $\sin x=1 \iff x=\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser un angle complémentaire.**
Pour tout réel $y$, on a $\sin y=\cos\left(\frac{\pi}{2}-y\right)$. L'équation $\cos x=\sin y$ devient donc $\cos x=\cos\left(\frac{\pi}{2}-y\right)$.

**Étape 2 — Identifier la famille de solutions.**
L'égalité $\cos x=\cos\left(\frac{\pi}{2}-y\right)$ est vérifiée dès que
$$x\equiv\frac{\pi}{2}-y\pmod{2\pi},$$
c'est-à-dire $x=\frac{\pi}{2}-y+2k\pi$ avec $k\in\mathbb{Z}$. C'est la forme donnée par le formulaire.

**Étape 3 — Éliminer les autres propositions.**
Avec A, $\cos\left(\frac{\pi}{2}+y\right)=-\sin y$, ce qui change le signe : A est fausse. Avec B, $\cos(\pi-y)=-\cos y$, qui n'est pas $\sin y$ en général : B est fausse. Avec D, $\cos(-y)=\cos y$, qui n'est pas $\sin y$ en général : D est fausse. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $x \equiv \frac{\pi}{2}-y \pmod{2\pi}$ ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Le cas particulier $\sin x=1$ donne $x=\frac{\pi}{2}+2k\pi$ avec $k\in\mathbb{Z}$. En effet, le seul point du cercle d'ordonnée $1$ est $(0\,;1)$.

**Étape 2 — Chercher les solutions dans $[0\,;3\pi]$.**
Pour $k=0$, on obtient $x=\frac{\pi}{2}$, qui convient. Pour $k=1$, $x=\frac{5\pi}{2}=2{,}5\pi$, qui est inférieur à $3\pi$ et convient aussi. Pour $k=2$, $x=\frac{9\pi}{2}=4{,}5\pi>3\pi$ ; pour $k=-1$, la valeur est négative.

**Étape 3 — Compter.**
Les solutions sont $\frac{\pi}{2}$ et $\frac{5\pi}{2}$, soit $2$ solutions. Attention à ne pas compter deux solutions par période : ici la période est $2\pi$ et la valeur $1$ est extrême.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions dans $[0\,;3\pi]$.`,
    r`**Étape 1 — Isoler le cosinus.**
On résout $2\cos x+\sqrt{2}=0$, soit $2\cos x=-\sqrt{2}$, puis
$$\cos x=-\frac{\sqrt{2}}{2}.$$
On reconnaît $\cos\frac{3\pi}{4}=-\frac{\sqrt{2}}{2}$. On peut donc prendre $\alpha=\frac{3\pi}{4}$.

**Étape 2 — Appliquer le théorème du cosinus.**
Les solutions sont
$$x=\frac{3\pi}{4}+2k\pi \quad\text{ou}\quad x=-\frac{3\pi}{4}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Éliminer les autres propositions.**
A utilise $\pi-\frac{3\pi}{4}=\frac{\pi}{4}$, or $\cos\frac{\pi}{4}=+\frac{\sqrt{2}}{2}$ : A est fausse. C remplace $2k\pi$ par $k\pi$, ce qui est faux car la période du cosinus est $2\pi$. D correspond à $\cos x=+\frac{\sqrt{2}}{2}$. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $x=\frac{3\pi}{4}+2k\pi$ ou $x=-\frac{3\pi}{4}+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Appliquer le cas particulier $\cos x=-1$.**
Pour tout réel $x$, on a $\cos x=-1 \iff x=\pi+2k\pi$, $k\in\mathbb{Z}$. Le seul point du cercle d'abscisse $-1$ est $(-1\,;0)$, associé aux angles $\pi$ modulo $2\pi$.

**Étape 2 — Chercher les solutions dans $[0\,;6\pi]$.**
Pour $k=0$, $x=\pi$ ; pour $k=1$, $x=3\pi$ ; pour $k=2$, $x=5\pi$. Pour $k=3$, $x=7\pi>6\pi$ ; pour $k=-1$, $x=-\pi<0$. Une solution tous les $2\pi$, donc une par période de longueur $2\pi$.

**Étape 3 — Compter.**
L'intervalle $[0\,;6\pi]$ contient trois périodes complètes, d'où $3$ solutions : $\pi$, $3\pi$ et $5\pi$.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions dans $[0\,;6\pi]$.`,
    r`**Étape 1 — Écrire les solutions de $\sin x=-1$.**
Le cas particulier $\sin x=-1$ donne $x=-\frac{\pi}{2}+2k\pi$, avec $k\in\mathbb{Z}$. Le seul point du cercle d'ordonnée $-1$ est $(0\,;-1)$.

**Étape 2 — Tester $x=\frac{3\pi}{2}$.**
En prenant $k=1$, on obtient
$$x=-\frac{\pi}{2}+2\pi=\frac{3\pi}{2}.$$
Le réel $\frac{3\pi}{2}$ est donc bien de la forme $-\frac{\pi}{2}+2k\pi$ avec $k=1$.

**Étape 3 — Vérifier directement.**
On peut aussi lire sur le cercle : le point associé à $\frac{3\pi}{2}$ est $(0\,;-1)$, dont l'ordonnée vaut $-1$. Ainsi $\sin\frac{3\pi}{2}=-1$.

> **Conclusion.** Le réel $\frac{3\pi}{2}$ est aussi solution : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Si $x\equiv\frac{\pi}{2}-y\pmod{2\pi}$, alors $x=\frac{\pi}{2}-y+2k\pi$ et
$$\cos x=\cos\left(\frac{\pi}{2}-y\right)=\sin y.$$
L'implication est donc vraie : A est correcte.

**Étape 2 — Réfuter B et C.**
Si $x\equiv\frac{\pi}{2}+y\pmod{2\pi}$, alors $\cos x=\cos\left(\frac{\pi}{2}+y\right)=-\sin y$, ce qui n'est pas $\sin y$ en général : B est fausse. Pour C, $\cos x=\frac{\sqrt{3}}{2}$ donne $x=\pm\frac{\pi}{6}+2k\pi$ ; avec $x=\frac{\pi}{6}+k\pi$ et $k=1$, on obtient $\frac{7\pi}{6}$ et $\cos\frac{7\pi}{6}=-\frac{\sqrt{3}}{2}$. C est fausse.

**Étape 3 — Justifier D et conclure.**
L'équation $\sin x=\frac{1}{2}$ a pour solutions $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$ : D est vraie. Les affirmations correctes sont A et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $x \equiv \frac{\pi}{2}-y \pmod{2\pi}$, alors $\cos x=\sin y$. » et D : « Les solutions de $\sin x=\frac{1}{2}$ sont $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$, $k\in\mathbb{Z}$. ».`,
    r`**Étape 1 — Écrire les solutions de $\cos x=0$.**
Le cas particulier $\cos x=0$ donne $x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$. En effet, les points du cercle d'abscisse $0$ sont $(0\,;1)$ et $(0\,;-1)$, d'angles $\frac{\pi}{2}+2m\pi$ et $-\frac{\pi}{2}+2m\pi$, que l'on regroupe en $\frac{\pi}{2}+k\pi$.

**Étape 2 — Chercher les solutions dans $[0\,;5\pi]$.**
Pour $k=0$, $x=\frac{\pi}{2}$ ; pour $k=1$, $x=\frac{3\pi}{2}$ ; pour $k=2$, $x=\frac{5\pi}{2}$ ; pour $k=3$, $x=\frac{7\pi}{2}$ ; pour $k=4$, $x=\frac{9\pi}{2}=4{,}5\pi$. Pour $k=5$, $x=\frac{11\pi}{2}=5{,}5\pi>5\pi$ ; pour $k=-1$, $x=-\frac{\pi}{2}<0$.

**Étape 3 — Compter.**
Les solutions sont $\frac{\pi}{2}$, $\frac{3\pi}{2}$, $\frac{5\pi}{2}$, $\frac{7\pi}{2}$ et $\frac{9\pi}{2}$, soit une solution par demi-période $\pi$ et donc $5$ solutions au total.

> **Conclusion.** L'équation possède $\boxed{5}$ solutions dans $[0\,;5\pi]$.`,
    r`**Étape 1 — Transformer le second membre.**
Pour tout réel $y$, on a $\sin y=\cos\left(\frac{\pi}{2}-y\right)$. Avec $y=\frac{\pi}{5}$, on obtient
$$\sin\frac{\pi}{5}=\cos\left(\frac{\pi}{2}-\frac{\pi}{5}\right)=\cos\frac{3\pi}{10}.$$

**Étape 2 — Résoudre l'équation.**
L'équation $\cos x=\cos\frac{3\pi}{10}$ équivaut à
$$x=\frac{3\pi}{10}+2k\pi \quad\text{ou}\quad x=-\frac{3\pi}{10}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Trouver la plus petite solution positive.**
Pour $k=0$, la première famille donne $x=\frac{3\pi}{10}>0$ et la seconde donne $x=-\frac{3\pi}{10}<0$. Pour $k=1$ dans la seconde famille, on obtient $x=\frac{17\pi}{10}$, qui est plus grand que $\frac{3\pi}{10}$. La plus petite solution positive est donc $\frac{3\pi}{10}$, qui s'écrit $\frac{k\pi}{10}$ avec $k=3$.

> **Conclusion.** La valeur demandée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer le second membre.**
On sait que $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. L'équation s'écrit donc $\cos x=\frac{\sqrt{2}}{2}$.

**Étape 2 — Tester la valeur proposée.**
En remplaçant $x$ par $\frac{\pi}{4}$, on calcule $\cos\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. Le membre de gauche est donc égal au membre de droite.

**Étape 3 — Conclure.**
On peut aussi utiliser la forme $\cos x=\sin y$ : ici $y=\frac{\pi}{4}$ et $\frac{\pi}{2}-y=\frac{\pi}{4}$, ce qui redonne bien $x=\frac{\pi}{4}$. Le réel proposé est solution.

> **Conclusion.** L'équation admet $x=\frac{\pi}{4}$ pour solution : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Le cas particulier $\cos x=-1$ correspond au seul point $(-1\,;0)$, d'angle $\pi+2k\pi$ : A est vraie. Le cas particulier $\sin x=-1$ correspond au seul point $(0\,;-1)$, d'angle $-\frac{\pi}{2}+2k\pi$ : B est vraie.

**Étape 2 — Justifier C.**
Si $x=\frac{\pi}{2}-y+2k\pi$, alors $x\equiv\frac{\pi}{2}-y\pmod{2\pi}$. Or $\cos\left(\frac{\pi}{2}-y\right)=\sin y$, donc $\cos x=\sin y$ : l'écriture donne bien des solutions de l'équation. C est vraie.

**Étape 3 — Réfuter D et conclure.**
L'équation $\cos x=\frac{3}{2}$ n'a aucune solution, car $\frac{3}{2}>1$ et $\cos x\le 1$ pour tout réel $x$. D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos x=-1 \iff x=\pi+2k\pi$, $k\in\mathbb{Z}$ », B : « $\sin x=-1 \iff x=-\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$ » et C : « L'écriture $x=\frac{\pi}{2}-y+2k\pi$, $k\in\mathbb{Z}$, donne des solutions de l'équation $\cos x=\sin y$. ».`,
    r`**Étape 1 — Repérer une solution particulière.**
On a $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$, donc $\sin\left(-\frac{\pi}{3}\right)=-\frac{\sqrt{3}}{2}$. On peut donc prendre $\beta=-\frac{\pi}{3}$ dans le théorème du sinus.

**Étape 2 — Écrire les deux familles de solutions.**
Les solutions sont
$$x=-\frac{\pi}{3}+2k\pi \quad\text{ou}\quad x=\pi-\left(-\frac{\pi}{3}\right)+2k\pi=\frac{4\pi}{3}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Sélectionner celles de $[-2\pi\,;2\pi]$.**
Première famille : $k=0$ donne $-\frac{\pi}{3}$ et $k=1$ donne $\frac{5\pi}{3}$ ; pour $k=-1$, $-\frac{7\pi}{3}<-2\pi$. Seconde famille : $k=0$ donne $\frac{4\pi}{3}$ et $k=-1$ donne $\frac{4\pi}{3}-2\pi=-\frac{2\pi}{3}$ ; pour $k=1$, $\frac{10\pi}{3}>2\pi$. On obtient donc $-\frac{\pi}{3}$, $\frac{5\pi}{3}$, $-\frac{2\pi}{3}$ et $\frac{4\pi}{3}$, soit $4$ solutions.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions dans $[-2\pi\,;2\pi]$.`,
  ],
  "1re-trigonometrie-p5-s0": [
    r`**Étape 1 — Retrouver la formule d'addition du cosinus.**
La formule du cours pour le cosinus d'une somme est $\cos(a+b)=\cos a\cos b-\sin a\sin b$. Le signe entre les deux produits est un moins.
**Étape 2 — Éliminer les autres propositions.**
B correspond à $\cos(a-b)$, qui comporte un signe plus. C et D mélangent sinus et cosinus : ce sont des expressions qui ressemblent à la formule du sinus et non à celle du cosinus.
**Étape 3 — Conclure.**
Seule la proposition A reproduit exactement le théorème.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos(a+b)=\cos a\cos b-\sin a\sin b$ ».`,
    r`**Étape 1 — Énoncer la règle.**
Pour le sinus d'une somme, on additionne les deux produits croisés : $\sin(a+b)=\sin a\cos b+\cos a\sin b$.
**Étape 2 — Comparer avec les distracteurs.**
A est la formule de $\sin(a-b)$, avec un signe moins. C additionne deux produits $\sin a\sin b$ et $\cos a\cos b$ qui n'apparaissent pas dans la formule du sinus. D est la formule de $\cos(a+b)$.
**Étape 3 — Conclure.**
La proposition B est la seule à donner la bonne formule.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin(a+b)=\sin a\cos b+\cos a\sin b$ ».`,
    r`**Étape 1 — Appliquer la formule $\sin(a-b)=\sin a\cos b-\cos a\sin b$.**
Avec $a=\frac{\pi}{2}$ et $b=\frac{\pi}{3}$ :
$$\sin\left(\frac{\pi}{2}-\frac{\pi}{3}\right)=\sin\frac{\pi}{2}\cos\frac{\pi}{3}-\cos\frac{\pi}{2}\sin\frac{\pi}{3}.$$
**Étape 2 — Remplacer par les valeurs remarquables.**
On a $\sin\frac{\pi}{2}=1$, $\cos\frac{\pi}{3}=\frac{1}{2}$ et $\cos\frac{\pi}{2}=0$, donc $\sin\left(\frac{\pi}{2}-\frac{\pi}{3}\right)=1\times\frac{1}{2}-0\times\frac{\sqrt3}{2}=\frac{1}{2}$.
**Étape 3 — Vérifier.**
$\frac{\pi}{2}-\frac{\pi}{3}=\frac{\pi}{6}$ et $\sin\frac{\pi}{6}=\frac{1}{2}$ : le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Se remémorer la formule correcte.**
La formule du sinus d'une différence est $\sin(a-b)=\sin a\cos b-\cos a\sin b$ : c'est un signe moins entre les deux produits croisés.
**Étape 2 — Analyser l'égalité proposée.**
L'énoncé comporte un signe plus : le membre de droite est en réalité $\sin(a+b)$. Les deux membres ne sont donc pas égaux en général.
**Étape 3 — Donner un contre-exemple.**
Pour $a=b=\frac{\pi}{4}$ : $\sin(a-b)=\sin 0=0$, tandis que $\sin a\cos b+\cos a\sin b=\sin(a+b)=\sin\frac{\pi}{2}=1$. Les deux membres diffèrent, donc l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier la structure.**
L'expression $\sin a\cos b-\cos a\sin b$ est un produit croisé sinus-cosinus affecté d'un signe moins. C'est la forme de la formule du sinus d'une différence.
**Étape 2 — Comparer aux formules connues.**
$\sin(a-b)=\sin a\cos b-\cos a\sin b$ : c'est exactement l'expression proposée. $\sin(a+b)$ comporterait un signe plus. $\cos(a-b)$ et $\cos(a+b)$ font intervenir les produits $\cos a\cos b$ et $\sin a\sin b$, absents ici.
**Étape 3 — Conclure.**
L'expression est donc $\sin(a-b)$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin(a-b)$ ».`,
    r`**Étape 1 — Appliquer la formule de $\cos(a+b)$.**
Avec $a=\frac{\pi}{4}$ et $b=\frac{\pi}{6}$ :
$$\cos\left(\frac{\pi}{4}+\frac{\pi}{6}\right)=\cos\frac{\pi}{4}\cos\frac{\pi}{6}-\sin\frac{\pi}{4}\sin\frac{\pi}{6}.$$
**Étape 2 — Remplacer par les valeurs remarquables.**
On a $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$ et $\sin\frac{\pi}{6}=\frac{1}{2}$. L'expression vaut donc $\frac{\sqrt2}{2}\times\frac{\sqrt3}{2}-\frac{\sqrt2}{2}\times\frac{1}{2}=\frac{\sqrt6}{4}-\frac{\sqrt2}{4}=\frac{\sqrt6-\sqrt2}{4}$.
**Étape 3 — Éliminer les autres propositions.**
A correspond à $\cos\left(\frac{\pi}{4}-\frac{\pi}{6}\right)$, avec un signe plus. C est l'opposé de B, donc négatif, alors que $\frac{\pi}{4}+\frac{\pi}{6}=\frac{5\pi}{12}$ est un angle aigu de cosinus positif. D ne correspond ni aux valeurs ni aux coefficients obtenus.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Appliquer la formule d'addition.**
$$\sin\left(\frac{\pi}{4}+\frac{\pi}{4}\right)=\sin\frac{\pi}{4}\cos\frac{\pi}{4}+\cos\frac{\pi}{4}\sin\frac{\pi}{4}.$$
**Étape 2 — Calculer.**
Comme $\sin\frac{\pi}{4}=\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, chaque produit vaut $\frac{\sqrt2}{2}\times\frac{\sqrt2}{2}=\frac{2}{4}=\frac{1}{2}$. La somme vaut donc $\frac{1}{2}+\frac{1}{2}=1$.
**Étape 3 — Vérifier.**
$\frac{\pi}{4}+\frac{\pi}{4}=\frac{\pi}{2}$ et $\sin\frac{\pi}{2}=1$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
La formule d'addition pour le cosinus d'une différence est $\cos(a-b)=\cos a\cos b+\sin a\sin b$ : le signe entre les deux produits est un plus.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé donne un signe moins. Or $\cos a\cos b-\sin a\sin b=\cos(a+b)$, et non $\cos(a-b)$. L'égalité proposée est donc fausse.
**Étape 3 — Donner un contre-exemple.**
Avec $a=b=\frac{\pi}{3}$ : $\cos(a-b)=\cos 0=1$, tandis que $\cos a\cos b-\sin a\sin b=\frac{1}{4}-\frac{3}{4}=-\frac{1}{2}$. Les deux membres diffèrent bien.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Comparer aux formules d'addition.**
On sait que $\cos(a-b)=\cos a\cos b+\sin a\sin b$ et que $\cos(a+b)=\cos a\cos b-\sin a\sin b$.
**Étape 2 — Choisir la bonne formule.**
L'expression proposée comporte un signe plus entre les deux produits : elle correspond donc à $\cos(a-b)$.
**Étape 3 — Éliminer les autres propositions.**
B correspondrait au signe moins. C et D feraient intervenir un produit croisé $\sin a\cos b$ et $\cos a\sin b$, absent de l'expression. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos(a-b)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A est exactement la formule de $\cos(a+b)$. B est la formule de $\sin(a-b)$, avec le signe moins entre les produits croisés. A et B sont vraies.
**Étape 2 — Réfuter C et D.**
C est fausse : $\cos(a-b)=\cos a\cos b+\sin a\sin b$, avec un signe plus. D est fausse : $\sin(a+b)=\sin a\cos b+\cos a\sin b$ ; l'écriture proposée mélange les produits et ne correspond à aucune formule d'addition.
**Étape 3 — Conclure.**
Seules les égalités A et B sont correctes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(a+b)=\cos a\cos b-\sin a\sin b$ » et la proposition B : « $\sin(a-b)=\sin a\cos b-\cos a\sin b$ ».`,
    r`**Étape 1 — Calculer $\sin a$.**
Comme $a\in\left[0\,;\frac{\pi}{2}\right]$, on a $\sin a\ge 0$. Or $\sin^2 a=1-\cos^2 a=1-\frac{1}{9}=\frac{8}{9}$, donc $\sin a=\frac{\sqrt8}{3}=\frac{2\sqrt2}{3}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\cos\left(a+\frac{\pi}{3}\right)=\cos a\cos\frac{\pi}{3}-\sin a\sin\frac{\pi}{3}=\frac{1}{3}\times\frac{1}{2}-\frac{2\sqrt2}{3}\times\frac{\sqrt3}{2}.$$
**Étape 3 — Simplifier et choisir.**
Le second produit vaut $\frac{2\sqrt6}{6}=\frac{\sqrt6}{3}$. Donc $\cos\left(a+\frac{\pi}{3}\right)=\frac{1}{6}-\frac{\sqrt6}{3}=\frac{1-2\sqrt6}{6}$. B a le mauvais signe, C confond $\sqrt6$ et $\sqrt2$, D oublie un facteur $2$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1-2\sqrt6}{6}$ ».`,
    r`**Étape 1 — Calculer $\cos a$.**
Pour $a\in\left[0\,;\frac{\pi}{2}\right]$, on a $\cos a\ge 0$. Or $\cos^2 a=1-\sin^2 a=1-\frac{9}{25}=\frac{16}{25}$, donc $\cos a=\frac{4}{5}$.
**Étape 2 — Développer $\cos(a+\pi)$.**
$$\cos(a+\pi)=\cos a\cos\pi-\sin a\sin\pi=\cos a\times(-1)-\sin a\times 0=-\cos a.$$
**Étape 3 — Remplacer et vérifier.**
On obtient $\cos(a+\pi)=-\frac{4}{5}=-0{,}8$. C'est cohérent : ajouter $\pi$ à un angle revient à prendre le point symétrique par rapport à l'origine sur le cercle trigonométrique, ce qui change le signe du cosinus.

> **Conclusion.** La réponse est $\boxed{-0.8}$.`,
    r`**Étape 1 — Développer chaque cosinus.**
On écrit $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et $\cos(a-b)=\cos a\cos b+\sin a\sin b$.
**Étape 2 — Additionner les deux égalités.**
En ajoutant membre à membre, les termes $-\sin a\sin b$ et $+\sin a\sin b$ s'annulent. Il reste $2\cos a\cos b$.
**Étape 3 — Conclure.**
L'égalité est vraie pour tous réels $a$ et $b$ : c'est une conséquence directe des formules d'addition.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître $\cos(a+b)$.**
L'expression $\cos a\cos b-\sin a\sin b$ est égale à $\cos(a+b)$. Ici $a+b=\frac{\pi}{3}+\frac{2\pi}{3}=\pi$, donc l'expression vaut $\cos\pi=-1$.
**Étape 2 — Vérifier par le calcul direct.**
On a $\cos\frac{\pi}{3}=\frac{1}{2}$, $\cos\frac{2\pi}{3}=-\frac{1}{2}$, $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$. Le premier produit vaut $-\frac{1}{4}$ et le second $\frac{3}{4}$, donc la différence vaut $-\frac{1}{4}-\frac{3}{4}=-1$.
**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $\sin a$.**
On sait que $\cos a=\frac{3}{5}$ et que $a\in\left[\frac{3\pi}{2}\,;\,2\pi\right]$, un intervalle où le sinus est négatif. Comme $\sin^2 a=1-\frac{9}{25}=\frac{16}{25}$, on obtient $\sin a=-\frac{4}{5}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\cos\left(a+\frac{\pi}{2}\right)=\cos a\cos\frac{\pi}{2}-\sin a\sin\frac{\pi}{2}=\cos a\times 0-\sin a\times 1=-\sin a.$$
**Étape 3 — Remplacer et choisir.**
Ainsi $\cos\left(a+\frac{\pi}{2}\right)=-\left(-\frac{4}{5}\right)=\frac{4}{5}$. A donne l'opposé, C et D oublient le sinus ou le signe. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{4}{5}$ ».`,
    r`**Étape 1 — Calculer $\sin b$.**
Comme $b\in\left[\frac{\pi}{2}\,;\,\pi\right]$, on a $\sin b\ge 0$. Or $\sin^2 b=1-\cos^2 b=1-\frac{16}{25}=\frac{9}{25}$, donc $\sin b=\frac{3}{5}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\sin(a+b)=\sin a\cos b+\cos a\sin b=\frac{4}{5}\times\left(-\frac{4}{5}\right)+\frac{3}{5}\times\frac{3}{5}.$$
**Étape 3 — Calculer et vérifier.**
On obtient $-\frac{16}{25}+\frac{9}{25}=-\frac{7}{25}=-0{,}28$. Le signe est cohérent : $a$ est aigu et $b$ est obtus, leur somme peut être proche de $\pi$, dont le sinus est négatif.

> **Conclusion.** La réponse est $\boxed{-0.28}$.`,
    r`**Étape 1 — Développer chaque sinus.**
On a $\sin(a+b)=\sin a\cos b+\cos a\sin b$ et $\sin(a-b)=\sin a\cos b-\cos a\sin b$.
**Étape 2 — Additionner membre à membre.**
Les termes $+\cos a\sin b$ et $-\cos a\sin b$ s'annulent : il reste deux fois $\sin a\cos b$.
**Étape 3 — Éliminer les autres propositions.**
A correspondrait à $\sin(a+b)-\sin(a-b)$. B et C sont fausses : les produits $\sin a\sin b$ et $\cos a\cos b$ n'apparaissent pas dans les formules d'addition du sinus. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $2\sin a\cos b$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en additionnant $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et $\cos(a-b)=\cos a\cos b+\sin a\sin b$, les termes en $\sin a\sin b$ s'annulent ; il reste $2\cos a\cos b$. B : de même, $\sin(a+b)+\sin(a-b)=2\sin a\cos b$. A et B sont vraies.
**Étape 2 — Vérifier C et réfuter D.**
C : $\cos(a+b)-\cos(a-b)=-2\sin a\sin b$, vraie. D : $\sin(a+b)-\sin(a-b)=2\cos a\sin b$, et non $2\cos a\cos b$ ; D est fausse.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(a+b)+\cos(a-b)=2\cos a\cos b$ », la proposition B : « $\sin(a+b)+\sin(a-b)=2\sin a\cos b$ » et la proposition C : « $\cos(a+b)-\cos(a-b)=-2\sin a\sin b$ ».`,
    r`**Étape 1 — Transformer la somme.**
En développant les deux cosinus, on a $\cos(a+b)+\cos(a-b)=2\cos a\cos b$ : les termes en $\sin a\sin b$ s'annulent.
**Étape 2 — Remplacer par les valeurs données.**
On obtient $2\times\frac{3}{5}\times\frac{4}{5}=\frac{24}{25}$.
**Étape 3 — Écrire en décimal.**
$\frac{24}{25}=\frac{96}{100}=0{,}96$. Le résultat est compris entre $-2$ et $2$, ce qui est cohérent avec une somme de deux cosinus.

> **Conclusion.** La réponse est $\boxed{0.96}$.`,
    r`**Étape 1 — Calculer $a+b$ et $a-b$.**
On a $a+b=\frac{5\pi}{6}+\frac{\pi}{6}=\pi$ et $a-b=\frac{5\pi}{6}-\frac{\pi}{6}=\frac{4\pi}{6}=\frac{2\pi}{3}$.
**Étape 2 — Évaluer A, B et C.**
A : $\cos(a+b)=\cos\pi=-1$, vraie. B : $\sin(a+b)=\sin\pi=0$, vraie. C : $\sin(a-b)=\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$, qui n'est pas égal à $\frac{1}{2}$ ; C est fausse.
**Étape 3 — Évaluer D et conclure.**
D : $\cos(a-b)=\cos\frac{2\pi}{3}=-\frac{1}{2}$, vraie. On peut aussi retrouver ces valeurs avec les formules d'addition. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(a+b)=-1$ », la proposition B : « $\sin(a+b)=0$ » et la proposition D : « $\cos(a-b)=-\frac{1}{2}$ ».`,
  ],
  "1re-trigonometrie-p5-s1": [
    r`**Étape 1 — Se placer dans le repère.**
Le plan est muni du repère orthonormé direct $(O;I;J)$ et $\mathcal{C}$ est le cercle trigonométrique, de centre $O$ et de rayon $1$.
**Étape 2 — Lire les coordonnées.**
Le point $A$ de $\mathcal{C}$ associé à l'angle $a$ a pour abscisse $\cos a$ et pour ordonnée $\sin a$ : $A(\cos a\,;\sin a)$.
**Étape 3 — Éliminer les autres propositions.**
B inverse abscisse et ordonnée. C change le signe de l'ordonnée, ce qui correspond à un angle opposé. D change le signe de l'abscisse. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(\cos a\,;\sin a)$ ».`,
    r`**Étape 1 — Se placer dans le repère.**
Le point $B$ appartient au cercle trigonométrique : ses coordonnées sont l'abscisse et l'ordonnée de ce point dans le repère orthonormé direct $(O;I;J)$.
**Étape 2 — Lire les coordonnées.**
Par définition du cercle trigonométrique, le point d'angle $a+b$ a pour coordonnées $(\cos(a+b)\,;\sin(a+b))$.
**Étape 3 — Éliminer les autres propositions.**
A inverse abscisse et ordonnée. C change le signe de l'ordonnée. D échange abscisse et ordonnée avec un signe. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(\cos(a+b)\,;\sin(a+b))$ ».`,
    r`**Étape 1 — Identifier l'angle entre les vecteurs.**
$A$ est d'angle $\frac{\pi}{3}$ et $B$ d'angle $\frac{2\pi}{3}$. L'angle orienté $(\overrightarrow{OA},\overrightarrow{OB})$ a pour mesure $\frac{2\pi}{3}-\frac{\pi}{3}=\frac{\pi}{3}=b$.
**Étape 2 — Utiliser le produit scalaire par l'angle.**
Les vecteurs $\overrightarrow{OA}$ et $\overrightarrow{OB}$ sont unitaires, donc $\overrightarrow{OA}\cdot\overrightarrow{OB}=1\times1\times\cos\frac{\pi}{3}=\frac{1}{2}$.
**Étape 3 — Vérifier par les coordonnées.**
$A\left(\frac{1}{2}\,;\frac{\sqrt3}{2}\right)$ et $B\left(-\frac{1}{2}\,;\frac{\sqrt3}{2}\right)$, donc le produit vaut $\frac{1}{2}\times\left(-\frac{1}{2}\right)+\frac{\sqrt3}{2}\times\frac{\sqrt3}{2}=-\frac{1}{4}+\frac{3}{4}=\frac{1}{2}$.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la configuration.**
$A$ et $B$ sont sur le cercle trigonométrique, donc $\overrightarrow{OA}$ et $\overrightarrow{OB}$ sont deux vecteurs de norme $1$. L'angle orienté entre ces vecteurs a pour mesure $b$.
**Étape 2 — Appliquer la formule du produit scalaire.**
$\overrightarrow{OA}\cdot\overrightarrow{OB}=\overrightarrow{OA}\cdot\overrightarrow{OB}\times\cos b$ n'est pas la bonne écriture : avec les normes, on a $\overrightarrow{OA}\cdot\overrightarrow{OB}=1\times1\times\cos b=\cos b$.
**Étape 3 — Conclure.**
L'affirmation est vraie pour tous réels $a$ et $b$. Le mot attendu est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire les coordonnées.**
Dans le repère orthonormé direct, $A(\cos a\,;\sin a)$ et $B(\cos(a+b)\,;\sin(a+b))$.
**Étape 2 — Appliquer la formule du produit scalaire par les coordonnées.**
$\overrightarrow{OA}\cdot\overrightarrow{OB}=x_A x_B+y_A y_B=\cos a\cos(a+b)+\sin a\sin(a+b)$.
**Étape 3 — Éliminer les autres propositions.**
A a un signe moins et un ordre inversé. B et D utilisent le produit croisé $\cos a\sin(a+b)$ ou $\sin a\cos(a+b)$, qui n'apparaît pas dans le produit scalaire par les coordonnées. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos a\cos(a+b)+\sin a\sin(a+b)$ ».`,
    r`**Étape 1 — Calculer par les coordonnées.**
Avec $A(\cos a\,;\sin a)$ et $B(\cos(a+b)\,;\sin(a+b))$, le produit scalaire vaut $\cos a\cos(a+b)+\sin a\sin(a+b)$.
**Étape 2 — Calculer par l'angle.**
Les deux vecteurs sont unitaires et l'angle orienté entre eux mesure $b$, donc $\overrightarrow{OA}\cdot\overrightarrow{OB}=1\times1\times\cos b=\cos b$.
**Étape 3 — Égaler et choisir.**
Les deux expressions sont égales : $\cos a\cos(a+b)+\sin a\sin(a+b)=\cos b$. A comporte un signe moins erroné, B échange les rôles des produits, C donne $\sin b$ au lieu de $\cos b$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos a\cos(a+b)+\sin a\sin(a+b)=\cos b$ ».`,
    r`**Étape 1 — Identifier l'angle $b$.**
Ici $a=\frac{\pi}{2}$ et $b=\frac{2\pi}{3}$. Le point $B$ a donc pour angle $\frac{\pi}{2}+\frac{2\pi}{3}=\frac{3\pi}{6}+\frac{4\pi}{6}=\frac{7\pi}{6}$.
**Étape 2 — Calculer par l'angle.**
Les vecteurs sont unitaires et l'angle orienté entre eux mesure $b=\frac{2\pi}{3}$. Ainsi $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos\frac{2\pi}{3}=-\frac{1}{2}$.
**Étape 3 — Vérifier par les coordonnées.**
$A(0\,;1)$ et $B\left(-\frac{\sqrt3}{2}\,;-\frac{1}{2}\right)$. Le produit vaut $0\times\left(-\frac{\sqrt3}{2}\right)+1\times\left(-\frac{1}{2}\right)=-\frac{1}{2}=-0{,}5$.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Principe de la substitution.**
Dans les formules d'addition pour $a+b$, on remplace $b$ par $-b$ pour obtenir celles avec $a-b$.
**Étape 2 — Utiliser parité et imparité.**
Le cosinus est pair : $\cos(-b)=\cos b$. Le sinus est impair : $\sin(-b)=-\sin b$. Par exemple $\sin(a+(-b))=\sin a\cos(-b)+\cos a(-\sin b)$, soit $\sin(a-b)=\sin a\cos b-\cos a\sin b$.
**Étape 3 — Conclure.**
Le procédé décrit donne bien les formules avec $a-b$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Remplacer $b$ par $-b$ dans $\cos(a+b)$.**
$$\cos(a-b)=\cos(a+(-b))=\cos a\cos(-b)-\sin a\sin(-b).$$
**Étape 2 — Utiliser les symétries.**
Le cosinus est pair ($\cos(-b)=\cos b$) et le sinus est impair ($\sin(-b)=-\sin b$), donc $\cos(a-b)=\cos a\cos b-\sin a\times(-\sin b)=\cos a\cos b+\sin a\sin b$.
**Étape 3 — Éliminer les autres propositions.**
A correspond à $\cos(a+b)$, avec le signe moins. C et D sont les formules du sinus. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos a\cos b+\sin a\sin b$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : le repère orthonormé direct est celui choisi pour la démonstration, vrai. B : $A$ et $B$ sont sur le cercle trigonométrique, donc $\overrightarrow{OA}$ et $\overrightarrow{OB}$ ont pour norme $1$, vrai.
**Étape 2 — Vérifier C et réfuter D.**
C : $A$ est d'angle $a$ et $B$ d'angle $a+b$, donc l'angle orienté entre les vecteurs mesure $(a+b)-a=b$, vrai. D : le produit scalaire vaut $1\times1\times\cos b=\cos b$, et non $\sin b$ ; D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le repère $(O;I;J)$ est orthonormé direct. », la proposition B : « Les vecteurs $\overrightarrow{OA}$ et $\overrightarrow{OB}$ ont pour norme $1$. » et la proposition C : « L'angle orienté entre $\overrightarrow{OA}$ et $\overrightarrow{OB}$ a pour mesure $b$. ».`,
    r`**Étape 1 — Faire le remplacement.**
Dans $\sin(a+b)=\sin a\cos b+\cos a\sin b$, on remplace $b$ par $-b$ : $\sin(a-b)=\sin a\cos(-b)+\cos a\sin(-b)$.
**Étape 2 — Utiliser l'imparité du sinus.**
On sait que $\cos(-b)=\cos b$ et que $\sin(-b)=-\sin b$. Donc $\sin(a-b)=\sin a\cos b-\cos a\sin b$.
**Étape 3 — Éliminer les autres propositions.**
A garde le signe plus de $\sin(a+b)$. B et C sont des expressions obtenues par des erreurs de signe ou qui mélangent sinus et sinus. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin(a-b)=\sin a\cos b-\cos a\sin b$ ».`,
    r`**Étape 1 — Calculer l'angle $b$.**
On a $a=\frac{\pi}{4}$ et l'angle de $B$ est $\frac{5\pi}{4}$, donc $b=\frac{5\pi}{4}-\frac{\pi}{4}=\pi$.
**Étape 2 — Appliquer la propriété du produit scalaire.**
Les vecteurs sont unitaires et l'angle entre eux mesure $b=\pi$, donc $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos\pi=-1$.
**Étape 3 — Vérifier par les coordonnées.**
$A\left(\frac{\sqrt2}{2}\,;\frac{\sqrt2}{2}\right)$ et $B\left(-\frac{\sqrt2}{2}\,;-\frac{\sqrt2}{2}\right)$. Le produit vaut $-\frac{1}{2}-\frac{1}{2}=-1$, ce qui confirme le résultat.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Lire les coordonnées après rotation.**
Le point du cercle trigonométrique d'angle $x$ a pour coordonnées $(\cos x\,;\sin x)$. Après une rotation d'un quart de tour dans le sens direct, on obtient le point d'angle $x+\frac{\pi}{2}$, de coordonnées $(-\sin x\,;\cos x)$.
**Étape 2 — Identifier abscisse et ordonnée.**
On en déduit $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ et $\sin\left(x+\frac{\pi}{2}\right)=\cos x$.
**Étape 3 — Conclure.**
L'énoncé donne $\cos\left(x+\frac{\pi}{2}\right)=\sin x$, ce qui est faux : il manque le signe moins. Le mot attendu est « faux ».

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer le produit scalaire par les coordonnées.**
Avec $A\left(\frac{1}{2}\,;\frac{\sqrt3}{2}\right)$ et $B\left(-\frac{\sqrt3}{2}\,;\frac{1}{2}\right)$ :
$$\overrightarrow{OA}\cdot\overrightarrow{OB}=\frac{1}{2}\times\left(-\frac{\sqrt3}{2}\right)+\frac{\sqrt3}{2}\times\frac{1}{2}=-\frac{\sqrt3}{4}+\frac{\sqrt3}{4}=0.$$
**Étape 2 — Interpréter par les angles.**
$A$ correspond à l'angle $\frac{\pi}{3}$ et $B$ à l'angle $\frac{5\pi}{6}$. L'angle entre les vecteurs vaut $\frac{5\pi}{6}-\frac{\pi}{3}=\frac{\pi}{2}$, et $\cos\frac{\pi}{2}=0$.
**Étape 3 — Conclure.**
Les deux méthodes donnent un produit scalaire nul : les vecteurs sont orthogonaux.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Effet de la rotation sur les coordonnées.**
Le point d'angle $x$ a pour coordonnées $(\cos x\,;\sin x)$. Une rotation d'un quart de tour dans le sens direct l'envoie sur le point d'angle $x+\frac{\pi}{2}$, de coordonnées $(-\sin x\,;\cos x)$.
**Étape 2 — Écrire les deux égalités.**
On lit l'abscisse et l'ordonnée : $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ et $\sin\left(x+\frac{\pi}{2}\right)=\cos x$.
**Étape 3 — Choisir la proposition.**
L'égalité qui traduit le passage du cosinus au sinus est $\sin\left(x+\frac{\pi}{2}\right)=\cos x$ : proposition A. B a le mauvais signe, C est fausse (le cosinus décalé vaut $-\sin x$) et D est sans rapport.

> **Conclusion.** La bonne réponse est la proposition A : « $\sin\left(x+\frac{\pi}{2}\right)=\cos x$ ».`,
    r`**Étape 1 — Calculer l'angle entre les vecteurs.**
$A$ est d'angle $\frac{\pi}{6}$ et $B$ d'angle $\frac{5\pi}{12}$. La mesure de l'angle orienté $(\overrightarrow{OA},\overrightarrow{OB})$ est $b=\frac{5\pi}{12}-\frac{\pi}{6}=\frac{5\pi}{12}-\frac{2\pi}{12}=\frac{3\pi}{12}=\frac{\pi}{4}$.
**Étape 2 — Calculer le produit scalaire exact.**
Les vecteurs sont unitaires : $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$.
**Étape 3 — Arrondir au centième.**
$\frac{\sqrt2}{2}\approx 0{,}7071$. Le chiffre des centièmes est $0$ et le chiffre suivant est $7$, donc on arrondit à $0{,}71$.

> **Conclusion.** La réponse est $\boxed{0.71}$.`,
    r`**Étape 1 — Transformer les termes décalés.**
Pour tout réel $a$, le point d'angle $a+\frac{\pi}{2}$ a pour coordonnées $(-\sin a\,;\cos a)$. Donc $\cos\left(a+\frac{\pi}{2}\right)=-\sin a$ et $\sin\left(a+\frac{\pi}{2}\right)=\cos a$.
**Étape 2 — Remplacer dans l'expression.**
$$\cos\left(a+\frac{\pi}{2}\right)\cos b-\sin\left(a+\frac{\pi}{2}\right)\sin b=-\sin a\cos b-\cos a\sin b.$$
**Étape 3 — Factoriser par $-1$ et choisir.**
L'expression vaut $-(\sin a\cos b+\cos a\sin b)=-\sin(a+b)$. A et B donnent le sinus d'une différence ou de la somme sans signe, D donne un cosinus. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $-\sin(a+b)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en remplaçant $b$ par $-b$ dans $\cos(a+b)$ et en utilisant la parité du cosinus, on obtient $\cos(a-b)=\cos a\cos b+\sin a\sin b$, vrai. B : de même, $\sin(a-b)=\sin a\cos b-\cos a\sin b$, vrai.
**Étape 2 — Réfuter C.**
C est fausse : la fonction sinus est impaire, ce qui s'écrit $\sin(-b)=-\sin b$ ; le mot « paire » est erroné.
**Étape 3 — Vérifier D et conclure.**
D : le cosinus est pair, donc $\cos(-b)=\cos b$ pour tout réel $b$, vrai. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous réels $a$ et $b$, $\cos(a-b)=\cos a\cos b+\sin a\sin b$. », la proposition B : « Pour tous réels $a$ et $b$, $\sin(a-b)=\sin a\cos b-\cos a\sin b$. » et la proposition D : « Pour tout réel $b$, $\cos(-b)=\cos b$. ».`,
    r`**Étape 1 — Traduire le produit scalaire.**
$A$ est d'angle $\frac{\pi}{6}$ et $B$ d'angle $\frac{\pi}{6}+b$, donc l'angle orienté entre $\overrightarrow{OA}$ et $\overrightarrow{OB}$ mesure $b$. Les vecteurs étant unitaires, $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos b$.
**Étape 2 — Résoudre $\cos b=\frac{1}{2}$.**
L'énoncé donne $\cos b=\frac{1}{2}$. Sur l'intervalle $\left]0\,;\,\pi\right[$, la seule solution est $b=\frac{\pi}{3}$.
**Étape 3 — Identifier $k$.**
Ainsi $b=\frac{\pi}{k}$ avec $k=3$. L'entier cherché est donc $3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $A$ est d'angle $\frac{\pi}{3}$, donc ses coordonnées sont $\left(\cos\frac{\pi}{3}\,;\sin\frac{\pi}{3}\right)=\left(\frac{1}{2}\,;\frac{\sqrt3}{2}\right)$, vrai. Pour B : $B$ est d'angle $\frac{\pi}{3}+\frac{\pi}{2}=\frac{5\pi}{6}$, donc $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos b=\cos\frac{\pi}{2}=0$, vrai.
**Étape 2 — Réfuter C.**
Les coordonnées de $B$ sont $\left(\cos\frac{5\pi}{6}\,;\sin\frac{5\pi}{6}\right)=\left(-\frac{\sqrt3}{2}\,;\frac{1}{2}\right)$. L'abscisse proposée est positive : C est fausse.
**Étape 3 — Vérifier D et conclure.**
D : le produit scalaire est nul et les vecteurs sont non nuls, donc les droites $(OA)$ et $(OB)$ sont perpendiculaires, vrai. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A$ a pour coordonnées $\left(\frac{1}{2}\,;\,\frac{\sqrt3}{2}\right)$. », la proposition B : « $\overrightarrow{OA}\cdot\overrightarrow{OB}=0$. » et la proposition D : « Les droites $(OA)$ et $(OB)$ sont perpendiculaires. ».`,
  ],
  "1re-trigonometrie-p5-s2": [
    r`**Étape 1 — Poser $b=a$ dans la formule d'addition.**
On sait que $\cos(a+b)=\cos a\cos b-\sin a\sin b$ pour tous réels $a$ et $b$. En choisissant $b=a$, le membre de gauche devient $\cos(a+a)=\cos 2a$.
**Étape 2 — Remplacer dans le membre de droite.**
Le membre de droite devient $\cos a\cos a-\sin a\sin a=\cos^2 a-\sin^2 a$. On obtient donc $\cos 2a=\cos^2 a-\sin^2 a$.
**Étape 3 — Éliminer les autres propositions.**
A utilise un signe plus, ce qui donnerait $\cos^2 a+\sin^2 a=1$. C est l'opposé de la bonne formule. D est la formule de $\sin 2a$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos 2a=\cos^2 a-\sin^2 a$ ».`,
    r`**Étape 1 — Poser $b=a$ dans la formule du sinus.**
On sait que $\sin(a+b)=\sin a\cos b+\cos a\sin b$. Avec $b=a$, le membre de gauche vaut $\sin(a+a)=\sin 2a$.
**Étape 2 — Simplifier le membre de droite.**
On obtient $\sin a\cos a+\cos a\sin a=2\sin a\cos a$. Donc $\sin 2a=2\sin a\cos a$.
**Étape 3 — Éliminer les autres propositions.**
A oublie le facteur $\cos a$. B est la formule de $\cos 2a$. D vaut $1$ pour tout $a$, ce qui ne peut pas être $\sin 2a$ puisque par exemple $\sin\pi=0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin 2a=2\sin a\cos a$ ».`,
    r`**Étape 1 — Écrire la formule de duplication.**
Pour tout réel $a$, $\cos 2a=2\cos^2 a-1$. En prenant $a=\frac{\pi}{3}$, on obtient $2a=\frac{2\pi}{3}$.
**Étape 2 — Remplacer $\cos\frac{\pi}{3}$ par sa valeur.**
Comme $\cos\frac{\pi}{3}=\frac{1}{2}$ :
$$\cos\frac{2\pi}{3}=2\times\left(\frac{1}{2}\right)^2-1=2\times\frac{1}{4}-1=\frac{1}{2}-1=-\frac{1}{2}.$$
**Étape 3 — Vérifier.**
$\frac{2\pi}{3}$ est un angle dont le cosinus vaut bien $-0{,}5$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Écrire la formule de duplication du cosinus.**
Pour tout réel $a$, $\cos 2a=1-2\sin^2 a$.
**Étape 2 — Isoler $\sin^2 a$.**
On retranche $1$ puis on divise par $-2$ : $1-\cos 2a=2\sin^2 a$, donc $\sin^2 a=\frac{1-\cos 2a}{2}$.
**Étape 3 — Vérifier sur un exemple et conclure.**
Pour $x=\frac{\pi}{4}$ : $\sin^2\frac{\pi}{4}=\frac{1}{2}$ et $\frac{1-\cos\frac{\pi}{2}}{2}=\frac{1-0}{2}=\frac{1}{2}$. En remplaçant $a$ par $x$, on obtient donc exactement la formule énoncée : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Relier l'expression à une formule connue.**
La formule de duplication du cosinus donne $\cos 2a=\cos^2 a-\sin^2 a$. Comme $\sin^2 a=1-\cos^2 a$, on a $\cos 2a=\cos^2 a-(1-\cos^2 a)=2\cos^2 a-1$.
**Étape 2 — Conclure sur l'expression.**
Ainsi $2\cos^2 a-1=\cos 2a$ pour tout réel $a$.
**Étape 3 — Éliminer les autres propositions.**
B correspond à $\sin 2a=2\sin a\cos a$, qui n'est pas égal à $2\cos^2 a-1$. C est l'opposé de $\cos 2a$. D est une expression voisine de $\sin^2 a$ et ne convient pas. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos 2a$ ».`,
    r`**Étape 1 — Choisir la formule adaptée.**
On connaît $\cos a=\frac{1}{3}$ et on cherche $\cos 2a$. La formule $\cos 2a=2\cos^2 a-1$ utilise uniquement $\cos a$.
**Étape 2 — Calculer.**
$$\cos 2a=2\times\left(\frac{1}{3}\right)^2-1=2\times\frac{1}{9}-1=\frac{2}{9}-\frac{9}{9}=-\frac{7}{9}.$$
**Étape 3 — Éliminer les autres propositions.**
A est l'opposé du résultat (erreur de signe). B et C proviennent d'erreurs de calcul ou de l'oubli du carré. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{7}{9}$ ».`,
    r`**Étape 1 — Choisir la formule.**
On connaît $\sin a=\frac{1}{4}$ et on cherche $\cos 2a$. La formule $\cos 2a=1-2\sin^2 a$ ne fait intervenir que $\sin a$.
**Étape 2 — Calculer.**
$$\cos 2a=1-2\times\left(\frac{1}{4}\right)^2=1-2\times\frac{1}{16}=1-\frac{1}{8}=\frac{7}{8}.$$
**Étape 3 — Écrire le résultat.**
$\frac{7}{8}=0{,}875$. L'appartenance de $a$ à $\left[0\,;\frac{\pi}{2}\right]$ n'intervient pas, car $\cos 2a$ ne dépend que de $\sin^2 a$.

> **Conclusion.** La réponse est $\boxed{0.875}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
Pour tout réel $a$, la formule de duplication du sinus est $\sin 2a=2\sin a\cos a$.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $\sin 2a=\sin a\cos a$ : il manque le facteur $2$. L'égalité est donc fausse en général.
**Étape 3 — Donner un contre-exemple.**
Pour $a=\frac{\pi}{4}$ : $\sin 2a=\sin\frac{\pi}{2}=1$, tandis que $\sin a\cos a=\frac{\sqrt2}{2}\times\frac{\sqrt2}{2}=\frac{1}{2}$. Les deux membres diffèrent.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Partir de la formule du cosinus double.**
On sait que $\cos 2x=2\cos^2 x-1$ pour tout réel $x$.
**Étape 2 — Isoler $\cos^2 x$.**
On ajoute $1$ aux deux membres : $2\cos^2 x=1+\cos 2x$. On divise ensuite par $2$ : $\cos^2 x=\frac{1+\cos 2x}{2}$.
**Étape 3 — Éliminer les autres propositions.**
A donne $\sin^2 x$. C et D oublient la division par $2$ ou donnent une quantité différente. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1+\cos 2x}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\cos 2a=\cos^2 a-\sin^2 a$ et $\sin^2 a=1-\cos^2 a$ donnent $\cos 2a=2\cos^2 a-1$. Vraie. B : de même, $\cos 2a=\cos^2 a-\sin^2 a=(1-\sin^2 a)-\sin^2 a=1-2\sin^2 a$. Vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $\sin(a+a)=\sin a\cos a+\cos a\sin a=2\sin a\cos a$. Vraie. D est fausse : $\cos^2 a+\sin^2 a=1$, qui n'est pas égal à $\cos 2a$ en général (pour $a=\frac{\pi}{3}$, $\cos 2a=-\frac{1}{2}$).
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos 2a=2\cos^2 a-1$ », la proposition B : « $\cos 2a=1-2\sin^2 a$ » et la proposition C : « $\sin 2a=2\sin a\cos a$ ».`,
    r`**Étape 1 — Identifier les données utiles.**
On connaît $\cos a=\frac{4}{5}$ et $\sin a=\frac{3}{5}$. La formule de duplication du sinus est $\sin 2a=2\sin a\cos a$.
**Étape 2 — Calculer.**
$$\sin 2a=2\times\frac{3}{5}\times\frac{4}{5}=\frac{2\times 3\times 4}{25}=\frac{24}{25}.$$
**Étape 3 — Éliminer les autres propositions.**
A oublie le facteur $2$. B et C correspondent à des erreurs de calcul ou de signe. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{24}{25}$ ».`,
    r`**Étape 1 — Reconnaître la formule de duplication.**
Pour tout réel $a$, $\sin 2a=2\sin a\cos a$. En prenant $a=\frac{\pi}{8}$, on obtient $2\sin\frac{\pi}{8}\cos\frac{\pi}{8}=\sin\left(2\times\frac{\pi}{8}\right)=\sin\frac{\pi}{4}$.
**Étape 2 — Calculer la valeur exacte.**
On sait que $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$.
**Étape 3 — Arrondir au centième.**
$\frac{\sqrt2}{2}\approx 0{,}7071$. Le chiffre des centièmes est $0$ et le chiffre suivant est $7$, donc l'arrondi au centième est $0{,}71$.

> **Conclusion.** La réponse est $\boxed{0.71}$.`,
    r`**Étape 1 — Relier l'expression à la duplication.**
Pour tous réels $a$ et $b$, $\cos(a+b)=\cos a\cos b-\sin a\sin b$. En prenant $b=a$, on obtient $\cos 2a=\cos^2 a-\sin^2 a$.
**Étape 2 — Appliquer à $x$.**
En remplaçant $a$ par $x$, on a $\cos^2 x-\sin^2 x=\cos 2x$ pour tout réel $x$.
**Étape 3 — Vérifier et conclure.**
Pour $x=0$ : $\cos^2 0-\sin^2 0=1-0=1$ et $\cos 0=1$. On peut aussi retrouver l'égalité avec $\cos^2 x+\sin^2 x=1$. L'égalité énoncée est donc vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $\sin x$.**
Comme $x\in\left[0\,;\frac{\pi}{2}\right]$, on a $\sin x\ge 0$. Or $\sin^2 x=1-\cos^2 x=1-\frac{1}{16}=\frac{15}{16}$, donc $\sin x=\frac{\sqrt{15}}{4}$.
**Étape 2 — Appliquer la formule de duplication.**
$$\sin 2x=2\sin x\cos x=2\times\frac{\sqrt{15}}{4}\times\frac{1}{4}=\frac{\sqrt{15}}{8}.$$
**Étape 3 — Arrondir au centième.**
$\sqrt{15}\approx 3{,}873$, donc $\frac{\sqrt{15}}{8}\approx 0{,}4841$. Le chiffre des centièmes est $8$ et le suivant est $4$, donc l'arrondi est $0{,}48$.

> **Conclusion.** La réponse est $\boxed{0.48}$.`,
    r`**Étape 1 — Utiliser la formule de $\cos^2 x$.**
On sait que $\cos^2 x=\frac{1+\cos 2x}{2}$ pour tout réel $x$.
**Étape 2 — Remplacer $\cos 2x$ par sa valeur.**
$$\cos^2 x=\frac{1+\frac{1}{3}}{2}=\frac{\frac{4}{3}}{2}=\frac{2}{3}.$$
**Étape 3 — Éliminer les autres propositions.**
A correspond à $\cos 2x$ lui-même. B et D proviennent d'une division ou d'une addition erronée. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{2}{3}$ ».`,
    r`**Étape 1 — Calculer $\cos x$.**
Pour $x\in\left[\frac{\pi}{2}\,;\pi\right]$, on a $\cos x\le 0$. Or $\cos^2 x=1-\sin^2 x=1-\frac{9}{25}=\frac{16}{25}$, donc $\cos x=-\frac{4}{5}$.
**Étape 2 — Appliquer la formule de duplication.**
$$\sin 2x=2\sin x\cos x=2\times\frac{3}{5}\times\left(-\frac{4}{5}\right)=-\frac{24}{25}.$$
**Étape 3 — Écrire en décimal.**
$-\frac{24}{25}=-0{,}96$. Le signe négatif est cohérent : $x$ est obtus, donc $2x$ est un angle dont le sinus peut être négatif.

> **Conclusion.** La réponse est $\boxed{-0.96}$.`,
    r`**Étape 1 — Factoriser l'expression.**
On reconnaît une différence de carrés :
$$\cos^4 x-\sin^4 x=(\cos^2 x)^2-(\sin^2 x)^2=(\cos^2 x-\sin^2 x)(\cos^2 x+\sin^2 x).$$
**Étape 2 — Simplifier chaque facteur.**
Le second facteur vaut $1$. Le premier est $\cos^2 x-\sin^2 x=\cos 2x$ par la formule de duplication.
**Étape 3 — Conclure.**
Ainsi $\cos^4 x-\sin^4 x=\cos 2x$. B correspondrait au sinus, C à une constante et D à un carré. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos 2x$ ».`,
    r`**Étape 1 — Vérifier A, B et D.**
A : en isolant $\cos^2 x$ dans $\cos 2x=2\cos^2 x-1$, on obtient $\cos^2 x=\frac{1+\cos 2x}{2}$. Vraie. B : en isolant $\sin^2 x$ dans $\cos 2x=1-2\sin^2 x$, on obtient $\sin^2 x=\frac{1-\cos 2x}{2}$. Vraie. D est la formule de duplication du sinus. Vraie.
**Étape 2 — Réfuter C.**
C est fausse : la formule correcte est $\cos 2x=2\cos^2 x-1$, et non $1-2\cos^2 x$, qui est l'opposé.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2 x=\frac{1+\cos 2x}{2}$ », la proposition B : « $\sin^2 x=\frac{1-\cos 2x}{2}$ » et la proposition D : « $\sin 2x=2\sin x\cos x$ ».`,
    r`**Étape 1 — Élever au carré.**
On sait que $\sin a+\cos a=\frac{1}{2}$. En élevant au carré :
$$(\sin a+\cos a)^2=\sin^2 a+2\sin a\cos a+\cos^2 a.$$
**Étape 2 — Utiliser $\cos^2 a+\sin^2 a=1$ et la duplication.**
On a $\sin^2 a+\cos^2 a=1$ et $2\sin a\cos a=\sin 2a$, donc $(\sin a+\cos a)^2=1+\sin 2a$.
**Étape 3 — Résoudre.**
Ainsi $1+\sin 2a=\left(\frac{1}{2}\right)^2=\frac{1}{4}$, donc $\sin 2a=\frac{1}{4}-1=-\frac{3}{4}=-0{,}75$.

> **Conclusion.** La réponse est $\boxed{-0.75}$.`,
    r`**Étape 1 — Calculer $\cos 2a$ et $\sin 2a$.**
Avec $\cos a=\frac{3}{5}$ et $\sin a=\frac{4}{5}$ : $\cos 2a=\cos^2 a-\sin^2 a=\frac{9}{25}-\frac{16}{25}=-\frac{7}{25}$, donc A est vraie. De plus $\sin 2a=2\sin a\cos a=2\times\frac{4}{5}\times\frac{3}{5}=\frac{24}{25}$, donc B est vraie et D est fausse.
**Étape 2 — Vérifier C.**
$\cos^2 a=\left(\frac{3}{5}\right)^2=\frac{9}{25}$. D'autre part $\frac{1+\cos 2a}{2}=\frac{1-\frac{7}{25}}{2}=\frac{\frac{18}{25}}{2}=\frac{9}{25}$. C est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos 2a=-\frac{7}{25}$ », la proposition B : « $\sin 2a=\frac{24}{25}$ » et la proposition C : « $\cos^2 a=\frac{1+\cos 2a}{2}$ ».`,
  ],
  "1re-trigonometrie-p5-s3": [
    r`**Étape 1 — Chercher une somme d'angles remarquables.**
On veut écrire $\frac{11\pi}{12}$ comme somme de deux angles dont on connaît le sinus et le cosinus. On repère que $\frac{2\pi}{3}=\frac{8\pi}{12}$ et que $\frac{\pi}{4}=\frac{3\pi}{12}$.
**Étape 2 — Additionner.**
$\frac{8\pi}{12}+\frac{3\pi}{12}=\frac{11\pi}{12}$, donc $\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$.
**Étape 3 — Éliminer les autres propositions.**
A donne $\frac{7\pi}{12}$, C donne $\frac{3\pi}{4}=\frac{9\pi}{12}$ et D donne $\frac{13\pi}{12}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{5\pi}{12}=\frac{2\pi}{12}+\frac{3\pi}{12}=\frac{\pi}{6}+\frac{\pi}{4}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\cos\frac{5\pi}{12}=\cos\left(\frac{\pi}{6}+\frac{\pi}{4}\right)=\cos\frac{\pi}{6}\cos\frac{\pi}{4}-\sin\frac{\pi}{6}\sin\frac{\pi}{4}=\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}-\frac{1}{2}\times\frac{\sqrt2}{2}=\frac{\sqrt6-\sqrt2}{4}.$$
**Étape 3 — Éliminer les autres propositions.**
A est $\cos\frac{\pi}{12}$ (ou $\sin\frac{5\pi}{12}$). B est l'opposé du résultat. D ne correspond pas aux valeurs des angles remarquables. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{7\pi}{12}=\frac{4\pi}{12}+\frac{3\pi}{12}=\frac{\pi}{3}+\frac{\pi}{4}$.
**Étape 2 — Calculer la valeur exacte.**
$$\sin\frac{7\pi}{12}=\sin\left(\frac{\pi}{3}+\frac{\pi}{4}\right)=\sin\frac{\pi}{3}\cos\frac{\pi}{4}+\cos\frac{\pi}{3}\sin\frac{\pi}{4}=\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}+\frac{1}{2}\times\frac{\sqrt2}{2}=\frac{\sqrt6+\sqrt2}{4}.$$
**Étape 3 — Arrondir au centième.**
$\sqrt6\approx 2{,}449$ et $\sqrt2\approx 1{,}414$, donc $\frac{\sqrt6+\sqrt2}{4}\approx\frac{3{,}863}{4}\approx 0{,}966$. L'arrondi au centième est $0{,}97$.

> **Conclusion.** La réponse est $\boxed{0.97}$.`,
    r`**Étape 1 — Mettre au même dénominateur.**
$\frac{\pi}{6}=\frac{2\pi}{12}$ et $\frac{\pi}{4}=\frac{3\pi}{12}$.
**Étape 2 — Additionner.**
$\frac{\pi}{6}+\frac{\pi}{4}=\frac{2\pi}{12}+\frac{3\pi}{12}=\frac{5\pi}{12}$.
**Étape 3 — Conclure.**
La décomposition proposée est exacte : elle permet d'appliquer la formule d'addition du sinus avec $a=\frac{\pi}{6}$ et $b=\frac{\pi}{4}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{11\pi}{12}=\frac{8\pi}{12}+\frac{3\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\sin\frac{11\pi}{12}=\sin\left(\frac{2\pi}{3}+\frac{\pi}{4}\right)=\sin\frac{2\pi}{3}\cos\frac{\pi}{4}+\cos\frac{2\pi}{3}\sin\frac{\pi}{4}=\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}+\left(-\frac{1}{2}\right)\times\frac{\sqrt2}{2}=\frac{\sqrt6-\sqrt2}{4}.$$
**Étape 3 — Éliminer les autres propositions.**
B est l'opposé du résultat. C est négatif alors que $\frac{11\pi}{12}$ est un angle obtus de sinus positif. D ne correspond pas aux valeurs remarquables. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\cos\frac{11\pi}{12}=\cos\left(\frac{2\pi}{3}+\frac{\pi}{4}\right)=\cos\frac{2\pi}{3}\cos\frac{\pi}{4}-\sin\frac{2\pi}{3}\sin\frac{\pi}{4}=\left(-\frac{1}{2}\right)\times\frac{\sqrt2}{2}-\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}=-\frac{\sqrt2+\sqrt6}{4}.$$
**Étape 3 — Choisir la proposition.**
Le résultat s'écrit $-\frac{\sqrt6+\sqrt2}{4}$, ce qui correspond à D. A est positif (c'est $\cos\frac{\pi}{12}$), B est $\cos\frac{5\pi}{12}$ et C est $\cos\frac{7\pi}{12}$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{13\pi}{12}=\frac{9\pi}{12}+\frac{4\pi}{12}=\frac{3\pi}{4}+\frac{\pi}{3}$.
**Étape 2 — Calculer la valeur exacte.**
$$\cos\frac{13\pi}{12}=\cos\left(\frac{3\pi}{4}+\frac{\pi}{3}\right)=\cos\frac{3\pi}{4}\cos\frac{\pi}{3}-\sin\frac{3\pi}{4}\sin\frac{\pi}{3}=\left(-\frac{\sqrt2}{2}\right)\times\frac{1}{2}-\frac{\sqrt2}{2}\times\frac{\sqrt3}{2}=-\frac{\sqrt2+\sqrt6}{4}.$$
**Étape 3 — Arrondir au centième.**
$\frac{\sqrt2+\sqrt6}{4}\approx\frac{1{,}414+2{,}449}{4}\approx 0{,}966$, donc $\cos\frac{13\pi}{12}\approx -0{,}966$. L'arrondi au centième est $-0{,}97$.

> **Conclusion.** La réponse est $\boxed{-0.97}$.`,
    r`**Étape 1 — Calculer le membre de droite.**
Le membre de droite est $\cos\frac{\pi}{3}\cos\frac{\pi}{4}-\sin\frac{\pi}{3}\sin\frac{\pi}{4}=\cos\left(\frac{\pi}{3}+\frac{\pi}{4}\right)=\cos\frac{7\pi}{12}$.
**Étape 2 — Comparer les angles.**
Or $\frac{\pi}{3}+\frac{\pi}{4}=\frac{4\pi}{12}+\frac{3\pi}{12}=\frac{7\pi}{12}$, qui est différent de $\frac{11\pi}{12}$.
**Étape 3 — Conclure.**
Le membre de droite vaut $\cos\frac{7\pi}{12}\approx -0{,}259$, tandis que $\cos\frac{11\pi}{12}\approx -0{,}966$. L'égalité est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{13\pi}{12}=\frac{3\pi}{4}+\frac{\pi}{3}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\sin\frac{13\pi}{12}=\sin\left(\frac{3\pi}{4}+\frac{\pi}{3}\right)=\sin\frac{3\pi}{4}\cos\frac{\pi}{3}+\cos\frac{3\pi}{4}\sin\frac{\pi}{3}=\frac{\sqrt2}{2}\times\frac{1}{2}+\left(-\frac{\sqrt2}{2}\right)\times\frac{\sqrt3}{2}=\frac{\sqrt2-\sqrt6}{4}.$$
**Étape 3 — Éliminer les autres propositions.**
A est positif, B est $\frac{\sqrt6-\sqrt2}{4}$, soit l'opposé du résultat, et D vaut $-\frac{\sqrt6+\sqrt2}{4}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt2-\sqrt6}{4}$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $\frac{\pi}{6}+\frac{\pi}{4}=\frac{2\pi}{12}+\frac{3\pi}{12}=\frac{5\pi}{12}$, vrai. B : $\frac{2\pi}{3}+\frac{\pi}{4}=\frac{8\pi}{12}+\frac{3\pi}{12}=\frac{11\pi}{12}$, vrai. C : $\frac{3\pi}{4}+\frac{\pi}{3}=\frac{9\pi}{12}+\frac{4\pi}{12}=\frac{13\pi}{12}$, vrai.
**Étape 2 — Réfuter D.**
D : $\frac{\pi}{2}+\frac{\pi}{3}=\frac{3\pi}{6}+\frac{2\pi}{6}=\frac{5\pi}{6}=\frac{10\pi}{12}$, qui n'est pas $\frac{7\pi}{12}$. D est fausse.
**Étape 3 — Conclure.**
Les décompositions correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{5\pi}{12}=\frac{\pi}{6}+\frac{\pi}{4}$ », la proposition B : « $\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$ » et la proposition C : « $\frac{13\pi}{12}=\frac{3\pi}{4}+\frac{\pi}{3}$ ».`,
    r`**Étape 1 — Utiliser la décomposition donnée.**
$\frac{17\pi}{12}=\frac{7\pi}{6}+\frac{\pi}{4}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\sin\frac{17\pi}{12}=\sin\left(\frac{7\pi}{6}+\frac{\pi}{4}\right)=\sin\frac{7\pi}{6}\cos\frac{\pi}{4}+\cos\frac{7\pi}{6}\sin\frac{\pi}{4}=\left(-\frac{1}{2}\right)\times\frac{\sqrt2}{2}+\left(-\frac{\sqrt3}{2}\right)\times\frac{\sqrt2}{2}=-\frac{\sqrt2+\sqrt6}{4}.$$
**Étape 3 — Éliminer les autres propositions.**
B est l'opposé du résultat. C est positif. D est négatif mais vaut $-\frac{\sqrt6-\sqrt2}{4}$, de valeur différente. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{17\pi}{12}=\frac{7\pi}{6}+\frac{\pi}{4}$.
**Étape 2 — Calculer la valeur exacte.**
$$\cos\frac{17\pi}{12}=\cos\left(\frac{7\pi}{6}+\frac{\pi}{4}\right)=\cos\frac{7\pi}{6}\cos\frac{\pi}{4}-\sin\frac{7\pi}{6}\sin\frac{\pi}{4}=\left(-\frac{\sqrt3}{2}\right)\times\frac{\sqrt2}{2}-\left(-\frac{1}{2}\right)\times\frac{\sqrt2}{2}=\frac{-\sqrt6+\sqrt2}{4}.$$
**Étape 3 — Arrondir au centième.**
Ainsi $\cos\frac{17\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$. Comme $\sqrt2\approx 1{,}414$ et $\sqrt6\approx 2{,}449$, on obtient $\frac{-1{,}035}{4}\approx -0{,}2588$. Le chiffre des centièmes est $5$ et le suivant est $8$, donc l'arrondi au centième est $-0{,}26$.

> **Conclusion.** La réponse est $\boxed{-0.26}$.`,
    r`**Étape 1 — Vérifier la propriété générale.**
Le point d'angle $\pi+x$ est le symétrique par rapport à l'origine du point d'angle $x$. Son ordonnée est donc l'opposée de celle du point d'angle $x$ : $\sin(\pi+x)=-\sin x$.
**Étape 2 — Appliquer à $x=\frac{\pi}{12}$.**
Avec $x=\frac{\pi}{12}$, on obtient $\sin\frac{13\pi}{12}=\sin\left(\pi+\frac{\pi}{12}\right)=-\sin\frac{\pi}{12}$.
**Étape 3 — Conclure.**
Comme $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}>0$, on a bien $\sin\frac{13\pi}{12}<0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la symétrie des angles.**
On remarque que $\frac{17\pi}{12}=2\pi-\frac{7\pi}{12}$. Donc $\sin\frac{17\pi}{12}=\sin\left(2\pi-\frac{7\pi}{12}\right)=-\sin\frac{7\pi}{12}$.
**Étape 2 — Additionner.**
Ainsi $\sin\frac{17\pi}{12}+\sin\frac{7\pi}{12}=-\sin\frac{7\pi}{12}+\sin\frac{7\pi}{12}=0$.
**Étape 3 — Vérifier par les valeurs exactes.**
$\sin\frac{17\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$ et $\sin\frac{7\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$ ; leur somme est bien nulle.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Calculer le cosinus de chaque angle proposé.**
On a $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$, $\cos\frac{5\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$, $\cos\frac{7\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$ et $\cos\frac{11\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$.
**Étape 2 — Sélectionner la bonne valeur.**
La valeur $\frac{\sqrt6-\sqrt2}{4}$ est obtenue pour $x=\frac{5\pi}{12}$.
**Étape 3 — Vérifier l'unicité.**
Sur $\left[0\,;\,\pi\right]$, la fonction cosinus est strictement décroissante, donc l'équation $\cos x=\frac{\sqrt6-\sqrt2}{4}$ admet une unique solution, $x=\frac{5\pi}{12}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{5\pi}{12}$ ».`,
    r`**Étape 1 — Reconnaître la formule d'addition.**
L'expression est de la forme $\cos a\cos b-\sin a\sin b=\cos(a+b)$ avec $a=\frac{7\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Additionner les angles.**
$a+b=\frac{7\pi}{12}+\frac{\pi}{12}=\frac{8\pi}{12}=\frac{2\pi}{3}$.
**Étape 3 — Calculer et vérifier.**
L'expression vaut donc $\cos\frac{2\pi}{3}=-\frac{1}{2}=-0{,}5$. En développant avec les valeurs exactes : $\frac{\sqrt2-\sqrt6}{4}\times\frac{\sqrt6+\sqrt2}{4}-\frac{\sqrt6+\sqrt2}{4}\times\frac{\sqrt6-\sqrt2}{4}=-\frac{1}{4}-\frac{1}{4}=-\frac{1}{2}$.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Tester A.**
$\cos\frac{11\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$, qui est négatif et différent de $\frac{\sqrt6-\sqrt2}{4}>0$. A est fausse.
**Étape 2 — Tester B et C.**
$\sin\frac{13\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$, qui est négatif, donc différent de $\frac{\sqrt6-\sqrt2}{4}$ : B est fausse. De même, $\cos\frac{7\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$ est négatif : C est fausse.
**Étape 3 — Vérifier D.**
$\sin\frac{11\pi}{12}=\sin\left(\frac{2\pi}{3}+\frac{\pi}{4}\right)=\frac{\sqrt6-\sqrt2}{4}$, ce qui est bien l'égalité annoncée. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin\frac{11\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\cos\frac{13\pi}{12}=\cos\left(\frac{3\pi}{4}+\frac{\pi}{3}\right)=-\frac{\sqrt6+\sqrt2}{4}$, vrai. B : $\sin\frac{17\pi}{12}=\sin\left(\frac{7\pi}{6}+\frac{\pi}{4}\right)=-\frac{\sqrt6+\sqrt2}{4}$, vrai.
**Étape 2 — Réfuter C et vérifier D.**
C : $\cos\frac{17\pi}{12}=\cos\left(\frac{7\pi}{6}+\frac{\pi}{4}\right)=\frac{\sqrt2-\sqrt6}{4}$, qui est négatif et non égal à $\frac{\sqrt6-\sqrt2}{4}$ ; C est fausse. D : $\sin\frac{13\pi}{12}=\sin\left(\frac{3\pi}{4}+\frac{\pi}{3}\right)=\frac{\sqrt2-\sqrt6}{4}$, vrai.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\frac{13\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$ », la proposition B : « $\sin\frac{17\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$ » et la proposition D : « $\sin\frac{13\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$ ».`,
    r`**Étape 1 — Reconnaître la formule d'addition.**
L'expression est de la forme $\cos a\cos b-\sin a\sin b=\cos(a+b)$ avec $a=\frac{11\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Additionner les angles.**
$a+b=\frac{11\pi}{12}+\frac{\pi}{12}=\frac{12\pi}{12}=\pi$.
**Étape 3 — Calculer et vérifier.**
L'expression vaut $\cos\pi=-1$. En développant avec les valeurs exactes : $\cos\frac{11\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$ et $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$ donnent un premier produit égal à $-\frac{2+\sqrt3}{4}$ ; les sinus donnent $\frac{\sqrt6-\sqrt2}{4}\times\frac{\sqrt6-\sqrt2}{4}=\frac{2-\sqrt3}{4}$. La différence vaut $-\frac{2+\sqrt3}{4}-\frac{2-\sqrt3}{4}=-1$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A et C.**
On a $x=\frac{13\pi}{12}=\frac{12\pi}{12}+\frac{\pi}{12}=\pi+\frac{\pi}{12}$ : C est vraie. Alors $\cos x=-\cos\frac{\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$ : A est vraie.
**Étape 2 — Vérifier B.**
$\sin x=\sin\left(\pi+\frac{\pi}{12}\right)=-\sin\frac{\pi}{12}=-\frac{\sqrt6-\sqrt2}{4}=\frac{\sqrt2-\sqrt6}{4}$ : B est vraie.
**Étape 3 — Réfuter D et conclure.**
$\cos x+\sin x=-\frac{\sqrt6+\sqrt2}{4}+\frac{\sqrt2-\sqrt6}{4}=\frac{-2\sqrt6}{4}=-\frac{\sqrt6}{2}$, qui est différent de $\frac{\sqrt6}{2}$ : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x=-\frac{\sqrt6+\sqrt2}{4}$ », la proposition B : « $\sin x=\frac{\sqrt2-\sqrt6}{4}$ » et la proposition C : « $x=\pi+\frac{\pi}{12}$ ».`,
  ],
  "1re-trigonometrie-p5-s4": [
    r`**Étape 1 — Additionner les formules d'addition.**
On sait que $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et que $\cos(a-b)=\cos a\cos b+\sin a\sin b$. En additionnant membre à membre ces deux égalités, les termes en $\sin a\sin b$ s'annulent.
**Étape 2 — Isoler le produit.**
On obtient $\cos(a+b)+\cos(a-b)=2\cos a\cos b$. En divisant les deux membres par $2$, il vient $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$.
**Étape 3 — Éliminer les autres propositions.**
A et D donnent un produit de sinus, avec un signe ou un ordre erroné. B est la formule du produit de deux sinus. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\cos(a+b)+\cos(a-b)}{2}$ ».`,
    r`**Étape 1 — Soustraire les formules d'addition.**
On a $\cos(a-b)=\cos a\cos b+\sin a\sin b$ et $\cos(a+b)=\cos a\cos b-\sin a\sin b$. En soustrayant la seconde de la première, les termes en $\cos a\cos b$ s'éliminent et il reste $\cos(a-b)-\cos(a+b)=2\sin a\sin b$.
**Étape 2 — Isoler le produit.**
En divisant par $2$, on trouve $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$, ce qui correspond exactement à la proposition D.
**Étape 3 — Éliminer les autres propositions.**
A est la formule de $\cos a\cos b$ avec un signe erroné. B est l'opposé de la bonne formule. C est la formule de $\sin a\cos b$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\cos(a-b)-\cos(a+b)}{2}$ ».`,
    r`**Étape 1 — Reconnaître un produit de cosinus.**
On applique la formule $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$ avec $a=b=\frac{\pi}{4}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{\pi}{2}$ et $a-b=0$. Donc $\cos\frac{\pi}{4}\cos\frac{\pi}{4}=\frac{\cos\frac{\pi}{2}+\cos 0}{2}=\frac{0+1}{2}=\frac{1}{2}$.
**Étape 3 — Vérifier directement.**
Comme $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, le carré vaut $\frac{2}{4}=\frac{1}{2}=0{,}5$. Les deux méthodes donnent le même résultat.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Écrire les formules d'addition.**
Pour tous réels $a$ et $b$, on a $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et $\cos(a-b)=\cos a\cos b+\sin a\sin b$.
**Étape 2 — Additionner les deux égalités.**
En ajoutant membre à membre, les termes en $\sin a\sin b$ s'annulent : $\cos(a+b)+\cos(a-b)=2\cos a\cos b$, donc $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$.
**Étape 3 — Vérifier sur un exemple et conclure.**
Pour $a=b=0$, le membre de gauche vaut $1$ et le membre de droite vaut $\frac{\cos 0+\cos 0}{2}=1$. L'égalité proposée est vraie pour tous réels $a$ et $b$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Additionner les formules du sinus.**
On sait que $\sin(a+b)=\sin a\cos b+\cos a\sin b$ et que $\sin(a-b)=\sin a\cos b-\cos a\sin b$. En additionnant ces deux égalités, on obtient $\sin(a+b)+\sin(a-b)=2\sin a\cos b$.
**Étape 2 — Isoler le produit.**
En divisant par $2$, il vient $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$. C'est exactement la proposition A.
**Étape 3 — Éliminer les autres propositions.**
B est la formule de $\cos a\sin b$, avec un signe moins. C et D sont les formules des produits de deux cosinus ou de deux sinus. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sin(a+b)+\sin(a-b)}{2}$ ».`,
    r`**Étape 1 — Reconnaître la différence de cosinus.**
L'expression $\frac{\cos(a-b)-\cos(a+b)}{2}$ est la forme de la formule du produit de deux sinus.
**Étape 2 — Justifier par les formules d'addition.**
On sait que $\cos(a-b)=\cos a\cos b+\sin a\sin b$ et que $\cos(a+b)=\cos a\cos b-\sin a\sin b$. La différence vaut donc $2\sin a\sin b$, et divisée par $2$ elle vaut $\sin a\sin b$.
**Étape 3 — Éliminer les autres propositions.**
A serait obtenu avec une somme de cosinus. B et C sont des produits mixtes. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin a\sin b$ ».`,
    r`**Étape 1 — Appliquer la formule du produit mixte.**
On utilise $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$ avec $a=\frac{\pi}{3}$ et $b=\frac{\pi}{6}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{\pi}{3}+\frac{\pi}{6}=\frac{\pi}{2}$ et $a-b=\frac{\pi}{3}-\frac{\pi}{6}=\frac{\pi}{6}$. Donc le produit vaut $\frac{\sin\frac{\pi}{2}+\sin\frac{\pi}{6}}{2}=\frac{1+\frac{1}{2}}{2}=\frac{3}{4}$.
**Étape 3 — Vérifier directement.**
Comme $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, le produit vaut $\frac{3}{4}=0{,}75$. Les deux calculs concordent.

> **Conclusion.** La réponse est $\boxed{0.75}$.`,
    r`**Étape 1 — Écrire les formules du sinus.**
Pour tous réels $a$ et $b$, $\sin(a+b)=\sin a\cos b+\cos a\sin b$ et $\sin(a-b)=\sin a\cos b-\cos a\sin b$.
**Étape 2 — Additionner et isoler le produit.**
La somme donne $\sin(a+b)+\sin(a-b)=2\sin a\cos b$, donc en divisant par $2$ : $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$.
**Étape 3 — Vérifier sur un exemple et conclure.**
Pour $a=b=\frac{\pi}{6}$, le membre de gauche vaut $\frac{1}{2}\times\frac{\sqrt3}{2}=\frac{\sqrt3}{4}$ et le membre de droite vaut $\frac{\sin\frac{\pi}{3}+\sin 0}{2}=\frac{\sqrt3}{4}$. L'égalité est vraie pour tous réels $a$ et $b$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Soustraire les formules du sinus.**
On a $\sin(a+b)=\sin a\cos b+\cos a\sin b$ et $\sin(a-b)=\sin a\cos b-\cos a\sin b$. En retranchant la seconde de la première, il reste $\sin(a+b)-\sin(a-b)=2\cos a\sin b$.
**Étape 2 — Isoler le produit.**
En divisant par $2$, on obtient $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$. C'est la proposition B.
**Étape 3 — Éliminer les autres propositions.**
A est la formule de $\sin a\cos b$. C est l'opposé de la bonne formule. D est la formule de $\sin a\sin b$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sin(a+b)-\sin(a-b)}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en additionnant $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et $\cos(a-b)=\cos a\cos b+\sin a\sin b$, on obtient $2\cos a\cos b$, donc la formule est vraie. B : en soustrayant $\cos(a+b)$ de $\cos(a-b)$, on obtient $2\sin a\sin b$, donc $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$ est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : la somme $\sin(a+b)+\sin(a-b)$ vaut $2\sin a\cos b$, donc la formule est vraie. D est fausse : la formule correcte est $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$, avec un signe moins et non un signe plus.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$ », la proposition B : « $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$ » et la proposition C : « $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit de deux sinus.**
On utilise $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$ avec $a=\frac{5\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Calculer les angles.**
On a $a-b=\frac{4\pi}{12}=\frac{\pi}{3}$ et $a+b=\frac{6\pi}{12}=\frac{\pi}{2}$. Donc le produit vaut $\frac{\cos\frac{\pi}{3}-\cos\frac{\pi}{2}}{2}=\frac{\frac{1}{2}-0}{2}=\frac{1}{4}$.
**Étape 3 — Choisir la proposition.**
Le résultat est positif et vaut $\frac{1}{4}$. A est son opposé, B vaut $\frac{1}{2}$ et D vaut $\frac{\sqrt3}{4}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{4}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit de deux cosinus.**
On utilise $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$ avec $a=\frac{7\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{8\pi}{12}=\frac{2\pi}{3}$ et $a-b=\frac{6\pi}{12}=\frac{\pi}{2}$. Donc $\cos\frac{7\pi}{12}\cos\frac{\pi}{12}=\frac{\cos\frac{2\pi}{3}+\cos\frac{\pi}{2}}{2}=\frac{-\frac{1}{2}+0}{2}=-\frac{1}{4}$.
**Étape 3 — Écrire en décimal.**
On a $-\frac{1}{4}=-0{,}25$. Le résultat est négatif, ce qui est cohérent puisque les deux cosinus sont de signes contraires.

> **Conclusion.** La réponse est $\boxed{-0.25}$.`,
    r`**Étape 1 — Appliquer la formule du produit mixte.**
On utilise $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$ avec $a=\frac{7\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{8\pi}{12}=\frac{2\pi}{3}$ et $a-b=\frac{6\pi}{12}=\frac{\pi}{2}$. Donc $\sin\frac{7\pi}{12}\cos\frac{\pi}{12}=\frac{\sin\frac{2\pi}{3}+\sin\frac{\pi}{2}}{2}=\frac{\frac{\sqrt3}{2}+1}{2}=\frac{2+\sqrt3}{4}$.
**Étape 3 — Arrondir au centième.**
Comme $\sqrt3\approx 1{,}732$, on a $\frac{2+\sqrt3}{4}\approx\frac{3{,}732}{4}\approx 0{,}933$. Le chiffre des centièmes est $3$ et le chiffre suivant est $3$, donc l'arrondi reste $0{,}93$.

> **Conclusion.** La réponse est $\boxed{0.93}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
Pour tous réels $a$ et $b$, la formule du produit de deux sinus est $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $\frac{\cos(a+b)-\cos(a-b)}{2}$, qui est l'opposé de la formule correcte, donc égal à $-\sin a\sin b$.
**Étape 3 — Vérifier sur un exemple.**
Pour $a=b=\frac{\pi}{2}$, on a $a-b=0$ et $a+b=\pi$. L'expression proposée vaut $\frac{\cos\pi-\cos 0}{2}=\frac{-1-1}{2}=-1$, tandis que $\sin\frac{\pi}{2}\sin\frac{\pi}{2}=1$. L'égalité est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en retranchant $\sin(a-b)$ de $\sin(a+b)$, on obtient $2\cos a\sin b$, donc $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$ est vraie. B : en soustrayant $\cos(a+b)$ de $\cos(a-b)$, on obtient $2\sin a\sin b$, donc la formule est vraie.
**Étape 2 — Réfuter C.**
C est fausse : la différence $\sin(a+b)-\sin(a-b)$ vaut $2\cos a\sin b$, et non $2\sin a\cos b$.
**Étape 3 — Vérifier D et conclure.**
D : en additionnant $\cos(a+b)$ et $\cos(a-b)$, on obtient $2\cos a\cos b$, donc la formule est vraie. Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$ », la proposition B : « $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$ » et la proposition D : « $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit de cosinus.**
On prend $a=x+\frac{\pi}{3}$ et $b=x-\frac{\pi}{3}$. Alors $\cos\left(x+\frac{\pi}{3}\right)\cos\left(x-\frac{\pi}{3}\right)=\frac{\cos(a+b)+\cos(a-b)}{2}$.
**Étape 2 — Calculer les sommes et différences.**
On a $a+b=2x$ et $a-b=\frac{2\pi}{3}$. Donc l'expression vaut $\frac{\cos 2x+\cos\frac{2\pi}{3}}{2}=\frac{\cos 2x-\frac{1}{2}}{2}=\frac{1}{2}\cos 2x-\frac{1}{4}$.
**Étape 3 — Choisir la proposition.**
A a un signe plus au lieu d'un signe moins pour la constante. C oublie le facteur $\frac{1}{2}$ et D oublie le facteur devant la constante. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{2}\cos 2x-\frac{1}{4}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit mixte.**
On utilise $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$ avec $a=\frac{5\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{6\pi}{12}=\frac{\pi}{2}$ et $a-b=\frac{4\pi}{12}=\frac{\pi}{3}$. Donc le produit vaut $\frac{\sin\frac{\pi}{2}-\sin\frac{\pi}{3}}{2}=\frac{1-\frac{\sqrt3}{2}}{2}=\frac{2-\sqrt3}{4}$.
**Étape 3 — Arrondir au centième.**
Comme $\sqrt3\approx 1{,}732$, on a $\frac{2-\sqrt3}{4}\approx\frac{0{,}268}{4}=0{,}067$. Le chiffre des centièmes est $6$ et le chiffre suivant est $7$, donc l'arrondi au centième est $0{,}07$.

> **Conclusion.** La réponse est $\boxed{0.07}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : en additionnant $\cos(a+b)$ et $\cos(a-b)$, on obtient $2\cos a\cos b$, donc la formule est vraie. B : en soustrayant $\cos(a+b)$ de $\cos(a-b)$, on obtient $2\sin a\sin b$, donc la formule est vraie.
**Étape 2 — Réfuter C.**
C est fausse : on sait que $\sin(a+b)-\sin(a-b)=2\cos a\sin b$, et non $2\sin a\cos b$.
**Étape 3 — Vérifier D et conclure.**
D : la même identité $\sin(a+b)-\sin(a-b)=2\cos a\sin b$ montre que la formule est vraie. Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2\cos a\cos b=\cos(a+b)+\cos(a-b)$ », la proposition B : « $2\sin a\sin b=\cos(a-b)-\cos(a+b)$ » et la proposition D : « $2\cos a\sin b=\sin(a+b)-\sin(a-b)$ ».`,
    r`**Étape 1 — Appliquer la formule du produit de cosinus.**
On pose $u=a+b$ et $v=a-b$. La formule $\cos u\cos v=\frac{\cos(u+v)+\cos(u-v)}{2}$ s'applique aux réels $u$ et $v$.
**Étape 2 — Calculer les sommes.**
On a $u+v=(a+b)+(a-b)=2a$ et $u-v=(a+b)-(a-b)=2b$. Donc $\cos(a+b)\cos(a-b)=\frac{\cos 2a+\cos 2b}{2}$.
**Étape 3 — Choisir la proposition.**
A comporte un signe moins. B fait intervenir des sinus. C oublie la division par $2$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\cos 2a+\cos 2b}{2}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit mixte.**
On utilise $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$ avec $a=b=\frac{\pi}{8}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{\pi}{4}$ et $a-b=0$. Donc $\cos\frac{\pi}{8}\sin\frac{\pi}{8}=\frac{\sin\frac{\pi}{4}-\sin 0}{2}=\frac{\frac{\sqrt2}{2}}{2}=\frac{\sqrt2}{4}$.
**Étape 3 — Arrondir au centième.**
On a $\frac{\sqrt2}{4}\approx\frac{1{,}4142}{4}\approx 0{,}3536$. Le chiffre des centièmes est $5$ et le chiffre suivant est $3$, donc l'arrondi au centième est $0{,}35$.

> **Conclusion.** La réponse est $\boxed{0.35}$.`,
  ],
  "1re-trigonometrie-p6-s0": [
    r`**Étape 1 — Rappeler la condition d'existence.**
Pour $x\not\equiv\frac{\pi}{2}\pmod{\pi}$, on a $\cos x\ne0$. La tangente est alors définie par le quotient $\tan x=\frac{\sin x}{\cos x}$.
**Étape 2 — Comparer les propositions.**
A inverse numérateur et dénominateur et donne $\frac{1}{\tan x}$ lorsque $\tan x\ne0$. C et D ne sont pas la définition : C est l'inverse du cosinus et D ajoute un signe moins.
**Étape 3 — Conclure.**
La seule proposition conforme à la définition est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sin x}{\cos x}$ ».`,
    r`**Étape 1 — Utiliser la définition.**
On a $\tan 0=\frac{\sin 0}{\cos 0}$. Comme $\cos 0=1\ne0$, la tangente est bien définie en $0$.
**Étape 2 — Calculer.**
On sait que $\sin 0=0$ et $\cos 0=1$, donc $\tan 0=\frac{0}{1}=0$.
**Étape 3 — Interpréter géométriquement.**
La droite $(OM(0))$ est l'axe des abscisses, dont la pente est $0$ ; cela confirme le résultat obtenu par le calcul.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la définition.**
On écrit $\tan\frac{\pi}{3}=\frac{\sin\frac{\pi}{3}}{\cos\frac{\pi}{3}}$.
**Étape 2 — Remplacer par les valeurs remarquables.**
On sait que $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $\cos\frac{\pi}{3}=\frac{1}{2}$. Donc $\tan\frac{\pi}{3}=\frac{\frac{\sqrt3}{2}}{\frac{1}{2}}=\sqrt3$.
**Étape 3 — Éliminer les autres propositions.**
A vaut $1$, ce qui est $\tan\frac{\pi}{4}$. B vaut $\frac{\sqrt3}{3}$, ce qui est $\tan\frac{\pi}{6}$. D vaut $0$, ce qui est $\tan 0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt3$ ».`,
    r`**Étape 1 — Écrire la définition.**
On a $\tan\frac{\pi}{4}=\frac{\sin\frac{\pi}{4}}{\cos\frac{\pi}{4}}$.
**Étape 2 — Calculer le quotient.**
Comme $\sin\frac{\pi}{4}=\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, le quotient vaut $1$.
**Étape 3 — Vérifier géométriquement et conclure.**
La droite $(OM(\frac{\pi}{4}))$ est la première bissectrice du repère, de pente $1$. L'égalité annoncée est donc vraie pour l'angle proposé.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la définition.**
On a $\tan\frac{\pi}{6}=\frac{\sin\frac{\pi}{6}}{\cos\frac{\pi}{6}}$.
**Étape 2 — Calculer la valeur exacte.**
On sait que $\sin\frac{\pi}{6}=\frac{1}{2}$ et $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$. Donc $\tan\frac{\pi}{6}=\frac{\frac{1}{2}}{\frac{\sqrt3}{2}}=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}$.
**Étape 3 — Arrondir au centième.**
Comme $\sqrt3\approx 1{,}732$, on a $\frac{\sqrt3}{3}\approx\frac{1{,}732}{3}\approx 0{,}5774$. Le chiffre des centièmes est $7$ et le suivant est $7$, donc l'arrondi au centième est $0{,}58$.

> **Conclusion.** La réponse est $\boxed{0.58}$.`,
    r`**Étape 1 — Identifier la condition d'existence.**
La tangente $\tan x=\frac{\sin x}{\cos x}$ est définie si et seulement si $\cos x\ne0$.
**Étape 2 — Résoudre $\cos x=0$.**
Sur le cercle trigonométrique, l'abscisse est nulle pour les points d'angles $x=\frac{\pi}{2}+k\pi$ avec $k\in\mathbb{Z}$.
**Étape 3 — Conclure.**
Le domaine de définition est donc l'ensemble des réels $x$ tels que $x\ne\frac{\pi}{2}+k\pi$ avec $k\in\mathbb{Z}$, ce qui correspond à la proposition B. A oublie le décalage de $\frac{\pi}{2}$, C impose une période $2\pi$ erronée et D utilise $\frac{\pi}{4}$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\ne\frac{\pi}{2}+k\pi$ avec $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser l'imparité de la tangente.**
Pour tout réel $x$ où elle est définie, la tangente est impaire : $\tan(-x)=-\tan x$.
**Étape 2 — Calculer $\tan\frac{\pi}{3}$.**
On a $\tan\frac{\pi}{3}=\frac{\sin\frac{\pi}{3}}{\cos\frac{\pi}{3}}=\frac{\frac{\sqrt3}{2}}{\frac{1}{2}}=\sqrt3$.
**Étape 3 — Conclure et arrondir.**
Ainsi $\tan\left(-\frac{\pi}{3}\right)=-\sqrt3\approx -1{,}732$. Le chiffre des centièmes est $3$ et le suivant est $2$, donc l'arrondi au centième est $-1{,}73$.

> **Conclusion.** La réponse est $\boxed{-1.73}$.`,
    r`**Étape 1 — Revenir à la définition.**
On écrit $\tan(x+\pi)=\frac{\sin(x+\pi)}{\cos(x+\pi)}$.
**Étape 2 — Utiliser les angles associés.**
On sait que $\sin(x+\pi)=-\sin x$ et que $\cos(x+\pi)=-\cos x$. Donc $\tan(x+\pi)=\frac{-\sin x}{-\cos x}=\frac{\sin x}{\cos x}=\tan x$.
**Étape 3 — Interpréter et conclure.**
Géométriquement, ajouter $\pi$ revient à prolonger la droite $(OM(x))$ de l'autre côté de l'origine : la pente est inchangée. La période est donc $\pi$, et l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer $\tan 2a$ avec sinus et cosinus.**
On a $\tan 2a=\frac{\sin 2a}{\cos 2a}=\frac{2\sin a\cos a}{\cos^2 a-\sin^2 a}$.
**Étape 2 — Diviser par $\cos^2 a$.**
En supposant $\cos a\ne0$ et en divisant numérateur et dénominateur par $\cos^2 a$, on obtient $\tan 2a=\frac{2\frac{\sin a}{\cos a}}{1-\frac{\sin^2 a}{\cos^2 a}}=\frac{2\tan a}{1-\tan^2 a}$.
**Étape 3 — Choisir la proposition.**
A correspond à une formule avec un signe plus au dénominateur, B oublie le dénominateur et C est l'inverse de la bonne formule. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{2\tan a}{1-\tan^2 a}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\tan 0=\frac{\sin 0}{\cos 0}=\frac{0}{1}=0$, vrai. B : $\tan\frac{\pi}{6}=\frac{\frac{1}{2}}{\frac{\sqrt3}{2}}=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}$, vrai.
**Étape 2 — Vérifier C et réfuter D.**
C : $\tan\frac{\pi}{4}=\frac{\frac{\sqrt2}{2}}{\frac{\sqrt2}{2}}=1$, vrai. D : $\tan\frac{\pi}{3}=\frac{\frac{\sqrt3}{2}}{\frac{1}{2}}=\sqrt3$, et non $\frac{\sqrt3}{3}$ ; D est fausse.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan 0=0$ », la proposition B : « $\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$ » et la proposition C : « $\tan\frac{\pi}{4}=1$ ».`,
    r`**Étape 1 — Écrire $\tan(a+b)$ comme quotient.**
On a $\tan(a+b)=\frac{\sin(a+b)}{\cos(a+b)}=\frac{\sin a\cos b+\cos a\sin b}{\cos a\cos b-\sin a\sin b}$.
**Étape 2 — Diviser par $\cos a\cos b$.**
En divisant numérateur et dénominateur par $\cos a\cos b\ne0$, on obtient $\frac{\frac{\sin a}{\cos a}+\frac{\sin b}{\cos b}}{1-\frac{\sin a}{\cos a}\frac{\sin b}{\cos b}}=\frac{\tan a+\tan b}{1-\tan a\tan b}$.
**Étape 3 — Choisir la proposition.**
A est la formule de $\tan(a-b)$, B comporte un signe plus au dénominateur et D mélange les deux erreurs. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\tan a+\tan b}{1-\tan a\tan b}$ ».`,
    r`**Étape 1 — Additionner les angles.**
On a $\frac{\pi}{6}+\frac{\pi}{4}=\frac{2\pi}{12}+\frac{3\pi}{12}=\frac{5\pi}{12}$.
**Étape 2 — Appliquer la formule d'addition.**
Ainsi $\tan\frac{5\pi}{12}=\frac{\tan\frac{\pi}{6}+\tan\frac{\pi}{4}}{1-\tan\frac{\pi}{6}\tan\frac{\pi}{4}}=\frac{\frac{\sqrt3}{3}+1}{1-\frac{\sqrt3}{3}}$.
**Étape 3 — Simplifier et arrondir.**
En multipliant numérateur et dénominateur par $3$, on obtient $\frac{3+\sqrt3}{3-\sqrt3}=\frac{(3+\sqrt3)^2}{9-3}=\frac{12+6\sqrt3}{6}=2+\sqrt3$. Comme $\sqrt3\approx 1{,}732$, on a $2+\sqrt3\approx 3{,}732$, donc l'arrondi au centième est $3{,}73$.

> **Conclusion.** La réponse est $\boxed{3.73}$.`,
    r`**Étape 1 — Partir de la formule fondamentale.**
Pour tout réel $x$, on a $\cos^2 x+\sin^2 x=1$.
**Étape 2 — Diviser par $\cos^2 x$.**
Si $\cos x\ne0$, en divisant les deux membres par $\cos^2 x$, on obtient $\frac{\cos^2 x}{\cos^2 x}+\frac{\sin^2 x}{\cos^2 x}=\frac{1}{\cos^2 x}$, soit $1+\tan^2 x=\frac{1}{\cos^2 x}$.
**Étape 3 — Vérifier et conclure.**
Pour $x=\frac{\pi}{4}$, on a $1+\tan^2\frac{\pi}{4}=1+1=2$ et $\frac{1}{\cos^2\frac{\pi}{4}}=\frac{1}{\frac{1}{2}}=2$. L'égalité est vraie pour tout réel $x$ où la tangente est définie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\tan(a-b)=\frac{\sin(a-b)}{\cos(a-b)}=\frac{\sin a\cos b-\cos a\sin b}{\cos a\cos b+\sin a\sin b}$, puis en divisant par $\cos a\cos b$ on obtient $\frac{\tan a-\tan b}{1+\tan a\tan b}$, vrai. B : en prenant $b=a$ dans la formule de $\tan(a+b)$, il vient $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$, vrai.
**Étape 2 — Réfuter C.**
La tangente est impaire : $\tan(-x)=-\tan x$, et non $\tan x$. C est donc fausse.
**Étape 3 — Vérifier D et conclure.**
La tangente est de période $\pi$, donc $\tan(x+\pi)=\tan x$, vrai. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan(a-b)=\frac{\tan a-\tan b}{1+\tan a\tan b}$ », la proposition B : « $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$ » et la proposition D : « $\tan(x+\pi)=\tan x$ ».`,
    r`**Étape 1 — Calculer $\sin x$.**
Comme $\cos x=\frac{1}{3}$ et $\sin x>0$, on a $\sin^2 x=1-\cos^2 x=1-\frac{1}{9}=\frac{8}{9}$, donc $\sin x=\frac{2\sqrt2}{3}$.
**Étape 2 — Appliquer la définition.**
On obtient $\tan x=\frac{\sin x}{\cos x}=\frac{\frac{2\sqrt2}{3}}{\frac{1}{3}}=2\sqrt2$.
**Étape 3 — Éliminer les autres propositions.**
A vaut $\sqrt2$, C oublie la division par $\frac{1}{3}$ en donnant $\frac{2\sqrt2}{3}$ et D est très inférieur au résultat. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2\sqrt2$ ».`,
    r`**Étape 1 — Identifier la formule de duplication.**
Pour tout réel $x$ où $\tan x$ et $\tan 2x$ sont définies, on a $\tan 2x=\frac{2\tan x}{1-\tan^2 x}$.
**Étape 2 — Remplacer $\tan x$ par $2$.**
On obtient $\tan 2x=\frac{2\times2}{1-2^2}=\frac{4}{1-4}=\frac{4}{-3}=-\frac{4}{3}$.
**Étape 3 — Éliminer les autres propositions.**
B est l'opposé du résultat, C oublie le carré au dénominateur et D inverse numérateur et dénominateur. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{4}{3}$ ».`,
    r`**Étape 1 — Utiliser la formule liant tangente et cosinus.**
On sait que $1+\tan^2 x=\frac{1}{\cos^2 x}$. Avec $\tan x=2$, on obtient $1+4=5=\frac{1}{\cos^2 x}$.
**Étape 2 — Isoler $\cos^2 x$ et déterminer le signe.**
Donc $\cos^2 x=\frac{1}{5}$. Comme $x\in\left]\pi\,;\,\frac{3\pi}{2}\right[$, le cosinus est négatif, donc $\cos x=-\frac{1}{\sqrt5}=-\frac{\sqrt5}{5}$.
**Étape 3 — Arrondir au centième.**
Or $\frac{\sqrt5}{5}\approx\frac{2{,}236}{5}\approx 0{,}4472$, donc $\cos x\approx -0{,}4472$. Le chiffre des centièmes est $4$ et le suivant est $7$, donc l'arrondi au centième est $-0{,}45$.

> **Conclusion.** La réponse est $\boxed{-0.45}$.`,
    r`**Étape 1 — Écrire $\tan(a-b)$ comme quotient.**
On a $\tan(a-b)=\frac{\sin(a-b)}{\cos(a-b)}=\frac{\sin a\cos b-\cos a\sin b}{\cos a\cos b+\sin a\sin b}$.
**Étape 2 — Diviser par $\cos a\cos b$.**
En divisant numérateur et dénominateur par $\cos a\cos b$, on obtient $\frac{\frac{\sin a}{\cos a}-\frac{\sin b}{\cos b}}{1+\frac{\sin a}{\cos a}\frac{\sin b}{\cos b}}=\frac{\tan a-\tan b}{1+\tan a\tan b}$.
**Étape 3 — Choisir la proposition.**
A est la formule de $\tan(a+b)$, B comporte un signe moins au dénominateur et C est la somme avec un signe plus au dénominateur. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\tan a-\tan b}{1+\tan a\tan b}$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la définition de la tangente, vrai. B s'obtient en divisant $\cos^2 x+\sin^2 x=1$ par $\cos^2 x$, vrai. C traduit l'imparité de la tangente, qui résulte de $\sin(-x)=-\sin x$ et $\cos(-x)=\cos x$, vrai.
**Étape 2 — Réfuter D.**
On a $\tan(\pi-x)=\frac{\sin(\pi-x)}{\cos(\pi-x)}=\frac{\sin x}{-\cos x}=-\tan x$, et non $\tan x$. D est donc fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan x=\frac{\sin x}{\cos x}$ », la proposition B : « $1+\tan^2 x=\frac{1}{\cos^2 x}$ » et la proposition C : « $\tan(-x)=-\tan x$ ».`,
    r`**Étape 1 — Appliquer la formule de différence.**
On a $\frac{\pi}{12}=\frac{\pi}{4}-\frac{\pi}{6}$, donc $\tan\frac{\pi}{12}=\frac{\tan\frac{\pi}{4}-\tan\frac{\pi}{6}}{1+\tan\frac{\pi}{4}\tan\frac{\pi}{6}}=\frac{1-\frac{\sqrt3}{3}}{1+\frac{\sqrt3}{3}}$.
**Étape 2 — Simplifier l'expression.**
En multipliant numérateur et dénominateur par $3$, on obtient $\frac{3-\sqrt3}{3+\sqrt3}=\frac{(3-\sqrt3)^2}{9-3}=\frac{12-6\sqrt3}{6}=2-\sqrt3$.
**Étape 3 — Arrondir au centième.**
Comme $\sqrt3\approx 1{,}732$, on a $2-\sqrt3\approx 0{,}268$. Le chiffre des centièmes est $6$ et le suivant est $8$, donc l'arrondi au centième est $0{,}27$.

> **Conclusion.** La réponse est $\boxed{0.27}$.`,
  ],
  "1re-trigonometrie-p6-s1": [
    r`**Étape 1 — Utiliser la périodicité de la tangente.**
La fonction tangente est de période $\pi$ : pour tout $n\in\mathbb{Z}$, $\tan(\alpha+n\pi)=\tan\alpha$.
**Étape 2 — Réciproque.**
Si $\tan x=\tan\alpha$, alors les droites $(OM(x))$ et $(OM(\alpha))$ ont la même pente, donc $x\equiv\alpha\pmod{\pi}$, soit $x=\alpha+n\pi$ avec $n\in\mathbb{Z}$.
**Étape 3 — Éliminer les autres propositions.**
A double la période en ajoutant $2n\pi$. B remplace $\alpha$ par $-\alpha$, ce qui donne la tangente opposée. D divise la période par $2$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\alpha+n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Reconnaître une valeur remarquable.**
On sait que $\tan\frac{\pi}{4}=1$. Donc $\tan x=1\iff x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Chercher la plus petite solution strictement positive.**
Pour $n=0$, on obtient $x=\frac{\pi}{4}>0$. Pour $n\le-1$, on a $x\le\frac{\pi}{4}-\pi=-\frac{3\pi}{4}<0$.
**Étape 3 — Identifier $k$.**
La plus petite solution strictement positive est donc $\frac{\pi}{4}=\frac{\pi}{k}$ avec $k=4$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser la définition de la tangente.**
On a $\tan x=0\iff\frac{\sin x}{\cos x}=0$, ce qui équivaut à $\sin x=0$ avec $\cos x\ne0$.
**Étape 2 — Résoudre $\sin x=0$.**
Les solutions de $\sin x=0$ sont $x=n\pi$ avec $n\in\mathbb{Z}$. Pour ces valeurs, $\cos x=(-1)^n\ne0$, donc la tangente est bien définie.
**Étape 3 — Éliminer les autres propositions.**
A donne les valeurs où $\cos x=0$, pour lesquelles la tangente n'est pas définie. C ne garde que les solutions paires et D correspond à $\tan x=1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $x=n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser la valeur remarquable.**
On a $\tan\frac{\pi}{4}=\frac{\sin\frac{\pi}{4}}{\cos\frac{\pi}{4}}=1$.
**Étape 2 — Appliquer la période $\pi$.**
Pour tout $n\in\mathbb{Z}$, $\tan\left(\frac{\pi}{4}+n\pi\right)=\tan\frac{\pi}{4}=1$. Réciproquement, si $\tan x=1=\tan\frac{\pi}{4}$, alors $x=\frac{\pi}{4}+n\pi$ avec $n\in\mathbb{Z}$.
**Étape 3 — Conclure.**
L'ensemble proposé est exactement l'ensemble des solutions de l'équation : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser une valeur remarquable.**
On sait que $\tan\frac{\pi}{3}=\frac{\sin\frac{\pi}{3}}{\cos\frac{\pi}{3}}=\frac{\frac{\sqrt3}{2}}{\frac{1}{2}}=\sqrt3$.
**Étape 2 — Écrire les solutions.**
L'équation $\tan x=\tan\frac{\pi}{3}$ équivaut donc à $x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Éliminer les autres propositions.**
A donne $\tan x=\frac{\sqrt3}{3}$. B correspond à $-\frac{\pi}{3}$ modulo $\pi$, donc à une tangente opposée. C impose une période $2\pi$ au lieu de $\pi$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Reconnaître la valeur.**
On a $\tan\left(-\frac{\pi}{4}\right)=-1$. L'équation $\tan x=-1$ a donc pour solutions $x=-\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Chercher dans l'intervalle donné.**
Pour $n=0$, $x=-\frac{\pi}{4}\in\left]-\frac{\pi}{2}\,;\,\frac{\pi}{2}\right[$. Pour $n\ge1$, $x\ge\frac{3\pi}{4}>\frac{\pi}{2}$. Pour $n\le-1$, $x\le-\frac{5\pi}{4}<-\frac{\pi}{2}$.
**Étape 3 — Conclure.**
La seule solution dans l'intervalle est $-\frac{\pi}{4}$, proposition C. A ne convient pas car $\tan\frac{\pi}{4}=1$, B n'appartient pas à l'intervalle et D correspond à $\tan\left(-\frac{\pi}{3}\right)=-\sqrt3$.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Comme $\tan\left(-\frac{\pi}{4}\right)=-1$, on a $\tan x=-1\iff x=-\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Chercher la plus petite solution strictement positive.**
Pour $n=0$, $x=-\frac{\pi}{4}<0$. Pour $n=1$, $x=-\frac{\pi}{4}+\pi=\frac{3\pi}{4}>0$. Les valeurs de $n$ supérieures donnent des solutions plus grandes.
**Étape 3 — Identifier $k$.**
La plus petite solution strictement positive est $\frac{3\pi}{4}=\frac{k\pi}{4}$ avec $k=3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer la règle générale.**
Si $\tan\alpha=\sqrt3$, alors les solutions de $\tan x=\sqrt3$ sont $x=\alpha+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Appliquer avec $\alpha=\frac{\pi}{3}$.**
On sait que $\tan\frac{\pi}{3}=\sqrt3$, donc les solutions sont $x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Conclure.**
L'écriture proposée $x=\frac{\pi}{3}+2n\pi$ ne donne qu'une solution sur deux : par exemple $x=\frac{4\pi}{3}$ vérifie $\tan x=\sqrt3$ mais ne s'écrit pas de cette façon. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Reconnaître la valeur.**
On a $\tan\left(-\frac{\pi}{6}\right)=\frac{\sin\left(-\frac{\pi}{6}\right)}{\cos\left(-\frac{\pi}{6}\right)}=\frac{-\frac{1}{2}}{\frac{\sqrt3}{2}}=-\frac{1}{\sqrt3}$.
**Étape 2 — Écrire les solutions.**
L'équation $\tan x=-\frac{1}{\sqrt3}$ équivaut donc à $x=-\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Éliminer les autres propositions.**
B correspond à $\tan x=-\sqrt3$, C à $\tan x=\frac{\sqrt3}{3}$ et D omet une partie des solutions en imposant $2n\pi$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x=-\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Tester A.**
On a $\tan\frac{\pi}{4}=1$, donc $x=\frac{\pi}{4}$ est bien solution de $\tan x=1$.
**Étape 2 — Tester B et C.**
B : $\tan\left(2\times\frac{\pi}{4}\right)=\tan\frac{\pi}{2}$, qui n'est pas défini : $x=\frac{\pi}{4}$ n'est pas solution. C : $\frac{\pi}{4}+\pi=\frac{5\pi}{4}$ et $\tan\frac{5\pi}{4}=\tan\frac{\pi}{4}=1$, donc c'est une solution.
**Étape 3 — Tester D et conclure.**
D : $\tan\left(-\frac{\pi}{4}\right)=-1$, donc $x=\frac{\pi}{4}$ est solution. Les équations qui conviennent sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan x=1$ », la proposition C : « $\tan(x+\pi)=1$ » et la proposition D : « $\tan(-x)=-1$ ».`,
    r`**Étape 1 — Poser $y=x+\frac{\pi}{3}$.**
L'équation devient $\tan y=\sqrt3$. Comme $\tan\frac{\pi}{3}=\sqrt3$, on obtient $y=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Revenir à $x$.**
Ainsi $x+\frac{\pi}{3}=\frac{\pi}{3}+n\pi$. En retranchant $\frac{\pi}{3}$ aux deux membres, on obtient $x=n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Choisir la proposition.**
B correspondrait à $x=\frac{2\pi}{3}$, C à $x=\frac{\pi}{3}$ et D à $x=-\frac{\pi}{3}$, qui ne sont pas solutions pour $n=0$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x=n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Écrire l'équation.**
On a $\tan 2x=1\iff 2x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Diviser par $2$.**
On obtient $x=\frac{\pi}{8}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$.
**Étape 3 — Chercher la plus petite solution positive.**
Pour $n=0$, $x=\frac{\pi}{8}>0$. Pour $n\le-1$, $x\le\frac{\pi}{8}-\frac{\pi}{2}=-\frac{3\pi}{8}<0$. La plus petite solution strictement positive est donc $\frac{\pi}{8}=\frac{\pi}{k}$ avec $k=8$.

> **Conclusion.** La réponse est $\boxed{8}$.`,
    r`**Étape 1 — Reconnaître la valeur.**
On a $\tan\frac{\pi}{6}=\frac{\sin\frac{\pi}{6}}{\cos\frac{\pi}{6}}=\frac{\frac{1}{2}}{\frac{\sqrt3}{2}}=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}$.
**Étape 2 — Écrire les solutions.**
L'équation $\tan x=\tan\frac{\pi}{6}$ équivaut à $x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Vérifier et conclure.**
L'ensemble proposé coïncide bien avec les solutions, car la période de la tangente est $\pi$. Pour $n=1$, on obtient $x=\frac{7\pi}{6}$ et $\tan\frac{7\pi}{6}=\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Trouver une solution particulière.**
On a $\tan\left(-\frac{\pi}{3}\right)=-\sqrt3$, donc les solutions de $\tan x=-\sqrt3$ sont $x=-\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$. L'écriture A est correcte.
**Étape 2 — Vérifier B et réfuter C.**
En décalant $n$ d'une unité, $-\frac{\pi}{3}+\pi=\frac{2\pi}{3}$, donc $x=\frac{2\pi}{3}+n\pi$ décrit aussi toutes les solutions : B est correcte. C correspond à $\tan x=\sqrt3$ et non à $-\sqrt3$ : C est fausse.
**Étape 3 — Réfuter D et conclure.**
D ne donne qu'une solution sur deux, car sa période est $2\pi$ au lieu de $\pi$ : par exemple $x=\frac{2\pi}{3}$ est solution mais ne s'écrit pas $-\frac{\pi}{3}+2n\pi$. Les écritures correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=-\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$ » et la proposition B : « $x=\frac{2\pi}{3}+n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Poser $y=x-\frac{\pi}{4}$.**
L'équation $\tan\left(x-\frac{\pi}{4}\right)=-1$ devient $\tan y=-1$. Comme $\tan\left(-\frac{\pi}{4}\right)=-1$, on a $y=-\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Revenir à $x$.**
Donc $x-\frac{\pi}{4}=-\frac{\pi}{4}+n\pi$, ce qui donne $x=n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Choisir la proposition.**
A et B correspondent à des valeurs où la tangente n'est pas définie. C donne $\tan\left(\frac{\pi}{4}-\frac{\pi}{4}\right)=\tan 0=0$, et non $-1$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x=n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Poser $y=2x+\frac{\pi}{3}$.**
L'équation devient $\tan y=-1$. Donc $y=-\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Isoler $2x$.**
On a $2x=-\frac{\pi}{4}-\frac{\pi}{3}+n\pi=-\frac{3\pi}{12}-\frac{4\pi}{12}+n\pi=-\frac{7\pi}{12}+n\pi$.
**Étape 3 — Diviser par $2$ et choisir.**
Ainsi $x=-\frac{7\pi}{24}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$. A et B ne vérifient pas la constante, et D oublie la division par $2$ de la période. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=-\frac{7\pi}{24}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Écrire les solutions générales.**
On a $\tan x=1\iff x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Sélectionner celles de $[0\,;\,3\pi[$.**
Pour $n=0$, $x=\frac{\pi}{4}$. Pour $n=1$, $x=\frac{5\pi}{4}$. Pour $n=2$, $x=\frac{9\pi}{4}=2{,}25\pi$. Pour $n=3$, $x=\frac{13\pi}{4}=3{,}25\pi>3\pi$. Pour $n<0$, $x<0$.
**Étape 3 — Compter.**
Il y a donc exactement $3$ solutions dans $[0\,;\,3\pi[$ : $\frac{\pi}{4}$, $\frac{5\pi}{4}$ et $\frac{9\pi}{4}$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Écrire les solutions générales.**
On a $\tan x=\sqrt3\iff x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Sélectionner celles de $[0\,;\,2\pi[$.**
Pour $n=0$, $x=\frac{\pi}{3}$. Pour $n=1$, $x=\frac{\pi}{3}+\pi=\frac{4\pi}{3}$. Pour $n=2$, $x=\frac{7\pi}{3}>2\pi$. Pour $n=-1$, $x=-\frac{2\pi}{3}<0$.
**Étape 3 — Compter.**
Il y a exactement $2$ solutions dans $[0\,;\,2\pi[$ : $\frac{\pi}{3}$ et $\frac{4\pi}{3}$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.**
La tangente est de période $\pi$ : si $\tan\alpha=k$, alors pour tout $x=\alpha+n\pi$ avec $n\in\mathbb{Z}$, $\tan x=k$, et réciproquement. A est vraie.
**Étape 2 — Vérifier B et C.**
B : les solutions $x=\alpha+n\pi$ existent pour tout $n\in\mathbb{Z}$, donc il y en a une infinité : B est vraie. C : sur $[0\,;\,\pi[$, la tangente prend chaque valeur réelle exactement une fois ; en particulier $\tan x=\sqrt3$ a pour unique solution $x=\frac{\pi}{3}$ : C est vraie.
**Étape 3 — Réfuter D.**
D ne donne que $x=2n\pi$, ce qui omet les solutions $x=(2n+1)\pi$ comme $x=\pi$ ; D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\tan\alpha=k$, alors $\tan x=k\iff x=\alpha+n\pi$, $n\in\mathbb{Z}$. », la proposition B : « L'équation $\tan x=2$ admet une infinité de solutions. » et la proposition C : « L'équation $\tan x=\sqrt3$ admet exactement une solution dans $[0\,;\,\pi[$. ».`,
    r`**Étape 1 — Résoudre l'équation.**
On a $\tan 2x=\sqrt3\iff 2x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$, donc $x=\frac{\pi}{6}+\frac{n\pi}{2}$.
**Étape 2 — Sélectionner dans $[0\,;\,\pi[$.**
Pour $n=0$, $x=\frac{\pi}{6}$. Pour $n=1$, $x=\frac{\pi}{6}+\frac{\pi}{2}=\frac{\pi}{6}+\frac{3\pi}{6}=\frac{4\pi}{6}=\frac{2\pi}{3}$. Pour $n=2$, $x=\frac{7\pi}{6}>\pi$ ; pour $n=-1$, $x=-\frac{\pi}{3}<0$.
**Étape 3 — Additionner et identifier $k$.**
La somme vaut $\frac{\pi}{6}+\frac{2\pi}{3}=\frac{\pi}{6}+\frac{4\pi}{6}=\frac{5\pi}{6}=\frac{k\pi}{6}$ avec $k=5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
  ],
  "1re-trigonometrie-p6-s2": [
    r`**Étape 1 — Factoriser par $R$.**
On écrit $a\cos x+b\sin x=R\left(\frac{a}{R}\cos x+\frac{b}{R}\sin x\right)$ et on veut $\frac{a}{R}=\cos\varphi$, $\frac{b}{R}=\sin\varphi$.
**Étape 2 — Utiliser $\cos^2\varphi+\sin^2\varphi=1$.**
On doit avoir $\left(\frac{a}{R}\right)^2+\left(\frac{b}{R}\right)^2=1$, soit $\frac{a^2+b^2}{R^2}=1$. Comme $R>0$, on obtient $R=\sqrt{a^2+b^2}$.
**Étape 3 — Éliminer les autres propositions.**
A soustrait les carrés, C oublie la racine et D n'est pas homogène. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $R=\sqrt{a^2+b^2}$ ».`,
    r`**Étape 1 — Développer $R\cos(x-\varphi)$.**
La formule d'addition donne $R\cos(x-\varphi)=R(\cos x\cos\varphi+\sin x\sin\varphi)=R\cos\varphi\cos x+R\sin\varphi\sin x$.
**Étape 2 — Identifier avec $a\cos x+b\sin x$.**
On obtient $R\cos\varphi=a$ et $R\sin\varphi=b$, donc $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$.
**Étape 3 — Choisir la proposition.**
A échange les rôles du cosinus et du sinus, B introduit un signe moins erroné et D oublie la division par $R$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $\cos x+\sin x=R\cos\left(x-\frac{\pi}{4}\right)$, on a $a=1$ et $b=1$.
**Étape 2 — Calculer $R$.**
La formule $R=\sqrt{a^2+b^2}$ donne $R=\sqrt{1^2+1^2}=\sqrt2$.
**Étape 3 — Arrondir au centième et vérifier.**
Comme $\sqrt2\approx 1{,}4142$, le chiffre des centièmes est $1$ et le suivant est $4$, donc l'arrondi au centième est $1{,}41$. On peut vérifier pour $x=0$ : $\cos 0+\sin 0=1$ et $\sqrt2\cos\left(-\frac{\pi}{4}\right)=\sqrt2\times\frac{\sqrt2}{2}=1$.

> **Conclusion.** La réponse est $\boxed{1.41}$.`,
    r`**Étape 1 — Développer le membre de droite.**
On a $\sqrt2\cos\left(x-\frac{\pi}{4}\right)=\sqrt2\left(\cos x\cos\frac{\pi}{4}+\sin x\sin\frac{\pi}{4}\right)$.
**Étape 2 — Remplacer les valeurs remarquables.**
Comme $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$, on obtient $\sqrt2\left(\cos x\frac{\sqrt2}{2}+\sin x\frac{\sqrt2}{2}\right)=\cos x+\sin x$.
**Étape 3 — Conclure.**
L'égalité proposée est donc vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\sqrt3\cos x+\sin x$, on a $a=\sqrt3$ et $b=1$, donc $R=\sqrt{(\sqrt3)^2+1^2}=\sqrt{3+1}=2$.
**Étape 2 — Déterminer $\varphi$.**
On a $\cos\varphi=\frac{a}{R}=\frac{\sqrt3}{2}$ et $\sin\varphi=\frac{b}{R}=\frac{1}{2}$, donc $\varphi=\frac{\pi}{6}$. Ainsi $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$.
**Étape 3 — Éliminer les autres propositions.**
B donne $\cos\left(x+\frac{\pi}{6}\right)$, C correspond à $\varphi=\frac{\pi}{3}$ et D utilise un sinus. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $2\cos\left(x-\frac{\pi}{6}\right)$ ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\cos x-\sin x$, on a $a=1$ et $b=-1$, donc $R=\sqrt{1^2+(-1)^2}=\sqrt2$.
**Étape 2 — Déterminer $\varphi$.**
On cherche $R\cos(x-\varphi)$ avec $\cos\varphi=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$ et $\sin\varphi=\frac{-1}{\sqrt2}=-\frac{\sqrt2}{2}$, donc $\varphi=-\frac{\pi}{4}$. Ainsi $\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$.
**Étape 3 — Éliminer les autres propositions.**
A et C donnent un décalage d'angle erroné. B utilise un sinus : $\sqrt2\sin\left(x+\frac{\pi}{4}\right)$ vaut $\cos x+\sin x$ et non $\cos x-\sin x$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt2\cos\left(x+\frac{\pi}{4}\right)$ ».`,
    r`**Étape 1 — Développer le membre de droite.**
On a $R\cos\left(x+\frac{\pi}{4}\right)=R\left(\cos x\cos\frac{\pi}{4}-\sin x\sin\frac{\pi}{4}\right)=\frac{R\sqrt2}{2}(\cos x-\sin x)$.
**Étape 2 — Comparer à $\cos x-\sin x$.**
Pour que l'égalité soit vraie pour tout $x$, on doit avoir $\frac{R\sqrt2}{2}=1$, donc $R\sqrt2=2$ et $R=\frac{2}{\sqrt2}=\sqrt2$.
**Étape 3 — Calculer $R^2$.**
On obtient $R^2=(\sqrt2)^2=2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Développer le membre de droite.**
On a $\sqrt2\cos\left(x+\frac{\pi}{4}\right)=\sqrt2\left(\cos x\cos\frac{\pi}{4}-\sin x\sin\frac{\pi}{4}\right)$.
**Étape 2 — Remplacer les valeurs remarquables.**
Comme $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$, on obtient $\sqrt2\left(\cos x\frac{\sqrt2}{2}-\sin x\frac{\sqrt2}{2}\right)=\cos x-\sin x$.
**Étape 3 — Conclure.**
L'égalité proposée est donc vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\sqrt3\cos x+\sin x$, on a $a=\sqrt3$ et $b=1$, donc $R=\sqrt{3+1}=2$.
**Étape 2 — Écrire sous la forme $R\sin(x+\psi)$.**
On cherche $\cos\psi=\frac{b}{R}=\frac{1}{2}$ et $\sin\psi=\frac{a}{R}=\frac{\sqrt3}{2}$, donc $\psi=\frac{\pi}{3}$. Ainsi $\sqrt3\cos x+\sin x=2\sin\left(x+\frac{\pi}{3}\right)$.
**Étape 3 — Éliminer les autres propositions.**
A donne $\psi=\frac{\pi}{6}$, B donne un sinus décalé de $-\frac{\pi}{3}$ et D donne $\psi=\frac{2\pi}{3}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2\sin\left(x+\frac{\pi}{3}\right)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $R=\sqrt{1^2+1^2}=\sqrt2$, $\cos\varphi=\frac{1}{\sqrt2}$ et $\sin\varphi=\frac{1}{\sqrt2}$ donnent $\varphi=\frac{\pi}{4}$, donc l'égalité est vraie. B : $a=1$, $b=-1$, $R=\sqrt2$, $\cos\varphi=\frac{\sqrt2}{2}$ et $\sin\varphi=-\frac{\sqrt2}{2}$ donnent $\varphi=-\frac{\pi}{4}$, d'où $\sqrt2\cos\left(x+\frac{\pi}{4}\right)$ : c'est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $R=\sqrt{3+1}=2$, $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=\frac{1}{2}$ donnent $\varphi=\frac{\pi}{6}$, donc l'égalité est vraie. D : pour $\cos x+\sqrt3\sin x$, on a $\sin\varphi=\frac{\sqrt3}{2}$, donc $\varphi=\frac{\pi}{3}$ et non $\frac{\pi}{6}$ ; D est fausse.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$ », la proposition B : « $\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$ » et la proposition C : « $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$ ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $3\cos x+4\sin x$, on a $R=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.
**Étape 2 — Identifier $\cos\varphi$ et $\sin\varphi$.**
Dans $5\cos(x-\varphi)$, on a $\cos\varphi=\frac{a}{R}=\frac{3}{5}$ et $\sin\varphi=\frac{b}{R}=\frac{4}{5}$.
**Étape 3 — Choisir la proposition.**
A échange le cosinus et le sinus, C introduit un signe moins erroné et D donne un rapport supérieur à $1$ pour un cosinus. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$ ».`,
    r`**Étape 1 — Mettre sous la forme $R\cos(x-\varphi)$.**
On a $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$.
**Étape 2 — Encadrer le cosinus.**
Pour tout réel $x$, on a $-1\le\cos(x-\varphi)\le1$, donc $-5\le5\cos(x-\varphi)\le5$.
**Étape 3 — Atteindre le maximum.**
Le maximum $5$ est atteint lorsque $\cos(x-\varphi)=1$, c'est-à-dire $x=\varphi+2n\pi$ avec $n\in\mathbb{Z}$. La valeur maximale est donc $5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $R$.**
Pour $\cos x+\sqrt3\sin x$, on a $a=1$, $b=\sqrt3$, donc $R=\sqrt{1^2+(\sqrt3)^2}=\sqrt{1+3}=2$.
**Étape 2 — Déterminer $\varphi$.**
On a $\cos\varphi=\frac{1}{2}$ et $\sin\varphi=\frac{\sqrt3}{2}$, donc $\varphi=\frac{\pi}{3}$. Ainsi $\cos x+\sqrt3\sin x=2\cos\left(x-\frac{\pi}{3}\right)$.
**Étape 3 — Conclure et vérifier.**
L'égalité proposée est donc vraie. Pour $x=0$, le membre de gauche vaut $1$ et le membre de droite $2\cos\frac{\pi}{3}=2\times\frac{1}{2}=1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $R=\sqrt{3^2+4^2}=\sqrt{25}=5$, vrai. B : $R=\sqrt{2^2+(-2)^2}=\sqrt{8}=2\sqrt2$, vrai.
**Étape 2 — Vérifier C.**
C : $R=\sqrt{1^2+(-\sqrt3)^2}=\sqrt{1+3}=2$, vrai.
**Étape 3 — Réfuter D et conclure.**
D : $R=\sqrt{5^2+12^2}=\sqrt{25+144}=\sqrt{169}=13$, et non $17$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $3\cos x+4\sin x$, on a $R=5$. », la proposition B : « Pour $2\cos x-2\sin x$, on a $R=2\sqrt2$. » et la proposition C : « Pour $\cos x-\sqrt3\sin x$, on a $R=2$. ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\sqrt3\cos x-\sin x$, on a $a=\sqrt3$ et $b=-1$, donc $R=\sqrt{3+1}=2$.
**Étape 2 — Déterminer $\varphi$.**
On cherche $2\cos(x-\varphi)$ avec $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=-\frac{1}{2}$, donc $\varphi=-\frac{\pi}{6}$. Ainsi $\sqrt3\cos x-\sin x=2\cos\left(x+\frac{\pi}{6}\right)$.
**Étape 3 — Éliminer les autres propositions.**
A correspond à $\varphi=\frac{\pi}{6}$, donc à $\sqrt3\cos x+\sin x$. B correspond à $\varphi=-\frac{\pi}{3}$ et C à une écriture en sinus. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $2\cos\left(x+\frac{\pi}{6}\right)$ ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\cos x+\sin x$, on a $R=\sqrt{1^2+1^2}=\sqrt2$.
**Étape 2 — Chercher la forme $R\sin(x+\psi)$.**
On écrit $R\sin(x+\psi)=R(\sin x\cos\psi+\cos x\sin\psi)$. En identifiant avec $\cos x+\sin x$, il faut $\cos\psi=\frac{1}{\sqrt2}$ et $\sin\psi=\frac{1}{\sqrt2}$, donc $\psi=\frac{\pi}{4}$.
**Étape 3 — Conclure et éliminer les autres propositions.**
On obtient $\cos x+\sin x=\sqrt2\sin\left(x+\frac{\pi}{4}\right)$. A a un signe moins erroné, C décale de $\frac{\pi}{2}$ et D utilise un cosinus avec un signe plus. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt2\sin\left(x+\frac{\pi}{4}\right)$ ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\sqrt3\cos x-\sin x$, on a $a=\sqrt3$ et $b=-1$, donc $R=\sqrt{3+1}=2$.
**Étape 2 — Déterminer l'angle.**
On écrit $2\cos\left(x+\frac{\pi}{k}\right)=2\cos(x-\varphi)$ avec $\varphi=-\frac{\pi}{k}$. Les coordonnées donnent $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=-\frac{1}{2}$, donc $\varphi=-\frac{\pi}{6}$, c'est-à-dire $-\frac{\pi}{k}=-\frac{\pi}{6}$.
**Étape 3 — Conclure.**
On obtient $k=6$.

> **Conclusion.** La réponse est $\boxed{6}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $5\cos x+12\sin x$, on a $R=\sqrt{5^2+12^2}=\sqrt{169}=13$. L'expression s'écrit $13\cos(x-\varphi)$, qui varie entre $-13$ et $13$. A et B sont donc vraies.
**Étape 2 — Vérifier C.**
Pour $3\cos x+4\sin x$, on a $R=\sqrt{9+16}=5$, $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$, donc C est vraie.
**Étape 3 — Réfuter D.**
Pour $2\cos x+2\sqrt3\sin x$, on a $R=\sqrt{4+12}=4$. Dans la forme $R\sin(x+\psi)$, on a $\cos\psi=\frac{2\sqrt3}{4}=\frac{\sqrt3}{2}$ et $\sin\psi=\frac{2}{4}=\frac{1}{2}$, donc $\psi=\frac{\pi}{6}$ et non $\frac{\pi}{3}$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'expression $5\cos x+12\sin x$ admet pour maximum $13$ sur $\mathbb{R}$. », la proposition B : « L'expression $5\cos x+12\sin x$ admet pour minimum $-13$ sur $\mathbb{R}$. » et la proposition C : « Pour tout réel $x$, $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$. ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $2\cos x+2\sqrt3\sin x$, on a $a=2$ et $b=2\sqrt3$, donc $R=\sqrt{2^2+(2\sqrt3)^2}=\sqrt{4+12}=\sqrt{16}=4$.
**Étape 2 — Déterminer $\varphi$.**
On a $\cos\varphi=\frac{a}{R}=\frac{2}{4}=\frac{1}{2}$ et $\sin\varphi=\frac{b}{R}=\frac{2\sqrt3}{4}=\frac{\sqrt3}{2}$, donc $\varphi=\frac{\pi}{3}$.
**Étape 3 — Conclure.**
Ainsi $2\cos x+2\sqrt3\sin x=4\cos\left(x-\frac{\pi}{3}\right)$, donc $k=3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Identifier les coordonnées.**
Dans $5\cos x+12\sin x=13\cos(x-\varphi)$, on a $\cos\varphi=\frac{5}{13}$ et $\sin\varphi=\frac{12}{13}$. Comme $\cos\varphi\ne0$, on peut écrire $\tan\varphi=\frac{\sin\varphi}{\cos\varphi}$.
**Étape 2 — Calculer.**
On obtient $\tan\varphi=\frac{\frac{12}{13}}{\frac{5}{13}}=\frac{12}{5}=2{,}4$.
**Étape 3 — Vérifier.**
On a bien $R=\sqrt{5^2+12^2}=13$, et $\cos^2\varphi+\sin^2\varphi=\frac{25}{169}+\frac{144}{169}=1$. Le quotient donne bien $\tan\varphi=2{,}4$.

> **Conclusion.** La réponse est $\boxed{2.4}$.`,
  ],
  "1re-trigonometrie-p6-s3": [
    r`**Étape 1 — Se ramener à une équation en cosinus.**
On écrit $a\cos x+b\sin x=R\cos(x-\varphi)$ avec $R=\sqrt{a^2+b^2}$. L'équation devient $R\cos(x-\varphi)=c$, soit $\cos(x-\varphi)=\frac{c}{R}$.
**Étape 2 — Condition d'existence.**
Un réel $t$ vérifie $\cos t=\frac{c}{R}$ si et seulement si $-1\le\frac{c}{R}\le1$, ce qui équivaut à $\lvert c\rvert\le R$.
**Étape 3 — Éliminer les autres propositions.**
A ne suppose que $c\le R$ et oublie les valeurs négatives de $c$. C est l'inégalité inverse et D oublie la racine carrée dans $R$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert c\rvert\le R$ ».`,
    r`**Étape 1 — Factoriser par $R$.**
On écrit $a\cos x+b\sin x=R\left(\frac{a}{R}\cos x+\frac{b}{R}\sin x\right)=R(\cos\varphi\cos x+\sin\varphi\sin x)$.
**Étape 2 — Utiliser la formule d'addition.**
On reconnaît $R\cos(x-\varphi)$. L'équation $a\cos x+b\sin x=c$ devient donc $R\cos(x-\varphi)=c$, soit $\cos(x-\varphi)=\frac{c}{R}$.
**Étape 3 — Éliminer les autres propositions.**
A oublie la division par $R$, B utilise un sinus et D change le signe de $\varphi$ en écrivant $x+\varphi$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos(x-\varphi)=\frac{c}{R}$ ».`,
    r`**Étape 1 — Calculer $R$.**
On a $a=2$ et $b=2$, donc $R=\sqrt{2^2+2^2}=\sqrt8=2\sqrt2$.
**Étape 2 — Comparer $c$ et $R$.**
Ici $c=3$. Or $R=2\sqrt2\approx 2{,}828$, donc $\lvert c\rvert=3>R$. L'équation $R\cos(x-\varphi)=3$ n'a pas de solution, car $\lvert\cos(x-\varphi)\rvert\le1$ donne $\lvert R\cos(x-\varphi)\rvert\le2\sqrt2<3$.
**Étape 3 — Conclure.**
Le nombre de solutions de l'équation sur $\mathbb{R}$ est donc $0$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Reconnaître la forme $a\cos x+b\sin x$.**
On a $a=1$, $b=1$, donc $R=\sqrt{1^2+1^2}=\sqrt2$ et $\varphi=\frac{\pi}{4}$. Ainsi $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.
**Étape 2 — Encadrer le membre de gauche.**
Pour tout réel $x$, on a $-1\le\cos\left(x-\frac{\pi}{4}\right)\le1$, donc $-\sqrt2\le\cos x+\sin x\le\sqrt2$.
**Étape 3 — Conclure.**
Comme $2>\sqrt2$, l'équation $\cos x+\sin x=2$ ne peut pas être vérifiée. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $R$ et $\varphi$.**
Pour $\sqrt2\cos x+\sqrt2\sin x$, on a $a=b=\sqrt2$, donc $R=\sqrt{2+2}=2$. De plus $\cos\varphi=\frac{\sqrt2}{2}$ et $\sin\varphi=\frac{\sqrt2}{2}$, donc $\varphi=\frac{\pi}{4}$.
**Étape 2 — Transformer l'équation.**
Ainsi $\sqrt2\cos x+\sqrt2\sin x=2\cos\left(x-\frac{\pi}{4}\right)$. L'équation devient $2\cos\left(x-\frac{\pi}{4}\right)=1$, soit $\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{2}$.
**Étape 3 — Éliminer les autres propositions.**
B oublie le facteur $2$ dans le quotient, C donne un quotient supérieur à $1$ et D change le signe de $\frac{\pi}{4}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{2}$ ».`,
    r`**Étape 1 — Mettre sous la forme $R\cos(x-\varphi)$.**
Pour $2\cos x+2\sin x$, on a $R=\sqrt{2^2+2^2}=2\sqrt2$ et $\varphi=\frac{\pi}{4}$, donc $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.
**Étape 2 — Résoudre l'équation.**
On obtient $\cos\left(x-\frac{\pi}{4}\right)=\frac{\sqrt6}{2\sqrt2}=\frac{\sqrt3}{2}$. Donc $x-\frac{\pi}{4}=\pm\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Sélectionner dans $[0\,;\,2\pi[$.**
On trouve $x=\frac{\pi}{4}+\frac{\pi}{6}=\frac{5\pi}{12}$ et $x=\frac{\pi}{4}-\frac{\pi}{6}=\frac{\pi}{12}$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\left\{\frac{\pi}{12}\,;\,\frac{5\pi}{12}\right\}$ ».`,
    r`**Étape 1 — Condition d'existence.**
Pour $3\cos x+4\sin x=c$, on a $R=\sqrt{3^2+4^2}=\sqrt{25}=5$. L'équation admet des solutions si et seulement si $\lvert c\rvert\le5$.
**Étape 2 — Chercher $c$ entier.**
Les entiers $c$ tels que $\lvert c\rvert\le5$ sont $-5,-4,-3,-2,-1,0,1,2,3,4,5$. Le plus grand d'entre eux est $c=5$.
**Étape 3 — Vérifier.**
Pour $c=5$, on a $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$. En $x=\varphi$, l'expression vaut $5$. Le plus grand entier est donc $5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $R$ et mettre sous forme de cosinus.**
Pour $3\cos x+4\sin x$, on a $R=\sqrt{3^2+4^2}=5$. On écrit $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$.
**Étape 2 — Déterminer le maximum.**
Pour tout réel $x$, on a $\cos(x-\varphi)\le1$, donc $3\cos x+4\sin x\le5$. La valeur maximale est $5$.
**Étape 3 — Conclure.**
Puisque $5<6$, l'équation $3\cos x+4\sin x=6$ n'admet aucune solution. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
On a $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.
**Étape 2 — Résoudre.**
L'équation devient $\sqrt2\cos\left(x-\frac{\pi}{4}\right)=1$, soit $\cos\left(x-\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$. Donc $x-\frac{\pi}{4}=\pm\frac{\pi}{4}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Isoler $x$ et conclure.**
On obtient $x=\frac{\pi}{2}+2n\pi$ ou $x=2n\pi$, ce qui correspond à la proposition B. A donne $\frac{\pi}{4}$ et $\frac{3\pi}{4}$, qui ne sont pas solutions, et C, D ne donnent pas toutes les solutions.

> **Conclusion.** La bonne réponse est la proposition B : « $x=2n\pi$ ou $x=\frac{\pi}{2}+2n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser l'encadrement.**
On sait que $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$, donc $\lvert\cos x+\sin x\rvert\le\sqrt2$.
**Étape 2 — Tester A, B et C.**
A : pour $x=0$, $\cos 0+\sin 0=1$, donc $1$ est atteint, vraie. B : pour $x=\frac{\pi}{4}$, $\cos\frac{\pi}{4}+\sin\frac{\pi}{4}=\sqrt2$, vraie. C : $\frac{3}{2}>\sqrt2$, donc aucune solution, fausse.
**Étape 3 — Tester D.**
Pour D, on a $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$. L'équation $2\sqrt2\cos\left(x-\frac{\pi}{4}\right)=-2$ a des solutions car $\left\lvert\frac{-2}{2\sqrt2}\right\rvert=\frac{1}{\sqrt2}\le1$ ; par exemple $x=\frac{5\pi}{4}$ convient. D est vraie. Les équations qui conviennent sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x+\sin x=1$ », la proposition B : « $\cos x+\sin x=\sqrt2$ » et la proposition D : « $2\cos x+2\sin x=-2$ ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
Pour $\sqrt3\cos x+\sin x$, on a $R=\sqrt{3+1}=2$, $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=\frac{1}{2}$, donc $\varphi=\frac{\pi}{6}$. Ainsi $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$.
**Étape 2 — Résoudre.**
L'équation devient $2\cos\left(x-\frac{\pi}{6}\right)=1$, soit $\cos\left(x-\frac{\pi}{6}\right)=\frac{1}{2}$. Donc $x-\frac{\pi}{6}=\pm\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Isoler $x$.**
On obtient $x=\frac{\pi}{6}+\frac{\pi}{3}+2n\pi=\frac{\pi}{2}+2n\pi$ ou $x=\frac{\pi}{6}-\frac{\pi}{3}+2n\pi=-\frac{\pi}{6}+2n\pi$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $x=\frac{\pi}{2}+2n\pi$ ou $x=-\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
Pour $\cos x+\sqrt3\sin x$, on a $R=\sqrt{1+3}=2$, $\cos\varphi=\frac{1}{2}$ et $\sin\varphi=\frac{\sqrt3}{2}$, donc $\varphi=\frac{\pi}{3}$. Ainsi $\cos x+\sqrt3\sin x=2\cos\left(x-\frac{\pi}{3}\right)$.
**Étape 2 — Résoudre.**
On obtient $2\cos\left(x-\frac{\pi}{3}\right)=\sqrt3$, soit $\cos\left(x-\frac{\pi}{3}\right)=\frac{\sqrt3}{2}$. Donc $x-\frac{\pi}{3}=\pm\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Compter dans $[0\,;\,2\pi[$.**
Les solutions sont $x=\frac{\pi}{3}+\frac{\pi}{6}=\frac{\pi}{2}$ et $x=\frac{\pi}{3}-\frac{\pi}{6}=\frac{\pi}{6}$ pour $n=0$ ; les valeurs suivantes sont hors de l'intervalle. Il y a donc $2$ solutions.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
On a $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$, car $R=\sqrt{2^2+2^2}=2\sqrt2$ et $\varphi=\frac{\pi}{4}$. L'équation $2\cos x+2\sin x=2$ équivaut donc à $\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$.
**Étape 2 — Résoudre.**
On a $x-\frac{\pi}{4}=\pm\frac{\pi}{4}+2n\pi$, $n\in\mathbb{Z}$, donc $x=\frac{\pi}{2}+2n\pi$ ou $x=2n\pi$.
**Étape 3 — Compter dans $[0\,;\,2\pi[$.**
Pour $n=0$, on trouve $x=\frac{\pi}{2}$ et $x=0$. Pour $n=1$, $x=\frac{5\pi}{2}$ et $x=2\pi$ sont hors de l'intervalle, la borne $2\pi$ étant exclue. Il y a exactement deux solutions : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la forme $R\cos(x-\varphi)=c$ donne $\cos(x-\varphi)=\frac{c}{R}$. Il y a une solution si et seulement si $\lvert c\rvert\le R$, ce qui équivaut à $c^2\le R^2=a^2+b^2$. A est vraie. B : c'est la transformation obtenue par la factorisation $a\cos x+b\sin x=R\cos(x-\varphi)$. B est vraie.
**Étape 2 — Vérifier C.**
Si $c=R$, l'équation devient $\cos(x-\varphi)=1$, donc $x-\varphi=2n\pi$, soit $x=\varphi+2n\pi$ avec $n\in\mathbb{Z}$. C est vraie.
**Étape 3 — Réfuter D et conclure.**
Si $c=0$, l'équation devient $\cos(x-\varphi)=0$, qui admet les solutions $x=\varphi+\frac{\pi}{2}+n\pi$, $n\in\mathbb{Z}$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Elle admet au moins une solution si et seulement si $c^2\le a^2+b^2$. », la proposition B : « Elle équivaut à $\cos(x-\varphi)=\frac{c}{R}$ où $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$. » et la proposition C : « Lorsque $c=R$, ses solutions sont $x=\varphi+2n\pi$, $n\in\mathbb{Z}$. ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
Pour $\sqrt3\cos x-\sin x$, on a $R=\sqrt{3+1}=2$, $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=-\frac{1}{2}$, donc $\varphi=-\frac{\pi}{6}$. Ainsi $\sqrt3\cos x-\sin x=2\cos\left(x+\frac{\pi}{6}\right)$.
**Étape 2 — Résoudre.**
On obtient $2\cos\left(x+\frac{\pi}{6}\right)=\sqrt3$, soit $\cos\left(x+\frac{\pi}{6}\right)=\frac{\sqrt3}{2}$. Donc $x+\frac{\pi}{6}=\pm\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Isoler $x$.**
On trouve $x=-\frac{\pi}{6}+\frac{\pi}{6}+2n\pi=2n\pi$ ou $x=-\frac{\pi}{6}-\frac{\pi}{6}+2n\pi=-\frac{\pi}{3}+2n\pi$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=2n\pi$ ou $x=-\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
Pour $2\cos x+2\sin x$, on a $R=2\sqrt2$ et $\varphi=\frac{\pi}{4}$, donc $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.
**Étape 2 — Résoudre.**
L'équation devient $2\sqrt2\cos\left(x-\frac{\pi}{4}\right)=\sqrt2$, soit $\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{2}$. Donc $x-\frac{\pi}{4}=\pm\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Isoler $x$ et choisir.**
On obtient $x=\frac{\pi}{4}+\frac{\pi}{3}+2n\pi=\frac{7\pi}{12}+2n\pi$ ou $x=\frac{\pi}{4}-\frac{\pi}{3}+2n\pi=-\frac{\pi}{12}+2n\pi$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\frac{7\pi}{12}+2n\pi$ ou $x=-\frac{\pi}{12}+2n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
Pour $\cos x-\sin x$, on a $R=\sqrt2$ et $\varphi=-\frac{\pi}{4}$, donc $\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$.
**Étape 2 — Résoudre.**
L'équation $\sqrt2\cos\left(x+\frac{\pi}{4}\right)=1$ donne $\cos\left(x+\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$, donc $x+\frac{\pi}{4}=\pm\frac{\pi}{4}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Sélectionner dans $[0\,;\,2\pi[$.**
On obtient $x=2n\pi$ ou $x=-\frac{\pi}{2}+2n\pi$. Dans $[0\,;\,2\pi[$, les solutions sont $x=0$ et $x=\frac{3\pi}{2}$ : il y en a $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
On a $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$. L'équation devient $\cos\left(x-\frac{\pi}{4}\right)=\frac{\sqrt2}{2\sqrt2}=\frac{1}{2}$.
**Étape 2 — Trouver les solutions dans $[0\,;\,2\pi[$.**
On a $x-\frac{\pi}{4}=\pm\frac{\pi}{3}+2n\pi$. Pour $n=0$, on trouve $x=\frac{7\pi}{12}$ et $x=-\frac{\pi}{12}$, qui est hors de l'intervalle. Pour $n=1$, on trouve $x=\frac{7\pi}{12}+2\pi$, hors de l'intervalle, et $x=-\frac{\pi}{12}+2\pi=\frac{23\pi}{12}$.
**Étape 3 — Additionner.**
La somme vaut $\frac{7\pi}{12}+\frac{23\pi}{12}=\frac{30\pi}{12}=\frac{5\pi}{2}=\frac{k\pi}{2}$ avec $k=5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Étudier A.**
On a $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$. L'équation $\cos\left(x-\frac{\pi}{4}\right)=0$ donne $x-\frac{\pi}{4}=\frac{\pi}{2}+n\pi$, soit $x=\frac{3\pi}{4}+n\pi$. Dans $[0\,;\,2\pi[$, on obtient $\frac{3\pi}{4}$ et $\frac{7\pi}{4}$ : exactement deux solutions. A est vraie.
**Étape 2 — Étudier B.**
On a $\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$. L'équation $\cos\left(x+\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$ donne $x+\frac{\pi}{4}=\pm\frac{\pi}{4}+2n\pi$, soit $x=2n\pi$ ou $x=-\frac{\pi}{2}+2n\pi$. Dans $[0\,;\,2\pi[$, les solutions sont $0$ et $\frac{3\pi}{2}$ : exactement deux. B est vraie.
**Étape 3 — Étudier C et D.**
C : $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$. L'équation $\cos\left(x-\frac{\pi}{6}\right)=1$ donne $x=\frac{\pi}{6}+2n\pi$, soit une seule solution $\frac{\pi}{6}$ dans $[0\,;\,2\pi[$ : C est fausse. D : $2\cos x+2\sin x=3$ n'a aucune solution car $3>2\sqrt2$ : D est fausse. Les équations qui conviennent sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x+\sin x=0$ » et la proposition B : « $\cos x-\sin x=1$ ».`,
    r`**Étape 1 — Condition d'existence.**
Pour $3\cos x+4\sin x=m$, on a $R=\sqrt{3^2+4^2}=5$ et $3\cos x+4\sin x=5\cos(x-\varphi)$. L'équation admet des solutions si et seulement si $\lvert m\rvert\le5$.
**Étape 2 — Lister les entiers.**
Les valeurs entières de $m$ vérifiant $-5\le m\le5$ sont $-5,-4,-3,-2,-1,0,1,2,3,4,5$.
**Étape 3 — Compter.**
Il y a $5$ entiers négatifs, l'entier $0$ et $5$ entiers positifs, soit $5+1+5=11$ valeurs entières. Chacune convient puisque la condition $\lvert m\rvert\le5$ est vérifiée.

> **Conclusion.** La réponse est $\boxed{11}$.`,
  ],
  "1re-trigonometrie-p7-s0": [
    r`**Étape 1 — Rappeler la périodicité.**
Pour tout réel $x$, on a $\cos(x+2\pi)=\cos x$. Le nombre $2\pi$ est donc une période de la fonction $\cos$.

**Étape 2 — Montrer que c'est la plus petite.**
Supposons que $T>0$ soit une période de $\cos$. En choisissant $x=0$, on obtient $\cos T=\cos 0=1$. Les réels dont le cosinus vaut $1$ sont les $2k\pi$ avec $k\in\mathbb{Z}$. Ainsi $T\in2\pi\mathbb{Z}$, et la plus petite valeur strictement positive possible est $2\pi$.

**Étape 3 — Éliminer les autres propositions.**
$\pi$ n'est pas une période car $\cos(0+\pi)=-1\neq1$. De même, $\cos\frac{\pi}{2}=0\neq1$, donc $\frac{\pi}{2}$ n'est pas une période. Enfin $4\pi$ est bien une période, mais ce n'est pas la plus petite. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2\pi$ ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\cos$ est $2\pi$-périodique, donc pour tout réel $x$, $\cos(x+2\pi)=\cos x$. En prenant $x=\frac{\pi}{3}$, on obtient $\cos\left(\frac{\pi}{3}+2\pi\right)=\cos\frac{\pi}{3}$.

**Étape 2 — Calculer la valeur.**
On sait que $\cos\frac{\pi}{3}=\frac12$. Ainsi $\cos\left(\frac{\pi}{3}+2\pi\right)=\frac12=0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{\pi}{3}+2\pi=\frac{7\pi}{3}$ représente le même point du cercle trigonométrique que $\frac{\pi}{3}$, puisque l'on a ajouté un tour complet. Le cosinus est donc bien $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la propriété.**
La fonction $\sin$ est $2\pi$-périodique : pour tout réel $x$, $\sin(x+2\pi)=\sin x$.

**Étape 2 — Conclure.**
L'expression $\sin(x+2\pi)$ est donc égale à $\sin x$ pour tout réel $x$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A correspondrait à $\sin(x+\pi)=-\sin x$, qui est une autre formule. Les propositions C et D remplacent le sinus par le cosinus, ce qui est faux en général : par exemple pour $x=0$, $\sin(2\pi)=0$ alors que $\cos 0=1$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La $2\pi$-périodicité de $\cos$ donne $\cos(x+2\pi)=\cos x$ : A est vraie. Celle de $\sin$ donne $\sin(x+2\pi)=\sin x$ : B est vraie.

**Étape 2 — Vérifier C.**
On applique deux fois la périodicité : $\cos(x+4\pi)=\cos((x+2\pi)+2\pi)=\cos(x+2\pi)=\cos x$. Donc C est vraie.

**Étape 3 — Éliminer D.**
On sait que $\sin(x+\pi)=-\sin x$, et non $\sin x$. Par exemple, pour $x=\frac{\pi}{2}$, $\sin\left(\frac{\pi}{2}+\pi\right)=\sin\frac{3\pi}{2}=-1$ alors que $\sin\frac{\pi}{2}=1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(x+2\pi)=\cos x$. », B : « $\sin(x+2\pi)=\sin x$. » et C : « $\cos(x+4\pi)=\cos x$. ».`,
    r`**Étape 1 — Vérifier que 2pi est une période.**
Pour tout réel $x$, $\sin(x+2\pi)=\sin x$. Le nombre $2\pi$ est donc une période de la fonction $\sin$.

**Étape 2 — Montrer qu'aucune période plus petite n'existe.**
Supposons que $T>0$ soit une période de $\sin$. En choisissant $x=\frac{\pi}{2}$, on obtient $\sin\left(\frac{\pi}{2}+T\right)=\sin\frac{\pi}{2}=1$. Or $\sin\left(\frac{\pi}{2}+T\right)=\cos T$, donc $\cos T=1$. Les réels dont le cosinus vaut $1$ sont les $2k\pi$, $k\in\mathbb{Z}$. Ainsi $T\in2\pi\mathbb{Z}$, et la plus petite valeur strictement positive est $2\pi$.

**Étape 3 — Vérifier.**
Le nombre $\pi$ n'est pas une période : $\sin\left(\frac{\pi}{2}+\pi\right)=\sin\frac{3\pi}{2}=-1\neq1$. La plus petite période strictement positive est donc bien $2\pi$.

> **Conclusion.** La plus petite période strictement positive est « 2π ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est $2\pi$-périodique, donc $\sin\left(\frac{5\pi}{6}+2\pi\right)=\sin\frac{5\pi}{6}$.

**Étape 2 — Calculer.**
On a $\frac{5\pi}{6}=\pi-\frac{\pi}{6}$. Donc $\sin\frac{5\pi}{6}=\sin\left(\pi-\frac{\pi}{6}\right)=\sin\frac{\pi}{6}=\frac12=0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{5\pi}{6}+2\pi=\frac{17\pi}{6}$ représente le même point du cercle que $\frac{5\pi}{6}$, situé dans le deuxième quadrant, où le sinus est positif et vaut $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est $2\pi$-périodique, donc $\sin\left(\frac{\pi}{3}+2\pi\right)=\sin\frac{\pi}{3}$.

**Étape 2 — Calculer la valeur.**
On sait que $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
L'angle $\frac{\pi}{3}$ est dans le premier quadrant, où le sinus est positif : les propositions A et D, négatives, sont exclues. La proposition B vaut $\frac12$, qui est la valeur de $\cos\frac{\pi}{3}$ et non celle de $\sin\frac{\pi}{3}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Vérifier A.**
Par $2\pi$-périodicité de $\cos$, on a $f(x)=\cos(x+2\pi)=\cos x$ pour tout réel $x$. A est vraie.

**Étape 2 — Vérifier B.**
On calcule $f(x+2\pi)=\cos(x+4\pi)=\cos(x+2\pi)=f(x)$. La fonction $f$ est donc $2\pi$-périodique. B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
On a $f(0)=\cos(2\pi)=1$ : C est vraie. En revanche, $f(\pi)=\cos(3\pi)=-1\neq1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=\cos x$. », B : « $f$ est $2\pi$-périodique. » et C : « $f(0)=1$. ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\cos$ est $2\pi$-périodique, donc $\cos(\pi+2\pi)=\cos\pi$.

**Étape 2 — Calculer.**
On sait que $\cos\pi=-1$. Ainsi $\cos(\pi+2\pi)=-1$.

**Étape 3 — Vérifier.**
L'angle $\pi+2\pi=3\pi$ représente le même point du cercle trigonométrique que $\pi$, c'est-à-dire le point de coordonnées $(-1\,;0)$. Son abscisse, qui est le cosinus, vaut bien $-1$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est $2\pi$-périodique, donc $\sin\left(\frac{\pi}{2}+2\pi\right)=\sin\frac{\pi}{2}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{2}=1$. Ainsi $\sin\left(\frac{\pi}{2}+2\pi\right)=1$.

**Étape 3 — Vérifier.**
L'angle $\frac{\pi}{2}+2\pi=\frac{5\pi}{2}$ représente le même point du cercle que $\frac{\pi}{2}$, c'est-à-dire le sommet de coordonnées $(0\,;1)$. Son ordonnée vaut bien $1$.

> **Conclusion.** La valeur est « 1 ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\cos$ est $2\pi$-périodique, donc $\cos\left(\frac{2\pi}{3}+2\pi\right)=\cos\frac{2\pi}{3}$.

**Étape 2 — Calculer.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$. Donc $\cos\frac{2\pi}{3}=\cos\left(\pi-\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{2\pi}{3}$ est dans le deuxième quadrant, où le cosinus est négatif. L'angle $\frac{2\pi}{3}+2\pi=\frac{8\pi}{3}$ représente le même point du cercle, donc le même cosinus $-0.5$.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
Si $T>0$ est une période de $\cos$, alors $\cos(x+T)=\cos x$ pour tout réel $x$.

**Étape 2 — Choisir une valeur de x.**
En prenant $x=0$, on obtient $\cos T=\cos 0=1$. Les réels dont le cosinus vaut $1$ sont exactement les $2k\pi$ avec $k\in\mathbb{Z}$. Donc $T\in2\pi\mathbb{Z}$. La plus petite valeur strictement positive est $2\pi$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise $x=\frac{\pi}{2}$ et donnerait $\cos T=0$, ce qui est faux pour une période. La proposition B utilise $x=\pi$ et donnerait $\cos T=-1$, également faux. La proposition C confond la parité de $\cos$ avec sa période. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « En $x=0$, $\cos T=1$ donc $T\in2\pi\mathbb{Z}$. ».`,
    r`**Étape 1 — Vérifier A.**
Par $2\pi$-périodicité de $\sin$, on a $f(x)=\sin(x+2\pi)=\sin x$ pour tout réel $x$. A est vraie.

**Étape 2 — Vérifier B.**
On calcule $f(x+2\pi)=\sin(x+4\pi)=\sin(x+2\pi)=f(x)$. La fonction $f$ est donc $2\pi$-périodique. B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
On a $f\left(\frac{\pi}{2}\right)=\sin\left(\frac{5\pi}{2}\right)=\sin\frac{\pi}{2}=1$ : C est vraie. En revanche, $f(0)=\sin(2\pi)=0\neq1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=\sin x$. », B : « $f$ est $2\pi$-périodique. » et C : « $f\left(\frac{\pi}{2}\right)=1$. ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est $2\pi$-périodique, donc $\sin\left(-\frac{\pi}{6}+2\pi\right)=\sin\left(-\frac{\pi}{6}\right)$.

**Étape 2 — Utiliser la parité.**
La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}$. Comme $\sin\frac{\pi}{6}=\frac12$, on obtient $-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $-\frac{\pi}{6}+2\pi=\frac{11\pi}{6}$ est dans le quatrième quadrant, où le sinus est négatif. Sa valeur est bien $-0.5$.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Vérifier que 2pi est une période.**
Pour tout réel $x$, $\cos(x+2\pi)=\cos x$. Donc $2\pi$ est une période de la fonction $\cos$.

**Étape 2 — Montrer la minimalité.**
Si $T>0$ est une période de $\cos$, alors en $x=0$, $\cos T=\cos 0=1$. Les solutions de $\cos T=1$ sont $T=2k\pi$, $k\in\mathbb{Z}$. La plus petite valeur strictement positive est donc $2\pi$.

**Étape 3 — Vérifier.**
Le nombre $\pi$ n'est pas une période : $\cos(0+\pi)=-1\neq1$. La plus petite période strictement positive est donc bien $2\pi$.

> **Conclusion.** La plus petite période strictement positive est « 2π ».`,
    r`**Étape 1 — Utiliser un angle associé.**
Pour tout réel $x$, on sait que $\sin(x+\pi)=-\sin x$. On peut le retrouver sur le cercle : ajouter $\pi$ revient à prendre le point diamétralement opposé, dont l'ordonnée change de signe.

**Étape 2 — Conclure.**
L'expression $\sin(x+\pi)$ est donc égale à $-\sin x$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B correspondrait à $\sin(x+2\pi)=\sin x$. Les propositions C et D remplacent le sinus par le cosinus, ce qui est faux en général : pour $x=0$, $\sin\pi=0$ alors que $\cos 0=1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-\sin x$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $T>0$ est une période de $\cos$, alors en $x=0$, $\cos T=1$. Les solutions sont $T=2k\pi$, $k\in\mathbb{Z}$, donc $T\in2\pi\mathbb{Z}$. A est vraie.

**Étape 2 — Vérifier B et C.**
La plus petite période positive de $\sin$ est $2\pi$ : B est vraie. Pour tout $k\in\mathbb{Z}$, ajouter $2k\pi$ revient à ajouter $k$ fois $2\pi$, donc $\sin(x+2k\pi)=\sin x$ : C est vraie.

**Étape 3 — Éliminer D.**
$\pi$ n'est pas une période de $\sin$ : par exemple, $\sin\left(\frac{\pi}{2}+\pi\right)=\sin\frac{3\pi}{2}=-1\neq\sin\frac{\pi}{2}=1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $T>0$ est une période de $\cos$, alors $T\in2\pi\mathbb{Z}$. », B : « La plus petite période strictement positive de $\sin$ est $2\pi$. » et C : « Pour tout $k\in\mathbb{Z}$, $\sin(x+2k\pi)=\sin x$. ».`,
    r`**Étape 1 — Rappeler l'encadrement.**
Pour tout réel $x$, $\cos x$ est l'abscisse d'un point du cercle trigonométrique. On a donc $-1\le\cos x\le1$.

**Étape 2 — Montrer que le maximum est atteint.**
En $x=0$, $\cos 0=1$. La valeur $1$ est donc atteinte, et aucune valeur de $\cos x$ ne peut la dépasser.

**Étape 3 — Vérifier.**
On a aussi $\cos(2\pi)=1$, ce qui est cohérent avec la périodicité. Le maximum de la fonction $\cos$ sur $\mathbb{R}$ est bien $1$.

> **Conclusion.** La valeur maximale est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler l'encadrement.**
Pour tout réel $x$, $\sin x$ est l'ordonnée d'un point du cercle trigonométrique. On a donc $-1\le\sin x\le1$.

**Étape 2 — Montrer que le minimum est atteint.**
En $x=-\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1$. La valeur $-1$ est donc atteinte, et aucune valeur de $\sin x$ ne peut être inférieure.

**Étape 3 — Vérifier.**
On a aussi $\sin\left(\frac{3\pi}{2}\right)=-1$, ce qui est cohérent avec la périodicité. Le minimum de la fonction $\sin$ sur $\mathbb{R}$ est bien $-1$.

> **Conclusion.** La valeur minimale est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une fonction $f$ est $2\pi$-périodique si, pour tout réel $x$ de son domaine, $f(x+2\pi)=f(x)$.

**Étape 2 — Appliquer à la fonction sinus.**
Pour $f(x)=\sin x$, la propriété $\sin(x+2\pi)=\sin x$ est vraie pour tout réel $x$. La fonction $\sin$ vérifie donc la définition.

**Étape 3 — Conclure.**
La fonction $x\mapsto\sin x$ est bien $2\pi$-périodique. La réponse est donc oui.

> **Conclusion.** La fonction sinus est $2\pi$-périodique : « oui ».`,
  ],
  "1re-trigonometrie-p7-s1": [
    r`**Étape 1 — Rappeler la définition d'une fonction paire.**
Une fonction $f$ est paire si, pour tout réel $x$ de son domaine, $f(-x)=f(x)$. Sa courbe est alors symétrique par rapport à l'axe des ordonnées.

**Étape 2 — Appliquer à la fonction cosinus.**
Pour tout réel $x$, les points du cercle trigonométrique associés à $x$ et à $-x$ ont la même abscisse. Donc $\cos(-x)=\cos x$. La fonction $\cos$ est paire. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La fonction $\cos$ n'est pas impaire, car $\cos(-x)=\cos x$ et non $-\cos x$. Elle n'est pas non plus « ni paire ni impaire ». Enfin, sa période est $2\pi$ et non $\pi$ : $\cos(x+\pi)=-\cos x$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « paire ».`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire, donc pour tout réel $x$, $\cos(-x)=\cos x$. En prenant $x=\frac{\pi}{3}$, on obtient $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}$.

**Étape 2 — Calculer.**
On sait que $\cos\frac{\pi}{3}=\frac12$. Ainsi $\cos\left(-\frac{\pi}{3}\right)=\frac12=0.5$.

**Étape 3 — Vérifier sur le cercle.**
Les angles $\frac{\pi}{3}$ et $-\frac{\pi}{3}$ sont symétriques par rapport à l'axe des abscisses. Leurs points du cercle ont la même abscisse, donc le même cosinus $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la parité de sinus.**
La fonction $\sin$ est impaire : pour tout réel $x$, $\sin(-x)=-\sin x$.

**Étape 2 — Conclure.**
L'expression $\sin(-x)$ est donc égale à $-\sin x$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donnerait $\sin(-x)=\sin x$, ce qui caractérise une fonction paire et est faux en général. Les propositions C et D remplacent le sinus par le cosinus : par exemple pour $x=\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1$ alors que $\cos\frac{\pi}{2}=0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-\sin x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $\cos$ est paire, donc $\cos(-x)=\cos x$ : A est vraie. La fonction $\sin$ est impaire, donc $\sin(-x)=-\sin x$ : B est vraie.

**Étape 2 — Vérifier C.**
La courbe de la fonction $\cos$ est symétrique par rapport à l'axe des ordonnées, car $\cos(-x)=\cos x$. C est vraie.

**Étape 3 — Éliminer D.**
La courbe de $\sin$ est symétrique par rapport à l'origine du repère, car $\sin(-x)=-\sin x$. Elle n'est pas symétrique par rapport à l'axe des ordonnées : par exemple, le point $\left(\frac{\pi}{2}\,;1\right)$ appartient à la courbe, mais son symétrique par rapport à l'axe des ordonnées $\left(-\frac{\pi}{2}\,;1\right)$ n'y est pas, car $\sin\left(-\frac{\pi}{2}\right)=-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(-x)=\cos x$. », B : « $\sin(-x)=-\sin x$. » et C : « La courbe de $\cos$ est symétrique par rapport à l'axe des ordonnées. ».`,
    r`**Étape 1 — Utiliser la parité de sinus.**
La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{6}=\frac12$. Ainsi $\sin\left(-\frac{\pi}{6}\right)=-\frac12$.

**Étape 3 — Vérifier sur le cercle.**
L'angle $-\frac{\pi}{6}$ est dans le quatrième quadrant, où le sinus est négatif. Son ordonnée vaut bien $-\frac12$.

> **Conclusion.** La valeur est « -1/2 ».`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire, donc $\cos\left(-\frac{2\pi}{3}\right)=\cos\frac{2\pi}{3}$.

**Étape 2 — Calculer.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$. Donc $\cos\frac{2\pi}{3}=\cos\left(\pi-\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $-\frac{2\pi}{3}$ est dans le troisième quadrant, où le cosinus est négatif. Sa valeur $-0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Tester la parité de cos.**
La fonction $\cos$ est paire, donc $\cos(-x)=\cos x$ pour tout réel $x$. C'est la proposition C.

**Étape 2 — Éliminer A.**
La proposition A affirme $\cos(-x)=-\cos x$, ce qui est faux en général : pour $x=0$, $\cos 0=1$ alors que $-\cos 0=-1$.

**Étape 3 — Éliminer B et D.**
La fonction $\sin$ est impaire, donc $\sin(-x)=-\sin x$ : la proposition B est fausse. La proposition D affirme $\sin(-x)=\cos x$, ce qui est faux : pour $x=0$, $\sin 0=0$ alors que $\cos 0=1$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos(-x)=\cos x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $\sin$ est impaire : pour tout réel $x$, $\sin(-x)=-\sin x$. Donc A et B sont vraies.

**Étape 2 — Vérifier C.**
La courbe de $f(x)=\sin x$ est symétrique par rapport à l'origine du repère, car pour tout point $M(x\,;\sin x)$ de la courbe, le point $M'(-x\,;-\sin x)$ appartient aussi à la courbe. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\sin(-x)=\sin x$, ce qui caractérise une fonction paire. C'est faux en général : pour $x=\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1\neq\sin\frac{\pi}{2}=1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est impaire. », B : « $f(-x)=-f(x)$ pour tout réel $x$. » et C : « La courbe de $f$ est symétrique par rapport à l'origine du repère. ».`,
    r`**Étape 1 — Utiliser la parité de sinus.**
La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{2}\right)=-\sin\frac{\pi}{2}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{2}=1$. Ainsi $\sin\left(-\frac{\pi}{2}\right)=-1$.

**Étape 3 — Vérifier.**
L'angle $-\frac{\pi}{2}$ correspond au point de coordonnées $(0\,;-1)$ du cercle trigonométrique. Son ordonnée est bien $-1$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire, donc pour tout réel $x$, $\cos(-x)=\cos x$. En prenant $x=\pi$, on obtient $\cos(-\pi)=\cos\pi$.

**Étape 2 — Calculer.**
On sait que $\cos\pi=-1$. Ainsi $\cos(-\pi)=-1$.

**Étape 3 — Vérifier.**
Les angles $\pi$ et $-\pi$ représentent le même point du cercle trigonométrique, le point de coordonnées $(-1\,;0)$. Son abscisse vaut bien $-1$. De plus, $\cos(-\pi)$ ne peut pas être positif puisque $-\pi$ correspond au point diamétralement opposé à $0$.

> **Conclusion.** La valeur est « -1 ».`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire, donc $\cos\left(-\frac{5\pi}{3}\right)=\cos\frac{5\pi}{3}$.

**Étape 2 — Calculer.**
On a $\frac{5\pi}{3}=2\pi-\frac{\pi}{3}$. Donc $\cos\frac{5\pi}{3}=\cos\left(2\pi-\frac{\pi}{3}\right)=\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}=\frac12=0.5$.

**Étape 3 — Vérifier.**
L'angle $-\frac{5\pi}{3}$ est équivalent à $\frac{\pi}{3}$ modulo $2\pi$. Son cosinus vaut donc bien $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Analyser la courbe de cos.**
La fonction $\cos$ est paire, donc sa courbe est symétrique par rapport à l'axe des ordonnées. Elle n'est pas symétrique par rapport à l'origine : la proposition A est fausse.

**Étape 2 — Analyser la courbe de sin.**
La fonction $\sin$ est impaire, donc sa courbe est symétrique par rapport à l'origine du repère. C'est la proposition D.

**Étape 3 — Éliminer B et C.**
La courbe de $\sin$ n'est pas symétrique par rapport à l'axe des ordonnées, car $\sin(-x)=-\sin x\neq\sin x$ en général : B est fausse. Elle n'est pas non plus symétrique par rapport à l'axe des abscisses : par exemple, le point $\left(\frac{\pi}{2}\,;1\right)$ appartient à la courbe, mais son symétrique par rapport à l'axe des abscisses $\left(\frac{\pi}{2}\,;-1\right)$ n'y est pas, car $\sin\frac{\pi}{2}=1\neq-1$. C est fausse. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « La courbe de $\sin$ est symétrique par rapport à l'origine du repère. ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $\cos$ est paire, donc $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}$ : A est vraie. La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{3}\right)=-\sin\frac{\pi}{3}$ : B est vraie.

**Étape 2 — Vérifier C.**
La parité de $\cos$ donne $\cos(-x)=\cos x$ pour tout réel $x$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\sin(-x)=\sin x$ pour tout réel $x$, ce qui est faux : la fonction $\sin$ est impaire, donc $\sin(-x)=-\sin x$. Par exemple, pour $x=\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1\neq1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}$. », B : « $\sin\left(-\frac{\pi}{3}\right)=-\sin\frac{\pi}{3}$. » et C : « $\cos(-x)=\cos x$ pour tout réel $x$. ».`,
    r`**Étape 1 — Utiliser la parité de sinus.**
La fonction $\sin$ est impaire, donc $\sin\left(-\frac{5\pi}{6}\right)=-\sin\frac{5\pi}{6}$.

**Étape 2 — Calculer.**
On a $\frac{5\pi}{6}=\pi-\frac{\pi}{6}$, donc $\sin\frac{5\pi}{6}=\sin\frac{\pi}{6}=\frac12$. Ainsi $\sin\left(-\frac{5\pi}{6}\right)=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $-\frac{5\pi}{6}$ est dans le troisième quadrant, où le sinus est négatif. Sa valeur $-0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire, donc $\cos\left(-\frac{4\pi}{3}\right)=\cos\frac{4\pi}{3}$.

**Étape 2 — Calculer.**
On a $\frac{4\pi}{3}=\pi+\frac{\pi}{3}$. Donc $\cos\frac{4\pi}{3}=\cos\left(\pi+\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}=-\frac12$.

**Étape 3 — Vérifier.**
L'angle $-\frac{4\pi}{3}$ est équivalent à $\frac{2\pi}{3}$ modulo $2\pi$. Or $\cos\frac{2\pi}{3}=-\frac12$. Le résultat est cohérent.

> **Conclusion.** La valeur est « -1/2 ».`,
    r`**Étape 1 — Rappeler la parité de cos.**
La fonction $\cos$ est paire : pour tout réel $x$, $\cos(-x)=\cos x$. C'est la proposition B.

**Étape 2 — Éliminer A.**
La proposition A affirme $f(-x)=-f(x)$, ce qui est la définition d'une fonction impaire. C'est faux pour $\cos$ : par exemple, $f(0)=1$ alors que $-f(0)=-1$.

**Étape 3 — Éliminer C et D.**
La proposition C affirme $\cos(-x)=\sin x$, ce qui est faux en général : pour $x=0$, $\cos 0=1$ alors que $\sin 0=0$. La proposition D est fausse puisque $\cos$ est paire. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $f(-x)=f(x)$ pour tout réel $x$. ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $\cos$ est paire : A est vraie. La fonction $\sin$ est impaire : B est vraie.

**Étape 2 — Vérifier C.**
La parité de $\cos$ s'écrit $\cos(-x)=\cos x$ pour tout réel $x$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\sin(-x)=\sin x$, ce qui est faux : la fonction $\sin$ est impaire, donc $\sin(-x)=-\sin x$. Par exemple, pour $x=\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1\neq1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos$ est paire. », B : « $\sin$ est impaire. » et C : « Pour tout réel $x$, $\cos(-x)=\cos x$. ».`,
    r`**Étape 1 — Calculer chaque terme.**
La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}=-\frac12$. La fonction $\cos$ est paire, donc $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}=\frac12$.

**Étape 2 — Additionner.**
On obtient $\sin\left(-\frac{\pi}{6}\right)+\cos\left(-\frac{\pi}{3}\right)=-\frac12+\frac12=0$.

**Étape 3 — Vérifier.**
Les deux termes sont opposés : le premier vaut $-0.5$ et le second vaut $0.5$. Leur somme est bien nulle.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Calculer chaque terme.**
La fonction $\cos$ est paire, donc $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}=\frac12$. La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}=-\frac12$.

**Étape 2 — Soustraire.**
On obtient $\cos\left(-\frac{\pi}{3}\right)-\sin\left(-\frac{\pi}{6}\right)=\frac12-\left(-\frac12\right)=\frac12+\frac12=1$.

**Étape 3 — Vérifier.**
Le premier terme vaut $0.5$ et le second vaut $-0.5$. Leur différence est $0.5-(-0.5)=1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition d'une fonction impaire.**
Une fonction $f$ est impaire si, pour tout réel $x$ de son domaine, $f(-x)=-f(x)$. Sa courbe est alors symétrique par rapport à l'origine du repère.

**Étape 2 — Appliquer à la fonction sinus.**
Pour tout réel $x$, les points du cercle trigonométrique associés à $x$ et à $-x$ ont des ordonnées opposées. Donc $\sin(-x)=-\sin x$. La fonction $\sin$ est impaire.

**Étape 3 — Vérifier.**
Par exemple, $\sin\left(-\frac{\pi}{2}\right)=-1$ et $-\sin\frac{\pi}{2}=-1$. La fonction $\sin$ n'est pas paire, car $\sin(-x)\neq\sin x$ en général.

> **Conclusion.** La fonction sinus est « impaire ».`,
  ],
  "1re-trigonometrie-p7-s2": [
    r`**Étape 1 — Rappeler la périodicité.**
Les fonctions $\sin$ et $\cos$ sont $2\pi$-périodiques. Pour connaître leurs courbes sur $\mathbb{R}$, il suffit donc de les étudier sur un intervalle de longueur $2\pi$, puis de reproduire le motif par translations successives.

**Étape 2 — Conclure.**
L'intervalle $[0;2\pi]$ a pour longueur $2\pi-0=2\pi$. Il convient donc pour l'étude. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
L'intervalle $[0;\pi]$ a pour longueur $\pi$, ce qui est insuffisant pour décrire un motif complet. De même, $[-\frac{\pi}{2};\frac{\pi}{2}]$ et $[0;\frac{\pi}{2}]$ ont pour longueurs respectives $\pi$ et $\frac{\pi}{2}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[0;2\pi]$ ».`,
    r`**Étape 1 — Retirer un premier tour.**
On calcule $\frac{5\pi}{2}-2\pi=\frac{5\pi}{2}-\frac{4\pi}{2}=\frac{\pi}{2}$.

**Étape 2 — Vérifier l'appartenance à l'intervalle.**
On a $0\le\frac{\pi}{2}<2\pi$, donc $\frac{\pi}{2}\in[0;2\pi[$. Une seule soustraction de $2\pi$ suffit.

**Étape 3 — Vérifier qu'on ne peut pas faire moins.**
Sans rien retirer, $\frac{5\pi}{2}>2\pi$, donc l'angle n'est pas dans $[0;2\pi[$. Il faut bien retirer $2\pi$ exactement une fois.

> **Conclusion.** Il faut retirer $2\pi$ exactement $\boxed{1}$ fois.`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire : pour tout réel $x$, $\cos(-x)=\cos x$. Sa courbe est symétrique par rapport à l'axe des ordonnées.

**Étape 2 — Restreindre l'étude.**
Il suffit donc d'étudier $\cos$ sur $[0;\pi]$, puis de compléter sur $[-\pi;0]$ par symétrie par rapport à l'axe des ordonnées. On obtient ainsi la courbe sur $[-\pi;\pi]$, intervalle de longueur $2\pi$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
$[0;2\pi]$ est un intervalle de longueur $2\pi$ mais ne profite pas de la parité pour réduire l'étude. $[-\pi;\pi]$ est déjà l'intervalle complet après symétrisation. $[\frac{\pi}{2};\pi]$ est trop petit pour déterminer toute la courbe. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $[0;\pi]$ ».`,
    r`**Étape 1 — Vérifier A.**
La fonction $\sin$ est $2\pi$-périodique. On peut donc l'étudier sur $[0;2\pi]$, puis reproduire sa courbe par translation de vecteur $2\pi\vec i$. A est vraie.

**Étape 2 — Vérifier B et C.**
La fonction $\cos$ est paire : on étudie sur $[0;\pi]$, puis on symétrise par rapport à l'axe des ordonnées pour obtenir $[-\pi;0]$. B est vraie. Enfin $\sin x=\cos\left(x-\frac{\pi}{2}\right)$, donc la courbe de $\sin$ est la translatée de celle de $\cos$ par le vecteur $\frac{\pi}{2}\vec i$. C est vraie.

**Étape 3 — Éliminer D.**
Sur $[0;\frac{\pi}{2}]$, $\cos$ décroît de $1$ à $0$. Cela ne détermine pas la partie de la courbe sur $[\frac{\pi}{2};\pi]$, où $\cos$ continue de décroître de $0$ à $-1$. L'étude sur $[0;\frac{\pi}{2}]$ est donc insuffisante. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On peut étudier $\sin$ sur $[0;2\pi]$ puis reproduire la courbe par translation de vecteur $2\pi\vec i$. », B : « On peut étudier $\cos$ sur $[0;\pi]$ puis symétriser par rapport à l'axe des ordonnées. » et C : « La courbe de $\sin$ se déduit de celle de $\cos$ par translation de vecteur $\frac{\pi}{2}\vec i$. ».`,
    r`**Étape 1 — Relier sin et cos.**
Pour tout réel $x$, on a $\sin x=\cos\left(\frac{\pi}{2}-x\right)$. Comme $\cos$ est paire, $\cos\left(\frac{\pi}{2}-x\right)=\cos\left(x-\frac{\pi}{2}\right)$. Donc $\sin x=\cos\left(x-\frac{\pi}{2}\right)$.

**Étape 2 — Interpréter graphiquement.**
La courbe de la fonction $x\mapsto\cos\left(x-\frac{\pi}{2}\right)$ est l'image de la courbe de $\cos$ par la translation de vecteur $\frac{\pi}{2}\vec i$. La transformation est donc une translation.

**Étape 3 — Vérifier.**
Par exemple, le maximum de $\cos$ en $x=0$ devient le maximum de $\sin$ en $x=\frac{\pi}{2}$, ce qui correspond bien à un décalage de $\frac{\pi}{2}$ vers la droite.

> **Conclusion.** La transformation est une « translation ».`,
    r`**Étape 1 — Retirer un premier tour.**
On calcule $\frac{7\pi}{3}-2\pi=\frac{7\pi}{3}-\frac{6\pi}{3}=\frac{\pi}{3}$.

**Étape 2 — Vérifier l'appartenance à l'intervalle.**
On a $0\le\frac{\pi}{3}<2\pi$, donc $\frac{\pi}{3}\in[0;2\pi[$. Une seule soustraction de $2\pi$ suffit.

**Étape 3 — Vérifier qu'on ne peut pas faire moins.**
Sans rien retirer, $\frac{7\pi}{3}>2\pi$, donc l'angle n'est pas dans $[0;2\pi[$. Il faut bien retirer $2\pi$ exactement une fois.

> **Conclusion.** Il faut retirer $2\pi$ exactement $\boxed{1}$ fois.`,
    r`**Étape 1 — Utiliser la formule de décalage.**
Pour tout réel $x$, on a $\sin x=\cos\left(\frac{\pi}{2}-x\right)$. La fonction $\cos$ étant paire, $\cos\left(\frac{\pi}{2}-x\right)=\cos\left(x-\frac{\pi}{2}\right)$. Donc $\sin x=\cos\left(x-\frac{\pi}{2}\right)$.

**Étape 2 — Conclure.**
C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donnerait $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$, et non $\sin x$. La proposition B est fausse : $\sin x$ n'est pas égal à $-\cos x$ pour tout $x$ (par exemple en $x=0$, $\sin 0=0$ et $-\cos 0=-1$). La proposition C est fausse de même. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin x=\cos\left(x-\frac{\pi}{2}\right)$ ».`,
    r`**Étape 1 — Vérifier A.**
La fonction $\cos$ est paire. On peut donc limiter son étude à $[0;\pi]$, puis utiliser la symétrie par rapport à l'axe des ordonnées. A est vraie.

**Étape 2 — Vérifier B et C.**
La parité de $\cos$ permet de compléter la courbe sur $[-\pi;0]$ à partir de $[0;\pi]$ : B est vraie. Ensuite, la $2\pi$-périodicité permet de reproduire la courbe sur $\mathbb{R}$ tout entier par translations de vecteur $2\pi\vec i$ : C est vraie.

**Étape 3 — Éliminer D.**
Sur $[0;\frac{\pi}{2}]$, $\cos$ décroît de $1$ à $0$. Cela ne donne pas la partie de la courbe sur $[\frac{\pi}{2};\pi]$, où $\cos$ décroît de $0$ à $-1$. L'étude sur $[0;\frac{\pi}{2}]$ est donc insuffisante. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On étudie sur $[0;\pi]$. », B : « On complète sur $[-\pi;0]$ par parité. » et C : « On complète ensuite sur $\mathbb{R}$ par périodicité de période $2\pi$. ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\cos$ est $2\pi$-périodique, donc $\cos\frac{7\pi}{3}=\cos\left(\frac{7\pi}{3}-2\pi\right)$.

**Étape 2 — Calculer.**
On a $\frac{7\pi}{3}-2\pi=\frac{7\pi}{3}-\frac{6\pi}{3}=\frac{\pi}{3}$. Donc $\cos\frac{7\pi}{3}=\cos\frac{\pi}{3}=\frac12=0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{7\pi}{3}$ est obtenu en ajoutant $2\pi$ à $\frac{\pi}{3}$ : il représente le même point du cercle trigonométrique. Le cosinus est donc bien $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la parité de cos.**
La fonction $\cos$ est paire : pour tout réel $x$, $\cos(-x)=\cos x$.

**Étape 2 — Interpréter graphiquement.**
La courbe de $\cos$ est donc symétrique par rapport à l'axe des ordonnées : si le point $M(x\,;\cos x)$ appartient à la courbe, alors le point $M'(-x\,;\cos x)$ y appartient aussi.

**Étape 3 — Conclure.**
La réponse à la question est donc oui.

> **Conclusion.** La courbe de $\cos$ est symétrique par rapport à l'axe des ordonnées : « oui ».`,
    r`**Étape 1 — Utiliser un angle associé.**
On a $\frac{5\pi}{6}=\pi-\frac{\pi}{6}$. Donc $\sin\frac{5\pi}{6}=\sin\left(\pi-\frac{\pi}{6}\right)=\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{6}=\frac12=0.5$. Ainsi $\sin\frac{5\pi}{6}=0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{5\pi}{6}$ est dans le deuxième quadrant, où le sinus est positif. Sa valeur $0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la parité de sin.**
La fonction $\sin$ est impaire : pour tout réel $x$, $\sin(-x)=-\sin x$. Sa courbe est symétrique par rapport à l'origine du repère.

**Étape 2 — Restreindre l'étude.**
On étudie $\sin$ sur $[0;\pi]$, puis on complète sur $[-\pi;0]$ par la symétrie de centre l'origine. On obtient ainsi la courbe sur $[-\pi;\pi]$, intervalle de longueur $2\pi$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse car $\sin$ n'est pas paire. La proposition B utilise la parité au lieu de l'imparité : elle est fausse. La proposition D est fausse puisque la restriction de l'étude est possible. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « On peut étudier $\sin$ sur $[0;\pi]$, puis utiliser l'imparité pour obtenir $[-\pi;0]$. ».`,
    r`**Étape 1 — Vérifier A.**
Pour tout réel $x$, $\sin x=\cos\left(\frac{\pi}{2}-x\right)=\cos\left(x-\frac{\pi}{2}\right)$ car $\cos$ est paire. A est vraie.

**Étape 2 — Vérifier B et C.**
La courbe de $x\mapsto\cos\left(x-\frac{\pi}{2}\right)$ est l'image de celle de $\cos$ par la translation de vecteur $\frac{\pi}{2}\vec i$ : B est vraie. Enfin, $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\sin x=\cos\left(x+\frac{\pi}{2}\right)$. Or $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$, donc cela donnerait $\sin x=-\sin x$, ce qui est faux en général (par exemple en $x=\frac{\pi}{2}$, $\sin\frac{\pi}{2}=1$ et $-\sin\frac{\pi}{2}=-1$). D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin x=\cos\left(x-\frac{\pi}{2}\right)$. », B : « La courbe de $\sin$ est l'image de celle de $\cos$ par la translation de vecteur $\frac{\pi}{2}\vec i$. » et C : « $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$. ».`,
    r`**Étape 1 — Utiliser un angle associé.**
On a $\frac{7\pi}{6}=\pi+\frac{\pi}{6}$. Donc $\sin\frac{7\pi}{6}=\sin\left(\pi+\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{6}=\frac12$. Ainsi $\sin\frac{7\pi}{6}=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{7\pi}{6}$ est dans le troisième quadrant, où le sinus est négatif. Sa valeur $-0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Vérifier que 2pi est une période.**
Pour tout réel $x$, $\sin(x+2\pi)=\sin x$. Le nombre $2\pi$ est donc une période de la fonction $\sin$.

**Étape 2 — Montrer la minimalité.**
Si $T>0$ est une période de $\sin$, alors en $x=\frac{\pi}{2}$, $\sin\left(\frac{\pi}{2}+T\right)=\sin\frac{\pi}{2}=1$. Or $\sin\left(\frac{\pi}{2}+T\right)=\cos T$, donc $\cos T=1$, ce qui donne $T\in2\pi\mathbb{Z}$. La plus petite valeur positive est $2\pi$.

**Étape 3 — Conclure.**
La période de la fonction $\sin$ est donc $2\pi$.

> **Conclusion.** La période de la fonction $\sin$ est « 2π ».`,
    r`**Étape 1 — Utiliser un angle associé.**
Pour tout réel $x$, on sait que $\cos(x+\pi)=-\cos x$. Ajouter $\pi$ revient à prendre le point diamétralement opposé sur le cercle trigonométrique, dont l'abscisse change de signe.

**Étape 2 — Conclure.**
L'égalité vraie est donc $\cos(x+\pi)=-\cos x$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : $\cos(x+\pi)=-\cos x$, et non $\cos x$. La proposition C est fausse : $\sin(x+\pi)=-\sin x$, et non $\sin x$. La proposition D est fausse : $\sin(x+\pi)=-\sin x$, qui n'est pas égal à $\cos x$ en général. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos(x+\pi)=-\cos x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $\cos$ est $2\pi$-périodique : $\cos(x+2\pi)=\cos x$ pour tout réel $x$. A est vraie. La fonction $\sin$ est $2\pi$-périodique : $\sin(x+2\pi)=\sin x$. B est vraie.

**Étape 2 — Vérifier C.**
La courbe de $\cos$ se reproduit par translation de vecteur $2\pi\vec i$, car $\cos(x+2\pi)=\cos x$. C est vraie.

**Étape 3 — Éliminer D.**
La translation de vecteur $\pi\vec i$ donne $\cos(x+\pi)=-\cos x$, et non $\cos x$. La courbe n'est donc pas invariante par cette translation. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(x+2\pi)=\cos x$ pour tout réel $x$. », B : « $\sin(x+2\pi)=\sin x$ pour tout réel $x$. » et C : « La courbe de $\cos$ se reproduit par translation de vecteur $2\pi\vec i$. ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est $2\pi$-périodique, donc $\sin\frac{13\pi}{6}=\sin\left(\frac{13\pi}{6}-2\pi\right)$.

**Étape 2 — Calculer.**
On a $\frac{13\pi}{6}-2\pi=\frac{13\pi}{6}-\frac{12\pi}{6}=\frac{\pi}{6}$. Donc $\sin\frac{13\pi}{6}=\sin\frac{\pi}{6}=\frac12=0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{13\pi}{6}$ est obtenu en ajoutant $2\pi$ à $\frac{\pi}{6}$ : il représente le même point du cercle trigonométrique. Le sinus est donc bien $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser un angle associé.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$. Donc $\cos\frac{2\pi}{3}=\cos\left(\pi-\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}$.

**Étape 2 — Calculer.**
On sait que $\cos\frac{\pi}{3}=\frac12$. Ainsi $\cos\frac{2\pi}{3}=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{2\pi}{3}$ est dans le deuxième quadrant, où le cosinus est négatif. Sa valeur $-0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Rappeler la parité de sin.**
La fonction $\sin$ est impaire : pour tout réel $x$, $\sin(-x)=-\sin x$.

**Étape 2 — Interpréter graphiquement.**
La courbe de $\sin$ est donc symétrique par rapport à l'origine du repère : si le point $M(x\,;\sin x)$ appartient à la courbe, alors le point $M'(-x\,;-\sin x)$ y appartient aussi.

**Étape 3 — Conclure.**
La réponse à la question est donc oui.

> **Conclusion.** La courbe de $\sin$ est symétrique par rapport à l'origine du repère : « oui ».`,
  ],
  "1re-trigonometrie-p7-s3": [
    r`**Étape 1 — Rappeler le tableau de variations.**
Sur $[0;\pi]$, la fonction $\cos$ décroît de $1$ (en $x=0$) à $-1$ (en $x=\pi$), en passant par $0$ en $x=\frac{\pi}{2}$.

**Étape 2 — Conclure.**
La fonction $x\mapsto\cos x$ est donc décroissante sur $[0;\pi]$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : $\cos$ ne croît pas sur $[0;\pi]$. La proposition C est fausse : $\cos$ n'est pas constante, puisque $\cos 0=1$ et $\cos\pi=-1$. La proposition D décrit le comportement de $\sin$, qui croît puis décroît, et non celui de $\cos$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « décroissante ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\frac{\pi}{2}$ correspond au sommet du cercle trigonométrique, de coordonnées $(0\,;1)$.

**Étape 2 — Lire le cosinus.**
Le cosinus est l'abscisse de ce point. Ici l'abscisse vaut $0$. Donc $\cos\frac{\pi}{2}=0$.

**Étape 3 — Vérifier.**
C'est cohérent avec la décroissance de $\cos$ sur $[0;\pi]$ : $\cos$ part de $1$ en $0$, passe par $0$ en $\frac{\pi}{2}$, puis arrive à $-1$ en $\pi$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le tableau de variations.**
Sur $[0;\pi]$, la fonction $\sin$ croît de $0$ (en $x=0$) à $1$ (en $x=\frac{\pi}{2}$), puis décroît de $1$ à $0$ (en $x=\pi$).

**Étape 2 — Conclure.**
La fonction $x\mapsto\sin x$ est donc croissante puis décroissante sur $[0;\pi]$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $\sin$ ne décroît pas sur tout $[0;\pi]$, elle croît d'abord. La proposition C est fausse : $\sin$ ne croît pas seulement, elle décroît après $\frac{\pi}{2}$. La proposition D est fausse : $\sin$ n'est pas constante. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « croissante puis décroissante ».`,
    r`**Étape 1 — Vérifier A.**
Sur $[0;\pi]$, $\cos$ décroît de $1$ en $0$ à $-1$ en $\pi$. A est vraie.

**Étape 2 — Vérifier B et C.**
Sur $[0;\pi]$, $\sin$ croît de $0$ à $1$ sur $[0;\frac{\pi}{2}]$, puis décroît de $1$ à $0$ sur $[\frac{\pi}{2};\pi]$. B est vraie. En $x=\frac{\pi}{2}$, $\cos\frac{\pi}{2}=0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme que $\sin$ est décroissante sur tout $[0;\pi]$. C'est faux : elle est croissante sur $[0;\frac{\pi}{2}]$. Par exemple, $\sin 0=0$ et $\sin\frac{\pi}{2}=1$, donc $\sin$ augmente. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos$ décroît de $1$ à $-1$. », B : « $\sin$ croît de $0$ à $1$ en $\frac{\pi}{2}$ puis décroît de $1$ à $0$. » et C : « $\cos\frac{\pi}{2}=0$. ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\frac{\pi}{2}$ correspond au sommet du cercle trigonométrique, de coordonnées $(0\,;1)$.

**Étape 2 — Lire le sinus.**
Le sinus est l'ordonnée de ce point. Ici l'ordonnée vaut $1$. Donc $\sin\frac{\pi}{2}=1$.

**Étape 3 — Vérifier.**
C'est cohérent avec le tableau de variations : sur $[0;\pi]$, $\sin$ atteint son maximum $1$ en $x=\frac{\pi}{2}$.

> **Conclusion.** La valeur est « 1 ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\pi$ correspond au point du cercle trigonométrique de coordonnées $(-1\,;0)$.

**Étape 2 — Lire le cosinus.**
Le cosinus est l'abscisse de ce point. Ici l'abscisse vaut $-1$. Donc $\cos\pi=-1$.

**Étape 3 — Vérifier.**
C'est cohérent avec la décroissance de $\cos$ sur $[0;\pi]$ : $\cos$ part de $1$ en $0$ et arrive à $-1$ en $\pi$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la formule des angles associés.**
Pour tout réel $x$, on a $\sin x=\cos\left(\frac{\pi}{2}-x\right)$. La fonction $\cos$ étant paire, $\cos\left(\frac{\pi}{2}-x\right)=\cos\left(x-\frac{\pi}{2}\right)$. Donc $\sin x=\cos\left(x-\frac{\pi}{2}\right)$.

**Étape 2 — Conclure.**
C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donnerait $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$, et non $\sin x$. La proposition B est fausse : $\sin x$ n'est pas égal à $-\cos\left(x-\frac{\pi}{2}\right)$. La proposition D est fausse : $\cos(x-\pi)=-\cos x$, qui n'est pas $\sin x$ en général. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin x=\cos\left(x-\frac{\pi}{2}\right)$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour tout réel $x$, $\sin x=\cos\left(\frac{\pi}{2}-x\right)=\cos\left(x-\frac{\pi}{2}\right)$ car $\cos$ est paire. A est vraie.

**Étape 2 — Vérifier B et C.**
La formule $\cos\left(\frac{\pi}{2}-u\right)=\sin u$ est vraie pour tout réel $u$ : B est vraie. La courbe de $x\mapsto\cos\left(x-\frac{\pi}{2}\right)$ est l'image de celle de $\cos$ par la translation de vecteur $\frac{\pi}{2}\vec i$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\sin x=\cos\left(x+\frac{\pi}{2}\right)$. Or $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$, donc cela donnerait $\sin x=-\sin x$, ce qui est faux en général. Par exemple, en $x=\frac{\pi}{2}$, $\sin\frac{\pi}{2}=1$ alors que $\cos\pi=-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin x=\cos\left(x-\frac{\pi}{2}\right)$. », B : « $\cos\left(\frac{\pi}{2}-u\right)=\sin u$ pour tout réel $u$. » et C : « La courbe de $\sin$ est la translatée de celle de $\cos$ par le vecteur $\frac{\pi}{2}\vec i$. ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\frac{\pi}{6}$ correspond à un point du cercle trigonométrique situé dans le premier quadrant, de coordonnées $\left(\frac{\sqrt3}{2}\,;\frac12\right)$.

**Étape 2 — Lire le sinus.**
Le sinus est l'ordonnée de ce point. Ici l'ordonnée vaut $\frac12=0.5$. Donc $\sin\frac{\pi}{6}=0.5$.

**Étape 3 — Vérifier.**
C'est cohérent avec la croissance de $\sin$ sur $[0;\frac{\pi}{2}]$ : $\sin 0=0$ et $\sin\frac{\pi}{2}=1$, donc $\sin\frac{\pi}{6}$ est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser le tableau de variations.**
Sur $[0;\pi]$, $\cos$ décroît de $1$ à $-1$ en passant par $0$ en $x=\frac{\pi}{2}$.

**Étape 2 — Résoudre l'équation.**
L'équation $\cos x=0$ admet donc une unique solution sur $[0;\pi]$, qui est $x=\frac{\pi}{2}$.

**Étape 3 — Vérifier.**
Sur le cercle trigonométrique, $\cos x=0$ correspond aux points d'abscisse nulle, c'est-à-dire $(0\,;1)$ et $(0\,;-1)$. Sur $[0;\pi]$, seul le point $(0\,;1)$ est atteint, pour $x=\frac{\pi}{2}$.

> **Conclusion.** La valeur est « π/2 ».`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.

**Étape 2 — Compter les intervalles.**
Cet ensemble est la réunion de deux intervalles distincts : $\left[0;\frac{\pi}{3}\right]$ et $\left[\frac{5\pi}{3};2\pi\right]$.

**Étape 3 — Vérifier.**
La courbe de $\cos$ est au-dessus de la droite d'équation $y=\frac12$ sur deux portions : au voisinage de $0$ et au voisinage de $2\pi$. Il y a donc bien deux intervalles.

> **Conclusion.** Le nombre d'intervalles est $\boxed{2}$.`,
    r`**Étape 1 — Résoudre l'équation associée.**
Sur $[0;2\pi]$, $\cos x=\frac12$ équivaut à $x=\frac{\pi}{3}$ ou $x=\frac{5\pi}{3}$.

**Étape 2 — Utiliser le cercle ou la courbe.**
Le cosinus est supérieur ou égal à $\frac12$ sur la portion du cercle située à droite de la droite d'équation $x=\frac12$, c'est-à-dire autour du point $I(1\,;0)$. Sur $[0;2\pi]$, cela donne $\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A correspond à l'intervalle où $\cos x\le\frac12$, et non $\ge\frac12$. Les propositions B et C ne donnent qu'une partie des solutions. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$ ».`,
    r`**Étape 1 — Vérifier A.**
Sur $[0;2\pi]$, la résolution de $\cos x\ge\frac12$ donne $\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$. A est vraie.

**Étape 2 — Vérifier B et C.**
On sait que $\cos\frac{\pi}{3}=\frac12$ : B est vraie. De plus, $\frac{5\pi}{3}=2\pi-\frac{\pi}{3}$, donc $\cos\frac{5\pi}{3}=\cos\frac{\pi}{3}=\frac12$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D donne l'intervalle $\left[\frac{\pi}{3};\frac{5\pi}{3}\right]$. Sur cet intervalle, le cosinus est inférieur ou égal à $\frac12$, et non supérieur ou égal. Par exemple, en $x=\pi$, $\cos\pi=-1<\frac12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les solutions sont $\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$. », B : « $\cos\frac{\pi}{3}=\frac12$. » et C : « $\cos\frac{5\pi}{3}=\frac12$. ».`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\sin x>\frac{\sqrt2}{2}$ équivaut à $x\in\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$.

**Étape 2 — Compter les intervalles.**
Cet ensemble est un seul intervalle ouvert : $\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$.

**Étape 3 — Vérifier.**
La courbe de $\sin$ est strictement au-dessus de la droite d'équation $y=\frac{\sqrt2}{2}$ sur une seule portion, centrée autour de $x=\frac{\pi}{2}$. Il y a donc bien un intervalle.

> **Conclusion.** Le nombre d'intervalles est $\boxed{1}$.`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\sin x>\frac{\sqrt2}{2}$ équivaut à $x\in\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$.

**Étape 2 — Identifier la borne supérieure.**
L'intervalle solution est ouvert et a pour bornes $\frac{\pi}{4}$ et $\frac{3\pi}{4}$. Sa borne supérieure est donc $\frac{3\pi}{4}$.

**Étape 3 — Vérifier.**
En $x=\frac{3\pi}{4}$, $\sin\frac{3\pi}{4}=\frac{\sqrt2}{2}$, donc l'inégalité stricte n'est pas vérifiée : le crochet est bien ouvert. Pour $x$ juste avant $\frac{3\pi}{4}$, le sinus est supérieur à $\frac{\sqrt2}{2}$.

> **Conclusion.** La borne supérieure est « 3π/4 ».`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.

**Étape 2 — Passer à R.**
La fonction $\cos$ est $2\pi$-périodique. On ajoute donc $2k\pi$, $k\in\mathbb{Z}$, à chaque borne. Sur $\mathbb{R}$, les solutions sont $\bigcup_{k\in\mathbb{Z}}\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B ne donne que le cas $k=0$. La proposition C correspond à $\cos x\le\frac12$. La proposition D utilise une période $\pi$ au lieu de $2\pi$, ce qui est faux. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\bigcup_{k\in\mathbb{Z}}\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$ ».`,
    r`**Étape 1 — Vérifier A.**
Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$. A est vraie.

**Étape 2 — Vérifier B et C.**
En ajoutant $2k\pi$ aux bornes, on obtient sur $\mathbb{R}$ les intervalles $\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$, $k\in\mathbb{Z}$ : B est vraie. Sur $[0;2\pi]$, $\sin x>\frac{\sqrt2}{2}$ équivaut à $x\in\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$ : C est vraie.

**Étape 3 — Éliminer D.**
La fonction $\cos$ n'est pas croissante sur $[0;2\pi]$ : elle décroît sur $[0;\pi]$ puis croît sur $[\pi;2\pi]$. On ne peut donc pas « simplifier » l'inégalité $\cos x\ge\frac12$ en $x\ge\frac{\pi}{3}$. Par exemple, $x=\pi\ge\frac{\pi}{3}$ mais $\cos\pi=-1<\frac12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$. », B : « Sur $\mathbb{R}$, les solutions de $\cos x\ge\frac12$ sont les intervalles $\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$, $k\in\mathbb{Z}$. » et C : « Sur $[0;2\pi]$, $\sin x>\frac{\sqrt2}{2}$ équivaut à $x\in\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$. ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\frac{\pi}{3}$ correspond à un point du cercle trigonométrique situé dans le premier quadrant, de coordonnées $\left(\frac12\,;\frac{\sqrt3}{2}\right)$.

**Étape 2 — Lire le cosinus.**
Le cosinus est l'abscisse de ce point. Ici l'abscisse vaut $\frac12=0.5$. Donc $\cos\frac{\pi}{3}=0.5$.

**Étape 3 — Vérifier.**
C'est cohérent avec la décroissance de $\cos$ sur $[0;\pi]$ : $\cos 0=1$ et $\cos\frac{\pi}{2}=0$, donc $\cos\frac{\pi}{3}$ est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Résoudre l'équation cos x = 0.**
Sur $[0;2\pi]$, $\cos x=0$ équivaut à $x=\frac{\pi}{2}$ ou $x=\frac{3\pi}{2}$.

**Étape 2 — Interpréter graphiquement.**
Les points d'intersection de la courbe de $\cos$ avec l'axe des abscisses sont les points d'abscisse $\frac{\pi}{2}$ et $\frac{3\pi}{2}$. Il y a donc deux intersections.

**Étape 3 — Vérifier.**
Sur le cercle trigonométrique, $\cos x=0$ correspond aux points $(0\,;1)$ et $(0\,;-1)$, atteints respectivement en $\frac{\pi}{2}$ et $\frac{3\pi}{2}$ sur $[0;2\pi]$. Le compte est bien de deux.

> **Conclusion.** La courbe coupe l'axe des abscisses $\boxed{2}$ fois.`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.

**Étape 2 — Identifier le second intervalle.**
Les deux intervalles solutions sont $\left[0;\frac{\pi}{3}\right]$ et $\left[\frac{5\pi}{3};2\pi\right]$. Le second intervalle est $\left[\frac{5\pi}{3};2\pi\right]$, dont la borne inférieure est $\frac{5\pi}{3}$.

**Étape 3 — Vérifier.**
En $x=\frac{5\pi}{3}$, $\cos\frac{5\pi}{3}=\cos\left(2\pi-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}=\frac12$, donc le crochet est fermé. Pour $x$ juste après $\frac{5\pi}{3}$, le cosinus est supérieur à $\frac12$.

> **Conclusion.** La borne inférieure est « 5π/3 ».`,
  ],
  "1re-trigonometrie-p8-s0": [
    r`**Étape 1 — Utiliser la conversion.**
Pour convertir des degrés en radians, on utilise $x^\circ=\frac{\pi x}{180}$. Avec $x=60$, on obtient $60^\circ=\frac{\pi\times60}{180}$.

**Étape 2 — Simplifier.**
On a $\frac{60}{180}=\frac13$, donc $60^\circ=\frac{\pi}{3}$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B correspond à $30^\circ$, la proposition C à $90^\circ$. La proposition D donnerait $60\pi$ radians, ce qui représente $30$ tours complets et n'a aucun rapport avec $60^\circ$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\pi}{3}$ ».`,
    r`**Étape 1 — Rappeler la conversion.**
La formule de conversion est $x^\circ=\frac{\pi x}{180}$. Elle vient du fait qu'un angle plat vaut $180^\circ$ et $\pi$ radians.

**Étape 2 — Identifier le diviseur.**
Dans l'expression $\frac{\pi x}{180}$, le numérateur $\pi x$ est divisé par $180$. Le nombre demandé est donc $180$.

**Étape 3 — Vérifier.**
Pour $x=180$, on obtient $180^\circ=\frac{\pi\times180}{180}=\pi$, ce qui est correct. Pour $x=60$, on obtient $\frac{\pi\times60}{180}=\frac{\pi}{3}$, ce qui est également correct.

> **Conclusion.** Le nombre par lequel on divise est $\boxed{180}$.`,
    r`**Étape 1 — Distinguer degrés et radians.**
En trigonométrie, lorsqu'aucun symbole de degré n'est précisé, l'angle est exprimé en radians. Ainsi $\cos 60$ désigne le cosinus de l'angle $60$ radians, et non de $60^\circ$.

**Étape 2 — Conclure.**
L'écriture $\cos 60$ signifie donc $\cos(60)$ avec l'angle $60$ en radians. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A correspondrait à $\cos(60^\circ)=\cos\frac{\pi}{3}=\frac12$, ce qui n'est pas ce qu'écrit $\cos 60$ sans symbole. La proposition C est la même valeur que A. La proposition D donnerait $\cos\frac{1}{60}$, ce qui n'a aucun rapport. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos(60)$ (angle en radians) ».`,
    r`**Étape 1 — Vérifier A.**
On sait que $\cos\frac{\pi}{3}=\frac12$. A est vraie.

**Étape 2 — Vérifier B et C.**
Sans symbole de degré, l'angle $60$ est exprimé en radians : $\cos 60$ désigne le cosinus de $60$ radians. B est vraie. La conversion degrés-radians est $x^\circ=\frac{\pi x}{180}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D confond $60$ et $60^\circ$. On a $\cos(60^\circ)=\cos\frac{\pi}{3}=\frac12$, mais $\cos 60$ désigne le cosinus de $60$ radians, qui n'est pas égal à $\frac12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\frac{\pi}{3}=\frac12$. », B : « $\cos 60$ désigne le cosinus de $60$ radians. » et C : « $x^\circ=\frac{\pi x}{180}$. ».`,
    r`**Étape 1 — Interpréter la notation.**
L'écriture $\cos^2 x$ est une notation abrégée pour $(\cos x)^2$ : on calcule d'abord $\cos x$, puis on élève le résultat au carré.

**Étape 2 — Distinguer de cos(x^2).**
L'écriture $\cos(x^2)$ signifie que l'on élève d'abord $x$ au carré, puis que l'on applique la fonction $\cos$. Les deux expressions sont différentes en général.

**Étape 3 — Vérifier par un exemple.**
Pour $x=\frac{\pi}{2}$, $\cos^2 x=\left(\cos\frac{\pi}{2}\right)^2=0^2=0$, alors que $\cos(x^2)=\cos\left(\frac{\pi^2}{4}\right)\neq0$. La bonne expression est donc $(\cos x)^2$.

> **Conclusion.** $\cos^2 x$ signifie « (cos x)^2 ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\frac{\pi}{3}$ correspond à un point du cercle trigonométrique situé dans le premier quadrant, de coordonnées $\left(\frac12\,;\frac{\sqrt3}{2}\right)$.

**Étape 2 — Lire le cosinus.**
Le cosinus est l'abscisse de ce point. Ici l'abscisse vaut $\frac12=0.5$. Donc $\cos\frac{\pi}{3}=0.5$.

**Étape 3 — Vérifier.**
C'est cohérent avec la décroissance de $\cos$ sur $[0;\pi]$ : $\cos 0=1$ et $\cos\frac{\pi}{2}=0$, donc $\cos\frac{\pi}{3}$ est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Résoudre sur le cercle.**
Sur le cercle trigonométrique, $\cos x=\frac12$ correspond aux points d'abscisse $\frac12$, atteints pour $x=\frac{\pi}{3}$ et $x=-\frac{\pi}{3}$.

**Étape 2 — Ajouter la période.**
La fonction $\cos$ est $2\pi$-périodique. Les solutions sur $\mathbb{R}$ sont donc $x=\frac{\pi}{3}+2k\pi$ ou $x=-\frac{\pi}{3}+2k\pi$, avec $k\in\mathbb{Z}$. On écrit aussi $x=\pm\frac{\pi}{3}+2k\pi$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise une période $\pi$, ce qui est faux pour $\cos$. La proposition B oublie la famille $-\frac{\pi}{3}$. La proposition D utilise $\frac{\pi}{6}$ au lieu de $\frac{\pi}{3}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\pm\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Vérifier A.**
Sur le cercle, $\cos x=\frac12$ donne $x=\pm\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$. A est vraie.

**Étape 2 — Vérifier B et C.**
La fonction $\tan$ est $\pi$-périodique : B est vraie. Écrire $x=\pm\frac{\pi}{3}+k\pi$ revient à utiliser une période $\pi$ au lieu de $2\pi$ pour $\cos$ ; cela oublie la période $2\pi$ et ajoute des solutions fausses. C est vraie.

**Étape 3 — Éliminer D.**
La fonction $\cos$ est $2\pi$-périodique et non $\pi$-périodique : $\cos(x+\pi)=-\cos x\neq\cos x$ en général. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les solutions de $\cos x=\frac12$ sont $x=\pm\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$. », B : « La période de $\tan$ est $\pi$. » et C : « Écrire $x=\pm\frac{\pi}{3}+k\pi$ oublie la période $2\pi$. ».`,
    r`**Étape 1 — Utiliser la définition de tan.**
Pour tout réel $x$ où $\cos x\neq0$, on a $\tan x=\frac{\sin x}{\cos x}$. En $x=\frac{\pi}{4}$, on a $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$ et $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$.

**Étape 2 — Calculer.**
Donc $\tan\frac{\pi}{4}=\frac{\sqrt2/2}{\sqrt2/2}=1$.

**Étape 3 — Vérifier.**
Sur le cercle trigonométrique, l'angle $\frac{\pi}{4}$ correspond au point où l'abscisse et l'ordonnée sont égales. Le rapport $\frac{\sin}{\cos}$ vaut donc bien $1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition de tan.**
Pour tout réel $x$ où $\cos x\neq0$, $\tan x=\frac{\sin x}{\cos x}$.

**Étape 2 — Utiliser la périodicité.**
On sait que $\sin(x+\pi)=-\sin x$ et $\cos(x+\pi)=-\cos x$. Donc $\tan(x+\pi)=\frac{-\sin x}{-\cos x}=\tan x$. La fonction $\tan$ est donc $\pi$-périodique.

**Étape 3 — Vérifier la minimalité.**
La fonction $\tan$ n'est pas $2\pi$-périodique seulement : $\pi$ est déjà une période, et c'est la plus petite période strictement positive. La période de $\tan$ est donc $\pi$.

> **Conclusion.** La période de la fonction $\tan$ est « pi » (soit $\pi$).`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
L'équation $\sin x=\sin\frac{\pi}{6}$ donne deux familles : $x=\frac{\pi}{6}+2k\pi$ ou $x=\pi-\frac{\pi}{6}+2k\pi=\frac{5\pi}{6}+2k\pi$.

**Étape 2 — Compter sur [0; 2pi].**
Pour $k=0$, on obtient $x=\frac{\pi}{6}$ et $x=\frac{5\pi}{6}$. Pour $k=1$, les valeurs dépassent $2\pi$. Il y a donc deux solutions sur $[0;2\pi]$.

**Étape 3 — Vérifier.**
On a bien $\sin\frac{\pi}{6}=\frac12$ et $\sin\frac{5\pi}{6}=\sin\left(\pi-\frac{\pi}{6}\right)=\sin\frac{\pi}{6}=\frac12$. Les deux solutions conviennent.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions sur $[0;2\pi]$.`,
    r`**Étape 1 — Utiliser la formule des deux familles.**
Pour tout réel $\alpha$, l'équation $\sin x=\sin\alpha$ équivaut à $x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Appliquer avec alpha = pi/6.**
On obtient $x=\frac{\pi}{6}+2k\pi$ ou $x=\pi-\frac{\pi}{6}+2k\pi=\frac{5\pi}{6}+2k\pi$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise $-\frac{\pi}{6}$, qui est la formule du cosinus et non celle du sinus. La proposition B utilise une période $\pi$, ce qui est faux pour $\sin$. La proposition C utilise $\frac{7\pi}{6}$, qui ne vérifie pas l'équation : $\sin\frac{7\pi}{6}=-\frac12$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour tout réel $\alpha$, $\sin x=\sin\alpha$ donne $x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$, $k\in\mathbb{Z}$. A est vraie.

**Étape 2 — Vérifier B et C.**
Pour le cosinus, $\cos x=\cos\alpha$ donne $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$ : B est vraie. Écrire $x=-\alpha+2k\pi$ pour le sinus est faux en général : cette famille correspond au cosinus, pas au sinus. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D remplace $\pi-\alpha$ par $-\alpha$. Or $\sin(-\alpha)=-\sin\alpha$, alors que $\sin(\pi-\alpha)=\sin\alpha$. Les solutions de $\sin x=\sin\alpha$ ne sont donc pas $-\alpha+2k\pi$ en général. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin x=\sin\alpha$ donne $x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$. », B : « $\cos x=\cos\alpha$ donne $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$. » et C : « Écrire $x=-\alpha+2k\pi$ pour $\sin x=\sin\alpha$ est faux en général. ».`,
    r`**Étape 1 — Utiliser un angle associé.**
On a $\cos(\pi-x)=-\cos x$ pour tout réel $x$. En prenant $x=\frac{\pi}{3}$, on obtient $\cos\left(\pi-\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}$.

**Étape 2 — Calculer.**
On sait que $\cos\frac{\pi}{3}=\frac12$. Donc $\cos\left(\pi-\frac{\pi}{3}\right)=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $\pi-\frac{\pi}{3}=\frac{2\pi}{3}$ est dans le deuxième quadrant, où le cosinus est négatif. Sa valeur $-0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Utiliser la formule du sinus.**
L'équation $\sin x=\frac12$ équivaut à $\sin x=\sin\frac{\pi}{6}$. Les solutions sur $\mathbb{R}$ sont $x=\frac{\pi}{6}+2k\pi$ ou $x=\pi-\frac{\pi}{6}+2k\pi=\frac{5\pi}{6}+2k\pi$.

**Étape 2 — Rester dans [0; 2pi].**
Pour $k=0$, on obtient $x=\frac{\pi}{6}$ et $x=\frac{5\pi}{6}$. L'autre solution que $\frac{\pi}{6}$ est donc $\frac{5\pi}{6}$.

**Étape 3 — Vérifier.**
On a $\sin\frac{5\pi}{6}=\sin\left(\pi-\frac{\pi}{6}\right)=\sin\frac{\pi}{6}=\frac12$. La solution convient bien.

> **Conclusion.** L'autre solution est « 5π/6 ».`,
    r`**Étape 1 — Utiliser les angles associés.**
Pour tout réel $x$, on sait que $\cos(\pi-x)=-\cos x$. Ajouter ou retirer $\pi$ par rapport à $x$ donne un point symétrique par rapport à l'axe des ordonnées, dont l'abscisse change de signe.

**Étape 2 — Conclure.**
L'égalité vraie est donc $\cos(\pi-x)=-\cos x$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $\cos(\pi-x)=-\cos x$, et non $\cos x$. La proposition B est fausse : $\sin(\pi-x)=\sin x$, et non $-\sin x$. La proposition C est fausse : $\sin(\pi+x)=-\sin x$, et non $\sin x$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos(\pi-x)=-\cos x$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour tout réel $x$, $\sin(\pi-x)=\sin x$. A est vraie.

**Étape 2 — Vérifier B et C.**
On sait que $\sin(\pi+x)=-\sin x$ : B est vraie. On sait aussi que $\cos\left(\frac{\pi}{2}-x\right)=\sin x$ : la fonction change de nom, et C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\cos\left(\frac{\pi}{2}-x\right)=\cos x$, ce qui est faux : $\cos\left(\frac{\pi}{2}-x\right)=\sin x$. Par exemple, pour $x=0$, $\cos\frac{\pi}{2}=0$ alors que $\cos 0=1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin(\pi-x)=\sin x$. », B : « $\sin(\pi+x)=-\sin x$. » et C : « $\cos\left(\frac{\pi}{2}-x\right)=\sin x$. ».`,
    r`**Étape 1 — Vérifier A.**
De $\cos^2 x=\frac{16}{25}$, on tire $\cos x=\frac45$ ou $\cos x=-\frac45$, soit $\cos x=\pm\frac45$. Le quadrant permet de choisir le signe. A est vraie.

**Étape 2 — Vérifier B et C.**
La formule d'addition du cosinus est $\cos(a+b)=\cos a\cos b-\sin a\sin b$ : B est vraie. La formule de duplication est $\cos 2a=2\cos^2 a-1$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\cos 2a=2\cos a$, ce qui est faux. Par exemple, pour $a=0$, $\cos 0=1$ alors que $2\cos 0=2$. De plus, $\cos 2a$ n'est pas non plus égal à $\cos^2 a$ en général. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $\cos^2 x=\frac{16}{25}$, alors $\cos x=\pm\frac45$. », B : « $\cos(a+b)=\cos a\cos b-\sin a\sin b$. » et C : « $\cos 2a=2\cos^2 a-1$. ».`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.

**Étape 2 — Compter les intervalles.**
Cet ensemble est la réunion de deux intervalles distincts : $\left[0;\frac{\pi}{3}\right]$ et $\left[\frac{5\pi}{3};2\pi\right]$. Il y a donc deux intervalles.

**Étape 3 — Vérifier.**
La courbe de $\cos$ est au-dessus de la droite d'équation $y=\frac12$ sur deux portions : au voisinage de $0$ et au voisinage de $2\pi$. Le compte est bien de deux.

> **Conclusion.** L'ensemble des solutions comporte $\boxed{2}$ intervalles.`,
    r`**Étape 1 — Rappeler le domaine de tan.**
Pour tout réel $x$, $\tan x=\frac{\sin x}{\cos x}$. La fonction $\tan$ n'est donc pas définie lorsque $\cos x=0$.

**Étape 2 — Résoudre dans [0; pi[.**
Sur $[0;\pi[$, l'équation $\cos x=0$ admet pour unique solution $x=\frac{\pi}{2}$. La fonction $\tan$ n'est donc pas définie en $\frac{\pi}{2}$.

**Étape 3 — Vérifier et compléter.**
Sur le cercle, $\cos\frac{\pi}{2}=0$, donc le quotient $\frac{\sin x}{\cos x}$ n'existe pas en $\frac{\pi}{2}$. De même, la formule de duplication $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$ exige que $\tan a$ existe et que $\tan a\neq\pm1$.

> **Conclusion.** La valeur interdite dans $[0;\pi[$ est « π/2 ».`,
  ],
  "1re-trigonometrie-p9-s0": [
    r`**Étape 1 — Encadrer le rapport.**
Pour $h\in]0\,;\,\frac{\pi}{2}[$, la comparaison des longueurs donne $\sin h<h<\tan h$. En divisant par $\sin h>0$, on obtient $1<\frac{h}{\sin h}<\frac{1}{\cos h}$, donc $\cos h<\frac{\sin h}{h}<1$.

**Étape 2 — Appliquer le théorème des gendarmes.**
Quand $h$ tend vers $0$, $\cos h$ tend vers $1$. Le rapport $\frac{\sin h}{h}$ est donc encadré par deux quantités qui tendent vers $1$ : sa limite vaut $1$.

**Étape 3 — Écarter les autres propositions.**
La limite n'est ni $0$, ni $+\infty$. Le facteur $\frac{\pi}{180}$ n'intervient pas dans cette limite exprimée en radians. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Utiliser l'angle moitié.**
On écrit $\cos h-1=-2\sin^2\frac h2$. En remplaçant dans le quotient,
$$\frac{\cos h-1}{h}=-2\cdot\frac{\sin(h/2)}{h/2}\cdot\frac{\sin(h/2)}{2}.$$

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, $\frac{\sin(h/2)}{h/2}$ tend vers $1$ et $\sin\frac h2$ tend vers $0$. Le quotient tend donc vers $-2\times1\times0=0$.

**Étape 3 — Interpréter.**
Cette limite exprime que la tangente en $0$ à la courbe du cosinus est horizontale, ce qui est cohérent avec $(\cos)'0=-\sin0=0$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Revenir au taux d'accroissement.**
Pour $x$ réel, on écrit
$$\frac{\sin(x+h)-\sin x}{h}=\sin x\,\frac{\cos h-1}{h}+\cos x\,\frac{\sin h}{h}.$$
On obtient cette expression en développant $\sin(x+h)=\sin x\cos h+\cos x\sin h$.

**Étape 2 — Passer à la limite.**
Les limites de référence donnent $\frac{\cos h-1}{h}\to0$ et $\frac{\sin h}{h}\to1$. Le taux d'accroissement tend donc vers $\sin x\times0+\cos x\times1=\cos x$.

**Étape 3 — Conclure.**
La fonction sinus est dérivable sur $\mathbb{R}$ et sa dérivée est la fonction cosinus. C'est vrai en radians.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire le taux d'accroissement en $0$.**
Pour $f(x)=\sin x$, le nombre dérivé en $0$ est la limite quand $h$ tend vers $0$ de
$$\frac{f(h)-f(0)}{h}=\frac{\sin h}{h}.$$

**Étape 2 — Utiliser la limite de référence.**
On sait que $\lim_{h\to0}\frac{\sin h}{h}=1$. Donc $f'(0)=1$.

**Étape 3 — Vérifier.**
Comme $f'(x)=\cos x$, on a bien $f'(0)=\cos0=1$. Les deux méthodes concordent.

> **Conclusion.** On obtient $f'(0)=\boxed{1}$.`,
    r`**Étape 1 — Dériver la fonction cosinus.**
En radians, la fonction $x\mapsto\cos x$ est dérivable sur $\mathbb{R}$ et sa dérivée est $x\mapsto-\sin x$. Cela résulte de la formule $\cos(x+h)=\cos x\cos h-\sin x\sin h$ et des limites de référence.

**Étape 2 — Écarter les autres propositions.**
La dérivée du cosinus n'est ni $\sin x$, ni $-\cos x$. Le facteur $\frac{\pi}{180}$ interviendrait seulement si les angles étaient mesurés en degrés, ce qui n'est pas le cadre choisi. La proposition B est exacte.

**Étape 3 — Vérifier en $0$.**
La dérivée de $\cos$ en $0$ vaut $-\sin0=0$, ce qui correspond à la tangente horizontale au sommet de la courbe en ce point.

> **Conclusion.** La bonne réponse est la proposition B : « $-\sin x$ ».`,
    r`**Étape 1 — Appliquer la formule de dérivation d'un produit.**
Pour $f(x)=x\cos x$, on a
$$f'(x)=1\times\cos x+x\times(-\sin x)=\cos x-x\sin x.$$

**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=\cos0-0\times\sin0=1-0=1.$$
En effet $\cos0=1$ et $\sin0=0$.

**Étape 3 — Conclure.**
Le nombre dérivé cherché vaut $1$. On peut aussi remarquer que le terme $x\sin x$ s'annule en $0$ et que la tangente à la courbe en $0$ a pour coefficient directeur $1$.

> **Conclusion.** On obtient $f'(0)=\boxed{1}$.`,
    r`**Étape 1 — Partir de la comparaison des longueurs.**
Pour $h\in]0\,;\,\frac{\pi}{2}[$, le triangle rectangle de côté adjacent $\cos h$ et d'hypoténuse $1$ a une aire inférieure à celle du secteur angulaire, elle-même inférieure à l'aire du triangle de hauteur $\tan h$. Cela donne l'encadrement $\sin h<h<\tan h$.

**Étape 2 — En déduire le rapport.**
En divisant par $\sin h>0$, on obtient $1<\frac{h}{\sin h}<\frac{1}{\cos h}$. En passant aux inverses, qui renversent les inégalités, il vient $\cos h<\frac{\sin h}{h}<1$.

**Étape 3 — Écarter les autres propositions.**
L'encadrement $\cos h<\sin h<\tan h$ ne fait pas intervenir $h$ et ne donne pas le rapport cherché. L'encadrement $\tan h<h<\sin h$ est faux pour $h$ petit. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\sin h<h<\tan h$ ».`,
    r`**Étape 1 — Faire apparaître la limite de référence.**
On écrit
$$\frac{\sin(3h)}{h}=3\times\frac{\sin(3h)}{3h}.$$
Cette factorisation est licite pour $h\ne0$, ce qui est le cas lorsqu'on cherche une limite en $0$.

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, le nombre $3h$ tend aussi vers $0$, donc $\frac{\sin(3h)}{3h}$ tend vers $1$. Le quotient étudié tend donc vers $3\times1=3$.

**Étape 3 — Conclure.**
La limite cherchée est $3$. On retrouve le fait que le sinus composé avec une pente $3$ se comporte comme $3h$ au voisinage de $0$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Passer des degrés aux radians.**
Si un angle est mesuré en degrés par le nombre $x$, sa mesure en radians est $\frac{\pi}{180}x$. La fonction sinus en degrés est donc $g(x)=\sin\left(\frac{\pi}{180}x\right)$.

**Étape 2 — Dériver la fonction composée.**
En posant $u=\frac{\pi}{180}x$, on a $u'=\frac{\pi}{180}$ et $g'(x)=\frac{\pi}{180}\cos\left(\frac{\pi}{180}x\right)$. La dérivée en degrés est donc bien la dérivée en radians multipliée par $\frac{\pi}{180}$.

**Étape 3 — Conclure.**
C'est précisément cette constante de conversion qui disparaît lorsqu'on travaille en radians : les formules de dérivation deviennent alors $\sin'=\cos$ et $\cos'=-\sin$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les limites de référence.**
On sait que $\lim_{h\to0}\frac{\sin h}{h}=1$ et que $\lim_{h\to0}\frac{\cos h-1}{h}=0$. Les deux premières égalités sont donc vraies.

**Étape 2 — Vérifier la troisième égalité.**
En utilisant $\cos h-1=-2\sin^2\frac h2$, on obtient
$$\frac{\cos h-1}{h^2}=-2\left(\frac{\sin(h/2)}{h/2}\right)^2\times\frac14\to-\frac12.$$
La troisième égalité est vraie.

**Étape 3 — Écarter la dernière proposition.**
On a $\frac{\tan h}{h}=\frac{\sin h}{h}\times\frac{1}{\cos h}$, qui tend vers $1\times1=1$ et non vers $0$. La dernière proposition est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{h\to0}\frac{\sin h}{h}=1$ », la proposition B : « $\lim_{h\to0}\frac{\cos h-1}{h}=0$ » et la proposition C : « $\lim_{h\to0}\frac{\cos h-1}{h^2}=-\frac12$ ».`,
    r`**Étape 1 — Faire apparaître deux limites de référence.**
On écrit
$$\frac{\sin(5h)}{\sin(2h)}=\frac{\sin(5h)}{5h}\times\frac{2h}{\sin(2h)}\times\frac52.$$
Cette réécriture est valable pour $h\ne0$ assez petit.

**Étape 2 — Passer à la limite.**
Quand $h$ tend vers $0$, $\frac{\sin(5h)}{5h}$ tend vers $1$ et $\frac{2h}{\sin(2h)}$ tend vers $1$. Le quotient tend donc vers $1\times1\times\frac52=\frac52$.

**Étape 3 — Donner la valeur décimale.**
On a $\frac52=2{,}5$. La limite cherchée est $2{,}5$.

> **Conclusion.** On obtient $\boxed{2{,}5}$.`,
    r`**Étape 1 — Dériver le produit.**
Pour $f(x)=\sin x\cos x$, la formule de dérivation d'un produit donne
$$f'(x)=\cos x\cos x+\sin x(-\sin x)=\cos^2x-\sin^2x.$$

**Étape 2 — Reconnaître la formule de duplication.**
On sait que $\cos(2x)=\cos^2x-\sin^2x$ pour tout réel $x$. Donc $f'(x)=\cos(2x)$.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $\sin2x$, qui est faux ; la proposition B donne $-\cos2x$, de signe opposé ; la proposition D donne $-\sin2x$ en confondant $\cos^2x-\sin^2x$ avec $-\sin2x$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos 2x$ ».`,
    r`**Étape 1 — Utiliser l'encadrement de référence.**
Pour $h\in]0\,;\,\frac{\pi}{2}[$, on a établi $\cos h<\frac{\sin h}{h}<1$. L'inégalité stricte de gauche est exactement celle demandée.

**Étape 2 — Donner une interprétation géométrique.**
L'aire du triangle de côtés adjacents $1$ et $\cos h$ vaut $\frac12\sin h\cos h$, tandis que l'aire du secteur angulaire vaut $\frac h2$. La comparaison des aires redonne $\sin h\cos h<h$.

**Étape 3 — Conclure.**
En divisant par $h\cos h>0$, on retrouve $\frac{\sin h}{h}>\cos h$. L'inégalité est vraie pour tout $h$ de l'intervalle considéré.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'angle moitié.**
On écrit $1-\cos x=2\sin^2\frac x2$. En divisant par $x^2$,
$$\frac{1-\cos x}{x^2}=2\left(\frac{\sin(x/2)}{x/2}\right)^2\times\frac14=\frac12\left(\frac{\sin(x/2)}{x/2}\right)^2.$$

**Étape 2 — Passer à la limite.**
Quand $x$ tend vers $0$, $\frac{x}{2}$ tend vers $0$, donc $\frac{\sin(x/2)}{x/2}$ tend vers $1$. Le quotient tend vers $\frac12\times1^2=\frac12$.

**Étape 3 — Donner la valeur décimale.**
On a $\frac12=0{,}5$. La limite cherchée est $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les deux premières inégalités.**
Pour $h\in]0\,;\,\frac{\pi}{2}[$, la comparaison de l'arc et de la corde donne $\sin h<h$, et la comparaison avec la tangente donne $h<\tan h$. Les propositions A et B sont vraies.

**Étape 2 — Écarter la proposition C.**
L'encadrement démontré est $\cos h<\frac{\sin h}{h}<1$, avec le cosinus à gauche. L'inégalité $\frac{\sin h}{h}<\cos h$ est donc fausse sur cet intervalle.

**Étape 3 — Vérifier la dernière inégalité.**
On a $\frac{\sin h}{h}<1$ d'après le même encadrement. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin h<h$ », la proposition B : « $h<\tan h$ » et la proposition D : « $\frac{\sin h}{h}<1$ ».`,
    r`**Étape 1 — Réécrire l'expression.**
On a $\tan x=\frac{\sin x}{\cos x}$, donc
$$\sin x-\tan x=\sin x\left(1-\frac1{\cos x}\right)=\frac{\sin x(\cos x-1)}{\cos x}.$$

**Étape 2 — Faire apparaître les limites connues.**
En divisant par $x^3$, on obtient
$$\frac{\sin x-\tan x}{x^3}=\frac{\sin x}{x}\times\frac{\cos x-1}{x^2}\times\frac1{\cos x}.$$

**Étape 3 — Passer à la limite.**
Quand $x$ tend vers $0$, les trois facteurs tendent respectivement vers $1$, $-\frac12$ et $1$. Le produit tend donc vers $-\frac12$.

> **Conclusion.** On obtient $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Développer le numérateur.**
On utilise $\sin(x+h)=\sin x\cos h+\cos x\sin h$. Ainsi
$$\sin(x+h)-\sin x=\sin x(\cos h-1)+\cos x\sin h.$$

**Étape 2 — Diviser par $h$.**
En divisant terme à terme par $h$, on obtient
$$\frac{\sin(x+h)-\sin x}{h}=\sin x\,\frac{\cos h-1}{h}+\cos x\,\frac{\sin h}{h}.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A échange les rôles de $\sin x$ et $\cos x$ et met un signe moins devant le premier terme. La proposition B associe $\sin x$ au mauvais quotient. La proposition D utilise l'égalité fausse $\sin(x+h)=\sin x+\sin h$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin x\,\frac{\cos h-1}{h}+\cos x\,\frac{\sin h}{h}$ ».`,
    r`**Étape 1 — Factoriser par $\sin x$.**
On écrit $\tan x=\frac{\sin x}{\cos x}$, d'où
$$\tan x-\sin x=\sin x\left(\frac1{\cos x}-1\right)=\frac{\sin x(1-\cos x)}{\cos x}.$$

**Étape 2 — Faire apparaître les limites connues.**
En divisant par $x^3$,
$$\frac{\tan x-\sin x}{x^3}=\frac{\sin x}{x}\times\frac{1-\cos x}{x^2}\times\frac1{\cos x}.$$

**Étape 3 — Passer à la limite.**
Quand $x$ tend vers $0$, les trois facteurs tendent vers $1$, $\frac12$ et $1$. Le produit tend donc vers $\frac12$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Utiliser les développements limités ou les formules de duplication.**
On écrit $\cos h=1-2\sin^2\frac h2$ et $\cos(2h)=1-2\sin^2 h$. Alors
$$\cos h-\cos(2h)=2(\sin^2 h-\sin^2(h/2)).$$

**Étape 2 — Diviser par $h^2$.**
On obtient
$$\frac{\cos h-\cos(2h)}{h^2}=2\left(\frac{\sin h}{h}\right)^2-\frac12\left(\frac{\sin(h/2)}{h/2}\right)^2.$$
En effet $\sin^2(h/2)=\frac{h^2}{4}\left(\frac{\sin(h/2)}{h/2}\right)^2$.

**Étape 3 — Passer à la limite.**
Les deux quotients entre parenthèses tendent vers $1$, donc la limite vaut $2\times1^2-\frac12\times1^2=\frac32$.

> **Conclusion.** On obtient $\boxed{1{,}5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
En radians, la fonction sinus est dérivable sur $\mathbb{R}$ et sa dérivée est la fonction cosinus, comme le montre le calcul du taux d'accroissement. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
La dérivée de la fonction cosinus est $-\sin$ et non $\sin$. La proposition B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
Le choix du radian fait disparaître la constante de conversion $\frac{\pi}{180}$ dans les dérivées : la proposition C est vraie. Enfin, pour $h\in]0\,;\,\frac{\pi}{2}[$, on a l'encadrement $\cos h<\frac{\sin h}{h}<1$ : la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction sinus est dérivable sur $\mathbb{R}$ et sa dérivée est la fonction cosinus. », la proposition C : « Mesurer les angles en radians rend les formules de dérivation de sinus et cosinus indépendantes d'une constante de conversion. » et la proposition D : « Pour tout $h\in]0\,;\,\frac{\pi}{2}[$, on a $\cos h<\frac{\sin h}{h}<1$. ».`,
  ],
  "1re-trigonometrie-p9-s1": [
    r`**Étape 1 — Comparer l'arc, la corde et la tangente.**
Sur $[0\,;\,\frac{\pi}{2}]$, le arc de cercle est plus long que la corde, ce qui donne $\sin x\le x$. La tangente, qui prolonge le rayon, est plus longue que l'arc, ce qui donne $x\le\tan x$. Ainsi $\sin x\le x\le\tan x$.

**Étape 2 — Écarter les autres propositions.**
La proposition A renverse la première inégalité, la proposition C renverse les deux, et la proposition D est fausse car la tangente est située au-dessus de l'arc. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin x\le x\le\tan x$ ».`,
    r`**Étape 1 — Utiliser le cercle trigonométrique.**
Pour tout réel $x$, le point de coordonnées $(\cos x,\sin x)$ appartient au cercle de rayon $1$. Son ordonnée $\sin x$ vérifie donc $-1\le\sin x\le1$.

**Étape 2 — Conclure pour la valeur absolue.**
On en déduit $|\sin x|\le1$ pour tout réel $x$. La valeur $1$ est atteinte par exemple en $x=\frac{\pi}{2}$, où $\sin\frac{\pi}{2}=1$.

**Étape 3 — Répondre.**
La plus grande valeur possible de $|\sin x|$ est donc $1$.

> **Conclusion.** Le maximum de $|\sin x|$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $x=0$. Alors $|\cos0|=1$ tandis que $|0|=0$. L'inégalité $1\le0$ est fausse.

**Étape 2 — Interpréter.**
L'inégalité $|\cos x|\le|x|$ ne peut pas être vraie pour tout réel $x$ : au voisinage de $0$, le cosinus reste proche de $1$ alors que $|x|$ tend vers $0$.

**Étape 3 — Conclure.**
Un seul contre-exemple suffit : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Encadrer $\sin 2$.**
On sait que pour $x\ge0$, $\sin x\le x$. En particulier, pour $x=2$, on a $\sin2\le2$. De plus, comme $0<2<\pi$, on a $\sin2>0$.

**Étape 2 — Chercher le plus petit entier strictement supérieur.**
On a donc $0<\sin2\le2$. Le réel $\sin2$ n'est pas un entier : en effet, $\sin2\ne0$ et $\sin2\ne1$ car $2\ne\frac{\pi}{2}$. Le plus petit entier strictement supérieur à $\sin2$ est donc $1$.

**Étape 3 — Vérifier.**
Comme $0<\sin2<1$ (car $2>\frac{\pi}{2}$ et $\sin$ décroît sur $[\frac{\pi}{2},\pi]$), l'entier $1$ convient bien.

> **Conclusion.** Le plus petit entier cherché est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer l'encadrement de référence.**
Pour tout $x\in[0\,;\,\frac{\pi}{2}]$, l'étude de la fonction cosinus donne l'encadrement
$$1-\frac{x^2}{2}\le\cos x\le1-\frac{x^2}{2}+\frac{x^4}{24}.$$
La proposition A est donc vraie.

**Étape 2 — Écarter les propositions B et C.**
La proposition B affirme $\cos x\le1-\frac{x^2}{2}$, ce qui est faux pour $x>0$ puisque le cosinus est au-dessus de ce minorant. La proposition C renverse l'inégalité de droite.

**Étape 3 — Écarter la proposition D.**
La proposition D affirme $1-\frac{x^2}{2}\ge\cos x$, ce qui contredit le minorant. Le fait que le cosinus soit sous sa tangente en $0$ ne justifie pas cette inégalité. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $1-\frac{x^2}{2}\le\cos x\le1-\frac{x^2}{2}+\frac{x^4}{24}$ ».`,
    r`**Étape 1 — Résoudre dans $[0\,;\,2\pi]$.**
On a $|\sin x|=1$ si et seulement si $\sin x=1$ ou $\sin x=-1$. Sur $[0\,;\,2\pi]$, $\sin x=1$ donne $x=\frac{\pi}{2}$ et $\sin x=-1$ donne $x=\frac{3\pi}{2}$.

**Étape 2 — Compter les solutions.**
Il y a donc exactement deux solutions dans l'intervalle considéré.

**Étape 3 — Conclure.**
Le nombre de solutions cherché est $2$.

> **Conclusion.** Il y a $\boxed{2}$ solutions.`,
    r`**Étape 1 — Utiliser la concavité du sinus.**
La fonction sinus est concave sur $[0\,;\,\pi]$. L'image du milieu $\frac{a+b}{2}$ est donc supérieure ou égale à la moyenne des images :
$$\sin\frac{a+b}{2}\ge\frac{\sin a+\sin b}{2}.$$
La proposition B est vraie.

**Étape 2 — Écarter les autres propositions.**
La proposition A renverse l'inégalité, la proposition C affirme une égalité qui n'a pas lieu en général (par exemple $a=0$, $b=\frac{\pi}{2}$). La proposition D se trompe sur le sens de la convexité : le sinus est concave et non convexe sur $[0\,;\,\pi]$.

**Étape 3 — Conclure.**
La proposition B est l'inégalité de concavité attendue.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin\frac{a+b}{2}\ge\frac{\sin a+\sin b}{2}$ ».`,
    r`**Étape 1 — Tester une valeur.**
Prenons $x=\frac{\pi}{2}>0$. Alors $\sin x=1$ tandis que $x=\frac{\pi}{2}\approx1{,}57$. On a donc $\sin x<x$, ce qui contredit l'inégalité $\sin x\ge x$.

**Étape 2 — Interpréter.**
L'inégalité correcte pour $x\ge0$ est $\sin x\le x$, avec égalité seulement en $x=0$. L'affirmation proposée renverse donc le sens de l'inégalité.

**Étape 3 — Conclure.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Étudier les variations.**
Posons $f(x)=x-\sin x$ sur $[0\,;\,\frac{\pi}{2}]$. La fonction $f$ est dérivable et $f'(x)=1-\cos x$. Or $\cos x\le1$ pour tout réel $x$, donc $f'(x)\ge0$ : la fonction $f$ est croissante sur $[0\,;\,\frac{\pi}{2}]$.

**Étape 2 — Localiser le minimum.**
Une fonction croissante sur un intervalle atteint son minimum en la borne de gauche. Ici $f(0)=0-\sin0=0$.

**Étape 3 — Conclure.**
Le minimum de $f$ sur $[0\,;\,\frac{\pi}{2}]$ vaut $0$, atteint en $x=0$.

> **Conclusion.** Le minimum cherché est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
Pour $x\ge0$, l'inégalité $\sin x\le x$ est classique : elle traduit le fait que la corde est plus courte que l'arc. La proposition A est vraie. Pour $x\le0$, on pose $t=-x\ge0$ ; alors $\sin x=-\sin t$ et $x=-t$, donc $\sin x\ge x$ équivaut à $\sin t\le t$. La proposition B est vraie.

**Étape 2 — Vérifier la troisième proposition.**
Si $x\ge0$, $|\sin x|=\sin x\le x=|x|$. Si $x\le0$, $|\sin x|=\sin(-x)\le -x=|x|$. La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Pour $x=\pi$, la tangente n'est pas définie, donc l'inégalité ne peut pas être vraie pour tout réel $x$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $x\ge0$, on a $\sin x\le x$. », la proposition B : « Pour $x\le0$, on a $\sin x\ge x$. » et la proposition C : « Pour tout réel $x$, on a $|\sin x|\le|x|$. ».`,
    r`**Étape 1 — Localiser les solutions.**
Comme $|\sin x|\le1$, toute solution vérifie $|x|\le10$. De plus l'équation est impaire : si $x$ est solution, $-x$ l'est aussi. On cherche donc les solutions positives, puis on utilise la symétrie.

**Étape 2 — Compter sur les intervalles où le sinus est positif.**
Pour $x>0$, il faut $\sin x>0$. Sur $]0\,;\,10]$, cela correspond à $(0\,;\,\pi)$ et $(2\pi\,;\,3\pi)$. Sur $(0\,;\,\pi)$, la fonction $x\mapsto\sin x-\frac{x}{10}$ est strictement concave, nulle en $0$ et positive en $\frac{\pi}{2}$, puis négative en $\pi$ : elle admet une unique solution non nulle. Sur $(2\pi\,;\,3\pi)$, elle vaut $-\frac{\pi}{5}$ en $2\pi$, $1-\frac{\pi}{4}>0$ en $\frac{5\pi}{2}$ et $-\frac{3\pi}{10}$ en $3\pi$ : par continuité et stricte convexité, il y a exactement deux solutions.

**Étape 3 — Tenir compte de $0$ et des solutions négatives.**
Il y a donc $3$ solutions positives non nulles, la solution $x=0$, et par imparité $3$ solutions négatives. Au total : $3+1+3=7$ solutions.

> **Conclusion.** L'équation possède $\boxed{7}$ solutions réelles.`,
    r`**Étape 1 — Étudier la fonction aux extrémités.**
Posons $f(x)=\cos x-x$ sur $[0\,;\,\frac{\pi}{2}]$. On a $f(0)=1>0$ et $f(\frac{\pi}{2})=-\frac{\pi}{2}<0$. D'après le théorème des valeurs intermédiaires, l'équation $f(x)=0$ admet au moins une solution.

**Étape 2 — Montrer l'unicité.**
La fonction $f$ est dérivable et $f'(x)=-\sin x-1<0$ sur $[0\,;\,\frac{\pi}{2}]$ : elle est strictement décroissante. Une fonction strictement monotone ne prend chaque valeur qu'une seule fois. Il y a donc une seule solution. C'est la proposition C.

**Étape 3 — Écarter la proposition D.**
La proposition D justifie l'unicité par une croissance de $f$, ce qui est faux puisque $f$ est décroissante. Les propositions A et B donnent un mauvais nombre de solutions.

> **Conclusion.** La bonne réponse est la proposition C : « Une seule solution, car $x\mapsto\cos x-x$ est strictement décroissante sur $[0\,;\,\frac{\pi}{2}]$ ».`,
    r`**Étape 1 — Étudier la fonction différence.**
Posons $g(x)=\sin x-x+\frac{x^3}{6}$ sur $[0\,;\,\frac{\pi}{2}]$. On a $g(0)=0$ et
$$g'(x)=\cos x-1+\frac{x^2}{2}.$$
Or l'encadrement du cosinus donne $\cos x\ge1-\frac{x^2}{2}$, donc $g'(x)\ge0$.

**Étape 2 — Conclure aux variations.**
La fonction $g$ est croissante sur $[0\,;\,\frac{\pi}{2}]$, donc $g(x)\ge g(0)=0$ pour tout $x$ de cet intervalle. Cela signifie que $\sin x\ge x-\frac{x^3}{6}$.

**Étape 3 — Conclure l'affirmation.**
L'inégalité est vraie sur tout l'intervalle considéré.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Localiser les solutions.**
Comme $|\sin x|\le1$, toute solution de $\sin x=\frac{x}{2}$ vérifie $|x|\le2$. L'équation est impaire : il y a la solution $x=0$ et des solutions symétriques.

**Étape 2 — Chercher les solutions positives.**
Pour $x>0$, on résout $\sin x=\frac{x}{2}$ sur $]0\,;\,2]$. Posons $h(x)=\sin x-\frac{x}{2}$. On a $h(0)=0$, $h'(0)=\frac12>0$, $h(\frac{\pi}{2})=1-\frac{\pi}{4}>0$ et $h(2)=\sin2-1<0$. Par continuité, il existe une solution dans $(\frac{\pi}{2}\,;\,2)$. De plus, $h$ est strictement concave sur $]0\,;\,2[$ puisque $h''(x)=-\sin x<0$ : une fonction strictement concave ne peut pas avoir trois zéros. Il y a donc exactement une solution positive non nulle.

**Étape 3 — Compter toutes les solutions.**
Par imparité, il y a une solution négative opposée. Avec $x=0$, on obtient $1+1+1=3$ solutions.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions réelles.`,
    r`**Étape 1 — Vérifier les trois premières inégalités.**
Pour $x\in[0\,;\,\frac{\pi}{2}]$, on sait que $\sin x\le x$ et $x\le\tan x$. Les propositions A et B sont vraies. L'encadrement du cosinus donne $\cos x\le1-\frac{x^2}{2}+\frac{x^4}{24}$. La proposition C est vraie.

**Étape 2 — Écarter la proposition D.**
L'inégalité $\sin x\ge x$ est fausse pour $x>0$ : par exemple en $x=\frac{\pi}{2}$, $\sin x=1<\frac{\pi}{2}$. Elle n'est vraie qu'en $x=0$.

**Étape 3 — Conclure.**
Seules les propositions A, B et C sont vraies sur tout l'intervalle.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin x\le x$ », la proposition B : « $x\le\tan x$ » et la proposition C : « $\cos x\le1-\frac{x^2}{2}+\frac{x^4}{24}$ ».`,
    r`**Étape 1 — Localiser les solutions.**
Comme $|\sin x|\le1$, toute solution de $\sin x=\frac{x}{8}$ vérifie $|x|\le8$. L'équation est impaire : on étudie $x>0$, puis $x=0$ et les solutions négatives.

**Étape 2 — Compter sur les intervalles où le sinus est positif.**
Pour $x>0$, il faut $\sin x>0$. Sur $]0\,;\,8]$, cela correspond à $(0\,;\,\pi)$ et $(2\pi\,;\,3\pi)$ puisque $2\pi<8<3\pi$. Sur $(0\,;\,\pi)$, $x\mapsto\sin x-\frac{x}{8}$ est strictement concave, part de $0$ avec une pente $\frac78>0$ et vaut $-\frac{\pi}{8}$ en $\pi$ : elle admet une unique solution non nulle. Sur $(2\pi\,;\,3\pi)$, elle vaut $-\frac{\pi}{4}$ en $2\pi$, $1-\frac{5\pi}{16}>0$ en $\frac{5\pi}{2}$ et $\sin8-1<0$ en $8$ : par continuité et stricte convexité, il y a exactement deux solutions, l'une avant $\frac{5\pi}{2}$ et l'autre après.

**Étape 3 — Totaliser.**
Il y a $3$ solutions positives non nulles, la solution $0$, et $3$ solutions négatives par imparité, soit $3+1+3=7$ solutions.

> **Conclusion.** L'équation possède $\boxed{7}$ solutions réelles.`,
    r`**Étape 1 — Se ramener à l'égalité des images.**
L'égalité $\sin\frac{a+b}{2}=\frac{\sin a+\sin b}{2}$ signifie que le sinus atteint en le milieu $\frac{a+b}{2}$ exactement la moyenne de ses valeurs en $a$ et $b$. Pour une fonction strictement concave, cette égalité n'a lieu que si les deux points coïncident.

**Étape 2 — Justifier la stricte concavité.**
Sur $[0\,;\,\pi]$, la fonction sinus est strictement concave. Si $a\ne b$, le point d'abscisse $\frac{a+b}{2}$ est strictement au-dessus du segment joignant les points d'abscisses $a$ et $b$, donc l'inégalité est stricte. L'égalité impose donc $a=b$.

**Étape 3 — Vérifier et écarter les autres propositions.**
Si $a=b$, les deux membres valent $\sin a$ : l'égalité est bien vérifiée. Les conditions $a+b=\pi$ ou $a=0$ ou $b=0$ ne donnent pas l'égalité en général. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $a=b$ ».`,
    r`**Étape 1 — Dériver la fonction différence.**
Posons $g(x)=\sin x-x+\frac{x^3}{6}$ pour $x\ge0$. On a
$$g'(x)=\cos x-1+\frac{x^2}{2}.$$
L'encadrement $\cos x\ge1-\frac{x^2}{2}$, valable pour tout réel $x$, donne $g'(x)\ge0$ pour tout $x\ge0$.

**Étape 2 — Intégrer l'inégalité.**
La fonction $g$ est donc croissante sur $[0\,;\,+\infty[$. Comme $g(0)=0$, on obtient $g(x)\ge0$ pour tout $x\ge0$, c'est-à-dire $\sin x\ge x-\frac{x^3}{6}$.

**Étape 3 — Conclure.**
L'inégalité est vraie pour tout réel $x\ge0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=\sin x-x+\frac{x^3}{6}$, on a
$$f'(x)=\cos x-1+\frac{x^2}{2}.$$
Or l'encadrement du cosinus donne $\cos x\ge1-\frac{x^2}{2}$ pour tout réel $x$, donc $f'(x)\ge0$. La fonction $f$ est croissante sur $[0\,;\,+\infty[$.

**Étape 2 — Localiser le minimum.**
Une fonction croissante sur $[0\,;\,+\infty[$ atteint son minimum en $0$. On calcule $f(0)=\sin0-0+\frac{0^3}{6}=0$.

**Étape 3 — Conclure.**
Le minimum de $f$ sur $[0\,;\,+\infty[$ est donc $0$, atteint en $x=0$.

> **Conclusion.** Le minimum cherché est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'inégalité $|\sin x|\le|x|$ est vraie pour tout réel $x$. La proposition A est vraie. De plus, sur le cercle trigonométrique, $|\cos x|$ est une abscisse de point du cercle unité, donc $|\cos x|\le1$. La proposition B est vraie.

**Étape 2 — Écarter la proposition C.**
Pour $x=-\frac{\pi}{2}$, on a $\sin x=-1$ et $x\approx-1{,}57$. Comme $-1>-1{,}57$, l'inégalité $\sin x\le x$ est fausse. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Comme $|\sin x|\le|x|$ et que $|x|\le2|x|$ pour tout réel $x$, on a $|\sin x|\le2|x|$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|\sin x|\le|x|$ », la proposition B : « $|\cos x|\le1$ » et la proposition D : « $|\sin x|\le2|x|$ ».`,
  ],
  "1re-trigonometrie-p9-s2": [
    r`**Étape 1 — Utiliser les formules de duplication.**
On écrit $\sin x=2\sin\frac x2\cos\frac x2$ et $1+\cos x=2\cos^2\frac x2$. En divisant, pour $x$ non congru à $\pi$ modulo $2\pi$,
$$\frac{\sin x}{1+\cos x}=\frac{2\sin\frac x2\cos\frac x2}{2\cos^2\frac x2}=\frac{\sin\frac x2}{\cos\frac x2}=\tan\frac x2.$$

**Étape 2 — Écarter les autres propositions.**
La proposition B est inversée, la proposition C utilise $1-\cos x$ au lieu de $1+\cos x$, et la proposition A est une formule inventée. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\tan\frac x2=\frac{\sin x}{1+\cos x}$ ».`,
    r`**Étape 1 — Remplacer $x$ par $\frac{\pi}{6}$.**
On a $2x=\frac{\pi}{3}$, donc $\cos(2x)=\cos\frac{\pi}{3}=\frac12$. En remplaçant dans l'expression,
$$\frac{1+\cos(2x)}{2}=\frac{1+\frac12}{2}=\frac{3}{4}.$$

**Étape 2 — Donner la valeur décimale.**
On a $\frac34=0{,}75$. C'est aussi la valeur de $\cos^2\frac{\pi}{6}$, ce qui est cohérent avec la formule de linéarisation.

**Étape 3 — Conclure.**
L'expression vaut $0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Partir de la formule de duplication.**
Pour tout réel $x$, on a $\cos(2x)=\cos^2x-\sin^2x=2\cos^2x-1$, car $\sin^2x+\cos^2x=1$.

**Étape 2 — Isoler $\cos^2x$.**
On en déduit $2\cos^2x=1+\cos(2x)$, puis
$$\cos^2x=\frac{1+\cos(2x)}{2}.$$

**Étape 3 — Conclure.**
La formule de linéarisation est vraie pour tout réel $x$. On peut aussi la vérifier en développant $\cos(2x)=\cos^2x-\sin^2x=2\cos^2x-1$, ce qui redonne exactement l'égalité demandée ; en particulier, pour $x=0$, les deux membres valent $1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la formule avec $x=\frac{\pi}{2}$.**
On a $\sin\frac{\pi}{2}=1$ et $\cos\frac{\pi}{2}=0$. Donc
$$\tan\frac{\pi}{4}=\frac{\sin\frac{\pi}{2}}{1+\cos\frac{\pi}{2}}=\frac{1}{1+0}=1.$$

**Étape 2 — Vérifier.**
La valeur $\tan\frac{\pi}{4}=1$ est conforme au quart de tour : le sinus et le cosinus de $\frac{\pi}{4}$ sont égaux à $\frac{\sqrt2}{2}$, donc leur quotient vaut $1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** On obtient $\tan\frac{\pi}{4}=\boxed{1}$.`,
    r`**Étape 1 — Reconnaître la formule de duplication.**
Pour tout réel $x$, la formule d'addition donne $\sin(2x)=\sin x\cos x+\cos x\sin x=2\sin x\cos x$.

**Étape 2 — Écarter les autres propositions.**
L'expression n'est pas égale à $\cos(2x)$, ni à $2\sin(2x)$, ni à $\frac12\sin(2x)$. La proposition D se trompe d'un facteur $2$ en expliquant l'inverse de ce qu'il faudrait. La proposition A est exacte.

**Étape 3 — Conclure.**
On a bien $2\sin x\cos x=\sin(2x)$ pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition A : « $\sin 2x$ ».`,
    r`**Étape 1 — Utiliser la formule de duplication.**
On a $2\sin a\cos a=\sin(2a)$ pour tout réel $a$. En prenant $a=\frac{\pi}{12}$,
$$2\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\sin\frac{\pi}{6}.$$

**Étape 2 — Calculer le sinus.**
On sait que $\sin\frac{\pi}{6}=\frac12$. Donc l'expression vaut $\frac12=0{,}5$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}5$. On peut vérifier que $\frac{\pi}{12}$ et $\frac{\pi}{6}$ sont des angles usuels : le produit $2\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ se simplifie bien en $\sin\frac{\pi}{6}$, dont la valeur exacte est $\frac12$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Utiliser la formule de duplication du cosinus.**
Pour tout réel $x$, on a $\cos(2x)=1-2\sin^2x$. En isolant $\sin^2x$,
$$2\sin^2x=1-\cos(2x),\qquad\text{d'où}\qquad \sin^2x=\frac{1-\cos(2x)}{2}.$$
La proposition B est vraie.

**Étape 2 — Écarter les autres propositions.**
La proposition A confond avec la formule du cosinus carré. La proposition C donne l'opposé du bon résultat. La proposition D oublie la division par $2$ et donne une expression fausse. La proposition B est exacte.

**Étape 3 — Conclure.**
La formule de linéarisation correcte est $\sin^2x=\frac{1-\cos(2x)}{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin^2x=\frac{1-\cos(2x)}{2}$ ».`,
    r`**Étape 1 — Se rappeler la seconde forme de l'angle moitié.**
Pour $x$ non congru à $0$ modulo $2\pi$, on a
$$\tan\frac x2=\frac{1-\cos x}{\sin x}.$$
Cette formule s'obtient en multipliant numérateur et dénominateur de $\frac{\sin x}{1+\cos x}$ par $1-\cos x$.

**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $\frac{\sin x}{1-\cos x}$, qui est l'inverse de la bonne expression. En prenant par exemple $x=\frac{\pi}{3}$, on obtient $\tan\frac{\pi}{6}=\frac1{\sqrt3}$ alors que le quotient proposé vaut $\sqrt3$.

**Étape 3 — Conclure.**
L'égalité proposée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer le sinus.**
Comme $x\in]0\,;\,\frac{\pi}{2}[$, on a $\sin x>0$. L'identité $\sin^2x+\cos^2x=1$ donne
$$\sin x=\sqrt{1-\left(\frac35\right)^2}=\sqrt{\frac{16}{25}}=\frac45.$$

**Étape 2 — Calculer le quotient.**
On remplace :
$$\frac{\sin x}{1+\cos x}=\frac{\frac45}{1+\frac35}=\frac{\frac45}{\frac85}=\frac48=\frac12.$$

**Étape 3 — Conclure.**
Ce quotient vaut $\tan\frac x2$, donc $\tan\frac x2=\frac12=0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les deux premières égalités.**
La formule de duplication $\cos(2x)=2\cos^2x-1$ donne $\cos^2x=\frac{1+\cos(2x)}{2}$. La formule $\cos(2x)=1-2\sin^2x$ donne $\sin^2x=\frac{1-\cos(2x)}{2}$. Les propositions A et B sont vraies.

**Étape 2 — Vérifier la troisième égalité.**
En développant $\tan\frac x2=\frac{\sin\frac x2}{\cos\frac x2}$ et en multipliant par $2\cos\frac x2$, on obtient $\tan\frac x2=\frac{\sin x}{1+\cos x}$. La proposition C est vraie.

**Étape 3 — Écarter la dernière proposition.**
La proposition D vaut $\frac{\sin x}{\cos x-1}=-\frac{\sin x}{1-\cos x}$, qui est l'opposé de $\tan\frac x2$. Par exemple en $x=\frac{\pi}{2}$, elle vaut $-1$ au lieu de $1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2x=\frac{1+\cos(2x)}{2}$ », la proposition B : « $\sin^2x=\frac{1-\cos(2x)}{2}$ » et la proposition C : « $\tan\frac x2=\frac{\sin x}{1+\cos x}$ ».`,
    r`**Étape 1 — Exprimer $\sin x$ en fonction de $t=\tan\frac x2$.**
On a $\sin x=\frac{2t}{1+t^2}$. Avec $t=\frac13$,
$$\sin x=\frac{2\times\frac13}{1+\frac19}=\frac{\frac23}{\frac{10}{9}}=\frac23\times\frac9{10}=\frac35.$$

**Étape 2 — Donner la valeur décimale.**
On a $\frac35=0{,}6$. On peut vérifier que $\cos x=\frac{1-t^2}{1+t^2}=\frac{1-\frac19}{1+\frac19}=\frac45$, et que $\sin^2x+\cos^2x=1$.

**Étape 3 — Conclure.**
La valeur de $\sin x$ est $0{,}6$.

> **Conclusion.** On obtient $\sin x=\boxed{0{,}6}$.`,
    r`**Étape 1 — Utiliser la formule du cosinus.**
Avec $t=\tan\frac x2$, on a
$$\cos x=\frac{1-t^2}{1+t^2}.$$
Pour $t=2$, on obtient
$$\cos x=\frac{1-4}{1+4}=-\frac35.$$
C'est la proposition B.

**Étape 2 — Écarter les autres propositions.**
La proposition A donne $+\frac35$, qui est faux car $t=2$ rend $\cos x$ négatif. La proposition C donne $-\frac45$ : elle confond avec la formule de $\sin x$. La proposition D donne le même résultat numérique $-\frac45$ en utilisant la mauvaise formule $\frac{2t}{1+t^2}$, qui est celle du sinus. La proposition B est exacte.

**Étape 3 — Conclure.**
On a bien $\cos x=-\frac35$.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac35$ ».`,
    r`**Étape 1 — Poser $t=\tan\frac x2$.**
Pour $x$ non congru à $\pi$ modulo $2\pi$, on a $\cos\frac x2\ne0$ et $t$ est bien défini. Les formules de l'angle moitié donnent
$$\sin x=\frac{2t}{1+t^2},\qquad \cos x=\frac{1-t^2}{1+t^2}.$$

**Étape 2 — Vérifier la première formule.**
La première égalité est vraie car elle se déduit de $\sin x=2\sin\frac x2\cos\frac x2$ en divisant par $\cos^2\frac x2$ puis en utilisant $1+\tan^2\frac x2=\frac{1}{\cos^2(x/2)}$.

**Étape 3 — Conclure.**
L'égalité $\sin x=\frac{2\tan(x/2)}{1+\tan^2(x/2)}$ est vraie sur le domaine indiqué.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer $\sin^4x+\cos^4x$.**
On utilise l'identité $a^2+b^2=(a+b)^2-2ab$ avec $a=\sin^2x$ et $b=\cos^2x$ :
$$\sin^4x+\cos^4x=(\sin^2x+\cos^2x)^2-2\sin^2x\cos^2x=1-2\sin^2x\cos^2x.$$

**Étape 2 — Linéariser.**
Or $2\sin x\cos x=\sin(2x)$, donc $4\sin^2x\cos^2x=\sin^2(2x)$ et $2\sin^2x\cos^2x=\frac12\sin^2(2x)$. Ainsi
$$\sin^4x+\cos^4x=1-\frac12\sin^2(2x).$$

**Étape 3 — Évaluer en $x=\frac{\pi}{8}$.**
Alors $2x=\frac{\pi}{4}$ et $\sin^2\frac{\pi}{4}=\frac12$. On obtient $1-\frac12\times\frac12=1-\frac14=\frac34=0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La formule $\sin(2x)=2\sin x\cos x$ est la formule de duplication : A est vraie. En posant $t=\tan\frac x2$, on a $\cos x=\cos\left(2\times\frac x2\right)=\frac{1-t^2}{1+t^2}$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
La formule de l'angle moitié donne $\sin x=\frac{2t}{1+t^2}$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
La proposition D échange numérateur et dénominateur. Pour $x=\frac{\pi}{2}$, son membre de droite vaut $\frac{1+1}{1-1}$, qui n'est pas défini, alors que $\cos\frac{\pi}{2}=0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin(2x)=2\sin x\cos x$ », la proposition B : « $\cos x=\frac{1-\tan^2(x/2)}{1+\tan^2(x/2)}$ » et la proposition C : « $\sin x=\frac{2\tan(x/2)}{1+\tan^2(x/2)}$ ».`,
    r`**Étape 1 — Poser $t=\tan\frac x2$.**
Pour $x\in[0\,;\,2\pi[$, la valeur $x=\pi$ est exclue car $\tan\frac x2$ n'y est pas défini. Pour $x\ne\pi$, posons $t=\tan\frac x2$. Alors $\sin x=\frac{2t}{1+t^2}$ et l'équation devient
$$\frac{2t}{1+t^2}=t.$$

**Étape 2 — Résoudre en $t$.**
En multipliant par $1+t^2>0$, on obtient $2t=t(1+t^2)$, soit $t(1-t^2)=0$. Ainsi $t=0$, $t=1$ ou $t=-1$.

**Étape 3 — Revenir à $x$ et vérifier.**
$t=0$ donne $x=0$ ; $t=1$ donne $\frac x2=\frac{\pi}{4}$, soit $x=\frac{\pi}{2}$ ; $t=-1$ donne $\frac x2=\frac{3\pi}{4}$, soit $x=\frac{3\pi}{2}$. Ces trois valeurs appartiennent à $[0\,;\,2\pi[$ et conviennent. Il y a donc $3$ solutions.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions.`,
    r`**Étape 1 — Utiliser la formule de l'angle moitié.**
On sait que $\cos^2\frac x2=\frac{1+\cos x}{2}$. En prenant $x=\frac{\pi}{4}$,
$$\cos^2\frac{\pi}{8}=\frac{1+\cos\frac{\pi}{4}}{2}=\frac{1+\frac{\sqrt2}{2}}{2}=\frac{2+\sqrt2}{4}.$$

**Étape 2 — Prendre la racine carrée.**
Comme $\frac{\pi}{8}\in[0\,;\,\frac{\pi}{2}]$, son cosinus est positif. Donc
$$\cos\frac{\pi}{8}=\sqrt{\frac{2+\sqrt2}{4}}=\frac{\sqrt{2+\sqrt2}}{2}.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne le sinus de $\frac{\pi}{8}$, la proposition B donne $\cos\frac{\pi}{4}$, et la proposition D divise deux fois par $2$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt{2+\sqrt2}}{2}$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $x=\frac{\pi}{4}$. Alors $2x=\frac{\pi}{2}$, donc $\sin(2x)=1$. Or $2\sin x=2\times\frac{\sqrt2}{2}=\sqrt2\ne1$.

**Étape 2 — Interpréter.**
La formule correcte est $\sin(2x)=2\sin x\cos x$. L'énoncé oublie le facteur $\cos x$, qui vaut $1$ seulement en $x=0$ modulo $2\pi$.

**Étape 3 — Conclure.**
L'égalité n'est pas vraie pour tout réel $x$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Linéariser le membre de droite.**
On sait que $\sin^2\frac x2=\frac{1-\cos x}{2}$. L'équation $\cos x=\sin^2\frac x2$ devient donc
$$\cos x=\frac{1-\cos x}{2}.$$

**Étape 2 — Résoudre en $\cos x$.**
En multipliant par $2$, on obtient $2\cos x=1-\cos x$, soit $3\cos x=1$, c'est-à-dire $\cos x=\frac13$.

**Étape 3 — Compter les solutions.**
La valeur $\frac13$ appartient à $]-1\,;\,1[$. Sur $[0\,;\,2\pi[$, l'équation $\cos x=\frac13$ possède exactement deux solutions, symétriques par rapport à $0$ : une dans $]0\,;\,\frac{\pi}{2}[$ et une dans $]\frac{3\pi}{2}\,;\,2\pi[$. Il y a donc $2$ solutions.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
La formule de linéarisation donne $\cos^2x=\frac{1+\cos(2x)}{2}$ : A est vraie. La formule de duplication donne $\sin x\cos x=\frac12\sin(2x)$ : D est vraie.

**Étape 2 — Vérifier la proposition B.**
On a $\sin^4x+\cos^4x=(\sin^2x+\cos^2x)^2-2\sin^2x\cos^2x=1-\frac12\sin^2(2x)$. B est vraie.

**Étape 3 — Écarter la proposition C.**
La bonne formule est $\tan\frac x2=\frac{\sin x}{1+\cos x}$, ou de façon équivalente $\frac{1-\cos x}{\sin x}$. La proposition C donne $\frac{\sin x}{1-\cos x}$, qui est l'inverse de la bonne expression. Par exemple en $x=\frac{\pi}{3}$, elle vaut $\sqrt3$ au lieu de $\frac1{\sqrt3}$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2x=\frac{1+\cos(2x)}{2}$ », la proposition B : « $\sin^4x+\cos^4x=1-\frac12\sin^2(2x)$ » et la proposition D : « $\sin x\cos x=\frac12\sin(2x)$ ».`,
  ],
  "1re-trigonometrie-p9-s3": [
    r`**Étape 1 — Poser $c=\cos\frac{\pi}{5}$.**
On a $5\times\frac{\pi}{5}=\pi$, donc $\frac{2\pi}{5}=\pi-\frac{3\pi}{5}$ et $\cos\frac{2\pi}{5}=-\cos\frac{3\pi}{5}$. Avec $\cos\frac{2\pi}{5}=2c^2-1$ et $\cos\frac{3\pi}{5}=4c^3-3c$, on obtient
$$2c^2-1=-4c^3+3c.$$

**Étape 2 — Factoriser.**
L'équation devient $4c^3+2c^2-3c-1=0$, soit $(c+1)(4c^2-2c-1)=0$. Comme $c=\cos\frac{\pi}{5}\ne-1$, on a $4c^2-2c-1=0$, dont les racines sont $\frac{1\pm\sqrt5}{4}$.

**Étape 3 — Choisir la bonne racine.**
Comme $\frac{\pi}{5}\in]0\,;\,\frac{\pi}{2}[$, $c>0$. La racine positive est $\frac{1+\sqrt5}{4}$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1+\sqrt5}{4}$ ».`,
    r`**Étape 1 — Remplacer $\cos\frac{\pi}{5}$.**
On a $4\cos\frac{\pi}{5}=4\times\frac{1+\sqrt5}{4}=1+\sqrt5$. Donc
$$4\cos\frac{\pi}{5}-1=1+\sqrt5-1=\sqrt5.$$

**Étape 2 — Élever au carré.**
On obtient $(\sqrt5)^2=5$. Le résultat est bien un entier, ce qui est cohérent avec l'équation $4c^2-2c-1=0$ vérifiée par $c$ : en multipliant par $4$, on retrouve $(4c-1)^2=5$.

**Étape 3 — Conclure.**
La valeur cherchée est $5$.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Comparer les angles.**
Les angles $\frac{\pi}{5}$ et $\frac{\pi}{4}$ appartiennent à l'intervalle $[0\,;\,\pi]$ et $\frac{\pi}{5}<\frac{\pi}{4}$. La fonction cosinus est strictement décroissante sur $[0\,;\,\pi]$.

**Étape 2 — Comparer les images.**
Une fonction strictement décroissante renverse les inégalités : puisque $\frac{\pi}{5}<\frac{\pi}{4}$, on a $\cos\frac{\pi}{5}>\cos\frac{\pi}{4}$. On peut vérifier numériquement : $\frac{1+\sqrt5}{4}\approx0{,}809$ et $\frac{\sqrt2}{2}\approx0{,}707$.

**Étape 3 — Conclure.**
L'inégalité annoncée est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exploiter la régularité du pentagone.**
Un pentagone régulier possède cinq côtés égaux et cinq sommets répartis régulièrement sur le cercle circonscrit. Les cinq angles au centre sont donc égaux et leur somme vaut un tour complet, soit $360^\circ$.

**Étape 2 — Calculer.**
Chaque angle au centre mesure
$$\frac{360^\circ}{5}=72^\circ.$$
C'est aussi l'angle $\frac{2\pi}{5}$ en radians.

**Étape 3 — Conclure.**
L'angle au centre mesure $72^\circ$.

> **Conclusion.** La mesure cherchée est $\boxed{72}$ degrés.`,
    r`**Étape 1 — Exprimer $\cos\frac{\pi}{5}$ à l'aide de $\varphi$.**
On a $\varphi=\frac{1+\sqrt5}{2}$. En divisant par $2$,
$$\frac{\varphi}{2}=\frac{1+\sqrt5}{4}=\cos\frac{\pi}{5}.$$

**Étape 2 — Écarter les autres propositions.**
Les égalités $\cos\frac{\pi}{5}=\varphi$ et $\cos\frac{\pi}{5}=2\varphi$ sont impossibles car un cosinus est compris entre $-1$ et $1$, alors que $\varphi\approx1{,}618$. La proposition D est fausse car $\frac{1}{\varphi}\approx0{,}618$ et non $0{,}809$. La proposition A est exacte.

**Étape 3 — Conclure.**
On a bien $\cos\frac{\pi}{5}=\frac{\varphi}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos\frac{\pi}{5}=\frac{\varphi}{2}$ ».`,
    r`**Étape 1 — Calculer la somme entre parenthèses.**
On remplace :
$$4\cos\frac{\pi}{5}+4\cos\frac{2\pi}{5}=4\times\frac{1+\sqrt5}{4}+4\times\frac{\sqrt5-1}{4}.$$
Donc la somme vaut $(1+\sqrt5)+(\sqrt5-1)=2\sqrt5$.

**Étape 2 — Élever au carré.**
On obtient
$$(2\sqrt5)^2=4\times5=20.$$
On peut aussi reconnaître $2\sqrt5=4(\cos\frac{\pi}{5}+\cos\frac{2\pi}{5})$.

**Étape 3 — Conclure.**
La valeur cherchée est $20$.

> **Conclusion.** On obtient $\boxed{20}$.`,
    r`**Étape 1 — Utiliser la formule de linéarisation.**
On sait que $\sin^2a=\frac{1-\cos(2a)}{2}$. En prenant $a=\frac{\pi}{5}$,
$$\sin^2\frac{\pi}{5}=\frac{1-\cos\frac{2\pi}{5}}{2}.$$

**Étape 2 — Remplacer $\cos\frac{2\pi}{5}$.**
On a $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$. Donc
$$\sin^2\frac{\pi}{5}=\frac{1-\frac{\sqrt5-1}{4}}{2}=\frac{\frac{5-\sqrt5}{4}}{2}=\frac{5-\sqrt5}{8}.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne le carré du cosinus de $\frac{\pi}{10}$, la proposition C oublie le $5$, et la proposition D oublie la division par $2$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{5-\sqrt5}{8}$ ».`,
    r`**Étape 1 — Connaître les racines de l'équation.**
L'équation $4x^2+2x-1=0$ a pour discriminant $\Delta=2^2-4\times4\times(-1)=20$. Ses racines sont
$$x=\frac{-2\pm\sqrt{20}}{8}=\frac{-1\pm\sqrt5}{4}.$$

**Étape 2 — Comparer avec $\cos\frac{\pi}{5}$.**
On a $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$. Cette valeur n'est ni $\frac{-1+\sqrt5}{4}$ ni $\frac{-1-\sqrt5}{4}$. En fait, $\cos\frac{\pi}{5}$ est racine de $4x^2-2x-1=0$, et non de l'équation proposée.

**Étape 3 — Conclure.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les carrés.**
On a
$$\left(4\cos\frac{\pi}{5}\right)^2=(1+\sqrt5)^2=1+2\sqrt5+5=6+2\sqrt5,$$
et
$$\left(4\cos\frac{2\pi}{5}\right)^2=(\sqrt5-1)^2=5-2\sqrt5+1=6-2\sqrt5.$$

**Étape 2 — Additionner.**
En remarquant que $4\cos^2 a=(2\cos a)^2$ et en divisant les expressions précédentes par $4$ puis en multipliant par $4$, on obtient directement la somme des carrés des quantités $4\cos\frac{\pi}{5}$ et $4\cos\frac{2\pi}{5}$ divisée par $4$. Plus simplement :
$$4\cos^2\frac{\pi}{5}=\frac{6+2\sqrt5}{4},\qquad 4\cos^2\frac{2\pi}{5}=\frac{6-2\sqrt5}{4}.$$
La somme vaut $\frac{12}{4}=3$.

**Étape 3 — Conclure.**
La valeur cherchée est $3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La valeur $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ est la racine positive de $4c^2+2c-1=0$ : A est vraie. Comme $\frac{3\pi}{5}=\pi-\frac{2\pi}{5}$ et $\cos(\pi-u)=-\cos u$, on a $\cos\frac{3\pi}{5}=-\cos\frac{2\pi}{5}$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $\cos\frac{3\pi}{10}=\sin\left(\frac{\pi}{2}-\frac{3\pi}{10}\right)=\sin\frac{\pi}{5}$. La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $\frac{4\pi}{5}=\pi-\frac{\pi}{5}$, donc $\cos\frac{4\pi}{5}=-\cos\frac{\pi}{5}$. La proposition D, qui affirme l'égalité avec $+\cos\frac{\pi}{5}$, est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ », la proposition B : « $\cos\frac{3\pi}{5}=-\cos\frac{2\pi}{5}$ » et la proposition C : « $\sin\frac{\pi}{5}=\cos\frac{3\pi}{10}$ ».`,
    r`**Étape 1 — Utiliser la parité et la périodicité.**
Pour tous réels $a$ et $b$, $\cos a=\cos b$ équivaut à $a\equiv b\pmod{2\pi}$ ou $a\equiv-b\pmod{2\pi}$. Avec $a=2x$ et $b=3x$, on obtient deux familles :
$$2x\equiv3x\pmod{2\pi}\quad\text{ou}\quad 2x\equiv-3x\pmod{2\pi}.$$

**Étape 2 — Résoudre chaque famille.**
La première donne $x\equiv0\pmod{2\pi}$, donc $x=0$ dans $[0\,;\,\pi]$. La seconde donne $5x\equiv0\pmod{2\pi}$, soit $x=\frac{2k\pi}{5}$. Dans $[0\,;\,\pi]$, on obtient $k=0,1,2$, c'est-à-dire $x=0$, $x=\frac{2\pi}{5}$ et $x=\frac{4\pi}{5}$.

**Étape 3 — Réunir sans compter deux fois.**
La valeur $x=0$ apparaît dans les deux familles. Les solutions distinctes sont donc $0$, $\frac{2\pi}{5}$ et $\frac{4\pi}{5}$, soit $3$ solutions.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions.`,
    r`**Étape 1 — Exprimer la diagonale et le côté avec le rayon $R$.**
Dans un pentagone régulier inscrit dans un cercle de rayon $R$, le côté sous-tend un angle au centre de $\frac{2\pi}{5}$ et la diagonale un angle de $\frac{4\pi}{5}$. Ainsi
$$s=2R\sin\frac{\pi}{5},\qquad d=2R\sin\frac{2\pi}{5}.$$

**Étape 2 — Calculer le rapport.**
En utilisant $\sin\frac{2\pi}{5}=2\sin\frac{\pi}{5}\cos\frac{\pi}{5}$,
$$\frac ds=\frac{2R\times2\sin\frac{\pi}{5}\cos\frac{\pi}{5}}{2R\sin\frac{\pi}{5}}=2\cos\frac{\pi}{5}.$$

**Étape 3 — Remplacer la valeur du cosinus.**
On obtient $\frac ds=2\times\frac{1+\sqrt5}{4}=\frac{1+\sqrt5}{2}$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1+\sqrt5}{2}$ ».`,
    r`**Étape 1 — Relier le rapport aux angles.**
Comme dans le corrigé précédent, le côté vaut $s=2R\sin\frac{\pi}{5}$ et la diagonale vaut $d=2R\sin\frac{2\pi}{5}$.

**Étape 2 — Utiliser la formule de duplication.**
On a $\sin\frac{2\pi}{5}=2\sin\frac{\pi}{5}\cos\frac{\pi}{5}$. En simplifiant par $2R\sin\frac{\pi}{5}>0$,
$$\frac ds=\frac{4R\sin\frac{\pi}{5}\cos\frac{\pi}{5}}{2R\sin\frac{\pi}{5}}=2\cos\frac{\pi}{5}.$$

**Étape 3 — Conclure.**
Le rapport de la diagonale au côté est bien égal à $2\cos\frac{\pi}{5}$, qui vaut aussi $\frac{1+\sqrt5}{2}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Remplacer les cosinus.**
On a
$$\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}=\frac{1+\sqrt5}{4}+\frac{\sqrt5-1}{4}=\frac{2\sqrt5}{4}=\frac{\sqrt5}{2}.$$

**Étape 2 — Élever au carré.**
On obtient
$$\left(\frac{\sqrt5}{2}\right)^2=\frac54=1{,}25.$$

**Étape 3 — Conclure.**
La valeur cherchée est $1{,}25$. On peut aussi vérifier que $\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}=\frac{\sqrt5}{2}$ est bien positif, ce qui est cohérent avec le signe du carré obtenu.

> **Conclusion.** On obtient $\boxed{1{,}25}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
La somme des angles intérieurs d'un pentagone vaut $(5-2)\times180^\circ=540^\circ$. Chaque angle intérieur mesure donc $\frac{540^\circ}{5}=108^\circ$. A est vraie. Chaque angle au centre mesure $\frac{360^\circ}{5}=72^\circ$. B est vraie.

**Étape 2 — Vérifier la proposition C.**
Le rapport de la diagonale au côté vaut $\frac{\sin\frac{2\pi}{5}}{\sin\frac{\pi}{5}}=2\cos\frac{\pi}{5}=\frac{1+\sqrt5}{2}$. C est vraie.

**Étape 3 — Écarter la proposition D.**
Les diagonales d'un pentagone régulier ne se coupent pas en leur milieu : elles se partagent dans le rapport du nombre d'or. Par exemple, dans le triangle formé par trois sommets consécutifs, la diagonale est plus longue que le côté et ne peut pas être coupée en deux segments égaux par une autre diagonale. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Chaque angle intérieur mesure $108^\circ$. », la proposition B : « Chaque angle au centre mesure $72^\circ$. » et la proposition C : « Le rapport de la diagonale au côté vaut $\frac{1+\sqrt5}{2}$. ».`,
    r`**Étape 1 — Résoudre la première famille.**
L'équation $\cos(5x)=\cos(2x)$ équivaut à $5x\equiv2x\pmod{2\pi}$ ou $5x\equiv-2x\pmod{2\pi}$. La première donne $3x\equiv0\pmod{2\pi}$, soit $x=\frac{2k\pi}{3}$. Dans $[0\,;\,2\pi[$, on obtient $k=0,1,2$, donc $3$ solutions : $0$, $\frac{2\pi}{3}$ et $\frac{4\pi}{3}$.

**Étape 2 — Résoudre la seconde famille.**
La seconde donne $7x\equiv0\pmod{2\pi}$, soit $x=\frac{2k\pi}{7}$. Dans $[0\,;\,2\pi[$, on obtient $k=0,1,\dots,6$, donc $7$ solutions.

**Étape 3 — Retrancher les solutions communes.**
Une solution commune vérifie $\frac{2k\pi}{3}=\frac{2m\pi}{7}$, donc $7k=3m$. Comme $3$ et $7$ sont premiers entre eux, $k=3t$ et la solution vaut $x=2t\pi$. Dans $[0\,;\,2\pi[$, seule $x=0$ convient. Le nombre total de solutions distinctes est donc $3+7-1=9$.

> **Conclusion.** L'équation possède $\boxed{9}$ solutions.`,
    r`**Étape 1 — Utiliser les valeurs exactes.**
On a $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ et $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$. Leur produit vaut
$$\frac{(1+\sqrt5)(\sqrt5-1)}{16}.$$

**Étape 2 — Développer le numérateur.**
On reconnaît $(1+\sqrt5)(\sqrt5-1)=(\sqrt5)^2-1^2=5-1=4$. Donc
$$\cos\frac{\pi}{5}\cos\frac{2\pi}{5}=\frac4{16}=\frac14.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $\frac{\sqrt5}{4}\approx0{,}559$, la proposition B donne $0{,}5$ et la proposition C donne $0{,}125$, alors que le produit vaut exactement $0{,}25$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac14$ ».`,
    r`**Étape 1 — Résoudre l'équation trigonométrique.**
On a $\cos(5\theta)=-1$ si et seulement si $5\theta\equiv\pi\pmod{2\pi}$, c'est-à-dire $5\theta=\pi+2k\pi$, soit $\theta=\frac{(2k+1)\pi}{5}$ avec $k\in\mathbb{Z}$.

**Étape 2 — Restreindre à $[0\,;\,\pi]$.**
On cherche $0\le\frac{(2k+1)\pi}{5}\le\pi$, c'est-à-dire $0\le2k+1\le5$. Les entiers impairs correspondants sont $1$, $3$ et $5$, ce qui donne $k=0$, $k=1$ et $k=2$. Ainsi $\theta=\frac{\pi}{5}$, $\theta=\frac{3\pi}{5}$ et $\theta=\pi$.

**Étape 3 — Conclure.**
Il y a trois solutions et non une seule : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Exprimer le côté et la diagonale.**
Pour un pentagone régulier inscrit dans un cercle de rayon $1$, le côté vaut $s=2\sin\frac{\pi}{5}$ et la diagonale vaut $d=2\sin\frac{2\pi}{5}$. Leur produit est
$$sd=4\sin\frac{\pi}{5}\sin\frac{2\pi}{5}.$$

**Étape 2 — Transformer le produit.**
On utilise $2\sin a\sin b=\cos(a-b)-\cos(a+b)$ avec $a=\frac{2\pi}{5}$ et $b=\frac{\pi}{5}$ :
$$2\sin\frac{\pi}{5}\sin\frac{2\pi}{5}=\cos\frac{\pi}{5}-\cos\frac{3\pi}{5}.$$
Comme $\cos\frac{3\pi}{5}=-\cos\frac{2\pi}{5}$, cela vaut $\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}=\frac{\sqrt5}{2}$. Donc $sd=2\times\frac{\sqrt5}{2}=\sqrt5$.

**Étape 3 — Élever au carré.**
On obtient $(sd)^2=(\sqrt5)^2=5$.

> **Conclusion.** Le carré cherché est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Les valeurs $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ et $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ sont les solutions respectivement positives de $4c^2-2c-1=0$ et de $4c^2+2c-1=0$. A et B sont vraies.

**Étape 2 — Vérifier la proposition C.**
Comme $c=\cos\frac{\pi}{5}$ vérifie $4c^2-2c-1=0$, la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $\sin^2\frac{\pi}{5}=\frac{5-\sqrt5}{8}=\frac{10-2\sqrt5}{16}$. Comme $\sin\frac{\pi}{5}>0$, on obtient $\sin\frac{\pi}{5}=\frac{\sqrt{10-2\sqrt5}}{4}$ et non $\frac{\sqrt{10+2\sqrt5}}{4}$, qui est la valeur de $\sin\frac{2\pi}{5}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ », la proposition B : « $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ » et la proposition C : « $4\cos^2\frac{\pi}{5}-2\cos\frac{\pi}{5}-1=0$ ».`,
  ],
  "1re-trigonometrie-p9-s4": [
    r`**Étape 1 — Appliquer la duplication du cosinus.**
On a $\cos\frac{\pi}{6}=\cos\left(2\times\frac{\pi}{12}\right)=2\cos^2\frac{\pi}{12}-1$. Comme $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$,
$$2\cos^2\frac{\pi}{12}-1=\frac{\sqrt3}{2},\qquad\text{donc}\qquad \cos^2\frac{\pi}{12}=\frac{2+\sqrt3}{4}.$$

**Étape 2 — Reconnaître un carré parfait.**
On écrit $\frac{2+\sqrt3}{4}=\frac{8+4\sqrt3}{16}=\frac{(\sqrt6+\sqrt2)^2}{16}$, car $(\sqrt6+\sqrt2)^2=6+2+2\sqrt{12}=8+4\sqrt3$. Comme $\cos\frac{\pi}{12}>0$, on obtient $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Énoncer l'identité de Pythagore trigonométrique.**
Pour tout réel $x$, le point $(\cos x,\sin x)$ appartient au cercle trigonométrique de rayon $1$, donc
$$\cos^2x+\sin^2x=1.$$

**Étape 2 — Appliquer en $x=\frac{\pi}{12}$.**
En remplaçant $x$ par $\frac{\pi}{12}$, on obtient directement $\cos^2\frac{\pi}{12}+\sin^2\frac{\pi}{12}=1$.

**Étape 3 — Conclure.**
La somme des carrés vaut $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Développer $\cos(2x)$ par la formule d'addition.**
On écrit $\cos(2x)=\cos(x+x)=\cos x\cos x-\sin x\sin x=\cos^2x-\sin^2x$.

**Étape 2 — Vérifier le domaine.**
Cette identité repose uniquement sur la formule d'addition $\cos(a+b)=\cos a\cos b-\sin a\sin b$, valable pour tous réels $a$ et $b$. Elle est donc vraie pour tout réel $x$, sans condition.

**Étape 3 — Conclure.**
L'égalité $\cos^2x-\sin^2x=\cos(2x)$ est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la formule de duplication.**
Pour tout réel $a$, $\cos(2a)=2\cos^2a-1$. Avec $a=\frac{\pi}{12}$, on obtient
$$2\cos^2\frac{\pi}{12}-1=\cos\frac{\pi}{6}=\frac{\sqrt3}{2}.$$

**Étape 2 — Élever au carré.**
On obtient
$$\left(2\cos^2\frac{\pi}{12}-1\right)^2=\left(\frac{\sqrt3}{2}\right)^2=\frac34=0{,}75.$$

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Isoler $\cos^2a$.**
On part de $\cos(2a)=2\cos^2a-1$. En ajoutant $1$ de chaque côté, $2\cos^2a=1+\cos(2a)$. En divisant par $2$,
$$\cos^2a=\frac{1+\cos(2a)}{2}.$$
C'est la proposition D.

**Étape 2 — Écarter les autres propositions.**
La proposition A est fausse car on ajoute et non on soustrait. La proposition B donne la formule de $\sin^2a$. La proposition C donne l'opposé de la bonne expression. La proposition D est exacte.

**Étape 3 — Conclure.**
On a bien $\cos^2a=\frac{1+\cos(2a)}{2}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos^2a=\frac{1+\cos(2a)}{2}$ ».`,
    r`**Étape 1 — Développer le carré.**
On a
$$\left(\cos\frac{\pi}{12}+\sin\frac{\pi}{12}\right)^2=\cos^2\frac{\pi}{12}+\sin^2\frac{\pi}{12}+2\sin\frac{\pi}{12}\cos\frac{\pi}{12}.$$

**Étape 2 — Simplifier les deux termes.**
Le premier groupe vaut $1$ par l'identité de Pythagore trigonométrique. Le produit double vaut $\sin\left(2\times\frac{\pi}{12}\right)=\sin\frac{\pi}{6}=\frac12$. Donc le carré vaut
$$1+\frac12=\frac32=1{,}5.$$

**Étape 3 — Conclure.**
La valeur cherchée est $1{,}5$.

> **Conclusion.** On obtient $\boxed{1{,}5}$.`,
    r`**Étape 1 — Utiliser la complémentarité.**
On a $\sin\frac{\pi}{12}=\cos\left(\frac{\pi}{2}-\frac{\pi}{12}\right)=\cos\frac{5\pi}{12}$. On peut aussi utiliser $\sin x=\sqrt{1-\cos^2x}$ pour $x\in[0\,;\,\frac{\pi}{2}]$. Avec $\cos^2\frac{\pi}{12}=\frac{2+\sqrt3}{4}$,
$$\sin^2\frac{\pi}{12}=1-\frac{2+\sqrt3}{4}=\frac{2-\sqrt3}{4}.$$

**Étape 2 — Reconnaître le carré parfait.**
On a $\frac{2-\sqrt3}{4}=\frac{8-4\sqrt3}{16}=\frac{(\sqrt6-\sqrt2)^2}{16}$. Comme $\sin\frac{\pi}{12}>0$, on obtient $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B donne $\cos\frac{\pi}{12}$, la proposition C est négative, et la proposition D divise par $8$ au lieu de $4$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Calculer une valeur approchée.**
On a $\sqrt6\approx2{,}449$ et $\sqrt2\approx1{,}414$, donc $\frac{\sqrt6+\sqrt2}{4}\approx\frac{3{,}864}{4}\approx0{,}966$. Or $\cos\frac{\pi}{12}=\cos15^\circ\approx0{,}966$.

**Étape 2 — Comparer avec la valeur proposée.**
La valeur $\frac{\sqrt3+1}{4}\approx\frac{2{,}732}{4}\approx0{,}683$ est très différente. De plus, $\frac{\sqrt3+1}{4}$ ne contient pas de racines carrées de $2$ ou de $6$, contrairement à la valeur exacte issue de la duplication.

**Étape 3 — Conclure.**
L'égalité proposée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer l'inverse de la tangente.**
On a $\tan\frac{\pi}{12}=2-\sqrt3$. Son inverse est
$$\frac{1}{2-\sqrt3}=\frac{2+\sqrt3}{(2-\sqrt3)(2+\sqrt3)}=\frac{2+\sqrt3}{4-3}=2+\sqrt3.$$

**Étape 2 — Additionner.**
On obtient
$$\tan\frac{\pi}{12}+\frac{1}{\tan\frac{\pi}{12}}=(2-\sqrt3)+(2+\sqrt3)=4.$$
On vérifie aussi que $\tan\frac{\pi}{12}=\frac{\sin\frac{\pi}{12}}{\cos\frac{\pi}{12}}=\frac{\sqrt6-\sqrt2}{\sqrt6+\sqrt2}=2-\sqrt3$.

**Étape 3 — Conclure.**
La valeur cherchée est $4$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'identité $\cos^2x+\sin^2x=1$ est l'identité de Pythagore trigonométrique, vraie pour tout réel $x$. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La duplication donne $\cos^2\frac{\pi}{12}=\frac{2+\sqrt3}{4}=\frac{(\sqrt6+\sqrt2)^2}{16}$, donc $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$ : B est vraie. L'identité de Pythagore donne $\sin^2\frac{\pi}{12}=\frac{2-\sqrt3}{4}=\frac{(\sqrt6-\sqrt2)^2}{16}$, donc $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
La proposition D attribue à $\cos\frac{\pi}{12}$ la valeur du sinus. Comme $\frac{\pi}{12}<\frac{\pi}{4}$, on a $\cos\frac{\pi}{12}>\sin\frac{\pi}{12}$, donc $\cos\frac{\pi}{12}$ doit être la valeur avec le signe plus. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $\cos^2x+\sin^2x=1$. », la proposition B : « $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$ » et la proposition C : « $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Utiliser la formule de duplication.**
On sait que $\sin(2a)=2\sin a\cos a$. Avec $a=\frac{\pi}{12}$,
$$\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\sin\frac{\pi}{6}.$$

**Étape 2 — Calculer.**
Comme $\sin\frac{\pi}{6}=\frac12$, on obtient
$$\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\times\frac12=\frac14=0{,}25.$$

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}25$.

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Transformer le second cosinus.**
On a $\frac{5\pi}{12}=\frac{\pi}{2}-\frac{\pi}{12}$, donc $\cos\frac{5\pi}{12}=\sin\frac{\pi}{12}$. Le produit devient
$$\cos\frac{\pi}{12}\cos\frac{5\pi}{12}=\sin\frac{\pi}{12}\cos\frac{\pi}{12}.$$

**Étape 2 — Utiliser la duplication.**
Comme $\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\sin\frac{\pi}{6}$ et $\sin\frac{\pi}{6}=\frac12$, le produit vaut $\frac14$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $\frac12$, la proposition C donne $\frac{\sqrt3}{4}$, et la proposition D suppose à tort que les deux cosinus sont égaux. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac14$ ».`,
    r`**Étape 1 — Développer le carré.**
Pour tout réel $x$,
$$(\cos x+\sin x)^2=\cos^2x+\sin^2x+2\sin x\cos x.$$

**Étape 2 — Reconnaître les identités.**
Le premier groupe vaut $1$ par l'identité de Pythagore trigonométrique, et $2\sin x\cos x=\sin(2x)$ par la formule de duplication. Donc
$$(\cos x+\sin x)^2=1+\sin(2x).$$

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Factoriser la différence de puissances quatrièmes.**
On utilise $a^4-b^4=(a^2-b^2)(a^2+b^2)$ avec $a=\cos\frac{\pi}{12}$ et $b=\sin\frac{\pi}{12}$ :
$$\cos^4\frac{\pi}{12}-\sin^4\frac{\pi}{12}=\left(\cos^2\frac{\pi}{12}-\sin^2\frac{\pi}{12}\right)\left(\cos^2\frac{\pi}{12}+\sin^2\frac{\pi}{12}\right).$$

**Étape 2 — Simplifier les deux facteurs.**
Le second facteur vaut $1$ par l'identité de Pythagore trigonométrique. Le premier vaut $\cos\left(2\times\frac{\pi}{12}\right)=\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$. La différence vaut donc $\frac{\sqrt3}{2}$.

**Étape 3 — Élever au carré.**
On obtient $\left(\frac{\sqrt3}{2}\right)^2=\frac34=0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Les valeurs exactes donnent $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ : A est vraie. De plus $\frac{\pi}{6}$ est un angle remarquable et $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ : C est vraie.

**Étape 2 — Vérifier la proposition B.**
On a $\cos\frac{5\pi}{12}=\sin\frac{\pi}{12}$, donc le produit vaut $\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\sin\frac{\pi}{6}=\frac14$. B est vraie.

**Étape 3 — Écarter la proposition D.**
On a $\tan\frac{\pi}{12}=2-\sqrt3$. La valeur $2+\sqrt3$ est celle de $\tan\frac{5\pi}{12}=\frac{1}{\tan\frac{\pi}{12}}$, pas celle de $\tan\frac{\pi}{12}$. D est fausse, car $\tan15^\circ\approx0{,}268$ alors que $2+\sqrt3\approx3{,}732$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ », la proposition B : « $\cos\frac{\pi}{12}\cos\frac{5\pi}{12}=\frac14$ » et la proposition C : « $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Exprimer $\cos(2x)$ en fonction de $\sin x$.**
On utilise $\cos(2x)=1-2\sin^2x$. L'équation devient
$$1-2\sin^2x=\sin x.$$

**Étape 2 — Résoudre l'équation du second degré.**
En posant $s=\sin x$, on obtient $2s^2+s-1=0$. Le discriminant vaut $\Delta=1+8=9$, donc $s=\frac{-1\pm3}{4}$, soit $s=\frac12$ ou $s=-1$.

**Étape 3 — Compter les solutions dans $[0\,;\,2\pi[$.**
L'équation $\sin x=\frac12$ possède deux solutions dans $[0\,;\,2\pi[$ : $x=\frac{\pi}{6}$ et $x=\frac{5\pi}{6}$. L'équation $\sin x=-1$ possède une solution : $x=\frac{3\pi}{2}$. Au total, il y a $2+1=3$ solutions.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions.`,
    r`**Étape 1 — Élever au carré.**
On cherche un réel positif $u=\sqrt{2+\sqrt3}$ tel que $u^2=2+\sqrt3$. Or
$$\left(\frac{\sqrt6+\sqrt2}{2}\right)^2=\frac{6+2+2\sqrt{12}}{4}=\frac{8+4\sqrt3}{4}=2+\sqrt3.$$

**Étape 2 — Choisir la bonne expression.**
Comme $\frac{\sqrt6+\sqrt2}{2}>0$, on en déduit
$$\sqrt{2+\sqrt3}=\frac{\sqrt6+\sqrt2}{2}.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A élève au carré en donnant $2-\sqrt3$, la proposition B est trop grande (son carré vaut $8+4\sqrt3$), et la proposition D divise deux fois par $2$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt6+\sqrt2}{2}$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $x=\pi$. Alors $\cos x=-1$, donc $\cos^2x=1$ et $\sqrt{\cos^2x}=1$. Or $\cos x=-1$. L'égalité $1=-1$ est fausse.

**Étape 2 — Interpréter.**
Pour tout réel $x$, $\sqrt{\cos^2x}=|\cos x|$, et non $\cos x$. La racine carrée est toujours positive ou nulle, tandis que $\cos x$ peut être négatif sur les intervalles $]\frac{\pi}{2}+2k\pi\,;\,\frac{3\pi}{2}+2k\pi[$.

**Étape 3 — Conclure.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Exprimer $\cos(2x)$ en fonction de $\sin x$.**
On a $\cos(2x)=1-2\sin^2x$. L'équation $\cos(2x)=\sin^2x$ devient
$$1-2\sin^2x=\sin^2x,\qquad\text{soit}\qquad 3\sin^2x=1.$$

**Étape 2 — Résoudre en $\sin x$.**
On obtient $\sin^2x=\frac13$, donc $\sin x=\frac{1}{\sqrt3}$ ou $\sin x=-\frac{1}{\sqrt3}$. Les deux valeurs appartiennent à $]-1\,;\,1[$.

**Étape 3 — Compter les solutions.**
Pour chacune de ces deux valeurs, l'équation $\sin x=a$ possède exactement deux solutions dans $[0\,;\,2\pi[$ : une dans $[0\,;\,\frac{\pi}{2}]$ et une dans $[\frac{\pi}{2}\,;\,\pi]$ pour $a>0$, et deux symétriques pour $a<0$. Il y a donc $2+2=4$ solutions.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'identité $\cos^2x+\sin^2x=1$ est vraie pour tout réel $x$. La formule de duplication $\cos(2x)=1-2\sin^2x$ l'est aussi. A et B sont vraies.

**Étape 2 — Vérifier la proposition C.**
En développant, $(\cos x-\sin x)^2=\cos^2x+\sin^2x-2\sin x\cos x=1-\sin(2x)$. C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $1-\sin^2x=\cos^2x$, donc $\sqrt{1-\sin^2x}=\sqrt{\cos^2x}=|\cos x|$ et non $\cos x$. Par exemple en $x=\pi$, le membre de gauche vaut $1$ et $\cos x$ vaut $-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2x+\sin^2x=1$ », la proposition B : « $\cos(2x)=1-2\sin^2x$ » et la proposition C : « $(\cos x-\sin x)^2=1-\sin(2x)$ ».`,
  ],
  "1re-trigonometrie-p9-s5": [
    r`**Étape 1 — Appliquer la définition.**
Pour tout réel $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$. En prenant $\theta=\frac{\pi}{3}$, on obtient
$$e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=\frac12+i\frac{\sqrt3}{2}.$$

**Étape 2 — Écarter les autres propositions.**
La proposition A échange le cosinus et le sinus. La proposition C donne le conjugué. La proposition D place l'angle dans le deuxième quadrant, ce qui est faux car $\frac{\pi}{3}\in]0\,;\,\frac{\pi}{2}[$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac12+i\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Écrire le nombre complexe sous forme algébrique.**
On a $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}$. Comme $\cos\frac{\pi}{2}=0$ et $\sin\frac{\pi}{2}=1$, on obtient $e^{i\pi/2}=i$.

**Étape 2 — Lire la partie réelle.**
L'écriture algébrique est $0+1\times i$, donc la partie réelle vaut $0$ et la partie imaginaire vaut $1$.

**Étape 3 — Conclure.**
La partie réelle cherchée est $0$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Calculer le module.**
Pour $\theta$ réel, $e^{i\theta}=\cos\theta+i\sin\theta$. Son module au carré vaut
$$\lvert e^{i\theta}\rvert^2=\cos^2\theta+\sin^2\theta=1.$$
Comme un module est positif ou nul, on en déduit $\lvert e^{i\theta}\rvert=1$.

**Étape 2 — Interpréter géométriquement.**
Le point d'affixe $e^{i\theta}$ appartient donc au cercle de centre $O$ et de rayon $1$ : c'est le cercle trigonométrique. Tous les nombres $e^{i\theta}$ sont sur ce cercle.

**Étape 3 — Conclure.**
L'égalité $\lvert e^{i\theta}\rvert=1$ est vraie pour tout réel $\theta$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $e^{i\pi}$.**
On a $e^{i\pi}=\cos\pi+i\sin\pi=-1+0\times i=-1$.

**Étape 2 — Ajouter $1$.**
On obtient $e^{i\pi}+1=-1+1=0$. C'est l'identité d'Euler sous la forme $e^{i\pi}+1=0$, qui relie les nombres $0$, $1$, $\pi$, $e$ et $i$. On peut aussi retenir que $e^{i\pi}$ est de module $1$ et d'argument $\pi$, ce qui correspond au point $(-1\,;\,0)$ du cercle trigonométrique.

**Étape 3 — Conclure.**
La valeur cherchée est $0$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Retrouver la formule de Moivre.**
On a $e^{i\theta}=\cos\theta+i\sin\theta$. En élevant à la puissance $n$ et en utilisant $e^{i\theta}\times e^{i\theta}=e^{i2\theta}$, on obtient
$$(\cos\theta+i\sin\theta)^n=(e^{i\theta})^n=e^{in\theta}=\cos(n\theta)+i\sin(n\theta).$$
C'est la proposition C.

**Étape 2 — Écarter les autres propositions.**
La proposition A met un signe moins devant la partie imaginaire, la proposition B élève $\theta$ à la puissance $n$ au lieu de multiplier l'angle par $n$, et la proposition D fait apparaître un facteur $n$ devant le module, ce qui est faux puisque le module de $e^{i\theta}$ vaut $1$.

**Étape 3 — Conclure.**
La formule correcte est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $(\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta)$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
On a $e^{i\pi/6}=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}$. Donc la partie imaginaire est $\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{6}=\frac12$. La partie imaginaire vaut donc $\frac12=0{,}5$. La partie réelle vaut $\frac{\sqrt3}{2}$. On peut vérifier que $e^{i\pi/6}=\frac{\sqrt3}{2}+\frac{i}{2}$, ce qui est cohérent avec $\cos^2\frac{\pi}{6}+\sin^2\frac{\pi}{6}=1$.

**Étape 3 — Conclure.**
La partie imaginaire cherchée est $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Additionner les arguments.**
La formule $e^{ia}e^{ib}=e^{i(a+b)}$ donne
$$e^{i\pi/4}\times e^{i\pi/4}=e^{i(\pi/4+\pi/4)}=e^{i\pi/2}.$$

**Étape 2 — Calculer $e^{i\pi/2}$.**
On a $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=0+i\times1=i$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B donne $-i$, la proposition C donne $1$. La proposition D affirme que $\frac{\pi}{2}$ correspondrait à un angle plat, ce qui est faux puisque l'angle plat vaut $\pi$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $i$ ».`,
    r`**Étape 1 — Rappeler la formule d'addition des exponentielles.**
Pour tous réels $a$ et $b$, on a $e^{ia}e^{ib}=e^{i(a+b)}$. Le membre de droite de l'énoncé est une somme $e^{ia}+e^{ib}$ et non un produit.

**Étape 2 — Donner un contre-exemple.**
Prenons $a=b=0$. Le membre de gauche vaut $e^{i0}=1$, tandis que le membre de droite vaut $e^{i0}+e^{i0}=1+1=2$. L'égalité $1=2$ est fausse.

**Étape 3 — Conclure.**
L'affirmation est fausse : les exponentielles transforment les sommes d'angles en produits et non en sommes.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser la puissance d'une exponentielle.**
Pour tout réel $\theta$ et tout entier $n$, $(e^{i\theta})^n=e^{in\theta}$. Ici $\theta=\frac{\pi}{6}$ et $n=6$, donc
$$\left(e^{i\pi/6}\right)^6=e^{i\pi}.$$

**Étape 2 — Calculer.**
On sait que $e^{i\pi}=\cos\pi+i\sin\pi=-1$. On peut aussi écrire $e^{i\pi/6}=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}$ et appliquer la formule de Moivre avec $n=6$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier les trois premières propositions.**
On a $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i$ : A est vraie. De même $e^{i\pi}=\cos\pi+i\sin\pi=-1$ : B est vraie. Enfin $e^{i2\pi}=\cos(2\pi)+i\sin(2\pi)=1$ : C est vraie.

**Étape 2 — Écarter la proposition D.**
Pour $\theta=\frac{\pi}{3}$, on a $e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=\frac12+i\frac{\sqrt3}{2}$. La valeur $-\frac12+i\frac{\sqrt3}{2}$ correspond à $e^{i2\pi/3}$, pas à $e^{i\pi/3}$. D est fausse.

**Étape 3 — Conclure.**
Seules les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{i\pi/2}=i$ », la proposition B : « $e^{i\pi}=-1$ » et la proposition C : « $e^{i2\pi}=1$ ».`,
    r`**Étape 1 — Utiliser la formule de Moivre.**
On a $\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}=e^{i\pi/12}$. En élevant à la puissance $4$,
$$\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)^4=e^{i4\pi/12}=e^{i\pi/3}.$$

**Étape 2 — Calculer la partie réelle.**
On a $e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=\frac12+i\frac{\sqrt3}{2}$. Sa partie réelle vaut donc $\frac12=0{,}5$.

**Étape 3 — Conclure.**
La partie réelle cherchée est $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Développer par la formule de Moivre.**
On a $(\cos\theta+i\sin\theta)^3=\cos(3\theta)+i\sin(3\theta)$. En développant le cube,
$$(\cos\theta+i\sin\theta)^3=\cos^3\theta+3i\cos^2\theta\sin\theta-3\cos\theta\sin^2\theta-i\sin^3\theta.$$

**Étape 2 — Identifier les parties réelles.**
La partie réelle vaut $\cos^3\theta-3\cos\theta\sin^2\theta$. En remplaçant $\sin^2\theta$ par $1-\cos^2\theta$,
$$\cos(3\theta)=\cos^3\theta-3\cos\theta+3\cos^3\theta=4\cos^3\theta-3\cos\theta.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne l'opposé, la proposition B ajoute $3\cos\theta$ au lieu de le retrancher, et la proposition C est une expression incomplète. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $4\cos^3\theta-3\cos\theta$ ».`,
    r`**Étape 1 — Utiliser la règle des puissances.**
Pour tout réel $\theta$, on a $e^{i\theta}\times e^{i\theta}=e^{i(\theta+\theta)}=e^{i2\theta}$. Le membre de droite est donc $e^{i2\theta}$.

**Étape 2 — Interpréter.**
Cette égalité traduit la compatibilité entre l'exponentielle complexe et les puissances : $e^{in\theta}=(e^{i\theta})^n$ pour tout entier $n$. Elle est à la base de la formule de Moivre.

**Étape 3 — Conclure.**
L'égalité $e^{i2\theta}=(e^{i\theta})^2$ est vraie pour tout réel $\theta$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
Posons $\omega=e^{i\pi/3}$. La somme étudiée est
$$S=\sum_{k=0}^{5}\omega^k=1+\omega+\omega^2+\omega^3+\omega^4+\omega^5.$$
Comme $\omega\ne1$, on a $S=\frac{1-\omega^6}{1-\omega}$.

**Étape 2 — Calculer $\omega^6$.**
On a $\omega^6=e^{i6\pi/3}=e^{i2\pi}=1$. Le numérateur $1-\omega^6$ est donc nul, et $S=0$.

**Étape 3 — Conclure.**
La partie réelle de $S$ est la somme des parties réelles, elle vaut donc $0$.

> **Conclusion.** La partie réelle cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour tous réels $a$ et $b$, $e^{ia}/e^{ib}=e^{ia}\times e^{-ib}=e^{i(a-b)}$. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
En additionnant $e^{i\theta}=\cos\theta+i\sin\theta$ et $e^{-i\theta}=\cos\theta-i\sin\theta$, on obtient $2\cos\theta$, donc $\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$ : B est vraie. En soustrayant, on obtient $2i\sin\theta$, donc $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $e^{i(\theta+\pi)}=e^{i\theta}e^{i\pi}=-e^{i\theta}$, et non $e^{i\theta}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{i(a-b)}=\frac{e^{ia}}{e^{ib}}$ », la proposition B : « $\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$ » et la proposition C : « $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$ ».`,
    r`**Étape 1 — Considérer le polynôme $U_6$.**
Pour $\theta$ réel avec $\sin\theta\ne0$, posons
$$U_6(t)=\frac{\sin(7\theta)}{\sin\theta},\qquad t=\cos\theta.$$
En développant $\sin(7\theta)$ par la formule de Moivre, on obtient $U_6(t)=64t^6-80t^4+24t^2-1$.

**Étape 2 — Identifier les racines.**
Les zéros de $U_6$ sont les réels $t=\cos\frac{k\pi}{7}$ pour $k=1,\dots,6$, puisque $\sin(7\theta)=0$ avec $\sin\theta\ne0$. En regroupant $k$ et $7-k$, on obtient
$$U_6(t)=64\prod_{k=1}^{3}\left(t^2-\cos^2\frac{k\pi}{7}\right).$$

**Étape 3 — Comparer les termes constants.**
Le terme constant de $U_6$ vaut $-1$. Dans le produit, il vaut $64(-1)^3\left(\cos\frac{\pi}{7}\cos\frac{2\pi}{7}\cos\frac{3\pi}{7}\right)^2$. Ainsi
$$\left(\cos\frac{\pi}{7}\cos\frac{2\pi}{7}\cos\frac{3\pi}{7}\right)^2=\frac1{64}.$$
Les trois cosinus sont positifs, donc leur produit vaut $\frac18=0{,}125$.

> **Conclusion.** On obtient $\boxed{0{,}125}$.`,
    r`**Étape 1 — Utiliser les racines cinquièmes de l'unité.**
Posons $\omega=e^{2i\pi/5}$. La somme des cinq racines cinquièmes de l'unité est nulle :
$$1+\omega+\omega^2+\omega^3+\omega^4=0.$$
Donc $\sum_{k=1}^{4}\omega^k=-1$.

**Étape 2 — Prendre la partie réelle.**
La partie réelle de $\sum_{k=1}^{4}\omega^k$ est $\sum_{k=1}^{4}\cos\frac{2k\pi}{5}$. Celle de $-1$ est $-1$. On a donc
$$\sum_{k=1}^{4}\cos\frac{2k\pi}{5}=-1.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
Les valeurs $0$, $1$ et $-\frac12$ ne correspondent pas à la somme calculée. La proposition D oublie que le terme $k=0$ vaut $1$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $-1$ ».`,
    r`**Étape 1 — Calculer $e^{i\theta}+e^{-i\theta}$.**
On a $e^{i\theta}=\cos\theta+i\sin\theta$ et $e^{-i\theta}=\cos\theta-i\sin\theta$. En additionnant,
$$e^{i\theta}+e^{-i\theta}=2\cos\theta.$$

**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $2i\sin\theta$, qui est au contraire la différence $e^{i\theta}-e^{-i\theta}$. Par exemple pour $\theta=0$, le membre de gauche vaut $2$ et le membre de droite vaut $0$.

**Étape 3 — Conclure.**
L'égalité annoncée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'expression conjuguée du module.**
Pour tout complexe $z$, $\lvert z\rvert^2=z\overline z$. Ici $z=e^{i2\pi/3}-1$, donc $\overline z=e^{-i2\pi/3}-1$. Ainsi
$$\lvert z\rvert^2=(e^{i2\pi/3}-1)(e^{-i2\pi/3}-1)=2-e^{i2\pi/3}-e^{-i2\pi/3}.$$

**Étape 2 — Calculer.**
On sait que $e^{i2\pi/3}+e^{-i2\pi/3}=2\cos\frac{2\pi}{3}=2\times\left(-\frac12\right)=-1$. Donc
$$\lvert z\rvert^2=2-(-1)=3.$$

**Étape 3 — Conclure.**
Le carré du module vaut $3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La définition de l'exponentielle imaginaire est $e^{i\theta}=\cos\theta+i\sin\theta$ : A est vraie. En multipliant, $e^{i\pi/2}\times e^{i\pi/2}=e^{i\pi}=-1$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $\left(e^{i\pi/4}\right)^2=e^{i\pi/2}=i$. Donc $e^{i\pi/4}$ est bien une solution de $z^2=i$. C est vraie. L'autre solution est son opposée $-e^{i\pi/4}$.

**Étape 3 — Écarter la proposition D.**
On a $e^{i\theta}=e^{-i\theta}$ si et seulement si $e^{i\theta}$ est réel, c'est-à-dire $\theta\equiv0$ ou $\pi$ modulo $2\pi$. C'est faux pour tout réel $\theta$ : par exemple en $\theta=\frac{\pi}{2}$, $e^{i\pi/2}=i$ et $e^{-i\pi/2}=-i$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$. », la proposition B : « $e^{i\pi/2}\times e^{i\pi/2}=-1$ » et la proposition C : « $e^{i\pi/4}$ est une solution de l'équation $z^2=i$. ».`,
  ],
  "1re-trigonometrie-p9-s6": [
    r`**Étape 1 — Développer le carré de la somme.**
On sait que $\sin^2x+\cos^2x=1$. En élevant au carré,
$$1=(\sin^2x+\cos^2x)^2=\sin^4x+\cos^4x+2\sin^2x\cos^2x.$$

**Étape 2 — Isoler $\sin^4x+\cos^4x$.**
On obtient
$$\sin^4x+\cos^4x=1-2\sin^2x\cos^2x.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie le terme croisé, la proposition C double ce terme, et la proposition D remplace $\sin^2x\cos^2x$ par $\sin x\cos x$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $1-2\sin^2x\cos^2x$ ».`,
    r`**Étape 1 — Calculer sinus et cosinus.**
Pour $x=\frac{\pi}{4}$, on a $\sin x=\cos x=\frac{\sqrt2}{2}$. Donc
$$\sin^2x=\cos^2x=\frac12,\qquad \sin^4x=\cos^4x=\frac14.$$

**Étape 2 — Additionner.**
On obtient $\sin^4\frac{\pi}{4}+\cos^4\frac{\pi}{4}=\frac14+\frac14=\frac12=0{,}5$. On peut vérifier avec la formule $1-2\sin^2x\cos^2x=1-2\times\frac12\times\frac12=\frac12$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Partir de l'identité de Pythagore.**
Pour tout réel $x$, $\sin^2x+\cos^2x=1$. En élevant au carré,
$$(\sin^2x+\cos^2x)^2=\sin^4x+2\sin^2x\cos^2x+\cos^4x=1.$$

**Étape 2 — Isoler la somme des puissances quatrièmes.**
En retranchant $2\sin^2x\cos^2x$ aux deux membres, on obtient
$$\sin^4x+\cos^4x=1-2\sin^2x\cos^2x.$$

**Étape 3 — Conclure.**
L'identité est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer sinus et cosinus.**
Pour $x=\frac{\pi}{4}$, on a $\sin x=\cos x=\frac{\sqrt2}{2}$, donc $\sin^2x=\cos^2x=\frac12$.

**Étape 2 — Multiplier.**
On obtient
$$\sin^2\frac{\pi}{4}\cos^2\frac{\pi}{4}=\frac12\times\frac12=\frac14=0{,}25.$$
On peut aussi écrire $\sin x\cos x=\frac12\sin(2x)=\frac12\sin\frac{\pi}{2}=\frac12$, puis élever au carré.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}25$.

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Utiliser l'identité $a^3+b^3$.**
Pour tous réels $u$ et $v$, on a
$$u^3+v^3=(u+v)(u^2-uv+v^2).$$
Or $u^2+v^2=(u+v)^2-2uv=1-2uv$. Donc $u^2-uv+v^2=1-3uv$.

**Étape 2 — Remplacer $u+v=1$.**
On obtient $u^3+v^3=1\times(1-3uv)=1-3uv$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B ajoute $3uv$ au lieu de le retrancher, la proposition C oublie le facteur $3$, et la proposition D élève $uv$ au carré au lieu de le laisser au premier degré. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $1-3uv$ ».`,
    r`**Étape 1 — Poser $u=\sin^2x$ et $v=\cos^2x$.**
Pour tout réel $x$, on a $u+v=1$ et $uv=\sin^2x\cos^2x$. De plus,
$$\sin^6x+\cos^6x=u^3+v^3.$$

**Étape 2 — Appliquer l'identité des cubes.**
Comme $u+v=1$, on a $u^3+v^3=(u+v)^3-3uv(u+v)=1-3uv$. Donc
$$\sin^6x+\cos^6x=1-3\sin^2x\cos^2x.$$

**Étape 3 — Évaluer en $x=\frac{\pi}{4}$.**
Alors $\sin^2x=\cos^2x=\frac12$, donc $\sin^2x\cos^2x=\frac14$. On obtient $1-3\times\frac14=1-\frac34=\frac14=0{,}25$.

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Poser $u=\sin^2x$ et $v=\cos^2x$.**
On a $u+v=1$ et $uv=\sin^2x\cos^2x$. Les puissances sixièmes s'écrivent $\sin^6x+\cos^6x=u^3+v^3$.

**Étape 2 — Développer le cube de $u+v$.**
La formule $(u+v)^3=u^3+3u^2v+3uv^2+v^3$ donne
$$1=u^3+v^3+3uv(u+v)=u^3+v^3+3uv.$$
Donc $u^3+v^3=1-3uv$, soit $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne la formule des puissances quatrièmes, la proposition B ajoute le terme croisé, et la proposition D élève $uv$ au cube à tort. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $1-3\sin^2x\cos^2x$ ».`,
    r`**Étape 1 — Utiliser la formule des puissances quatrièmes.**
On sait que $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$. En élevant au carré,
$$(\sin^4x+\cos^4x)^2=\sin^8x+\cos^8x+2\sin^4x\cos^4x.$$

**Étape 2 — Développer le membre de gauche.**
On a
$$(1-2\sin^2x\cos^2x)^2=1-4\sin^2x\cos^2x+4\sin^4x\cos^4x.$$
En retranchant $2\sin^4x\cos^4x$, on obtient $\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$.

**Étape 3 — Conclure.**
L'expression $1-2\sin^2x\cos^2x$ est celle de $\sin^4x+\cos^4x$, pas celle de $\sin^8x+\cos^8x$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $\sin^2x$ et $\cos^2x$.**
Pour $x=\frac{\pi}{6}$, on a $\sin x=\frac12$ et $\cos x=\frac{\sqrt3}{2}$. Donc
$$\sin^2x=\frac14,\qquad \cos^2x=\frac34.$$

**Étape 2 — Calculer les cubes.**
On obtient
$$\sin^6x+\cos^6x=\left(\frac14\right)^3+\left(\frac34\right)^3=\frac1{64}+\frac{27}{64}=\frac{28}{64}=\frac{7}{16}.$$

**Étape 3 — Donner la valeur décimale.**
On a $\frac{7}{16}=0{,}4375$. On vérifie aussi que $1-3\times\frac14\times\frac34=1-\frac{9}{16}=\frac{7}{16}$.

> **Conclusion.** On obtient $\boxed{0{,}4375}$.`,
    r`**Étape 1 — Vérifier les trois premières propositions.**
En élevant $\sin^2x+\cos^2x=1$ au carré, on obtient $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$ : A est vraie. En posant $u=\sin^2x$ et $v=\cos^2x$ avec $u+v=1$, on a $u^3+v^3=(u+v)^3-3uv(u+v)=1-3uv$ : B est vraie. Enfin $(\sin^2x+\cos^2x)^3=1^3=1$ : C est vraie.

**Étape 2 — Écarter la proposition D.**
On a $\sin^4x-\cos^4x=(\sin^2x-\cos^2x)(\sin^2x+\cos^2x)=\sin^2x-\cos^2x$, qui n'est pas constant égal à $1$. Par exemple en $x=0$, cette différence vaut $-1$. D est fausse.

**Étape 3 — Conclure.**
Seules les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$ », la proposition B : « $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$ » et la proposition C : « $(\sin^2x+\cos^2x)^3=1$ ».`,
    r`**Étape 1 — Calculer sinus et cosinus.**
Pour $x=\frac{\pi}{4}$, on a $\sin^2x=\cos^2x=\frac12$. Donc
$$\sin^8x=\left(\frac12\right)^4=\frac1{16},\qquad \cos^8x=\frac1{16}.$$

**Étape 2 — Additionner.**
On obtient $\sin^8\frac{\pi}{4}+\cos^8\frac{\pi}{4}=\frac1{16}+\frac1{16}=\frac18=0{,}125$. On peut vérifier avec la formule $1-4p+2p^2$ pour $p=\frac14$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}125$.

> **Conclusion.** On obtient $\boxed{0{,}125}$.`,
    r`**Étape 1 — Exprimer $\sin^8x+\cos^8x$ avec $u$ et $v$.**
Posons $u=\sin^2x$ et $v=\cos^2x$, de sorte que $u+v=1$ et $uv=p$. Alors $\sin^8x+\cos^8x=u^4+v^4$.

**Étape 2 — Calculer $u^4+v^4$.**
On a $u^2+v^2=(u+v)^2-2uv=1-2p$. Donc
$$u^4+v^4=(u^2+v^2)^2-2u^2v^2=(1-2p)^2-2p^2=1-4p+2p^2.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A est la formule de $u^2+v^2$, la proposition B oublie le terme $2p^2$, et la proposition C est l'expression de $(u+v)^2$ et non de $u^4+v^4$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $1-4p+2p^2$ ».`,
    r`**Étape 1 — Poser $u=\sin^2x$ et $v=\cos^2x$.**
On a $u+v=1$ et $uv=\sin^2x\cos^2x$. Les puissances huitièmes sont $u^4+v^4$.

**Étape 2 — Calculer $u^4+v^4$.**
On sait que $u^2+v^2=1-2uv$. En élevant au carré,
$$u^4+v^4=(u^2+v^2)^2-2u^2v^2=(1-2uv)^2-2u^2v^2.$$
En développant, on obtient $1-4uv+4u^2v^2-2u^2v^2=1-4uv+2u^2v^2$.

**Étape 3 — Revenir à $x$ et conclure.**
En remplaçant $uv$ par $\sin^2x\cos^2x$, on obtient
$$\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x.$$
L'identité est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le carré du produit.**
On donne $\sin x\cos x=\frac12$, donc
$$\sin^2x\cos^2x=\left(\frac12\right)^2=\frac14.$$

**Étape 2 — Utiliser l'identité des puissances quatrièmes.**
On sait que $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$. En remplaçant,
$$\sin^4x+\cos^4x=1-2\times\frac14=1-\frac12=\frac12=0{,}5.$$

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}5$. On peut vérifier que $\sin x\cos x=\frac12$ correspond à $x=\frac{\pi}{4}$ modulo $\pi$, où $\sin^4x+\cos^4x=\frac12$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'identité $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$ a été établie en posant $u=\sin^2x$ et $v=\cos^2x$ : A est vraie. Si $\sin x\cos x=\frac12$, alors $\sin^2x\cos^2x=\frac14$, donc $\sin^6x+\cos^6x=1-3\times\frac14=\frac14$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
En élevant $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$ au carré, on obtient
$$\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x.$$
C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $\sin^4x+\cos^4x=1-\frac12\sin^2(2x)$. Comme $\sin^2(2x)\le1$, cette quantité est supérieure ou égale à $\frac12$, et non inférieure ou égale à $\frac12$. Par exemple en $x=0$, elle vaut $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$ », la proposition B : « Si $\sin x\cos x=\frac12$, alors $\sin^6x+\cos^6x=\frac14$. » et la proposition C : « $\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$ ».`,
    r`**Étape 1 — Calculer $p=\sin^2x\cos^2x$.**
Pour $x=\frac{\pi}{8}$, on a $2x=\frac{\pi}{4}$, donc $\sin(2x)=\frac{\sqrt2}{2}$ et $\sin^2(2x)=\frac12$. Or $\sin^2x\cos^2x=\frac14\sin^2(2x)=\frac14\times\frac12=\frac18$.

**Étape 2 — Appliquer la formule des puissances huitièmes.**
On a $\sin^8x+\cos^8x=1-4p+2p^2$. En remplaçant $p=\frac18$,
$$1-4\times\frac18+2\times\frac1{64}=1-\frac12+\frac1{32}=\frac{17}{32}.$$

**Étape 3 — Donner la valeur décimale.**
On a $\frac{17}{32}=0{,}53125$. La valeur cherchée est donc $0{,}53125$.

> **Conclusion.** On obtient $\boxed{0{,}53125}$.`,
    r`**Étape 1 — Poser $u=\sin^2x$ et $v=\cos^2x$.**
On a $u+v=1$ et $uv=\sin^2x\cos^2x=\left(\frac12\right)^2=\frac14$. De plus, $\sin^{10}x+\cos^{10}x=u^5+v^5$.

**Étape 2 — Calculer les puissances successives.**
On a $u^2+v^2=1-2uv=\frac12$, $u^3+v^3=1-3uv=\frac14$, $u^4+v^4=1-4uv+2u^2v^2=\frac18$. Pour $u^5+v^5$, on utilise $u^5+v^5=(u+v)(u^4+v^4)-uv(u^3+v^3)$ :
$$u^5+v^5=\frac18-\frac14\times\frac14=\frac18-\frac1{16}=\frac1{16}.$$
C'est la proposition C.

**Étape 3 — Vérifier et écarter les autres propositions.**
Pour $x=\frac{\pi}{4}$, on a $u=v=\frac12$, donc $u^5+v^5=2\times\frac1{32}=\frac1{16}$, ce qui confirme le résultat. Les propositions A, B et D donnent des valeurs différentes. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac1{16}$ ».`,
    r`**Étape 1 — Exprimer $\sin^{12}x+\cos^{12}x$.**
Posons $u=\sin^2x$ et $v=\cos^2x$, avec $u+v=1$. Les puissances douzièmes sont $u^6+v^6$.

**Étape 2 — Calculer $u^6+v^6$ avec $p=uv$.**
On a $u^3+v^3=1-3p$. En élevant au carré,
$$u^6+v^6=(u^3+v^3)^2-2u^3v^3=(1-3p)^2-2p^3.$$
Ainsi $\sin^{12}x+\cos^{12}x=1-6p+9p^2-2p^3$, où $p=\sin^2x\cos^2x$. Ce n'est pas l'expression $1-3p$, qui correspond à $\sin^6x+\cos^6x$.

**Étape 3 — Conclure avec un contre-exemple.**
Pour $x=\frac{\pi}{4}$, $p=\frac14$, donc $u^6+v^6=2\times\left(\frac12\right)^6=\frac1{32}$, tandis que $1-3p=\frac14$. L'égalité annoncée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'identité des puissances sixièmes.**
Pour tout réel $x$, on a $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$. En remplaçant la valeur donnée,
$$\frac14=1-3\sin^2x\cos^2x.$$

**Étape 2 — Isoler le produit.**
On en déduit $3\sin^2x\cos^2x=1-\frac14=\frac34$, donc
$$\sin^2x\cos^2x=\frac14.$$
Ainsi $\lvert\sin x\cos x\rvert=\sqrt{\frac14}=\frac12$.

**Étape 3 — Vérifier la cohérence.**
Le produit $\lvert\sin x\cos x\rvert$ est bien compris entre $0$ et $\frac12$, et la valeur $\frac12$ est atteinte pour $x=\frac{\pi}{4}$ modulo $\pi$. La valeur $\frac12$ est donc valide.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
En posant $u=\sin^2x$ et $v=\cos^2x$, on a $u+v=1$ et $u^3+v^3=1-3uv=1-3\sin^2x\cos^2x$ : A est vraie. De même $u^2+v^2=1-2uv=1-2\sin^2x\cos^2x$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
En élevant $u^2+v^2=1-2p$ au carré avec $p=uv$, on obtient $u^4+v^4=1-4p+2p^2$, soit $\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$. C est vraie.

**Étape 3 — Écarter la proposition D.**
Pour $x=0$, on a $\sin^6x+\cos^6x=0+1=1$, qui est strictement supérieur à $\frac14$. L'inégalité $\sin^6x+\cos^6x\le\frac14$ n'est donc pas vraie pour tout réel $x$. En réalité, $\sin^6x+\cos^6x\ge\frac14$, avec égalité en $x=\frac{\pi}{4}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$ », la proposition B : « $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$ » et la proposition C : « $\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$ ».`,
  ],
  "1re-trigonometrie-p10-s0": [
    r`**Étape 1 — Reconnaître l'identité fondamentale.**
Pour tout réel $x$, on sait que $\cos^2 x+\sin^2 x=1$. Ici $x=\frac{\pi}{7}$.

**Étape 2 — Appliquer l'identité.**
On obtient directement $\sin^2\left(\frac{\pi}{7}\right)+\cos^2\left(\frac{\pi}{7}\right)=1$, sans avoir à calculer séparément les deux valeurs.

**Étape 3 — Conclure.**
Le résultat est exact et indépendant de l'angle choisi. Cette égalité traduit le fait que le point $M(x)$ est sur le cercle de rayon $1$ centré à l'origine.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition du cercle trigonométrique.**
Le cercle trigonométrique est le cercle de centre $O$ et de rayon $1$. Pour un réel $x$, le point $M(x)$ est l'intersection du cercle avec la demi-droite issue de $O$ faisant un angle de $x$ radians avec l'axe des abscisses.

**Étape 2 — Lire les coordonnées.**
Par définition, l'abscisse de $M(x)$ est $\cos x$ et son ordonnée est $\sin x$. Ainsi $M(x)=(\cos x\,;\,\sin x)$.

**Étape 3 — Éliminer les distracteurs.**
A inverse abscisse et ordonnée. C et D ne correspondent pas à la définition. La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(\cos x\,;\,\sin x)$ ».`,
    r`**Étape 1 — Utiliser la correspondance $\pi$ rad $=180^\circ$.**
On convertit les degrés en radians avec la formule $x^\circ=\frac{\pi x}{180}$ rad.

**Étape 2 — Calculer pour $x=30$.**
On obtient $30^\circ=\frac{\pi\times 30}{180}=\frac{\pi}{6}$ rad. La conversion est donc exacte.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. On peut vérifier que $\frac{\pi}{6}$ rad représente bien un sixième de demi-tour, soit $30^\circ$, et que $\sin\frac{\pi}{6}=\frac12$.

> **Conclusion.** La réponse est « oui » : $30^\circ=\frac{\pi}{6}$ rad.`,
    r`**Étape 1 — Écrire la relation de conversion.**
On sait que $\pi$ rad $=180^\circ$. Pour convertir des radians en degrés, on multiplie par $\frac{180}{\pi}$.

**Étape 2 — Calculer.**
Pour $x=\frac{\pi}{3}$, on obtient $x=\frac{\pi}{3}\times\frac{180}{\pi}=\frac{180}{3}=60^\circ$.

**Étape 3 — Conclure.**
L'angle de $\frac{\pi}{3}$ rad mesure donc $60^\circ$. Ce résultat est cohérent avec le fait que $\frac{\pi}{3}$ est le tiers de $\pi$ rad, soit le tiers de $180^\circ$.

> **Conclusion.** La mesure cherchée est $\boxed{60}$.`,
    r`**Étape 1 — Tester la périodicité de $\cos$.**
La fonction cosinus est périodique de période $2\pi$ : pour tout réel $x$ et tout entier $k$, $\cos(x+2k\pi)=\cos x$.

**Étape 2 — Éliminer les distracteurs.**
A est fausse car $\cos(x+\pi)=-\cos x$. B est fausse car $\sin(x+2\pi)=\sin x$ et non $-\sin x$. C est fausse car $\cos(x+\frac{\pi}{2})=-\sin x$. D correspond à $k=1$ dans la relation de périodicité.

**Étape 3 — Conclure.**
Seule l'égalité D est vraie pour tout réel $x$. On peut la vérifier pour $x=0$ : $\cos(2\pi)=1=\cos 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos(x+2\pi)=\cos x$ ».`,
    r`**Étape 1 — Rappeler la conversion.**
Pour passer des radians aux degrés, on multiplie par $\frac{180}{\pi}$.

**Étape 2 — Calculer.**
On a $\frac{2\pi}{3}\times\frac{180}{\pi}=\frac{2\times 180}{3}=2\times 60=120^\circ$.

**Étape 3 — Conclure.**
L'angle de $\frac{2\pi}{3}$ rad mesure donc $120^\circ$. On vérifie que c'est le double de $\frac{\pi}{3}$ rad, lui-même égal à $60^\circ$.

> **Conclusion.** La mesure cherchée est $\boxed{120}$.`,
    r`**Étape 1 — Utiliser la périodicité du sinus.**
La fonction sinus est périodique de période $2\pi$ : $\sin(x+2k\pi)=\sin x$ pour tout entier $k$.

**Étape 2 — Écrire $4\pi$ comme $2k\pi$.**
Ici $4\pi=2\times 2\pi$, donc $k=2$. On obtient $\sin(x+4\pi)=\sin(x+2\times 2\pi)=\sin x$.

**Étape 3 — Éliminer les distracteurs.**
B donnerait le sinus de l'angle opposé, et C et D font intervenir le cosinus. A est la seule égalité correcte. On peut tester avec $x=0$ : $\sin(4\pi)=0=\sin 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $\sin x$ ».`,
    r`**Étape 1 — Calculer la somme des carrés.**
Le point proposé a pour coordonnées $X=\cos\frac{2\pi}{3}$ et $Y=\sin\frac{2\pi}{3}$. On sait que pour tout réel $x$, $\cos^2 x+\sin^2 x=1$.

**Étape 2 — Appliquer au point.**
Ici $X^2+Y^2=\cos^2\frac{2\pi}{3}+\sin^2\frac{2\pi}{3}=1$. Le point est donc à la distance $1$ de l'origine.

**Étape 3 — Conclure.**
Il appartient bien au cercle trigonométrique. La réponse est positive. On peut aussi vérifier que $\cos\frac{2\pi}{3}=-\frac12$ et $\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$, dont la somme des carrés vaut $\frac14+\frac34=1$.

> **Conclusion.** La réponse est « oui » : ce point appartient au cercle trigonométrique.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est l'identité fondamentale $\cos^2 x+\sin^2 x=1$ : vraie. B est l'encadrement du cosinus : $-1\le \cos x\le 1$ : vraie. C s'écrit $\sin(x+3\times 2\pi)=\sin x$ par périodicité : vraie.

**Étape 2 — Réfuter D.**
D est fausse : on sait que $\cos(x+\pi)=-\cos x$, et non $\cos x$. Par exemple, pour $x=0$, $\cos\pi=-1$ tandis que $\cos 0=1$.

**Étape 3 — Conclure.**
Les trois affirmations A, B et C sont vraies pour tout réel $x$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2 x+\sin^2 x=1$ », la proposition B : « $-1\le \cos x\le 1$ » et la proposition C : « $\sin(x+6\pi)=\sin x$ ».`,
    r`**Étape 1 — Utiliser la conversion des degrés en radians.**
La formule est $x^\circ=\frac{\pi x}{180}$ rad.

**Étape 2 — Calculer pour $x=150$.**
On obtient $150^\circ=\frac{\pi\times 150}{180}=\frac{15\pi}{18}=\frac{5\pi}{6}$ rad, après simplification par $3$.

**Étape 3 — Éliminer les distracteurs.**
A correspond à $30^\circ$, B à $120^\circ$ et D à $135^\circ$. C est la seule valeur correcte. On vérifie que $\frac{5\pi}{6}$ est bien compris entre $\frac{\pi}{2}$ et $\pi$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{5\pi}{6}$ ».`,
    r`**Étape 1 — Utiliser l'identité fondamentale.**
On a $\cos^2 x+\sin^2 x=1$, donc $\sin^2 x=1-\cos^2 x$. Avec $\cos x=\frac35$, on obtient $\sin^2 x=1-\frac{9}{25}=\frac{16}{25}$.

**Étape 2 — Choisir le signe.**
Comme $x\in\left[0\,;\,\frac{\pi}{2}\right]$, le sinus est positif. Donc $\sin x=\sqrt{\frac{16}{25}}=\frac45$.

**Étape 3 — Conclure.**
La valeur de $\sin x$ est $\frac45=0{,}8$. On peut vérifier que $\left(\frac35\right)^2+\left(\frac45\right)^2=\frac{9+16}{25}=1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}8}$.`,
    r`**Étape 1 — Réduire le cosinus.**
On a $2024\pi=1012\times 2\pi$, donc $\cos(x+2024\pi)=\cos x$ par périodicité de période $2\pi$.

**Étape 2 — Réduire le sinus.**
On a $2025\pi=1012\times 2\pi+\pi$, donc $\sin(x+2025\pi)=\sin(x+\pi)=-\sin x$.

**Étape 3 — Additionner et éliminer.**
Ainsi, l'expression vaut $\cos x-\sin x$. A correspond à une somme, C et D à des signes opposés. B est correcte. On peut tester avec $x=0$ : $\cos(2024\pi)+\sin(2025\pi)=1+0=1=\cos 0-\sin 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos x-\sin x$ ».`,
    r`**Étape 1 — Utiliser l'identité fondamentale.**
Si un tel réel $x$ existait, on aurait $\cos^2 x+\sin^2 x=1$.

**Étape 2 — Calculer la somme des carrés.**
Or $\left(\frac14\right)^2+\left(\frac34\right)^2=\frac{1}{16}+\frac{9}{16}=\frac{10}{16}=\frac58$, et $\frac58\ne 1$.

**Étape 3 — Conclure.**
La condition nécessaire n'est pas vérifiée : un tel réel n'existe pas. La réponse est négative. On peut aussi remarquer que si $\cos x=\frac14$, alors $\sin^2 x=\frac{15}{16}$, donc $\sin x=\pm\frac{\sqrt{15}}{4}$ et non $\frac34$.

> **Conclusion.** La réponse est « non » : aucun réel $x$ ne vérifie simultanément ces deux égalités.`,
    r`**Étape 1 — Vérifier A.**
On a $\sin^2 x=1-\cos^2 x=1-\left(-\frac13\right)^2=1-\frac19=\frac89$ : A est vraie.

**Étape 2 — Vérifier B, C et D.**
B est fausse car le signe de $\sin x$ n'est pas connu : $\sin x=\pm\frac{2\sqrt2}{3}$. C est vraie par périodicité : $\cos(x+2\pi)=\cos x=-\frac13$. D est vraie car $\cos(x+\pi)=-\cos x=\frac13$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin^2 x=\frac{8}{9}$ », la proposition C : « $\cos(x+2\pi)=-\frac{1}{3}$ » et la proposition D : « $\cos(x+\pi)=\frac{1}{3}$ ».`,
    r`**Étape 1 — Utiliser l'identité fondamentale.**
On sait que $\sin^2 x+\cos^2 x=1$, donc $\sin^2 x=1-\cos^2 x$.

**Étape 2 — Calculer.**
Avec $\cos x=\frac14$, on obtient $\cos^2 x=\frac{1}{16}$, donc $\sin^2 x=1-\frac{1}{16}=\frac{15}{16}$.

**Étape 3 — Conclure.**
La valeur de $\sin^2 x$ est $\frac{15}{16}=0{,}9375$. L'hypothèse $x\in[0\,;\,\pi]$ n'est pas nécessaire pour le carré, mais elle garantirait que $\sin x$ est positif.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}9375}$.`,
    r`**Étape 1 — Exprimer $\sin^2 x$.**
On a $\sin^2 x=1-\cos^2 x$. Avec $\cos x=-\frac23$, on obtient $\sin^2 x=1-\frac49=\frac59$.

**Étape 2 — Multiplier par $9$.**
Ainsi $9\sin^2 x=9\times\frac59=5$. L'hypothèse $\sin x<0$ précise le signe de $\sin x$ mais ne change pas son carré.

**Étape 3 — Conclure.**
La valeur demandée est $5$. On peut vérifier que $\sin x=-\frac{\sqrt5}{3}$, donc $9\sin^2 x=9\times\frac59=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Réduire chaque terme.**
On a $\cos(x+6\pi)=\cos x$ et $\cos(x+8\pi)=\cos x$ car $6\pi$ et $8\pi$ sont des multiples de $2\pi$. De plus, $\sin(x+3\pi)=\sin(x+2\pi+\pi)=-\sin x$ et $\sin(x+5\pi)=\sin(x+4\pi+\pi)=-\sin x$.

**Étape 2 — Additionner.**
Donc $N=\cos x+\cos x-\sin x-\sin x=2\cos x-2\sin x$.

**Étape 3 — Éliminer les distracteurs.**
A est faux en général, B et C ont des signes incorrects. D correspond au calcul. Pour $x=0$, on obtient $N=2=\cos 6\pi+\cos 8\pi+\sin 3\pi+\sin 5\pi$.

> **Conclusion.** La bonne réponse est la proposition D : « $2\cos x-2\sin x$ ».`,
    r`**Étape 1 — Utiliser l'identité fondamentale.**
Si $\cos x=\frac{\sqrt2}{2}$, alors $\sin^2 x=1-\cos^2 x=1-\frac12=\frac12$.

**Étape 2 — Étudier le signe.**
On en déduit $\sin x=\frac{\sqrt2}{2}$ ou $\sin x=-\frac{\sqrt2}{2}$. Le seul cosinus ne permet pas de choisir entre ces deux valeurs.

**Étape 3 — Conclure.**
Par exemple, pour $x=\frac{\pi}{4}$, $\sin x=\frac{\sqrt2}{2}$ ; mais pour $x=-\frac{\pi}{4}$, $\cos x=\frac{\sqrt2}{2}$ et $\sin x=-\frac{\sqrt2}{2}$. L'affirmation est donc fausse en général.

> **Conclusion.** La réponse est « non » : $\cos x=\frac{\sqrt2}{2}$ ne force pas $\sin x=\frac{\sqrt2}{2}$.`,
    r`**Étape 1 — Vérifier B, C et D.**
B est vraie car le sinus est toujours compris entre $-1$ et $1$, et $\sin(x+8\pi)=\sin x$. C est l'identité fondamentale appliquée à $x+5\pi$ : vraie. D est la formule des angles supplémentaires : $\sin(x+\pi)=-\sin x$ : vraie.

**Étape 2 — Réfuter A.**
A est fausse car si $\cos x=\frac12$, alors $\sin x=\pm\frac{\sqrt3}{2}$ selon la position de $x$. Par exemple, avec $x=-\frac{\pi}{3}$, $\cos x=\frac12$ mais $\sin x=-\frac{\sqrt3}{2}$.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $-1\le \sin(x+8\pi)\le 1$ », la proposition C : « $\cos^2(x+5\pi)+\sin^2(x+5\pi)=1$ » et la proposition D : « $\sin(x+\pi)=-\sin x$ ».`,
    r`**Étape 1 — Identifier les angles possibles.**
Dans $[0\,;\,\pi]$, l'équation $\sin x=\frac{\sqrt3}{2}$ admet deux solutions : $x=\frac{\pi}{3}$ et $x=\frac{2\pi}{3}$.

**Étape 2 — Utiliser le signe du cosinus.**
On a $\cos\frac{\pi}{3}=\frac12>0$ et $\cos\frac{2\pi}{3}=-\frac12<0$. L'hypothèse $\cos x<0$ impose donc $x=\frac{2\pi}{3}$.

**Étape 3 — Convertir en degrés.**
On a $x=\frac{2\pi}{3}$ rad, soit $\frac{2\times 180}{3}=120^\circ$. La mesure demandée est donc $120$.

> **Conclusion.** La mesure de l'angle est $\boxed{120}$.`,
  ],
  "1re-trigonometrie-p10-s1": [
    r`**Étape 1 — Remplacer par les valeurs remarquables.**
On sait que $\cos\frac{\pi}{3}=\frac12$ et $\sin\frac{\pi}{6}=\frac12$.

**Étape 2 — Additionner.**
Donc $\cos\frac{\pi}{3}+\sin\frac{\pi}{6}=\frac12+\frac12=1$.

**Étape 3 — Vérifier la cohérence.**
Les deux angles sont complémentaires puisque $\frac{\pi}{3}+\frac{\pi}{6}=\frac{\pi}{2}$ : le cosinus de l'un est bien le sinus de l'autre. Le résultat $1$ est donc exact.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître un angle remarquable.**
L'angle $\frac{\pi}{4}$ correspond à $45^\circ$. Son cosinus et son sinus sont égaux.

**Étape 2 — Donner la valeur.**
On a $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, valeur comprise entre $0$ et $1$, proche de $0{,}707$.

**Étape 3 — Éliminer les distracteurs.**
A correspond à $\frac{\pi}{3}$, B à $\frac{\pi}{6}$ et D à $0$. C est la valeur correcte. On vérifie que $\left(\frac{\sqrt2}{2}\right)^2=\frac12$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt2}{2}$ ».`,
    r`**Étape 1 — Situer l'angle.**
L'angle $\frac{\pi}{3}$ correspond à $60^\circ$, un angle remarquable du formulaire.

**Étape 2 — Lire la valeur du sinus.**
Le formulaire donne $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$, valeur environ égale à $0{,}866$.

**Étape 3 — Conclure.**
L'égalité proposée est donc vraie. On peut vérifier la cohérence avec $\cos\frac{\pi}{3}=\frac12$, car $\left(\frac12\right)^2+\left(\frac{\sqrt3}{2}\right)^2=\frac14+\frac34=1$.

> **Conclusion.** La réponse est « oui » : $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$.`,
    r`**Étape 1 — Remplacer chaque terme.**
On sait que $\tan\frac{\pi}{4}=1$ et que $\cos\pi=-1$.

**Étape 2 — Additionner.**
Ainsi $\tan\frac{\pi}{4}+\cos\pi=1+(-1)=0$.

**Étape 3 — Conclure.**
La valeur de l'expression est $0$. On peut vérifier que $\tan\frac{\pi}{4}=\frac{\sin(\pi/4)}{\cos(\pi/4)}=1$ et que $\cos\pi$ est bien l'abscisse de $(-1\,;\,0)$ sur le cercle trigonométrique.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Situer $\frac{3\pi}{2}$.**
L'angle $\frac{3\pi}{2}$ rad correspond à $270^\circ$, soit le point situé en bas du cercle trigonométrique.

**Étape 2 — Lire l'ordonnée.**
En ce point, l'abscisse vaut $0$ et l'ordonnée vaut $-1$. Donc $\cos\frac{3\pi}{2}=0$ et $\sin\frac{3\pi}{2}=-1$.

**Étape 3 — Éliminer les distracteurs.**
B est la valeur en $\frac{\pi}{2}$, C celle en $0$ ou $\pi$, D n'est pas une valeur remarquable du sinus en cet angle. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-1$ ».`,
    r`**Étape 1 — Remplacer les tangentes.**
On a $\tan\frac{\pi}{3}=\sqrt3$ et $\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$.

**Étape 2 — Multiplier.**
Donc $\tan\frac{\pi}{3}\times\tan\frac{\pi}{6}=\sqrt3\times\frac{\sqrt3}{3}=\frac{3}{3}=1$.

**Étape 3 — Conclure.**
Le produit vaut $1$. On peut aussi le vérifier avec les sinus et cosinus : $\frac{\sqrt3/2}{1/2}\times\frac{1/2}{\sqrt3/2}=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Remplacer chaque terme.**
On sait que $\sin\frac{\pi}{6}=\frac12$ et que $\cos\frac{\pi}{2}=0$.

**Étape 2 — Additionner.**
On obtient $\sin\frac{\pi}{6}+\cos\frac{\pi}{2}=\frac12+0=\frac12$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne correspondent pas à cette somme. D donne bien $\frac12$. On peut vérifier que $\cos\frac{\pi}{2}=0$ est l'abscisse du point $(0\,;\,1)$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac12$ ».`,
    r`**Étape 1 — Situer l'angle.**
L'angle $\frac{3\pi}{2}$ correspond à $270^\circ$, c'est-à-dire au point $(0\,;\,-1)$ du cercle trigonométrique.

**Étape 2 — Lire l'abscisse.**
Le cosinus est l'abscisse de ce point, donc $\cos\frac{3\pi}{2}=0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. On peut vérifier que $\sin\frac{3\pi}{2}=-1$ et que $0^2+(-1)^2=1$.

> **Conclusion.** La réponse est « oui » : $\cos\frac{3\pi}{2}=0$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ : vraie. B : $\sin\frac{\pi}{6}=\frac12$ : vraie. C : $\cos\frac{\pi}{3}=\frac12$ : vraie, car $\frac{\pi}{3}$ et $\frac{\pi}{6}$ sont complémentaires.

**Étape 2 — Réfuter D.**
D est fausse : $\cos\pi=-1$ et non $-\frac12$. La valeur $-\frac12$ est celle de $\cos\frac{2\pi}{3}$ ou de $\cos\frac{4\pi}{3}$.

**Étape 3 — Conclure.**
Les égalités A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ », la proposition B : « $\sin\frac{\pi}{6}=\frac12$ » et la proposition C : « $\cos\frac{\pi}{3}=\frac12$ ».`,
    r`**Étape 1 — Utiliser la définition de la tangente.**
On a $\tan\frac{\pi}{6}=\frac{\sin(\pi/6)}{\cos(\pi/6)}$.

**Étape 2 — Calculer.**
Donc $\tan\frac{\pi}{6}=\frac{1/2}{\sqrt3/2}=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}$, après multiplication du numérateur et du dénominateur par $\sqrt3$.

**Étape 3 — Éliminer les distracteurs.**
A est la tangente de $\frac{\pi}{3}$, C celle de $\frac{\pi}{4}$, D est le sinus de $\frac{\pi}{6}$. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sqrt3}{3}$ ».`,
    r`**Étape 1 — Remplacer les valeurs.**
On a $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$ et $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$. Leur somme vaut donc $\sqrt2$.

**Étape 2 — Élever au carré.**
On obtient $\left(\sqrt2\right)^2=2$. On peut aussi développer : $\sin^2\frac{\pi}{4}+\cos^2\frac{\pi}{4}+2\sin\frac{\pi}{4}\cos\frac{\pi}{4}=1+2\times\frac12=2$.

**Étape 3 — Conclure.**
La valeur de l'expression est $2$. Les deux méthodes donnent le même résultat.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Remplacer chaque sinus.**
On a $\sin\frac{\pi}{6}=\frac12$, $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$ et $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$.

**Étape 2 — Additionner.**
La somme vaut $\frac12+\frac{\sqrt2}{2}+\frac{\sqrt3}{2}=\frac{1+\sqrt2+\sqrt3}{2}$.

**Étape 3 — Éliminer les distracteurs.**
A omet $\sqrt3$, B omet $\sqrt2$, D omet $1$. C est la seule expression complète. Numériquement, la somme vaut environ $1{,}93$, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1+\sqrt2+\sqrt3}{2}$ ».`,
    r`**Étape 1 — Calculer la somme.**
On a $\sin\frac{\pi}{3}+\cos\frac{\pi}{3}=\frac{\sqrt3}{2}+\frac12=\frac{\sqrt3+1}{2}$.

**Étape 2 — Comparer à $1$.**
Comme $\sqrt3\approx 1{,}732$, on a $\frac{\sqrt3+1}{2}\approx\frac{2{,}732}{2}=1{,}366>1$.

**Étape 3 — Conclure.**
La somme est bien supérieure à $1$. La réponse est positive. On peut aussi remarquer que $\frac{\sqrt3+1}{2}>1$ équivaut à $\sqrt3>1$, ce qui est vrai.

> **Conclusion.** La réponse est « oui » : $\sin\frac{\pi}{3}+\cos\frac{\pi}{3}>1$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $\tan\frac{\pi}{3}=\sqrt3$ : vraie. C : $\sin\frac{\pi}{2}=1$ : vraie. D : $\cos\pi=-1$ : vraie, c'est l'abscisse du point $(-1\,;\,0)$.

**Étape 2 — Réfuter B.**
B est fausse : au point $(0\,;\,-1)$ associé à $\frac{3\pi}{2}$, le cosinus vaut $0$ et non $-1$. La valeur $-1$ est celle du cosinus en $\pi$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan\frac{\pi}{3}=\sqrt3$ », la proposition C : « $\sin\frac{\pi}{2}=1$ » et la proposition D : « $\cos\pi=-1$ ».`,
    r`**Étape 1 — Remplacer les valeurs.**
On a $\tan\frac{\pi}{3}=\sqrt3$ et $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$.

**Étape 2 — Multiplier.**
Donc $\tan\frac{\pi}{3}\times\cos\frac{\pi}{6}=\sqrt3\times\frac{\sqrt3}{2}=\frac{3}{2}=1{,}5$.

**Étape 3 — Conclure.**
La valeur de l'expression est $1{,}5$. On peut vérifier que $\sqrt3\approx 1{,}732$ et $\frac{\sqrt3}{2}\approx 0{,}866$, dont le produit vaut environ $1{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Calculer la première parenthèse.**
On a $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, donc leur somme vaut $\sqrt3$ et son carré vaut $3$.

**Étape 2 — Calculer la seconde parenthèse.**
On a $\cos\frac{\pi}{3}=\frac12$ et $\sin\frac{\pi}{6}=\frac12$, donc leur somme vaut $1$ et son carré vaut $1$.

**Étape 3 — Soustraire et conclure.**
La différence vaut $3-1=2$. Le résultat est donc exact et indépendant de toute approximation.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer les carrés.**
Pour $x=\frac{\pi}{3}$, on a $\cos^2 x=\frac14$ et $\sin^2 x=\frac34$.

**Étape 2 — Remplacer dans l'expression.**
On obtient $2\times\frac14+3\times\frac34=\frac12+\frac94=\frac24+\frac94=\frac{11}{4}$.

**Étape 3 — Éliminer les distracteurs.**
B, C et D ne correspondent pas à ce calcul. A est correcte. On peut vérifier que $\frac{11}{4}=2{,}75$ est compris entre $2$ et $3$, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{11}{4}$ ».`,
    r`**Étape 1 — Comparer les deux fonctions sur l'intervalle.**
Pour $x\in\left[0\,;\,\frac{\pi}{4}\right]$, on a $\cos x\ge\frac{\sqrt2}{2}$ et $\sin x\le\frac{\sqrt2}{2}$.

**Étape 2 — Conclure à l'inégalité.**
Il vient donc $\cos x\ge\frac{\sqrt2}{2}\ge\sin x$, soit $\cos x\ge\sin x$. L'égalité n'a lieu qu'en $x=\frac{\pi}{4}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $x=0$, $\cos 0=1$ et $\sin 0=0$ : l'inégalité est bien vérifiée. La réponse est positive.

> **Conclusion.** La réponse est « oui » : pour $x\in\left[0\,;\,\frac{\pi}{4}\right]$, $\cos x\ge\sin x$.`,
    r`**Étape 1 — Vérifier B, C et D.**
B : $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ : vraie. C : $\tan\frac{\pi}{4}=1$ : vraie. D : $\cos\frac{\pi}{2}=0$ : vraie, c'est l'abscisse de $(0\,;\,1)$.

**Étape 2 — Réfuter A.**
A est fausse : $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$ et non $\frac{\sqrt3}{2}$. La valeur $\frac{\sqrt3}{2}$ est celle de $\cos\frac{\pi}{6}$.

**Étape 3 — Conclure.**
Les égalités B, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\sin\frac{\pi}{3}=\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ », la proposition C : « $\tan\frac{\pi}{4}=1$ » et la proposition D : « $\cos\frac{\pi}{2}=0$ ».`,
    r`**Étape 1 — Identifier le côté opposé.**
Dans un triangle rectangle, le côté opposé à un angle aigu est donné par $\text{opposé}=\text{hypoténuse}\times\sin(\text{angle})$.

**Étape 2 — Calculer.**
Ici l'hypoténuse vaut $8$ et l'angle vaut $\frac{\pi}{6}$, donc le côté opposé mesure $8\sin\frac{\pi}{6}=8\times\frac12=4$.

**Étape 3 — Conclure.**
La longueur cherchée est $4$. On peut vérifier que le côté adjacent mesurerait $8\cos\frac{\pi}{6}=4\sqrt3$, et que $4^2+(4\sqrt3)^2=16+48=64=8^2$.

> **Conclusion.** La longueur du côté opposé est $\boxed{4}$.`,
  ],
  "1re-trigonometrie-p10-s2": [
    r`**Étape 1 — Utiliser la parité du cosinus.**
Pour tout réel $x$, $\cos(-x)=\cos x$. Ici $x=\frac{\pi}{3}$, donc $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}$.

**Étape 2 — Remplacer par la valeur remarquable.**
On sait que $\cos\frac{\pi}{3}=\frac12=0{,}5$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}5$. On peut vérifier sur le cercle trigonométrique que les points associés à $\frac{\pi}{3}$ et à $-\frac{\pi}{3}$ ont la même abscisse.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Rappeler la parité du sinus.**
La fonction sinus est impaire, ce qui signifie que pour tout réel $x$, $\sin(-x)=-\sin x$.

**Étape 2 — Identifier la bonne formule.**
Cette relation correspond exactement à la proposition D. Les propositions A, B et C ne traduisent pas la parité du sinus.

**Étape 3 — Vérifier sur un exemple.**
Pour $x=\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1$ et $-\sin\frac{\pi}{2}=-1$. L'égalité est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition D : « $-\sin x$ ».`,
    r`**Étape 1 — Appliquer la formule des angles supplémentaires.**
Pour tout réel $x$, le point associé à $\pi-x$ est le symétrique du point associé à $x$ par rapport à l'axe des ordonnées.

**Étape 2 — Lire les coordonnées.**
L'abscisse change de signe et l'ordonnée reste la même : $\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$.

**Étape 3 — Conclure.**
L'égalité demandée est vraie. La réponse est positive. On peut vérifier avec $x=0$ : $\cos\pi=-1=-\cos 0$.

> **Conclusion.** La réponse est « oui » : $\cos(\pi-x)=-\cos x$ pour tout réel $x$.`,
    r`**Étape 1 — Utiliser la formule de $\cos(\pi+x)$.**
Pour tout réel $x$, on a $\cos(\pi+x)=-\cos x$.

**Étape 2 — Calculer pour $x=\frac{\pi}{3}$.**
On obtient $\cos\left(\pi+\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}=-\frac12=-0{,}5$.

**Étape 3 — Conclure.**
La valeur cherchée est $-0{,}5$. On peut vérifier que $\pi+\frac{\pi}{3}=\frac{4\pi}{3}$ et que le point associé à $\frac{4\pi}{3}$ a pour abscisse $-\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Appliquer la formule des angles complémentaires.**
On sait que $\cos\left(\frac{\pi}{2}+x\right)=-\sin x$ pour tout réel $x$.

**Étape 2 — Identifier la proposition.**
La proposition B donne exactement $-\sin x$. A donnerait $\sin x$, C et D font intervenir le cosinus.

**Étape 3 — Vérifier sur un exemple.**
Pour $x=0$, $\cos\frac{\pi}{2}=0$ et $-\sin 0=0$. L'égalité est cohérente. Pour $x=\frac{\pi}{2}$, $\cos\pi=-1$ et $-\sin\frac{\pi}{2}=-1$.

> **Conclusion.** La bonne réponse est la proposition B : « $-\sin x$ ».`,
    r`**Étape 1 — Utiliser la formule de $\cos\left(\frac{\pi}{2}+x\right)$.**
On a $\cos\left(\frac{\pi}{2}+x\right)=-\sin x$.

**Étape 2 — Calculer pour $x=\frac{\pi}{6}$.**
On obtient $\cos\left(\frac{\pi}{2}+\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}=-\frac12=-0{,}5$.

**Étape 3 — Conclure.**
La valeur cherchée est $-0{,}5$. On peut vérifier que l'angle vaut $\frac{2\pi}{3}$ et que $\cos\frac{2\pi}{3}=-\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Appliquer la périodicité puis les angles associés.**
On a $\sin(2\pi-x)=\sin(-x)$ car $2\pi$ est une période du sinus. Puis $\sin(-x)=-\sin x$ par imparité.

**Étape 2 — Identifier la proposition.**
On obtient donc $\sin(2\pi-x)=-\sin x$, ce qui correspond à la proposition C.

**Étape 3 — Vérifier sur un exemple.**
Pour $x=\frac{\pi}{2}$, $\sin\left(2\pi-\frac{\pi}{2}\right)=\sin\frac{3\pi}{2}=-1$ et $-\sin\frac{\pi}{2}=-1$. L'égalité est vérifiée.

> **Conclusion.** La bonne réponse est la proposition C : « $-\sin x$ ».`,
    r`**Étape 1 — Appliquer la formule des angles complémentaires.**
Pour tout réel $x$, on a $\cos\left(\frac{\pi}{2}-x\right)=\sin x$.

**Étape 2 — Vérifier la cohérence.**
Sur le cercle trigonométrique, les angles $\frac{\pi}{2}-x$ et $x$ sont complémentaires : l'abscisse de l'un est l'ordonnée de l'autre.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Pour $x=\frac{\pi}{6}$, on obtient $\cos\frac{\pi}{3}=\frac12=\sin\frac{\pi}{6}$.

> **Conclusion.** La réponse est « oui » : $\cos\left(\frac{\pi}{2}-x\right)=\sin x$ pour tout réel $x$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la formule de $\sin(\pi+x)$ : vraie. B est la formule de $\cos(\pi-x)$ : vraie. D est la parité du cosinus : vraie.

**Étape 2 — Réfuter C.**
C est fausse : on sait que $\sin(\pi-x)=\sin x$ et non $-\sin x$. La valeur $-\sin x$ correspond à $\sin(\pi+x)$ ou à $\sin(-x)$.

**Étape 3 — Conclure.**
Les égalités A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin(\pi+x)=-\sin x$ », la proposition B : « $\cos(\pi-x)=-\cos x$ » et la proposition D : « $\cos(-x)=\cos x$ ».`,
    r`**Étape 1 — Appliquer la formule de $\cos(\pi+x)$.**
Pour tout réel $x$, le point associé à $\pi+x$ est le symétrique du point associé à $x$ par rapport à l'origine.

**Étape 2 — Lire les coordonnées.**
Les deux coordonnées changent de signe : $\cos(\pi+x)=-\cos x$ et $\sin(\pi+x)=-\sin x$.

**Étape 3 — Identifier la proposition.**
La proposition A est donc correcte. B, C et D ne correspondent pas à cette formule. Pour $x=0$, $\cos\pi=-1=-\cos 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $-\cos x$ ».`,
    r`**Étape 1 — Exprimer chaque terme.**
On a $\sin(\pi-x)=\sin x$ et $\sin(\pi+x)=-\sin x$.

**Étape 2 — Additionner.**
Donc $\sin(\pi-x)+\sin(\pi+x)=\sin x-\sin x=0$, quelle que soit la valeur de $\sin x$.

**Étape 3 — Conclure.**
Avec $\sin x=\frac13$, on obtient bien $\sin(\pi-x)=\frac13$ et $\sin(\pi+x)=-\frac13$, donc $\frac13-\frac13=0$. La valeur demandée est $0$, indépendamment de la valeur exacte de $x$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Exprimer chaque terme.**
On a $\cos(\pi-x)=-\cos x$ et $\cos(\pi+x)=-\cos x$.

**Étape 2 — Additionner.**
Donc $\cos(\pi-x)+\cos(\pi+x)=-\cos x-\cos x=-2\cos x$.

**Étape 3 — Éliminer les distracteurs.**
A serait nul, B correspondrait à $\cos(\pi-x)-\cos(\pi+x)$, C ferait intervenir le sinus et D correspond au calcul. Pour $x=0$, la somme vaut $\cos\pi+\cos\pi=-2=-2\cos 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $-2\cos x$ ».`,
    r`**Étape 1 — Réécrire l'équation.**
On a $\sin(\pi-x)=\sin x$ et $\sin(\pi+x)=-\sin x$. L'équation devient donc $\sin x=-\sin x$.

**Étape 2 — Résoudre.**
Elle équivaut à $2\sin x=0$, c'est-à-dire $\sin x=0$. Ses solutions sont les réels $x=k\pi$ avec $k\in\mathbb{Z}$.

**Étape 3 — Conclure.**
Il existe donc bien des réels $x$ convenant, par exemple $x=0$ ou $x=\pi$. La réponse est positive. Pour $x=\pi$, les deux membres valent $0$.

> **Conclusion.** La réponse est « oui » : les réels $x=k\pi$ vérifient l'égalité.`,
    r`**Étape 1 — Exprimer A et C.**
A : $\cos(-x)=\cos x=\frac14$ : vraie. C : $\cos(\pi-x)=-\cos x=-\frac14$ : vraie.

**Étape 2 — Exprimer B et D.**
B : $\sin\left(\frac{\pi}{2}-x\right)=\cos x=\frac14$ et non $-\frac14$ : fausse. D : $\sin\left(\frac{\pi}{2}+x\right)=\cos x=\frac14$ : vraie.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(-x)=\frac14$ », la proposition C : « $\cos(\pi-x)=-\frac14$ » et la proposition D : « $\sin\left(\frac{\pi}{2}+x\right)=\frac14$ ».`,
    r`**Étape 1 — Exprimer les trois termes.**
On a $\cos(\pi-x)=-\cos x$, $\cos(\pi+x)=-\cos x$ et $\cos(-x)=\cos x$.

**Étape 2 — Remplacer dans l'expression.**
Celle-ci devient $-\cos x-\cos x+2\cos x=0$, quelles que soient les valeurs de $\cos x$.

**Étape 3 — Conclure.**
Avec $\cos x=\frac25$, on obtient $-\frac25-\frac25+\frac45=0$. La valeur demandée est donc $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Exprimer chaque terme.**
On a $\sin(\pi-x)=\sin x$, $\cos\left(\frac{\pi}{2}-x\right)=\sin x$ et $\sin(\pi+x)=-\sin x$.

**Étape 2 — Simplifier la somme.**
Donc la somme vaut $\sin x+\sin x-\sin x=\sin x$.

**Étape 3 — Conclure.**
Avec $\sin x=\frac35=0{,}6$, la valeur cherchée est $0{,}6$. L'hypothèse $x\in\left[0\,;\,\frac{\pi}{2}\right]$ est compatible avec $\sin x>0$ et ne modifie pas le calcul.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}6}$.`,
    r`**Étape 1 — Exprimer chaque terme.**
On a $\sin\left(\frac{\pi}{2}-x\right)=\cos x$ et $\cos(\pi+x)=-\cos x$.

**Étape 2 — Additionner.**
La somme vaut donc $\cos x-\cos x=0$ pour tout réel $x$.

**Étape 3 — Éliminer les distracteurs.**
A, C et D ne donnent pas $0$ en général. B est correcte. Pour $x=0$, on obtient $\sin\frac{\pi}{2}+\cos\pi=1-1=0$. Pour $x=\frac{\pi}{2}$, on obtient $\sin 0+\cos\frac{3\pi}{2}=0+0=0$.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Utiliser la formule de $\cos(\pi-x)$.**
On a $\cos(\pi-x)=-\cos x$. L'hypothèse donne donc $-\cos x=\frac13$.

**Étape 2 — Résoudre.**
En multipliant par $-1$, on obtient $\cos x=-\frac13$. L'égalité demandée est donc vérifiée.

**Étape 3 — Conclure.**
La réponse est positive. On peut vérifier la cohérence : $\frac13$ est bien l'opposé de $-\frac13$, et $\cos(\pi-x)$ est compris entre $-1$ et $1$.

> **Conclusion.** La réponse est « oui » : $\cos(\pi-x)=\frac13$ entraîne $\cos x=-\frac13$.`,
    r`**Étape 1 — Vérifier B, C et D.**
B : $\sin(\pi-x)=\sin x=\frac{\sqrt3}{2}$ : vraie. C : $\sin\left(\frac{\pi}{2}-x\right)=\cos x=\frac12$ : vraie. D : $\cos(\pi+x)=-\cos x=-\frac12$ : vraie.

**Étape 2 — Réfuter A.**
A : $\sin(-x)=-\sin x=-\frac{\sqrt3}{2}$ et non $\frac{\sqrt3}{2}$ : fausse. Le signe opposé vient de l'imparité du sinus.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\sin(\pi-x)=\frac{\sqrt3}{2}$ », la proposition C : « $\sin\left(\frac{\pi}{2}-x\right)=\frac12$ » et la proposition D : « $\cos(\pi+x)=-\frac12$ ».`,
    r`**Étape 1 — Exprimer le premier facteur.**
On a $\cos\left(\frac{\pi}{2}+x\right)=-\sin x$. Avec $\sin x=-\frac45$, ce facteur vaut $-\left(-\frac45\right)=\frac45$.

**Étape 2 — Exprimer le second facteur.**
On a $\sin(\pi-x)=\sin x=-\frac45$.

**Étape 3 — Multiplier et conclure.**
Le produit vaut $\frac45\times\left(-\frac45\right)=-\frac{16}{25}=-0{,}64$. La valeur demandée est donc $-0{,}64$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}64}$.`,
  ],
  "1re-trigonometrie-p10-s3": [
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
L'équation $\cos x=0$ équivaut à $x=\frac{\pi}{2}+k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner les solutions dans $[0\,;\,2\pi[$.**
Pour $k=0$, on obtient $x=\frac{\pi}{2}$. Pour $k=1$, on obtient $x=\frac{3\pi}{2}$. Pour $k=2$, $x=\frac{5\pi}{2}$ est hors de l'intervalle, et pour $k<0$ les valeurs sont négatives.

**Étape 3 — Conclure.**
Il y a donc exactement deux solutions. On peut les lire sur le cercle trigonométrique : les points $(0\,;\,1)$ et $(0\,;\,-1)$ sont les seuls d'abscisse nulle.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Interpréter sur le cercle trigonométrique.**
Deux angles ont le même cosinus lorsque leurs points associés ont la même abscisse. Ils sont alors symétriques par rapport à l'axe des abscisses.

**Étape 2 — Écrire les deux familles de solutions.**
Si $x$ est solution, alors $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, avec $k\in\mathbb{Z}$. La période $2\pi$ est indispensable pour le cosinus.

**Étape 3 — Éliminer les distracteurs.**
B et D utilisent la période $\pi$, qui est celle de la tangente, pas du cosinus. C est la formule du sinus. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Remplacer $x$ par $0$.**
On calcule $\sin 0$, qui vaut $0$ d'après les valeurs remarquables.

**Étape 2 — Vérifier l'égalité.**
On a bien $\sin 0=0$, donc $x=0$ satisfait l'équation $\sin x=0$.

**Étape 3 — Conclure.**
La réponse est positive. Plus généralement, les solutions de $\sin x=0$ sont les réels $x=k\pi$ avec $k\in\mathbb{Z}$, ce qui inclut $x=0$ pour $k=0$.

> **Conclusion.** La réponse est « oui » : $x=0$ est solution de $\sin x=0$.`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
L'équation $\sin x=0$ équivaut à $x=k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,2\pi[$.**
Pour $k=0$, on obtient $x=0$. Pour $k=1$, on obtient $x=\pi$. Pour $k=2$, $x=2\pi$ est exclu car la borne de droite est ouverte. Pour $k<0$, les valeurs sont négatives.

**Étape 3 — Conclure.**
Il y a donc exactement deux solutions, $0$ et $\pi$. Ce sont les points $(1\,;\,0)$ et $(-1\,;\,0)$ du cercle trigonométrique.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la période de la tangente.**
La fonction tangente est périodique de période $\pi$ : $\tan(x+\pi)=\tan x$.

**Étape 2 — Écrire l'équivalence.**
L'équation $\tan x=\tan\alpha$ est donc vérifiée si et seulement si $x=\alpha+k\pi$, avec $k\in\mathbb{Z}$.

**Étape 3 — Éliminer les distracteurs.**
A utilise $2\pi$, ce qui oublie une famille de solutions. B est fausse à cause du signe. D est la formule du cosinus. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\alpha+k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
On a $\cos x=\cos\frac{\pi}{4}$ si et seulement si $x=\frac{\pi}{4}+2k\pi$ ou $x=-\frac{\pi}{4}+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,2\pi[$.**
La première famille donne $x=\frac{\pi}{4}$ pour $k=0$. La seconde donne $x=-\frac{\pi}{4}+2\pi=\frac{7\pi}{4}$ pour $k=1$. Les autres valeurs sont hors de l'intervalle.

**Étape 3 — Conclure.**
Il y a donc deux solutions : $\frac{\pi}{4}$ et $\frac{7\pi}{4}$. Le nombre de solutions est $2$.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Interpréter l'équation.**
Deux angles ont le même sinus lorsque leurs points associés ont la même ordonnée. Ils sont alors symétriques par rapport à l'axe des ordonnées.

**Étape 2 — Écrire les deux familles.**
L'équation $\sin x=\sin\alpha$ équivaut à $x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 3 — Éliminer les distracteurs.**
A est la formule du cosinus. C utilise la période $\pi$ et D oublie la première famille. B est correcte. On vérifie avec $\alpha=\frac{\pi}{6}$ : les solutions sont $\frac{\pi}{6}$ et $\frac{5\pi}{6}$ modulo $2\pi$.

> **Conclusion.** La bonne réponse est la proposition B : « $x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Remplacer $x$ par $\frac{\pi}{2}$.**
On sait que $\cos\frac{\pi}{2}=0$, car le point associé à $\frac{\pi}{2}$ est $(0\,;\,1)$.

**Étape 2 — Vérifier l'égalité.**
On a bien $\cos\frac{\pi}{2}=0$, donc $x=\frac{\pi}{2}$ est solution de l'équation $\cos x=0$.

**Étape 3 — Conclure.**
La réponse est positive. Cela correspond à la famille $x=\frac{\pi}{2}+k\pi$ pour $k=0$.

> **Conclusion.** La réponse est « oui » : $x=\frac{\pi}{2}$ est solution de $\cos x=0$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la traduction de $\cos x=0$ sur le cercle : $x=\frac{\pi}{2}+k\pi$ : vraie. B est la traduction de $\sin x=0$ : $x=k\pi$ : vraie. C est la formule de la tangente : $x=\frac{\pi}{3}+k\pi$ : vraie.

**Étape 2 — Réfuter D.**
D est fausse : pour le cosinus, il faut $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$. La famille $x=\alpha+k\pi$ ne convient pas en général.

**Étape 3 — Conclure.**
Les équivalences A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x=0\iff x=\frac{\pi}{2}+k\pi$ », la proposition B : « $\sin x=0\iff x=k\pi$ » et la proposition C : « $\tan x=\tan\frac{\pi}{3}\iff x=\frac{\pi}{3}+k\pi$ ».`,
    r`**Étape 1 — Tester A, B et C.**
A : $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}\ne\frac12$. B : $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}\ne\frac12$. C : $\sin\frac{\pi}{2}=1\ne\frac12$.

**Étape 2 — Tester D.**
D : $\sin\frac{5\pi}{6}=\sin\left(\pi-\frac{\pi}{6}\right)=\sin\frac{\pi}{6}=\frac12$. Donc $\frac{5\pi}{6}$ est solution.

**Étape 3 — Conclure.**
La seule proposition correcte est D. L'autre solution de référence dans $[0\,;\,2\pi[$ est $\frac{\pi}{6}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{5\pi}{6}$ ».`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
L'équation $\sin x=\frac12=\sin\frac{\pi}{6}$ équivaut à $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,3\pi[$.**
Première famille : $k=0$ donne $\frac{\pi}{6}$, $k=1$ donne $\frac{13\pi}{6}$, $k=2$ donne $\frac{25\pi}{6}>3\pi$. Seconde famille : $k=0$ donne $\frac{5\pi}{6}$, $k=1$ donne $\frac{17\pi}{6}$, $k=2$ donne $\frac{29\pi}{6}>3\pi$.

**Étape 3 — Conclure.**
Les solutions sont $\frac{\pi}{6}$, $\frac{5\pi}{6}$, $\frac{13\pi}{6}$ et $\frac{17\pi}{6}$ : il y en a quatre.

> **Conclusion.** Le nombre de solutions est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer la formule du cosinus.**
L'équation $\cos x=\cos\frac{2\pi}{3}$ donne $x=\frac{2\pi}{3}+2k\pi$ ou $x=-\frac{2\pi}{3}+2k\pi$, $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,2\pi[$.**
La première famille donne $x=\frac{2\pi}{3}$ pour $k=0$. La seconde donne $x=-\frac{2\pi}{3}+2\pi=\frac{4\pi}{3}$ pour $k=1$.

**Étape 3 — Éliminer les distracteurs.**
A oublie une solution, B donnerait $\frac{5\pi}{3}$ à tort, D ne correspond pas à $\cos\frac{2\pi}{3}$. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\left\{\frac{2\pi}{3}\,;\,\frac{4\pi}{3}\right\}$ ».`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
On a $\sin x=\frac{\sqrt2}{2}=\sin\frac{\pi}{4}$. Donc $x=\frac{\pi}{4}+2k\pi$ ou $x=\pi-\frac{\pi}{4}+2k\pi=\frac{3\pi}{4}+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,2\pi[$.**
Dans la première famille, seule $k=0$ donne $x=\frac{\pi}{4}$ dans l'intervalle. Dans la seconde, seule $k=0$ donne $x=\frac{3\pi}{4}$.

**Étape 3 — Conclure.**
Il y a exactement deux solutions, $\frac{\pi}{4}$ et $\frac{3\pi}{4}$. La réponse est positive. On peut vérifier que $\sin\frac{\pi}{4}=\sin\frac{3\pi}{4}=\frac{\sqrt2}{2}$.

> **Conclusion.** La réponse est « oui » : l'équation possède exactement deux solutions dans $[0\,;\,2\pi[$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la famille de solutions de $\cos x=0$ : vraie. B est la famille de solutions de $\sin x=0$ : vraie. D est la formule de $\sin x=\sin\frac{\pi}{6}$ : les solutions sont $\frac{\pi}{6}+2k\pi$ et $\frac{5\pi}{6}+2k\pi$ : vraie.

**Étape 2 — Réfuter C.**
C est fausse : les solutions de $\tan x=1$ sont $x=\frac{\pi}{4}+k\pi$, et non $\frac{\pi}{4}+2k\pi$. La période de la tangente est $\pi$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'équation $\cos x=0$ a pour solutions $x=\frac{\pi}{2}+k\pi$ », la proposition B : « l'équation $\sin x=0$ a pour solutions $x=k\pi$ » et la proposition D : « l'équation $\sin x=\sin\frac{\pi}{6}$ a pour solutions $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$ ».`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
On a $\tan x=1=\tan\frac{\pi}{4}$, donc $x=\frac{\pi}{4}+k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,2\pi[$.**
Pour $k=0$, $x=\frac{\pi}{4}$. Pour $k=1$, $x=\frac{\pi}{4}+\pi=\frac{5\pi}{4}$. Pour $k=2$, $x=\frac{9\pi}{4}>2\pi$, et pour $k<0$ les valeurs sont négatives.

**Étape 3 — Conclure.**
Il y a exactement deux solutions dans l'intervalle : $\frac{\pi}{4}$ et $\frac{5\pi}{4}$. Le nombre demandé est donc $2$.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Poser $X=2x$.**
L'équation devient $\cos X=\frac12=\cos\frac{\pi}{3}$. Donc $X=\frac{\pi}{3}+2k\pi$ ou $X=-\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$.

**Étape 2 — Revenir à $x$.**
On obtient $x=\frac{\pi}{6}+k\pi$ ou $x=-\frac{\pi}{6}+k\pi$, toujours avec $k\in\mathbb{Z}$.

**Étape 3 — Sélectionner dans $[0\,;\,2\pi[$.**
Première famille : $\frac{\pi}{6}$ et $\frac{7\pi}{6}$ pour $k=0,1$. Seconde famille : $\frac{5\pi}{6}$ et $\frac{11\pi}{6}$ pour $k=1,2$. Cela fait quatre solutions.

> **Conclusion.** Le nombre de solutions est $\boxed{4}$.`,
    r`**Étape 1 — Résoudre l'équation.**
On a $\sin(2x)=0$ si et seulement si $2x=k\pi$, donc $x=\frac{k\pi}{2}$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,\pi]$.**
Pour $k=0$, $x=0$. Pour $k=1$, $x=\frac{\pi}{2}$. Pour $k=2$, $x=\pi$. Pour $k=3$, $x=\frac{3\pi}{2}>\pi$, et pour $k<0$, $x<0$.

**Étape 3 — Éliminer les distracteurs.**
L'ensemble est donc $\left\{0\,;\,\frac{\pi}{2}\,;\,\pi\right\}$. B oublie $\frac{\pi}{2}$, C oublie $0$ et $\pi$, D ajoute des valeurs qui ne sont pas solutions. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\left\{0\,;\,\frac{\pi}{2}\,;\,\pi\right\}$ ».`,
    r`**Étape 1 — Utiliser l'encadrement du cosinus.**
Pour tout réel $x$, on sait que $-1\le \cos x\le 1$.

**Étape 2 — Comparer $2$ à $1$.**
Or $2>1$, donc l'équation $\cos x=2$ ne peut pas être vérifiée.

**Étape 3 — Conclure.**
Aucun réel $x$ n'est solution. La réponse est négative. On peut aussi observer que la fonction cosinus ne prend que des valeurs dans $[-1\,;\,1]$.

> **Conclusion.** La réponse est « non » : l'équation $\cos x=2$ n'admet aucune solution réelle.`,
    r`**Étape 1 — Vérifier B, C et D.**
B : $\cos x=\frac12$ donne $x=\frac{\pi}{3}$ ou $x=\frac{5\pi}{3}$ dans $[0\,;\,2\pi[$ : exactement deux solutions, vraie. C : $\tan x=0\iff x=k\pi$ : vraie. D : $\sin\frac{3\pi}{2}=-1$ : vraie.

**Étape 2 — Réfuter A.**
A est fausse : $\sin x=\frac12$ possède deux solutions dans $[0\,;\,2\pi[$, à savoir $\frac{\pi}{6}$ et $\frac{5\pi}{6}$. L'équation a donc bien des solutions.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « l'équation $\cos x=\frac12$ a exactement deux solutions dans $[0\,;\,2\pi[$ », la proposition C : « l'équation $\tan x=0$ a pour solutions $x=k\pi$, $k\in\mathbb{Z}$ » et la proposition D : « l'équation $\sin x=-1$ a pour solution $x=\frac{3\pi}{2}$ dans $[0\,;\,2\pi[$ ».`,
    r`**Étape 1 — Poser $X=2x$.**
On résout $\sin X=\frac{\sqrt3}{2}=\sin\frac{\pi}{3}$. Donc $X=\frac{\pi}{3}+2k\pi$ ou $X=\pi-\frac{\pi}{3}+2k\pi=\frac{2\pi}{3}+2k\pi$, $k\in\mathbb{Z}$.

**Étape 2 — Revenir à $x$.**
On obtient $x=\frac{\pi}{6}+k\pi$ ou $x=\frac{\pi}{3}+k\pi$, avec $k\in\mathbb{Z}$.

**Étape 3 — Sélectionner dans $[0\,;\,2\pi[$.**
Première famille : $\frac{\pi}{6}$ et $\frac{7\pi}{6}$ pour $k=0,1$. Seconde famille : $\frac{\pi}{3}$ et $\frac{4\pi}{3}$ pour $k=0,1$. Les valeurs suivantes dépassent $2\pi$. Il y a donc quatre solutions.

> **Conclusion.** Le nombre de solutions est $\boxed{4}$.`,
  ],
  "1re-trigonometrie-p10-s4": [
    r`**Étape 1 — Reconnaître la formule d'addition.**
L'expression $\cos\frac{\pi}{3}\cos\frac{\pi}{6}-\sin\frac{\pi}{3}\sin\frac{\pi}{6}$ est de la forme $\cos a\cos b-\sin a\sin b$, qui vaut $\cos(a+b)$.

**Étape 2 — Simplifier l'angle.**
Ici $a=\frac{\pi}{3}$ et $b=\frac{\pi}{6}$, donc $a+b=\frac{\pi}{3}+\frac{\pi}{6}=\frac{\pi}{2}$. L'expression vaut donc $\cos\frac{\pi}{2}=0$.

**Étape 3 — Conclure.**
La valeur cherchée est $0$. On peut vérifier directement : $\frac12\times\frac{\sqrt3}{2}-\frac{\sqrt3}{2}\times\frac12=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la formule d'addition du cosinus.**
Pour tous réels $a$ et $b$, on a $\cos(a+b)=\cos a\cos b-\sin a\sin b$.

**Étape 2 — Identifier la proposition.**
Cette expression correspond à la proposition B. A correspond à $\cos(a-b)$, C à $\sin(a+b)$ et D n'est pas une formule d'addition correcte.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=b=0$, $\cos 0=1$ et $\cos 0\cos 0-\sin 0\sin 0=1$. La formule est cohérente.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos a\cos b-\sin a\sin b$ ».`,
    r`**Étape 1 — Énoncer la formule du sinus.**
Pour tous réels $a$ et $b$, on a $\sin(a+b)=\sin a\cos b+\cos a\sin b$.

**Étape 2 — Vérifier la cohérence.**
Cette formule s'obtient en remplaçant $b$ par $-b$ dans $\sin(a-b)$ ou en utilisant le cercle trigonométrique. Les deux termes ont le même signe $+$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Pour $a=b=\frac{\pi}{6}$, on obtient $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $\frac12\times\frac{\sqrt3}{2}+\frac{\sqrt3}{2}\times\frac12=\frac{\sqrt3}{2}$.

> **Conclusion.** La réponse est « oui » : $\sin(a+b)=\sin a\cos b+\cos a\sin b$.`,
    r`**Étape 1 — Reconnaître $\sin(a+b)$.**
L'expression est $\sin a\cos b+\cos a\sin b$ avec $a=\frac{\pi}{6}$ et $b=\frac{\pi}{3}$. Elle vaut donc $\sin(a+b)$.

**Étape 2 — Calculer l'angle.**
On a $a+b=\frac{\pi}{6}+\frac{\pi}{3}=\frac{\pi}{2}$, donc l'expression vaut $\sin\frac{\pi}{2}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut vérifier directement : $\frac12\times\frac12+\frac{\sqrt3}{2}\times\frac{\sqrt3}{2}=\frac14+\frac34=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la formule de $\cos(a-b)$.**
Pour tous réels $a$ et $b$, on a $\cos(a-b)=\cos a\cos b+\sin a\sin b$.

**Étape 2 — Identifier la proposition.**
La proposition D correspond exactement à cette formule. A est $\cos(a+b)$, B est $\sin(a-b)$ et C est $\sin(a+b)$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=b=0$, $\cos 0=1$ et $\cos 0\cos 0+\sin 0\sin 0=1$. La formule est donc cohérente.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos a\cos b+\sin a\sin b$ ».`,
    r`**Étape 1 — Appliquer la formule de la tangente.**
On a $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.

**Étape 2 — Remplacer par les valeurs.**
Avec $\tan a=2$ et $\tan b=3$, on obtient $\frac{2+3}{1-2\times 3}=\frac{5}{1-6}=\frac{5}{-5}=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$. Le dénominateur est non nul, donc la formule s'applique bien. On peut vérifier que $1-\tan a\tan b=1-6=-5\ne 0$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la formule de $\sin(a-b)$.**
Pour tous réels $a$ et $b$, on a $\sin(a-b)=\sin a\cos b-\cos a\sin b$.

**Étape 2 — Identifier la proposition.**
La proposition C correspond à cette formule. A est $\sin(a+b)$, B est l'opposé de $\sin(a-b)$ et D n'est pas une formule d'addition.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=\frac{\pi}{2}$ et $b=0$, $\sin\frac{\pi}{2}=1$ et $\sin\frac{\pi}{2}\cos 0-\cos\frac{\pi}{2}\sin 0=1\times 1-0=1$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin a\cos b-\cos a\sin b$ ».`,
    r`**Étape 1 — Énoncer la formule.**
Pour tous réels $a$ et $b$, on a $\cos(a-b)=\cos a\cos b+\sin a\sin b$.

**Étape 2 — Vérifier le signe.**
La différence des angles conduit à une somme de deux produits dans le cosinus, contrairement à $\cos(a+b)$ où l'on soustrait.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Pour $a=\frac{\pi}{6}$ et $b=\frac{\pi}{6}$, on obtient $\cos 0=1$ et $\frac34+\frac14=1$.

> **Conclusion.** La réponse est « oui » : $\cos(a-b)=\cos a\cos b+\sin a\sin b$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la formule de $\cos(a+b)$ : vraie. B est la formule de $\sin(a+b)$ : vraie. C est la formule de $\tan(a-b)$ : vraie, avec la condition de définition sous-entendue.

**Étape 2 — Réfuter D.**
D est fausse : pour $\cos(a-b)$, il faut un signe $+$ entre les deux produits : $\cos(a-b)=\cos a\cos b+\sin a\sin b$. Le signe $-$ correspond à $\cos(a+b)$.

**Étape 3 — Conclure.**
Les formules A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(a+b)=\cos a\cos b-\sin a\sin b$ », la proposition B : « $\sin(a+b)=\sin a\cos b+\cos a\sin b$ » et la proposition C : « $\tan(a-b)=\frac{\tan a-\tan b}{1+\tan a\tan b}$ ».`,
    r`**Étape 1 — Simplifier l'angle.**
On a $\frac{\pi}{3}+\frac{\pi}{6}=\frac{2\pi}{6}+\frac{\pi}{6}=\frac{3\pi}{6}=\frac{\pi}{2}$.

**Étape 2 — Calculer le sinus.**
Donc $\sin\left(\frac{\pi}{3}+\frac{\pi}{6}\right)=\sin\frac{\pi}{2}=1$.

**Étape 3 — Éliminer les distracteurs.**
B correspond à $\sin\frac{\pi}{3}$, C à $\sin\frac{\pi}{6}$, D à $\sin 0$. A est correcte. On peut aussi développer l'expression avec la formule d'addition.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Appliquer la formule d'addition.**
On a $\sin(a+b)=\sin a\cos b+\cos a\sin b$.

**Étape 2 — Remplacer par les valeurs.**
On obtient $\sin(a+b)=\frac45\times\frac45+\frac35\times\frac35=\frac{16}{25}+\frac{9}{25}=\frac{25}{25}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. Cela signifie que $a+b=\frac{\pi}{2}$ modulo $2\pi$, ce qui est cohérent avec les valeurs choisies : $a$ et $b$ sont des angles complémentaires.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule $\cos(a+b)$.**
On a $\cos\left(\frac{\pi}{3}+x\right)=\cos\frac{\pi}{3}\cos x-\sin\frac{\pi}{3}\sin x$.

**Étape 2 — Remplacer les valeurs remarquables.**
Comme $\cos\frac{\pi}{3}=\frac12$ et $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$, on obtient $\frac12\cos x-\frac{\sqrt3}{2}\sin x$.

**Étape 3 — Éliminer les distracteurs.**
A a un signe $+$ incorrect, C et D échangent les coefficients. B est correcte. Pour $x=0$, on retrouve $\cos\frac{\pi}{3}=\frac12$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac12\cos x-\frac{\sqrt3}{2}\sin x$ ».`,
    r`**Étape 1 — Rappeler la formule de la tangente.**
Pour tous réels $a$ et $b$ tels que les expressions soient définies, on a $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.

**Étape 2 — Vérifier la condition.**
L'énoncé suppose $1-\tan a\tan b\ne 0$, ce qui assure que le quotient est défini.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. On peut la retrouver en écrivant $\tan(a+b)=\frac{\sin(a+b)}{\cos(a+b)}$ et en divisant numérateur et dénominateur par $\cos a\cos b$.

> **Conclusion.** La réponse est « oui » : $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $\frac{\pi}{4}+\frac{\pi}{4}=\frac{\pi}{2}$ et $\cos\frac{\pi}{2}=0$ : vraie. C : $\frac{\pi}{6}-\frac{\pi}{6}=0$ et $\cos 0=1$ : vraie. D : $\frac{\pi}{6}+\frac{\pi}{3}=\frac{\pi}{2}$ et $\sin\frac{\pi}{2}=1$ : vraie.

**Étape 2 — Réfuter B.**
B : $\frac{\pi}{4}-\frac{\pi}{4}=0$, donc $\sin 0=0$ et non $\frac{\sqrt2}{2}$. B est fausse.

**Étape 3 — Conclure.**
Les égalités A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\left(\frac{\pi}{4}+\frac{\pi}{4}\right)=0$ », la proposition C : « $\cos\left(\frac{\pi}{6}-\frac{\pi}{6}\right)=1$ » et la proposition D : « $\sin\left(\frac{\pi}{6}+\frac{\pi}{3}\right)=1$ ».`,
    r`**Étape 1 — Appliquer la formule de la tangente.**
On a $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.

**Étape 2 — Calculer numérateur et dénominateur.**
Le numérateur vaut $\frac12+\frac13=\frac56$. Le dénominateur vaut $1-\frac12\times\frac13=1-\frac16=\frac56$.

**Étape 3 — Conclure.**
Le quotient vaut donc $\frac{5/6}{5/6}=1$. La valeur cherchée est $1$. On vérifie que le dénominateur $1-\tan a\tan b=\frac56$ est bien non nul, ce qui légitime l'application de la formule.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule de $\cos(a-b)$.**
On a $\cos(a-b)=\cos a\cos b+\sin a\sin b$.

**Étape 2 — Remplacer par les valeurs.**
On obtient $\cos(a-b)=\frac35\times\frac45+\frac45\times\frac35=\frac{12}{25}+\frac{12}{25}=\frac{24}{25}$.

**Étape 3 — Conclure.**
La valeur exacte est $\frac{24}{25}=0{,}96$. On peut vérifier que $0{,}96$ est compris entre $-1$ et $1$, ce qui est cohérent avec un cosinus.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}96}$.`,
    r`**Étape 1 — Appliquer la formule $\sin(a+b)$.**
On a $\sin\left(x+\frac{\pi}{6}\right)=\sin x\cos\frac{\pi}{6}+\cos x\sin\frac{\pi}{6}$.

**Étape 2 — Remplacer les valeurs remarquables.**
Comme $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ et $\sin\frac{\pi}{6}=\frac12$, on obtient $\frac{\sqrt3}{2}\sin x+\frac12\cos x$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne correspondent pas à cette expression, notamment par les signes ou les coefficients. D est correcte. Pour $x=0$, on retrouve $\sin\frac{\pi}{6}=\frac12$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\sqrt3}{2}\sin x+\frac12\cos x$ ».`,
    r`**Étape 1 — Choisir des angles adaptés.**
Prenons $a=\frac{\pi}{3}$ et $b=-\frac{\pi}{3}$. Alors $a+b=0$ et $\cos(a+b)=\cos 0=1$.

**Étape 2 — Calculer le membre de droite.**
On a $\cos a+\cos b=\cos\frac{\pi}{3}+\cos\left(-\frac{\pi}{3}\right)=\frac12+\frac12=1$.

**Étape 3 — Conclure.**
Les deux membres sont égaux à $1$ pour ce choix de $a$ et $b$. Il existe donc bien des réels vérifiant l'égalité. La réponse est positive.

> **Conclusion.** La réponse est « oui » : par exemple $a=\frac{\pi}{3}$ et $b=-\frac{\pi}{3}$ conviennent.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la formule de $\tan(a+b)$ : vraie. B est la formule de $\cos(a-b)$ : vraie. D est la formule de $\sin(a+b)$ : vraie.

**Étape 2 — Réfuter C.**
C est fausse : pour $\sin(a-b)$, on a $\sin(a-b)=\sin a\cos b-\cos a\sin b$, avec un signe $-$ devant le second terme. Le signe $+$ correspond à $\sin(a+b)$.

**Étape 3 — Conclure.**
Les formules A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$ », la proposition B : « $\cos(a-b)=\cos a\cos b+\sin a\sin b$ » et la proposition D : « $\sin(a+b)=\sin a\cos b+\cos a\sin b$ ».`,
    r`**Étape 1 — Calculer $\tan a$.**
Comme $\cos a=\frac35$ et $\sin a=\frac45$, on a $\tan a=\frac{\sin a}{\cos a}=\frac{4/5}{3/5}=\frac43$.

**Étape 2 — Appliquer la formule de la tangente.**
On obtient $\tan(a+b)=\frac{\frac43+\frac{5}{12}}{1-\frac43\times\frac{5}{12}}$. Le numérateur vaut $\frac{16}{12}+\frac{5}{12}=\frac{21}{12}=\frac74$. Le dénominateur vaut $1-\frac{20}{36}=1-\frac59=\frac49$.

**Étape 3 — Conclure.**
Le quotient vaut $\frac74\times\frac94=\frac{63}{16}=3{,}9375$. La valeur cherchée est donc $3{,}9375$.

> **Conclusion.** La valeur cherchée est $\boxed{3{,}9375}$.`,
  ],
  "1re-trigonometrie-p10-s5": [
    r`**Étape 1 — Choisir la bonne formule de duplication.**
On connaît $\cos a$. On utilise donc $\cos 2a=2\cos^2 a-1$, qui ne fait intervenir que le cosinus.

**Étape 2 — Calculer.**
Avec $\cos a=\frac12$, on obtient $\cos 2a=2\times\left(\frac12\right)^2-1=2\times\frac14-1=\frac12-1=-\frac12$.

**Étape 3 — Conclure.**
La valeur cherchée est $-\frac12=-0{,}5$. On peut vérifier que si $a=\frac{\pi}{3}$, alors $2a=\frac{2\pi}{3}$ et $\cos\frac{2\pi}{3}=-\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Rappeler la formule du sinus double.**
Pour tout réel $a$, on a $\sin 2a=2\sin a\cos a$, obtenue à partir de $\sin(a+a)$.

**Étape 2 — Identifier la proposition.**
Cette expression correspond à la proposition C. A est $-\cos 2a$, B oublie le facteur $\cos a$ et D est $\cos 2a$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=\frac{\pi}{6}$, $\sin 2a=\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $2\sin\frac{\pi}{6}\cos\frac{\pi}{6}=2\times\frac12\times\frac{\sqrt3}{2}=\frac{\sqrt3}{2}$.

> **Conclusion.** La bonne réponse est la proposition C : « $2\sin a\cos a$ ».`,
    r`**Étape 1 — Énoncer la formule de duplication du cosinus.**
Pour tout réel $a$, on a $\cos 2a=\cos^2 a-\sin^2 a$.

**Étape 2 — Utiliser l'identité fondamentale.**
Comme $\sin^2 a=1-\cos^2 a$, on obtient $\cos 2a=\cos^2 a-(1-\cos^2 a)=2\cos^2 a-1$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. On peut vérifier pour $a=0$ : $\cos 0=1$ et $2\cos^2 0-1=2-1=1$.

> **Conclusion.** La réponse est « oui » : $\cos 2a=2\cos^2 a-1$ pour tout réel $a$.`,
    r`**Étape 1 — Appliquer la formule du sinus double.**
On a $\sin 2a=2\sin a\cos a$.

**Étape 2 — Remplacer par les valeurs.**
Avec $\sin a=\frac{\sqrt2}{2}$ et $\cos a=\frac{\sqrt2}{2}$, on obtient $\sin 2a=2\times\frac{\sqrt2}{2}\times\frac{\sqrt2}{2}=2\times\frac{2}{4}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. Cela correspond à $a=\frac{\pi}{4}$, pour lequel $2a=\frac{\pi}{2}$ et $\sin\frac{\pi}{2}=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Partir de la formule de duplication.**
On sait que $\cos 2a=2\cos^2 a-1$.

**Étape 2 — Isoler $\cos^2 a$.**
En ajoutant $1$ puis en divisant par $2$, on obtient $2\cos^2 a=1+\cos 2a$, puis $\cos^2 a=\frac{1+\cos 2a}{2}$.

**Étape 3 — Éliminer les distracteurs.**
B est la formule de $\sin^2 a$, C est incorrecte par le facteur $2$ et D utilise $\cos a$ au lieu de $\cos 2a$. A est correcte. Pour $a=0$, on obtient bien $1=\frac{1+1}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1+\cos 2a}{2}$ ».`,
    r`**Étape 1 — Choisir la formule adaptée.**
On connaît $\sin a$. On utilise donc $\cos 2a=1-2\sin^2 a$.

**Étape 2 — Calculer.**
Avec $\sin a=\frac12$, on obtient $\cos 2a=1-2\times\left(\frac12\right)^2=1-2\times\frac14=1-\frac12=\frac12$.

**Étape 3 — Conclure.**
La valeur cherchée est $\frac12=0{,}5$. On peut vérifier que si $a=\frac{\pi}{6}$, alors $2a=\frac{\pi}{3}$ et $\cos\frac{\pi}{3}=\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Partir de la formule de duplication.**
On sait que $\cos 2a=1-2\sin^2 a$.

**Étape 2 — Isoler $\sin^2 a$.**
On obtient $2\sin^2 a=1-\cos 2a$, donc $\sin^2 a=\frac{1-\cos 2a}{2}$.

**Étape 3 — Éliminer les distracteurs.**
A est la formule de $\cos^2 a$, C est l'opposé de la bonne expression et D utilise $\cos a$ au lieu de $\cos 2a$. B est correcte. Pour $a=0$, on obtient $0=\frac{1-1}{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1-\cos 2a}{2}$ ».`,
    r`**Étape 1 — Exprimer la tangente.**
Pour $\cos x\ne 0$, on a $\tan x=\frac{\sin x}{\cos x}$, donc $\tan^2 x=\frac{\sin^2 x}{\cos^2 x}$.

**Étape 2 — Ajouter $1$.**
On obtient $1+\tan^2 x=1+\frac{\sin^2 x}{\cos^2 x}=\frac{\cos^2 x+\sin^2 x}{\cos^2 x}$.

**Étape 3 — Conclure.**
Comme $\cos^2 x+\sin^2 x=1$, on trouve $1+\tan^2 x=\frac{1}{\cos^2 x}$. L'égalité proposée est vraie. La réponse est positive. Pour $x=0$, les deux membres valent $1$.

> **Conclusion.** La réponse est « oui » : $1+\tan^2 x=\frac{1}{\cos^2 x}$ lorsque $\cos x\ne 0$.`,
    r`**Étape 1 — Vérifier A.**
A est fausse : on sait que $\sin 2a=2\sin a\cos a$, et non $2\sin^2 a$. Pour $a=\frac{\pi}{4}$, $\sin 2a=1$ alors que $2\sin^2 a=1$ seulement dans ce cas particulier ; pour $a=\frac{\pi}{6}$, $2\sin^2 a=\frac12$ et $\sin 2a=\frac{\sqrt3}{2}$.

**Étape 2 — Vérifier B, C et D.**
B et C sont les formules de linéarisation : vraies. D est l'identité $1+\tan^2 x=\frac{1}{\cos^2 x}$ : vraie pour $\cos x\ne 0$.

**Étape 3 — Conclure.**
Les formules B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\cos^2 a=\frac{1+\cos 2a}{2}$ », la proposition C : « $\sin^2 a=\frac{1-\cos 2a}{2}$ » et la proposition D : « $1+\tan^2 x=\frac{1}{\cos^2 x}$ ».`,
    r`**Étape 1 — Reconnaître le sinus double.**
L'expression $2\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ est de la forme $2\sin a\cos a$ avec $a=\frac{\pi}{12}$. Elle vaut donc $\sin 2a=\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{6}=\frac12$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne correspondent pas à cette valeur. D est correcte. On peut vérifier que $\frac{\pi}{12}$ est un angle aigu et que le résultat est bien compris entre $0$ et $1$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac12$ ».`,
    r`**Étape 1 — Reconnaître $\cos 2a$.**
L'expression $2\cos^2\frac{\pi}{6}-1$ est de la forme $2\cos^2 a-1$ avec $a=\frac{\pi}{6}$. Elle vaut donc $\cos 2a=\cos\frac{\pi}{3}$.

**Étape 2 — Calculer.**
On sait que $\cos\frac{\pi}{3}=\frac12$.

**Étape 3 — Conclure.**
La valeur cherchée est $\frac12=0{,}5$. On peut vérifier directement : $2\times\left(\frac{\sqrt3}{2}\right)^2-1=2\times\frac34-1=\frac32-1=\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Se souvenir de la formule produit-somme.**
Pour tous réels $a$ et $b$, on a $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$.

**Étape 2 — Identifier la proposition.**
Cette formule correspond à la proposition C. A a un signe $-$ incorrect, B est la formule de $\cos a\cos b$ et D celle de $\sin a\sin b$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=b=\frac{\pi}{6}$, le membre de gauche vaut $\frac12\times\frac{\sqrt3}{2}=\frac{\sqrt3}{4}$. Le membre de droite vaut $\frac{\sin(\pi/3)+\sin 0}{2}=\frac{\sqrt3/2}{2}=\frac{\sqrt3}{4}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sin(a+b)+\sin(a-b)}{2}$ ».`,
    r`**Étape 1 — Écrire $\tan 2a$ avec sinus et cosinus.**
On a $\tan 2a=\frac{\sin 2a}{\cos 2a}=\frac{2\sin a\cos a}{\cos^2 a-\sin^2 a}$.

**Étape 2 — Diviser par $\cos^2 a$.**
En supposant $\cos a\ne 0$ et $1-\tan^2 a\ne 0$, on obtient $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie lorsque les expressions sont définies. La réponse est positive. Pour $a=\frac{\pi}{6}$, $\tan 2a=\tan\frac{\pi}{3}=\sqrt3$ et $\frac{2/\sqrt3}{1-1/3}=\frac{2/\sqrt3}{2/3}=\sqrt3$.

> **Conclusion.** La réponse est « oui » : $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$ lorsque les expressions sont définies.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la formule de $\cos a\cos b$ : vraie. B est la formule de $\sin a\sin b$ : vraie. D est la formule du sinus double : vraie.

**Étape 2 — Réfuter C.**
C est fausse : la formule correcte est $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$. Le signe $-$ entre les deux sinus correspondrait à l'opposé du produit.

**Étape 3 — Conclure.**
Les formules A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos a\cos b=\frac{\cos(a-b)+\cos(a+b)}{2}$ », la proposition B : « $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$ » et la proposition D : « $\sin 2a=2\sin a\cos a$ ».`,
    r`**Étape 1 — Reconnaître $\cos 2a$.**
L'expression entre parenthèses est $\cos^2\frac{\pi}{12}-\sin^2\frac{\pi}{12}$, qui vaut $\cos\frac{\pi}{6}$.

**Étape 2 — Élever au carré.**
On obtient donc $\left(\cos\frac{\pi}{6}\right)^2=\left(\frac{\sqrt3}{2}\right)^2=\frac34$.

**Étape 3 — Conclure.**
La valeur cherchée est $\frac34=0{,}75$. On peut vérifier que $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}\approx 0{,}866$, dont le carré vaut bien $0{,}75$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Choisir la formule de duplication.**
On connaît $\cos a$ et $\sin a$. On peut utiliser $\cos 2a=\cos^2 a-\sin^2 a$ ou $\cos 2a=2\cos^2 a-1$.

**Étape 2 — Calculer.**
Avec $\cos a=\frac35$ et $\sin a=\frac45$, on obtient $\cos 2a=\frac{9}{25}-\frac{16}{25}=-\frac{7}{25}$.

**Étape 3 — Conclure.**
La valeur exacte est $-\frac{7}{25}=-0{,}28$. On peut vérifier avec l'autre formule : $2\times\frac{9}{25}-1=\frac{18}{25}-\frac{25}{25}=-\frac{7}{25}$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}28}$.`,
    r`**Étape 1 — Appliquer la formule de la tangente double.**
On a $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$.

**Étape 2 — Remplacer par la valeur.**
Avec $\tan a=\frac12$, on obtient $\tan 2a=\frac{2\times\frac12}{1-\left(\frac12\right)^2}=\frac{1}{1-\frac14}=\frac{1}{3/4}=\frac43$.

**Étape 3 — Éliminer les distracteurs.**
B, C et D ne correspondent pas à ce quotient. A est correcte. Le dénominateur $1-\tan^2 a=\frac34$ est non nul, donc la formule s'applique.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac43$ ».`,
    r`**Étape 1 — Appliquer la formule du sinus double.**
On a $\sin 2a=2\sin a\cos a$.

**Étape 2 — Calculer.**
Avec $\sin a=\frac12$ et $\cos a=\frac{\sqrt3}{2}$, on obtient $\sin 2a=2\times\frac12\times\frac{\sqrt3}{2}=\frac{\sqrt3}{2}$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Cela correspond à $a=\frac{\pi}{6}$ ou $a=\frac{\pi}{3}$, pour lesquels $2a$ vaut $\frac{\pi}{3}$ ou $\frac{2\pi}{3}$, de même sinus $\frac{\sqrt3}{2}$.

> **Conclusion.** La réponse est « oui » : $\sin 2a=2\sin a\cos a=\frac{\sqrt3}{2}$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $\cos 2a=2\cos^2 a-1=2\times\frac14-1=-\frac12$ : vraie. C : $\sin^2 a=1-\cos^2 a=1-\frac14=\frac34$ : vraie. D : $1+\tan^2 a=\frac{1}{\cos^2 a}=\frac{1}{1/4}=4$ : vraie.

**Étape 2 — Réfuter B.**
B est fausse : $\cos^2 a=\left(\frac12\right)^2=\frac14$ et non $\frac34$. La valeur $\frac34$ est celle de $\sin^2 a$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos 2a=-\frac12$ », la proposition C : « $\sin^2 a=\frac34$ » et la proposition D : « $1+\tan^2 a=4$ ».`,
    r`**Étape 1 — Exprimer $\cos 2a$.**
On a $\cos 2a=2\cos^2 a-1$. Avec $\cos a=\frac23$, on obtient $\cos 2a=2\times\frac49-1=\frac89-\frac99=-\frac19$.

**Étape 2 — Exprimer $\sin^2 a$.**
On a $\sin^2 a=1-\cos^2 a=1-\frac49=\frac59$, donc $2\sin^2 a=\frac{10}{9}$.

**Étape 3 — Additionner et conclure.**
Ainsi $\cos 2a+2\sin^2 a=-\frac19+\frac{10}{9}=\frac99=1$. On pouvait aussi remarquer directement que $\cos 2a+2\sin^2 a=2\cos^2 a-1+2(1-\cos^2 a)=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "1re-trigonometrie-p10-s6": [
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $3\cos x+4\sin x$, on a $a=3$ et $b=4$.

**Étape 2 — Appliquer la formule de l'amplitude.**
On sait que $R=\sqrt{a^2+b^2}$. Donc $R=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.

**Étape 3 — Conclure.**
L'amplitude vaut $R=5$. On peut vérifier que $3^2+4^2=5^2$, ce qui correspond au triplet pythagoricien classique. De plus, $\cos\varphi=\frac35$ et $\sin\varphi=\frac45$, donc $\varphi$ est bien défini.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la forme linéaire.**
Toute expression $a\cos x+b\sin x$ peut s'écrire $R\cos(x-\varphi)$ avec $R=\sqrt{a^2+b^2}$.

**Étape 2 — Identifier la proposition.**
Cette formule correspond à la proposition D. A est le carré de $R$, B est une somme de valeurs absolues et C n'a pas de sens si $a^2<b^2$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=3$ et $b=4$, on obtient $R=\sqrt{9+16}=5$. La formule est donc cohérente.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{a^2+b^2}$ ».`,
    r`**Étape 1 — Calculer l'amplitude.**
Pour $\cos x+\sin x$, on a $a=1$ et $b=1$, donc $R=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 2 — Déterminer $\varphi$.**
On cherche $\varphi$ tel que $\cos\varphi=\frac{a}{R}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$ et $\sin\varphi=\frac{b}{R}=\frac{\sqrt2}{2}$. Ainsi $\varphi=\frac{\pi}{4}$ convient.

**Étape 3 — Conclure.**
On a bien $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$. La réponse est positive. Pour $x=0$, les deux membres valent $1$.

> **Conclusion.** La réponse est « oui » : $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $5\cos x+12\sin x$, on a $a=5$ et $b=12$.

**Étape 2 — Calculer $R$.**
On obtient $R=\sqrt{5^2+12^2}=\sqrt{25+144}=\sqrt{169}=13$.

**Étape 3 — Conclure.**
L'amplitude vaut $R=13$. On peut vérifier que $5^2+12^2=25+144=169=13^2$, ce qui confirme le calcul. On a alors $\cos\varphi=\frac{5}{13}$ et $\sin\varphi=\frac{12}{13}$, valeurs compatibles avec un angle du premier quadrant.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Développer $R\cos(x-\varphi)$.**
On a $R\cos(x-\varphi)=R(\cos x\cos\varphi+\sin x\sin\varphi)=R\cos\varphi\cos x+R\sin\varphi\sin x$.

**Étape 2 — Identifier les coefficients.**
En comparant avec $a\cos x+b\sin x$, on obtient $R\cos\varphi=a$ et $R\sin\varphi=b$. Donc $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$.

**Étape 3 — Éliminer les distracteurs.**
A est $\sin\varphi$, C est l'inverse de $\cos\varphi$, D a un signe incorrect. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{a}{R}$ ».`,
    r`**Étape 1 — Utiliser la formule de $R$.**
On sait que $R=\sqrt{a^2+b^2}$ pour l'expression $a\cos x+b\sin x$.

**Étape 2 — Calculer $R^2$.**
Avec $a=1$ et $b=2$, on obtient $R^2=1^2+2^2=1+4=5$.

**Étape 3 — Conclure.**
La valeur demandée est $5$. On peut vérifier que $R=\sqrt5$, mais c'est bien $R^2$ qui est demandé ici. Pour $x=0$, l'expression vaut $1$ et $R\cos(-\varphi)=R\cos\varphi=1$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Réécrire le membre de gauche.**
On écrit $a\cos x+b\sin x=R\cos(x-\varphi)$ avec $R=\sqrt{a^2+b^2}$. L'équation devient $R\cos(x-\varphi)=c$.

**Étape 2 — Étudier les solutions.**
Le cosinus prend toutes les valeurs de $[-1\,;\,1]$. L'équation $\cos(x-\varphi)=\frac{c}{R}$ possède donc des solutions si et seulement si $\left|\frac{c}{R}\right|\le 1$, soit $c^2\le R^2=a^2+b^2$.

**Étape 3 — Éliminer les distracteurs.**
B est la condition opposée, C est insuffisante et D est un cas particulier. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $c^2\le a^2+b^2$ ».`,
    r`**Étape 1 — Calculer l'amplitude.**
Pour $\cos x+\sin x$, on a $R=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 2 — Comparer $c$ à $R$.**
L'équation est de la forme $R\cos(x-\varphi)=2$. Or $2>\sqrt2$, donc $\frac{2}{\sqrt2}=\sqrt2>1$, ce qui est impossible pour un cosinus.

**Étape 3 — Conclure.**
L'équation n'a donc aucune solution. La réponse est négative. On peut aussi vérifier la condition $c^2\le a^2+b^2$ : ici $4>2$.

> **Conclusion.** La réponse est « non » : l'équation $\cos x+\sin x=2$ n'a aucune solution.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $R=\sqrt{3^2+4^2}=5$ : vraie. B : en développant $R\cos(x-\varphi)$, on obtient $R\cos\varphi\cos x+R\sin\varphi\sin x$, donc $\cos\varphi=\frac{a}{R}$ : vraie. C : de même, $\sin\varphi=\frac{b}{R}$ : vraie.

**Étape 2 — Réfuter D.**
D est fausse : $\cos x+\sin x=1$ possède des solutions, par exemple $x=0$ et $x=\frac{\pi}{2}$. La condition $c^2\le a^2+b^2$ donne ici $1\le 2$, qui est vérifiée.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $a=3$ et $b=4$, alors $R=5$ », la proposition B : « $a\cos x+b\sin x=R\cos(x-\varphi)$ avec $\cos\varphi=\frac{a}{R}$ » et la proposition C : « dans cette écriture, $\sin\varphi=\frac{b}{R}$ ».`,
    r`**Étape 1 — Calculer l'amplitude.**
Pour $3\cos x+4\sin x$, on a $R=\sqrt{3^2+4^2}=5$.

**Étape 2 — Appliquer la condition d'existence.**
L'équation $3\cos x+4\sin x=6$ équivaut à $5\cos(x-\varphi)=6$. Comme $6>5$, le cosinus devrait valoir $\frac65>1$, ce qui est impossible.

**Étape 3 — Éliminer les distracteurs.**
A, B et D supposent l'existence de solutions. C est correcte. On peut aussi vérifier que $c^2=36>25=a^2+b^2$.

> **Conclusion.** La bonne réponse est la proposition C : « n'a aucune solution ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $\sqrt3\cos x+\sin x$, on a $a=\sqrt3$ et $b=1$.

**Étape 2 — Calculer $R$.**
On obtient $R=\sqrt{(\sqrt3)^2+1^2}=\sqrt{3+1}=\sqrt4=2$.

**Étape 3 — Conclure.**
L'amplitude vaut $R=2$. On peut vérifier que $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=\frac12$, donc $\varphi=\frac{\pi}{6}$ convient. Ainsi $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$, ce qui confirme l'amplitude.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $R$ et $\varphi$.**
On a $R=\sqrt{(\sqrt3)^2+1^2}=2$. De plus $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=\frac12$, donc $\varphi=\frac{\pi}{6}$ convient.

**Étape 2 — Écrire la forme linéaire.**
Ainsi $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$.

**Étape 3 — Éliminer les distracteurs.**
A a un signe incorrect dans l'angle, B omet le facteur $2$, C utilise une amplitude $\sqrt2$ incorrecte. D est correcte. Pour $x=0$, on obtient $\sqrt3$ et $2\cos\frac{\pi}{6}=2\times\frac{\sqrt3}{2}=\sqrt3$.

> **Conclusion.** La bonne réponse est la proposition D : « $2\cos\left(x-\frac{\pi}{6}\right)$ ».`,
    r`**Étape 1 — Réécrire l'équation.**
On a $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$. L'équation devient donc $2\cos\left(x-\frac{\pi}{6}\right)=2$, soit $\cos\left(x-\frac{\pi}{6}\right)=1$.

**Étape 2 — Résoudre.**
On obtient $x-\frac{\pi}{6}=2k\pi$, donc $x=\frac{\pi}{6}+2k\pi$, $k\in\mathbb{Z}$.

**Étape 3 — Conclure.**
Il existe donc des solutions, par exemple $x=\frac{\pi}{6}$. La réponse est positive. On peut vérifier que $\sqrt3\cos\frac{\pi}{6}+\sin\frac{\pi}{6}=\sqrt3\times\frac{\sqrt3}{2}+\frac12=\frac32+\frac12=2$.

> **Conclusion.** La réponse est « oui » : l'équation admet les solutions $x=\frac{\pi}{6}+2k\pi$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A : $R=\sqrt{3^2+4^2}=5$ : vraie. B : $f(x)=5$ équivaut à $5\cos(x-\varphi)=5$, soit $\cos(x-\varphi)=1$, qui a des solutions : vraie. D : on a $\cos\varphi=\frac{a}{R}=\frac35$ et $\sin\varphi=\frac{b}{R}=\frac45$ : vraie.

**Étape 2 — Réfuter C.**
C est fausse : $f(x)=6$ équivaut à $\cos(x-\varphi)=\frac65>1$, ce qui est impossible. La condition $c^2\le a^2+b^2$ donne $36>25$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $R=5$ », la proposition B : « l'équation $f(x)=5$ admet des solutions » et la proposition D : « $f(x)=5\cos(x-\varphi)$ avec $\cos\varphi=\frac35$ et $\sin\varphi=\frac45$ ».`,
    r`**Étape 1 — Réécrire l'équation.**
On a $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac35$ et $\sin\varphi=\frac45$. L'équation devient $5\cos(x-\varphi)=5$, soit $\cos(x-\varphi)=1$.

**Étape 2 — Résoudre dans $[0\,;\,2\pi[$.**
On a $x-\varphi=2k\pi$, donc $x=\varphi+2k\pi$. Il y a exactement une solution dans $[0\,;\,2\pi[$ : $x=\varphi$.

**Étape 3 — Conclure.**
Le nombre de solutions est donc $1$. On peut vérifier que le maximum de $3\cos x+4\sin x$ vaut $5$ et n'est atteint qu'une fois par période.

> **Conclusion.** Le nombre de solutions est $\boxed{1}$.`,
    r`**Étape 1 — Réécrire le membre de gauche.**
Pour $\cos x-\sqrt3\sin x$, on a $a=1$ et $b=-\sqrt3$, donc $R=\sqrt{1+3}=2$. On peut écrire $\cos x-\sqrt3\sin x=2\cos\left(x+\frac{\pi}{3}\right)$.

**Étape 2 — Résoudre l'équation.**
L'équation devient $2\cos\left(x+\frac{\pi}{3}\right)=1$, donc $\cos\left(x+\frac{\pi}{3}\right)=\frac12$. Ainsi $x+\frac{\pi}{3}=\frac{\pi}{3}+2k\pi$ ou $x+\frac{\pi}{3}=-\frac{\pi}{3}+2k\pi$.

**Étape 3 — Sélectionner dans $[0\,;\,2\pi[$.**
La première famille donne $x=2k\pi$, soit $x=0$ dans l'intervalle. La seconde donne $x=-\frac{2\pi}{3}+2k\pi$, soit $x=\frac{4\pi}{3}$ pour $k=1$. Il y a donc deux solutions.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Calculer l'amplitude.**
Pour $2\cos x+2\sin x$, on a $R=\sqrt{2^2+2^2}=\sqrt8=2\sqrt2$. On peut écrire $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.

**Étape 2 — Analyser l'équation.**
L'équation devient $2\sqrt2\cos\left(x-\frac{\pi}{4}\right)=1$, soit $\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{2\sqrt2}$.

**Étape 3 — Compter les solutions.**
Comme $0<\frac{1}{2\sqrt2}<1$, l'équation $\cos u=c$ possède exactement deux solutions dans un intervalle de longueur $2\pi$. Il y a donc deux solutions dans $[0\,;\,2\pi[$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Calculer l'amplitude.**
Pour $5\cos x+12\sin x$, on a $R=\sqrt{5^2+12^2}=\sqrt{169}=13$.

**Étape 2 — Appliquer la condition d'existence.**
L'équation $5\cos x+12\sin x=13$ équivaut à $13\cos(x-\varphi)=13$, soit $\cos(x-\varphi)=1$. La condition $c^2\le a^2+b^2$ est vérifiée avec égalité : $13^2=169$.

**Étape 3 — Conclure.**
Il existe donc des solutions, par exemple $x=\varphi$ où $\varphi$ vérifie $\cos\varphi=\frac{5}{13}$ et $\sin\varphi=\frac{12}{13}$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : l'équation $5\cos x+12\sin x=13$ possède des solutions.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $3\cos x+4\sin x=5$ équivaut à $\cos(x-\varphi)=1$, donc admet des solutions : vraie. C : $c=6$ donne $36>25$, donc aucune solution : vraie. D : $3\cos x+4\sin x=0$ équivaut à $\cos(x-\varphi)=0$, qui a exactement deux solutions dans $[0\,;\,2\pi[$ : vraie.

**Étape 2 — Réfuter B.**
B est fausse : l'équation $3\cos x+4\sin x=5$ équivaut à $\cos(x-\varphi)=1$, qui n'a qu'une seule solution par période, $x=\varphi$. Il n'y en a donc pas deux dans $[0\,;\,2\pi[$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'équation $3\cos x+4\sin x=5$ admet une solution », la proposition C : « l'équation $3\cos x+4\sin x=6$ n'admet aucune solution » et la proposition D : « l'équation $3\cos x+4\sin x=0$ admet deux solutions dans $[0\,;\,2\pi[$ ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $2\cos x+2\sin x$, on a $R=\sqrt{2^2+2^2}=2\sqrt2$.

**Étape 2 — Déterminer $\varphi$.**
On doit avoir $\cos\varphi=\frac{a}{R}=\frac{2}{2\sqrt2}=\frac{\sqrt2}{2}$ et $\sin\varphi=\frac{b}{R}=\frac{2}{2\sqrt2}=\frac{\sqrt2}{2}$. Dans $[0\,;\,2\pi[$, l'angle vérifiant ces deux conditions est $\varphi=\frac{\pi}{4}$.

**Étape 3 — Conclure.**
On a donc $\frac{\varphi}{\pi}=\frac14=0{,}25$. On peut vérifier que $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25}$.`,
  ],
  "1re-trigonometrie-p10-s7": [
    r`**Étape 1 — Dériver la fonction sinus.**
Pour tout réel $x$, la dérivée de $\sin x$ est $\cos x$.

**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ : la dérivée vaut $\cos 0=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut relier ce résultat à la limite $\lim_{h\to 0}\frac{\sin h}{h}=1$, qui est la définition du nombre dérivé en $0$. Le coefficient directeur de la tangente à la courbe de $\sin$ à l'origine vaut donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la formule de dérivation.**
Pour tout réel $x$, la dérivée de $\cos x$ est $-\sin x$.

**Étape 2 — Identifier la proposition.**
Cette expression correspond à la proposition A. B est l'opposé, C est la dérivée de $\sin x$ et D n'est pas correcte.

**Étape 3 — Vérifier sur un exemple.**
En $x=0$, la dérivée de $\cos$ vaut $-\sin 0=0$, ce qui correspond à une tangente horizontale au sommet de la courbe.

> **Conclusion.** La bonne réponse est la proposition A : « $-\sin x$ ».`,
    r`**Étape 1 — Énoncer la limite de référence.**
Le formulaire donne $\lim_{h\to 0}\frac{\sin h}{h}=1$.

**Étape 2 — Vérifier la cohérence.**
Ce résultat traduit le fait que la dérivée de $\sin$ en $0$ vaut $\cos 0=1$. Le quotient $\frac{\sin h}{h}$ est proche de $1$ lorsque $h$ est proche de $0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. On peut vérifier numériquement avec $h=0{,}01$ : $\frac{\sin 0{,}01}{0{,}01}\approx 0{,}99998$.

> **Conclusion.** La réponse est « oui » : $\lim_{h\to 0}\frac{\sin h}{h}=1$.`,
    r`**Étape 1 — Dériver la fonction cosinus.**
Pour tout réel $x$, la dérivée de $\cos x$ est $-\sin x$.

**Étape 2 — Évaluer en $\frac{\pi}{2}$.**
On obtient $-\sin\frac{\pi}{2}=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$. On peut vérifier que la courbe de $\cos$ descend en $x=\frac{\pi}{2}$, d'où une pente négative. Le coefficient directeur de la tangente en ce point est donc bien $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la limite de référence.**
Le formulaire donne $\lim_{h\to 0}\frac{\cos h-1}{h}=0$.

**Étape 2 — Identifier la proposition.**
Cette limite correspond à la proposition C. Les propositions A et B sont fausses, et D n'a pas de sens puisque le quotient est proche de $0$.

**Étape 3 — Vérifier la cohérence.**
Ce résultat traduit le fait que la dérivée de $\cos$ en $0$ vaut $-\sin 0=0$. La tangente à la courbe de $\cos$ en $0$ est horizontale.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Dériver la fonction.**
On a $f'(x)=2\cos x-3\sin x$, en utilisant les dérivées de $\sin$ et $\cos$.

**Étape 2 — Évaluer en $0$.**
On obtient $f'(0)=2\cos 0-3\sin 0=2\times 1-3\times 0=2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$. On peut vérifier que le terme $3\cos x$ a une dérivée nulle en $0$, car $-\sin 0=0$. Seul le terme $2\sin x$ contribue donc à la dérivée en $0$, avec $2\cos 0=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Connaître la valeur exacte.**
Le formulaire donne $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$.

**Étape 2 — Identifier la proposition.**
Cette valeur correspond à la proposition C. A est $\sin\frac{\pi}{12}$, B omet le dénominateur $4$ et D est négative.

**Étape 3 — Vérifier la cohérence.**
Numériquement, $\frac{\sqrt6+\sqrt2}{4}\approx\frac{2{,}449+1{,}414}{4}\approx 0{,}966$, ce qui est proche de $1$, comme attendu pour un angle de $15^\circ$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Énoncer la valeur exacte.**
Le formulaire donne $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$.

**Étape 2 — Vérifier la cohérence.**
L'angle $\frac{\pi}{5}$ correspond à $36^\circ$, et son cosinus est bien compris entre $0$ et $1$. Numériquement, $\frac{1+\sqrt5}{4}\approx 0{,}809$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. On peut vérifier que $0{,}809^2+0{,}588^2\approx 1$, ce qui est cohérent avec l'identité fondamentale.

> **Conclusion.** La réponse est « oui » : $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$.`,
    r`**Étape 1 — Vérifier B, C et D.**
B est la valeur exacte de $\cos\frac{\pi}{12}$ : vraie. C est la valeur exacte de $\sin\frac{\pi}{12}$ : vraie. D est la valeur exacte de $\cos\frac{\pi}{5}$ : vraie.

**Étape 2 — Réfuter A.**
A est fausse : $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$, avec un signe $-$ et non un signe $+$. La valeur $\frac{\sqrt6+\sqrt2}{4}$ est celle du cosinus.

**Étape 3 — Conclure.**
Les égalités B, C et D sont exactes, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$ », la proposition C : « $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ » et la proposition D : « $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ ».`,
    r`**Étape 1 — Appliquer la règle du produit.**
Si $f(x)=x\sin x$, alors $f$ est le produit de $u(x)=x$ et $v(x)=\sin x$. On a $u'(x)=1$ et $v'(x)=\cos x$.

**Étape 2 — Dériver.**
Donc $f'(x)=u'(x)v(x)+u(x)v'(x)=1\times\sin x+x\times\cos x=\sin x+x\cos x$.

**Étape 3 — Éliminer les distracteurs.**
A oublie le terme $x\cos x$, C oublie $\sin x$, D a un signe incorrect. B est correcte. En $x=0$, on obtient $f'(0)=0$, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin x+x\cos x$ ».`,
    r`**Étape 1 — Faire apparaître le quotient de référence.**
On écrit $\frac{\sin(3h)}{h}=3\times\frac{\sin(3h)}{3h}$.

**Étape 2 — Passer à la limite.**
Lorsque $h$ tend vers $0$, le réel $u=3h$ tend aussi vers $0$, donc $\frac{\sin(3h)}{3h}=\frac{\sin u}{u}$ tend vers $1$. Ainsi le quotient tend vers $3\times 1=3$.

**Étape 3 — Conclure.**
La limite cherchée est $3$. On peut vérifier que le facteur $3$ vient de la dérivée intérieure de la fonction $h\mapsto\sin(3h)$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser l'identité $\cos x-1=-2\sin^2\frac{x}{2}$.**
On a $\frac{\cos x-1}{x^2}=-2\frac{\sin^2(x/2)}{x^2}$.

**Étape 2 — Faire apparaître le quotient de référence.**
Or $\frac{\sin(x/2)}{x}=\frac12\times\frac{\sin(x/2)}{x/2}$, qui tend vers $\frac12$ quand $x$ tend vers $0$. Donc le carré tend vers $\frac14$, et la limite vaut $-2\times\frac14=-\frac12$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne correspondent pas à ce calcul. D est correcte. On peut aussi écrire $\cos x-1\sim-\frac{x^2}{2}$ au voisinage de $0$.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac12$ ».`,
    r`**Étape 1 — Énoncer la formule de dérivation.**
Pour tout réel $x$, la dérivée de $\cos x$ est $-\sin x$.

**Étape 2 — Vérifier la cohérence.**
Cette formule traduit le fait que la fonction cosinus décroît lorsque le sinus est positif, et qu'elle croît lorsque le sinus est négatif.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. En $x=0$, on obtient $-\sin 0=0$, ce qui correspond à une tangente horizontale.

> **Conclusion.** La réponse est « oui » : la dérivée de $\cos x$ est $-\sin x$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la première limite de référence : vraie. B est la deuxième limite de référence : vraie. D est la formule de dérivation du sinus : vraie.

**Étape 2 — Réfuter C.**
C est fausse : $\lim_{h\to 0}\frac{\sin h}{h}=1$ et non $0$. Pour $h$ petit, $\sin h$ est équivalent à $h$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{h\to 0}\frac{\sin h}{h}=1$ », la proposition B : « $\lim_{h\to 0}\frac{\cos h-1}{h}=0$ » et la proposition D : « la dérivée de $\sin x$ est $\cos x$ ».`,
    r`**Étape 1 — Dériver la fonction.**
On a $f'(x)=\cos x-\sin x$, car la dérivée de $\sin x$ est $\cos x$ et celle de $\cos x$ est $-\sin x$.

**Étape 2 — Évaluer en $\frac{\pi}{4}$.**
On obtient $f'\left(\frac{\pi}{4}\right)=\cos\frac{\pi}{4}-\sin\frac{\pi}{4}=\frac{\sqrt2}{2}-\frac{\sqrt2}{2}=0$.

**Étape 3 — Conclure.**
La valeur cherchée est $0$. On peut vérifier que $f(x)=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$, fonction qui atteint son maximum en $\frac{\pi}{4}$, d'où une dérivée nulle.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Traiter le premier quotient.**
On a $\frac{\sin(2h)}{h}=2\times\frac{\sin(2h)}{2h}$, qui tend vers $2\times 1=2$ quand $h$ tend vers $0$.

**Étape 2 — Traiter le second quotient.**
On sait que $\frac{\cos h-1}{h}$ tend vers $0$. La différence tend donc vers $2-0=2$.

**Étape 3 — Conclure.**
La limite cherchée est $2$. On peut vérifier que ce résultat est la somme de la limite $2$ du premier terme et de l'opposé de la limite $0$ du second.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Reconnaître le sinus double.**
On a $\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\times 2\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
Comme $\sin\frac{\pi}{6}=\frac12$, on obtient $\frac12\times\frac12=\frac14$.

**Étape 3 — Éliminer les distracteurs.**
A, B et D ne correspondent pas à cette valeur. C est correcte. On peut aussi utiliser les valeurs exactes : $\frac{\sqrt6+\sqrt2}{4}\times\frac{\sqrt6-\sqrt2}{4}=\frac{6-2}{16}=\frac14$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac14$ ».`,
    r`**Étape 1 — Dériver chaque terme.**
La dérivée de $\sin x$ est $\cos x$ et la dérivée de $\cos x$ est $-\sin x$.

**Étape 2 — Additionner les dérivées.**
Donc $f'(x)=\cos x+(-\sin x)=\cos x-\sin x$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. En $x=0$, on obtient $f'(0)=1$, ce qui est cohérent avec le fait que $f$ croît au voisinage de $0$.

> **Conclusion.** La réponse est « oui » : $f'(x)=\cos x-\sin x$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la première limite de référence : vraie. B est la deuxième limite de référence : vraie. C s'obtient en écrivant $\frac{\sin(2h)}{h}=2\frac{\sin(2h)}{2h}$, de limite $2$ : vraie.

**Étape 2 — Réfuter D.**
D est fausse : $\frac{\sin h}{h^2}=\frac1h\times\frac{\sin h}{h}$ tend vers $+\infty$ quand $h$ tend vers $0$ par valeurs positives, et vers $-\infty$ par valeurs négatives. La limite n'est pas $1$.

**Étape 3 — Conclure.**
Les limites A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{h\to 0}\frac{\sin h}{h}=1$ », la proposition B : « $\lim_{h\to 0}\frac{\cos h-1}{h}=0$ » et la proposition C : « $\lim_{h\to 0}\frac{\sin(2h)}{h}=2$ ».`,
    r`**Étape 1 — Utiliser l'identité $\cos(2h)-1=-2\sin^2 h$.**
On a $\frac{\cos(2h)-1}{h^2}=-2\frac{\sin^2 h}{h^2}=-2\left(\frac{\sin h}{h}\right)^2$.

**Étape 2 — Passer à la limite.**
Comme $\frac{\sin h}{h}$ tend vers $1$ quand $h$ tend vers $0$, son carré tend vers $1$. La limite cherchée vaut donc $-2\times 1=-2$.

**Étape 3 — Conclure.**
La limite est $-2$. On peut vérifier que ce résultat est cohérent avec le développement $\cos(2h)-1\sim-\frac{(2h)^2}{2}=-2h^2$ au voisinage de $0$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
  ],
};
