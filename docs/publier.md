# Publier avec Buffer

Buffer publie sur TikTok et Instagram avec l'offre gratuite : 3 comptes, 10 publications en attente par compte. L'humain y a relié lui-même ses comptes.

Les comptes qui ne sont pas dans Buffer passent par Zernio et Meta : `docs/publier-zernio-meta.md`.

**1. Retrouver les comptes.** `get_account` donne l'organisation, `list_channels` les comptes. Compte absent ou déconnecté : le dire à l'humain en premier, et continuer avec l'autre.

**2. Vérifier que la vidéo n'est pas déjà partie.** `list_posts` sur chaque compte, `createdAt` des trois derniers jours, tous les statuts. Si la première ligne de la légende y est déjà :
- `sent` ou `sending` : ne rien republier, compléter la fiche (liens, heure, statut `publiee`), puis passer à l'épisode suivant qui est dû ;
- `scheduled` : la laisser partir à l'heure prévue. Si la fiche est `bloquee`, la retirer avec `delete_post` : c'est le seul cas où l'on supprime ;
- `error` : lire le message. Compte à reconnecter : le dire à l'humain. Autre raison : la corriger, puis un seul nouvel essai.

**3. Envoyer le fichier.** `upload_asset` avec `url` = `urlPublique` et `name` = `<id>.mp4`. Statut `processing` : `list_assets` jusqu'à `ready`. Le même fichier sert aux deux comptes.

**4. Publier**, un `create_post` par compte, TikTok puis Instagram :
- `schedulingType: "automatic"`, `mode: "shareNow"` ;
- `text` : la légende, une ligne vide, puis les mots-dièse (5 au plus) ;
- `assets: [{ video: { id, metadata: { thumbnailOffset } } }]`, où `thumbnailOffset` vaut `couverture` dans `episode.json`, en millisecondes ;
- TikTok : `metadata: { tiktok: { isAiGenerated: true } }` ;
- Instagram : `metadata: { instagram: { type: "reel", shouldShareToFeed: true, isAiGenerated: true } }`.

**5. Contrôler.** `get_post` jusqu'à `sent`, deux minutes au plus, puis écrire le lien et l'heure dans la fiche. Encore `sending` : le noter, et regarder de nouveau en fin de passage.

**6. Les chiffres.** `list_posts` avec `includeMetrics: true` ; Buffer les rafraîchit une fois par jour. Ce qui manque se lit avec Firecrawl : `scrapecreators/tiktok/user-videos` et `scrapecreators/instagram/user-reels`.

**7. Les commentaires.** On n'y répond pas depuis Buffer. Pour préparer des brouillons, les lire avec `scrapecreators/tiktok/video-comments` et `scrapecreators/instagram/post-comments`.

Rien d'autre dans Buffer : aucun autre compte, aucune retouche d'une publication en ligne, aucune offre payante.

## La story qui annonce la vidéo (Instagram seulement)

Une fois la vidéo en ligne sur Instagram, une story l'annonce. Elle ne compte jamais dans la réussite du passage : en échec, on le note et on continue, sans nouvel essai.
1. `node moteur/story.mjs <couverture> <story.jpg>`, avec la couverture de la vidéo publiée : `videos/<id>.jpg` sur la branche `gh-pages`.
2. Dans Buffer, `list_posts` du compte Instagram : si une story est déjà partie depuis moins d'une heure, s'arrêter là.
3. Donner une adresse publique à l'image, car le shell n'atteint pas `uploads.buffer.com`. Dans un clone neuf de `gh-pages` : retirer `videos/*-story.jpg`, déposer `videos/<id>-story.jpg`, un commit simple, puis `git push` sans forcer (d'autres tâches écrivent sur cette branche). GitHub Pages met 1 à 2 minutes à la servir.
4. `upload_asset` avec cette adresse en `url`, puis un `create_post` : `schedulingType: "automatic"`, `mode: "shareNow"`, `assets: [{image: {id}}]`, `metadata: {instagram: {type: "story", shouldShareToFeed: false, isAiGenerated: true}}`.

Par Meta, le workflow s'en charge : `docs/publier-zernio-meta.md`. TikTok n'accepte pas de story par ce chemin.
