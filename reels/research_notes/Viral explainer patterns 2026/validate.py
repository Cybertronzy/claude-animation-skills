"""Out-of-sample test. Rule A = starts with "Why"; rule B = coded in validate.json.
Hit = views >= 5x the channel's own median. Run: python3 validate.py"""
import json,re,random,statistics as st,os
from collections import defaultdict
H=os.path.dirname(os.path.abspath(__file__))
R=json.load(open(H+'/validate.json'));C=json.load(open(H+'/validate_codes.json'))
bord=set(C['borderline_coded_no'])
g=defaultdict(list)
for r in R: g[r['channel']].append(r)
for c,x in g.items():
    m=st.median(r['views'] for r in x)
    for r in x:
        r['m']=r['views']/m; r['hit']=r['m']>=5
        r['A']=bool(re.match(r'why\b',re.sub(r'^[\W_]+','',r['title']),re.I))
        r['B']=r['ruleB']; r['B+']=r['ruleB'] or r['url'].split('/')[-1] in bord
def f(x): return f"{sum(r['hit'] for r in x)}/{len(x)}"
def perm(k,chs,n=20000):
    rnd=random.Random(1);obs=sum(r['hit'] for c in chs for r in g[c] if r[k])
    ex=sum(sum(r['hit'] for r in g[c])*sum(r[k] for r in g[c])/len(g[c]) for c in chs)
    d=[(sum(r[k] for r in g[c]),[r['hit'] for r in g[c]]) for c in chs]
    up=lo=0
    for _ in range(n):
        s=sum(sum(rnd.sample(h,q)) for q,h in d if q and any(h)); up+=s>=obs; lo+=s<=obs
    return f"observed {obs}, expected by chance {ex:.2f}, p(higher)={(up+1)/(n+1):.3f}, p(lower)={(lo+1)/(n+1):.3f}"
if __name__=='__main__':
    print(len(R),'Shorts',len(g),'channels',sum(r['hit'] for r in R),'hits')
    for k in('A','B','B+'):
        print('\nRULE',k)
        for c,x in g.items():
            y=[r for r in x if r[k]];n=[r for r in x if not r[k]]
            print(f"  {c}: n={len(x)} median={st.median(r['views'] for r in x):.0f} yes {f(y)} no {f(n)}",
              'median multiple yes/no',*(round(st.median(r['m'] for r in z),2) if z else '-' for z in(y,n)))
        print('  pooled yes',f([r for r in R if r[k]]),'no',f([r for r in R if not r[k]]))
        print('  all:',perm(k,list(g)))
        for c in g:
            if any(r['hit'] for r in g[c]): print('  without',c+':',perm(k,[q for q in g if q!=c]))
    print('\nHITS')
    for r in R:
        if r['hit']: print(f"  {r['channel']} | {r['title']} | {r['views']} | {r['m']:.1f}x A={r['A']} B={r['B']} B+={r['B+']}")
