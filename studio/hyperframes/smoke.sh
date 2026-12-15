#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
export HF_CLI_TELEMETRY_DISABLED=1 HYPERFRAMES_NO_TELEMETRY=1
export HYPERFRAMES_BROWSER_PATH="${HYPERFRAMES_BROWSER_PATH:-$(command -v chromium)}"
mkdir -p out/test
cp node_modules/gsap/dist/gsap.min.js out/test/
cp fixture.html out/test/index.html
node_modules/.bin/hyperframes lint out/test
node_modules/.bin/hyperframes render out/test --workers 1 --fps 24 --quality draft --no-browser-gpu --output "$PWD/out/test.mp4"
test "$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,nb_frames -of csv=p=0 out/test.mp4)" = '320,180,24'
ffmpeg -v error -xerror -i out/test.mp4 -f framemd5 - > out/test.md5
test "$(awk -F, '!/^#/ {print $NF}' out/test.md5 | sort -u | wc -l)" -ge 20
echo 'OK: 320x180, 24 frames, motion detected'
