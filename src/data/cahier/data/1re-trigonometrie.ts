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
  "1re-trigonometrie-longueur-arc-s0": [
    { title: r`Longueur de l'arc intercepté par un angle de 1 radian`, prompt: r`Sur un cercle de rayon $r$, un angle au centre de $1$ radian intercepte un arc de quelle longueur ?`, type: "qcm", options: [r`$\dfrac{r}{2}$`, r`$r$`, r`$2r$`, r`$\pi r$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Convertir $\dfrac{3\pi}{4}$ radians en degrés`, prompt: r`Quelle est la mesure en degrés d'un angle de $\dfrac{3\pi}{4}$ radians ?`, type: "numeric", answer: { type: "numeric", value: 135 }, difficulty: 1 },
    { title: r`Nommer l'unité définie par un arc de longueur égale au rayon`, prompt: r`Quelle est l'unité de mesure d'un angle définie comme la mesure de l'angle au centre qui intercepte, sur un cercle de rayon $r$, un arc de longueur égale à $r$ ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["radian", "radians", "le radian", "un radian"] }, difficulty: 1 },
    { title: r`Valeurs remarquables : degrés et radians`, prompt: r`Parmi les égalités suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$30^\circ = \dfrac{\pi}{6}$ rad`, r`$45^\circ = \dfrac{\pi}{3}$ rad`, r`$60^\circ = \dfrac{\pi}{3}$ rad`, r`$90^\circ = \dfrac{\pi}{2}$ rad`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Convertir $\dfrac{5\pi}{12}$ radians en degrés`, prompt: r`Un angle mesure $\dfrac{5\pi}{12}$ radians. Quelle est sa mesure en degrés ?`, type: "numeric", answer: { type: "numeric", value: 75 }, difficulty: 2 },
    { title: r`Signe d'un angle en radians et sens de rotation`, prompt: r`Le plan est orienté dans le sens trigonométrique (sens inverse des aiguilles d'une montre). Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un angle de $-\dfrac{\pi}{3}$ radians correspond à une rotation de $60^\circ$ dans le sens des aiguilles d'une montre.`, r`Un angle de $-\dfrac{\pi}{3}$ radians correspond à une rotation de $60^\circ$ dans le sens trigonométrique.`, r`Un angle de $\dfrac{\pi}{2}$ radians correspond à une rotation de $90^\circ$ dans le sens trigonométrique.`, r`La mesure en radians d'un angle est toujours un nombre positif.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Convertir $150^\circ$ en radians`, prompt: r`Un angle mesure $150^\circ$. Quelle est sa mesure exacte en radians ?`, type: "qcm", options: [r`$\dfrac{5\pi}{6}$ rad`, r`$\dfrac{2\pi}{3}$ rad`, r`$\dfrac{3\pi}{4}$ rad`, r`$\dfrac{7\pi}{6}$ rad`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Comparer $2$ radians et $100^\circ$`, prompt: r`Vrai ou faux : un angle de $2$ radians est plus grand qu'un angle de $100^\circ$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Longueur d'un arc après triplement du rayon`, prompt: r`Sur un cercle de rayon $r$, un angle au centre de $2$ radians intercepte un arc de longueur $2r$. On remplace ce cercle par un cercle de même centre et de rayon $3r$. Quelle est la longueur de l'arc intercepté par le même angle de $2$ radians ?`, type: "qcm", options: [r`$2r$`, r`$3r$`, r`$9r$`, r`$6r$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Retrouver le rayon d'un cercle à partir d'un arc`, prompt: r`Un angle au centre de $1{,}5$ radian intercepte sur un cercle un arc de longueur $9$ cm. Quel est le rayon de ce cercle, en centimètres ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Proportionnalité entre arc, rayon et tour complet`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Un angle de $1$ radian intercepte sur un cercle de rayon $5$ cm un arc de longueur $5$ cm.`, r`Si l'on double le rayon du cercle, la longueur de l'arc intercepté par un même angle double aussi.`, r`Un tour complet correspond à un arc de longueur $2\pi r$ et à un angle de $2\pi$ radians.`, r`Un angle de $\pi$ radians correspond à un tour complet.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Convertir un angle négatif en degrés`, prompt: r`Un angle orienté mesure $-\dfrac{5\pi}{9}$ radians. Quelle est sa mesure en degrés ?`, type: "numeric", answer: { type: "numeric", value: -100 }, difficulty: 3 },
    { title: r`Longueur d'un arc en fonction du rayon`, prompt: r`Sur un cercle de rayon $x$ (en centimètres), un angle au centre de $4$ radians intercepte un arc de longueur $\ell$ (en centimètres). Exprimer $\ell$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "4*x", variable: "x" }, difficulty: 4 },
    { title: r`Convertir $\dfrac{13\pi}{15}$ radians en degrés`, prompt: r`À combien de degrés correspond un angle de $\dfrac{13\pi}{15}$ radians ?`, type: "qcm", options: [r`$144^\circ$`, r`$150^\circ$`, r`$156^\circ$`, r`$168^\circ$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Un angle de $3$ radians dépasse-t-il l'angle plat ?`, prompt: r`Vrai ou faux : un angle de $3$ radians est plus grand qu'un angle plat (demi-tour). Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Longueur d'un arc parcouru dans le sens horaire`, prompt: r`Un mobile décrit sur un cercle de rayon $10$ cm un arc correspondant à un angle au centre de $-\dfrac{2\pi}{5}$ radians. Quelle longueur d'arc, en centimètres, a-t-il parcourue ? Donner la valeur arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 12.57, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Distance entre deux villes sur un même méridien`, prompt: r`On assimile la Terre à une sphère de rayon $6\,400$ km. Deux villes situées sur un même méridien sont séparées par un angle au centre de $15^\circ$. Quelle distance, arrondie au kilomètre, sépare ces deux villes le long du méridien ?`, type: "numeric", answer: { type: "numeric", value: 1676, tolerance: 0.5 }, difficulty: 5 },
    { title: r`Plus petit entier de radians dépassant deux tours`, prompt: r`Quel est le plus petit entier naturel $n$ tel qu'un angle de $n$ radians soit strictement plus grand que deux tours complets ?`, type: "qcm", options: [r`$6$`, r`$7$`, r`$12$`, r`$13$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Angle orienté total après deux déplacements sur un cercle`, prompt: r`Un mobile se déplace sur un cercle de rayon $6$ cm. Il parcourt d'abord un arc de longueur $3\pi$ cm dans le sens trigonométrique, puis un arc de longueur $6\pi$ cm dans le sens inverse. Quelle est la mesure en degrés de l'angle orienté total décrit par le mobile ?`, type: "numeric", answer: { type: "numeric", value: -90 }, difficulty: 6 },
    { title: r`Analyser un angle de $-\dfrac{3\pi}{5}$ radians sur un cercle`, prompt: r`Un cercle a pour rayon $10$ cm. Un angle au centre de $-\dfrac{3\pi}{5}$ radians y intercepte un arc. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'angle mesure $-108^\circ$.`, r`L'arc est parcouru dans le sens trigonométrique.`, r`La longueur de l'arc est $6\pi$ cm.`, r`La longueur de l'arc est $10\pi$ cm.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-longueur-arc-s1": [
    { title: r`Longueur d'un arc sur un cercle de rayon 6 cm`, prompt: r`Un cercle a pour rayon $r = 6$ cm. Un angle au centre de mesure $\theta = \dfrac{\pi}{4}$ rad intercepte un arc. Quelle est la longueur exacte de cet arc ?`, type: "qcm", options: [r`$\dfrac{3\pi}{4}$ cm`, r`$\dfrac{\pi}{24}$ cm`, r`$\dfrac{3\pi}{2}$ cm`, r`$24\pi$ cm`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Angle au centre associé à un arc de longueur 15 cm`, prompt: r`Sur un cercle de rayon $r = 6$ cm, un arc a pour longueur $L = 15$ cm. Quelle est la mesure $\theta$ de l'angle au centre qui intercepte cet arc, en radians ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 1 },
    { title: r`Vérifier une longueur d'arc sur un cercle de rayon 7 cm`, prompt: r`Sur un cercle de rayon $7$ cm, un angle au centre de $2$ radians intercepte-t-il un arc de longueur $14$ cm ? Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Longueur d'un arc pour un angle de 1,6 radian`, prompt: r`Un arc de cercle est tracé sur un cercle de rayon $r = 4{,}5$ cm et est intercepté par un angle au centre de $\theta = 1{,}6$ rad. Quelle est la longueur de cet arc ?`, type: "qcm", options: [r`$2{,}8125$ cm`, r`$6{,}1$ cm`, r`$0{,}72$ cm`, r`$7{,}2$ cm`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Arc intercepté par un angle de 40 degrés`, prompt: r`Un cercle a pour rayon $r = 9$ cm. Un angle au centre de mesure $40^\circ$ intercepte un arc. Quelle est la longueur exacte de cet arc ?`, type: "qcm", options: [r`$\dfrac{2\pi}{9}$ cm`, r`$2\pi$ cm`, r`$\pi$ cm`, r`$18\pi$ cm`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rayon d'un cercle connaissant un arc et son angle`, prompt: r`Un arc de longueur $L = 8\pi$ cm est intercepté par un angle au centre de mesure $\theta = \dfrac{2\pi}{3}$ rad. Quel est le rayon $r$ du cercle, en centimètres ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Proportionnalité entre angle, rayon et longueur d'arc`, prompt: r`Parmi les affirmations suivantes sur la longueur $L$ d'un arc de cercle de rayon $r$ intercepté par un angle au centre de mesure $\theta$ radians, lesquelles sont vraies ?`, type: "multi", options: [r`Si l'on double la mesure $\theta$ de l'angle sans changer le rayon, la longueur de l'arc double.`, r`Si l'on double le rayon sans changer l'angle, la longueur de l'arc est multipliée par $4$.`, r`À angle au centre fixé, la longueur de l'arc est proportionnelle au rayon du cercle.`, r`Pour $\theta = 2\pi$ radians, la formule $L = r\theta$ redonne la longueur $2\pi r$ d'un tour complet.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Arc de méridien terrestre pour un angle de 3 degrés`, prompt: r`On assimile la Terre à une sphère de rayon $R = 6\,400$ km. Quelle est la longueur, arrondie au kilomètre, d'un arc de méridien correspondant à un angle au centre de $3^\circ$ ?`, type: "numeric", answer: { type: "numeric", value: 335, tolerance: 0.5 }, difficulty: 2 },
    { title: r`Arc parcouru par la grande aiguille d'une horloge`, prompt: r`La grande aiguille d'une horloge mesure $12$ cm. Entre $12$ h $00$ et $12$ h $20$, son extrémité décrit un arc de cercle. Quelle est la longueur exacte de cet arc ?`, type: "qcm", options: [r`$4\pi$ cm`, r`$6\pi$ cm`, r`$12\pi$ cm`, r`$8\pi$ cm`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Angle au centre en degrés pour un arc de 10 cm`, prompt: r`Un arc de longueur $L = 10$ cm est tracé sur un cercle de rayon $r = 8$ cm. Quelle est la mesure en degrés de l'angle au centre correspondant, arrondie au dixième ?`, type: "numeric", answer: { type: "numeric", value: 71.6, tolerance: 0.05 }, difficulty: 3 },
    { title: r`Distance parcourue par une roue de 30 cm de rayon`, prompt: r`Une roue de rayon $30$ cm roule sans glisser sur le sol. Elle effectue $5$ tours complets. Quelle distance, arrondie au centimètre, a parcouru le centre de la roue ?`, type: "numeric", answer: { type: "numeric", value: 942, tolerance: 0.5 }, difficulty: 3 },
    { title: r`Longueur d'arc sur un cercle de rayon x pour un angle fixé`, prompt: r`Sur un cercle de rayon $5$ cm, un arc de longueur $7$ cm est intercepté par un angle au centre $\theta$. Exprimer, en fonction de $x$ (avec $x > 0$, en cm), la longueur $L(x)$ de l'arc intercepté par le même angle $\theta$ sur un cercle de rayon $x$ cm.`, type: "expression", answer: { type: "expression", expected: "7*x/5", variable: "x" }, difficulty: 3 },
    { title: r`Comparaison de quatre longueurs d'arc`, prompt: r`On considère quatre arcs de cercles : l'arc rouge a pour rayon $6$ cm et pour angle au centre $\dfrac{3\pi}{4}$ rad ; l'arc bleu a pour rayon $10$ cm et pour angle $1{,}4$ rad ; l'arc vert a pour rayon $6{,}5$ cm et pour angle $120^\circ$ ; l'arc jaune a pour rayon $8$ cm et pour angle $90^\circ$. Quel est l'arc le plus long ?`, type: "qcm", options: [r`l'arc rouge`, r`l'arc bleu`, r`l'arc vert`, r`l'arc jaune`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Analyser un arc de 72 degrés sur un cercle de rayon 10 cm`, prompt: r`Sur un cercle de rayon $r = 10$ cm, on considère un arc intercepté par un angle au centre de $72^\circ$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La mesure de l'angle au centre est $\frac{2\pi}{5}$ rad.`, r`La longueur de l'arc est $4\pi$ cm.`, r`Si l'on double le rayon et si l'on divise l'angle par deux, la longueur de l'arc est divisée par deux.`, r`Pour obtenir un arc de longueur $5\pi$ cm sur ce même cercle, il faut un angle au centre de $90^\circ$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Variation d'une longueur d'arc en pourcentage`, prompt: r`Sur un cercle de rayon $r$, un arc est intercepté par un angle au centre de $\theta$ radians. On augmente la mesure $\theta$ de $20\,\%$ et on diminue le rayon $r$ de $20\,\%$. Quel est le pourcentage de variation de la longueur de l'arc (négatif en cas de baisse) ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Angle au centre en radians en fonction du rayon`, prompt: r`Un arc de longueur $30$ cm est tracé sur un cercle de rayon $2x + 3$ cm, avec $x > 0$. Exprimer, en fonction de $x$, la mesure en radians $\theta(x)$ de l'angle au centre qui intercepte cet arc.`, type: "expression", answer: { type: "expression", expected: "30/(2*x+3)", variable: "x" }, difficulty: 4 },
    { title: r`Deux cercles concentriques et deux arcs de 10 cm et 15 cm`, prompt: r`Deux cercles concentriques ont des rayons qui diffèrent de $4$ cm. Une demi-droite issue du centre commun coupe le petit cercle en $A$ et le grand cercle en $B$ ; une seconde demi-droite issue du même centre les coupe en $A'$ et $B'$. L'arc $AA'$ du petit cercle mesure $10$ cm et l'arc $BB'$ du grand cercle mesure $15$ cm. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le rayon du petit cercle mesure $8$ cm.`, r`Le rayon du grand cercle mesure $14$ cm.`, r`L'angle au centre mesure $1{,}25$ rad.`, r`L'angle au centre mesure $2$ rad.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Deux roues dentées en contact`, prompt: r`Deux roues dentées sont en contact : la grande roue a un rayon de $12$ cm et la petite roue un rayon de $8$ cm. Lorsque les roues tournent sans glisser l'une sur l'autre, un point de la circonférence de la grande roue parcourt un arc de même longueur qu'un point de la circonférence de la petite roue. La grande roue effectue $5$ tours complets. Combien de tours la petite roue effectue-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 5 },
    { title: r`Distance entre deux villes situées sur un même méridien`, prompt: r`On assimile la Terre à une sphère de rayon $R = 6\,371$ km. Deux villes sont situées sur le même méridien : la première a pour latitude $50{,}0^\circ$ Nord et la seconde $41{,}5^\circ$ Nord. Quelle est la distance entre ces deux villes le long du méridien, arrondie au kilomètre ?`, type: "numeric", answer: { type: "numeric", value: 945, tolerance: 0.5 }, difficulty: 6 },
    { title: r`Longueur d'un tour de piste d'athlétisme`, prompt: r`Une piste d'athlétisme est constituée de deux lignes droites de $84{,}39$ m chacune et de deux demi-cercles de rayon $36{,}8$ m. Dans le couloir extérieur, le rayon des demi-cercles augmente de $1{,}1$ m, tandis que les lignes droites sont inchangées. De quelle longueur, arrondie au centimètre, un tour du couloir extérieur dépasse-t-il un tour du couloir intérieur ?`, type: "numeric", answer: { type: "numeric", value: 6.91, tolerance: 0.005 }, difficulty: 6 },
  ],
  "1re-trigonometrie-longueur-arc-s2": [
    { title: r`Périmètre d'un secteur de rayon 9 cm`, prompt: r`Un secteur angulaire a pour rayon $9$ cm et pour angle au centre $1{,}5$ radian. Calculer son périmètre en cm.`, type: "numeric", answer: { type: "numeric", value: 31.5 }, difficulty: 1 },
    { title: r`Aire d'un secteur de rayon 2 cm`, prompt: r`Un secteur angulaire a pour rayon $2$ cm et pour angle au centre $\frac{3\pi}{4}$ radians. Quelle est son aire en cm$^2$ ?`, type: "qcm", options: [r`$3\pi$`, r`$\frac{3\pi}{4}$`, r`$\frac{3\pi}{2}$`, r`$6\pi$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Angle au centre connaissant le périmètre`, prompt: r`Un secteur angulaire a pour rayon $5$ cm et pour périmètre $12$ cm. Quelle est la mesure de son angle au centre, en radians ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Aire d'un secteur et demi-produit rayon-arc`, prompt: r`Vrai ou faux : pour un secteur angulaire de rayon $r$ et de longueur d'arc $L$, son aire $\mathcal{A}$ vérifie $\mathcal{A}=\frac{1}{2}rL$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Aire d'un secteur de 120 degrés`, prompt: r`Un secteur angulaire a pour rayon $9$ cm et pour angle au centre $120^\circ$. Calculer son aire en cm$^2$, arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 84.82, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Angle au centre connaissant l'aire`, prompt: r`Un secteur angulaire a pour aire $12$ cm$^2$ et pour rayon $4$ cm. Quelle est la mesure de son angle au centre, en radians ?`, type: "qcm", options: [r`$1{,}5$ rad`, r`$0{,}75$ rad`, r`$6$ rad`, r`$0{,}375$ rad`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Aire exprimée en fonction du rayon`, prompt: r`Un secteur angulaire a pour longueur d'arc $6$ cm. On note $x$ la longueur de son rayon en cm. Exprimer l'aire $\mathcal{A}$ de ce secteur, en cm$^2$, en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x", variable: "x" }, difficulty: 2 },
    { title: r`Formules du périmètre et de l'aire`, prompt: r`Un secteur angulaire a pour rayon $r>0$ et pour angle au centre $\theta$ radians ($0<\theta\le 2\pi$) ; son arc mesure $L=r\theta$. Parmi les affirmations suivantes, lesquelles sont exactes ?`, type: "multi", options: [r`$\mathcal{P}=r(\theta+2)$`, r`$\mathcal{A}=r^2\theta$`, r`$\mathcal{A}=\dfrac{1}{2}rL$`, r`$\mathcal{P}=r\theta+r$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Aire d'un secteur dont on connaît le périmètre`, prompt: r`Un secteur angulaire a pour périmètre $15$ cm et pour angle au centre $1$ radian. Calculer son aire en cm$^2$.`, type: "numeric", answer: { type: "numeric", value: 12.5 }, difficulty: 3 },
    { title: r`Périmètre égal au double de l'arc`, prompt: r`Un secteur angulaire a un périmètre égal au double de la longueur de son arc. Quelle est la mesure de son angle au centre, en radians ?`, type: "qcm", options: [r`$0{,}5$ rad`, r`$1$ rad`, r`$\pi$ rad`, r`$2$ rad`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Aire en fonction du rayon à périmètre fixé`, prompt: r`Un secteur angulaire a pour périmètre $28$ cm. On note $x$ la longueur de son rayon en cm. Exprimer l'aire $\mathcal{A}$ de ce secteur, en cm$^2$, en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "14*x-x^2", variable: "x" }, difficulty: 3 },
    { title: r`Effet d'un doublement du rayon`, prompt: r`On double le rayon d'un secteur angulaire et on divise son angle au centre par deux. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La longueur de son arc est inchangée.`, r`Son aire est doublée.`, r`Son aire est inchangée.`, r`Son périmètre est inchangé.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Aire maximale d'un secteur de périmètre 24 cm`, prompt: r`On considère tous les secteurs angulaires de périmètre $24$ cm. Quelle est la plus grande aire possible d'un tel secteur, en cm$^2$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 4 },
    { title: r`Deux secteurs possibles pour une même aire`, prompt: r`Un secteur angulaire a pour aire $30$ cm$^2$ et pour périmètre $22$ cm. Quelle est la plus grande valeur possible de son angle au centre, en radians ?`, type: "numeric", answer: { type: "numeric", value: 2.4 }, difficulty: 4 },
    { title: r`Aire en fonction de l'angle à périmètre fixé`, prompt: r`Un secteur angulaire a pour périmètre $18$ cm. On note $x$ la mesure en radians de son angle au centre ($x>0$). Exprimer l'aire $\mathcal{A}$ de ce secteur, en cm$^2$, en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "162*x/(x+2)^2", variable: "x" }, difficulty: 4 },
    { title: r`Secteur de périmètre égal à la moitié de celui du disque`, prompt: r`Dans un disque de rayon $10$ cm, on découpe un secteur angulaire dont le périmètre est égal à la moitié du périmètre du disque. Calculer l'aire de ce secteur, en cm$^2$, arrondie à l'unité.`, type: "numeric", answer: { type: "numeric", value: 57, tolerance: 0.5 }, difficulty: 4 },
    { title: r`Périmètre minimal d'un secteur d'aire donnée`, prompt: r`Un secteur angulaire a pour aire $8$ cm$^2$. On note $r>0$ son rayon en cm et $\theta$ son angle au centre en radians. Donner la valeur exacte du périmètre minimal que peut avoir un tel secteur, en cm.`, type: "expression", answer: { type: "expression", expected: "8*sqrt(2)", variable: "x" }, difficulty: 5 },
    { title: r`Deux secteurs de même aire et de même périmètre`, prompt: r`Deux secteurs angulaires de rayons respectifs $r$ et $R$ (avec $r\neq R$) et d'angles au centre respectifs $\theta$ et $\varphi$ (en radians) ont la même aire et le même périmètre. Montrer que le produit $\theta\varphi$ est constant et donner sa valeur.`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 5 },
    { title: r`Aire d'une portion de couronne`, prompt: r`Deux cercles concentriques ont pour rayons $4$ cm et $10$ cm. Un angle au centre de $72^\circ$ délimite, entre ces deux cercles, une portion de couronne. Calculer l'aire de cette portion, en cm$^2$, arrondie à l'unité.`, type: "numeric", answer: { type: "numeric", value: 53, tolerance: 0.5 }, difficulty: 6 },
    { title: r`Comparer deux secteurs de même périmètre`, prompt: r`Deux secteurs angulaires ont pour périmètre $30$ cm. Le premier est un demi-disque (angle au centre $\pi$ radians) ; le second a pour angle au centre $1$ radian. Calculer la différence entre l'aire du premier secteur et celle du second, en cm$^2$, arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 3.48, tolerance: 0.005 }, difficulty: 6 },
  ],
  "1re-trigonometrie-longueur-arc-s3": [
    { title: r`Longueur d'un arc d'angle π/3`, prompt: r`Sur le cercle trigonométrique, la longueur de l'arc intercepté par un angle au centre de $\frac{\pi}{3}$ radians est :`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{2\pi}{3}$`, r`$\frac{\pi}{6}$`, r`$3\pi$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Périmètre d'un secteur d'angle π/2`, prompt: r`Un secteur du cercle trigonométrique a pour angle au centre $\frac{\pi}{2}$ radians. Calculer son périmètre, arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 3.57, tolerance: 0.005 }, difficulty: 1 },
    { title: r`Longueur d'arc et mesure en radians`, prompt: r`Vrai ou faux : sur le cercle trigonométrique, la longueur $L$ d'un arc intercepté par un angle au centre de $\theta$ radians vérifie $L=\theta$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Aire d'un secteur d'angle π/3`, prompt: r`L'aire d'un secteur du cercle trigonométrique dont l'angle au centre mesure $\frac{\pi}{3}$ radians est :`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{\pi}{6}$`, r`$\frac{\pi}{2}$`, r`$\frac{\pi}{12}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Point associé au réel 10`, prompt: r`Sur le cercle trigonométrique, le point associé au réel $10$ coïncide avec le point associé au réel :`, type: "qcm", options: [r`$4\pi - 10$`, r`$10 - \pi$`, r`$10 - 2\pi$`, r`$2\pi - 10$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Réel associé à -π/3 dans l'intervalle [0 ; 2π[`, prompt: r`Quel est le réel de l'intervalle $[0\,;\,2\pi[$ associé au même point du cercle trigonométrique que le réel $-\frac{\pi}{3}$ ? Donner la valeur exacte.`, type: "numeric", answer: { type: "numeric", value: 5.235987755982989, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Réels associés au même point que π/4`, prompt: r`Parmi les réels suivants, lesquels définissent le même point du cercle trigonométrique que le réel $\frac{\pi}{4}$ ?`, type: "multi", options: [r`$\frac{9\pi}{4}$`, r`$\frac{5\pi}{4}$`, r`$-\frac{7\pi}{4}$`, r`$\frac{\pi}{4}+\pi$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Retrouver l'angle à partir du périmètre`, prompt: r`Un secteur du cercle trigonométrique a pour périmètre $2+\frac{2\pi}{3}$. Quelle est, en radians, la mesure de son angle au centre ? Donner la valeur exacte.`, type: "numeric", answer: { type: "numeric", value: 2.0943951023931953, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Point associé au réel 20`, prompt: r`Quel réel de l'intervalle $[0\,;\,2\pi[$ définit le même point du cercle trigonométrique que le réel $20$ ?`, type: "qcm", options: [r`$20 - 4\pi$`, r`$20 - 6\pi$`, r`$6\pi - 20$`, r`$20 - 8\pi$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Aire d'un secteur après réduction de 25π/6`, prompt: r`Le réel $x=\frac{25\pi}{6}$ définit un point $M$ du cercle trigonométrique. On note $\theta$ le réel de l'intervalle $[0\,;\,2\pi[$ associé au même point $M$. Calculer l'aire du secteur du cercle trigonométrique d'angle au centre $\theta$, arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 0.26, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Aire d'un secteur en fonction de son périmètre`, prompt: r`Un secteur du cercle trigonométrique a un périmètre égal à $x$, où $x$ est un réel tel que $x>2$. Exprimer l'aire de ce secteur en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(x-2)/2", variable: "x" }, difficulty: 3 },
    { title: r`Longueur d'un arc de rayon 5 et d'angle 144 degrés`, prompt: r`Un secteur circulaire de rayon $5$ cm a pour angle au centre $144^\circ$. Calculer la longueur de son arc, arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 12.57, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Entier k tel que 2027π/12 - (-13π/12) = 2kπ`, prompt: r`On considère les réels $x=\frac{2027\pi}{12}$ et $y=-\frac{13\pi}{12}$. 1. Justifier que $x$ et $y$ définissent le même point du cercle trigonométrique. 2. Déterminer l'entier relatif $k$ tel que $x-y=2k\pi$.`, type: "numeric", answer: { type: "numeric", value: 85 }, difficulty: 4 },
    { title: r`Aire d'un secteur de périmètre 2 + 5π/6`, prompt: r`Un secteur du cercle trigonométrique a pour périmètre $2+\frac{5\pi}{6}$. Quelle est son aire ?`, type: "qcm", options: [r`$\frac{5\pi}{24}$`, r`$\frac{5\pi}{6}$`, r`$\frac{5\pi}{3}$`, r`$\frac{5\pi}{12}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Reconnaître des réels associés au même point`, prompt: r`Parmi les affirmations suivantes sur l'enroulement de la droite réelle, lesquelles sont vraies ?`, type: "multi", options: [r`Le réel $\frac{17\pi}{3}$ définit le même point que le réel $\frac{5\pi}{3}$.`, r`Le réel $\frac{7\pi}{6}$ définit le même point que le réel $\frac{5\pi}{6}$.`, r`Le réel $-\frac{7\pi}{6}$ définit le même point que le réel $\frac{5\pi}{6}$.`, r`Le réel $3$ définit le même point que le réel $3-8\pi$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Périmètre d'un secteur en fonction de son aire`, prompt: r`Un secteur du cercle trigonométrique a une aire égale à $x$, où $x$ est un réel strictement positif. Exprimer le périmètre de ce secteur en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*x+2", variable: "x" }, difficulty: 4 },
    { title: r`Compter les réels associés à π/3 dans un intervalle`, prompt: r`Combien de réels $x$ de l'intervalle $]0\,;\,100[$ sont associés au même point du cercle trigonométrique que le réel $\frac{\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 5 },
    { title: r`Angle tel que le périmètre vaut trois fois l'aire`, prompt: r`Soit $x$ un réel de l'intervalle $[0\,;\,2\pi[$. Le périmètre du secteur du cercle trigonométrique d'angle au centre $x$ est égal à trois fois l'aire de ce secteur. Déterminer $x$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Mobile sur le cercle trigonométrique pendant 50 secondes`, prompt: r`Un mobile $M$ parcourt le cercle trigonométrique dans le sens trigonométrique à la vitesse de $1$ unité de longueur par seconde. À l'instant $t=0$, il se trouve au point $A(1\,;\,0)$. 1. Justifier que le point $M$ à l'instant $t=50$ est le point associé au réel $50$. 2. Déterminer le réel $\theta \in [0\,;\,2\pi[$ associé à ce même point. 3. En déduire l'aire du secteur angulaire d'angle au centre $\theta$, arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 3.01, tolerance: 0.005 }, difficulty: 6 },
    { title: r`Synthèse : aire, périmètre et enroulement`, prompt: r`Un secteur du cercle trigonométrique a pour aire $\frac{5\pi}{12}$. 1. Déterminer la mesure $\theta$ de son angle au centre, avec $\theta\in[0\,;\,2\pi[$. 2. En déduire le périmètre de ce secteur, arrondi au centième. 3. Le réel $x=\frac{77\pi}{6}$ définit-il le même point du cercle trigonométrique que le réel $\theta$ ? Justifier.`, type: "numeric", answer: { type: "numeric", value: 4.62, tolerance: 0.005 }, difficulty: 6 },
  ],
  "1re-trigonometrie-triangle-rectangle-s0": [
    { title: r`Cosinus de l'angle $\widehat{ABC}$`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $AB = 8$, $AC = 6$ et $BC = 10$. Que vaut $\cos\widehat{ABC}$ ?`, type: "qcm", options: [r`$0{,}8$`, r`$0{,}6$`, r`$0{,}75$`, r`$1{,}25$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Tangente de l'angle $\widehat{KLM}$`, prompt: r`$KLM$ est un triangle rectangle en $K$ tel que $KL = 8$, $KM = 15$ et $LM = 17$. Calculer la valeur exacte de $\tan\widehat{KLM}$.`, type: "numeric", answer: { type: "numeric", value: 1.875 }, difficulty: 1 },
    { title: r`Nom du rapport opposé sur hypoténuse`, prompt: r`Dans un triangle rectangle, le rapport $\dfrac{\text{côté opposé}}{\text{hypoténuse}}$ est la définition de quelle fonction trigonométrique ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["sinus", "sin", "le sinus"] }, difficulty: 1 },
    { title: r`Hypoténuse, côté adjacent et côté opposé`, prompt: r`$ABC$ est un triangle rectangle en $A$ et $\theta = \widehat{ABC}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$[BC]$ est l'hypoténuse du triangle.`, r`$[BA]$ est le côté adjacent à l'angle $\theta$.`, r`$[BC]$ est le côté opposé à l'angle $\theta$.`, r`$[AC]$ est le côté adjacent à l'angle $\theta$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Sinus d'un angle aigu connaissant son cosinus`, prompt: r`$\theta$ est un angle aigu tel que $\cos\theta = 0{,}6$. Que vaut $\sin\theta$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}8$`, r`$-0{,}8$`, r`$0{,}64$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Tangente déduite du sinus`, prompt: r`$\theta$ est un angle aigu tel que $\sin\theta = \dfrac{5}{13}$. Calculer la valeur exacte de $\tan\theta$.`, type: "numeric", answer: { type: "numeric", value: 0.4166666666666667 }, difficulty: 2 },
    { title: r`Longueur $AC$ exprimée en fonction de $x$`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $AB = 3x$ et $BC = 5x$, où $x$ est un réel strictement positif. Exprimer la longueur $AC$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "4*x", variable: "x" }, difficulty: 2 },
    { title: r`Hypoténuse connaissant le sinus`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $AC = 9$ et $\sin\widehat{ABC} = \dfrac{3}{4}$. Calculer la longueur $BC$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Pourquoi le cosinus ne dépend pas du triangle`, prompt: r`Pour un angle aigu $\theta$ donné, la valeur de $\cos\theta$ est la même dans tous les triangles rectangles ayant cet angle $\theta$. Pourquoi ?`, type: "qcm", options: [r`Parce que tous les triangles rectangles ont la même hypoténuse.`, r`Parce que le théorème de Pythagore donne $BA = AC$ dans tout triangle rectangle.`, r`Parce que le cosinus d'un angle aigu est toujours le même nombre, quel que soit l'angle.`, r`Parce que deux triangles rectangles ayant le même angle aigu $\theta$ sont semblables, donc leurs côtés homologues sont proportionnels : les rapports restent inchangés.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Projection du côté $AB$ sur l'hypoténuse`, prompt: r`$ABC$ est un triangle rectangle en $A$ avec $AB = 6$ et $AC = 8$. Le point $H$ est le pied de la hauteur issue de $A$ sur le segment $[BC]$. Calculer la longueur $BH$.`, type: "numeric", answer: { type: "numeric", value: 3.6 }, difficulty: 3 },
    { title: r`Propriétés du cosinus, du sinus et de la tangente`, prompt: r`Pour un angle aigu $\theta$, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$0 < \cos\theta < 1$ et $0 < \sin\theta < 1$`, r`$\cos^2\theta + \sin^2\theta = 1$`, r`$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$`, r`$\cos\theta + \sin\theta = 1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Aire d'un triangle rectangle connaissant un cosinus`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $BC = 30$ et $\cos\widehat{ABC} = \dfrac{3}{5}$. Calculer l'aire du triangle $ABC$.`, type: "numeric", answer: { type: "numeric", value: 216 }, difficulty: 3 },
    { title: r`Cosinus d'un angle dont la tangente vaut 2`, prompt: r`$\theta$ est un angle aigu tel que $\tan\theta = 2$. Que vaut $\cos\theta$ ?`, type: "qcm", options: [r`$\dfrac{1}{2}$`, r`$\dfrac{2}{\sqrt{5}}$`, r`$\dfrac{\sqrt{5}}{5}$`, r`$\dfrac{\sqrt{5}}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Hauteur et segments de l'hypoténuse`, prompt: r`$ABC$ est un triangle rectangle en $A$. Le point $H$ est le pied de la hauteur issue de $A$ sur $[BC]$, avec $BH = 4$ et $CH = 9$. Calculer $\tan\widehat{ABC}$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Vraies ou fausses affirmations sur un angle aigu`, prompt: r`$\theta$ désigne un angle aigu. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\tan\theta$ peut être supérieur à $1$.`, r`$\cos\theta$ peut être supérieur à $1$.`, r`$(\cos\theta + \sin\theta)^2 = 1 + 2\sin\theta\cos\theta$.`, r`$\cos^2\theta - \sin^2\theta = 1$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Sinus d'un angle avec un côté variable`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $BC = 10$ et $AB = x$, où $x$ est un réel vérifiant $0 < x < 10$. Exprimer $\sin\widehat{ABC}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "sqrt(100-x^2)/10", variable: "x" }, difficulty: 4 },
    { title: r`Cosinus au carré en fonction de la tangente`, prompt: r`$\theta$ est un angle aigu tel que $\tan\theta = x$, où $x$ est un réel strictement positif. Exprimer $\cos^2\theta$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "1/(1+x^2)", variable: "x" }, difficulty: 5 },
    { title: r`Produit du cosinus et du sinus connaissant leur somme`, prompt: r`$\theta$ est un angle aigu tel que $\cos\theta + \sin\theta = \dfrac{7}{5}$. Calculer $\cos\theta \times \sin\theta$.`, type: "numeric", answer: { type: "numeric", value: 0.48 }, difficulty: 5 },
    { title: r`Identités trigonométriques dérivées`, prompt: r`Pour un angle aigu $\theta$, parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sin^2\theta = 1 - \cos^2\theta$`, r`$\tan\theta \times \cos\theta = \sin\theta$`, r`$\dfrac{1}{\cos^2\theta} = 1 + \tan^2\theta$`, r`$\cos^2\theta = 1 + \sin^2\theta$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Hauteur d'un triangle rectangle 3-4-5`, prompt: r`$ABC$ est un triangle rectangle en $A$ avec $AB = 4$ et $AC = 3$. Le point $H$ est le pied de la hauteur issue de $A$ sur $[BC]$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$\cos\widehat{ABC} = \dfrac{3}{4}$`, r`$\sin\widehat{ABC} = \dfrac{4}{5}$`, r`$AH = \dfrac{12}{5}$`, r`$BH = \dfrac{9}{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-triangle-rectangle-s1": [
    { title: r`Lecture des longueurs sur le cercle trigonométrique`, prompt: r`Dans un repère orthonormé, $M$ est le point du cercle trigonométrique tel que l'angle $\widehat{IOM}$ mesure $\theta$ radians, avec $0 < \theta < \frac{\pi}{2}$. Le point $H$ est le projeté orthogonal de $M$ sur la droite $(OI)$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$OH = \sin\theta$ et $HM = \cos\theta$`, r`$OH = \cos\theta$ et $HM = \sin\theta$`, r`$OH = \tan\theta$ et $HM = 1$`, r`$OH = \cos\theta$ et $HM = \tan\theta$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Côté adjacent et cosinus dans un triangle rectangle`, prompt: r`Le triangle $KLM$ est rectangle en $L$ et son hypoténuse mesure $KM = 14$ cm. L'angle $\widehat{KML}$ mesure $\frac{\pi}{3}$ radians. Calculer la longueur $LM$, en centimètres.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Réglage de la calculatrice pour un angle en degrés`, prompt: r`Pour obtenir la valeur de $\cos(30^\circ)$ à la calculatrice, dans quel mode faut-il la régler ?`, type: "qcm", options: [r`En mode radians, car le cosinus se calcule toujours en radians.`, r`En mode radians, puis convertir le résultat en degrés.`, r`Dans n'importe quel mode, le résultat est le même.`, r`En mode degrés, car l'angle est donné en degrés.`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Valeur de sinus de pi sur trois`, prompt: r`Donner la valeur de $\sin\frac{\pi}{3}$ (la valeur exacte est attendue, un arrondi au millième est aussi accepté).`, type: "numeric", answer: { type: "numeric", value: 0.8660254037844386, tolerance: 0.0005 }, difficulty: 1 },
    { title: r`Aire d'un triangle rectangle avec un angle de pi sur quatre`, prompt: r`Le triangle $ABC$ est rectangle en $A$. Son hypoténuse mesure $BC = 10$ cm et l'angle $\widehat{ABC}$ mesure $\frac{\pi}{4}$ radians. Calculer l'aire du triangle $ABC$, en cm².`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 2 },
    { title: r`Égalités trigonométriques vraies pour un angle aigu`, prompt: r`Soit $\theta$ un angle aigu, c'est-à-dire $0 < \theta < \frac{\pi}{2}$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\cos\left(\frac{\pi}{2} - \theta\right) = \sin\theta$`, r`$\sin\left(\frac{\pi}{2} - \theta\right) = \sin\theta$`, r`$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$`, r`$\cos^2\theta + \sin^2\theta = 1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Calcul d'une expression avec les valeurs remarquables`, prompt: r`Calculer la valeur exacte de $A = \tan\frac{\pi}{4} + \cos\frac{\pi}{6} \times \sin\frac{\pi}{3}$.`, type: "numeric", answer: { type: "numeric", value: 1.75 }, difficulty: 2 },
    { title: r`Hauteur d'un triangle équilatéral de côté six`, prompt: r`Un triangle équilatéral a pour côté $6$ cm. Quelle est la longueur de l'une de ses hauteurs ?`, type: "qcm", options: [r`$3$ cm`, r`$3\sqrt{3}$ cm`, r`$6\sqrt{3}$ cm`, r`$3\sqrt{2}$ cm`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Vrai ou faux : comparaison de cosinus et de sinus`, prompt: r`Vrai ou faux ? Pour tout réel $\theta$ tel que $0 < \theta < \frac{\pi}{2}$, on a $\cos\theta < \sin\theta$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Aire du triangle formé sur le cercle trigonométrique`, prompt: r`Dans un repère orthonormé, $M$ est le point du cercle trigonométrique associé à l'angle $\theta = \frac{\pi}{3}$ et $H$ est le projeté orthogonal de $M$ sur la droite $(OI)$. Calculer l'aire du triangle $OIM$, arrondie au millième.`, type: "numeric", answer: { type: "numeric", value: 0.433, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Côté opposé exprimé en fonction d'une longueur x`, prompt: r`Le triangle $ABC$ est rectangle en $B$ et l'angle $\widehat{BAC}$ mesure $\frac{\pi}{3}$ radians. On note $AB = x$. Exprimer la longueur $BC$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x*sqrt(3)", variable: "x" }, difficulty: 3 },
    { title: r`Retrouver un angle à partir du quotient opposé sur adjacent`, prompt: r`Dans un triangle rectangle, un angle aigu $\theta$ a pour côté opposé $3$ cm et pour côté adjacent $3\sqrt{3}$ cm. Quelle est la valeur de $\theta$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{\pi}{2}$`, r`$\frac{\pi}{6}$`, r`$\frac{\pi}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Diagonale d'un losange et angle de pi sur trois`, prompt: r`$ABCD$ est un losange de côté $5$ cm tel que l'angle $\widehat{BAD}$ mesure $\frac{\pi}{3}$ radians. Les diagonales $[AC]$ et $[BD]$ se coupent au point $O$. Calculer $AC^2$.`, type: "numeric", answer: { type: "numeric", value: 75 }, difficulty: 4 },
    { title: r`Propriétés vraies pour tout angle aigu`, prompt: r`Soit $\theta$ un réel tel que $0 < \theta < \frac{\pi}{2}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sin\theta < 1$`, r`$\cos\theta > 1$`, r`$\sin\theta + \cos\theta \le 1$`, r`$\tan\theta \times \cos\theta = \sin\theta$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Aire d'un triangle sur le cercle avec un cosinus donné`, prompt: r`Dans un repère orthonormé, $M$ est le point du cercle trigonométrique associé à un angle $\theta \in \,]0\,;\frac{\pi}{2}[$ tel que $\cos\theta = \frac{3}{5}$. Calculer l'aire du triangle $OIM$.`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 4 },
    { title: r`Aire d'un triangle rectangle isocèle selon son hypoténuse`, prompt: r`Le triangle $ABC$ est rectangle et isocèle en $A$. Son hypoténuse mesure $BC = x$. Exprimer l'aire du triangle $ABC$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2/4", variable: "x" }, difficulty: 4 },
    { title: r`Hauteur d'une tour mesurée par deux angles de visée`, prompt: r`Au pied d'une tour verticale de sommet $S$ et de base $H$, un observateur situé en un point $A$ du sol mesure l'angle $\widehat{SAH} = 60^\circ$. Il recule de $20$ m en ligne droite jusqu'à un point $B$ et mesure alors l'angle $\widehat{SBH} = 30^\circ$. Calculer la hauteur $SH$ de la tour, arrondie au dixième de mètre.`, type: "numeric", answer: { type: "numeric", value: 17.3, tolerance: 0.05 }, difficulty: 5 },
    { title: r`Hauteur issue de l'angle droit en fonction de l'hypoténuse`, prompt: r`Le triangle $ABC$ est rectangle en $A$, son hypoténuse mesure $BC = r$ et l'angle $\widehat{ABC}$ mesure $\frac{\pi}{3}$ radians. Le point $H$ est le pied de la hauteur issue de $A$ sur la droite $(BC)$. Exprimer la longueur $AH$ en fonction de $r$.`, type: "expression", answer: { type: "expression", expected: "r*sqrt(3)/4", variable: "r" }, difficulty: 5 },
    { title: r`Longueur d'une base dans un trapèze rectangle`, prompt: r`$ABCD$ est un trapèze tel que les angles en $A$ et en $D$ soient droits, les droites $(DC)$ et $(AB)$ étant parallèles. On donne $AB = 10$ cm, $BC = 8$ cm et l'angle $\widehat{ABC} = 60^\circ$. Calculer la longueur $DC$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
    { title: r`Configuration dans un triangle équilatéral avec projection`, prompt: r`$ABC$ est un triangle équilatéral de côté $4$ cm. Le point $I$ est le milieu de $[BC]$ et $H$ est le projeté orthogonal de $I$ sur la droite $(AC)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$AI = 2\sqrt{3}$ cm`, r`$CH = 2$ cm`, r`$IH = \sqrt{3}$ cm`, r`$AH = 2$ cm`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-triangle-rectangle-s2": [
    { title: r`Côté adjacent d'un triangle rectangle`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $BC = 10$ cm et $\widehat{ABC} = 30^\circ$. Quelle est la longueur de $BA$ ?`, type: "qcm", options: [r`$5$ cm`, r`$5\sqrt{3}$ cm`, r`$10\sqrt{3}$ cm`, r`$\frac{10\sqrt{3}}{3}$ cm`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Côté opposé calculé par le sinus`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $BC = 12$ cm et $\widehat{ABC} = 40^\circ$. Calculer la longueur $AC$, arrondie au centième de centimètre.`, type: "numeric", answer: { type: "numeric", value: 7.71, tolerance: 0.005 }, difficulty: 1 },
    { title: r`Angle remarquable reconnu par son sinus`, prompt: r`Dans un triangle rectangle, l'hypoténuse mesure $14$ cm et le côté opposé à l'angle aigu $\theta$ mesure $7$ cm. Quelle est la mesure de l'angle $\theta$ en degrés ?`, type: "short", answer: { type: "short", accepted: ["30", "30 degres"] }, difficulty: 1 },
    { title: r`Côté opposé obtenu par la tangente`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $AB = 4$ cm et $\widehat{ABC} = 60^\circ$. Quelle est la longueur de $AC$ ?`, type: "qcm", options: [r`$4\sqrt{3}$ cm`, r`$\frac{4\sqrt{3}}{3}$ cm`, r`$2\sqrt{3}$ cm`, r`$8$ cm`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Retrouver l'hypoténuse avec le sinus`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $AC = 6$ cm et $\widehat{ABC} = 30^\circ$. Quelle est la longueur de l'hypoténuse $BC$ ?`, type: "qcm", options: [r`$3$ cm`, r`$4\sqrt{3}$ cm`, r`$12$ cm`, r`$6\sqrt{3}$ cm`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Angle entre un câble et le sol`, prompt: r`Un mât vertical de $7$ m est maintenu par un câble tendu du sommet du mât jusqu'à un piquet planté dans le sol à $5$ m du pied du mât. Calculer la mesure de l'angle entre le câble et le sol, arrondie au centième de degré.`, type: "numeric", answer: { type: "numeric", value: 54.46, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Toutes les mesures d'un triangle rectangle`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $BC = 8$ cm et $AB = 4$ cm. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\widehat{ABC} = 60^\circ$`, r`$AC = 4\sqrt{3}$ cm`, r`$\widehat{ACB} = 30^\circ$`, r`$AC = 4$ cm`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Exprimer l'hypoténuse avec le cosinus`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $\widehat{ABC} = 40^\circ$ et $AB = 5$ cm. Quelle expression donne la longueur $BC$, en cm ?`, type: "qcm", options: [r`$\dfrac{\cos 40^\circ}{5}$`, r`$5\cos 40^\circ$`, r`$\dfrac{5}{\sin 40^\circ}$`, r`$\dfrac{5}{\cos 40^\circ}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Cosinus après calcul de l'hypoténuse`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $AB = 5$ cm et $AC = 12$ cm. Quelle est la valeur de $\cos\widehat{ABC}$ ?`, type: "qcm", options: [r`$\dfrac{5}{13}$`, r`$\dfrac{12}{13}$`, r`$\dfrac{5}{12}$`, r`$\dfrac{12}{5}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Relations toujours vraies dans un triangle rectangle`, prompt: r`$ABC$ est un triangle rectangle en $A$ et $\widehat{ABC}$ est un angle aigu. Parmi les égalités suivantes, lesquelles sont toujours vraies ?`, type: "multi", options: [r`$BC = \dfrac{AB}{\cos\widehat{ABC}}$`, r`$AC = AB\tan\widehat{ABC}$`, r`$BC = \dfrac{AC}{\cos\widehat{ABC}}$`, r`$AB = BC\sin\widehat{ABC}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Angle remarquable reconnu par sa tangente`, prompt: r`Dans un triangle rectangle, l'angle aigu $\theta$ est tel que son côté opposé et son côté adjacent mesurent tous les deux $7$ cm. Quelle est la mesure de l'angle $\theta$ en degrés ?`, type: "short", answer: { type: "short", accepted: ["45", "45 degres", "pi/4"] }, difficulty: 3 },
    { title: r`Longueur horizontale d'une rampe`, prompt: r`Une rampe rectiligne de $4{,}6$ m de long permet de franchir une marche de $0{,}40$ m. Elle forme avec l'horizontale un angle $\alpha$. Calculer la longueur horizontale parcourue, arrondie au centième de mètre.`, type: "numeric", answer: { type: "numeric", value: 4.58, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Triangle isocèle et angles à la base`, prompt: r`$ABC$ est un triangle isocèle en $A$ tel que $AB = AC = 10$ cm et $BC = 12$ cm. On note $H$ le milieu de $[BC]$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$AH = 8$ cm`, r`$\cos\widehat{ABC} = 0{,}8$`, r`$\widehat{ABC} \approx 53{,}1^\circ$`, r`$\sin\widehat{BAH} = 0{,}6$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Aire d'un triangle rectangle en fonction de l'angle`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $BC = 10$ cm. On pose $x = \widehat{ABC}$ en radians, avec $0 < x < \frac{\pi}{2}$. Exprimer l'aire du triangle $ABC$, en cm², en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "50*sin(x)*cos(x)", variable: "x" }, difficulty: 4 },
    { title: r`Produit du sinus et du cosinus connaissant la tangente`, prompt: r`Un angle aigu $\theta$ vérifie $\tan\theta = \dfrac{3}{4}$. Sans calculatrice, calculer la valeur exacte de $\sin\theta \times \cos\theta$.`, type: "numeric", answer: { type: "numeric", value: 0.48 }, difficulty: 4 },
    { title: r`Angle au centre et corde d'un cercle`, prompt: r`Dans un cercle de centre $O$ et de rayon $5$ cm, une corde $[AB]$ mesure $8$ cm. Calculer la mesure de l'angle au centre $\widehat{AOB}$, arrondie au dixième de degré.`, type: "numeric", answer: { type: "numeric", value: 106.3, tolerance: 0.05 }, difficulty: 4 },
    { title: r`Aire maximale d'un triangle rectangle d'hypoténuse fixée`, prompt: r`$ABC$ est un triangle rectangle en $A$ d'hypoténuse $BC = 12$ cm. On pose $x = \widehat{ABC}$ avec $0 < x < \frac{\pi}{2}$. Exprimer l'aire du triangle $ABC$, en cm², en fonction de $x$, puis déterminer l'aire maximale que peut avoir ce triangle.`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 5 },
    { title: r`Hauteur d'une tour mesurée sous deux angles`, prompt: r`Un géomètre mesure l'angle d'élévation du sommet d'une tour verticale : depuis un point $A$ du sol, cet angle vaut $30^\circ$ ; en s'avançant de $40$ m en ligne droite vers la tour, depuis un point $B$, il vaut $45^\circ$. Calculer la hauteur de la tour, arrondie au centième de mètre.`, type: "numeric", answer: { type: "numeric", value: 54.64, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Longueur d'un côté dans un triangle non rectangle`, prompt: r`$ABC$ est un triangle tel que $AB = 8$ cm, $\widehat{ABC} = 45^\circ$ et $\widehat{ACB} = 30^\circ$. Calculer la longueur $BC$, arrondie au centième de centimètre.`, type: "numeric", answer: { type: "numeric", value: 15.45, tolerance: 0.005 }, difficulty: 6 },
    { title: r`Dénivelé d'une route à pente de 12 pour cent`, prompt: r`Une route rectiligne a une pente de $12\,\%$ : elle monte de $12$ m pour $100$ m parcourus horizontalement. Un cycliste parcourt $2$ km sur cette route. Calculer le dénivelé positif accumulé, arrondi au mètre près.`, type: "numeric", answer: { type: "numeric", value: 238, tolerance: 0.5 }, difficulty: 6 },
  ],
  "1re-trigonometrie-triangle-rectangle-s3": [
    { title: r`Définition de l'angle d'élévation`, prompt: r`Un observateur regarde le sommet d'une tour située au-dessus de lui : sa ligne de visée forme avec l'horizontale un angle aigu compris entre $0^\circ$ et $90^\circ$. Comment appelle-t-on cet angle ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["élévation"] }, difficulty: 1 },
    { title: r`Hauteur d'un arbre vu sous 45 degrés`, prompt: r`Un observateur placé au sol à $15$ m du pied d'un arbre, supposé vertical, voit le sommet de l'arbre sous un angle d'élévation de $45^\circ$. Quelle est la hauteur de l'arbre ?`, type: "qcm", options: [r`$15\sqrt{3}$ m`, r`$15$ m`, r`$15\sqrt{2}$ m`, r`$7{,}5$ m`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Échelle appuyée contre un mur`, prompt: r`Une échelle de $8$ m est appuyée contre un mur vertical. Elle forme avec le sol un angle de $30^\circ$. Quelle hauteur atteint le sommet de l'échelle sur le mur, en mètres ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Propriétés utiles dans un triangle rectangle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour un triangle rectangle ?`, type: "multi", options: [r`Pour un angle aigu $\theta$, on a $0 < \cos\theta < 1$.`, r`L'hypoténuse est toujours le côté le plus long du triangle.`, r`Un angle d'élévation peut mesurer plus de $90^\circ$.`, r`Pour un angle aigu $\theta$, on a $\tan\theta = \frac{\text{côté opposé}}{\text{côté adjacent}}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Hauteur d'un arbre avec la taille de l'observateur`, prompt: r`Un observateur dont les yeux sont à $1{,}60$ m du sol se place à $10$ m du pied d'un arbre vertical. Il mesure l'angle d'élévation du sommet de l'arbre : $45^\circ$. Quelle est la hauteur de l'arbre, en mètres ?`, type: "numeric", answer: { type: "numeric", value: 11.6 }, difficulty: 2 },
    { title: r`Distance horizontale d'un avion en vol`, prompt: r`Un avion vole à $1\,200$ m d'altitude. Le pilote voit un point du sol sous un angle de dépression de $60^\circ$. Quelle est la distance horizontale entre l'avion et ce point ?`, type: "qcm", options: [r`$400\sqrt{3}$ m`, r`$600\sqrt{3}$ m`, r`$600$ m`, r`$1\,200\sqrt{3}$ m`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Angle d'inclinaison d'un toboggan`, prompt: r`Un toboggan mesure $5$ m le long de sa pente et son sommet culmine à $3$ m au-dessus du sol. Quelle est la mesure de l'angle formé par la pente avec le sol, arrondie au degré ?`, type: "qcm", options: [r`$31^\circ$`, r`$37^\circ$`, r`$53^\circ$`, r`$45^\circ$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Vérifier des affirmations sur les angles de visée`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le côté opposé à l'angle $\theta$ est l'hypoténuse du triangle.`, r`L'angle de dépression se mesure entre la verticale et la ligne de visée.`, r`Si l'hypoténuse mesure $10$ et $\theta = 30^\circ$, le côté adjacent à $\theta$ mesure $5\sqrt{3}$.`, r`Si le côté opposé à $\theta$ mesure $6$ et l'hypoténuse $12$, alors $\theta = 30^\circ$.`], answer: { type: "multi", correct: [2, 3] }, difficulty: 2 },
    { title: r`Angle d'un hauban avec le sol`, prompt: r`Un mât vertical de $12$ m est maintenu par un hauban tendu du sommet du mât jusqu'à un point du sol situé à $5$ m du pied du mât. Quelle est la mesure de l'angle formé par le hauban avec le sol, arrondie au dixième de degré ?`, type: "numeric", answer: { type: "numeric", value: 67.4, tolerance: 0.05 }, difficulty: 3 },
    { title: r`Distance horizontale exprimée en fonction de la hauteur`, prompt: r`Un arbre vertical mesure $x$ mètres de haut. Un observateur placé au sol, à une distance horizontale $d$ de l'arbre, voit son sommet sous un angle d'élévation de $30^\circ$. Exprimer la distance horizontale $d$, en mètres, en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "sqrt(3)*x", variable: "x" }, difficulty: 3 },
    { title: r`Hauteur d'un pylône vue sous un angle avec la verticale`, prompt: r`Un câble de $30$ m relie le sommet d'un pylône vertical à un point du sol. Le câble forme avec la verticale du pylône un angle de $40^\circ$. Quelle est la hauteur du pylône, arrondie au dixième de mètre ?`, type: "qcm", options: [r`$19{,}3$ m`, r`$25{,}2$ m`, r`$35{,}8$ m`, r`$23{,}0$ m`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Sinus d'un angle dans un triangle 5-12-13`, prompt: r`Dans le triangle $ABC$ rectangle en $B$, on a $AC = 13$ cm et $AB = 5$ cm. Quelle est la valeur de $\sin(\widehat{ACB})$ ?`, type: "qcm", options: [r`$\dfrac{5}{13}$`, r`$\dfrac{12}{13}$`, r`$\dfrac{5}{12}$`, r`$\dfrac{12}{5}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Hauteur d'un arbre après rapprochement`, prompt: r`Un observateur voit le sommet d'un arbre vertical sous un angle d'élévation $\theta$ tel que $\tan\theta = \frac{3}{4}$. Il s'approche de $7$ m de l'arbre : l'angle d'élévation devient alors $45^\circ$. Quelle est la hauteur de l'arbre ?`, type: "qcm", options: [r`$28$ m`, r`$9{,}3$ m`, r`$21$ m`, r`$5{,}25$ m`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Hauteur d'un immeuble vue du sommet d'une tour`, prompt: r`Du sommet d'une tour de $50$ m de haut, on voit le pied d'un immeuble sous un angle de dépression de $60^\circ$ et le sommet du même immeuble sous un angle de dépression de $35^\circ$. L'immeuble et la tour sont verticaux. Quelle est la hauteur de l'immeuble, arrondie au dixième de mètre ?`, type: "numeric", answer: { type: "numeric", value: 29.8, tolerance: 0.05 }, difficulty: 4 },
    { title: r`Pylône maintenu par deux câbles`, prompt: r`Un pylône vertical de $12$ m est maintenu par deux câbles tendus depuis son sommet jusqu'au sol, de part et d'autre du pied du pylône. Chaque câble forme avec le sol un angle de $60^\circ$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Chaque câble mesure $8\sqrt{3}$ m.`, r`Chaque câble mesure $24$ m.`, r`La distance entre les deux points d'ancrage au sol est $8\sqrt{3}$ m.`, r`L'angle entre les deux câbles, au sommet du pylône, mesure $60^\circ$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Hauteur d'une tour vue sous deux angles de dépression`, prompt: r`Du sommet $S$ d'une tour de hauteur $h$, on voit deux points $A$ et $B$ du sol, alignés avec le pied $H$ de la tour et situés du même côté de $H$. Les angles de dépression vers $A$ et vers $B$ mesurent respectivement $45^\circ$ et $30^\circ$, et $AB = 20$ m. Quelle est la hauteur $h$ de la tour, arrondie au centième de mètre ?`, type: "numeric", answer: { type: "numeric", value: 27.320508075688775, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Hauteur du socle d'une statue`, prompt: r`Un observateur, dont les yeux sont au niveau du sol, voit le bas d'une statue posée sur un socle vertical sous un angle d'élévation de $30^\circ$, et le haut de la statue sous un angle d'élévation de $60^\circ$. La statue mesure $10$ m de haut. Quelle est la hauteur du socle, en mètres ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Hauteur d'un triangle non rectangle`, prompt: r`Soit $ABC$ un triangle tel que $AB = 10$ cm, $\widehat{BAC} = 30^\circ$ et $\widehat{ABC} = 45^\circ$. Soit $H$ le pied de la hauteur issue de $C$ dans le triangle $ABC$. Calculer la longueur $CH$, arrondie au centième de centimètre.`, type: "numeric", answer: { type: "numeric", value: 3.66, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Distance entre deux bornes vues par un drone`, prompt: r`Un drone vole à altitude constante, à $120$ m au-dessus d'un terrain horizontal. Il vise deux bornes $A$ et $B$ situées au sol, de part et d'autre de la verticale du drone. Les angles de dépression mesurés vers $A$ et vers $B$ sont respectivement $35^\circ$ et $50^\circ$. Quelle est la distance $AB$ entre les deux bornes, arrondie au mètre ?`, type: "numeric", answer: { type: "numeric", value: 272, tolerance: 0.5 }, difficulty: 6 },
    { title: r`Hauteur d'un arbre mesurée en reculant`, prompt: r`Un observateur dont les yeux sont à $1{,}65$ m du sol mesure l'angle d'élévation du sommet d'un arbre vertical : $42^\circ$. Il recule de $10$ m en s'éloignant de l'arbre et mesure alors un angle d'élévation de $32^\circ$. Quelle est la hauteur de l'arbre, arrondie au dixième de mètre ?`, type: "numeric", answer: { type: "numeric", value: 22.1, tolerance: 0.05 }, difficulty: 6 },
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
  "1re-trigonometrie-longueur-arc-s0": [
    r`**Étape 1 — Appliquer la définition du radian.**
Par définition, un angle au centre de $1$ radian intercepte, sur un cercle de rayon $r$, un arc de longueur égale au rayon, soit $r$. La proposition B est donc la bonne.

**Étape 2 — Écarter les autres propositions.**
Un arc de longueur $\dfrac{r}{2}$ correspondrait à un angle de $\dfrac{1}{2}$ radian (A). Un arc de longueur $2r$ correspondrait à un angle de $2$ radians (C). Un arc de longueur $\pi r$ est un demi-cercle, intercepté par un angle de $\pi$ radians, pas de $1$ radian (D).

> **Conclusion.** La bonne réponse est la proposition B : « $r$ ».`,
    r`**Étape 1 — Écrire la formule de conversion.**
Pour passer des radians aux degrés, on multiplie par $\dfrac{180}{\pi}$ :
$$\theta_{\text{deg}} = \frac{180}{\pi}\,\theta_{\text{rad}}.$$

**Étape 2 — Remplacer $\theta_{\text{rad}}$ par $\dfrac{3\pi}{4}$.**
$$\theta_{\text{deg}} = \frac{180}{\pi}\times\frac{3\pi}{4} = \frac{180\times 3}{4} = \frac{540}{4} = 135.$$
Les $\pi$ se simplifient.

**Étape 3 — Vérifier.**
Réciproquement, $135^\circ$ correspond à $135\times\dfrac{\pi}{180} = \dfrac{3\pi}{4}$ radians, ce qui confirme le résultat.

> **Conclusion.** La mesure en degrés est $\boxed{135}$ degrés.`,
    r`**Étape 1 — Reconnaître la définition.**
Le radian est la mesure d'un angle au centre qui intercepte, sur un cercle de rayon $r$, un arc de longueur égale au rayon $r$. Cette définition ne dépend pas du cercle choisi : si l'on double le rayon, la longueur interceptée double aussi.

**Étape 2 — Écarter l'autre unité usuelle.**
Le degré correspond à un partage du tour complet en $360$ parts égales : sa définition ne fait pas intervenir la longueur d'un arc. L'unité demandée est donc le radian.

> **Conclusion.** L'unité de mesure est le « radian ».`,
    r`**Étape 1 — Rappeler la formule de conversion.**
Pour convertir des degrés en radians, on multiplie par $\dfrac{\pi}{180}$ :
$$\theta_{\text{rad}} = \frac{\pi}{180}\,\theta_{\text{deg}}.$$

**Étape 2 — Vérifier chaque égalité.**
- A : $30^\circ$ donne $30\times\dfrac{\pi}{180} = \dfrac{\pi}{6}$ rad : égalité correcte.
- B : $45^\circ$ donne $45\times\dfrac{\pi}{180} = \dfrac{\pi}{4}$ rad, et non $\dfrac{\pi}{3}$ rad : B est fausse.
- C : $60^\circ$ donne $60\times\dfrac{\pi}{180} = \dfrac{\pi}{3}$ rad : égalité correcte.
- D : $90^\circ$ donne $90\times\dfrac{\pi}{180} = \dfrac{\pi}{2}$ rad : égalité correcte.

**Étape 3 — Conclure.**
Les égalités correctes sont donc A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $30^\circ = \dfrac{\pi}{6}$ rad », la proposition C : « $60^\circ = \dfrac{\pi}{3}$ rad » et la proposition D : « $90^\circ = \dfrac{\pi}{2}$ rad ».`,
    r`**Étape 1 — Écrire la formule de conversion.**
Pour convertir des radians en degrés, on multiplie par $\dfrac{180}{\pi}$ :
$$\theta_{\text{deg}} = \frac{180}{\pi}\,\theta_{\text{rad}}.$$

**Étape 2 — Calculer.**
$$\theta_{\text{deg}} = \frac{180}{\pi}\times\frac{5\pi}{12} = \frac{180\times 5}{12} = \frac{900}{12} = 75.$$

**Étape 3 — Vérifier.**
$75^\circ$ correspondent à $75\times\dfrac{\pi}{180} = \dfrac{5\pi}{12}$ radians. Le résultat est cohérent.

> **Conclusion.** La mesure en degrés est $\boxed{75}$ degrés.`,
    r`**Étape 1 — Interpréter le signe.**
Un angle est positif dans le sens trigonométrique (anti-horaire) et négatif dans le sens opposé. Ainsi $-\dfrac{\pi}{3}$ radians correspond à une rotation de $60^\circ$ dans le sens des aiguilles d'une montre : A est vraie, B est fausse.

**Étape 2 — Vérifier les autres affirmations.**
$\dfrac{\pi}{2}$ radians $= \dfrac{180^\circ}{2} = 90^\circ$, et comme la mesure est positive, la rotation se fait dans le sens trigonométrique : C est vraie. Enfin, en radians un angle est un nombre réel : il peut être négatif, donc D est fausse (l'angle $-\dfrac{\pi}{3}$ radians en est un contre-exemple).

**Étape 3 — Conclure.**
Seules A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un angle de $-\dfrac{\pi}{3}$ radians correspond à une rotation de $60^\circ$ dans le sens des aiguilles d'une montre. » et la proposition C : « Un angle de $\dfrac{\pi}{2}$ radians correspond à une rotation de $90^\circ$ dans le sens trigonométrique. ».`,
    r`**Étape 1 — Utiliser la proportionnalité.**
On sait que $180^\circ$ correspondent à $\pi$ radians. Donc $150^\circ$ correspondent à
$$\theta_{\text{rad}} = \frac{\pi}{180}\times 150 = \frac{150\pi}{180} = \frac{5\pi}{6}\text{ rad}.$$

**Étape 2 — Écarter les distracteurs.**
$\dfrac{2\pi}{3}$ rad $= 120^\circ$, $\dfrac{3\pi}{4}$ rad $= 135^\circ$ et $\dfrac{7\pi}{6}$ rad $= 210^\circ$. Aucune de ces valeurs ne correspond à $150^\circ$.

**Étape 3 — Vérifier.**
$\dfrac{5\pi}{6}$ rad $= \dfrac{5\times 180}{6} = 150^\circ$. La proposition A est donc correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{5\pi}{6}$ rad ».`,
    r`**Étape 1 — Convertir $2$ radians en degrés.**
$$\theta_{\text{deg}} = \frac{180}{\pi}\times 2 = \frac{360}{\pi} \approx 114{,}59^\circ.$$
En effet $\pi \approx 3{,}1416$, donc $360 \div \pi \approx 114{,}59$.

**Étape 2 — Comparer avec $100^\circ$.**
$114{,}59^\circ > 100^\circ$ : un angle de $2$ radians est bien plus grand qu'un angle de $100^\circ$.

**Étape 3 — Vérification par l'autre conversion.**
$100^\circ$ correspondent à $\dfrac{100\pi}{180} = \dfrac{5\pi}{9} \approx 1{,}745$ rad, et $2 > 1{,}745$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Relier angle, rayon et longueur d'arc.**
La définition du radian repose sur une proportionnalité : sur un cercle de rayon $r$, un angle de $1$ radian intercepte un arc de longueur $r$ ; un angle de $2$ radians intercepte donc un arc de longueur $2r$. Plus généralement, la longueur de l'arc est proportionnelle au rayon.

**Étape 2 — Calculer avec le nouveau rayon.**
Le rayon est multiplié par $3$ (de $r$ à $3r$). Or la définition ne dépend pas du cercle choisi : si l'on triple le rayon, la longueur interceptée triple aussi. On obtient $3 \times 2r = 6r$.

**Étape 3 — Écarter les distracteurs.**
$2r$ est la longueur sur le cercle initial (A) ; $3r$ est le nouveau rayon, pas l'arc (B) ; $9r$ viendrait d'un facteur $3^2$ qui n'a pas lieu d'être ici (C).

> **Conclusion.** La bonne réponse est la proposition D : « $6r$ ».`,
    r`**Étape 1 — Relier longueur d'arc, rayon et angle.**
Sur un cercle de rayon $r$, un angle au centre de $1$ radian intercepte un arc de longueur $r$. Par proportionnalité, un angle de $1{,}5$ radian intercepte un arc de longueur $1{,}5\,r$.

**Étape 2 — Poser l'équation et résoudre.**
On sait que cet arc mesure $9$ cm, donc
$$1{,}5\,r = 9 \quad\text{soit}\quad r = \frac{9}{1{,}5} = \frac{90}{15} = 6.$$

**Étape 3 — Vérifier.**
Sur un cercle de rayon $6$ cm, un angle de $1{,}5$ radian intercepte un arc de longueur $6 \times 1{,}5 = 9$ cm. Le rayon est donc bien $6$ cm.

> **Conclusion.** Le rayon du cercle est $\boxed{6}$ cm.`,
    r`**Étape 1 — Examiner A et B.**
A : par définition, sur un cercle de rayon $5$ cm, un angle de $1$ radian intercepte un arc de longueur égale au rayon, soit $5$ cm : A est vraie. B : si le rayon double, la longueur interceptée double aussi (la définition du radian ne dépend pas du cercle choisi) : B est vraie.

**Étape 2 — Examiner C et D.**
C : un tour complet correspond à un arc de longueur $2\pi r$, soit $2\pi$ radians : C est vraie. D : $\pi$ radians correspondent à $180^\circ$, c'est-à-dire à un demi-tour (demi-cercle), pas à un tour complet : D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un angle de $1$ radian intercepte sur un cercle de rayon $5$ cm un arc de longueur $5$ cm. », la proposition B : « Si l'on double le rayon du cercle, la longueur de l'arc intercepté par un même angle double aussi. » et la proposition C : « Un tour complet correspond à un arc de longueur $2\pi r$ et à un angle de $2\pi$ radians. ».`,
    r`**Étape 1 — Convertir la valeur absolue.**
On convertit d'abord $\dfrac{5\pi}{9}$ radians en degrés :
$$\frac{180}{\pi}\times\frac{5\pi}{9} = \frac{180\times 5}{9} = 20\times 5 = 100.$$
Donc $\dfrac{5\pi}{9}$ radians correspondent à $100^\circ$.

**Étape 2 — Tenir compte du signe.**
L'angle mesure $-\dfrac{5\pi}{9}$ radians : son signe est négatif, ce qui signifie que la rotation se fait dans le sens inverse du sens trigonométrique (sens des aiguilles d'une montre). Sa mesure en degrés est donc $-100^\circ$.

**Étape 3 — Vérifier.**
$-\dfrac{5\pi}{9}$ rad $= -\dfrac{5\times 180}{9}^\circ = -100^\circ$. Le calcul est cohérent.

> **Conclusion.** La mesure en degrés est $\boxed{-100}$ degrés.`,
    r`**Étape 1 — Traduire l'angle en longueur d'arc.**
Sur un cercle de rayon $x$, un angle de $1$ radian intercepte un arc de longueur $x$. Par proportionnalité (la définition du radian ne dépend pas du cercle choisi), un angle de $4$ radians intercepte un arc de longueur $4 \times x$.

**Étape 2 — Écrire l'expression demandée.**
La longueur de l'arc, en centimètres, est donc
$$\ell = 4x.$$
Il s'agit d'une fonction linéaire du rayon $x$ : si le rayon double, la longueur de l'arc double aussi.

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 3$ cm, on obtient $\ell = 4 \times 3 = 12$ cm, ce qui est cohérent avec un arc quatre fois plus long que le rayon.

> **Conclusion.** La longueur de l'arc est $\boxed{\ell = 4x}$ (en centimètres).`,
    r`**Étape 1 — Écrire la formule de conversion.**
$$\theta_{\text{deg}} = \frac{180}{\pi}\,\theta_{\text{rad}} = \frac{180}{\pi}\times\frac{13\pi}{15}.$$

**Étape 2 — Simplifier le calcul.**
Les $\pi$ se simplifient et $\dfrac{180}{15} = 12$, donc
$$\theta_{\text{deg}} = 13 \times 12 = 156^\circ.$$

**Étape 3 — Écarter les distracteurs.**
$144^\circ = \dfrac{4\pi}{5}$ rad, $150^\circ = \dfrac{5\pi}{6}$ rad et $168^\circ = \dfrac{14\pi}{15}$ rad : aucune de ces mesures ne correspond à $\dfrac{13\pi}{15}$ radians. La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « $156^\circ$ ».`,
    r`**Étape 1 — Exprimer l'angle plat en radians.**
Un angle plat correspond à un demi-tour, soit $180^\circ$, c'est-à-dire $\pi$ radians.

**Étape 2 — Comparer $3$ et $\pi$.**
On sait que $\pi \approx 3{,}1416$, donc $3 < \pi$. Un angle de $3$ radians mesure donc moins de $\pi$ radians, c'est-à-dire moins que l'angle plat.

**Étape 3 — Vérification en degrés.**
$3$ radians correspondent à $\dfrac{180}{\pi}\times 3 = \dfrac{540}{\pi} \approx 171{,}9^\circ$, et $171{,}9^\circ < 180^\circ$. L'angle de $3$ radians ne dépasse pas l'angle plat : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Déterminer l'angle décrit.**
L'angle au centre vaut $-\dfrac{2\pi}{5}$ radians. Le signe négatif indique seulement le sens de parcours (sens horaire) ; la longueur d'arc, toujours positive, dépend de la valeur absolue de l'angle, soit $\dfrac{2\pi}{5}$ radians.

**Étape 2 — Calculer la longueur de l'arc.**
Sur un cercle de rayon $r$, un angle de $\theta$ radians (avec $\theta > 0$) intercepte un arc de longueur $\ell = r\theta$. Ici $r = 10$ cm et $\theta = \dfrac{2\pi}{5}$, donc
$$\ell = 10 \times \frac{2\pi}{5} = 4\pi \approx 12{,}566.$$

**Étape 3 — Arrondir.**
Au centième, on obtient $12{,}57$ cm (la troisième décimale est $6$, donc on arrondit par excès).

> **Conclusion.** La longueur d'arc parcourue est d'environ $\boxed{12.57}$ cm.`,
    r`**Étape 1 — Convertir l'angle en radians.**
L'angle au centre vaut $15^\circ$. Or $180^\circ$ correspondent à $\pi$ radians, donc
$$15^\circ = \frac{15\pi}{180} = \frac{\pi}{12}\text{ rad}.$$

**Étape 2 — Calculer la longueur de l'arc.**
Sur une sphère de rayon $R = 6\,400$ km, la longueur de l'arc de méridien intercepté par un angle au centre $\theta$ (en radians) est $\ell = R\theta$. Ainsi
$$\ell = 6\,400 \times \frac{\pi}{12} = \frac{1\,600\pi}{3} \approx 1\,675{,}5\text{ km}.$$

**Étape 3 — Arrondir au kilomètre.**
La valeur exacte est $\dfrac{1\,600\pi}{3} \approx 1\,675{,}52$ km. Comme la première décimale est $5$, on arrondit à l'unité supérieure : $1\,676$ km.

> **Conclusion.** La distance entre les deux villes est d'environ $\boxed{1676}$ km.`,
    r`**Étape 1 — Traduire « deux tours complets » en radians.**
Un tour complet correspond à $2\pi$ radians. Deux tours complets correspondent donc à
$$2 \times 2\pi = 4\pi\text{ radians}.$$

**Étape 2 — Encadrer $4\pi$ par deux entiers consécutifs.**
On sait que $\pi \approx 3{,}14159$, donc $4\pi \approx 12{,}566$. Ainsi $12 < 4\pi < 13$.

**Étape 3 — Trouver le plus petit entier qui convient.**
Un angle de $12$ radians est plus petit que $4\pi$ radians (il ne dépasse pas deux tours) ; un angle de $13$ radians est plus grand que $4\pi$ radians. Le plus petit entier naturel cherché est donc $n = 13$.

**Étape 4 — Vérifier en degrés.**
$13$ radians $\approx 744{,}8^\circ > 720^\circ = 2 \times 360^\circ$, alors que $12$ radians $\approx 687{,}5^\circ < 720^\circ$.

> **Conclusion.** La bonne réponse est la proposition D : « $13$ ».`,
    r`**Étape 1 — Calculer l'angle du premier déplacement.**
Sur un cercle de rayon $r = 6$ cm, un arc de longueur $\ell$ parcouru dans le sens trigonométrique correspond à un angle orienté $\theta = \dfrac{\ell}{r}$. Pour $\ell_1 = 3\pi$ cm :
$$\theta_1 = +\frac{3\pi}{6} = +\frac{\pi}{2}\text{ rad}.$$

**Étape 2 — Calculer l'angle du second déplacement.**
Le second arc, de longueur $6\pi$ cm, est parcouru dans le sens inverse : l'angle est négatif.
$$\theta_2 = -\frac{6\pi}{6} = -\pi\text{ rad}.$$

**Étape 3 — Additionner les angles orientés.**
$$\theta = \theta_1 + \theta_2 = \frac{\pi}{2} - \pi = -\frac{\pi}{2}\text{ rad}.$$

**Étape 4 — Convertir en degrés.**
$$-\frac{\pi}{2}\text{ rad} = -\frac{180^\circ}{2} = -90^\circ.$$
Le mobile a donc décrit au total un quart de tour dans le sens horaire.

> **Conclusion.** La mesure en degrés de l'angle orienté total est $\boxed{-90}$ degrés.`,
    r`**Étape 1 — Analyser A.**
$$\left\lvert-\frac{3\pi}{5}\right\rvert \text{ rad} = \frac{3\times 180^\circ}{5} = \frac{540^\circ}{5} = 108^\circ.$$
L'angle mesure donc $-108^\circ$ : A est vraie.

**Étape 2 — Analyser B.**
L'angle est négatif : il est orienté dans le sens inverse du sens trigonométrique (sens horaire). L'arc n'est donc pas parcouru dans le sens trigonométrique : B est fausse.

**Étape 3 — Analyser C et D.**
La longueur de l'arc intercepté par un angle de mesure absolue $\theta$ radians sur un cercle de rayon $r$ vaut $\ell = r\theta$. Ici
$$\ell = 10 \times \frac{3\pi}{5} = 6\pi\text{ cm}.$$
C est vraie. Pour obtenir $10\pi$ cm, il faudrait un angle de mesure absolue $\pi$ radians, soit un demi-tour : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'angle mesure $-108^\circ$. » et la proposition C : « La longueur de l'arc est $6\pi$ cm. ».`,
  ],
  "1re-trigonometrie-longueur-arc-s1": [
    r`**Étape 1 — Appliquer la formule de la longueur d'un arc.**
Sur un cercle de rayon $r$, un angle au centre de mesure $\theta$ radians intercepte un arc de longueur
$$L = r\,\theta.$$
Ici, $r = 6$ cm et $\theta = \frac{\pi}{4}$ rad : les données sont bien dans les unités requises.

**Étape 2 — Effectuer le calcul.**
$$L = 6 \times \frac{\pi}{4} = \frac{6\pi}{4} = \frac{3\pi}{2}\ \text{cm}.$$
On obtient $L \approx 4{,}71$ cm. C'est cohérent : $\frac{\pi}{4}$ rad est la moitié d'un quart de tour, et un quart de tour sur ce cercle mesure $\frac{2\pi \times 6}{4} = 3\pi$ cm, dont la moitié vaut $\frac{3\pi}{2}$ cm.

**Étape 3 — Éliminer les autres propositions.**
A vaut $\frac{3\pi}{4}$ cm : c'est $3 \times \frac{\pi}{4}$, obtenu avec un rayon de $3$ cm au lieu de $6$ cm. B vaut $\frac{\pi}{24}$ cm : c'est $\frac{\pi}{4}$ divisé par $6$ au lieu d'être multiplié par $6$. D vaut $24\pi$ cm : c'est $6 \times 4\pi$, obtenu en multipliant par $4\pi$ au lieu de $\frac{\pi}{4}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{3\pi}{2}$ cm ».`,
    r`**Étape 1 — Isoler l'angle dans la formule $L = r\,\theta$.**
La longueur d'un arc de cercle de rayon $r$ intercepté par un angle au centre de $\theta$ radians vaut $L = r\,\theta$. En divisant chaque membre par $r$ (ici $r = 6 \neq 0$), on obtient
$$\theta = \frac{L}{r}.$$

**Étape 2 — Calculer la mesure en radians.**
On remplace $L$ et $r$ par leurs valeurs :
$$\theta = \frac{15}{6} = 2{,}5\ \text{rad}.$$

**Étape 3 — Vérifier.**
En reportant dans la formule initiale, $r\,\theta = 6 \times 2{,}5 = 15$ cm : on retrouve bien la longueur de l'arc. À titre indicatif, $2{,}5$ rad représente environ $2{,}5 \times \frac{180}{\pi} \approx 143{,}2^\circ$.

> **Conclusion.** La mesure de l'angle au centre est $\boxed{2.5}$ rad.`,
    r`**Étape 1 — Identifier les données.**
Le cercle a pour rayon $r = 7$ cm et l'angle au centre mesure $\theta = 2$ radians. La longueur de l'arc intercepté est donc donnée par la formule $L = r\,\theta$, à condition d'exprimer l'angle en radians, ce qui est bien le cas ici.

**Étape 2 — Calculer la longueur de l'arc.**
On multiplie le rayon par la mesure de l'angle :
$$L = 7 \times 2 = 14\ \text{cm}.$$

**Étape 3 — Conclure sur l'affirmation.**
La longueur obtenue est exactement celle annoncée dans l'énoncé, $14$ cm. L'affirmation est donc vraie : un angle de $2$ radians intercepte bien un arc de $14$ cm sur un cercle de rayon $7$ cm.

> **Conclusion.** L'arc mesure bien $14$ cm : la réponse est « vrai ».`,
    r`**Étape 1 — Repérer la formule adaptée.**
L'angle est donné en radians ($\theta = 1{,}6$ rad), on peut donc appliquer directement la relation $L = r\,\theta$ avec le rayon $r = 4{,}5$ cm.

**Étape 2 — Calculer la longueur de l'arc.**
$$L = 4{,}5 \times 1{,}6.$$
On peut décomposer : $4{,}5 \times 1{,}6 = 4{,}5 \times 1 + 4{,}5 \times 0{,}6 = 4{,}5 + 2{,}7 = 7{,}2$. Ainsi, $L = 7{,}2$ cm.

**Étape 3 — Éliminer les autres propositions.**
A vaut $2{,}8125$ cm : c'est le quotient $\frac{4{,}5}{1{,}6}$, obtenu en divisant le rayon par l'angle. B vaut $6{,}1$ cm : c'est la somme $4{,}5 + 1{,}6$. C vaut $0{,}72$ cm : c'est le résultat d'une erreur de virgule ($0{,}45 \times 1{,}6$). Seule la proposition D donne le bon produit.

> **Conclusion.** La bonne réponse est la proposition D : « $7{,}2$ cm ».`,
    r`**Étape 1 — Convertir l'angle en radians.**
La formule $L = r\,\theta$ n'est valable que si $\theta$ est exprimé en radians. On convertit donc $40^\circ$ :
$$\theta = 40 \times \frac{\pi}{180} = \frac{40\pi}{180} = \frac{2\pi}{9}\ \text{rad}.$$

**Étape 2 — Calculer la longueur de l'arc.**
Avec $r = 9$ cm :
$$L = 9 \times \frac{2\pi}{9} = 2\pi\ \text{cm} \approx 6{,}28\ \text{cm}.$$

**Étape 3 — Éliminer les autres propositions.**
A vaut $\frac{2\pi}{9}$ cm : c'est seulement la mesure de l'angle en radians, sans multiplication par le rayon. C vaut $\pi$ cm, valeur qui ne correspond à aucun calcul correct. D vaut $18\pi$ cm : c'est $9 \times 2\pi$, obtenu en oubliant de diviser l'angle par $9$ après la conversion. La longueur exacte est bien $2\pi$ cm.

> **Conclusion.** La bonne réponse est la proposition B : « $2\pi$ cm ».`,
    r`**Étape 1 — Isoler le rayon dans la formule $L = r\,\theta$.**
L'angle est exprimé en radians ($\theta = \frac{2\pi}{3}$ rad), donc la relation $L = r\,\theta$ s'applique directement. Comme $\theta \neq 0$, on divise par $\theta$ :
$$r = \frac{L}{\theta}.$$

**Étape 2 — Calculer le rayon.**
On remplace $L = 8\pi$ cm et $\theta = \frac{2\pi}{3}$ :
$$r = \frac{8\pi}{\frac{2\pi}{3}} = 8\pi \times \frac{3}{2\pi} = \frac{24}{2} = 12\ \text{cm}.$$

**Étape 3 — Vérifier.**
Avec $r = 12$ cm et $\theta = \frac{2\pi}{3}$ rad, on retrouve $L = 12 \times \frac{2\pi}{3} = 8\pi$ cm, ce qui correspond bien à la longueur annoncée. Le rayon du cercle est donc $12$ cm.

> **Conclusion.** Le rayon du cercle est $\boxed{12}$ cm.`,
    r`**Étape 1 — Rappeler la formule et sa signification.**
Sur un cercle de rayon $r$, un angle au centre de $\theta$ radians intercepte un arc de longueur $L = r\,\theta$. Cette longueur est donc proportionnelle à $\theta$ et à $r$.

**Étape 2 — Examiner chaque affirmation.**
A : si $\theta$ devient $2\theta$ à rayon inchangé, $L$ devient $r \times 2\theta = 2L$ : la longueur double, A est vraie.
B : si $r$ devient $2r$ à angle inchangé, $L$ devient $2r\theta = 2L$ : la longueur est multipliée par $2$, et non par $4$. B est fausse.
C : pour $\theta$ fixé, $L = \theta \times r$ est bien proportionnelle au rayon $r$ : C est vraie.
D : en remplaçant $\theta$ par $2\pi$, on obtient $L = r \times 2\pi = 2\pi r$, longueur d'un tour complet : D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si l'on double la mesure $\theta$ de l'angle sans changer le rayon, la longueur de l'arc double. », la proposition C : « À angle au centre fixé, la longueur de l'arc est proportionnelle au rayon du cercle. » et la proposition D : « Pour $\theta = 2\pi$ radians, la formule $L = r\theta$ redonne la longueur $2\pi r$ d'un tour complet. ».`,
    r`**Étape 1 — Convertir l'angle en radians.**
L'angle au centre vaut $3^\circ$. En radians, cela donne
$$\theta = 3 \times \frac{\pi}{180} = \frac{3\pi}{180} = \frac{\pi}{60}\ \text{rad}.$$

**Étape 2 — Appliquer la formule $L = R\,\theta$.**
Le méridien est un cercle de rayon $R = 6\,400$ km. L'arc correspondant à l'angle $\theta$ a donc pour longueur
$$L = 6\,400 \times \frac{\pi}{60} = \frac{6\,400\pi}{60} = \frac{320\pi}{3}\ \text{km}.$$

**Étape 3 — Donner la valeur arrondie.**
On a $\frac{320\pi}{3} \approx 335{,}10$ km. Le chiffre des dixièmes est $1$, donc l'arrondi au kilomètre est $335$ km. On peut vérifier avec l'ordre de grandeur du cours : $1^\circ$ correspond à environ $111{,}7$ km sur ce globe, et $3 \times 111{,}7 = 335{,}1$ km.

> **Conclusion.** La longueur de l'arc de méridien est d'environ $\boxed{335}$ km.`,
    r`**Étape 1 — Déterminer l'angle décrit par la grande aiguille.**
La grande aiguille parcourt un tour complet, soit $360^\circ$ ou $2\pi$ radians, en $60$ minutes. En $20$ minutes, elle décrit donc le tiers d'un tour :
$$\theta = \frac{20}{60} \times 2\pi = \frac{2\pi}{3}\ \text{rad},$$
ce qui correspond bien à $120^\circ$.

**Étape 2 — Calculer la longueur de l'arc.**
L'extrémité de l'aiguille décrit un arc de cercle de rayon $r = 12$ cm, intercepté par l'angle $\theta = \frac{2\pi}{3}$ rad :
$$L = r\,\theta = 12 \times \frac{2\pi}{3} = 4 \times 2\pi = 8\pi\ \text{cm} \approx 25{,}13\ \text{cm}.$$

**Étape 3 — Éliminer les autres propositions.**
A vaut $4\pi$ cm : c'est la longueur obtenue pour un angle de $\frac{\pi}{3}$ rad, soit $10$ minutes. B vaut $6\pi$ cm : elle correspond à un quart de tour ($\frac{\pi}{2}$ rad, soit $15$ minutes). C vaut $12\pi$ cm : c'est $12 \times \pi$, donc un arc de $\pi$ radians (un demi-tour). La longueur exacte est $8\pi$ cm, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $8\pi$ cm ».`,
    r`**Étape 1 — Calculer l'angle en radians.**
La formule $L = r\,\theta$ donne, avec $L = 10$ cm et $r = 8$ cm :
$$\theta = \frac{L}{r} = \frac{10}{8} = 1{,}25\ \text{rad}.$$

**Étape 2 — Convertir en degrés.**
Un angle de $\pi$ radians vaut $180^\circ$ ; par proportionnalité, $\theta$ radians valent $\theta \times \frac{180}{\pi}$ degrés. Donc
$$\theta_{\text{deg}} = 1{,}25 \times \frac{180}{\pi} = \frac{225}{\pi} \approx 71{,}6197^\circ.$$

**Étape 3 — Arrondir au dixième et vérifier.**
Le chiffre des centièmes est $1$, donc l'arrondi au dixième est $71{,}6^\circ$. Vérification : $71{,}6^\circ$ correspond à $71{,}6 \times \frac{\pi}{180} \approx 1{,}2496$ rad, et $8 \times 1{,}2496 \approx 9{,}997$ cm, proche de $10$ cm.

> **Conclusion.** La mesure de l'angle au centre est d'environ $\boxed{71.6}$ degrés.`,
    r`**Étape 1 — Traduire les tours complets en radians.**
Un tour complet correspond à un angle de $2\pi$ radians. En $5$ tours, la roue tourne donc d'un angle total
$$\theta = 5 \times 2\pi = 10\pi\ \text{rad}.$$

**Étape 2 — Relier la distance parcourue à la longueur d'arc.**
Lorsque la roue roule sans glisser, la distance parcourue par son centre est égale à la longueur de l'arc de cercle développé sur le sol : c'est la longueur d'un arc de rayon $r = 30$ cm intercepté par l'angle total $\theta$. Ainsi
$$L = r\,\theta = 30 \times 10\pi = 300\pi\ \text{cm}.$$

**Étape 3 — Donner la valeur arrondie au centimètre.**
On a $300\pi \approx 942{,}48$ cm. La partie décimale $0{,}48$ est inférieure à $0{,}5$, donc l'arrondi au centimètre est $942$ cm. On peut aussi raisonner par tour : la circonférence vaut $2\pi \times 30 = 60\pi \approx 188{,}5$ cm, et $5 \times 188{,}5 = 942{,}5$ cm.

> **Conclusion.** Le centre de la roue a parcouru environ $\boxed{942}$ cm.`,
    r`**Étape 1 — Déterminer l'angle au centre commun.**
Sur le cercle de rayon $5$ cm, l'arc de longueur $L = 7$ cm est intercepté par l'angle $\theta$ tel que $L = 5\,\theta$. Ainsi
$$\theta = \frac{7}{5} = 1{,}4\ \text{rad}.$$

**Étape 2 — Exprimer la longueur d'arc sur un cercle de rayon $x$.**
Le même angle $\theta$ intercepte, sur un cercle de rayon $x$ cm, un arc de longueur
$$L(x) = x\,\theta = \frac{7}{5}\,x = 1{,}4\,x = \frac{7x}{5}.$$

**Étape 3 — Vérifier et interpréter.**
On retrouve bien $L(5) = \frac{7 \times 5}{5} = 7$ cm pour $x = 5$. Pour $x = 9$, on obtient $L(9) = \frac{63}{5} = 12{,}6$ cm : à angle fixé, la longueur de l'arc est proportionnelle au rayon.

> **Conclusion.** La longueur de l'arc est $L(x) = \boxed{7x/5}$ (en cm).`,
    r`**Étape 1 — Exprimer chaque longueur en centimètres.**
La formule $L = r\,\theta$ exige un angle en radians. On convertit les angles donnés en degrés : $120^\circ = 120 \times \frac{\pi}{180} = \frac{2\pi}{3}$ rad et $90^\circ = \frac{\pi}{2}$ rad.

**Étape 2 — Calculer les quatre longueurs.**
Arc rouge : $L_1 = 6 \times \frac{3\pi}{4} = \frac{18\pi}{4} = \frac{9\pi}{2} \approx 14{,}14$ cm.
Arc bleu : $L_2 = 10 \times 1{,}4 = 14$ cm.
Arc vert : $L_3 = 6{,}5 \times \frac{2\pi}{3} = \frac{13\pi}{3} \approx 13{,}61$ cm.
Arc jaune : $L_4 = 8 \times \frac{\pi}{2} = 4\pi \approx 12{,}57$ cm.

**Étape 3 — Comparer et classer.**
On a $14{,}14 > 14 > 13{,}61 > 12{,}57$ : l'arc rouge est le plus long, devant l'arc bleu de très peu. Les arcs vert et jaune sont plus courts. La bonne réponse est donc la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « l'arc rouge ».`,
    r`**Étape 1 — Convertir l'angle de $72^\circ$ en radians.**
$$\theta = 72 \times \frac{\pi}{180} = \frac{72\pi}{180} = \frac{2\pi}{5}\ \text{rad}.$$
L'affirmation A est donc vraie.

**Étape 2 — Calculer la longueur de l'arc.**
Avec $r = 10$ cm et $\theta = \frac{2\pi}{5}$ rad :
$$L = r\,\theta = 10 \times \frac{2\pi}{5} = 4\pi\ \text{cm} \approx 12{,}57\ \text{cm}.$$
L'affirmation B est vraie.

**Étape 3 — Tester les deux dernières affirmations.**
C : la nouvelle longueur vaut $L' = (2r) \times \frac{\theta}{2} = r\,\theta = L$. La longueur est inchangée, et non divisée par deux : C est fausse.
D : pour $L = 5\pi$ cm et $r = 10$ cm, $\theta = \frac{L}{r} = \frac{5\pi}{10} = \frac{\pi}{2}$ rad, soit $\frac{180}{2} = 90^\circ$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La mesure de l'angle au centre est $\frac{2\pi}{5}$ rad. », la proposition B : « La longueur de l'arc est $4\pi$ cm. » et la proposition D : « Pour obtenir un arc de longueur $5\pi$ cm sur ce même cercle, il faut un angle au centre de $90^\circ$. ».`,
    r`**Étape 1 — Traduire les variations en coefficients.**
Augmenter $\theta$ de $20\,\%$ revient à le multiplier par $1 + \frac{20}{100} = 1{,}2$. Diminuer $r$ de $20\,\%$ revient à le multiplier par $1 - \frac{20}{100} = 0{,}8$. Notons $\theta' = 1{,}2\,\theta$ et $r' = 0{,}8\,r$ les nouvelles valeurs.

**Étape 2 — Exprimer la nouvelle longueur d'arc.**
La longueur initiale est $L = r\,\theta$. La nouvelle longueur vaut
$$L' = r'\,\theta' = 0{,}8\,r \times 1{,}2\,\theta = 0{,}8 \times 1{,}2 \times r\,\theta = 0{,}96\,L.$$

**Étape 3 — Calculer le pourcentage de variation.**
On a $L' = L \times (1 - 0{,}04)$ : la longueur a diminué de $4\,\%$, ce qui correspond à un pourcentage de variation égal à $-4$. La baisse d'un facteur $0{,}8$ ne compense pas la hausse d'un facteur $1{,}2$, car $0{,}96 < 1$.

> **Conclusion.** Le pourcentage de variation de la longueur de l'arc est $\boxed{-4}$.`,
    r`**Étape 1 — Isoler la mesure de l'angle.**
Sur un cercle de rayon $r$, la longueur d'un arc intercepté par un angle au centre de $\theta$ radians vaut $L = r\,\theta$. Ici $L = 30$ cm et $r = 2x + 3$ cm, donc
$$\theta(x) = \frac{L}{r} = \frac{30}{2x + 3}.$$

**Étape 2 — Justifier que l'expression est bien définie.**
Comme $x > 0$, on a $2x + 3 > 3 > 0$ : le rayon est strictement positif et le quotient $\frac{30}{2x + 3}$ est bien défini pour tout $x > 0$.

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 1$, le rayon vaut $2 \times 1 + 3 = 5$ cm, et la formule donne $\theta(1) = \frac{30}{5} = 6$ rad. On vérifie que $5 \times 6 = 30$ cm : la longueur de l'arc est bien retrouvée.

> **Conclusion.** La mesure de l'angle au centre est $\theta(x) = \boxed{30/(2x+3)}$ rad.`,
    r`**Étape 1 — Poser les inconnues.**
Notons $r$ le rayon du petit cercle et $R$ celui du grand cercle. On sait que $R = r + 4$. Les deux arcs sont interceptés par le même angle au centre $\theta$ (en radians), donc
$$r\,\theta = 10 \qquad\text{et}\qquad R\,\theta = (r + 4)\,\theta = 15.$$

**Étape 2 — Déterminer l'angle au centre.**
En soustrayant la première égalité de la seconde :
$$(r + 4)\,\theta - r\,\theta = 15 - 10 \iff 4\,\theta = 5 \iff \theta = \frac{5}{4} = 1{,}25\ \text{rad}.$$
L'angle mesure $1{,}25$ rad : C est vraie, D est fausse.

**Étape 3 — Déterminer les rayons.**
On a $r = \frac{10}{\theta} = \frac{10}{1{,}25} = 8$ cm : A est vraie. Puis $R = r + 4 = 12$ cm, et non $14$ cm : B est fausse. Vérification : $12 \times 1{,}25 = 15$ cm.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le rayon du petit cercle mesure $8$ cm. » et la proposition C : « L'angle au centre mesure $1{,}25$ rad. ».`,
    r`**Étape 1 — Calculer l'angle total de la grande roue.**
Un tour complet correspond à $2\pi$ radians. La grande roue effectue $5$ tours complets, donc elle tourne d'un angle total
$$\theta_G = 5 \times 2\pi = 10\pi\ \text{rad}.$$

**Étape 2 — Calculer la longueur d'arc développée par la grande roue.**
La grande roue a pour rayon $r_G = 12$ cm. La longueur d'arc parcourue par un point de sa circonférence vaut
$$L = r_G\,\theta_G = 12 \times 10\pi = 120\pi\ \text{cm}.$$

**Étape 3 — En déduire l'angle total de la petite roue.**
Sans glissement, la petite roue développe la même longueur d'arc $L = 120\pi$ cm. Son rayon est $r_P = 8$ cm, donc son angle total vérifie $8\,\theta_P = 120\pi$, soit
$$\theta_P = \frac{120\pi}{8} = 15\pi\ \text{rad}.$$

**Étape 4 — Convertir en nombre de tours.**
Chaque tour vaut $2\pi$ radians, donc la petite roue effectue $\frac{15\pi}{2\pi} = 7{,}5$ tours. On vérifie la cohérence : le rayon de la petite roue est $\frac{8}{12} = \frac{2}{3}$ de celui de la grande, elle tourne donc $\frac{3}{2} = 1{,}5$ fois plus vite, et $5 \times 1{,}5 = 7{,}5$.

> **Conclusion.** La petite roue effectue $\boxed{7.5}$ tours.`,
    r`**Étape 1 — Calculer l'écart de latitude.**
Les deux villes sont sur le même méridien : l'arc qui les sépare correspond donc à l'écart de leurs latitudes, soit
$$\Delta\varphi = 50{,}0 - 41{,}5 = 8{,}5^\circ.$$

**Étape 2 — Convertir cet écart en radians.**
$$\Delta\varphi = 8{,}5 \times \frac{\pi}{180} = \frac{17\pi}{360}\ \text{rad} \approx 0{,}14835\ \text{rad}.$$

**Étape 3 — Appliquer la formule $L = R\,\theta$.**
Le méridien est un cercle de rayon $R = 6\,371$ km, donc
$$L = 6\,371 \times \frac{17\pi}{360} \approx 6\,371 \times 0{,}148353 \approx 945{,}16\ \text{km}.$$

**Étape 4 — Arrondir et vérifier.**
Au kilomètre près, la distance est $945$ km. On peut contrôler avec le repère du cours : $1^\circ$ de latitude vaut environ $6\,371 \times \frac{\pi}{180} \approx 111{,}2$ km, et $8{,}5 \times 111{,}2 = 945{,}2$ km, ce qui confirme le résultat.

> **Conclusion.** La distance entre les deux villes le long du méridien est d'environ $\boxed{945}$ km.`,
    r`**Étape 1 — Exprimer la longueur d'un tour de piste.**
Un tour est formé de deux lignes droites et de deux demi-cercles. Un demi-cercle est un arc de rayon $r$ intercepté par un angle de $\pi$ radians : sa longueur vaut $\pi r$. Les deux demi-cercles ont donc une longueur totale de $2\pi r$. Ainsi, la longueur d'un tour de rayon $r$ est
$$P(r) = 2 \times 84{,}39 + 2\pi r.$$

**Étape 2 — Calculer la différence entre les deux couloirs.**
Le rayon passe de $r_1 = 36{,}8$ m à $r_2 = 36{,}8 + 1{,}1 = 37{,}9$ m. Les lignes droites sont identiques et s'annulent dans la différence :
$$P(r_2) - P(r_1) = 2\pi(r_2 - r_1) = 2\pi \times 1{,}1 = 2{,}2\pi\ \text{m}.$$

**Étape 3 — Donner la valeur arrondie au centimètre.**
On a $2{,}2\pi \approx 6{,}9115$ m. Au centimètre près, le tour extérieur dépasse le tour intérieur de $6{,}91$ m. Vérification : le tour intérieur mesure $168{,}78 + 2\pi \times 36{,}8 \approx 400{,}00$ m et le tour extérieur $168{,}78 + 2\pi \times 37{,}9 \approx 406{,}91$ m.

> **Conclusion.** Un tour du couloir extérieur dépasse un tour du couloir intérieur d'environ $\boxed{6.91}$ m.`,
  ],
  "1re-trigonometrie-longueur-arc-s2": [
    r`**Étape 1 — Rappeler la formule du périmètre.**
Le périmètre d'un secteur de rayon $r$ et d'angle au centre $\theta$ radians est la somme de la longueur de l'arc $L=r\theta$ et des deux rayons :
$$\mathcal{P}=r\theta+2r=r(\theta+2).$$

**Étape 2 — Remplacer par les valeurs.**
Ici $r=9$ et $\theta=1{,}5$, donc
$$\mathcal{P}=9\times(1{,}5+2)=9\times 3{,}5=31{,}5.$$

**Étape 3 — Vérifier.**
L'arc mesure $9\times 1{,}5=13{,}5$ cm ; en ajoutant les deux rayons, on retrouve $13{,}5+2\times 9=13{,}5+18=31{,}5$ cm.

> **Conclusion.** Le périmètre du secteur est $\boxed{31.5}$ cm.`,
    r`**Étape 1 — Appliquer la formule de l'aire.**
L'aire d'un secteur de rayon $r$ et d'angle $\theta$ radians vaut $\mathcal{A}=\frac{1}{2}r^2\theta$.

**Étape 2 — Calculer.**
Avec $r=2$ et $\theta=\frac{3\pi}{4}$ :
$$\mathcal{A}=\frac{1}{2}\times 2^2\times\frac{3\pi}{4}=\frac{1}{2}\times 4\times\frac{3\pi}{4}=\frac{3\pi}{2}.$$

**Étape 3 — Éliminer les autres propositions.**
A correspond à $r^2\theta=3\pi$ (oubli du $\frac{1}{2}$) ; B correspond à $\frac{1}{2}r\theta=\frac{3\pi}{4}$ (le rayon n'est pas au carré) ; D correspond à $2r^2\theta=6\pi$ (multiplication par $2$ au lieu d'une division par $2$).

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{3\pi}{2}$ ».`,
    r`**Étape 1 — Écrire l'équation donnée par le périmètre.**
Le périmètre du secteur vaut $\mathcal{P}=r(\theta+2)$. Avec $r=5$ et $\mathcal{P}=12$ :
$$5(\theta+2)=12.$$

**Étape 2 — Isoler l'angle.**
On divise les deux membres par $5$ : $\theta+2=\frac{12}{5}=2{,}4$, puis $\theta=2{,}4-2=0{,}4$ rad.

**Étape 3 — Vérifier.**
L'arc mesure $5\times 0{,}4=2$ cm et le périmètre vaut $2+2\times 5=12$ cm, ce qui correspond bien à l'énoncé.

> **Conclusion.** L'angle au centre mesure $\boxed{0.4}$ radian.`,
    r`**Étape 1 — Exprimer la longueur de l'arc.**
Pour un secteur de rayon $r$ et d'angle au centre $\theta$ radians, l'arc mesure $L=r\theta$.

**Étape 2 — Relier l'aire à la longueur de l'arc.**
L'aire du secteur vaut
$$\mathcal{A}=\frac{1}{2}r^2\theta=\frac{1}{2}r\times(r\theta)=\frac{1}{2}rL.$$
On obtient bien la moitié du produit du rayon par la longueur de l'arc, par analogie avec l'aire d'un triangle $\frac{1}{2}\times\text{base}\times\text{hauteur}$.

**Étape 3 — Conclure.**
L'égalité $\mathcal{A}=\frac{1}{2}rL$ est vraie pour tout secteur angulaire ; l'affirmation est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Convertir l'angle en radians.**
La formule de l'aire exige un angle en radians :
$$\theta=120\times\frac{\pi}{180}=\frac{2\pi}{3}\ \text{rad}.$$

**Étape 2 — Appliquer la formule de l'aire.**
Avec $r=9$ et $\theta=\frac{2\pi}{3}$ :
$$\mathcal{A}=\frac{1}{2}r^2\theta=\frac{1}{2}\times 9^2\times\frac{2\pi}{3}=\frac{1}{2}\times 81\times\frac{2\pi}{3}=27\pi.$$

**Étape 3 — Donner la valeur arrondie.**
$27\pi\approx 84{,}823$ cm$^2$, donc l'aire arrondie au centième est $84{,}82$ cm$^2$. Utiliser $120$ à la place de $\theta$ aurait donné un résultat absurde : l'angle doit être en radians.

> **Conclusion.** L'aire du secteur est $\boxed{84{,}82}$ cm$^2$.`,
    r`**Étape 1 — Écrire la relation entre aire, rayon et angle.**
On a $\mathcal{A}=\frac{1}{2}r^2\theta$. Ici $r=4$ et $\mathcal{A}=12$, donc
$$12=\frac{1}{2}\times 4^2\times\theta=8\theta.$$

**Étape 2 — Résoudre.**
On divise par $8$ : $\theta=\frac{12}{8}=1{,}5$ rad.

**Étape 3 — Éliminer les autres propositions.**
B correspond à l'oubli du $\frac{1}{2}$ dans la formule ($16\theta=12$ donne $0{,}75$) ; C correspond à l'utilisation de $r$ au lieu de $r^2$ ($\frac{1}{2}\times 4\times\theta=12$ donne $6$) ; D cumule l'oubli du $\frac{1}{2}$ et une division supplémentaire par $2$.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}5$ rad ».`,
    r`**Étape 1 — Utiliser la formule avec la longueur d'arc.**
L'aire d'un secteur s'écrit $\mathcal{A}=\frac{1}{2}rL$, où $L$ est la longueur de l'arc et $r$ le rayon.

**Étape 2 — Remplacer par les données.**
Ici $r=x$ et $L=6$, donc
$$\mathcal{A}=\frac{1}{2}\times x\times 6=3x.$$

**Étape 3 — Vérifier la cohérence.**
L'aire est proportionnelle au rayon, ce qui est logique puisque l'arc est fixé : en doublant le rayon, on double l'aire. Pour $x=2$ cm, la formule donne $6$ cm$^2$, et en effet $\frac{1}{2}\times 2\times 6=6$.

> **Conclusion.** L'aire du secteur est $\boxed{3x}$ cm$^2$.`,
    r`**Étape 1 — Vérifier le périmètre.**
Le périmètre d'un secteur est la somme de l'arc $L=r\theta$ et des deux rayons : $\mathcal{P}=r\theta+2r=r(\theta+2)$. La proposition A est vraie.

**Étape 2 — Vérifier les formules de l'aire.**
L'aire est proportionnelle à l'angle : $\mathcal{A}=\frac{\theta}{2\pi}\times\pi r^2=\frac{1}{2}r^2\theta$. La proposition B est fausse (il manque le facteur $\frac{1}{2}$). La proposition C est vraie car $\frac{1}{2}rL=\frac{1}{2}r\times r\theta=\frac{1}{2}r^2\theta$.

**Étape 3 — Réfuter D.**
La proposition D omet un rayon : $r\theta+r$ ne compte que l'arc et un seul rayon. Seules A et C sont exactes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathcal{P}=r(\theta+2)$ » et la proposition C : « $\mathcal{A}=\dfrac{1}{2}rL$ ».`,
    r`**Étape 1 — Trouver le rayon.**
Le périmètre vaut $\mathcal{P}=r(\theta+2)$. Avec $\theta=1$ et $\mathcal{P}=15$ :
$$r(1+2)=15,\quad\text{soit}\quad 3r=15,\quad\text{donc}\quad r=5\ \text{cm}.$$

**Étape 2 — Calculer l'aire.**
$$\mathcal{A}=\frac{1}{2}r^2\theta=\frac{1}{2}\times 5^2\times 1=\frac{25}{2}=12{,}5\ \text{cm}^2.$$

**Étape 3 — Vérifier.**
L'arc mesure $5\times 1=5$ cm ; le périmètre est $5+2\times 5=15$ cm et l'aire $\frac{1}{2}\times 5\times 5=12{,}5$ cm$^2$. Les deux données de l'énoncé sont bien respectées.

> **Conclusion.** L'aire du secteur est $\boxed{12.5}$ cm$^2$.`,
    r`**Étape 1 — Traduire l'énoncé en équation.**
Le périmètre vaut $\mathcal{P}=r\theta+2r$ et l'arc vaut $L=r\theta$. La condition $\mathcal{P}=2L$ donne
$$r\theta+2r=2r\theta.$$

**Étape 2 — Résoudre en tenant compte de $r>0$.**
En retranchant $r\theta$ aux deux membres : $2r=r\theta$. Comme $r\neq 0$, on divise par $r$ : $\theta=2$ rad.

**Étape 3 — Éliminer les autres propositions.**
A est l'inverse de la bonne valeur ; B donnerait $L=r$ et $\mathcal{P}=3r=3L$, donc $\mathcal{P}\neq 2L$ ; C donnerait $\mathcal{P}=r(\pi+2)$, différent de $2L=2\pi r$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ rad ».`,
    r`**Étape 1 — Exprimer la longueur de l'arc.**
Le périmètre vaut $x(\theta+2)=28$, donc $x\theta=28-2x$ : la longueur de l'arc est $L=28-2x$.

**Étape 2 — Utiliser la formule de l'aire.**
$$\mathcal{A}=\frac{1}{2}rL=\frac{1}{2}\,x(28-2x)=\frac{1}{2}\,x\times 2(14-x)=x(14-x)=14x-x^2.$$

**Étape 3 — Contrôler le résultat.**
Pour $x=7$ cm : $L=28-14=14$ cm, $\theta=\frac{14}{7}=2$ rad et $\mathcal{A}=\frac{1}{2}\times 7^2\times 2=49$ cm$^2$. La formule donne $14\times 7-7^2=98-49=49$, ce qui est cohérent.

> **Conclusion.** L'aire du secteur est $\boxed{14x-x^2}$ cm$^2$.`,
    r`**Étape 1 — Étudier la longueur de l'arc.**
Initialement $L=r\theta$. Après transformation, $r'=2r$ et $\theta'=\frac{\theta}{2}$, donc
$$L'=r'\theta'=2r\times\frac{\theta}{2}=r\theta=L.$$
La longueur de l'arc est inchangée : A est vraie.

**Étape 2 — Étudier l'aire.**
$$\mathcal{A}'=\frac{1}{2}(r')^2\theta'=\frac{1}{2}\times 4r^2\times\frac{\theta}{2}=r^2\theta=2\times\left(\frac{1}{2}r^2\theta\right)=2\mathcal{A}.$$
L'aire est doublée : B est vraie et C est fausse.

**Étape 3 — Étudier le périmètre.**
$\mathcal{P}'=2r\left(\frac{\theta}{2}+2\right)=r\theta+4r$, alors que $\mathcal{P}=r\theta+2r$. Le périmètre augmente de $2r$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La longueur de son arc est inchangée. » et la proposition B : « Son aire est doublée. ».`,
    r`**Étape 1 — Exprimer l'aire en fonction du rayon.**
Pour un rayon $r$ en cm, le périmètre donne $L=24-2r$, avec $0<r<12$. Alors
$$\mathcal{A}=\frac{1}{2}rL=\frac{1}{2}r(24-2r)=12r-r^2.$$

**Étape 2 — Mettre sous forme canonique.**
$$12r-r^2=36-(r-6)^2.$$
Comme $(r-6)^2\ge 0$, on a $\mathcal{A}\le 36$, avec égalité si et seulement si $r=6$.

**Étape 3 — Vérifier que le maximum est atteint.**
Pour $r=6$ cm : $L=24-12=12$ cm et $\theta=\frac{L}{r}=2$ rad, angle bien compris entre $0$ et $2\pi$. L'aire vaut alors $\frac{1}{2}\times 36\times 2=36$ cm$^2$.

> **Conclusion.** La plus grande aire possible est $\boxed{36}$ cm$^2$.`,
    r`**Étape 1 — Exprimer l'aire en fonction du rayon.**
Notons $r$ le rayon en cm. Le périmètre donne $L=22-2r$, donc
$$\mathcal{A}=\frac{1}{2}r(22-2r)=11r-r^2.$$

**Étape 2 — Résoudre l'équation $\mathcal{A}=30$.**
$$11r-r^2=30\iff r^2-11r+30=0\iff (r-5)(r-6)=0.$$
Il y a donc deux rayons possibles : $r=5$ cm ou $r=6$ cm.

**Étape 3 — Calculer les angles correspondants.**
Si $r=5$ cm, alors $L=22-10=12$ cm et $\theta=\frac{12}{5}=2{,}4$ rad. Si $r=6$ cm, alors $L=22-12=10$ cm et $\theta=\frac{10}{6}=\frac{5}{3}\approx 1{,}67$ rad. Les deux angles appartiennent à $]0\,;\,2\pi[$, et le plus grand vaut $2{,}4$ rad.

> **Conclusion.** La plus grande valeur possible de l'angle au centre est $\boxed{2.4}$ rad.`,
    r`**Étape 1 — Exprimer le rayon en fonction de $x$.**
Le périmètre vaut $r(x+2)=18$, donc
$$r=\frac{18}{x+2}.$$

**Étape 2 — Remplacer dans la formule de l'aire.**
$$\mathcal{A}=\frac{1}{2}r^2x=\frac{1}{2}\times\left(\frac{18}{x+2}\right)^2\times x=\frac{1}{2}\times\frac{324x}{(x+2)^2}=\frac{162x}{(x+2)^2}.$$

**Étape 3 — Vérifier sur un cas particulier.**
Pour $x=2$ rad : $r=\frac{18}{4}=4{,}5$ cm et $\mathcal{A}=\frac{1}{2}\times 4{,}5^2\times 2=20{,}25$ cm$^2$. La formule donne $\frac{162\times 2}{(2+2)^2}=\frac{324}{16}=20{,}25$, ce qui est cohérent.

> **Conclusion.** L'aire du secteur est $\boxed{162x/(x+2)^2}$ cm$^2$.`,
    r`**Étape 1 — Calculer le périmètre imposé.**
Le périmètre du disque de rayon $10$ cm vaut $2\pi\times 10=20\pi$ cm. Le périmètre du secteur est donc égal à $10\pi$ cm.

**Étape 2 — Déterminer l'angle au centre.**
On résout $10(\theta+2)=10\pi$, d'où $\theta+2=\pi$ et $\theta=\pi-2$ rad. Comme $0<\pi-2<2\pi$, ce secteur existe bien.

**Étape 3 — Calculer et arrondir l'aire.**
$$\mathcal{A}=\frac{1}{2}\times 10^2\times(\pi-2)=50(\pi-2)\approx 57{,}08\ \text{cm}^2.$$
L'aire arrondie à l'unité est donc $57$ cm$^2$.

> **Conclusion.** L'aire du secteur est $\boxed{57}$ cm$^2$ (valeur exacte $50(\pi-2)$ cm$^2$).`,
    r`**Étape 1 — Exprimer le périmètre en fonction du rayon.**
L'aire vaut $\frac{1}{2}r^2\theta=8$, donc $\theta=\frac{16}{r^2}$. Le périmètre est alors
$$\mathcal{P}=r\theta+2r=\frac{16}{r}+2r.$$

**Étape 2 — Minorer le périmètre.**
Pour tout $r>0$,
$$\mathcal{P}-8\sqrt{2}=2r-8\sqrt{2}+\frac{16}{r}=\left(\sqrt{2r}-\frac{4}{\sqrt{r}}\right)^2\ge 0.$$
On a donc $\mathcal{P}\ge 8\sqrt{2}$.

**Étape 3 — Vérifier que la borne est atteinte.**
Il y a égalité lorsque $\sqrt{2r}=\frac{4}{\sqrt{r}}$, soit $2r=\frac{16}{r}$, donc $r^2=8$ et $r=2\sqrt{2}$ cm. Alors $\theta=\frac{16}{8}=2$ rad, angle valide, et le périmètre vaut bien $8\sqrt{2}$ cm.

> **Conclusion.** Le périmètre minimal vaut $\boxed{8\sqrt{2}}$ cm.`,
    r`**Étape 1 — Traduire l'égalité des périmètres.**
Les périmètres valent $r\theta+2r$ et $R\varphi+2R$. Leur égalité donne
$$r\theta-R\varphi=2(R-r).$$

**Étape 2 — Traduire l'égalité des aires.**
Les aires valent $\frac{1}{2}r^2\theta$ et $\frac{1}{2}R^2\varphi$. Leur égalité donne $r^2\theta=R^2\varphi$, soit $r(r\theta)=R(R\varphi)$. En posant $L=r\theta$ et $L'=R\varphi$, on obtient $L'=\frac{rL}{R}$.

**Étape 3 — Résoudre le système.**
En remplaçant dans la première égalité : $L-\frac{rL}{R}=2(R-r)$, soit $L\times\frac{R-r}{R}=2(R-r)$. Comme $R\neq r$, on simplifie par $R-r$ : $L=2R$, puis $L'=\frac{r\times 2R}{R}=2r$. Ainsi $\theta=\frac{L}{r}=\frac{2R}{r}$ et $\varphi=\frac{L'}{R}=\frac{2r}{R}$, d'où
$$\theta\varphi=\frac{2R}{r}\times\frac{2r}{R}=4.$$

**Étape 4 — Vérifier sur un exemple.**
Pour $r=2$ et $R=4$ : $\theta=4$ rad et $\varphi=1$ rad donnent la même aire $8$ cm$^2$, le même périmètre $12$ cm et un produit égal à $4$.

> **Conclusion.** Le produit $\theta\varphi$ est constant et vaut « 4 ».`,
    r`**Étape 1 — Convertir l'angle en radians.**
$$\theta=72\times\frac{\pi}{180}=\frac{2\pi}{5}\ \text{rad}.$$

**Étape 2 — Calculer l'aire comme différence de deux aires de secteurs.**
Le grand secteur a pour aire $\frac{1}{2}\times 10^2\times\frac{2\pi}{5}=20\pi$ cm$^2$ et le petit secteur a pour aire $\frac{1}{2}\times 4^2\times\frac{2\pi}{5}=\frac{16\pi}{5}$ cm$^2$.

**Étape 3 — Soustraire et arrondir.**
$$\mathcal{A}=20\pi-\frac{16\pi}{5}=\frac{100\pi-16\pi}{5}=\frac{84\pi}{5}\approx 52{,}78\ \text{cm}^2.$$
L'aire arrondie à l'unité est donc $53$ cm$^2$.

> **Conclusion.** L'aire de la portion de couronne est $\boxed{53}$ cm$^2$ (soit $\frac{84\pi}{5}$ cm$^2$ exactement).`,
    r`**Étape 1 — Étudier le demi-disque.**
Son périmètre vaut $r_1(\pi+2)=30$, donc $r_1=\frac{30}{\pi+2}\approx 5{,}835$ cm. Son aire est
$$\mathcal{A}_1=\frac{1}{2}\pi r_1^2=\frac{\pi}{2}\times\left(\frac{30}{\pi+2}\right)^2\approx 53{,}477\ \text{cm}^2.$$

**Étape 2 — Étudier le secteur d'angle 1 radian.**
Son périmètre vaut $r_2(1+2)=30$, donc $r_2=10$ cm. Son aire est
$$\mathcal{A}_2=\frac{1}{2}\times 10^2\times 1=50\ \text{cm}^2.$$

**Étape 3 — Calculer la différence et arrondir.**
$\mathcal{A}_1-\mathcal{A}_2\approx 53{,}477-50=3{,}477$, soit $3{,}48$ cm$^2$ arrondi au centième. C'est donc le demi-disque qui a la plus grande aire.

> **Conclusion.** La différence des aires est d'environ $\boxed{3{,}48}$ cm$^2$.`,
  ],
  "1re-trigonometrie-longueur-arc-s3": [
    r`**Étape 1 — Rappeler la formule.**
Sur le cercle trigonométrique, $r=1$, donc la longueur d'un arc d'angle au centre $\theta$ en radians vaut $L=r\theta=\theta$.

**Étape 2 — Appliquer à $\theta=\frac{\pi}{3}$.**
$$L=\frac{\pi}{3}.$$
Un tour complet mesure $2\pi$, un demi-cercle $\pi$, un quart de cercle $\frac{\pi}{2}$ : $\frac{\pi}{3}$ est bien compris entre $0$ et $\frac{\pi}{2}$.

**Étape 3 — Éliminer les autres propositions.**
B vaut $\frac{2\pi}{3}$ (rayon $2$ au lieu de $1$) ; C vaut $\frac{\pi}{6}$, moitié de la bonne valeur ; D vaut $3\pi$, obtenu en multipliant par $3$ au lieu de diviser.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\pi}{3}$ ».`,
    r`**Étape 1 — Identifier la formule du périmètre.**
Pour un secteur du cercle trigonométrique d'angle $\theta$ en radians, $\mathcal{P}=r(\theta+2)=2+\theta$ car $r=1$.

**Étape 2 — Calculer la valeur exacte.**
Ici $\theta=\frac{\pi}{2}$, angle d'un quart de cercle :
$$\mathcal{P}=2+\frac{\pi}{2}.$$

**Étape 3 — Donner l'arrondi demandé.**
Comme $\pi\approx 3{,}14159$, on a $\frac{\pi}{2}\approx 1{,}5708$, d'où $\mathcal{P}\approx 3{,}5708$. Le chiffre des millièmes est $0$, donc l'arrondi au centième est $3{,}57$.

> **Conclusion.** Le périmètre du secteur vaut $\boxed{3{,}57}$ (en unités de longueur).`,
    r`**Étape 1 — Rappeler la relation entre longueur d'arc et angle.**
Pour un cercle de rayon $r$, la longueur d'un arc intercepté par un angle au centre $\theta$ en radians est $L=r\theta$.

**Étape 2 — Simplifier sur le cercle trigonométrique.**
Ici $r=1$, donc $L=1\times\theta=\theta$ : la longueur de l'arc est exactement égale à la mesure de l'angle au centre en radians.

**Étape 3 — Vérifier sur un exemple.**
Pour $\theta=\pi$ (un demi-cercle), $L=\pi$, ce qui est bien la longueur d'un demi-cercle de rayon $1$. L'affirmation est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Rappeler la formule de l'aire.**
L'aire d'un secteur de rayon $r$ et d'angle au centre $\theta$ en radians est $\mathcal{A}=\frac{1}{2}r^2\theta$. Sur le cercle trigonométrique, $r=1$, donc $\mathcal{A}=\frac{\theta}{2}$.

**Étape 2 — Calculer l'aire pour $\theta=\frac{\pi}{3}$.**
$$\mathcal{A}=\frac{1}{2}\times 1^2\times\frac{\pi}{3}=\frac{\pi}{6}.$$

**Étape 3 — Éliminer les autres propositions.**
A vaut $\frac{\pi}{3}$ : c'est $\theta$, longueur de l'arc et non aire. C vaut $\frac{\pi}{2}$, valeur obtenue pour $\theta=\pi$. D vaut $\frac{\pi}{12}$, divisé par $2$ en trop. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\pi}{6}$ ».`,
    r`**Étape 1 — Rappeler le critère.**
Deux réels définissent le même point du cercle trigonométrique si leur différence est un multiple entier de $2\pi$.

**Étape 2 — Retrancher un tour complet à $10$.**
Comme $2\pi\approx 6{,}283$, on a $2\pi<10<4\pi$. Ainsi
$$10-2\pi\approx 3{,}717\in[0\,;\,2\pi[,$$
donc $10$ et $10-2\pi$ définissent le même point.

**Étape 3 — Éliminer les autres propositions.**
A : $10-(4\pi-10)=20-4\pi\approx 7{,}43$, strictement entre $2\pi$ et $4\pi$, donc pas multiple de $2\pi$. B : la différence avec $10$ vaut $\pi$. D : $10-(2\pi-10)=20-2\pi\approx 13{,}72$, strictement entre $4\pi$ et $6\pi$.

> **Conclusion.** La bonne réponse est la proposition C : « $10 - 2\pi$ ».`,
    r`**Étape 1 — Utiliser la caractérisation des points confondus.**
$x$ et $x'$ définissent le même point si et seulement si $x'-x=2k\pi$ avec $k\in\mathbb{Z}$. On cherche donc $x'=-\frac{\pi}{3}+2k\pi$ dans $[0\,;\,2\pi[$.

**Étape 2 — Déterminer $k$.**
Pour $k=0$, $x'=-\frac{\pi}{3}<0$. Pour $k=1$,
$$x'=-\frac{\pi}{3}+2\pi=\frac{-\pi+6\pi}{3}=\frac{5\pi}{3},$$
et $0\le\frac{5\pi}{3}<2\pi$ car $5<6$. Donc $x'=\frac{5\pi}{3}$.

**Étape 3 — Vérifier.**
On a $\frac{5\pi}{3}-\left(-\frac{\pi}{3}\right)=2\pi$ et $\frac{5\pi}{3}\approx 5{,}236$.

> **Conclusion.** Le réel cherché est $\boxed{\dfrac{5\pi}{3} \approx 5{,}236}$.`,
    r`**Étape 1 — Rappeler le critère.**
$x$ et $x'$ définissent le même point du cercle trigonométrique si et seulement si $x'-x$ est un multiple entier de $2\pi$.

**Étape 2 — Tester les propositions.**
A : $\frac{9\pi}{4}-\frac{\pi}{4}=2\pi$ : vrai.
B : $\frac{5\pi}{4}-\frac{\pi}{4}=\pi$, pas un multiple de $2\pi$ : faux.
C : $-\frac{7\pi}{4}-\frac{\pi}{4}=-2\pi$ : vrai.
D : $\left(\frac{\pi}{4}+\pi\right)-\frac{\pi}{4}=\pi$ : faux.

**Étape 3 — Conclure.**
$\frac{9\pi}{4}$ et $-\frac{7\pi}{4}$ s'obtiennent depuis $\frac{\pi}{4}$ en ajoutant ou retranchant $2\pi$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{9\pi}{4}$ » et la proposition C : « $-\frac{7\pi}{4}$ ».`,
    r`**Étape 1 — Isoler l'angle dans la formule du périmètre.**
Pour un secteur du cercle trigonométrique d'angle $\theta$ en radians, $\mathcal{P}=r(\theta+2)=2+\theta$ puisque $r=1$. On a donc $\theta=\mathcal{P}-2$.

**Étape 2 — Calculer $\theta$.**
$$\theta=\left(2+\frac{2\pi}{3}\right)-2=\frac{2\pi}{3}.$$

**Étape 3 — Contrôler la plausibilité.**
Comme $0<\frac{2\pi}{3}<2\pi$, l'angle obtenu est bien compris entre $0$ et $2\pi$ : le résultat est plausible. Numériquement, $\frac{2\pi}{3}\approx 2{,}0944$ rad.

> **Conclusion.** L'angle au centre mesure $\boxed{\dfrac{2\pi}{3} \approx 2{,}0944}$ radian.`,
    r`**Étape 1 — Encadrer $20$ entre deux multiples de $2\pi$.**
On a $6\pi\approx 18{,}850$ et $8\pi\approx 25{,}133$, donc $6\pi<20<8\pi$ : le réel $20$ correspond à un peu plus de trois tours ($20\div 2\pi\approx 3{,}18$).

**Étape 2 — Retrancher trois tours complets.**
$$20-6\pi\approx 20-18{,}850=1{,}150.$$
Comme $0\le 20-6\pi<2\pi$, ce réel est le représentant cherché dans $[0\,;\,2\pi[$.

**Étape 3 — Éliminer les autres propositions.**
A : $20-4\pi\approx 7{,}43>2\pi$. C : $6\pi-20\approx -1{,}15<0$. D : $20-8\pi\approx -5{,}13<0$. Aucune n'appartient à $[0\,;\,2\pi[$.

> **Conclusion.** La bonne réponse est la proposition B : « $20 - 6\pi$ ».`,
    r`**Étape 1 — Réduire $\frac{25\pi}{6}$ modulo $2\pi$.**
On écrit $\frac{25\pi}{6}=\frac{24\pi}{6}+\frac{\pi}{6}=4\pi+\frac{\pi}{6}$. Or $4\pi=2\times 2\pi$, donc $M$ est aussi le point associé à $\frac{\pi}{6}$.

**Étape 2 — Vérifier l'appartenance à $[0\,;\,2\pi[$.**
Comme $0\le\frac{\pi}{6}<2\pi$, le réel réduit est $\theta=\frac{\pi}{6}$.

**Étape 3 — Calculer l'aire du secteur.**
Sur le cercle trigonométrique, $\mathcal{A}=\frac{\theta}{2}=\frac{1}{2}\times\frac{\pi}{6}=\frac{\pi}{12}$. Or $\frac{\pi}{12}\approx 0{,}2618$, d'où l'arrondi au centième : $0{,}26$.

> **Conclusion.** L'aire du secteur vaut $\boxed{0{,}26}$ (arrondie au centième).`,
    r`**Étape 1 — Exprimer l'angle en fonction du périmètre.**
Sur le cercle trigonométrique, $\mathcal{P}=2+\theta$. Ici $\mathcal{P}=x$, donc $\theta=x-2$. Comme $x>2$, cet angle est bien positif.

**Étape 2 — Exprimer l'aire.**
L'aire du secteur est $\mathcal{A}=\frac{\theta}{2}$. En remplaçant $\theta$ par $x-2$ :
$$\mathcal{A}=\frac{x-2}{2}.$$

**Étape 3 — Vérifier sur un exemple.**
Si $x=2+\frac{\pi}{2}$ (quart de cercle), alors $\theta=\frac{\pi}{2}$ et $\mathcal{A}=\frac{\pi}{4}$. La formule donne $\frac{2+\frac{\pi}{2}-2}{2}=\frac{\pi}{4}$ : c'est cohérent.

> **Conclusion.** L'aire du secteur est $\boxed{\dfrac{x-2}{2}}$, soit l'expression (x-2)/2.`,
    r`**Étape 1 — Convertir l'angle en radians.**
On multiplie les degrés par $\frac{\pi}{180}$ :
$$\theta=\frac{144\pi}{180}=\frac{4\pi}{5}\ \text{rad},$$
car $\frac{144}{180}=\frac{4}{5}$.

**Étape 2 — Calculer la longueur de l'arc.**
Pour un rayon $r=5$ cm et un angle $\theta$ en radians, $L=r\theta$ :
$$L=5\times\frac{4\pi}{5}=4\pi\ \text{cm}.$$

**Étape 3 — Donner l'arrondi au centième.**
On a $4\pi\approx 12{,}5664$, donc l'arrondi au centième est $12{,}57$ cm. De plus $\frac{4\pi}{5}<\pi$ : l'arc mesure moins qu'un demi-cercle ($5\pi\approx 15{,}71$ cm), ce qui est cohérent.

> **Conclusion.** La longueur de l'arc est $\boxed{12{,}57}$ cm.`,
    r`**Étape 1 — Calculer la différence $x-y$.**
On pose $x=\frac{2027\pi}{12}$ et $y=-\frac{13\pi}{12}$. Alors
$$x-y=\frac{2027\pi}{12}-\left(-\frac{13\pi}{12}\right)=\frac{2027\pi+13\pi}{12}=\frac{2040\pi}{12}=170\pi.$$

**Étape 2 — Montrer que $x$ et $y$ définissent le même point.**
On a $x-y=170\pi=85\times 2\pi$. La différence est un multiple entier de $2\pi$, donc $x$ et $y$ définissent le même point du cercle trigonométrique.

**Étape 3 — Identifier $k$.**
L'égalité $x-y=2k\pi$ devient $2k\pi=170\pi$, d'où $2k=170$ et $k=85$.

> **Conclusion.** L'entier relatif cherché est $\boxed{85}$.`,
    r`**Étape 1 — Retrouver l'angle.**
Sur le cercle trigonométrique, $\mathcal{P}=2+\theta$. Ici $\mathcal{P}=2+\frac{5\pi}{6}$, donc $\theta=\frac{5\pi}{6}$ rad, un angle compris entre $\frac{\pi}{2}$ et $\pi$.

**Étape 2 — Calculer l'aire.**
L'aire d'un secteur du cercle trigonométrique est $\mathcal{A}=\frac{\theta}{2}$ :
$$\mathcal{A}=\frac{1}{2}\times\frac{5\pi}{6}=\frac{5\pi}{12}.$$

**Étape 3 — Éliminer les autres propositions.**
A vaut $\frac{5\pi}{24}$, divisé par $2$ en trop. B vaut $\frac{5\pi}{6}$ : c'est l'angle $\theta$, pas l'aire. C vaut $\frac{5\pi}{3}=2\theta$. La proposition D est la seule exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{5\pi}{12}$ ».`,
    r`**Étape 1 — Critère.**
Deux réels définissent le même point si leur différence est un multiple entier de $2\pi$.

**Étape 2 — Tester.**
A : $\frac{17\pi}{3}-\frac{5\pi}{3}=4\pi$ : vraie. B : $\frac{7\pi}{6}-\frac{5\pi}{6}=\frac{\pi}{3}$ : fausse. C : $-\frac{7\pi}{6}-\frac{5\pi}{6}=-2\pi$ : vraie. D : $3-(3-8\pi)=8\pi$ : vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le réel $\frac{17\pi}{3}$ définit le même point que le réel $\frac{5\pi}{3}$. », la proposition C : « Le réel $-\frac{7\pi}{6}$ définit le même point que le réel $\frac{5\pi}{6}$. » et la proposition D : « Le réel $3$ définit le même point que le réel $3-8\pi$. ».`,
    r`**Étape 1 — Exprimer l'angle en fonction de l'aire.**
Sur le cercle trigonométrique, $\mathcal{A}=\frac{\theta}{2}$. Ici $\mathcal{A}=x$, donc $\theta=2x$, qui est bien positif car $x>0$.

**Étape 2 — Exprimer le périmètre.**
Le périmètre du secteur est $\mathcal{P}=2+\theta$. En remplaçant $\theta$ par $2x$ :
$$\mathcal{P}=2+2x.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x=\frac{\pi}{4}$, $\theta=2\times\frac{\pi}{4}=\frac{\pi}{2}$ et $\mathcal{P}=2+\frac{\pi}{2}$. La formule donne bien $2+2\times\frac{\pi}{4}=2+\frac{\pi}{2}$.

> **Conclusion.** Le périmètre du secteur est $\boxed{2x+2}$.`,
    r`**Étape 1 — Caractériser les réels associés à $\frac{\pi}{3}$.**
Ce sont les réels $x=\frac{\pi}{3}+2k\pi$ avec $k\in\mathbb{Z}$, car $x-\frac{\pi}{3}$ doit être un multiple entier de $2\pi$.

**Étape 2 — Encadrer $x$ entre $0$ et $100$.**
Pour $k=-1$, $x\approx -5{,}24<0$, donc $k\ge 0$. Pour $k=15$, $x=\frac{\pi}{3}+30\pi\approx 95{,}30<100$. Pour $k=16$, $x=\frac{\pi}{3}+32\pi\approx 101{,}58>100$, donc $k\le 15$.

**Étape 3 — Compter.**
Les entiers $k$ vont de $0$ à $15$, soit $15-0+1=16$ valeurs.

> **Conclusion.** Il existe $\boxed{16}$ réels de $]0\,;\,100[$ qui définissent le même point que $\frac{\pi}{3}$.`,
    r`**Étape 1 — Traduire la condition par une équation.**
Sur le cercle trigonométrique, le périmètre d'un secteur d'angle $x$ vaut $\mathcal{P}=2+x$ et son aire vaut $\mathcal{A}=\frac{x}{2}$. La condition « le périmètre est égal à trois fois l'aire » s'écrit
$$2+x=3\times\frac{x}{2}.$$

**Étape 2 — Résoudre l'équation.**
En multipliant les deux membres par $2$ : $4+2x=3x$, donc $x=4$.

**Étape 3 — Vérifier la plausibilité.**
On a bien $0\le 4<2\pi\approx 6{,}283$. De plus, pour $x=4$ : $\mathcal{P}=2+4=6$ et $\mathcal{A}=\frac{4}{2}=2$, et $3\times 2=6$. La solution convient.

> **Conclusion.** Le réel cherché est $\boxed{4}$.`,
    r`**Étape 1 — Relier la position du mobile à un réel.**
Le mobile part de $A(1\,;\,0)$ et parcourt le cercle trigonométrique, de rayon $1$, dans le sens trigonométrique à la vitesse de $1$ unité par seconde. En $50$ secondes, il parcourt un arc de longueur $50$ : il est donc au point associé au réel $50$.

**Étape 2 — Réduire $50$ modulo $2\pi$.**
On a $14\pi\approx 43{,}982$ et $16\pi\approx 50{,}265$, donc $14\pi<50<16\pi$ : après $7$ tours,
$$\theta=50-14\pi\approx 6{,}018\in[0\,;\,2\pi[.$$

**Étape 3 — Calculer l'aire.**
$$\mathcal{A}=\frac{\theta}{2}=25-7\pi\approx 25-21{,}991=3{,}009.$$
L'arrondi au centième est $3{,}01$.

> **Conclusion.** L'aire du secteur vaut $\boxed{3{,}01}$.`,
    r`**Étape 1 — Déterminer l'angle $\theta$.**
Sur le cercle trigonométrique, $\mathcal{A}=\frac{\theta}{2}$. Donc $\theta=2\mathcal{A}=2\times\frac{5\pi}{12}=\frac{5\pi}{6}$, qui appartient bien à $[0\,;\,2\pi[$.

**Étape 2 — Calculer le périmètre du secteur.**
$\mathcal{P}=2+\theta=2+\frac{5\pi}{6}\approx 2+2{,}61799=4{,}61799$. L'arrondi au centième est $4{,}62$.

**Étape 3 — Comparer $\frac{77\pi}{6}$ et $\theta$.**
$\frac{77\pi}{6}-\frac{5\pi}{6}=\frac{72\pi}{6}=12\pi=6\times 2\pi$, multiple entier de $2\pi$ : $x$ et $\theta$ définissent donc le même point du cercle trigonométrique.

> **Conclusion.** Le périmètre du secteur vaut $\boxed{4{,}62}$ (arrondi au centième).`,
  ],
  "1re-trigonometrie-triangle-rectangle-s0": [
    r`**Étape 1 — Repérer les côtés par rapport à l'angle $\widehat{ABC}$.**
Dans le triangle $ABC$ rectangle en $A$, l'hypoténuse est $[BC]$, de longueur $10$. Pour l'angle $\theta = \widehat{ABC}$, le côté adjacent est $[BA]$ (longueur $8$) et le côté opposé est $[AC]$ (longueur $6$).

**Étape 2 — Appliquer la définition du cosinus.**
$$\cos\widehat{ABC} = \frac{\text{adjacent}}{\text{hypoténuse}} = \frac{BA}{BC} = \frac{8}{10} = 0{,}8.$$

**Étape 3 — Éliminer les autres propositions.**
B donne $\frac{AC}{BC} = \frac{6}{10} = 0{,}6$, qui est le sinus de l'angle. C donne $\frac{AC}{BA} = \frac{6}{8} = 0{,}75$, qui est la tangente. D donne $\frac{BC}{BA} = \frac{10}{8} = 1{,}25$, qui est l'inverse du cosinus.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}8$ ».`,
    r`**Étape 1 — Identifier les côtés pour l'angle $\widehat{KLM}$.**
Le triangle $KLM$ est rectangle en $K$, donc son hypoténuse est $[LM]$ : l'angle $\widehat{KLM}$ est bien un angle aigu. Pour cet angle, le côté adjacent est $[KL]$ (longueur $8$) et le côté opposé est $[KM]$ (longueur $15$).

**Étape 2 — Appliquer la définition de la tangente.**
$$\tan\widehat{KLM} = \frac{\text{opposé}}{\text{adjacent}} = \frac{KM}{KL} = \frac{15}{8} = 1{,}875.$$

**Étape 3 — Vérifier la cohérence.**
On contrôle avec Pythagore : $KL^2 + KM^2 = 8^2 + 15^2 = 64 + 225 = 289 = 17^2 = LM^2$. De plus $\sin\widehat{KLM} = \frac{15}{17}$ et $\cos\widehat{KLM} = \frac{8}{17}$, donc $\frac{\sin\widehat{KLM}}{\cos\widehat{KLM}} = \frac{15}{8} = \tan\widehat{KLM}$.

> **Conclusion.** La tangente de l'angle $\widehat{KLM}$ vaut $\boxed{1{,}875}$.`,
    r`**Étape 1 — Rappeler les trois définitions.**
Dans un triangle rectangle, pour un angle aigu $\theta$ :
$$\cos\theta = \frac{\text{adjacent}}{\text{hypoténuse}}, \qquad \sin\theta = \frac{\text{opposé}}{\text{hypoténuse}}, \qquad \tan\theta = \frac{\text{opposé}}{\text{adjacent}}.$$

**Étape 2 — Reconnaître le rapport demandé.**
Dans un triangle $ABC$ rectangle en $A$ avec $\theta = \widehat{ABC}$, le rapport « côté opposé sur hypoténuse » s'écrit $\frac{AC}{BC}$. D'après le cours, ce rapport est le sinus de l'angle $\theta$.

**Étape 3 — Écarter les confusions.**
Le cosinus est le rapport adjacent sur hypoténuse ; la tangente est le rapport opposé sur adjacent. Seul le mot « sinus » (ou son abréviation « sin ») répond à la question.

> **Conclusion.** Le rapport « côté opposé sur hypoténuse » définit le sinus de l'angle : la réponse est « sinus ».`,
    r`**Étape 1 — Identifier l'hypoténuse.**
Le triangle $ABC$ est rectangle en $A$. L'hypoténuse est le côté opposé à l'angle droit, donc $[BC]$ : la proposition A est vraie.

**Étape 2 — Nommer les côtés adjacents et opposés à $\theta$.**
L'angle $\theta = \widehat{ABC}$ a pour sommet $B$. Le côté qui porte cet angle, outre l'hypoténuse, est $[BA]$ : c'est le côté adjacent, donc B est vraie. La proposition C est fausse : $[BC]$ est l'hypoténuse, pas le côté opposé. La proposition D est fausse : $[AC]$ ne porte pas l'angle $\theta$, c'est le côté opposé.

**Étape 3 — Récapituler.**
Pour l'angle $\widehat{ABC}$ : hypoténuse $[BC]$, côté adjacent $[BA]$, côté opposé $[AC]$. Les seules affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $[BC]$ est l'hypoténuse du triangle. » et la proposition B : « $[BA]$ est le côté adjacent à l'angle $\theta$. ».`,
    r`**Étape 1 — Utiliser la relation fondamentale.**
Pour tout angle aigu $\theta$, $\cos^2\theta + \sin^2\theta = 1$. On connaît $\cos\theta = 0{,}6$, donc
$$\sin^2\theta = 1 - \cos^2\theta = 1 - 0{,}6^2 = 1 - 0{,}36 = 0{,}64.$$

**Étape 2 — Choisir la racine positive.**
L'angle $\theta$ est aigu, donc $\sin\theta > 0$ : $\sin\theta = \sqrt{0{,}64} = 0{,}8$. La proposition B est correcte.

**Étape 3 — Éliminer les autres propositions.**
A vaut $1 - 0{,}6 = 0{,}4$ : c'est l'erreur classique « $1 - \cos\theta$ » au lieu de $1 - \cos^2\theta$. C est négatif, or le sinus d'un angle aigu est strictement positif. D vaut $0{,}64 = \sin^2\theta$ : on a oublié la racine carrée.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}8$ ».`,
    r`**Étape 1 — Calculer le cosinus de $\theta$.**
Pour un angle aigu $\theta$, $\cos^2\theta + \sin^2\theta = 1$ et $\cos\theta > 0$. Avec $\sin\theta = \frac{5}{13}$ :
$$\cos^2\theta = 1 - \left(\frac{5}{13}\right)^2 = 1 - \frac{25}{169} = \frac{144}{169}, \qquad \cos\theta = \frac{12}{13}.$$

**Étape 2 — Appliquer la relation entre tangente, sinus et cosinus.**
$$\tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{5/13}{12/13} = \frac{5}{12}.$$

**Étape 3 — Vérifier.**
On peut aussi voir le triangle rectangle associé : côté opposé $5$, adjacent $12$, hypoténuse $13$, car $5^2 + 12^2 = 25 + 144 = 169 = 13^2$. Alors $\tan\theta = \frac{\text{opposé}}{\text{adjacent}} = \frac{5}{12}$, ce qui confirme le résultat.

> **Conclusion.** La valeur exacte de la tangente est $\boxed{\dfrac{5}{12}}$.`,
    r`**Étape 1 — Appliquer le théorème de Pythagore.**
Le triangle $ABC$ est rectangle en $A$, donc $[BC]$ est l'hypoténuse et
$$AB^2 + AC^2 = BC^2.$$

**Étape 2 — Isoler $AC^2$ puis $AC$.**
On remplace : $(3x)^2 + AC^2 = (5x)^2$, soit $9x^2 + AC^2 = 25x^2$, d'où
$$AC^2 = 25x^2 - 9x^2 = 16x^2.$$
Comme $x > 0$, on a $AC > 0$ et $AC = \sqrt{16x^2} = \sqrt{16}\sqrt{x^2} = 4x$.

**Étape 3 — Vérifier.**
Pour $x = 1$, on retrouve le triangle $3$-$4$-$5$ : $AB = 3$, $AC = 4$, $BC = 5$ et $3^2 + 4^2 = 9 + 16 = 25 = 5^2$. L'expression $AC = 4x$ est donc cohérente.

> **Conclusion.** L'expression de $AC$ en fonction de $x$ est $\boxed{4x}$.`,
    r`**Étape 1 — Écrire la définition du sinus.**
Dans le triangle $ABC$ rectangle en $A$, pour l'angle $\widehat{ABC}$, le côté opposé est $[AC]$ et l'hypoténuse est $[BC]$. Ainsi
$$\sin\widehat{ABC} = \frac{AC}{BC}.$$

**Étape 2 — Résoudre l'équation.**
On sait que $AC = 9$ et $\sin\widehat{ABC} = \frac{3}{4}$, donc
$$\frac{3}{4} = \frac{9}{BC} \iff BC = \frac{9}{3/4} = 9 \times \frac{4}{3} = 12.$$

**Étape 3 — Vérifier.**
On a bien $\frac{AC}{BC} = \frac{9}{12} = \frac{3}{4}$. De plus $0 < \frac{3}{4} < 1$ est compatible avec un angle aigu. L'hypoténuse mesure donc $12$ unités de longueur.

> **Conclusion.** La longueur de l'hypoténuse est $\boxed{12}$.`,
    r`**Étape 1 — Se souvenir de la définition de deux triangles semblables.**
Deux triangles sont semblables lorsque leurs angles homologues ont la même mesure. Alors leurs côtés homologues sont proportionnels : il existe un même coefficient $k > 0$ tel que chaque côté de l'un vaut $k$ fois le côté homologue de l'autre.

**Étape 2 — Appliquer aux deux triangles rectangles.**
Deux triangles rectangles qui ont le même angle aigu $\theta$ ont l'angle droit, l'angle $\theta$, et donc leur troisième angle égal : ils sont semblables. En notant $BA$, $AC$, $BC$ les côtés de l'un et $B'A'$, $A'C'$, $B'C'$ ceux de l'autre :
$$\frac{B'A'}{B'C'} = \frac{k \times BA}{k \times BC} = \frac{BA}{BC}.$$
Le rapport adjacent sur hypoténuse ne dépend donc que de $\theta$.

**Étape 3 — Éliminer les autres propositions.**
A est faux : les hypoténuses peuvent être différentes (par exemple $10$ et $15$). B est faux : dans un triangle rectangle en $A$, $[BC]$ est l'hypoténuse, strictement plus longue que $[BA]$. C est faux : le cosinus dépend de l'angle $\theta$ choisi ; ce qui est indépendant, c'est le triangle choisi pour un angle $\theta$ fixé. Seule D explique correctement cette indépendance.

> **Conclusion.** La bonne réponse est la proposition D : « Parce que deux triangles rectangles ayant le même angle aigu $\theta$ sont semblables, donc leurs côtés homologues sont proportionnels : les rapports restent inchangés. ».`,
    r`**Étape 1 — Calculer l'hypoténuse $BC$.**
Le triangle $ABC$ est rectangle en $A$, donc d'après le théorème de Pythagore :
$$BC^2 = AB^2 + AC^2 = 6^2 + 8^2 = 36 + 64 = 100, \qquad BC = 10.$$

**Étape 2 — Calculer le cosinus de l'angle $\widehat{ABC}$.**
Pour l'angle $\widehat{ABC}$, le côté adjacent est $[BA]$ et l'hypoténuse est $[BC]$ :
$$\cos\widehat{ABC} = \frac{BA}{BC} = \frac{6}{10} = 0{,}6.$$

**Étape 3 — Utiliser le petit triangle rectangle $ABH$.**
Comme $H$ appartient à $[BC]$, l'angle $\widehat{ABH}$ est exactement l'angle $\widehat{ABC}$. Dans le triangle $ABH$ rectangle en $H$ :
$$\cos\widehat{ABH} = \frac{BH}{BA}, \quad\text{donc}\quad BH = BA \times \cos\widehat{ABC} = 6 \times 0{,}6 = 3{,}6.$$

**Étape 4 — Vérifier.**
On a $CH = BC - BH = 10 - 3{,}6 = 6{,}4$. Dans $ABH$ : $AH^2 = AB^2 - BH^2 = 36 - 12{,}96 = 23{,}04$, donc $AH = 4{,}8$. Alors $AH^2 + CH^2 = 23{,}04 + 40{,}96 = 64 = AC^2$ : les calculs sont cohérents.

> **Conclusion.** La longueur $BH$ vaut $\boxed{3{,}6}$.`,
    r`**Étape 1 — Vérifier les encadrements.**
Dans un triangle rectangle, l'hypoténuse est le plus long côté : pour un angle aigu $\theta$, les côtés adjacent et opposé sont strictement plus courts que l'hypoténuse et de longueur non nulle. Donc $0 < \cos\theta < 1$ et $0 < \sin\theta < 1$ : la proposition A est vraie.

**Étape 2 — Vérifier la relation fondamentale.**
Le théorème de Pythagore donne $BA^2 + AC^2 = BC^2$. En divisant par $BC^2$ :
$$\frac{BA^2}{BC^2} + \frac{AC^2}{BC^2} = 1, \quad\text{soit}\quad \cos^2\theta + \sin^2\theta = 1.$$
La proposition B est vraie.

**Étape 3 — Vérifier la relation de la tangente et éliminer D.**
On a $\frac{\sin\theta}{\cos\theta} = \frac{AC/BC}{BA/BC} = \frac{AC}{BA} = \tan\theta$ : la proposition C est vraie. En revanche $\cos\theta + \sin\theta$ n'est pas constant : avec $\cos\theta = 0{,}8$ et $\sin\theta = 0{,}6$, on obtient $1{,}4 \neq 1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0 < \cos\theta < 1$ et $0 < \sin\theta < 1$ », la proposition B : « $\cos^2\theta + \sin^2\theta = 1$ » et la proposition C : « $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$ ».`,
    r`**Étape 1 — Calculer le côté adjacent $AB$.**
Pour l'angle $\widehat{ABC}$, le côté adjacent est $[AB]$ et l'hypoténuse est $[BC]$. Ainsi
$$\cos\widehat{ABC} = \frac{AB}{BC}, \quad\text{donc}\quad AB = BC \times \cos\widehat{ABC} = 30 \times \frac{3}{5} = 18.$$

**Étape 2 — Calculer le côté opposé $AC$.**
L'angle $\widehat{ABC}$ est aigu, donc $\sin\widehat{ABC} > 0$. La relation fondamentale donne
$$\sin^2\widehat{ABC} = 1 - \left(\frac{3}{5}\right)^2 = 1 - \frac{9}{25} = \frac{16}{25}, \quad\text{d'où}\quad \sin\widehat{ABC} = \frac{4}{5}.$$
Alors $AC = BC \times \sin\widehat{ABC} = 30 \times \frac{4}{5} = 24$. On vérifie avec Pythagore : $18^2 + 24^2 = 324 + 576 = 900 = 30^2$.

**Étape 3 — Calculer l'aire du triangle.**
Le triangle est rectangle en $A$, donc son aire est
$$\mathcal{A} = \frac{AB \times AC}{2} = \frac{18 \times 24}{2} = 216.$$

> **Conclusion.** L'aire du triangle $ABC$ vaut $\boxed{216}$.`,
    r`**Étape 1 — Traduire $\tan\theta = 2$ avec sinus et cosinus.**
Pour un angle aigu $\theta$, $\tan\theta = \frac{\sin\theta}{\cos\theta}$ et $\cos\theta \neq 0$. Donc $\frac{\sin\theta}{\cos\theta} = 2$, soit $\sin\theta = 2\cos\theta$.

**Étape 2 — Utiliser la relation fondamentale.**
On remplace dans $\cos^2\theta + \sin^2\theta = 1$ :
$$\cos^2\theta + (2\cos\theta)^2 = 1 \iff \cos^2\theta + 4\cos^2\theta = 1 \iff 5\cos^2\theta = 1, \quad\text{d'où}\quad \cos^2\theta = \frac{1}{5}.$$
Comme $\theta$ est aigu, $\cos\theta > 0$, donc $\cos\theta = \frac{1}{\sqrt{5}} = \frac{\sqrt{5}}{5}$ : la proposition C est correcte.

**Étape 3 — Éliminer les autres propositions et vérifier.**
A vaut $\frac{1}{2}$ : c'est $\frac{1}{\tan\theta}$, pas le cosinus. B vaut $\frac{2}{\sqrt{5}}$ : c'est $\sin\theta$, puisque $\sin\theta = 2\cos\theta$. D vaut $\frac{\sqrt{5}}{2} > 1$, impossible pour le cosinus d'un angle aigu. Vérification : $\frac{\sin\theta}{\cos\theta} = \frac{2/\sqrt{5}}{1/\sqrt{5}} = 2$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{\sqrt{5}}{5}$ ».`,
    r`**Étape 1 — Traduire la configuration par une égalité de Pythagore.**
Notons $h = AH$. Le triangle $ABH$ est rectangle en $H$ et $BH = 4$, donc $AB^2 = h^2 + 4^2 = h^2 + 16$. De même, dans $ACH$ rectangle en $H$ avec $CH = 9$, on a $AC^2 = h^2 + 9^2 = h^2 + 81$. Enfin $BC = BH + CH = 4 + 9 = 13$.

**Étape 2 — Calculer $AH$.**
Le triangle $ABC$ est rectangle en $A$, donc $AB^2 + AC^2 = BC^2$ :
$$(h^2 + 16) + (h^2 + 81) = 13^2 \iff 2h^2 + 97 = 169 \iff 2h^2 = 72 \iff h^2 = 36.$$
Comme $h > 0$, on obtient $AH = 6$.

**Étape 3 — Calculer la tangente dans le triangle $ABH$.**
Le point $H$ appartient au segment $[BC]$, donc l'angle $\widehat{ABH}$ est le même angle que $\widehat{ABC}$. Dans le triangle $ABH$ rectangle en $H$ :
$$\tan\widehat{ABC} = \tan\widehat{ABH} = \frac{AH}{BH} = \frac{6}{4} = 1{,}5.$$

**Étape 4 — Vérifier dans le grand triangle.**
$AB = \sqrt{6^2 + 4^2} = \sqrt{52} = 2\sqrt{13}$ et $AC = \sqrt{6^2 + 9^2} = \sqrt{117} = 3\sqrt{13}$. Alors $\frac{AC}{AB} = \frac{3\sqrt{13}}{2\sqrt{13}} = \frac{3}{2} = 1{,}5$.

> **Conclusion.** La tangente de l'angle $\widehat{ABC}$ vaut $\boxed{1{,}5}$.`,
    r`**Étape 1 — Examiner la tangente (proposition A).**
La tangente est le rapport du côté opposé sur le côté adjacent : elle n'est pas bornée par $1$. Dans un triangle $3$-$4$-$5$, pour l'angle dont le côté opposé mesure $4$ et le côté adjacent mesure $3$, on a $\tan\theta = \frac{4}{3} > 1$. La proposition A est vraie.

**Étape 2 — Examiner le cosinus (proposition B).**
Pour tout angle aigu $\theta$, $0 < \cos\theta < 1$ : un cosinus ne peut jamais dépasser $1$. La proposition B est fausse.

**Étape 3 — Développer le carré (proposition C).**
$$(\cos\theta + \sin\theta)^2 = \cos^2\theta + 2\sin\theta\cos\theta + \sin^2\theta = 1 + 2\sin\theta\cos\theta.$$
La proposition C est vraie.

**Étape 4 — Étudier la proposition D.**
L'égalité $\cos^2\theta - \sin^2\theta = 1$ équivaudrait à $\cos^2\theta = 1 + \sin^2\theta$, ce qui est impossible puisque $\cos^2\theta = 1 - \sin^2\theta$ et $\sin\theta > 0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan\theta$ peut être supérieur à $1$. » et la proposition C : « $(\cos\theta + \sin\theta)^2 = 1 + 2\sin\theta\cos\theta$. ».`,
    r`**Étape 1 — Exprimer le côté opposé $AC$.**
Le triangle $ABC$ est rectangle en $A$ et son hypoténuse est $[BC]$ avec $BC = 10$. Le théorème de Pythagore donne
$$AB^2 + AC^2 = BC^2, \quad\text{soit}\quad x^2 + AC^2 = 100, \quad\text{d'où}\quad AC^2 = 100 - x^2.$$
Comme $AC > 0$, on a $AC = \sqrt{100 - x^2}$.

**Étape 2 — Calculer le sinus de l'angle $\widehat{ABC}$.**
Pour l'angle $\widehat{ABC}$, le côté opposé est $[AC]$ et l'hypoténuse est $[BC]$, donc
$$\sin\widehat{ABC} = \frac{AC}{BC} = \frac{\sqrt{100 - x^2}}{10}.$$

**Étape 3 — Contrôler sur un cas particulier.**
Pour $x = 6$, on obtient $\frac{\sqrt{100 - 36}}{10} = \frac{\sqrt{64}}{10} = \frac{8}{10} = 0{,}8$. Or le triangle $6$-$8$-$10$ donne bien un côté opposé de $8$ et $\sin\widehat{ABC} = \frac{8}{10} = 0{,}8$. De plus $0 < x < 10$ garantit $0 < \sin\widehat{ABC} < 1$.

> **Conclusion.** L'expression de $\sin\widehat{ABC}$ en fonction de $x$ est $\boxed{\sqrt{100-x^2}/10}$.`,
    r`**Étape 1 — Relier $\sin\theta$ et $\cos\theta$ grâce à la tangente.**
Pour un angle aigu $\theta$, $\cos\theta > 0$ et
$$\tan\theta = \frac{\sin\theta}{\cos\theta} = x, \quad\text{donc}\quad \sin\theta = x\cos\theta.$$

**Étape 2 — Remplacer dans la relation fondamentale.**
On sait que $\cos^2\theta + \sin^2\theta = 1$. En remplaçant $\sin\theta$ par $x\cos\theta$ :
$$\cos^2\theta + (x\cos\theta)^2 = 1 \iff \cos^2\theta + x^2\cos^2\theta = 1 \iff (1 + x^2)\cos^2\theta = 1.$$

**Étape 3 — Isoler $\cos^2\theta$ et vérifier.**
Comme $1 + x^2 > 0$, on divise par $1 + x^2$ :
$$\cos^2\theta = \frac{1}{1 + x^2}.$$
Vérification avec $x = 2$ : on trouve $\cos^2\theta = \frac{1}{5}$, ce qui est cohérent avec $\cos\theta = \frac{\sqrt{5}}{5}$ obtenu pour $\tan\theta = 2$. On remarque aussi que $0 < \cos^2\theta < 1$, comme attendu pour un angle aigu.

> **Conclusion.** L'expression de $\cos^2\theta$ en fonction de $x$ est $\boxed{1/(1+x^2)}$.`,
    r`**Étape 1 — Élever la somme au carré.**
On donne $\cos\theta + \sin\theta = \frac{7}{5}$. En élevant au carré :
$$(\cos\theta + \sin\theta)^2 = \left(\frac{7}{5}\right)^2 = \frac{49}{25}.$$

**Étape 2 — Développer avec la relation fondamentale.**
$$(\cos\theta + \sin\theta)^2 = \cos^2\theta + 2\cos\theta\sin\theta + \sin^2\theta = 1 + 2\cos\theta\sin\theta.$$
Donc
$$1 + 2\cos\theta\sin\theta = \frac{49}{25}, \quad\text{soit}\quad 2\cos\theta\sin\theta = \frac{49}{25} - 1 = \frac{24}{25}.$$

**Étape 3 — Conclure et vérifier l'existence.**
En divisant par $2$ : $\cos\theta\sin\theta = \frac{12}{25} = 0{,}48$. Ce couple est bien réalisable : avec $\cos\theta = \frac{4}{5}$ et $\sin\theta = \frac{3}{5}$, on a $\frac{4}{5} + \frac{3}{5} = \frac{7}{5}$ et $\cos^2\theta + \sin^2\theta = \frac{16}{25} + \frac{9}{25} = 1$.

> **Conclusion.** On obtient $\cos\theta \times \sin\theta = \boxed{0{,}48}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : de la relation fondamentale $\cos^2\theta + \sin^2\theta = 1$, on tire $\sin^2\theta = 1 - \cos^2\theta$ : la proposition A est vraie. B : $\tan\theta \times \cos\theta = \frac{\sin\theta}{\cos\theta} \times \cos\theta = \sin\theta$, car $\cos\theta \neq 0$ pour un angle aigu : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
$$1 + \tan^2\theta = 1 + \frac{\sin^2\theta}{\cos^2\theta} = \frac{\cos^2\theta + \sin^2\theta}{\cos^2\theta} = \frac{1}{\cos^2\theta}.$$
La proposition C est vraie.

**Étape 3 — Éliminer la proposition D.**
L'égalité $\cos^2\theta = 1 + \sin^2\theta$ contredirait $\cos^2\theta + \sin^2\theta = 1$ : en remplaçant, on obtiendrait $2\sin^2\theta = 0$, donc $\sin\theta = 0$, ce qui est impossible pour un angle aigu. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin^2\theta = 1 - \cos^2\theta$ », la proposition B : « $\tan\theta \times \cos\theta = \sin\theta$ » et la proposition C : « $\dfrac{1}{\cos^2\theta} = 1 + \tan^2\theta$ ».`,
    r`**Étape 1 — Calculer l'hypoténuse et les rapports de $\widehat{ABC}$.**
Le triangle $ABC$ est rectangle en $A$ avec $AB = 4$ et $AC = 3$. Pythagore donne $BC^2 = 4^2 + 3^2 = 25$, donc $BC = 5$. Pour l'angle $\widehat{ABC}$, le côté adjacent est $[BA]$ (longueur $4$) et le côté opposé est $[AC]$ (longueur $3$). Ainsi
$$\cos\widehat{ABC} = \frac{4}{5}, \qquad \sin\widehat{ABC} = \frac{3}{5}, \qquad \tan\widehat{ABC} = \frac{3}{4}.$$
Les propositions A (qui donne $\frac{3}{4}$, c'est la tangente) et B (qui donne $\frac{4}{5}$, c'est le cosinus) sont fausses.

**Étape 2 — Calculer $AH$ par l'aire.**
L'aire du triangle $ABC$ se calcule de deux façons :
$$\frac{AB \times AC}{2} = \frac{BC \times AH}{2}, \quad\text{donc}\quad AH = \frac{AB \times AC}{BC} = \frac{4 \times 3}{5} = \frac{12}{5}.$$
La proposition C est vraie.

**Étape 3 — Contrôler $BH$ et éliminer D.**
Dans le triangle $ABH$ rectangle en $H$, l'angle $\widehat{ABH}$ est l'angle $\widehat{ABC}$, donc $BH = AB \times \cos\widehat{ABC} = 4 \times \frac{4}{5} = \frac{16}{5}$. La proposition D, qui donne $\frac{9}{5}$, est fausse : cette valeur est en réalité $CH$. Vérification : $BH^2 + AH^2 = \frac{256}{25} + \frac{144}{25} = \frac{400}{25} = 16 = AB^2$.

> **Conclusion.** La bonne réponse est la proposition C : « $AH = \dfrac{12}{5}$ ».`,
  ],
  "1re-trigonometrie-triangle-rectangle-s1": [
    r`**Étape 1 — Identifier le triangle rectangle.**
Le triangle $OMH$ est rectangle en $H$ et son hypoténuse est le rayon du cercle trigonométrique : $OM = 1$.

**Étape 2 — Reconnaître côté adjacent et côté opposé.**
Dans le triangle $OMH$, le côté $[OH]$ est le côté adjacent à l'angle $\widehat{HOM} = \theta$, tandis que $[HM]$ est le côté opposé à cet angle. La définition du cours donne donc
$$OH = OM \times \cos\theta = \cos\theta \qquad\text{et}\qquad HM = OM \times \sin\theta = \sin\theta.$$

**Étape 3 — Éliminer les autres propositions.**
A échange sinus et cosinus. C et D utilisent $\tan\theta$, qui est un rapport de longueurs et non la longueur d'un côté ; de plus $HM \neq 1$ puisque $OM = 1$ est l'hypoténuse. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $OH = \cos\theta$ et $HM = \sin\theta$ ».`,
    r`**Étape 1 — Repérer l'hypoténuse et le côté cherché.**
Le triangle est rectangle en $L$, donc $[KM]$ est l'hypoténuse et $KM = 14$. Par rapport à l'angle $\widehat{KML} = \frac{\pi}{3}$, le côté $[LM]$ est le côté adjacent, tandis que $[KL]$ est le côté opposé.

**Étape 2 — Appliquer la définition du cosinus.**
Dans un triangle rectangle, le côté adjacent à un angle aigu vaut l'hypoténuse multipliée par le cosinus de cet angle :
$$LM = KM \times \cos\frac{\pi}{3} = 14 \times \frac{1}{2} = 7.$$

**Étape 3 — Vérifier.**
On a bien $LM < KM$, et $\cos\frac{\pi}{3} = \frac{1}{2}$ : le côté adjacent à l'angle de $\frac{\pi}{3}$ est la moitié de l'hypoténuse. La longueur cherchée est $7$ cm.

> **Conclusion.** La longueur $LM$ vaut $\boxed{7}$ cm.`,
    r`**Étape 1 — Lire l'unité de l'angle.**
L'angle est noté $30^\circ$ : il est exprimé en degrés, et non en radians (l'écriture en radians serait $\frac{\pi}{6}$).

**Étape 2 — Choisir le mode de la calculatrice.**
La calculatrice doit être réglée dans l'unité de l'angle donné, donc en mode degrés. On obtient alors $\cos(30^\circ) = \frac{\sqrt{3}}{2} \approx 0{,}866$.

**Étape 3 — Éliminer les autres propositions.**
En mode radians, la machine interprète $30$ comme $30$ radians et calcule $\cos(30) \approx 0{,}154$, différent de $\frac{\sqrt{3}}{2}$ : A est fausse et C aussi. Le mode ne convertit pas un résultat en degrés : c'est l'unité de l'angle saisi qui change, donc B est fausse. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « En mode degrés, car l'angle est donné en degrés. ».`,
    r`**Étape 1 — Construire le triangle de référence.**
On coupe un triangle équilatéral de côté $2$ en deux triangles rectangles égaux par une hauteur. On obtient un triangle rectangle d'hypoténuse $2$, dont un côté de l'angle droit vaut $1$ et dont les angles aigus valent $\frac{\pi}{6}$ et $\frac{\pi}{3}$.

**Étape 2 — Calculer le second côté de l'angle droit.**
Par le théorème de Pythagore, l'autre côté de l'angle droit mesure
$$\sqrt{2^2 - 1^2} = \sqrt{3}.$$
C'est le côté opposé à l'angle de $\frac{\pi}{3}$.

**Étape 3 — Appliquer la définition du sinus.**
$$\sin\frac{\pi}{3} = \frac{\text{côté opposé}}{\text{hypoténuse}} = \frac{\sqrt{3}}{2} \approx 0{,}866.$$
On vérifie que $\frac{\sqrt{3}}{2} \approx 0{,}866025$, cohérent avec la calculatrice réglée en mode radians.

> **Conclusion.** On obtient $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} \approx \boxed{0.866}$.`,
    r`**Étape 1 — Calculer les deux côtés de l'angle droit.**
Le triangle est rectangle en $A$, donc $[BC]$ est l'hypoténuse. Par rapport à l'angle $\widehat{ABC} = \frac{\pi}{4}$ :
$$AB = BC \times \cos\frac{\pi}{4} = 10 \times \frac{\sqrt{2}}{2} = 5\sqrt{2}, \qquad AC = BC \times \sin\frac{\pi}{4} = 10 \times \frac{\sqrt{2}}{2} = 5\sqrt{2}.$$

**Étape 2 — Calculer l'aire.**
Dans un triangle rectangle, les deux côtés de l'angle droit forment une base et la hauteur correspondante :
$$\mathcal{A} = \frac{AB \times AC}{2} = \frac{5\sqrt{2} \times 5\sqrt{2}}{2} = \frac{25 \times 2}{2} = 25.$$

**Étape 3 — Vérifier.**
L'égalité $AB = AC = 5\sqrt{2}$ était prévisible : un triangle rectangle dont un angle aigu mesure $\frac{\pi}{4}$ est isocèle. Son aire est bien $25$ cm².

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{25}$ cm².`,
    r`**Étape 1 — Se placer dans un triangle rectangle.**
Considérons un triangle rectangle dont l'hypoténuse mesure $r$ et dont l'un des angles aigus vaut $\theta$. Ses côtés de l'angle droit mesurent $r\cos\theta$ (côté adjacent) et $r\sin\theta$ (côté opposé). L'autre angle aigu vaut $\pi - \frac{\pi}{2} - \theta = \frac{\pi}{2} - \theta$.

**Étape 2 — Établir la formule des angles complémentaires.**
Le côté opposé à l'angle $\frac{\pi}{2} - \theta$ est le côté adjacent à l'angle $\theta$, de longueur $r\cos\theta$. Donc
$$\sin\left(\frac{\pi}{2}-\theta\right) = \frac{r\cos\theta}{r} = \cos\theta, \qquad \cos\left(\frac{\pi}{2}-\theta\right) = \frac{r\sin\theta}{r} = \sin\theta.$$
A est donc vraie et B est fausse, car elle remplace $\cos\theta$ par $\sin\theta$.

**Étape 3 — Établir les deux autres égalités.**
La tangente est le rapport du côté opposé au côté adjacent :
$$\tan\theta = \frac{r\sin\theta}{r\cos\theta} = \frac{\sin\theta}{\cos\theta},$$
ce qui prouve C. Enfin, le théorème de Pythagore donne $(r\cos\theta)^2 + (r\sin\theta)^2 = r^2$, soit, après division par $r^2 > 0$,
$$\cos^2\theta + \sin^2\theta = 1 :$$
D est vraie. Les égalités vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\left(\frac{\pi}{2} - \theta\right) = \sin\theta$ », C : « $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$ » et D : « $\cos^2\theta + \sin^2\theta = 1$ ».`,
    r`**Étape 1 — Remplacer chaque valeur remarquable.**
D'après le cours : $\tan\frac{\pi}{4} = 1$, $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$ et $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$.

**Étape 2 — Effectuer le produit.**
$$\cos\frac{\pi}{6} \times \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} \times \frac{\sqrt{3}}{2} = \frac{3}{4}.$$

**Étape 3 — Additionner et vérifier.**
$$A = 1 + \frac{3}{4} = \frac{7}{4} = 1{,}75.$$
Le produit vaut $0{,}75$ et $\tan\frac{\pi}{4} = 1$ : le résultat est cohérent. La valeur exacte est $\frac{7}{4}$.

> **Conclusion.** On obtient $A = \frac{7}{4} = \boxed{1.75}$.`,
    r`**Étape 1 — Faire apparaître un triangle rectangle.**
Notons $ABC$ le triangle équilatéral de côté $6$ et $H$ le milieu de $[BC]$. La hauteur issue de $A$ passe par $H$ et est perpendiculaire à $(BC)$ : $BH = 3$ cm et $ABH$ est rectangle en $H$, d'hypoténuse $6$ cm.

**Étape 2 — Utiliser le triangle demi-équilatéral.**
Le triangle $ABH$ est la moitié d'un triangle équilatéral de côté $6$ : ses côtés sont proportionnels à $1$, $\sqrt{3}$ et $2$ (coefficient $3$). L'angle $\widehat{ABH}$ vaut $\frac{\pi}{3}$, donc
$$AH = AB \times \sin\frac{\pi}{3} = 6 \times \frac{\sqrt{3}}{2} = 3\sqrt{3}.$$

**Étape 3 — Éliminer les autres propositions et vérifier.**
Pythagore donne $AH^2 = 6^2 - 3^2 = 27 = (3\sqrt{3})^2$. A oublie la racine carrée, C est deux fois trop grand et D confond $\sin\frac{\pi}{3}$ avec $\sin\frac{\pi}{4}$. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $3\sqrt{3}$ cm ».`,
    r`**Étape 1 — Chercher un angle aigu qui contredit l'inégalité.**
Prenons $\theta = \frac{\pi}{6}$. Les valeurs remarquables donnent
$$\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} \approx 0{,}866 \qquad\text{et}\qquad \sin\frac{\pi}{6} = \frac{1}{2} = 0{,}5.$$
Donc $\cos\frac{\pi}{6} > \sin\frac{\pi}{6}$, ce qui contredit l'inégalité $\cos\theta < \sin\theta$.

**Étape 2 — Expliquer la situation.**
Dans un triangle rectangle d'hypoténuse $r$ et d'angle $\theta$, les côtés adjacent et opposé valent $r\cos\theta$ et $r\sin\theta$. Pour $\theta = \frac{\pi}{4}$, ils sont égaux : $\cos\frac{\pi}{4} = \sin\frac{\pi}{4} = \frac{\sqrt{2}}{2}$. L'inégalité $\cos\theta < \sin\theta$ dépend donc de la position de $\theta$ par rapport à $\frac{\pi}{4}$ : elle est fausse pour $\theta < \frac{\pi}{4}$.

**Étape 3 — Conclure.**
Un seul contre-exemple suffit pour réfuter un énoncé « pour tout $\theta$ » : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Lire les longueurs sur le cercle trigonométrique.**
$M$ est sur le cercle trigonométrique de centre $O$ et $I$ est un point de ce cercle, donc $OM = OI = 1$. Pour $\theta = \frac{\pi}{3}$, le projeté orthogonal $H$ de $M$ sur $(OI)$ donne
$$OH = \cos\frac{\pi}{3} = \frac{1}{2}, \qquad HM = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}.$$

**Étape 2 — Calculer l'aire du triangle $OIM$.**
Prenons pour base $[OI]$, de longueur $1$. La hauteur relative à cette base est la distance de $M$ à $(OI)$, soit $HM = \frac{\sqrt{3}}{2}$. Ainsi
$$\mathcal{A} = \frac{OI \times HM}{2} = \frac{1 \times \frac{\sqrt{3}}{2}}{2} = \frac{\sqrt{3}}{4}.$$

**Étape 3 — Donner l'arrondi demandé.**
Comme $\sqrt{3} \approx 1{,}73205$, on a $\frac{\sqrt{3}}{4} \approx 0{,}43301$, soit $0{,}433$ au millième près. Cette aire est bien inférieure à celle du quart de disque de rayon $1$.

> **Conclusion.** L'aire du triangle $OIM$ vaut $\frac{\sqrt{3}}{4}$, soit $\boxed{0.433}$ au millième près.`,
    r`**Étape 1 — Identifier le côté cherché par rapport à l'angle.**
Le triangle est rectangle en $B$, donc $[AC]$ est l'hypoténuse. Par rapport à l'angle $\widehat{BAC} = \frac{\pi}{3}$, le côté $[AB]$ est le côté adjacent et $[BC]$ est le côté opposé.

**Étape 2 — Exprimer $BC$ avec la tangente.**
La tangente d'un angle aigu est le quotient du côté opposé par le côté adjacent :
$$\tan\frac{\pi}{3} = \frac{BC}{AB} = \frac{BC}{x}, \qquad\text{donc}\qquad BC = x\tan\frac{\pi}{3}.$$

**Étape 3 — Remplacer la valeur remarquable.**
Or $\tan\frac{\pi}{3} = \sqrt{3}$, donc $BC = x\sqrt{3}$.

**Étape 4 — Vérifier par une autre méthode.**
On peut aussi calculer $AC = \frac{AB}{\cos\frac{\pi}{3}} = \frac{x}{\frac{1}{2}} = 2x$, puis $BC = AC\sin\frac{\pi}{3} = 2x \times \frac{\sqrt{3}}{2} = x\sqrt{3}$. Le résultat est confirmé.

> **Conclusion.** On a $BC = \boxed{x\sqrt{3}}$, soit $x\sqrt{3}$.`,
    r`**Étape 1 — Calculer la tangente de l'angle.**
Pour l'angle aigu $\theta$ de ce triangle rectangle,
$$\tan\theta = \frac{\text{côté opposé}}{\text{côté adjacent}} = \frac{3}{3\sqrt{3}} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}.$$

**Étape 2 — Reconnaître une valeur remarquable.**
Le cours donne $\tan\frac{\pi}{6} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$, tandis que $\tan\frac{\pi}{4} = 1$ et $\tan\frac{\pi}{3} = \sqrt{3}$. La valeur obtenue est donc celle de l'angle $\frac{\pi}{6}$ : $\theta = \frac{\pi}{6}$.

**Étape 3 — Éliminer les autres propositions.**
A donnerait $\tan\theta = \sqrt{3}$, D donnerait $\tan\theta = 1$, et B correspond à un angle droit, qui n'est pas un angle aigu et pour lequel la tangente n'est pas définie. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\pi}{6}$ ».`,
    r`**Étape 1 — Utiliser les propriétés du losange.**
Dans un losange, les diagonales sont perpendiculaires, se coupent en leur milieu $O$ et chaque diagonale bissecte les angles du losange. Ainsi le triangle $ABO$ est rectangle en $O$ et $\widehat{BAO} = \frac{1}{2}\widehat{BAD} = \frac{\pi}{6}$.

**Étape 2 — Calculer $AO$ avec le cosinus.**
Dans le triangle $ABO$, l'hypoténuse est $AB = 5$ et le côté $[AO]$ est adjacent à l'angle $\widehat{BAO} = \frac{\pi}{6}$. Donc
$$AO = AB \times \cos\frac{\pi}{6} = 5 \times \frac{\sqrt{3}}{2} = \frac{5\sqrt{3}}{2}.$$

**Étape 3 — Calculer $AC$ puis $AC^2$.**
Comme $O$ est le milieu de $[AC]$, on a $AC = 2\,AO = 5\sqrt{3}$, d'où
$$AC^2 = (5\sqrt{3})^2 = 25 \times 3 = 75.$$

**Étape 4 — Vérifier par une autre méthode.**
Le triangle $ABD$ est isocèle en $A$ avec un angle de $\frac{\pi}{3}$ : il est équilatéral, donc $BD = 5$ et $BO = \frac{5}{2}$. Pythagore dans $ABO$ donne $AO^2 = 25 - \frac{25}{4} = \frac{75}{4}$, puis $AC^2 = 4\,AO^2 = 75$. Le résultat est confirmé.

> **Conclusion.** On obtient $AC^2 = \boxed{75}$.`,
    r`**Étape 1 — Revenir au triangle rectangle du cercle trigonométrique.**
Soit $M$ le point du cercle trigonométrique tel que $\widehat{IOM} = \theta$ et $H$ son projeté orthogonal sur $(OI)$. Le triangle $OMH$ est rectangle en $H$, d'hypoténuse $OM = 1$, avec $OH = \cos\theta$ et $HM = \sin\theta$. Comme $0 < \theta < \frac{\pi}{2}$, les points $O$, $H$ et $M$ ne sont pas alignés, et $H$ est distinct de $O$ et de $M$.

**Étape 2 — Étudier les propositions A et B.**
Dans un triangle rectangle, chaque côté de l'angle droit est strictement plus court que l'hypoténuse. Ainsi $HM < OM$, soit $\sin\theta < 1$ : A est vraie. De même $OH < OM$, soit $\cos\theta < 1$ : B est fausse.

**Étape 3 — Étudier les propositions C et D.**
L'inégalité triangulaire stricte dans le triangle $OMH$ donne $OH + HM > OM$, c'est-à-dire $\sin\theta + \cos\theta > 1$ : C est fausse. Enfin, comme $\cos\theta \neq 0$,
$$\tan\theta \times \cos\theta = \frac{\sin\theta}{\cos\theta} \times \cos\theta = \sin\theta,$$
donc D est vraie. Les affirmations vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin\theta < 1$ » et D : « $\tan\theta \times \cos\theta = \sin\theta$ ».`,
    r`**Étape 1 — Traduire la donnée sur le cercle trigonométrique.**
Dans le repère orthonormé $(O\,;I\,;J)$, le point $M$ associé à $\theta$ a pour coordonnées $(\cos\theta\,;\sin\theta)$. Son projeté orthogonal $H$ sur $(OI)$ vérifie donc $OH = \cos\theta = \frac{3}{5}$, et $HM = \lvert \sin\theta \rvert$.

**Étape 2 — Calculer $\sin\theta$ par le théorème de Pythagore.**
Comme $M$ est sur le cercle, $OM = 1$. Le triangle $OMH$ est rectangle en $H$, donc
$$HM^2 = OM^2 - OH^2 = 1 - \left(\frac{3}{5}\right)^2 = 1 - \frac{9}{25} = \frac{16}{25}.$$
Pour $\theta \in ]0\,;\frac{\pi}{2}[$, on a $\sin\theta > 0$, donc $HM = \sin\theta = \frac{4}{5}$.

**Étape 3 — Calculer l'aire du triangle $OIM$.**
La base $[OI]$ mesure $1$ et la hauteur correspondante est $HM = \frac{4}{5}$. Donc
$$\mathcal{A} = \frac{OI \times HM}{2} = \frac{1 \times \frac{4}{5}}{2} = \frac{2}{5} = 0{,}4.$$
On vérifie que $\cos^2\theta + \sin^2\theta = \frac{9}{25} + \frac{16}{25} = 1$, ce qui confirme la valeur de $\sin\theta$.

> **Conclusion.** L'aire du triangle $OIM$ est $\frac{2}{5}$, soit $\boxed{0.4}$.`,
    r`**Étape 1 — Déterminer les angles du triangle.**
Le triangle est rectangle en $A$ et isocèle en $A$, donc $AB = AC$. La somme des angles vaut $\pi$ et les deux angles aigus sont égaux : chacun mesure
$$\frac{\pi - \frac{\pi}{2}}{2} = \frac{\pi}{4}.$$
Ainsi $\widehat{ABC} = \widehat{ACB} = \frac{\pi}{4}$.

**Étape 2 — Exprimer les côtés de l'angle droit.**
L'hypoténuse est $BC = x$. Dans le triangle rectangle, le côté $[AB]$ est adjacent à l'angle $\widehat{ABC}$ et $[AC]$ est opposé à ce même angle :
$$AB = x\cos\frac{\pi}{4} = x \times \frac{\sqrt{2}}{2} = \frac{x\sqrt{2}}{2}, \qquad AC = x\sin\frac{\pi}{4} = x \times \frac{\sqrt{2}}{2} = \frac{x\sqrt{2}}{2}.$$
On retrouve bien $AB = AC$.

**Étape 3 — Calculer l'aire.**
Les côtés $[AB]$ et $[AC]$ sont perpendiculaires, donc
$$\mathcal{A} = \frac{AB \times AC}{2} = \frac{1}{2} \times \frac{x\sqrt{2}}{2} \times \frac{x\sqrt{2}}{2} = \frac{1}{2} \times \frac{2x^2}{4} = \frac{x^2}{4}.$$

**Étape 4 — Vérifier.**
Pour $x = 2$, on obtient $AB = AC = \sqrt{2}$ et une aire égale à $\frac{(\sqrt{2})^2}{2} = 1$, ce que donne aussi $\frac{x^2}{4} = \frac{4}{4} = 1$. La formule est cohérente.

> **Conclusion.** L'aire du triangle $ABC$ vaut $\boxed{\dfrac{x^2}{4}}$, soit $x^2/4$.`,
    r`**Étape 1 — Traduire les deux visées par des tangentes.**
Notons $h = SH$ la hauteur de la tour et $x = AH$ la distance initiale. Les points $B$, $A$, $H$ sont alignés dans cet ordre, donc $BH = x + 20$. Les triangles $SAH$ et $SBH$ sont rectangles en $H$. Ainsi
$$\tan 60^\circ = \frac{SH}{AH} = \frac{h}{x} \qquad\text{et}\qquad \tan 30^\circ = \frac{SH}{BH} = \frac{h}{x + 20}.$$
Comme $\tan 60^\circ = \sqrt{3}$ et $\tan 30^\circ = \frac{1}{\sqrt{3}}$, on obtient $h = x\sqrt{3}$ et $h = \frac{x + 20}{\sqrt{3}}$.

**Étape 2 — Résoudre l'équation.**
En égalant les deux expressions de $h$ :
$$x\sqrt{3} = \frac{x + 20}{\sqrt{3}} \quad\Longrightarrow\quad 3x = x + 20 \quad\Longrightarrow\quad 2x = 20 \quad\Longrightarrow\quad x = 10.$$

**Étape 3 — Calculer la hauteur et vérifier.**
On obtient $h = 10\sqrt{3} \approx 17{,}3205$, soit $17{,}3$ m au dixième près. Vérification : $BH = 30$ m et $\frac{h}{BH} = \frac{10\sqrt{3}}{30} = \frac{\sqrt{3}}{3} = \tan 30^\circ$. De plus, en reculant, l'angle de visée diminue de $60^\circ$ à $30^\circ$, ce qui est cohérent.

> **Conclusion.** La hauteur de la tour est $SH = 10\sqrt{3} \approx \boxed{17.3}$ m.`,
    r`**Étape 1 — Calculer le côté $AB$.**
Le triangle $ABC$ est rectangle en $A$, donc $[BC]$ est l'hypoténuse et $BC = r$. Par rapport à l'angle $\widehat{ABC} = \frac{\pi}{3}$, le côté $[AB]$ est le côté adjacent :
$$AB = BC \times \cos\frac{\pi}{3} = r \times \frac{1}{2} = \frac{r}{2}.$$

**Étape 2 — Se placer dans le triangle $ABH$.**
Comme $H$ est le pied de la hauteur issue de $A$, le triangle $ABH$ est rectangle en $H$ et son hypoténuse est $AB = \frac{r}{2}$. L'angle $\widehat{ABH}$ est l'angle $\widehat{ABC}$, soit $\frac{\pi}{3}$. Le côté $[AH]$ est opposé à cet angle, donc
$$AH = AB \times \sin\frac{\pi}{3} = \frac{r}{2} \times \frac{\sqrt{3}}{2} = \frac{r\sqrt{3}}{4}.$$

**Étape 3 — Vérifier par le calcul de l'aire.**
On a aussi $AC = r\sin\frac{\pi}{3} = \frac{r\sqrt{3}}{2}$. L'aire de $ABC$ vaut $\frac{AB \times AC}{2} = \frac{r^2\sqrt{3}}{8}$ et aussi $\frac{BC \times AH}{2} = \frac{r\,AH}{2}$. En égalant, $AH = \frac{2}{r} \times \frac{r^2\sqrt{3}}{8} = \frac{r\sqrt{3}}{4}$. Le résultat est confirmé.

> **Conclusion.** On a $AH = \boxed{\dfrac{r\sqrt{3}}{4}}$, soit $r\sqrt{3}/4$.`,
    r`**Étape 1 — Construire une hauteur auxiliaire.**
Soit $H$ le projeté orthogonal de $C$ sur la droite $(AB)$. Comme $(DC)$ est parallèle à $(AB)$ et que les angles en $A$ et en $D$ sont droits, le quadrilatère $ADCH$ est un rectangle : en particulier $DC = AH$ et $CH = AD$.

**Étape 2 — Travailler dans le triangle rectangle $BCH$.**
Le triangle $BCH$ est rectangle en $H$ et son hypoténuse est $BC = 8$ cm. L'angle $\widehat{CBH}$ est l'angle $\widehat{ABC}$, qui mesure $60^\circ$. Le côté $[BH]$ est adjacent à cet angle, donc
$$BH = BC \times \cos 60^\circ = 8 \times \frac{1}{2} = 4\text{ cm}.$$
De plus $CH = BC \times \sin 60^\circ = 8 \times \frac{\sqrt{3}}{2} = 4\sqrt{3}$ cm, donc $AD = 4\sqrt{3}$ cm.

**Étape 3 — Calculer $DC$.**
Comme $BH = 4 < 10 = AB$, le point $H$ appartient au segment $[AB]$, donc $AH = AB - BH = 10 - 4 = 6$ cm. Le rectangle $ADCH$ donne enfin
$$DC = AH = 6\text{ cm}.$$

**Étape 4 — Contrôle de cohérence.**
En partant de $B$ vers $C$, le déplacement horizontal est $4$ et le déplacement vertical est $4\sqrt{3}$ : le rapport $\frac{4\sqrt{3}}{4} = \sqrt{3}$ correspond bien à un angle de $60^\circ$ avec l'horizontale. La longueur $DC$ est donc $6$ cm.

> **Conclusion.** La longueur de la base $DC$ est $\boxed{6}$ cm.`,
    r`**Étape 1 — Calculer $AI$.**
Le triangle $ABC$ est équilatéral, donc $AB = AC = BC = 4$ cm. Le point $I$ est le milieu de $[BC]$, donc $BI = IC = 2$ cm. Dans un triangle équilatéral, la médiane issue de $A$ est aussi une hauteur : le triangle $ABI$ est rectangle en $I$. Le théorème de Pythagore donne
$$AI^2 = AB^2 - BI^2 = 4^2 - 2^2 = 16 - 4 = 12, \qquad\text{donc}\qquad AI = \sqrt{12} = 2\sqrt{3}\text{ cm}.$$
La proposition A est vraie.

**Étape 2 — Étudier le triangle rectangle $IHC$.**
Comme $H$ est le projeté orthogonal de $I$ sur $(AC)$, le triangle $IHC$ est rectangle en $H$. Son hypoténuse est $IC = 2$ cm et l'angle $\widehat{ICH}$ est l'angle $\widehat{ACB}$ du triangle équilatéral, soit $60^\circ$. Ainsi
$$CH = IC \times \cos 60^\circ = 2 \times \frac{1}{2} = 1\text{ cm}, \qquad IH = IC \times \sin 60^\circ = 2 \times \frac{\sqrt{3}}{2} = \sqrt{3}\text{ cm}.$$
Donc B est fausse ($CH = 1$ et non $2$) et C est vraie.

**Étape 3 — Calculer $AH$.**
Le point $H$ appartient au segment $[AC]$, donc
$$AH = AC - CH = 4 - 1 = 3\text{ cm}.$$
La proposition D, qui annonce $AH = 2$ cm, est fausse. Les seules affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $AI = 2\sqrt{3}$ cm » et C : « $IH = \sqrt{3}$ cm ».`,
  ],
  "1re-trigonometrie-triangle-rectangle-s2": [
    r`**Étape 1 — Identifier le côté cherché.**
Dans le triangle $ABC$ rectangle en $A$, l'hypoténuse est $BC$ et, par rapport à l'angle $\widehat{ABC}$, le côté $BA$ est le côté adjacent. La relation du cours est donc
$$BA = BC \cos\widehat{ABC} = 10 \cos 30^\circ.$$

**Étape 2 — Calculer.**
Comme $\cos 30^\circ = \frac{\sqrt{3}}{2}$, on obtient
$$BA = 10 \times \frac{\sqrt{3}}{2} = 5\sqrt{3}\ \text{cm} \approx 8{,}66\ \text{cm}.$$

**Étape 3 — Éliminer les autres propositions.**
A donne $5 = 10\sin 30^\circ$, c'est le côté opposé $AC$ et non $BA$. C et D viennent d'erreurs de formule : $10\sqrt{3}$ utilise un cosinus pris égal à $\sqrt{3}$, et $\frac{10\sqrt{3}}{3} = 10\tan 30^\circ$ utilise la tangente.

> **Conclusion.** La bonne réponse est la proposition B : « $5\sqrt{3}$ cm ».`,
    r`**Étape 1 — Repérer le côté opposé et l'hypoténuse.**
Le triangle est rectangle en $A$, donc $BC$ est l'hypoténuse. Par rapport à l'angle $\widehat{ABC}$, le côté $AC$ est le côté opposé. On utilise donc la formule du sinus :
$$AC = BC \sin\widehat{ABC} = 12 \sin 40^\circ.$$

**Étape 2 — Calculer et arrondir.**
La calculatrice, réglée en degrés, donne $\sin 40^\circ \approx 0{,}6428$, d'où
$$AC \approx 12 \times 0{,}6428 \approx 7{,}713\ \text{cm}.$$
Le chiffre des millièmes est $3$, donc l'arrondi au centième est $7{,}71$ cm.

**Étape 3 — Contrôler par le théorème de Pythagore.**
Le côté adjacent vaut $BA = 12\cos 40^\circ \approx 9{,}19$ cm, et $9{,}19^2 + 7{,}71^2 \approx 84{,}46 + 59{,}44 = 143{,}90 \approx 144 = 12^2$ : le résultat est cohérent.

> **Conclusion.** La longueur $AC$ est $\boxed{7{,}71}$ cm (valeur arrondie au centième).`,
    r`**Étape 1 — Calculer le sinus de l'angle.**
Dans ce triangle rectangle, on connaît le côté opposé à $\theta$ et l'hypoténuse. Le rapport adapté est donc le sinus :
$$\sin\theta = \frac{\text{côté opposé}}{\text{hypoténuse}} = \frac{7}{14} = \frac{1}{2}.$$

**Étape 2 — Reconnaître une valeur remarquable.**
Parmi les valeurs remarquables du cours, $\sin 30^\circ = \frac{1}{2}$. L'angle $\theta$ étant aigu, c'est le seul angle dont le sinus vaut $\frac{1}{2}$ : $\theta = 30^\circ$. À la calculatrice, on aurait tapé $\sin^{-1}(0{,}5)$ et obtenu $30$.

**Étape 3 — Vérifier.**
On a bien $14\sin 30^\circ = 14 \times \frac{1}{2} = 7$ cm, ce qui redonne la longueur du côté opposé. L'angle $\theta$ mesure donc $30$ degrés.

> **Conclusion.** La mesure de l'angle $\theta$ est « 30 » degrés, c'est-à-dire $30^\circ$.`,
    r`**Étape 1 — Choisir la bonne relation.**
Le triangle $ABC$ est rectangle en $A$. Par rapport à l'angle $\widehat{ABC}$, le côté $AB$ est le côté adjacent et $AC$ est le côté opposé. La relation qui les relie est la tangente :
$$AC = AB \tan\widehat{ABC} = 4 \tan 60^\circ.$$

**Étape 2 — Calculer.**
Comme $\tan 60^\circ = \sqrt{3}$, on trouve
$$AC = 4\sqrt{3}\ \text{cm} \approx 6{,}93\ \text{cm}.$$

**Étape 3 — Éliminer les autres propositions.**
B est la valeur de $4\tan 30^\circ = \frac{4\sqrt{3}}{3}$ : l'angle a été confondu avec son complémentaire. C vaut $4\sin 60^\circ = 2\sqrt{3}$, obtenu en utilisant le sinus à la place de la tangente. D vaut $\frac{4}{\cos 60^\circ} = 8$, ce qui donnerait l'hypoténuse $BC$ et non $AC$.

> **Conclusion.** La bonne réponse est la proposition A : « $4\sqrt{3}$ cm ».`,
    r`**Étape 1 — Isoler l'hypoténuse.**
Dans le triangle rectangle en $A$, le côté $AC$ est opposé à l'angle $\widehat{ABC}$. La relation $AC = BC\sin\widehat{ABC}$ s'écrit aussi
$$BC = \frac{AC}{\sin\widehat{ABC}} = \frac{6}{\sin 30^\circ}.$$

**Étape 2 — Calculer.**
Comme $\sin 30^\circ = \frac{1}{2}$, on obtient
$$BC = \frac{6}{\frac{1}{2}} = 6 \times 2 = 12\ \text{cm}.$$

**Étape 3 — Éliminer les autres propositions.**
A vaut $6\sin 30^\circ = 3$ : c'est le produit et non la division par le sinus. B vaut $\frac{6}{\cos 30^\circ} = 4\sqrt{3}$, obtenu en divisant par le cosinus au lieu du sinus. D vaut $\frac{6}{\tan 30^\circ} = 6\sqrt{3}$, en utilisant la tangente. L'hypoténuse est bien $12$ cm, ce qui est cohérent puisqu'elle est plus longue que le côté $AC = 6$ cm.

> **Conclusion.** La bonne réponse est la proposition C : « $12$ cm ».`,
    r`**Étape 1 — Modéliser par un triangle rectangle.**
Le mât est vertical, donc perpendiculaire au sol : on obtient un triangle rectangle dont l'angle droit est au pied du mât. L'angle $\alpha$ cherché est l'angle entre le câble et le sol. Par rapport à $\alpha$, le mât de $7$ m est le côté opposé et le segment de $5$ m est le côté adjacent.

**Étape 2 — Calculer la tangente puis l'angle.**
On a
$$\tan\alpha = \frac{\text{opposé}}{\text{adjacent}} = \frac{7}{5} = 1{,}4.$$
La calculatrice en mode degrés donne, avec la touche $\tan^{-1}$,
$$\alpha = \tan^{-1}(1{,}4) \approx 54{,}462^\circ.$$

**Étape 3 — Arrondir et vérifier.**
Au centième de degré, $\alpha \approx 54{,}46^\circ$. Contrôle : le câble mesure $\frac{7}{\sin 54{,}46^\circ} \approx 8{,}60$ m, et $\frac{5}{8{,}60} \approx 0{,}581 \approx \cos 54{,}46^\circ$.

> **Conclusion.** L'angle entre le câble et le sol mesure $\boxed{54{,}46}$ degrés (arrondi au centième).`,
    r`**Étape 1 — Calculer le cosinus de l'angle $\widehat{ABC}$.**
Dans le triangle rectangle en $A$, $BC = 8$ cm est l'hypoténuse et $AB = 4$ cm est le côté adjacent à l'angle $\widehat{ABC}$. Donc
$$\cos\widehat{ABC} = \frac{AB}{BC} = \frac{4}{8} = \frac{1}{2}.$$
L'angle $\widehat{ABC}$ est aigu et son cosinus vaut $\frac{1}{2}$, donc $\widehat{ABC} = 60^\circ$ : A est vraie.

**Étape 2 — Calculer $AC$ et l'angle $\widehat{ACB}$.**
Le côté $AC$ est opposé à $\widehat{ABC}$, donc
$$AC = BC\sin 60^\circ = 8 \times \frac{\sqrt{3}}{2} = 4\sqrt{3}\ \text{cm} \approx 6{,}93\ \text{cm}.$$
B est vraie et D est fausse. Les deux angles aigus d'un triangle rectangle sont complémentaires, donc $\widehat{ACB} = 90^\circ - 60^\circ = 30^\circ$ : C est vraie.

**Étape 3 — Contrôler.**
$AB^2 + AC^2 = 4^2 + (4\sqrt{3})^2 = 16 + 48 = 64 = 8^2 = BC^2$, ce qui est cohérent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\widehat{ABC} = 60^\circ$ », la proposition B : « $AC = 4\sqrt{3}$ cm » et la proposition C : « $\widehat{ACB} = 30^\circ$ ».`,
    r`**Étape 1 — Écrire la relation du cours.**
Dans le triangle rectangle en $A$, $BC$ est l'hypoténuse et $AB$ est le côté adjacent à l'angle $\widehat{ABC}$. La relation $BA = BC\cos\widehat{ABC}$ donne, en isolant $BC$ :
$$BC = \frac{BA}{\cos\widehat{ABC}} = \frac{5}{\cos 40^\circ}.$$

**Étape 2 — Comparer avec les propositions.**
On reconnaît la proposition D. Numériquement, $\cos 40^\circ \approx 0{,}766$, donc $BC \approx \frac{5}{0{,}766} \approx 6{,}53$ cm, ce qui est bien supérieur au côté adjacent $AB = 5$ cm, comme attendu pour l'hypoténuse.

**Étape 3 — Éliminer les autres propositions.**
A inverse le quotient, ce qui donnerait environ $0{,}15$ cm. B donnerait $5\cos 40^\circ \approx 3{,}83$ cm, c'est-à-dire la projection de $AB$ et non l'hypoténuse. C divise par le sinus alors que $AB$ est le côté adjacent à l'angle, pas le côté opposé.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{5}{\cos 40^\circ}$ ».`,
    r`**Étape 1 — Calculer l'hypoténuse avec le théorème de Pythagore.**
Le triangle est rectangle en $A$, donc
$$BC^2 = AB^2 + AC^2 = 5^2 + 12^2 = 25 + 144 = 169,$$
d'où $BC = \sqrt{169} = 13$ cm.

**Étape 2 — Calculer le cosinus de l'angle $\widehat{ABC}$.**
Par rapport à l'angle $\widehat{ABC}$, le côté adjacent est $AB = 5$ cm et l'hypoténuse est $BC = 13$ cm. Ainsi
$$\cos\widehat{ABC} = \frac{AB}{BC} = \frac{5}{13} \approx 0{,}385.$$

**Étape 3 — Éliminer les autres propositions.**
B vaut $\frac{12}{13}$, qui est $\sin\widehat{ABC}$ et non son cosinus. C vaut $\frac{5}{12}$, rapport du côté adjacent au côté opposé, qui ne correspond à aucun des trois rapports du cours pour l'angle $\widehat{ABC}$. D vaut $\frac{12}{5} = \tan\widehat{ABC}$. Seule A correspond à $\cos\widehat{ABC}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{5}{13}$ ».`,
    r`**Étape 1 — Rappeler les relations du cours.**
Dans le triangle rectangle en $A$, $BC$ est l'hypoténuse, $AB$ est le côté adjacent à l'angle $\widehat{ABC}$ et $AC$ est le côté opposé. Les relations du cours sont
$$BA = BC\cos\widehat{ABC}, \qquad AC = BC\sin\widehat{ABC}, \qquad AC = BA\tan\widehat{ABC}.$$

**Étape 2 — Étudier chaque proposition.**
A : de $AB = BC\cos\widehat{ABC}$ on tire $BC = \frac{AB}{\cos\widehat{ABC}}$, le cosinus étant non nul car l'angle est aigu : vraie. B : c'est exactement la troisième relation du cours : vraie. C : $AC$ est le côté opposé, donc $BC = \frac{AC}{\sin\widehat{ABC}}$ et non $\frac{AC}{\cos\widehat{ABC}}$ : fausse. D : $AB$ est le côté adjacent, donc $AB = BC\cos\widehat{ABC}$ et non $BC\sin\widehat{ABC}$ : fausse.

**Étape 3 — Contrôler sur un exemple.**
Pour $BC = 10$ et $\widehat{ABC} = 60^\circ$, on a $AB = 5$ et $AC = 5\sqrt{3}$. Alors $\frac{AB}{\cos 60^\circ} = 10 = BC$ et $AB\tan 60^\circ = 5\sqrt{3} = AC$, tandis que $\frac{AC}{\cos 60^\circ} = 10\sqrt{3} \ne BC$ et $BC\sin 60^\circ = 5\sqrt{3} \ne AB$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $BC = \dfrac{AB}{\cos\widehat{ABC}}$ » et la proposition B : « $AC = AB\tan\widehat{ABC}$ ».`,
    r`**Étape 1 — Calculer la tangente de l'angle.**
Le côté opposé et le côté adjacent à l'angle $\theta$ ont la même longueur $7$ cm. Le rapport adapté est la tangente :
$$\tan\theta = \frac{\text{opposé}}{\text{adjacent}} = \frac{7}{7} = 1.$$

**Étape 2 — Reconnaître la valeur remarquable.**
La valeur remarquable du cours est $\tan 45^\circ = 1$. Comme $\theta$ est un angle aigu, c'est la seule solution : $\theta = 45^\circ$. À la calculatrice, la touche $\tan^{-1}$ appliquée à $1$ redonne bien $45$.

**Étape 3 — Vérifier avec le sinus.**
L'hypoténuse vaut $\sqrt{7^2 + 7^2} = 7\sqrt{2}$ cm, donc $\sin\theta = \frac{7}{7\sqrt{2}} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}$, ce qui correspond bien à $\theta = 45^\circ$ (soit $\frac{\pi}{4}$ radian).

> **Conclusion.** La mesure de l'angle $\theta$ est « 45 » degrés, soit $45^\circ$.`,
    r`**Étape 1 — Calculer le sinus de l'angle $\alpha$.**
La rampe est l'hypoténuse d'un triangle rectangle dont le côté opposé à $\alpha$ est la hauteur de la marche, $0{,}40$ m. Ainsi
$$\sin\alpha = \frac{0{,}40}{4{,}6} = \frac{2}{23} \approx 0{,}0870.$$

**Étape 2 — En déduire l'angle $\alpha$.**
La calculatrice donne
$$\alpha = \sin^{-1}\left(\frac{2}{23}\right) \approx 4{,}988^\circ.$$
On vérifie que $\sin 4{,}988^\circ \approx 0{,}0870$.

**Étape 3 — Calculer la longueur horizontale.**
C'est le côté adjacent à $\alpha$ :
$$L = 4{,}6\cos\alpha \approx 4{,}6 \times 0{,}99621 \approx 4{,}5826\ \text{m}.$$
L'arrondi au centième est $4{,}58$ m. Contrôle par Pythagore : $\sqrt{4{,}6^2 - 0{,}40^2} = \sqrt{21{,}16 - 0{,}16} = \sqrt{21} \approx 4{,}5826$ m.

> **Conclusion.** La longueur horizontale parcourue est $\boxed{4{,}58}$ m (arrondie au centième).`,
    r`**Étape 1 — Utiliser la médiatrice issue du sommet principal.**
Dans un triangle isocèle en $A$, la médiane issue de $A$ est aussi la hauteur et la bissectrice : $H$ est le milieu de $[BC]$ et $(AH)$ est perpendiculaire à $(BC)$. Donc $BH = \frac{12}{2} = 6$ cm et le triangle $ABH$ est rectangle en $H$.

**Étape 2 — Calculer $AH$ et le cosinus de $\widehat{ABC}$.**
Par le théorème de Pythagore dans $ABH$ :
$$AH^2 = AB^2 - BH^2 = 10^2 - 6^2 = 100 - 36 = 64,$$
donc $AH = 8$ cm. Dans $ABH$, pour l'angle $\widehat{ABC}$ (sommet $B$), le côté adjacent est $BH = 6$ et l'hypoténuse est $AB = 10$, donc
$$\cos\widehat{ABC} = \frac{6}{10} = 0{,}6 \ne 0{,}8.$$
A est vraie, B est fausse (0,8 correspondrait à $\frac{AH}{AB}$).

**Étape 3 — Trouver l'angle et vérifier D.**
La calculatrice donne $\widehat{ABC} = \cos^{-1}(0{,}6) \approx 53{,}13^\circ$, donc $\widehat{ABC} \approx 53{,}1^\circ$ : C est vraie. Pour l'angle $\widehat{BAH}$, le côté opposé est $BH = 6$ et l'hypoténuse est $AB = 10$, donc $\sin\widehat{BAH} = \frac{6}{10} = 0{,}6$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AH = 8$ cm », la proposition C : « $\widehat{ABC} \approx 53{,}1^\circ$ » et la proposition D : « $\sin\widehat{BAH} = 0{,}6$ ».`,
    r`**Étape 1 — Exprimer les deux côtés de l'angle droit.**
L'hypoténuse est $BC = 10$ cm. Par rapport à l'angle $\widehat{ABC} = x$, le côté adjacent est $AB$ et le côté opposé est $AC$. Les relations du cours donnent
$$AB = 10\cos x, \qquad AC = 10\sin x.$$

**Étape 2 — Calculer l'aire.**
L'aire d'un triangle rectangle est la moitié du produit des longueurs des deux côtés de l'angle droit :
$$\mathcal{A}(x) = \frac{1}{2} \times AB \times AC = \frac{1}{2} \times 10\cos x \times 10\sin x = 50\sin x\cos x.$$
L'aire est exprimée en cm².

**Étape 3 — Vérifier sur un angle connu.**
Pour $x = \frac{\pi}{4}$, on a $AB = AC = 10 \times \frac{\sqrt{2}}{2} = 5\sqrt{2}$, donc l'aire vaut $\frac{1}{2} \times 5\sqrt{2} \times 5\sqrt{2} = 25$ cm². La formule donne $50 \times \frac{\sqrt{2}}{2} \times \frac{\sqrt{2}}{2} = 50 \times \frac{1}{2} = 25$ cm², ce qui est cohérent.

> **Conclusion.** L'aire du triangle $ABC$ est $\boxed{50\,\text{sin}(x)\,\text{cos}(x)}$ cm².`,
    r`**Étape 1 — Construire un triangle rectangle adapté.**
Comme $\tan\theta = \frac{\text{opposé}}{\text{adjacent}} = \frac{3}{4}$, on considère un triangle rectangle dont un angle aigu vaut $\theta$, dont le côté opposé mesure $3k$ et le côté adjacent $4k$ (avec $k > 0$). Par le théorème de Pythagore, l'hypoténuse mesure
$$\sqrt{(3k)^2 + (4k)^2} = \sqrt{25k^2} = 5k.$$

**Étape 2 — Lire le sinus et le cosinus.**
Dans ce triangle,
$$\sin\theta = \frac{3k}{5k} = \frac{3}{5}, \qquad \cos\theta = \frac{4k}{5k} = \frac{4}{5}.$$
Les rapports ne dépendent pas de $k$ : ils ne dépendent que de l'angle $\theta$.

**Étape 3 — Multiplier et contrôler.**
$$\sin\theta \times \cos\theta = \frac{3}{5} \times \frac{4}{5} = \frac{12}{25} = 0{,}48.$$
Contrôle : $\frac{\sin\theta}{\cos\theta} = \frac{3/5}{4/5} = \frac{3}{4} = \tan\theta$, et $\left(\frac{3}{5}\right)^2 + \left(\frac{4}{5}\right)^2 = \frac{9}{25} + \frac{16}{25} = 1$, en accord avec $3^2 + 4^2 = 5^2$.

> **Conclusion.** La valeur de $\sin\theta \times \cos\theta$ est $\boxed{0{,}48}$.`,
    r`**Étape 1 — Faire apparaître un triangle rectangle.**
Soit $H$ le milieu de la corde $[AB]$. La droite $(OH)$ est perpendiculaire à $(AB)$, donc le triangle $OHA$ est rectangle en $H$. On a $AH = \frac{AB}{2} = 4$ cm et $OA = 5$ cm (rayon du cercle).

**Étape 2 — Calculer la moitié de l'angle au centre.**
Par le théorème de Pythagore, $OH = \sqrt{OA^2 - AH^2} = \sqrt{25 - 16} = 3$ cm. Dans le triangle $OHA$, l'angle $\widehat{AOH}$ a pour côté opposé $AH = 4$ et pour hypoténuse $OA = 5$, donc
$$\sin\widehat{AOH} = \frac{4}{5} = 0{,}8, \qquad \widehat{AOH} = \sin^{-1}(0{,}8) \approx 53{,}13^\circ.$$

**Étape 3 — Doubler et arrondir.**
Le triangle $OAB$ est isocèle en $O$ (car $OA = OB$) ; la hauteur $(OH)$ est donc aussi la bissectrice de l'angle $\widehat{AOB}$, d'où
$$\widehat{AOB} = 2\widehat{AOH} \approx 2 \times 53{,}130^\circ = 106{,}26^\circ.$$
Au dixième de degré, $\widehat{AOB} \approx 106{,}3^\circ$. Contrôle : $\cos\widehat{AOH} = \frac{OH}{OA} = \frac{3}{5} = 0{,}6$, cohérent avec $\widehat{AOH} \approx 53{,}13^\circ$.

> **Conclusion.** L'angle au centre $\widehat{AOB}$ mesure $\boxed{106{,}3}$ degrés (arrondi au dixième).`,
    r`**Étape 1 — Exprimer l'aire en fonction de $x$.**
Dans le triangle rectangle en $A$ d'hypoténuse $BC = 12$ cm, le côté adjacent à l'angle $\widehat{ABC} = x$ est $AB = 12\cos x$ et le côté opposé est $AC = 12\sin x$. L'aire vaut donc
$$\mathcal{A}(x) = \frac{1}{2} \times AB \times AC = \frac{1}{2} \times 12\cos x \times 12\sin x = 72\sin x\cos x.$$

**Étape 2 — Majorer le produit $\sin x\cos x$.**
Le théorème de Pythagore dans $ABC$ donne $AB^2 + AC^2 = BC^2$, soit, en divisant par $12^2$, $\cos^2 x + \sin^2 x = 1$. Or, pour tous réels,
$$(\sin x - \cos x)^2 = \sin^2 x + \cos^2 x - 2\sin x\cos x = 1 - 2\sin x\cos x \ge 0.$$
Donc $\sin x\cos x \le \frac{1}{2}$, et $\mathcal{A}(x) \le 72 \times \frac{1}{2} = 36$.

**Étape 3 — Atteindre le maximum.**
Il y a égalité si et seulement si $\sin x = \cos x$, c'est-à-dire $AB = AC$ : le triangle est isocèle rectangle en $A$, donc $x = \frac{\pi}{4}$. Alors $AB = AC = 12\cos\frac{\pi}{4} = 6\sqrt{2}$ cm et l'aire vaut $\frac{1}{2} \times (6\sqrt{2})^2 = 36$ cm². Le maximum est bien atteint. (Avec la formule du double angle, $\mathcal{A}(x) = 36\sin(2x) \le 36$.)

> **Conclusion.** L'aire maximale du triangle $ABC$ est $\boxed{36}$ cm².`,
    r`**Étape 1 — Traduire la situation.**
Soit $S$ le sommet de la tour, $P$ son pied au sol et $h = SP$ la hauteur cherchée. Les triangles $SPA$ et $SPB$ sont rectangles en $P$, avec $AP = AB + BP = 40 + BP$. Dans $SPB$, l'angle $\widehat{SBP}$ vaut $45^\circ$, donc
$$BP = \frac{h}{\tan 45^\circ} = h.$$

**Étape 2 — Exploiter le premier triangle.**
Dans $SPA$, l'angle $\widehat{SAP}$ vaut $30^\circ$ et
$$AP = \frac{h}{\tan 30^\circ} = h\sqrt{3}.$$
Or $AP = AB + BP = 40 + h$, d'où
$$h\sqrt{3} = 40 + h, \qquad\text{soit}\qquad h(\sqrt{3} - 1) = 40.$$

**Étape 3 — Résoudre et arrondir.**
On obtient
$$h = \frac{40}{\sqrt{3} - 1} = \frac{40(\sqrt{3} + 1)}{3 - 1} = 20(\sqrt{3} + 1) \approx 54{,}641\ \text{m}.$$
Contrôle : $AP = h\sqrt{3} \approx 94{,}64$ m et $40 + BP \approx 40 + 54{,}64 = 94{,}64$ m. La hauteur est donc $54{,}64$ m au centième près.

> **Conclusion.** La hauteur de la tour est $\boxed{54{,}64}$ m (arrondie au centième).`,
    r`**Étape 1 — Abaisser la hauteur issue de $A$.**
Soit $H$ le pied de la hauteur issue de $A$ dans le triangle $ABC$. Les angles $\widehat{ABC}$ et $\widehat{ACB}$ sont aigus, donc $H$ appartient au segment $[BC]$ et $BC = BH + HC$. Les triangles $ABH$ et $ACH$ sont rectangles en $H$.

**Étape 2 — Calculer $AH$ et $BH$ dans le triangle $ABH$.**
L'hypoténuse est $AB = 8$ cm et l'angle en $B$ vaut $45^\circ$ :
$$AH = AB\sin 45^\circ = 8 \times \frac{\sqrt{2}}{2} = 4\sqrt{2}\ \text{cm}, \qquad BH = AB\cos 45^\circ = 4\sqrt{2}\ \text{cm}.$$

**Étape 3 — Calculer $HC$ dans le triangle $ACH$.**
Dans $ACH$, l'angle $\widehat{ACH}$ vaut $30^\circ$ et le côté opposé est $AH = 4\sqrt{2}$ cm. Donc
$$HC = \frac{AH}{\tan 30^\circ} = 4\sqrt{2} \times \sqrt{3} = 4\sqrt{6}\ \text{cm}.$$

**Étape 4 — Additionner et arrondir.**
Ainsi
$$BC = BH + HC = 4\sqrt{2} + 4\sqrt{6} \approx 5{,}657 + 9{,}798 = 15{,}455\ \text{cm}.$$
Plus précisément, $4\sqrt{2} + 4\sqrt{6} \approx 15{,}4548$, donc l'arrondi au centième est $15{,}45$ cm. Contrôle : $AC = \frac{AH}{\sin 30^\circ} = 8\sqrt{2} \approx 11{,}31$ cm, et la hauteur vaut bien $AC\sin 30^\circ = 4\sqrt{2}$ cm.

> **Conclusion.** La longueur $BC$ est $\boxed{15{,}45}$ cm (arrondie au centième).`,
    r`**Étape 1 — Calculer l'angle de la route avec l'horizontale.**
Soit $\alpha$ cet angle. La pente de $12\,\%$ signifie que, pour $100$ m parcourus horizontalement, on monte de $12$ m : dans le triangle rectangle formé par la route, l'horizontale et la verticale,
$$\tan\alpha = \frac{12}{100} = 0{,}12, \qquad \alpha = \tan^{-1}(0{,}12) \approx 6{,}843^\circ.$$

**Étape 2 — Calculer le sinus de $\alpha$ ou utiliser Pythagore.**
La calculatrice donne $\sin\alpha \approx 0{,}11914$. On peut vérifier : pour $100$ m horizontaux, la route mesure $\sqrt{100^2 + 12^2} = \sqrt{10\,144} \approx 100{,}717$ m, et $\frac{12}{100{,}717} \approx 0{,}11915$.

**Étape 3 — Calculer le dénivelé pour $2$ km.**
Le cycliste parcourt $2000$ m sur la route, qui est l'hypoténuse ; le dénivelé est le côté opposé à $\alpha$ :
$$d = 2000\sin\alpha \approx 2000 \times 0{,}119145 \approx 238{,}29\ \text{m}.$$
L'arrondi au mètre près est $238$ m. Contrôle par proportionnalité : $2000 \times \frac{12}{100{,}717} \approx 238{,}29$ m.

> **Conclusion.** Le dénivelé positif accumulé est $\boxed{238}$ m (arrondi au mètre près).`,
  ],
  "1re-trigonometrie-triangle-rectangle-s3": [
    r`**Étape 1 — Rappeler la définition du cours.**
Lorsqu'un observateur vise un point situé au-dessus de l'horizontale, l'angle de visée se mesure entre l'horizontale et la ligne de visée vers ce point.

**Étape 2 — Identifier le vocabulaire.**
Cet angle est appelé angle d'élévation. À l'inverse, si le point visé est situé au-dessous de l'horizontale, on parle d'angle de dépression.

**Étape 3 — Vérifier avec un schéma mental.**
Le triangle formé par l'observateur, la verticale du point visé et l'horizontale est rectangle, et l'angle d'élévation est l'un de ses angles aigus, compris entre $0^\circ$ et $90^\circ$.

> **Conclusion.** L'angle formé par l'horizontale et la ligne de visée vers un point situé au-dessus est l'angle d'élévation : la réponse est « élévation ».`,
    r`**Étape 1 — Schématiser la situation.**
Le triangle formé par l'observateur, le pied de l'arbre et son sommet est rectangle au pied. La distance horizontale vaut $15$ m : c'est le côté adjacent à l'angle de $45^\circ$. La hauteur $h$ est le côté opposé.

**Étape 2 — Appliquer la tangente.**
Comme on ne connaît pas l'hypoténuse, on utilise la tangente :
$$\tan 45^\circ = \frac{h}{15}, \qquad\text{donc}\qquad h = 15\tan 45^\circ = 15 \times 1 = 15\ \text{m}.$$

**Étape 3 — Éliminer les autres propositions.**
A correspondrait à $15\sqrt{3}$, valeur obtenue avec $\tan 60^\circ$ et non $\tan 45^\circ$. C correspondrait à $15\sqrt{2}$, valeur qui utilise l'hypoténuse et non la tangente. D est la moitié de la distance, sans justification. La hauteur trouvée, $15$ m, est bien inférieure à l'hypoténuse $15\sqrt{2} \approx 21{,}2$ m.

> **Conclusion.** La bonne réponse est la proposition B : « $15$ m ».`,
    r`**Étape 1 — Identifier le triangle rectangle.**
L'échelle, le mur et le sol forment un triangle rectangle au pied du mur. L'échelle est l'hypoténuse, de longueur $8$ m. L'angle de $30^\circ$ est l'angle entre le sol et l'échelle. La hauteur $h$ atteinte sur le mur est le côté opposé à cet angle.

**Étape 2 — Utiliser le sinus.**
Puisque l'on connaît l'hypoténuse et que l'on cherche le côté opposé, on utilise le sinus :
$$\sin 30^\circ = \frac{h}{8}, \qquad\text{donc}\qquad h = 8\sin 30^\circ = 8 \times \frac{1}{2} = 4\ \text{m}.$$

**Étape 3 — Vérifier la vraisemblance.**
Le côté opposé à un angle de $30^\circ$ mesure la moitié de l'hypoténuse : $h = 4$ m est bien inférieur à $8$ m. Utiliser le cosinus aurait donné la distance au pied du mur, $8\cos 30^\circ = 4\sqrt{3}$ m, et non la hauteur.

> **Conclusion.** Le sommet de l'échelle atteint le mur à la hauteur $\boxed{4}$ m.`,
    r`**Étape 1 — Examiner les affirmations sur le cosinus et la tangente.**
Pour un angle aigu $\theta$ (donc $0^\circ < \theta < 90^\circ$), le cosinus est le rapport du côté adjacent à l'hypoténuse. Comme le côté adjacent est strictement plus court que l'hypoténuse, $0 < \cos\theta < 1$ : A est vraie. Par définition, $\tan\theta$ est le rapport du côté opposé au côté adjacent : D est vraie.

**Étape 2 — Examiner l'affirmation sur l'hypoténuse.**
Dans un triangle rectangle, l'angle droit est le plus grand angle ; le côté qui lui est opposé, l'hypoténuse, est donc le plus long côté. B est vraie.

**Étape 3 — Réfuter C.**
L'angle d'élévation se mesure entre l'horizontale et la ligne de visée vers un point situé au-dessus. C'est un angle aigu, strictement compris entre $0^\circ$ et $90^\circ$ : il ne peut pas dépasser $90^\circ$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour un angle aigu $\theta$, on a $0 < \cos\theta < 1$. », la proposition B : « L'hypoténuse est toujours le côté le plus long du triangle. » et la proposition D : « Pour un angle aigu $\theta$, on a $\tan\theta = \frac{\text{côté opposé}}{\text{côté adjacent}}$. ».`,
    r`**Étape 1 — Séparer la hauteur en deux parties.**
La hauteur de l'arbre est la somme de la hauteur des yeux de l'observateur, $1{,}60$ m, et de la hauteur $h'$ du sommet de l'arbre au-dessus de l'horizontale passant par les yeux.

**Étape 2 — Calculer $h'$ dans le triangle rectangle.**
Le triangle formé par les yeux, le point de l'arbre situé à la hauteur des yeux et le sommet est rectangle. La distance horizontale $10$ m est le côté adjacent à l'angle de $45^\circ$, et $h'$ est le côté opposé :
$$\tan 45^\circ = \frac{h'}{10}, \qquad\text{donc}\qquad h' = 10\tan 45^\circ = 10\ \text{m}.$$

**Étape 3 — Ajouter et vérifier.**
La hauteur totale vaut $h = 1{,}60 + 10 = 11{,}60$ m. Le résultat est cohérent : à $45^\circ$, le triangle rectangle est isocèle et le côté opposé égale le côté adjacent ; on obtient bien $11{,}6$ m, supérieur à $10$ m.

> **Conclusion.** La hauteur de l'arbre est $\boxed{11{,}6}$ m.`,
    r`**Étape 1 — Schématiser et traduire l'angle de dépression.**
Soit $P$ l'avion, $H$ son projeté vertical au sol et $M$ le point visé. Le triangle $PHM$ est rectangle en $H$ et $PH = 1\,200$ m. L'angle de dépression de $60^\circ$ mesuré depuis l'avion est l'angle entre l'horizontale passant par $P$ et la ligne de visée $(PM)$. Comme $(HM)$ est horizontale, cet angle est égal à l'angle $\widehat{PMH}$ (angles alternes-internes). La distance horizontale cherchée est $HM$.

**Étape 2 — Utiliser la tangente.**
Dans le triangle rectangle, $PH = 1\,200$ m est le côté opposé à l'angle de $60^\circ$ et $HM$ est le côté adjacent :
$$\tan 60^\circ = \frac{1\,200}{HM}, \qquad\text{donc}\qquad HM = \frac{1\,200}{\tan 60^\circ} = \frac{1\,200}{\sqrt{3}} = 400\sqrt{3}\ \text{m}.$$
En effet $\frac{1\,200}{\sqrt{3}} = \frac{1\,200\sqrt{3}}{3} = 400\sqrt{3} \approx 692{,}82$ m.

**Étape 3 — Éliminer les autres propositions.**
B ($600\sqrt{3}$ m) et C ($600$ m) utilisent le sinus ou le cosinus de $60^\circ$ comme si $1\,200$ m était l'hypoténuse, or ici l'hypoténuse est $PM$, pas l'altitude. D ($1\,200\sqrt{3}$ m) vient de $1\,200\tan 60^\circ$, c'est-à-dire d'une multiplication au lieu d'une division par la tangente. Seule la proposition A convient ; on vérifie que $PM = \frac{1\,200}{\sin 60^\circ} = 800\sqrt{3} \approx 1\,385{,}6$ m est bien plus grand que $HM \approx 692{,}8$ m.

> **Conclusion.** La bonne réponse est la proposition A : « $400\sqrt{3}$ m ».`,
    r`**Étape 1 — Identifier les côtés par rapport à l'angle.**
La pente du toboggan est l'hypoténuse du triangle rectangle, de longueur $5$ m. La hauteur du sommet, $3$ m, est le côté opposé à l'angle $\theta$ formé avec le sol. Le côté adjacent est la distance horizontale entre le pied du toboggan et la verticale du sommet, inconnue.

**Étape 2 — Choisir la relation et calculer.**
Connaissant l'hypoténuse et le côté opposé, on utilise le sinus :
$$\sin\theta = \frac{3}{5} = 0{,}6.$$
La calculatrice étant en mode degrés, on obtient $\theta = \arcsin(0{,}6) \approx 36{,}87^\circ$, soit $37^\circ$ arrondi au degré.

**Étape 3 — Éliminer les autres propositions.**
A vient de $\arctan(0{,}6) \approx 31^\circ$, qui utiliserait la tangente alors que $5$ m est l'hypoténuse. C vient de $\arccos(0{,}6) \approx 53^\circ$, qui échange côté opposé et côté adjacent. D supposerait un triangle rectangle isocèle, ce qui donnerait une pente différente. On vérifie que $0 < 0{,}6 < 1$, donc l'angle existe bien.

> **Conclusion.** La bonne réponse est la proposition B : « $37^\circ$ ».`,
    r`**Étape 1 — Analyser les deux premières affirmations.**
Dans un triangle rectangle, l'hypoténuse est le côté opposé à l'angle droit, pas à l'angle aigu $\theta$ : A est fausse. L'angle de dépression se mesure entre l'horizontale et la ligne de visée vers un point situé au-dessous, et non entre la verticale et cette ligne : B est fausse.

**Étape 2 — Vérifier l'affirmation C.**
L'hypoténuse vaut $10$ et l'angle vaut $30^\circ$. Le côté adjacent à $\theta$ s'obtient avec le cosinus :
$$\text{adjacent} = 10\cos 30^\circ = 10 \times \frac{\sqrt{3}}{2} = 5\sqrt{3}.$$
C est vraie.

**Étape 3 — Vérifier l'affirmation D.**
Le côté opposé vaut $6$ et l'hypoténuse $12$, donc
$$\sin\theta = \frac{6}{12} = 0{,}5 = \sin 30^\circ.$$
Comme $\theta$ est un angle aigu, $\theta = 30^\circ$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition C : « Si l'hypoténuse mesure $10$ et $\theta = 30^\circ$, le côté adjacent à $\theta$ mesure $5\sqrt{3}$. » et la proposition D : « Si le côté opposé à $\theta$ mesure $6$ et l'hypoténuse $12$, alors $\theta = 30^\circ$. ».`,
    r`**Étape 1 — Reconnaître un triangle rectangle.**
Le mât, le sol et le hauban forment un triangle rectangle au pied du mât. L'angle $\theta$ cherché est l'angle entre le sol et le hauban. Le côté opposé à $\theta$ est le mât, de longueur $12$ m ; le côté adjacent est la distance au pied, $5$ m.

**Étape 2 — Calculer la longueur du hauban.**
Par le théorème de Pythagore, le hauban mesure
$$\sqrt{12^2 + 5^2} = \sqrt{144 + 25} = \sqrt{169} = 13\ \text{m}.$$
C'est bien l'hypoténuse, le plus long côté du triangle.

**Étape 3 — Déterminer l'angle.**
On connaît le côté opposé et le côté adjacent, donc on utilise la tangente :
$$\tan\theta = \frac{12}{5} = 2{,}4.$$
La calculatrice en mode degrés donne $\theta = \arctan(2{,}4) \approx 67{,}38^\circ$, soit $67{,}4^\circ$ arrondi au dixième. On vérifie la cohérence : $\sin\theta = \frac{12}{13} \approx 0{,}92$, ce qui correspond bien à un angle proche de $67^\circ$.

> **Conclusion.** L'angle formé par le hauban avec le sol est $\boxed{67{,}4^\circ}$ (arrondi au dixième de degré).`,
    r`**Étape 1 — Identifier le triangle rectangle.**
L'arbre vertical, le sol horizontal et la ligne de visée forment un triangle rectangle au pied de l'arbre. L'angle d'élévation de $30^\circ$ est l'angle entre le sol et la ligne de visée. Le côté opposé à cet angle est l'arbre, de hauteur $x$ ; le côté adjacent est la distance horizontale $d$.

**Étape 2 — Écrire la relation avec la tangente.**
On cherche le côté adjacent et on connaît le côté opposé, donc on utilise la tangente :
$$\tan 30^\circ = \frac{x}{d}.$$

**Étape 3 — Isoler $d$ et simplifier.**
Comme $d > 0$ et $\tan 30^\circ = \frac{1}{\sqrt{3}}$ :
$$d = \frac{x}{\tan 30^\circ} = x\sqrt{3}.$$
On vérifie la vraisemblance : pour $x = 10$ m, on obtient $d = 10\sqrt{3} \approx 17{,}3$ m, distance bien supérieure à la hauteur, ce qui est cohérent avec un angle de $30^\circ$ assez faible.

> **Conclusion.** La distance horizontale vaut $d = \boxed{\sqrt{3}\,x}$ mètres.`,
    r`**Étape 1 — Repérer l'angle dans le triangle rectangle.**
Le pylône, le sol et le câble forment un triangle rectangle au pied du pylône. Le câble est l'hypoténuse, de longueur $30$ m. L'angle de $40^\circ$ est donné avec la verticale, au sommet du pylône : c'est l'angle entre le câble et le pylône. La hauteur $h$ du pylône est le côté adjacent à cet angle de $40^\circ$.

**Étape 2 — Choisir la relation et calculer.**
Comme on connaît l'hypoténuse et qu'on cherche le côté adjacent à l'angle de $40^\circ$, on utilise le cosinus :
$$\cos 40^\circ = \frac{h}{30}, \qquad\text{donc}\qquad h = 30\cos 40^\circ \approx 30 \times 0{,}7660 \approx 22{,}98\ \text{m}.$$
La calculatrice doit être en mode degrés. L'arrondi au dixième donne $23{,}0$ m, ce qui correspond à la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A ($19{,}3$ m) vaut $30\sin 40^\circ$ : c'est la distance horizontale entre le pied du pylône et le point d'attache, obtenue en confondant côté opposé et côté adjacent. B ($25{,}2$ m) vaut $30\tan 40^\circ$, ce qui utilise la tangente alors que $30$ m est l'hypoténuse. C ($35{,}8$ m) vaut $30/\tan 40^\circ$, valeur supérieure à l'hypoténuse $30$ m : c'est impossible puisque l'hypoténuse est le plus long côté. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $23{,}0$ m ».`,
    r`**Étape 1 — Faire une figure et repérer l'hypoténuse.**
Le triangle est rectangle en $B$, donc l'hypoténuse est le côté opposé à $B$ : c'est $AC = 13$ cm. Pour l'angle $\widehat{ACB}$, le côté opposé est $AB = 5$ cm et le côté adjacent est $BC$, de longueur inconnue.

**Étape 2 — Calculer $BC$ avec le théorème de Pythagore.**
Aucun angle n'est donné, mais le triangle est rectangle :
$$AC^2 = AB^2 + BC^2, \qquad\text{donc}\qquad BC^2 = 13^2 - 5^2 = 169 - 25 = 144, \qquad BC = 12\ \text{cm}.$$

**Étape 3 — Calculer le sinus et éliminer les distracteurs.**
$$\sin(\widehat{ACB}) = \frac{\text{opposé}}{\text{hypoténuse}} = \frac{AB}{AC} = \frac{5}{13}.$$
B donne $\frac{12}{13} = \cos(\widehat{ACB})$, C donne $\frac{5}{12} = \tan(\widehat{ACB})$ et D est l'inverse de la tangente. La bonne réponse est donc A.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{5}{13}$ ».`,
    r`**Étape 1 — Traduire les deux angles en distances.**
Notons $h$ la hauteur de l'arbre et $d$ la distance initiale de l'observateur au pied de l'arbre. Dans le triangle rectangle initial, $\tan\theta = \frac{h}{d} = \frac{3}{4}$, donc $d = \frac{4h}{3}$. Après un rapprochement de $7$ m, la distance vaut $d - 7$ et l'angle mesure $45^\circ$, donc
$$\tan 45^\circ = \frac{h}{d-7} = 1, \qquad\text{d'où}\qquad d - 7 = h.$$

**Étape 2 — Résoudre l'équation.**
En remplaçant $d$ par $\frac{4h}{3}$ :
$$\frac{4h}{3} - 7 = h \iff \frac{4h}{3} - h = 7 \iff \frac{h}{3} = 7 \iff h = 21.$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
La distance initiale vaut $d = \frac{4 \times 21}{3} = 28$ m, et après rapprochement $28 - 7 = 21$ m : on a bien $\frac{21}{28} = \frac{3}{4}$, puis $\frac{21}{21} = 1 = \tan 45^\circ$. A est la distance initiale $28$ m et non la hauteur ; B vient de $7 \div \frac{3}{4} \approx 9{,}3$ ; D vient de $7 \times \frac{3}{4} = 5{,}25$. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $21$ m ».`,
    r`**Étape 1 — Calculer la distance horizontale entre la tour et l'immeuble.**
Notons $d$ cette distance. L'angle de dépression de $60^\circ$ vers le pied de l'immeuble est l'angle entre l'horizontale passant par le sommet de la tour et la ligne de visée. Dans le triangle rectangle formé par le sommet de la tour, le pied de l'immeuble et la verticale, cet angle a pour côté opposé la hauteur de la tour, $50$ m, et pour côté adjacent $d$ :
$$\tan 60^\circ = \frac{50}{d}, \qquad\text{donc}\qquad d = \frac{50}{\tan 60^\circ} = \frac{50}{\sqrt{3}} \approx 28{,}87\ \text{m}.$$

**Étape 2 — Calculer la dénivellation jusqu'au sommet de l'immeuble.**
L'angle de dépression de $35^\circ$ vers le sommet de l'immeuble donne, dans un triangle rectangle analogue, une dénivellation $v$ telle que
$$\tan 35^\circ = \frac{v}{d}, \qquad\text{donc}\qquad v = d\tan 35^\circ \approx 28{,}87 \times 0{,}7002 \approx 20{,}21\ \text{m}.$$
Le sommet de l'immeuble est donc environ $20{,}21$ m plus bas que le sommet de la tour.

**Étape 3 — En déduire la hauteur de l'immeuble.**
La hauteur de l'immeuble vaut $50 - v \approx 50 - 20{,}21 = 29{,}79$ m, soit $29{,}8$ m arrondi au dixième. On vérifie la cohérence : l'immeuble est plus bas que la tour et l'angle de dépression vers son sommet ($35^\circ$) est plus petit que celui vers son pied ($60^\circ$). Calculatrice en mode degrés.

> **Conclusion.** La hauteur de l'immeuble est $\boxed{29{,}8}$ m (arrondie au dixième).`,
    r`**Étape 1 — Étudier un câble dans son triangle rectangle.**
Pour un câble, le triangle formé par le pylône ($12$ m), le sol et le câble est rectangle au pied du pylône. L'angle au sol vaut $60^\circ$ ; le côté opposé est le pylône ($12$ m) et le câble est l'hypoténuse.
$$\sin 60^\circ = \frac{12}{L}, \qquad\text{donc}\qquad L = \frac{12}{\sin 60^\circ} = \frac{12}{\sqrt{3}/2} = \frac{24}{\sqrt{3}} = 8\sqrt{3}\ \text{m}.$$
A est vraie. B est fausse : $24$ m serait obtenu en remplaçant $\sin 60^\circ$ par $\frac{1}{2}$ (soit un angle de $30^\circ$), or $8\sqrt{3} \approx 13{,}86$ m.

**Étape 2 — Calculer la distance entre les deux ancrages.**
Pour un côté, la distance au pied du pylône est
$$x = \frac{12}{\tan 60^\circ} = \frac{12}{\sqrt{3}} = 4\sqrt{3}\ \text{m}.$$
Les deux ancrages sont de part et d'autre du pied, donc la distance entre eux vaut $2x = 8\sqrt{3}$ m. C est vraie.

**Étape 3 — Déterminer l'angle entre les deux câbles.**
Chaque câble forme avec le sol un angle de $60^\circ$. Dans le triangle rectangle, l'angle entre le câble et le pylône vertical vaut $90^\circ - 60^\circ = 30^\circ$. Les deux câbles étant de part et d'autre du pylône, l'angle entre eux au sommet vaut $30^\circ + 30^\circ = 60^\circ$. D est vraie. Le triangle formé par les deux câbles et le sol est donc équilatéral : ses trois côtés mesurent $8\sqrt{3}$ m.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Chaque câble mesure $8\sqrt{3}$ m. », la proposition C : « La distance entre les deux points d'ancrage au sol est $8\sqrt{3}$ m. » et la proposition D : « L'angle entre les deux câbles, au sommet du pylône, mesure $60^\circ$. ».`,
    r`**Étape 1 — Traduire les angles de dépression.**
Notons $H$ le pied de la tour. Pour le point $A$, l'angle de dépression de $45^\circ$ mesuré depuis le sommet $S$ est l'angle entre l'horizontale passant par $S$ et la ligne de visée $(SA)$. Comme $(HA)$ est horizontale, l'angle $\widehat{SAH}$ vaut aussi $45^\circ$ (angles alternes-internes). De même, $\widehat{SBH} = 30^\circ$.

**Étape 2 — Exprimer $HA$ et $HB$ en fonction de $h$.**
Dans le triangle $SHA$ rectangle en $H$ :
$$\tan 45^\circ = \frac{h}{HA}, \qquad\text{donc}\qquad HA = \frac{h}{\tan 45^\circ} = h.$$
Dans le triangle $SHB$ rectangle en $H$ :
$$\tan 30^\circ = \frac{h}{HB}, \qquad\text{donc}\qquad HB = \frac{h}{\tan 30^\circ} = h\sqrt{3}.$$
Comme $30^\circ < 45^\circ$, le point $B$ est plus éloigné que $A$ : l'ordre sur le sol est $H$, $A$, $B$, donc $HB - HA = AB = 20$ m.

**Étape 3 — Résoudre et vérifier.**
On obtient
$$h\sqrt{3} - h = 20 \iff h(\sqrt{3} - 1) = 20 \iff h = \frac{20}{\sqrt{3} - 1} = 10(\sqrt{3} + 1) \approx 27{,}32\ \text{m}.$$
En effet $\frac{20}{\sqrt{3}-1} = \frac{20(\sqrt{3}+1)}{(\sqrt{3}-1)(\sqrt{3}+1)} = \frac{20(\sqrt{3}+1)}{2} = 10(\sqrt{3}+1)$. Vérification : $HA \approx 27{,}32$ m, $HB \approx 27{,}32 \times 1{,}732 \approx 47{,}32$ m, et $47{,}32 - 27{,}32 = 20$ m.

> **Conclusion.** La hauteur de la tour est $h = 10(\sqrt{3}+1) \approx \boxed{27{,}32}$ m.`,
    r`**Étape 1 — Poser les inconnues et les deux triangles rectangles.**
Soit $s$ la hauteur du socle, en mètres, et $d$ la distance horizontale entre l'observateur et le socle. Le bas de la statue est à la hauteur $s$ et le haut à la hauteur $s + 10$. Les deux triangles rectangles formés avec l'observateur ont le même côté adjacent $d$.

**Étape 2 — Écrire les deux relations avec la tangente.**
Pour le bas de la statue, vu sous $30^\circ$ : $\tan 30^\circ = \frac{s}{d}$, donc $d = \frac{s}{\tan 30^\circ} = s\sqrt{3}$.
Pour le haut de la statue, vu sous $60^\circ$ : $\tan 60^\circ = \frac{s + 10}{d}$, donc $d = \frac{s + 10}{\tan 60^\circ} = \frac{s + 10}{\sqrt{3}}$.

**Étape 3 — Résoudre l'équation.**
En égalant les deux expressions de $d$ :
$$s\sqrt{3} = \frac{s + 10}{\sqrt{3}} \iff 3s = s + 10 \iff 2s = 10 \iff s = 5.$$
La distance horizontale vaut alors $d = 5\sqrt{3} \approx 8{,}66$ m.

**Étape 4 — Vérifier.**
Avec $s = 5$ m, pour le bas de la statue : $\frac{5}{5\sqrt{3}} = \frac{1}{\sqrt{3}} = \tan 30^\circ$ ; pour le haut : $\frac{15}{5\sqrt{3}} = \frac{3}{\sqrt{3}} = \sqrt{3} = \tan 60^\circ$. Les deux angles annoncés sont bien retrouvés.

> **Conclusion.** La hauteur du socle est $\boxed{5}$ m.`,
    r`**Étape 1 — Créer deux triangles rectangles avec la hauteur.**
Le triangle $ABC$ n'est pas rectangle (ses angles mesurent $30^\circ$, $45^\circ$ et $105^\circ$) : on ne peut pas lui appliquer directement la trigonométrie. La hauteur $(CH)$ le partage en deux triangles rectangles en $H$ : $AHC$ et $BHC$. Comme $\widehat{BAC}$ et $\widehat{ABC}$ sont aigus, $H$ est situé entre $A$ et $B$, donc $AB = AH + HB$.

**Étape 2 — Exprimer $AH$ et $HB$ en fonction de $CH$.**
Dans le triangle $AHC$ rectangle en $H$ : $\tan 30^\circ = \frac{CH}{AH}$, donc $AH = \frac{CH}{\tan 30^\circ} = CH\sqrt{3}$.
Dans le triangle $BHC$ rectangle en $H$ : $\tan 45^\circ = \frac{CH}{HB}$, donc $HB = \frac{CH}{\tan 45^\circ} = CH$.

**Étape 3 — Résoudre et arrondir.**
Comme $AH + HB = AB = 10$ cm :
$$CH\sqrt{3} + CH = 10 \iff CH(\sqrt{3} + 1) = 10 \iff CH = \frac{10}{\sqrt{3} + 1} = 5(\sqrt{3} - 1) \approx 3{,}6603\ \text{cm}.$$
On a multiplié par l'expression conjuguée : $\frac{10(\sqrt{3}-1)}{(\sqrt{3}+1)(\sqrt{3}-1)} = \frac{10(\sqrt{3}-1)}{2} = 5(\sqrt{3}-1)$. L'arrondi au centième donne $3{,}66$ cm.

**Étape 4 — Vérifier la vraisemblance.**
$CH \approx 3{,}66$ cm est bien inférieur aux côtés obliques $AC = \frac{CH}{\sin 30^\circ} \approx 7{,}32$ cm et $BC = \frac{CH}{\sin 45^\circ} \approx 5{,}18$ cm. De plus $AH \approx 6{,}34$ cm et $HB \approx 3{,}66$ cm, avec $AH + HB \approx 10$ cm. Calculatrice en mode degrés.

> **Conclusion.** La hauteur $CH$ mesure environ $\boxed{3{,}66}$ cm (arrondie au centième).`,
    r`**Étape 1 — Modéliser la situation.**
Soit $D$ la position du drone et $H$ son projeté vertical sur le sol. Le triangle $DHA$ est rectangle en $H$, avec $DH = 120$ m. L'angle de dépression de $35^\circ$ mesuré depuis $D$ vers $A$ est l'angle entre l'horizontale passant par $D$ et la ligne de visée $(DA)$. Comme $(HA)$ est horizontale, cet angle est égal à l'angle $\widehat{DAH}$ (angles alternes-internes). De même, $\widehat{DBH} = 50^\circ$.

**Étape 2 — Calculer $HA$ et $HB$.**
Dans le triangle $DHA$ rectangle en $H$ : $\tan 35^\circ = \frac{DH}{HA} = \frac{120}{HA}$, donc
$$HA = \frac{120}{\tan 35^\circ} \approx \frac{120}{0{,}7002} \approx 171{,}38\ \text{m}.$$
Dans le triangle $DHB$ rectangle en $H$ : $\tan 50^\circ = \frac{120}{HB}$, donc
$$HB = \frac{120}{\tan 50^\circ} \approx \frac{120}{1{,}1918} \approx 100{,}69\ \text{m}.$$

**Étape 3 — Additionner et vérifier.**
Les bornes sont de part et d'autre du point $H$, donc $H$ appartient au segment $[AB]$ et
$$AB = HA + HB \approx 171{,}38 + 100{,}69 = 272{,}07\ \text{m}.$$
L'arrondi au mètre donne $272$ m. On vérifie la cohérence : l'angle de dépression vers $B$ ($50^\circ$) est plus grand que celui vers $A$ ($35^\circ$), donc $B$ est plus proche de $H$ que $A$, et l'on a bien $HB < HA$. Calculatrice en mode degrés.

> **Conclusion.** La distance entre les deux bornes est $\boxed{272}$ m (arrondie au mètre).`,
    r`**Étape 1 — Se ramener à un triangle rectangle au niveau des yeux.**
Notons $h$ la hauteur du sommet de l'arbre au-dessus du niveau des yeux de l'observateur et $d$ sa distance horizontale initiale à l'arbre. La hauteur totale de l'arbre sera $h + 1{,}65$. Le triangle formé par les yeux, le point de l'arbre situé à la hauteur des yeux et le sommet est rectangle, de côté opposé $h$.

**Étape 2 — Écrire les deux relations.**
À la position initiale, $\tan 42^\circ = \frac{h}{d}$, donc $d = \frac{h}{\tan 42^\circ}$.
Après avoir reculé de $10$ m, la distance horizontale vaut $d + 10$ et $\tan 32^\circ = \frac{h}{d + 10}$, donc $d + 10 = \frac{h}{\tan 32^\circ}$.
En soustrayant la première égalité de la seconde :
$$10 = \frac{h}{\tan 32^\circ} - \frac{h}{\tan 42^\circ} = h\left(\frac{1}{\tan 32^\circ} - \frac{1}{\tan 42^\circ}\right).$$

**Étape 3 — Calculer $h$ puis la hauteur de l'arbre.**
Numériquement, $\frac{1}{\tan 32^\circ} \approx 1{,}6003$ et $\frac{1}{\tan 42^\circ} \approx 1{,}1106$, donc
$$h \approx \frac{10}{1{,}6003 - 1{,}1106} \approx \frac{10}{0{,}4897} \approx 20{,}42\ \text{m}.$$
La hauteur totale de l'arbre vaut $h + 1{,}65 \approx 20{,}42 + 1{,}65 = 22{,}07$ m, soit $22{,}1$ m arrondi au dixième.

**Étape 4 — Vérifier.**
Avec $h \approx 20{,}42$ m, la distance initiale est $d \approx \frac{20{,}42}{0{,}9004} \approx 22{,}68$ m ; après recul, $\frac{20{,}42}{22{,}68 + 10} \approx \frac{20{,}42}{32{,}68} \approx 0{,}625 \approx \tan 32^\circ$. L'angle a bien diminué en reculant, ce qui est cohérent. Calculatrice en mode degrés.

> **Conclusion.** La hauteur de l'arbre est $\boxed{22{,}1}$ m (arrondie au dixième).`,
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
};
