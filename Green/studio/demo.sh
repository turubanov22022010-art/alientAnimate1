#!/usr/bin/env bash
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
export NODE_PATH="$here/../FourPixels/node_modules:${NODE_PATH:-}"
out=${2:-proof}
mkdir -p "$out"
node --expose-gc "$here/scene.js" "${1:-$here/demo.json}" "$out" | ffmpeg -y -v error -f rawvideo -pix_fmt rgba -s 720x1280 -r 30 -i - -c:v libx264 -crf 16 -preset veryfast -threads 2 -pix_fmt yuv420p -movflags +faststart "$out/silent.mp4"
