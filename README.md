# Perds pas la boule

Des énigmes animées, une par jour, fabriquées et publiées automatiquement.

**Dans Claude** : une tâche planifiée suit `CLAUDE.md` chaque jour. Tout se pilote depuis le tableau de bord.

**Sur ton PC (Windows)**, si tu veux bidouiller une vidéo à la main. Il faut Node 22, Python 3.10 ou plus, et ffmpeg (`winget install Gyan.FFmpeg`).

```bash
git clone https://github.com/PuffyL/perds-pas-la-boule && cd perds-pas-la-boule
npm run installer                      # une seule fois, télécharge aussi la voix (190 Mo)
npm run studio                         # l'atelier : lecture image par image, dans le navigateur
npm run fabriquer -- 001-minute-61     # refait la vidéo dans sortie/
```

## Ce qu'il y a dedans
- `prompts/` : le prompt maître (tes deux prompts fusionnés) et les règles de réponse aux commentaires
- `src/kit/` : la boule, les personnages, les sous-titres, les effets
- `episodes/` : une énigme par dossier
- `moteur/` : voix, musique, rendu, contrôle, hébergement

## Licences
- Animation : [Remotion](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md), gratuit pour un particulier ou une société de 3 salariés au plus, payant au-delà.
- Voix : [Supertonic 3](https://huggingface.co/Supertone/supertonic-3), licence OpenRAIL-M, usage commercial permis.
- Globe : Natural Earth, domaine public. Polices Bowlby One et Rubik : SIL Open Font License.
- Musique et bruitages : synthétisés par `moteur/son.py`, sans droits à payer.
