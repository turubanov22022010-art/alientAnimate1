#!/usr/bin/env bash
# voice, fx and music need to start at zero on the approved edit
set -euo pipefail
video=$1; voice=$2; fx=$3; music=$4; out=$5
mkdir -p "$out"
dur=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$video")
vd=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$voice")
awk -v d="$dur" -v v="$vd" 'BEGIN{exit !(d>0 && v>0 && v<=d+0.034)}' || { echo 'Voice duration invalid' >&2;exit 1; }
prep="aresample=48000,aformat=channel_layouts=stereo,apad,atrim=duration=$dur"
ffmpeg -v error -y -i "$voice" -i "$fx" -i "$music" -filter_complex "
 [0:a]$prep,asplit=2[v][key];
 [1:a]$prep,volume=0.28[s];
 [2:a]$prep,volume=0.22[m];
 [m][key]sidechaincompress=threshold=0.025:ratio=5:attack=16:release=230[bed];
 [v][s]amix=inputs=2:normalize=0,asplit=2[base][dry];
 [base][bed]amix=inputs=2:normalize=0[full]" -map '[dry]' -c:a pcm_f32le "$out/no-music.wav" -map '[full]' -c:a pcm_f32le "$out/final.wav"
for stem in final no-music;do
 ffmpeg -y -v error -i "$video" -i "$out/$stem.wav" -map 0:v:0 -map 1:a:0 -c:v copy -af 'loudnorm=I=-14:TP=-1.5:LRA=8' -ar 48000 -ac 2 -c:a aac -b:a 192k -movflags +faststart "$out/$stem.mp4"
done
