#!/usr/bin/env bash
# Brand and export a HUH FILES reel: finish.sh <reel folder> <time the title photo leaves> <time the wide shot starts>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; KIT="$HERE/../../../../kit"; cd "$1"; N="$(basename "$PWD")"
BUG_X="if(lt(t,$2),W+10,20)" BUG_Y="if(gt(t,$3),12,60)" bash "$KIT/post/add_intro_outro.sh" "$N.mp4" /tmp/fin.mp4 "@HuhTronz" 2>&1 | tail -1
ffmpeg -v error -y -i /tmp/fin.mp4 -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -af "alimiter=limit=0.74:attack=1:release=50:level=0" -c:a aac -b:a 192k -movflags +faststart "${N}_final.mp4"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "${N}_final.mp4"; ffprobe -v error -show_entries stream=duration -of csv=p=0 audio/mix.wav
ffmpeg -hide_banner -i "${N}_final.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):"
