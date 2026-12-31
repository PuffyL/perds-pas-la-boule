# Perds pas la boule

Une série d'énigmes animées, deux épisodes par jour, fabriquée et publiée automatiquement. En ce moment : **« Erreur de livraison »**, cent génies enfermés dans une arène, et un livreur de pizza qui n'a rien à faire là.

**Dans Claude** : une tâche planifiée suit `CLAUDE.md` chaque jour. Tout se pilote depuis le tableau de bord.

**Sur ton PC (Windows)**, si tu veux bidouiller une vidéo à la main. Il faut Node 22, Python 3.10 ou plus, et ffmpeg (`winget install Gyan.FFmpeg`).

```bash
git clone https://github.com/PuffyL/perds-pas-la-boule && cd perds-pas-la-boule
npm run installer                      # une seule fois, télécharge aussi les voix (environ 11 Go avec les outils)
npm run studio                         # l'atelier : lecture image par image, dans le navigateur
npm run fabriquer -- e01-huit-parts     # refait la vidéo dans sortie/
```

## Ce qu'il y a dedans
- `prompts/` : le prompt maître (tes deux prompts fusionnés) et les règles de réponse aux commentaires
- `src/kit/` : la boule, les personnages, les sous-titres, les effets
- `episodes/` : une énigme par dossier
- `chaines/` : les autres chaînes, chacune avec ses personnages, ses décors et ses voix (`docs/chaines.md`)
- `moteur/` : voix, musique, rendu, contrôle, hébergement

## Licences
- Animation : [Remotion](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md), gratuit pour un particulier ou une société de 3 salariés au plus, payant au-delà.
- Voix de la série : [Qwen3-TTS](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base), licence Apache 2.0. Ce sont des voix inventées, décrites par un texte : aucune n'imite une personne réelle.
- Voix de secours : [Supertonic 3](https://huggingface.co/Supertone/supertonic-3), licence OpenRAIL-M, usage commercial permis.
- Globe : Natural Earth, domaine public. Polices Anton, Bowlby One et Rubik : SIL Open Font License.
- Musique et bruitages : synthétisés par `moteur/son.py`, sans droits à payer.
