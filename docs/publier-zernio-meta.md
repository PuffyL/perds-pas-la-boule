# Publier par Zernio et par Meta

Buffer gratuit s'arrête à trois comptes. Les autres passent par le workflow `.github/workflows/publier.yml`, qui lance `moteur/publier.py` : TikTok par Zernio, Instagram par l'API officielle de Meta. Tout est gratuit.

**Les clés.** Elles vivent seulement dans les secrets GitHub Actions du dépôt : `ZERNIO_API_KEY` et `META_IG_TOKEN`. Jamais dans un fichier, une conversation ou un journal. Le workflow ne se lance qu'une fois présent sur `main`.

**1. Vérifier les accès**, sans vidéo et sans rien publier :
```bash
D=repos/puffyl/perds-pas-la-boule/actions/workflows/publier.yml/dispatches
gh api -X POST $D -f ref=main -f 'inputs[mode]=verifier' -f 'inputs[tiktok]=<compte>' -f 'inputs[instagram]=<compte>' -f 'inputs[cle]=<repère unique>'
```

**2. Déposer le fichier accepté.** `bash moteur/deposer-accepte.sh <id> <fichier.mp4>` affiche l'adresse publique et l'empreinte. Le workflow attend que GitHub Pages serve exactement ce fichier, sinon il ne publie rien.

**3. Publier.** La même commande avec `mode=publier`, `id`, `video` (l'adresse), `sha256` (l'empreinte), `legende` (légende, ligne vide, mots-dièse), `couverture` (en millisecondes) et `accord=oui`. `accord=oui` veut dire que Léo a accepté **cette** version : Zernio le déclare à TikTok. Sans son accord, on ne lance pas. Un réseau vide n'est pas utilisé.

**La story, sur Instagram seulement.** `node moteur/story.mjs <couverture> <story.jpg>` fabrique l'image, `deposer-accepte.sh <id> <fichier.mp4> <story.jpg>` la dépose avec la vidéo, puis on ajoute `story` (son adresse) et `story_sha256` à la commande. Elle part une fois la vidéo en ligne, et reste 24 heures. L'API ne permet pas d'y mettre un lien. Un échec (`story.statut`) ne remet pas la vidéo en cause. TikTok n'a pas de story par API.

**4. Lire le résultat.** Retrouver le lancement par son repère dans `gh api "repos/puffyl/perds-pas-la-boule/actions/workflows/publier.yml/runs?per_page=10"` (champ `display_title`), attendre `completed`, puis lire ses tâches (`actions/runs/<run>/jobs`) et l'annotation `resultat` (`check-runs/<job>/annotations`) : un JSON par réseau, avec `statut`, `lien` ou `raison`.
- `en-ligne` : c'est parti. `deja: true` : la vidéo y était déjà, rien n'a été renvoyé.
- `en-cours` : TikTok traite encore la vidéo. Relancer plus tard la même commande : elle retrouve la publication au lieu d'en créer une autre.
- `echec` : lire `raison`. Un seul nouvel essai, après correction.

L'étiquette « généré par IA » est toujours activée. Tests, sans réseau ni clé : `python3 moteur/test_publier.py`.
