# HUH FILES trial: score + sound design, every cue read from the word timings
import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100; rng = np.random.default_rng(7)
WD = json.load(open('audio/words_new.json'))
def at(l, i): return [w for w in WD if w['line'] == l][i]['s']
END = 22.9; N = int(END * SR)
tN=at(1,6); tT=at(2,5); tF=at(3,0); tM=at(3,10); tW=at(4,0); tU=at(5,3); travels=((3.0,.65),(6.0,.66),(tT,1.65),(tM-.38,.45),(tW-.42,.62))
T = lambda n: np.arange(n)/SR
def fl(x, f, k, o=2): return signal.sosfilt(signal.butter(o, np.array(f)/(SR/2), k, output='sos'), x)
bp = lambda x,a,b,o=2: fl(x,[a,b],'band',o); lp = lambda x,f,o=2: fl(x,f,'low',o); hp = lambda x,f,o=2: fl(x,f,'high',o)
noise = lambda n: rng.standard_normal(n)
sfx = np.zeros((N,2)); mus = np.zeros((N,2)); verb = np.zeros(N)
def put(buf, x, t, g=1., pan=0., rev=0.):
    i = int(t*SR)
    if i < 0: x = x[-i:]; i = 0
    j = min(N, i+len(x))
    if j <= i: return
    x = x[:j-i]*g; a = (pan+1)*np.pi/4; buf[i:j,0] += x*np.cos(a)*1.414; buf[i:j,1] += x*np.sin(a)*1.414
    if rev: verb[i:j] += x*rev
def tone(f, d, curve=6, att=.004, h=(1,)):
    n=int(d*SR); t=T(n); f=np.broadcast_to(f,(n,)); ph=2*np.pi*np.cumsum(f)/SR
    return sum(a*np.sin((k+1)*ph) for k,a in enumerate(h))*np.minimum(1,t/att)*np.exp(-t*curve)
def whoosh(d=.4, lo=300, hi=5000, peak=.5):
    n=int(d*SR); t=np.linspace(0,1,n); x=noise(n); k=np.clip(t/peak,0,1)
    return (bp(x,lo,lo*4)*(1-k)+bp(x,hi/4,hi)*k)*np.where(t<peak,(t/peak)**2,((1-t)/(1-peak))**1.5)
def thud(f=70,d=.35): n=int(d*SR); t=T(n); return np.sin(2*np.pi*np.cumsum(f*(1+1.8*np.exp(-t*32)))/SR)*np.exp(-t*12)+lp(noise(n),1200)*np.exp(-t*45)*.6
def bell(f,d=1.1,c=5): return tone(f,d,c,.002,(1,.4,.22,.1))*.5+tone(f*2.76,d,c*2.2,.002)*.16
def pop(f=520): n=int(.13*SR); t=T(n); return np.sin(2*np.pi*np.cumsum(f*(1+14*t))/SR)*np.exp(-t*30)
def slide(f0,f1,d,vib=7): n=int(d*SR); t=T(n); f=f0*(f1/f0)**(t/d)*(1+.018*np.sin(2*np.pi*vib*t)); return (np.sin(2*np.pi*np.cumsum(f)/SR)+.12*bp(noise(n),1500,5000))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.06)
def boing(f=170,d=.6): n=int(d*SR); t=T(n); return np.sin(2*np.pi*np.cumsum(f*(1+.45*np.sin(2*np.pi*11*t)*np.exp(-t*4))*(1+.6*t))/SR)*np.exp(-t*5)
def shimmer(d=1.0,base=1568,up=1):
    n=int(d*SR); o=np.zeros(n); sc=[0,4,7,11,12,16,19,23,24]; sc=sc if up else sc[::-1]
    for i,s in enumerate(sc): x=bell(base*2**(s/12),.6,9); k=int(i*d*.55/len(sc)*SR); m=min(n-k,len(x)); o[k:k+m]+=x[:m]*.5
    return o
def tick(hi=1): n=int(.05*SR); t=T(n); return np.sin(2*np.pi*(2600 if hi else 1900)*t)*np.exp(-t*140)*.7+hp(noise(n),4000)*np.exp(-t*260)*.5
def crash(d=1.0):
    n=int(d*SR); t=T(n); x=hp(noise(n),2500)*np.exp(-t*9)*.7
    for _ in range(26): k=int(rng.random()**2*min(.6,d*.6)*SR); y=bell(rng.uniform(2200,6800),.25,20)*rng.uniform(.2,.6); m=min(n-k,len(y)); x[k:k+m]+=y[:m]
    return x+np.pad(thud(95,.3),(0,n-int(.3*SR)))*.9
def moo(d=.95):
    n=int(d*SR); t=T(n); f=np.interp(t/d,[0,.2,.7,1],[128,172,165,118]); ph=(np.cumsum(f)/SR)%1; s=2*ph-1; return (bp(s,260,520)*1.3+bp(s,780,1150)*.6+lp(s,240)*.6)*np.minimum(1,t/.09)*np.minimum(1,(d-t)/.2)
def screech(d=.5):
    n=int(d*SR); t=T(n); f=np.interp(t/d,[0,.7,1],[1900,1500,900])*(1+.02*np.sin(2*np.pi*37*t)); ph=2*np.pi*np.cumsum(f)/SR; return (np.sign(np.sin(ph))*.25+np.sin(ph*1.503)*.3+bp(noise(n),1200,4200)*.6)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.1)
def step(soft=0): n=int(.16*SR); t=T(n); return (lp(noise(n),500)*np.exp(-t*42)*1.4 if soft else lp(noise(n),2400)*np.exp(-t*60)*.9+np.sin(2*np.pi*150*t)*np.exp(-t*38))
def bed(d,lo,hi,rate=0.,depth=0.): n=int(d*SR); t=T(n); return bp(noise(n),lo,hi)*(1+depth*np.sin(2*np.pi*rate*t))*np.minimum(1,t/.12)*np.minimum(1,(d-t)/.12)

def clap_s(): n=int(.09*SR); t=T(n); return bp(noise(n),1000,3600)*np.exp(-t*60)
# ---------- extra voices ----------
def blip(f=900,d=.07): return tone(f,d,30,.002,(1,.3))
def chirp(seq,d=.075,g=1.):                                   # robot babble
    o=np.zeros(int((len(seq)*d+.1)*SR))
    for k,f in enumerate(seq): x=slide(f,f*1.18,d,0)*.7; i=int(k*d*SR); o[i:i+len(x)]+=x
    return o*g
def ratchet(n=5,d=.075): 
    o=np.zeros(int((n*d+.1)*SR))
    for k in range(n): x=tick(k%2)*.9; i=int(k*d*SR); o[i:i+len(x)]+=x
    return o
def cheer(d=1.1): n=int(d*SR); t=T(n); x=sum(bp(noise(n),f,f*1.5)*(1+.4*np.sin(2*np.pi*r*t+r)) for f,r in ((600,5),(1100,7),(1900,9))); return x*np.minimum(1,t/.12)*np.exp(-t*2.2)*.6
def buzz(d=.5): n=int(d*SR); t=T(n); return lp(np.sign(np.sin(2*np.pi*116*t))+np.sign(np.sin(2*np.pi*123*t)),1300)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.06)*.4
happy=lambda b=900: chirp([b,b*1.26,b*1.5,b*2])
# ---------- sound effects ----------
def teeth(d=.5): 
    o=np.zeros(int((d+.1)*SR))
    for k in range(int(d/.055)): x=tick(k%2)*.8; i=int(k*.055*SR); o[i:i+len(x)]+=x
    return o
def sizzle(d): n=int(d*SR); return hp(noise(n),3500)*(.6+.4*np.abs(lp(noise(n),30)*9).clip(0,1))*np.minimum(1,T(n)/.2)*np.minimum(1,(d-T(n))/.15)
def engine(d,f0=90,f1=120):
    n=int(d*SR); t=T(n); f=np.linspace(f0,f1,n); ph=2*np.pi*np.cumsum(f)/SR; return (lp(noise(n),700)*.8+np.sin(ph)*.35+bp(noise(n),f1*18,f1*24)*.35)*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.2)
def ding(): return np.concatenate([bell(988,.5,5)[:int(.28*SR)],bell(784,1.,4)])
def flap(n=7):
    o=np.zeros(int((n*.032+.06)*SR))
    for k in range(n): x=tick(k%2)*rng.uniform(.5,1); i=int(k*.032*SR); o[i:i+len(x)]+=x
    return o
def warp_(d): n=int(d*SR); t=T(n); f=420+170*np.sin(2*np.pi*6.5*t); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.15)
def coo(f=430,d=.42): n=int(d*SR); t=T(n); ff=f*(1+.10*np.sin(np.pi*t/d))*(1+.02*np.sin(2*np.pi*24*t)); return (np.sin(2*np.pi*np.cumsum(ff)/SR)+.2*np.sin(4*np.pi*np.cumsum(ff)/SR))*np.sin(np.pi*np.clip(t/d,0,1))**.6*(1+.35*np.sin(2*np.pi*24*t))
def flaps(d,k=11,g=1.):
    o=np.zeros(int((d+.15)*SR))
    for i in range(int(d*k)): x=bp(noise(int(.07*SR)),300,1900)*np.hanning(int(.07*SR)); q=int(i/k*SR); o[q:q+len(x)]+=x*rng.uniform(.7,1.)
    return o*g
def roll(d=.7): return slide(420,1050,d*.5,5)*.0
def flipfx(t0,d,g=.3,pan=0): put(sfx,whoosh(d,260,4200,.5),t0,g,pan,.15); put(sfx,slide(420,1000,d*.55,0),t0,g*.45,pan); put(sfx,slide(1000,520,d*.45,0),t0+d*.55,g*.4,pan)
def glitchs(d):
    n=int(d*SR); o=np.zeros(n); i=0
    while i<n: L=int(rng.uniform(.018,.06)*SR); L=min(L,n-i); f=rng.choice([180,360,720,1440,90]); o[i:i+L]=np.sign(np.sin(2*np.pi*f*T(L)))*rng.choice([0,.6,1.]); i+=L
    return lp(o,5200)
def applause(d):
    o=np.zeros(int((d+.2)*SR))
    for _ in range(int(d*75)): x=clap_s()*rng.uniform(.3,1); i=int(rng.random()*d*SR); o[i:i+len(x)]+=x
    return o
def splash(d=.5): n=int(d*SR); t=T(n); return bp(noise(n),500,3800)*np.exp(-t*9)*np.minimum(1,t/.01)
def paper(d=.3): n=int(d*SR); t=T(n); return hp(noise(n),1800)*np.exp(-t*14)*(.6+.4*np.sin(2*np.pi*31*t))
def stampfx(t0,g=1.): put(sfx,whoosh(.16,300,3000,.9),t0-.16,.35*g); put(sfx,thud(62,.45),t0,1.0*g,0,.3); put(sfx,step(),t0,.9*g,0,.25); put(sfx,paper(.2),t0,.3*g)
def zip_(t0,d,g=.3):
    n=int(d*SR); t=T(n); f=np.interp(t/d,[0,.35,.8,1],[260,900,820,380]); x=(np.sin(2*np.pi*np.cumsum(f)/SR)*.35+bp(noise(n),900,4200)*.8)*(1+.5*np.sign(np.sin(2*np.pi*46*t)))
    put(sfx,x*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.08),t0,g*.7)
put(sfx,paper(.35),0,.35); put(sfx,thud(66,.4),0,.5); put(sfx,coo(),.35,.24,-.1,.3)
put(sfx,flaps(3.,8),0,.16); f0=at(0,6)-.05; flipfx(f0,1.1,.42); put(sfx,shimmer(.6),f0+.35,.16,0,.4)
for t0,d in travels: put(sfx,whoosh(d+.15,180,2600,.55),t0-.05,.42); zip_(t0,d); put(sfx,tick(1),t0+d,.7); put(sfx,step(),t0+d,.4)
put(sfx,coo(520,.2),at(1,4),.18,0,.3); stampfx(tN); put(sfx,buzz(.3),tN+.02,.18)
br=at(2,3); put(sfx,crash(.5),br,.15); put(sfx,tick(1),br,.9); put(sfx,pop(520),br+.12,.4); put(sfx,screech(.35),tT+.1,.05)
for k in range(9): put(sfx,pop(500+rng.random()*600),tF+k*.33,.12,rng.uniform(-.6,.6),.3)
stampfx(at(3,9),.75); stampfx(at(3,12),.75); put(sfx,splash(),tM+.1,.22); put(sfx,splash(.25),tM+.5,.16); put(sfx,slide(1800,2200,.12,0),tM+.2,.10,.4)
for k in range(8): put(sfx,tick(k%2),at(4,3)-.1+k*.09,.28)
flipfx(16.9,.7,.14); put(sfx,pop(420),at(4,3),.35)
put(sfx,pop(300),18.74,.5); put(sfx,slide(1300,260,.5,9),18.76,.30,0,.2); put(sfx,whoosh(.5,300,2400,.85),18.75,.4)
put(sfx,thud(70,.45),19.24,.9); put(sfx,paper(.4),19.26,.5); put(sfx,boing(210,.45),19.27,.22)
stampfx(tU,1.15); put(sfx,crash(.4),tU,.08)
put(sfx,whoosh(1.3,140,1800,.6),20.25,.55); put(sfx,slide(200,900,1.1,0),20.3,.10,0,.4); put(sfx,shimmer(.9,1047),21.38,.34,0,.6); put(sfx,bell(1568,1.1,4),21.74,.34,0,.6); put(sfx,thud(58,.5),21.74,.6)

# ---------- score: light funk in C ----------
_c={}
def pluck(m,d=.5,br=.5):
    key=(m,d,br)
    if key not in _c:
        f=440*2**((m-69)/12); p=int(SR/f); x=np.zeros(int(d*SR)); x[:p]=lp(noise(p),6500*br+900); a=np.zeros(p+2); a[0]=1; a[p]=a[p+1]=-.4975; y=signal.lfilter([1],a,x); y=y*np.exp(-T(len(y))*3.2)*np.minimum(1,(len(y)-np.arange(len(y)))/500); _c[key]=y/np.max(np.abs(y))
    return _c[key]
hz=lambda m:440*2**((m-69)/12)
def marim(m,d=.45): return tone(hz(m),d,11,.002)+tone(hz(m)*3.93,d,26,.002)*.28
def bass(m,d): n=int(d*SR); t=T(n); f=hz(m); return np.tanh(1.7*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*9)))*np.minimum(1,t/.004)*np.exp(-t*3)*np.minimum(1,(d-t)/.02)
def kick(): return thud(52,.28)
def clap():
    n=int(.2*SR); t=T(n); e=sum(np.where(t>=q,np.exp(-(t-q)*(150 if q<.02 else 26)),0) for q in (0,.009,.021)); return bp(noise(n),900,3800)*e
def hat(o=0): n=int((.14 if o else .045)*SR); t=T(n); return hp(noise(n),7500)*np.exp(-t*(22 if o else 90))
def pad(ms,d,g=1.):
    n=int(d*SR); t=T(n); o=np.zeros(n)
    for m in ms:
        for det in (-.005,.0,.006): o+=2*((hz(m)*(1+det)*t+rng.random())%1)-1
    return lp(lp(o/(3*len(ms)),1500),2600)*np.minimum(1,t/min(.5,d/3))*np.minimum(1,(d-t)/min(.35,d/3))*g
B=60/108; S16=B/4
prog=[(33,(60,64,67,71)),(38,(60,65,69,72)),(35,(62,65,69,71)),(28,(59,62,64,68))]    # sly A minor: Am7 Dm7 Bm7b5 E7
def groove(t0,t1,lead=1,dr=1.,shift=0,g=1.):
    i=0
    while t0+i*S16 < t1-.02:
        s=i%16; root,ch=prog[(i//16)%4]; sw=S16*.16*(i%2); t=t0+i*S16+sw; L=t1-t
        if s in (0,6,10,13): put(mus,bass(root+shift+(12 if s==13 else 7 if s==10 else 0),min(B*.8,max(.08,L))),t,.50*g)
        if s in (2,5,8,11,14):
            for m in ch[:3]: put(mus,pluck(m+shift,.22,.8),t,.13*g,-.35)
        if s in (0,3,6,8,11): put(mus,marim(ch[(i*3)%4]+shift+12),t,.15*g,.4,.12)
        if dr:
            if s in (0,8,11): put(mus,kick(),t,.52*g*dr)
            if s in (4,12): put(mus,clap(),t,.42*g*dr,.05,.12)
            if i%2==0: put(mus,hat(s==14),t,.12*g*dr,.25)
        if lead:
            mel={0:76,3:72,4:76,7:79,8:78,10:76,14:71}
            if (i//16)%2==0 and s in mel: put(mus,bell(hz(mel[s]+shift),.6,7),t,.13*g,.15,.35)
        i+=1
PROGS=dict(sly=prog,sun=[(36,(64,67,71,74)),(33,(64,67,69,72)),(38,(65,69,72,76)),(31,(65,67,71,74))])
# detective walk: low plucked line, brushed hats, vibes on the off-beats
def noir(t0,t1,g=1.,sh=0,dr=1):
    line_=[33,36,40,41,42,40,36,35]; i=0; b=60/104
    while t0+i*b/2 < t1-.05:
        t=t0+i*b/2+(b*.08 if i%2 else 0)
        if i%2==0: put(mus,bass(line_[(i//2)%8]+sh,min(b*.8,max(.08,t1-t))),t,.55*g); put(mus,pluck(line_[(i//2)%8]+12+sh,.3,.5),t,.16*g,-.2)
        if dr: put(mus,hat(i%8==6),t,.13*g*(1 if i%2 else .6),.25); (i%4==2) and put(mus,clap(),t,.20*g*dr,.05,.25); (i%8==0) and put(mus,kick(),t,.42*g*dr)
        if i%4==3:
            for m in (60,63,67,70)[:3]: put(mus,marim(m+sh,.5),t,.13*g,.35,.3)
        if i%16 in (5,6,8): put(mus,bell(hz({5:75,6:72,8:69}[i%16]+sh),.7,6),t,.11*g,.2,.5)
        i+=1
put(mus,pad((57,60,64,68),3.,.20),0,1.,0,.5); noir(.0,tN-.08,.95); noir(tN+.35,at(2,3)-.05,.95,0); noir(at(2,3)+.3,tT,1.); noir(tT,tF,1.1,2); noir(tF,tW-.45,1.1,3); noir(tW-.3,at(4,7)+.1,.9,0,.5)
put(mus,pad((56,59,62,65),.75,.30),18.05,1.,0,.5)
for m in (33,45,52,57): put(mus,pluck(m,.8,.6),tU+.02,.30,0,.3)
put(mus,pad((57,60,64,67,71),2.3,.34),20.4,1.,0,.6); put(mus,kick(),21.74,.6)
for k,m in enumerate((69,72,76,79,83)): put(mus,bell(hz(m),1.1,4),21.4+k*.08,.16,-.3+.15*k,.6)
for m in (33,45,57,64): put(mus,pluck(m,1.1,.7),21.74,.34)

# ---------- room, voice, mix ----------
n=int(1.1*SR); ir=np.stack([lp(noise(n),5200)*np.exp(-T(n)*5.2)*np.minimum(1,T(n)/.012) for _ in (0,1)],1); ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([signal.fftconvolve(verb,ir[:,c])[:N] for c in (0,1)],1)
vo,vsr=sf.read('audio/vo.wav'); vo=vo if vo.ndim==1 else vo.mean(1); vo=signal.resample_poly(vo,SR,vsr) if vsr!=SR else vo
vo=hp(vo,85); vo=vo+bp(vo,2600,5600)*.22; env=lp(np.abs(signal.hilbert(vo)),18); env=np.maximum(env,1e-5); vo*=np.where(env>.12,(.12/env)**.42,1.); vo/=np.max(np.abs(vo)); V=np.zeros(N); V[:min(N,len(vo))]=vo[:N]
act=np.clip(lp(np.abs(V),5)/.05,0,1); duck=(1-.52*act)[:,None]; duckS=(1-.28*act)[:,None]
mix=V[:,None]*.92+(mus*.50)*duck+sfx*.62*duckS+wet*.30*duck
fade=np.ones(N); k=int(.02*SR); fade[-k:]=np.linspace(1,0,k); mix*=fade[:,None]; mix=np.tanh(mix*1.05)/np.max(np.abs(np.tanh(mix*1.05)))*.9
sf.write('audio/mix.wav',mix,SR)
r=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9); m=act>.5
print('len %.2f  voice %.1f dB | music under voice %.1f | sfx %.1f | mix %.1f'%(END,r(V[m]*.92),r((mus*.5*duck)[m]),r((sfx*.62*duckS)[m]),r(mix)))
