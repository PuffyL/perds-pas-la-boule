#!/usr/bin/env bash
# Met à une adresse publique le MP4 que Léo a accepté, pour que Zernio et Instagram puissent le lire.
#   bash moteur/deposer-accepte.sh <id> <fichier.mp4> [story.jpg]   ->  affiche l'adresse, puis l'empreinte (vidéo, puis story)
# Dossier a-publier/ de la branche gh-pages : une seule vidéo par chaîne (même préfixe), à part de videos/.
set -euo pipefail
id="$1"; fichier="$(realpath "$2")"; story="${3:+$(realpath "$3")}"
[[ "$id" =~ ^[a-z0-9]+-[a-z0-9-]+$ ]] || { echo "identifiant invalide : $id" >&2; exit 1; }
depot="$(git -C "$(dirname "$0")/.." remote get-url origin)"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
for essai in 1 2 3 4 5; do
  rm -rf "$tmp/site"; git clone -q --depth 1 --branch gh-pages "$depot" "$tmp/site"
  cd "$tmp/site"; avant="$(git rev-parse HEAD)"; mkdir -p a-publier
  rm -f a-publier/"${id%%-*}"-*.{mp4,jpg}; cp "$fichier" "a-publier/$id.mp4"
  if [ -n "$story" ]; then cp "$story" "a-publier/$id.jpg"; fi
  # une seule version dans l'historique : le dépôt ne grossit pas
  git checkout -q --orphan neuf && git add -A && git commit -q -m "Vidéo à publier : $id" && git branch -M gh-pages
  if git -c push.negotiate=false push -q --force-with-lease="gh-pages:$avant" origin gh-pages; then envoye=1; break; fi
  cd /; sleep $((essai * 3))
done
[ -n "${envoye:-}" ] || { echo "Envoi impossible après 5 essais." >&2; exit 1; }
echo "https://puffyl.github.io/perds-pas-la-boule/a-publier/$id.mp4"
sha256sum "$fichier" | cut -d' ' -f1
if [ -n "$story" ]; then
  echo "https://puffyl.github.io/perds-pas-la-boule/a-publier/$id.jpg"
  sha256sum "$story" | cut -d' ' -f1
fi
