#!/usr/bin/env bash
# Run only if permitted to work with the reference music. Approximation, not a master.
set -euo pipefail
dst=${1:?Usage: bash studio/restore_music.sh NEW_DIRECTORY}
root=$(cd "$(dirname "$0")/.." && pwd)
mkdir "$dst"
mkdir -p "$dst"/{FourPixels/build,video-archive/final,video-archive/no-music}
for n in Arkhipov Goiania Krakatau;do
 ln -s "$root/references/$n/$n.mp4" "$dst/video-archive/final/"
 ln -s "$root/references/$n/$n-no-music.mp4" "$dst/video-archive/no-music/"
done
cp "$root/FourPixels/"{score.py,compare.py,track.py,mix.py,shots.json} "$dst/FourPixels/"
cd "$dst/FourPixels"
python score.py
python mix.py
for n in fx mix;do ffmpeg -v error -i "build/$n.wav" -af loudnorm=I=-14:TP=-1.5:LRA=8 -ar 48000 -b:a 192k "build/$n.m4a"; done
sha256sum build/*.m4a "$root/FourPixels/build/"*.m4a
