#!/usr/bin/env bash
# Independent test in a new directory. No writes in references or master sources.
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
dst=${1:?Usage: bash studio/rebuild.sh NEW_DIRECTORY}
mkdir "$dst"
cp -r "$root/FourPixels" "$dst/"
cd "$dst/FourPixels"
export NODE_PATH="$root/FourPixels/node_modules:${NODE_PATH:-}"
python timeline.py
# Bound native memory usage by drawing independent batches of 22 shots.
sed 's/for(let o of shots){for(let j=0/for(let o of shots.slice(+process.argv[2],+process.argv[2]+22)){for(let j=0/' film.js > batch.js
node film.js board
for start in 0 22 44 66 88;do node batch.js "$start" || exit 1;done | ffmpeg -y -v error -f rawvideo -pix_fmt rgba -s 720x1280 -r 30 -i - -i build/mix.m4a -c:v libx264 -crf 16 -preset veryfast -threads 2 -pix_fmt yuv420p -c:a copy -movflags +faststart FourPixels.mp4
ffmpeg -v error -y -i FourPixels.mp4 -i build/fx.m4a -map 0:v -map 1:a -c copy -movflags +faststart FourPixels-no-music.mp4
python verify.py
sha256sum build/board.jpg "$root/FourPixels/build/board.jpg"
cmp build/board.jpg "$root/FourPixels/build/board.jpg" || echo 'Board differs. Check fonts, runtime and canvas version.' >&2
