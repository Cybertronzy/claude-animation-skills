#!/usr/bin/env bash
# stills.sh out.jpg cols "line:word[:n][+dt] ..." -> contact sheet at spoken words
T=$(python3 - "$3" <<'P'
import json,re,sys
W=json.load(open('audio/words_new.json')); n=lambda s:re.sub('[^a-z0-9]','',s.lower()); o=[]
for q in sys.argv[1].split():
    m=re.match(r'([\d.]+)(?::([^:+]+))?(?::(\d))?(?:\+([\d.-]+))?$',q); l,w,k,d=m.groups()
    if w is None: o.append(float(l)); continue
    c=[x['s'] for x in W if x['line']==int(l) and n(x['w'])==n(w)]; o.append(round(c[int(k or 0)]+float(d or .3),2))
print(','.join(map(str,o)))
P
); bash ../../skills/stick-figure/engine/wide/sheet.sh "$1" "$2" "$T"
