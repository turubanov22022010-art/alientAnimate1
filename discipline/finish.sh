#!/bin/bash
set -eu
mkdir -p out
# Recombine the two audio stems, also for a silent master.
ffmpeg -loglevel error -y -i public/mix.m4a -i public/cues.wav -filter_complex '[0:a][1:a]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.94:level=0:latency=1' -ar 48000 -c:a aac -b:a 192k out/mix.m4a
ffmpeg -loglevel error -y -i out/master.mp4 -i out/mix.m4a -map 0:v -map 1:a -c copy -movflags +faststart out/Discipline.mp4
ffmpeg -loglevel error -y -i out/Discipline.mp4 -vf scale=720:1280 -c:v libx264 -preset veryfast -profile:v main -level 3.1 -pix_fmt yuv420p -crf 22 -maxrate 1600k -bufsize 3000k -c:a aac -b:a 128k -movflags +faststart out/Mobile.mp4
ffmpeg -loglevel error -y -ss 7 -i out/Mobile.mp4 -t 10 -vf scale=432:768 -c:v libx264 -preset veryfast -profile:v baseline -pix_fmt yuv420p -crf 23 -c:a aac -b:a 96k -movflags +faststart out/Preview.mp4
