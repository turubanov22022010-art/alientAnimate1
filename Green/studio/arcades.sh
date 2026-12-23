#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
dst=${1:?Pass a NEW folder}
python "$root/studio/arcades.py" "$dst"
cd "$dst"
export NODE_PATH="$root/FourPixels/node_modules:${NODE_PATH:-}"
ref="$root/references/FourPixels-Arcades"
node film.js board
for start in 0 22 44 66 88;do node film.js "$start" || exit 1;done | ffmpeg -y -v error -f rawvideo -pix_fmt rgba -s 720x1280 -r 30 -i - -i "$ref/FourPixels.m4a" -c:v libx264 -crf 16 -preset veryfast -threads 2 -pix_fmt yuv420p -c:a copy -movflags +faststart final.mp4
ffmpeg -v error -y -i final.mp4 -i "$ref/FourPixels-no-music.m4a" -map 0:v -map 1:a -c copy -movflags +faststart no-music.mp4
python "$root/studio/qa.py" .
