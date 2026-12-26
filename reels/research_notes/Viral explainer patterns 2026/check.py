import json,re,statistics as S,random
from collections import defaultdict
def mult(f,flt):
    d=json.load(open(f)); g=defaultdict(list)
    for r in d:
        if flt(r) and isinstance(r.get('views'),(int,float)): g[r['channel']].append(r)
    out=[]
    for c,rs in g.items():
        m=S.median(r['views'] for r in rs)
        if len(rs)>=10 and m>0:
            for r in rs: out.append({**r,'m':r['views']/m,'med':m,'n':len(rs)})
    return d,g,out
latest=lambda r: str(r.get('tab','')).lower().startswith('latest')
d,g,s=mult('shorts.json',latest)
print('shorts',len(d),'chan',{c:(len(v),int(S.median(r['views'] for r in v)),v[0]['subs']) for c,v in g.items()})
why=[r for r in s if re.match(r'why\b',r['title'],re.I)]; oth=[r for r in s if r not in why]
hit=lambda x,k=5: (sum(r['m']>=k for r in x),len(x),round(100*sum(r['m']>=k for r in x)/max(1,len(x))))
print('>=5x all',hit(s),'>=10x',hit(s,10),'why',hit(why),'other',hit(oth))
print('why no ?',hit([r for r in why if '?' not in r['title']]))
# permutation within channel
obs=hit(why)[0]; c=defaultdict(list)
for r in s: c[r['channel']].append((r['m']>=5,r in why))
random.seed(1);n=0
for _ in range(20000):
    t=0
    for v in c.values():
        k=sum(w for _,w in v); t+=sum(h for h,_ in random.sample(v,k))
    n+=t>=obs
print('permutation p why',n/20000)
for ch,v in c.items(): print(' ',ch,'why',sum(h for h,w in v if w),'/',sum(w for _,w in v),' other',sum(h for h,w in v if not w),'/',sum(not w for _,w in v))
print('top'); [print(round(r['m']),r['views'],r['channel'],'|',r['title'][:90]) for r in sorted(s,key=lambda r:-r['m'])[:22]]
d,g,l=mult('long.json',lambda r: latest(r) and (r.get('duration') or 0)>=300 and r['duration']<=1200)
print('\nlong',len(d),{c:(len(v),int(S.median(r['views'] for r in v))) for c,v in g.items()})
print('>=5x',hit(l))
[print(round(r['m'],1),r['views'],r['duration']//60,r['channel'],'|',r['title'][:90]) for r in sorted(l,key=lambda r:-r['m'])[:22]]
b=json.load(open('breakouts.json')); n=[r for r in b if 'octrill' in r['channel']]
print('\nNoctrill'); [print(r['views'],r.get('duration'),r['age'],r['title'][:80]) for r in n]
