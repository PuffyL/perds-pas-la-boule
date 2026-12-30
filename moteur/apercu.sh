#!/usr/bin/env bash
# Une copie légère pour le tableau de bord, qui refuse les fichiers de plus de 32 Mo : sortie/<id>/apercu.mp4 (720 × 1280)
set -euo pipefail
cd "$(dirname "$0")/../sortie/$1"
ffmpeg -y -loglevel error -i "$1.mp4" -vf scale=720:-2 -c:v libx264 -preset veryfast -crf 25 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart apercu.mp4
ls -la apercu.mp4
