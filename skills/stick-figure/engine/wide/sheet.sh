#!/usr/bin/env bash
# contact sheet of stills: sheet.sh <out.jpg> <columns> <t1,t2,...>   (run from the reel folder)
node "$(dirname "$0")/../tools/render.js" stills "$3" 2>&1 | grep -iE "error|\[err|at Object" | head -20 || true
L=$(echo "$3" | tr ',' '\n' | xargs -I{} printf 'stills/s_%.2f.jpg ' {}); n=$(echo $L | wc -w); r=$(( (n + $2 - 1) / $2 ))
i=0; rm -rf /tmp/sh; mkdir -p /tmp/sh; for f in $L; do cp $f $(printf /tmp/sh/%03d.jpg $i); i=$((i+1)); done
ffmpeg -v error -y -i /tmp/sh/%03d.jpg -vf "scale=640:-1,tile=$2x$r:padding=6" -frames:v 1 "$1"
