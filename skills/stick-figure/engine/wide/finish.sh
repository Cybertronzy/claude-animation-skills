#!/usr/bin/env bash
# Final file for a long film: finish.sh   (run from the reel folder, after render.sh and audio.py)
set -euo pipefail; N="$(basename "$PWD")"
ffmpeg -v error -y -i audio/mix.wav -af "alimiter=limit=0.8:attack=2:release=60:level=0,loudnorm=I=-14:TP=-2:LRA=9,lowpass=f=15500,alimiter=limit=0.7:attack=1:release=50:level=0" -ar 48000 audio/final.wav
ffmpeg -v error -y -i silent.mp4 -i audio/final.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart "${N}_final.mp4"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "${N}_final.mp4"
ffmpeg -hide_banner -i "${N}_final.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):"
