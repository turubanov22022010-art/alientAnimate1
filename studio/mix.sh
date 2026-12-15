#!/bin/bash
set -eu
# voice, music, effects, output
ffmpeg -v error -y -i "$1" -i "$2" -i "$3" -filter_complex '[0:a]asplit=2[v][key];[1:a]volume=0.32[m];[m][key]sidechaincompress=threshold=0.025:ratio=8:attack=12:release=300[d];[2:a]volume=0.35[s];[v][d][s]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=9' -ar 48000 "$4"
