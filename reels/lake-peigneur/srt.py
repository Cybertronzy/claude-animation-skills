# clean English subtitle files: for this film
import json,re,glob
f=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t%3600//60,t%60,round(t%1*1000)%1000)
def make(W,mx=40):
    out=[];cur=[]
    for i,w in enumerate(W):
        cur.append(w); n=W[i+1] if i+1<len(W) else None; L=len(' '.join(x['w'] for x in cur))
        if not n or n['line']!=w['line'] or (re.search(r'[.?!]$',w['w']) and L>14) or (w['w'][-1]==',' and L>26) or L+len(n['w'])>=mx: out.append([cur[0]['s'],cur[-1]['e']+.25,' '.join(x['w'] for x in cur)]); cur=[]
    for a,b in zip(out,out[1:]): a[1]=min(a[1],b[0]-.02)
    return '\n\n'.join(f'{i+1}\n{f(a)} --> {f(b)}\n{x}' for i,(a,b,x) in enumerate(out))+'\n'
open('lake-peigneur-captions.srt','w').write(make(json.load(open('audio/words_new.json')),64))
