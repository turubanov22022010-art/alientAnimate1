set -eu -o pipefail
node film.js board
node film.js 2>build/progress | ffmpeg -y -v error -f rawvideo -pix_fmt rgba -s 720x1280 -r 30 -i - -i build/mix.m4a -c:v libx264 -crf 16 -preset veryfast -threads 2 -pix_fmt yuv420p -c:a copy -movflags +faststart FourPixels.mp4
ffmpeg -v error -y -i FourPixels.mp4 -i build/fx.m4a -map 0:v -map 1:a -c copy -movflags +faststart FourPixels-no-music.mp4
