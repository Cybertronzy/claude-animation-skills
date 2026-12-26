# HUH FILES Case No. 1: score + sound design, every cue read from the word timings
import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100; rng = np.random.default_rng(7)
WD = json.load(open('audio/words_new.json'))
def at(l, i): return [w for w in WD if w['line'] == l][i]['s']
END = 35.1; N = int(END * SR)
tN=at(1,5); tSn=at(4,3); tDay=at(5,6); tBr=at(5,9); tWay=at(5,13); tLow=at(6,6); tSu=at(6,8); tFall=at(7,7)-.02; LAND=tFall+.74; tU=at(8,1)+.42; PB=tU+.5
travels=tuple((at(l,0)-a_,b_+a_) for l,a_,b_ in ((1,.42,.2),(2,.4,.22),(3,.42,.1),(4,.34,.16),(5,.4,.2),(6,.38,.22)))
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
def oink(d=.28,f=150):
    n=int(d*SR); t=T(n); ph=2*np.pi*np.cumsum(f*(1+.5*np.sin(np.pi*t/d)))/SR; return (np.sign(np.sin(ph))*.3+bp(noise(n),300,1500)*.9)*(.55+.45*np.sign(np.sin(2*np.pi*31*t)))*np.sin(np.pi*t/d)**.5
def slurp(d):
    n=int(d*SR); t=T(n); f=np.linspace(500,1500,n)*(1+.12*np.sin(2*np.pi*13*t)); return (bp(noise(n),900,3800)*.9+np.sin(2*np.pi*np.cumsum(f)/SR)*.22)*(.6+.4*np.sin(2*np.pi*19*t))*np.minimum(1,t/.06)*np.minimum(1,(d-t)/.05)
def zap(d=.3): n=int(d*SR); t=T(n); return (np.sign(np.sin(2*np.pi*(180+60*np.sign(np.sin(2*np.pi*43*t)))*t))*.4+hp(noise(n),3000)*.6)*(rng.random(n)>.35)*np.exp(-t*7)
def flush(d=1.1): n=int(d*SR); t=T(n); return bp(noise(n),200,1700)*(1+.5*np.sin(2*np.pi*7*t))*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.4)
e=at(0,5); put(sfx,paper(.35),0,.35); put(sfx,thud(66,.4),0,.5); put(sfx,slurp(e+.75-.15),.15,.42); put(sfx,zap(.3),.3,.10); put(sfx,zap(.25),1.0,.08)
put(sfx,pop(240),e+.78,.7); put(sfx,thud(90,.3),e+.78,.5); put(sfx,slide(300,900,.5,0),e+.8,.12,0,.4); put(sfx,oink(),e+1.05,.40,.1,.2); put(sfx,oink(.2,175),e+1.33,.30,.1,.2)
for t0,d in travels: put(sfx,whoosh(d+.12,180,2600,.55),t0-.04,.40); zip_(t0,d,.27); put(sfx,tick(1),t0+d,.6); put(sfx,step(),t0+d,.35)
stampfx(tN); put(sfx,buzz(.3),tN+.02,.18); put(sfx,sizzle(1.0),at(1,10)-.05,.18); put(sfx,bed(1.0,90,420,13,.5),at(1,10)-.05,.18); put(sfx,pop(520),at(1,6),.3)
put(sfx,slide(260,780,.45,9),at(2,1)-.05,.22,0,.2); put(sfx,boing(300,.35),at(2,3)+.1,.18)
for w,f in ((4,880),(5,1109),(7,1319)): put(sfx,bell(f,.7,6),at(2,w),.30,(-.4,.4,0)[(4,5,7).index(w)],.3); put(sfx,pop(f/2),at(2,w),.34)
put(sfx,splash(.6),at(3,1)-.05,.42)
for k in range(8): put(sfx,pop(300+rng.random()*500),at(3,0)+k*.17,.16,rng.uniform(-.6,.6),.3)
on=at(3,2); put(sfx,zap(.45),on,.22); put(sfx,slide(200,1400,.35,0),on,.18,0,.3); put(sfx,shimmer(.5,1319),on+.05,.18,0,.4); stampfx(on+.12,.5)
put(sfx,slide(420,700,tSn-at(4,0),9),at(4,0),.09,0,.2); put(sfx,tick(1),tSn,1.1); put(sfx,tick(0),tSn+.03,.9); put(sfx,thud(110,.2),tSn,.7); put(sfx,bell(1760,.8,6),tSn+.02,.30,.1,.4); put(sfx,happy(880),tSn+.2,.14,.1,.3)
for k in range(9): put(sfx,tick(k%2),at(5,0)+k*.17,.34,-.1)
put(sfx,slide(700,220,1.2,3),at(5,2),.08); put(sfx,ding(),tDay,.20,0,.3); put(sfx,pop(420),tDay,.3)
for k in range(7): put(sfx,pop(700-k*50),tBr+k*.06,.16,rng.uniform(-.5,.5),.2)
put(sfx,flush(),tWay-.05,.40,.1,.15); put(sfx,oink(.22,165),tWay+.35,.24,-.2,.2)
for k in range(5): put(sfx,thud(62,.2),at(6,2)+k*.42,.42); put(sfx,thud(54,.2),at(6,2)+k*.42+.13,.28)
for k in range(4): put(sfx,blip(980),tLow+k*.22,.16,.2)
put(sfx,pop(380),tSu,.4,-.4); put(sfx,pop(460),tSu+.06,.4,.4); put(sfx,ratchet(4,.06),tSu+.2,.22)
put(sfx,oink(.2,160),at(7,4)+.25,.18,-.2,.3); put(sfx,pop(300),tFall+.2,.5); put(sfx,slide(1300,260,LAND-tFall-.2,9),tFall+.22,.30,0,.2); put(sfx,whoosh(.55,300,2400,.85),tFall+.2,.4)
put(sfx,thud(70,.45),LAND,.9); put(sfx,paper(.4),LAND+.02,.5); put(sfx,boing(210,.45),LAND+.03,.22); put(sfx,happy(990),LAND+.3,.15,0,.3)
stampfx(tU,1.1); put(sfx,ding(),tU+.08,.24,0,.4)
put(sfx,whoosh(1.4,140,1800,.6),PB-.05,.55); put(sfx,slide(200,900,1.15,0),PB,.10,0,.4); r0=PB+1.1; put(sfx,shimmer(.9,1047),r0,.34,0,.6); put(sfx,bell(1568,1.1,4),r0+.38,.34,0,.6); put(sfx,thud(58,.5),r0+.38,.6)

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
put(mus,pad((57,60,64,68),2.6,.20),0,1.,0,.5); noir(0.,tN-.08,.95); noir(tN+.35,at(2,0)-.42,.8,0,.5); noir(at(2,0)-.18,at(3,2)-.06,1.); noir(at(3,2)+.05,at(4,0)-.3,1.1,3)
noir(at(4,0)-.18,tSn-.05,.9,3,.6); noir(tSn+.12,at(6,0)-.4,1.1,5); noir(at(6,0)-.1,tLow-.05,.85,0,.4)
put(mus,pad((56,59,62,65),at(7,0)-tLow-.1,.28),tLow,1.,0,.5); noir(at(7,0)-.1,tFall,.9,0,.6)
for m in (36,48,55,64): put(mus,pluck(m,.8,.6),tU+.02,.30,0,.3)
put(mus,pad((60,64,67,71,74),2.6,.34),PB,1.,0,.6); put(mus,kick(),r0+.38,.6)
for k,m in enumerate((72,76,79,83,86)): put(mus,bell(hz(m),1.1,4),r0+k*.08,.16,-.3+.15*k,.6)
for m in (36,48,60,67): put(mus,pluck(m,1.1,.7),r0+.38,.34)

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
