#!/usr/bin/env bash
# Render a long film shot by shot: render.sh [shot ids "3,7,9"]   (run from the reel folder; no ids = every shot)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; W="${WORKERS:-2}"; mkdir -p seg
N=$(python3 -c "import json;print(len(json.load(open('audio/shots.json'))))")
IDS="${1:-$(seq -s, 0 $((N-1)))}"; p=()
for ((w=0;w<W;w++)); do L=$(echo "$IDS" | tr ',' '\n' | awk "NR%$W==$w" | paste -sd,); [ -n "$L" ] && { node "$HERE/../tools/render.js" segments "$L" > "seg/log$w.txt" 2>&1 & p+=($!); }; done
for q in "${p[@]}"; do wait "$q"; done
ls seg/shot_??.mp4 | sort | sed "s#^#file '$PWD/#;s#\$#'#" > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4
{ grep -hE "err|failed" seg/log*.txt || true; } | sort | uniq -c | head; ffprobe -v error -show_entries format=duration -of csv=p=0 silent.mp4; ls seg/shot_??.mp4 | wc -l
