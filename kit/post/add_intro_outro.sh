#!/usr/bin/env bash
# Add the persistent top-right watermark + open sting. NO outro card.
#   add_intro_outro.sh <input.mp4> <output.mp4> "<handle>"
# Extra arguments (old CTA / Q2 text) are accepted and ignored. Q2 is posted as
# the pinned comment. The old FOLLOW card is in git history before this commit.
set -euo pipefail

IN="${1:?usage: add_intro_outro.sh <input.mp4> <output.mp4> <handle> [cta2] [q2]}"
OUT="${2:?usage: add_intro_outro.sh <input.mp4> <output.mp4> <handle> [cta2] [q2]}"
HANDLE="${3:-@yourhandle}"
CTA2="${4:-FOR MORE}"
Q2_RAW="${5:-}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PYBIN="${PYBIN:-python3}"
FONT="$HERE/assets/Poppins-Bold.ttf"

# BUG_X: optional ffmpeg expression for the watermark's x (default: top right).
# Example, right for the first 3s and then left: BUG_X="if(lt(t,3),W-w-36,20)"
BUG_X="${BUG_X:-W-w-36}"
BUG_Y="${BUG_Y:-60}"   # resting y, also an expression

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

echo "== probing $IN"
read -r W H FPS < <(ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$IN" | \
  awk -F',' '{split($3,f,"/"); printf "%s %s %.0f\n",$1,$2,(f[2]>0?f[1]/f[2]:30)}')
DUR="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")"
echo "   ${W}x${H} @ ${FPS}fps, ${DUR}s"

echo "== building overlays (watermark, open sting)"
"$PYBIN" "$HERE/overlays.py" watermark "$WORK/bug.png"   "$HANDLE"
"$PYBIN" "$HERE/sting.py" open  "$WORK/sting_open.wav"

# No spoken Q2 VO and no spoken sign-off line - see the 2026-11-27 header
# notes (both passes). Q2 is on-screen text only now; the card holds a
# short fixed duration (set below) rather than being timed against any
# narration at all.

# ---------- 1) persistent top-right watermark (logo glyph + handle) over the whole
#              main clip, not just the opening hook - it pops in once, then stays.
#              A quick open sting is mixed in right as the bug pops in, so every
#              reel opens and closes on the same two-part audio signature ----------
echo "== compositing the persistent top-right watermark + open sting onto the main clip"
ffmpeg -v error -y -i "$IN" -loop 1 -t "$DUR" -i "$WORK/bug.png" -i "$WORK/sting_open.wav" -filter_complex "
  [1:v]format=rgba,
       fade=t=in:st=0:d=0.35:alpha=1[bug];
  [0:v][bug]overlay=
       x='$BUG_X':
       y='if(lt(t,0.35),60-44*(1-t/0.35),$BUG_Y)':
       shortest=1[v];
  [2:a]adelay=40|40[stingopen];
  [0:a][stingopen]amix=inputs=2:duration=first:normalize=0,
       alimiter=limit=0.95:attack=2:release=60[a]
" -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p \
   -c:a aac -b:a 192k -ar 48000 "$WORK/main_with_bug.mp4"

# ---------- no outro: the reel ends cold on its payoff line (channel rule, 2026-12-17) ----------
mv "$WORK/main_with_bug.mp4" "$OUT"
echo "done: $OUT"
