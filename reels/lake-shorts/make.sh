#!/usr/bin/env bash
# make.sh <name...> : render, mix, finish and collect a lake Short
E=../../../skills/stick-figure/engine/wide
for n in "$@"; do ( cd $n; node ../../lake-peigneur/shots.js && bash $E/render.sh && ../../../kit/.venv/bin/python ../common/mix.py $n && bash $E/finish.sh && cp ${n}_final.mp4 ../out/$n.mp4 ) 2>&1 | grep -v "agent\|gvt1\|accounts\|allowed\|README\|^If a" > $n/v.txt; echo "== $n"; tail -6 $n/v.txt; done
