#!/usr/bin/env bash
# Met une vidéo en ligne à une adresse publique (GitHub Pages) et garde les 14 dernières.
#   bash moteur/heberger.sh <id>   ->  affiche l'adresse du MP4 et de la couverture
set -euo pipefail
id="$1"; racine="$(cd "$(dirname "$0")/.." && pwd)"; depot="$(git -C "$racine" remote get-url origin)"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
git clone -q --depth 1 --branch gh-pages "$depot" "$tmp/site"
mkdir -p "$tmp/site/videos"
cp "$racine/sortie/$id/$id.mp4" "$tmp/site/videos/$id.mp4"
cp "$racine/sortie/$id/couverture.jpg" "$tmp/site/videos/$id.jpg"
cd "$tmp/site"
ls -1 videos/*.mp4 | sort -r | tail -n +15 | while read -r f; do rm -f "$f" "${f%.mp4}.jpg"; done
printf '%s %s\n' "$id" "$(sha256sum "videos/$id.mp4" | cut -c1-12)" > derniere.txt
# une seule version dans l'historique : le dépôt ne grossit pas
git checkout -q --orphan neuf && git add -A && git commit -q -m "Vidéos hébergées, dernière : $id" && git branch -M gh-pages
git -c push.negotiate=false push -q --force origin gh-pages
base="$(printf '%s' "$depot" | sed -E 's#https://github.com/([^/]+)/([^/.]+)(\.git)?#\1 \2#' | awk '{print "https://" tolower($1) ".github.io/" $2}')"
echo "$base/videos/$id.mp4"
echo "$base/videos/$id.jpg"
echo "Une fois en ligne, $base/derniere.txt doit dire : $(cat derniere.txt)"
