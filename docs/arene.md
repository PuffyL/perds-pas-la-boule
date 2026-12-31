# Le kit de « Erreur de livraison »

Tout est dans `src/arene/`. L'épisode de référence est `episodes/e01-huit-parts/` : le lire en entier avant d'écrire le suivant.

## Ce qui fait la série
- **Un plan toutes les 1 à 1,5 seconde**, jamais plus de 2,5. Chaque plan a une caméra qui bouge et une raison d'être là.
- **Une frappe à chaque idée** : un mot qui claque, un tremblement (`chocs`), un bruitage au même instant.
- **L'enjeu toujours visible** : l'énigme dans l'`Ecran` du haut, et le nombre de candidats restants.
- **On rit de l'écart** entre les génies qui compliquent et Norbert qui livre des pizzas.

## Les plans
`<Plan2 a b de vers entree chocs eclair>` : de la seconde `a` à la seconde `b`, la caméra va de `de` à `vers` ({x, y, z, rot}). Entrées : `coupe`, `frappe` (zoom sec), `gauche droite haut bas` (panoramique filé). `chocs={[t, [t, force]]}` fait trembler l'image. `eclair` : flash blanc, deux par épisode au plus.
Se caler sur les mots, jamais sur des secondes écrites en dur : `d("ligne")`, `f("ligne")`, `mot("ligne", "mot")`, `mot("ligne", "mot", 2)` pour la deuxième fois. Attention : `mot` cherche un morceau, « 6 » trouve « 60 », et « il » trouve « aiguilles ».

## Les personnages
| Composant | Réglages utiles |
|---|---|
| `<Norbert>` | `moue` (neutre sourire malin peur choc soupcon blase colere), `regard {x, y}`, `mg` `md` (où vont les mains), `gg` `gd` (poing index paume pouce), `rg` `rd` (angle de la main), `boite`, `roulette`, `sueur`, `tete`, `penche`, `parle={parle("norbert")}` |
| `<Hadrien>`, `<Odette>`, `<Professeure>` | les mêmes. Hadrien : `reflet`, `lunettes={false}`. Odette : `tricot` (0 : les mains libres) |
| `<GrandeBoule>` | `tete` (malin rire chut surprise ennui), `clin`, `ampoules` (0 à 1), `parle={parle("boule")}` |
| `<Cent>` | les cent, vus de haut. `tombe(i)` de 0 à 1, `vise` (99 = Norbert), `regarde` (x vers lequel ils se tournent) |
| `<Rangee>` | silhouettes du fond, `de` premier numéro, `fin` dernier, `regard`, `rouge` |
| `<Mortier>`, `<Numero12>`, `<Numero27>` | les génies de passage : le 12 rate tout au laser (`brule`), le 27 parle aux objets. En inventer un par épisode, pour le gag du milieu |

Les pieds sont en (x, y), le personnage monte vers le haut. Norbert mesure environ 960 à `z=1` : `y=1580, z=1.1` en pied, `y=2130, z=2` en gros plan.

**Un génie de passage ne se dessine plus : il se compose.** `<Candidat n peau habit pantalon chev cheveux tenue carrure moue regard mg md penche pas sueur>` : `cheveux` chauve, brosse, carre, chignon, boucles, casque, bandeau ; `tenue` pull, gilet, debardeur, blouse ; `carrure` 1.35 pour un costaud ; `pas={s * 20}` pour le faire marcher. Varier les âges, les carrures et les couleurs de peau, jamais un cliché sur une origine ou une religion.

Poses de Norbert qui marchent (sans la boîte) : il réfléchit `md={[232, -640]} gd="index" rd={-128} coude="bas"` ; il hausse les épaules `md={[330, -470]} gd="paume" rd={-50} coude="bas"` ; il montre `md={[250, -430]} gd="index" rd={6}` ; pouce levé `md={[270, -640]} gd="pouce" rd={0} coude="bas"`.
Pas de doigt levé tout seul (`index` ou `pouce` vers le haut) : en petit, il se lit de travers. Préférer `paume`, ou l'index sur la tempe. Un objet transparent laisse voir la ligne du sol et paraît plein d'eau : baisser `sol` dans `<FondArene>`.
Quand l'`Ecran` est affiché, tout visage reste au-dessous de 620 : descendre le personnage plutôt que le rétrécir.

## Les morceaux tout prêts (`Commun.tsx`)
`ROLES` (couleurs des sous-titres), `<Fond s regard graine teinte>` (gradins et candidats), `<Eclate s c l>` (fond de couleur qui tourne), `chute(s, t, dehors, combien)` (qui tombe, et quand, pour `<Cent tombe>`), `<Ardoise>`, `<EtToi>`, `<CinqSecondes s indice>`, `<Plafond s trous>` (les trappes vues d'en dessous), `<ASuivre s a ligne>` (le carton de fin). `episodes/e02-six-verres/` montre comment les utiliser.

## Le décor et les objets
`<FondArene s teinte>` (`gradins={false}` pour un fond nu), `<Brume>`, `<Trappe ouverte couleur>`, `<Vitesse>`, `<Vignettage>`, `<PartPizza>`, `<Coupe>`, `<Plateau>`, `<Pastille>`, `<Ticket>`, `<PorteBlindee>`, `<Trophee>`, `<Scooter>`, `<Charbon>`, `<Verre>`, `<Table>`, `<Verdict bon>` (coche ou croix), et sur la route `<Camion>`, `<Pont partie>`, `<Roue plat>`, `<Loupe>`, `<MainNorbert>`, `<Carnet>`, `<Telephone>`. Au comptoir (`Comptoir.tsx`) : `<Bouteille rot piece bouchon>` (`horsBouteille` donne la place d'un point à l'écran quand elle est penchée), `<Piece>`, `<Bouchon>`, `<TireBouchon>`, `<Marteau>`, `<Aimant force>`, `<Aiguille etiquette>` (celles d'Odette), `<Lunettes>`, `<Interdit p>` (le rond rouge barré), `<Poing>` (une main qui tient, aux couleurs de qui on veut), `<PaumeQuiAppuie>`, et `etoile(r)`. Un objet nouveau se dessine dans la scène, avec un contour `A.encre` de 10 à 12 px, et se range dans `src/arene/Objets.tsx` s'il doit resservir.

## Les textes
`<Karaoke>` (sous-titres, `yParLigne`, `tais` pour se taire quand un grand texte dit déjà le mot : l'intervalle finit à `mot(...) - 0.06`, l'instant où la phrase suivante s'affiche, sinon l'ancien mot clignote une image), `<Frappe>`, `<Ecran>`, `<Compteur valeurs>`, `<Fiche nom role>`.
Rien d'essentiel au-dessus de 200 px, au-dessous de 1 500 px, ni à droite de 940 px dans la moitié basse.

## Les voix
Une voix par rôle dans `moteur/roles.json`, dessinée une fois et gardée dans `voix/`. **Ne pas les changer** : Léo a choisi celle de la Boule. `debits` : syllabes par seconde, la Boule file (6,2 à 7,4). `trou` : silence maximal à l'intérieur d'une phrase.
Écrire des phrases entières plutôt que des bouts : la voix y met le ton. Entre deux lignes, `pause` de 0,05 à 0,2 s, sauf avant un gag ou une chute (0,3 à 0,8 s).
La reconnaissance vocale note chaque prise : accord net au-dessous de 0,95, changer la phrase ou écrire `[affiché|prononcé]`.

## Le son
Ambiances : `arene` (lourd), `arene-tension` (cœur et horloge), `arene-heros` (tout monte), `arene-mystere`, `silence` (juste avant une chute). Bruitages de la série : `boom braam trappe buzz fouet lame tranche empile lampe alerte cri souffle laser verre verse`. Au moins un bruitage par plan. `"ligne:mot#2"` vise le deuxième « mot » de la ligne.
