# Le kit d'animation

La base commune à toutes les vidéos. **Pour la série « Erreur de livraison », lire d'abord `docs/arene.md`** : personnages, décors, plans et textes de l'arène s'ajoutent à ce qui suit, et l'épisode de référence est `episodes/e01-huit-parts/`.

Un épisode = `episodes/<id>/episode.json` + `episodes/<id>/scene.tsx`. 

## Le temps, calé sur la voix
```tsx
const T = useTemps();
T.s                       // seconde courante
T.d("rate"), T.f("rate")  // début et fin de la ligne « rate »
T.mot("cri", "minuit")    // instant où le mot est prononcé
T.duree
```
Toujours caler une action sur un mot, jamais sur une seconde écrite en dur : la voix peut changer.

## Mouvement
`entre(s, a, b, de, vers, E.douce)` · `pop(s, a)` ressort · `cles(s, [[t, v], ...])` · `secousse(s, a, force)` · `prog(s, a, b)` 0 à 1 · `alea(graine, i)` hasard reproductible.
Courbes : `E.lin entree sortie douce vive depasse recul rebond elastique`.

## Composants
| Composant | Sert à |
|---|---|
| `<Plan a b entree sortie>` | un plan et ses passages (`coupe droite gauche haut bas zoom iris`) |
| `<Fond>`, `<Scene camera>` | le feutre, puis la toile SVG 1080 × 1920 avec caméra (x, y, z, rot) |
| `<Boule>` | la mascotte. `humeur` : neutre sourire rire oh coupable siffle dort clin malin. `peau` : lisse numero terre neige disco petanque bonbon lune |
| `<Perso>`, `<Foule>` | personnages. Poses dans `POSES`, `melangePose`. `tenue` change tout : bonnet, cheveux, barbe, lunettes |
| `<SousTitres>`, `<Surtitre>` | karaoké et titre du haut. `masquer={["ligne"]}` quand le grand texte dit déjà la même chose |
| `<GrosTexte>`, `<Etiquette>`, `<Tampon>` | textes qui claquent, tombent, se tamponnent |
| `<Afficheur>`, `<Coche>` | horloge à segments, validation |
| `<Confettis> <Feu> <Neige> <Etoiles> <Rayons>` | effets |
| `<Rebours>` | compte à rebours où la boule rebondit |
| `<Logo fuite>` | signature, après « pose-la à quelqu'un » |

Le reste (objets, lieux, mécanismes) se dessine en SVG dans la scène : des formes simples, pleines, sans contour, 5 couleurs au plus, prises dans `C`.

## Son
Tout est synthétisé, aucun droit à payer. `python moteur/son.py --liste` donne les bruitages et instruments.
Changer à chaque épisode `graine`, `tempo` (100 à 126), `tonique` et `instrument` : la musique est différente à chaque fois.

## Relire avant de rendre
```bash
node moteur/fabriquer.mjs <id> --images 0,1.5,3,6,...     # voix + son + planche de contrôle
node moteur/fabriquer.mjs <id>                            # tout, jusqu'au MP4 contrôlé
```
Regarder la planche à chaque fois, en commençant par l'image 0 : la question doit s'y lire en entier. Points à vérifier : sous-titres sur un visage, texte coupé ou hors zone, objet qui déborde, plan vide plus d'une demi-seconde, accents rognés.
