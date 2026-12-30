# Prompt maître : une énigme animée, du script au MP4

Fusion de deux prompts (« script + storyboard prêt pour Reels / TikTok » et « vidéo animée / motion design »), revue le 30 décembre 2026 d'après ce qui marche chez trois comptes d'énigmes français.

## La formule, la même chaque jour

La question tout de suite. Une situation. Trois indices. Cinq secondes. La réponse. Un détail caché. « Pose-la à quelqu'un. »

C'est la formule qui fait revenir : on n'y touche pas avant dix vidéos en ligne. Ce qui change à chaque fois, c'est l'histoire, le décor et la musique.

## La commande

Crée une vidéo verticale animée (1080 × 1920, 30 images/s, 30 à 40 s) pour TikTok, Instagram et YouTube Shorts, sur [FAIT ou SUJET], pour des curieux de 15 à 45 ans qui n'y connaissent rien.

La chaîne s'appelle Perds pas la boule. Chaque vidéo apprend une seule chose simple. Jamais de natation.

## 1. L'énigme

- Une situation, pas un calcul. Quelqu'un vit quelque chose d'impossible en apparence. On doit pouvoir trouver sans poser d'opération : pas de pesées, de sabliers, de pourcentages ni de codes.
- Un classique sur trois. Deux vidéos partent d'un fait vrai et d'une histoire inventée pour la chaîne. La troisième reprend une énigme connue, racontée autrement : un autre héros, un autre lieu, une chute en plus. Jamais le texte ni la mise en scène d'une vidéo existante.
- Trouvable. Les trois indices suffisent. À la révélation on doit se dire « mais oui ! », pas « comment j'aurais pu savoir ? ».
- Juste. Le fait est confirmé par deux sources fiables et indépendantes, et rien n'est affirmé au-delà. Pour un classique, la solution tient vraiment debout.
- Un truc en plus. Un détail caché que l'on remarque au deuxième visionnage : dans l'image, le compte à rebours, la mascotte.

## 2. Le script

- 0 à 3 s, la question. Dite et écrite avant la troisième seconde, en six mots au plus (« Qui a triché ? »). Elle se lit en entier dès la première image et reste en haut les 5 premières secondes. Pas de bonjour, pas de logo.
- 3 à 11 s, la situation : un lieu, un prénom, une action, un raté.
- 11 à 16 s, trois indices, ou trois suspects. Le troisième vend presque la mèche.
- 16 à 23 s, à toi : « Tu as cinq secondes », la même question en grand, compte à rebours muet.
- 23 à 33 s, la révélation : le coupable, puis le mécanisme en deux phrases, puis la preuve en image.
- 33 à 40 s, le détail caché, puis « Pose-la à quelqu'un », avec une raison de le faire maintenant (« juste avant minuit », « ce soir à table »). Jamais « abonne-toi », jamais « écris en commentaire ».

Ton parlé, tutoiement, phrases de 3 à 12 mots, zéro jargon, zéro « saviez-vous que ».
90 à 105 mots prononcés. Les nombres s'écrivent en toutes lettres pour la voix : [61|soixante et une].
Sortie lisible : un tableau Timecode · Plan · Voix off · Texte écran.

La légende commence par la question, puis « Pose-la à quelqu'un ». L'explication vient après, jamais dans la première ligne : elle donnerait la réponse. 3 à 5 mots-dièse.

## 3. L'image

- Typographie cinétique, fond sombre (feutre vert), accents jaune et corail, plans de 1 à 3 s.
- La boule est l'actrice. Elle joue un rôle dans l'histoire : complice, coupable, victime, témoin. Jamais une simple décoration.
- Montrer le mécanisme, pas l'écrire. Sans le son, on doit comprendre.
- Sous-titres karaoké mot à mot, juste sous le centre de l'image (vers 65 % de la hauteur), sur une ligne.
- Zone sûre : rien d'essentiel au-dessus de 220 px, au-dessous de 1440 px, ni à droite de 940 px. Pas de bandes noires.
- Chaque épisode a ses propres décors et sa propre musique. La formule se répète, jamais la mise en scène : YouTube ne monétise pas les vidéos interchangeables.
- Pas de personne réelle, pas de marque, pas de personnage connu, pas d'extrait sonore ou visuel emprunté.

## 4. Les livrables

1. episodes/<numéro-nom>/episode.json : lignes de voix, musique, bruitages, légende, sources.
2. episodes/<numéro-nom>/scene.tsx : la mise en scène, avec le kit (docs/kit.md).
3. Le MP4, prêt à publier, avec sa légende et ses sources.
