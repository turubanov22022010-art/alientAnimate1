#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
d=$(mktemp -d)
echo "Temporary work in $d"
printf 'Сколько времени\nНужно\n' > "$d/groups.txt"
printf '[{"word":"сколько","start":0,"end":0.2},{"word":"времени","start":0.25,"end":0.62},{"word":"нужно","start":0.7,"end":1}]' > "$d/words.json"
python studio/align.py "$d/words.json" "$d/groups.txt" "$d"
bash studio/demo.sh studio/demo.json "$d"
cmp "$d/first.png" tests/demo/first.png
for h in 440 150 90;do ffmpeg -v error -f lavfi -i "sine=f=$h:d=3" "$d/$h.wav";done
bash studio/mux.sh "$d/silent.mp4" "$d/440.wav" "$d/150.wav" "$d/90.wav" "$d"
python studio/qa.py "$d"
