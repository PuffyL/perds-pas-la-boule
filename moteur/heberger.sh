#!/usr/bin/env bash
# Met une vidéo en ligne à une adresse publique (GitHub Pages) et garde les dernières de sa chaîne : 14 pour « Perds pas la boule », `garde` (chaine.json) pour les autres.
#   bash moteur/heberger.sh <id>   ->  affiche l'adresse du MP4 et de la couverture
# Plusieurs chaînes peuvent publier en même temps : si une autre est passée entre-temps, on repart de sa version au lieu de l'écraser.
set -euo pipefail
id="$1"; racine="$(cd "$(dirname "$0")/.." && pwd)"; depot="$(git -C "$racine" remote get-url origin)"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
# le préfixe de la chaîne (vide pour la première), combien de vidéos elle garde, et les préfixes de toutes les autres
IFS='|' read -r prefixe garde prefixes < <(cd "$racine" && python3 - "$id" <<'PY'
import json, sys, glob
L = [json.load(open(f, encoding="utf-8")) for f in sorted(glob.glob("chaines/*/chaine.json"))]
c = next((c for c in L if sys.argv[1].startswith(c["prefixe"] + "-")), None)
print("|".join([c["prefixe"] if c else "", str(c.get("garde", 2)) if c else "14", " ".join(c["prefixe"] for c in L)]))
PY
)
repere="derniere${prefixe:+-$prefixe}.txt"
siennes() {  # les vidéos de cette chaîne seulement
  if [ -n "$prefixe" ]; then ls -1 videos/ | grep -E "^$prefixe-.*\.mp4$" || true
  elif [ -n "$prefixes" ]; then ls -1 videos/ | grep '\.mp4$' | grep -vE "^(${prefixes// /|})-" || true
  else ls -1 videos/ | grep '\.mp4$' || true; fi
}
for essai in 1 2 3 4 5; do
  rm -rf "$tmp/site"; git clone -q --depth 1 --branch gh-pages "$depot" "$tmp/site"
  cd "$tmp/site"; avant="$(git rev-parse HEAD)"; mkdir -p videos
  cp "$racine/sortie/$id/$id.mp4" "videos/$id.mp4"
  cp "$racine/sortie/$id/couverture.jpg" "videos/$id.jpg"
  siennes | sort -r | tail -n +$((garde + 1)) | while read -r f; do rm -f "videos/$f" "videos/${f%.mp4}.jpg"; done
  poids="$(du -sm videos | cut -f1)"
  if [ -n "$prefixe" ] && [ "$poids" -gt 950 ]; then echo "Le site pèserait $poids Mo, GitHub Pages s'arrête à 1 000 : rien n'est envoyé." >&2; exit 1; fi
  printf '%s %s\n' "$id" "$(sha256sum "videos/$id.mp4" | cut -c1-12)" > "$repere"
  # une seule version dans l'historique : le dépôt ne grossit pas
  git checkout -q --orphan neuf && git add -A && git commit -q -m "Vidéos hébergées, dernière : $id" && git branch -M gh-pages
  if git -c push.negotiate=false push -q --force-with-lease="gh-pages:$avant" origin gh-pages; then envoye=1; break; fi
  echo "Une autre chaîne vient de publier, ou le réseau a coupé : nouvel essai ($essai sur 5)" >&2; cd "$racine"; sleep $((essai * 3))
done
[ -n "${envoye:-}" ] || { echo "Envoi impossible après 5 essais." >&2; exit 1; }
base="$(printf '%s' "$depot" | sed -E 's#https://github.com/([^/]+)/([^/.]+)(\.git)?#\1 \2#' | awk '{print "https://" tolower($1) ".github.io/" $2}')"
echo "$base/videos/$id.mp4"
echo "$base/videos/$id.jpg"
echo "Une fois en ligne, $base/$repere doit dire : $(cat "$repere")"
