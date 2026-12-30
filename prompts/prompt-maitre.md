# Prompt maître : une énigme animée, du script au MP4

Fusion de deux prompts : « script + storyboard prêt pour Reels / TikTok » et « vidéo animée / motion design ».
Là où ils se contredisaient, le choix fait est indiqué entre parenthèses.

## La commande

Crée une vidéo verticale animée (1080 × 1920, 30 images/s, **30 à 40 s**) pour Instagram, TikTok et YouTube Shorts,
sur **[FAIT ou SUJET]**, pour **des curieux de 15 à 45 ans qui n'y connaissent rien**.
*(25 s dans un prompt, 30 à 40 s dans l'autre : une énigme a besoin de temps pour chercher, donc 30 à 40 s.)*

La chaîne s'appelle **Perds pas la boule**. Chaque vidéo est une petite histoire-énigme qui apprend **une seule chose simple**.
Jamais de natation.

## 1. L'énigme

- **Une histoire, pas une devinette.** Quelqu'un vit quelque chose d'impossible en apparence. Tout est vrai, tout s'explique.
- **Inédite.** Pas un classique (l'ascenseur, le 29 février, les deux portes, les plaques d'égout…). Le fait peut être connu des spécialistes, l'histoire doit être inventée.
- **Trouvable.** Les trois indices suffisent. À la révélation on doit se dire « mais oui ! », pas « comment j'aurais pu savoir ? ».
- **Juste.** Le fait est confirmé par deux sources fiables et indépendantes, le calcul est refait, et rien n'est affirmé au-delà.
- **Un truc en plus.** Un détail caché que l'on remarque au deuxième visionnage : dans l'image, le compte à rebours, la mascotte.

## 2. Le script

| Moment | Rôle | Consigne |
|---|---|---|
| 0 à 3 s | **Accroche** | Une phrase bizarre et vraie. Le **surtitre** est visible les 5 premières secondes. |
| 3 à 11 s | **Problème** | Un lieu, un prénom, une action, un raté. |
| 11 à 16 s | **3 points concrets** | Ce sont les trois indices. Le troisième vend presque la mèche. |
| 16 à 23 s | **À toi** | « Tu as cinq secondes », la question écrite en grand, compte à rebours muet. |
| 23 à 33 s | **Révélation** | Le coupable, puis le mécanisme en deux phrases, puis la preuve en image. |
| 33 à 40 s | **Appel naturel** | Une question à laquelle on répond en un mot. Jamais « abonne-toi ». |

- Ton parlé, tutoiement, phrases de 3 à 12 mots, zéro jargon, zéro « saviez-vous que ».
- 90 à 105 mots prononcés. Les nombres s'écrivent en toutes lettres pour la voix : `[61|soixante et une]`.
- Sortie lisible : un tableau **Timecode · Plan · Voix off · Texte écran**.

## 3. L'image

- **Typographie cinétique, fond sombre (feutre vert), accents jaune et corail, plans de 1 à 3 s.**
- **La boule est l'actrice.** Elle joue un rôle dans l'histoire : complice, coupable, victime, témoin. Jamais une simple décoration.
- **Montrer le mécanisme**, pas l'écrire. Sans le son, on doit comprendre.
- **Sous-titres karaoké mot à mot**, au milieu de l'image, sur une ligne. *(L'un disait « centrés verticalement », l'autre « au milieu, jamais collés en bas » : ils sont juste sous le centre, vers 65 % de la hauteur, pour laisser voir l'action.)*
- **Zone sûre** : rien d'essentiel au-dessus de 220 px, au-dessous de 1440 px, ni à droite de 940 px. Pas de bandes noires.
- **Chaque épisode a ses propres décors et sa propre musique.** Pas de modèle recopié d'une vidéo à l'autre : YouTube ne monétise pas les vidéos interchangeables.
- Pas de personne réelle, pas de marque, pas de personnage connu, pas d'extrait sonore ou visuel emprunté.

## 4. Les livrables

1. `episodes/<numéro-nom>/episode.json` : lignes de voix, musique, bruitages, légende, sources.
2. `episodes/<numéro-nom>/scene.tsx` : la mise en scène, avec le kit (`docs/kit.md`).
3. Le MP4, prêt à publier, avec sa légende (accroche, une phrase, la question, 3 à 5 mots-dièse) et ses sources.
