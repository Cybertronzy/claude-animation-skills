# pigeon-flip: score + sound design, every cue read from the word timings
import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100; rng = np.random.default_rng(7)
WD = json.load(open('audio/words_new.json'))
def at(l, i): return [w for w in WD if w['line'] == l][i]['s']
END = WD[-1]['e'] + .6; N = int(END * SR)
cB=at(1,0)-.1; cC=at(2,0)-.1; cC2=at(2,5)-.1; cD=at(3,0)-.1; cE=at(4,0)-.1; cF=at(5,0)-.1; cG=at(6,0)-.1; cG2=at(6,4)-.1; cH=at(7,0)-.1; cI=at(8,0)-.1; cI2=at(8,6)-.1; cJ=at(9,0)-.1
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
put(sfx,coo(),.0,.30,-.1,.3); put(sfx,thud(60,.4),0,.3); flipfx(.5,.85,.38); put(sfx,flaps(.8,14),.5,.35); put(sfx,thud(80,.3),1.36,.5); put(sfx,shimmer(.6),1.36,.22,0,.4)
put(sfx,glitchs(.55),at(0,10)-.55,.10); put(sfx,glitchs(cB-at(0,10)),at(0,10),.24); put(sfx,slide(900,220,.7,16),at(0,10),.16,0,.3)
for c in (cB,cC2,cD,cE,cF,cG2,cH,cI2): put(sfx,whoosh(.36),c-.2,.34)
put(sfx,bed(cC-cB,250,1500,.3,.4),cB,.08); put(sfx,flaps(cC-cB,8),cB,.26,.2); f0=at(1,2)-.05; flipfx(f0,.57,.36); flipfx(f0+.57,.57,.36); put(sfx,pop(520),f0+.1,.38)
for k in range(3): put(sfx,coo(520+k*60,.22),f0+.55+k*.16,.16,(-.6,.6,-.3)[k],.3)
for k,m in enumerate((1568,1319,1568,1760)): put(sfx,slide(m,m*1.02,.16,6),at(1,8)-.1+k*.2,.10,.3,.4)
put(sfx,flaps(cC2-cC,19),cC,.42); put(sfx,buzz(.4),at(2,1),.30,.3); put(sfx,pop(300),at(2,1),.35,.3); put(sfx,coo(330,.5),at(2,3),.20,0,.3)
go=at(2,9); hit=at(2,12)+.1; put(sfx,flaps(go-cC2,22),cC2,.40,.4); put(sfx,bed(hit-go,70,420,9,.6),go,.60); put(sfx,slide(300,900,hit-go,9),go,.15,.2)
for k in range(9): put(sfx,step()*1.0+0,hit+k*.035,.55,rng.uniform(-.8,.2),.2)
put(sfx,crash(.5),hit,.14,-.4); put(sfx,thud(75,.4),hit,.7); put(sfx,cheer(.6),hit+.05,.16,0,.3)
flipfx(cD+.25,.8,.24,.4); am=at(3,3); put(sfx,slide(400,1300,.2,0),am-.05,.24,.3); put(sfx,boing(260,.5),am,.36,.3); put(sfx,bell(1568,.7,8),am+.3,.20,.4,.4)
put(sfx,shimmer(1.,1175),cE+.1,.20,0,.5); put(sfx,whoosh(1.2,200,1800,.6),cE+.5,.26,.4); br=at(4,8); put(sfx,crash(.6),br,.18); put(sfx,tick(1),br,.9); put(sfx,thud(88,.3),br,.55); put(sfx,slide(700,240,.5,12),br+.05,.18); put(sfx,pop(440),at(4,9)-.15,.4)
bk=at(5,7); 
for k in range(int((bk-cF)/.11)): put(sfx,tone(95+(k%2)*18,.09,30,.003,(1,.6,.4)),cF+k*.11,.30,(-.4,.4)[k%2])
for k in range(4): put(sfx,pop(700+k*90),cF+.25+k*.1,.26,-.4+.27*k)
put(sfx,crash(.8),bk,.20,0,.3); put(sfx,buzz(.3),bk+.1,.16); sw=at(5,12); put(sfx,slide(160,620,.85,18),sw-.35,.30); put(sfx,bed(.9,300,1600,16,.6),sw-.35,.14); bu=at(5,14)
for k in range(4): put(sfx,thud(100-k*8,.3),bu+k*.07,.55,-.5+.33*k); put(sfx,pop(240+k*60),bu+k*.07,.5,-.5+.33*k,.2)
put(sfx,coo(480,.3),cG+.3,.22,0,.3); flipfx(cG+.9,.5,.16)
put(sfx,bed(cH-cG2,200,900,.5,.5),cG2,.14)
for k in range(12): put(sfx,pop(500+rng.random()*600),cG2+.15+k*.24,.13,rng.uniform(-.7,.7),.3)
n=int((cH-cG2)*SR); t_=T(n); put(sfx,np.sin(2*np.pi*np.cumsum(np.linspace(380,900,n)*(1+.22*np.sin(2*np.pi*1.02*t_)))/SR),cG2,.09,0,.3); put(sfx,pop(620),at(6,12)-.1,.4)
put(sfx,splash(),cH+.05,.35)
for k in range(9): put(sfx,splash(.22),cH+.25+k*.22,.17,.7*np.cos(1+k*.77)); (k%4==2) and put(sfx,bell(1319,.4,9),cH+.25+k*.22,.20,.3,.3)
put(sfx,slide(1700,2100,.12,0),at(7,1),.10,.4); put(sfx,slide(1900,2300,.1,0),at(7,1)+.15,.10,.4)
for k in range(3): put(sfx,pop(420+k*120),cI+.15+k*.15,.28,-.2,.3)
put(sfx,coo(360,.55),cI+.6,.24,0,.5)
for k in range(14): put(sfx,tick(k%2),cI2+.2+k*.105,.30,-.1)
for k in range(3): flipfx(cI2+.1+k*.95,.7,.22)
sc=at(8,10); put(sfx,bell(1047,.8,6),sc+.08,.32,-.4,.3); put(sfx,bell(1319,.8,6),sc+.22,.32,.4,.3); put(sfx,cheer(.6),sc+.1,.12,0,.3)
f1=at(9,5); flipfx(f1,.9,.32); put(sfx,thud(80,.25),f1+.9,.35); put(sfx,glitchs(.4),at(9,8),.16); cl=at(9,9)-.05; sil=at(9,10)+.55; put(sfx,applause(sil-cl-.05),cl,.60,0,.12)
for k in range(3): put(sfx,slide(4300,4300,.045,0),sil+.22+k*.075,.07,.4)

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
prog=PROGS['sun']; put(mus,pad((60,64,67,71),1.5,.25),0,1.,0,.4); groove(.45,at(0,6)-.05,0,.8)
put(mus,pad((57,60,63,66),cB-at(0,6),.30),at(0,6),1.,0,.5)
groove(cB,at(1,2)-.05,0,.8); groove(at(1,2)+.05,cC,1,1.1); prog=PROGS['sly']; groove(cC,cC2,0,.6,0,.9)
t=cC2; k=0
while t < at(2,12): put(mus,pluck(45+[0,3,7,10,12,15,19,22][k%8],.2,.8),t,.28); put(mus,hat(),t,.12,.2); (k%4==0) and put(mus,kick(),t,.4); t+=B/4; k+=1
for k,m in enumerate((67,64,60,67,64,72)): put(mus,pluck(m,.4,.7),cD+.05+k*.27,.30,0,.2); put(mus,pluck(m-24,.4,.5),cD+.05+k*.27,.20)
prog=PROGS['sun']; groove(cE,at(4,8)-.1,0,.7,2); prog=PROGS['sly']; groove(at(4,8)+.35,cF,1,1.)
prog=PROGS['sun']; groove(cF,at(5,7)-.05,1,1.1); prog=PROGS['sly']; groove(at(5,7)+.2,at(5,14)-.05,0,.9)
put(mus,pad((57,60,64),cG2-cG+.1,.20),cG,1.,0,.6)
for k in range(4): put(mus,pluck([45,48,46,51][k],.4,.6),cG+.1+k*.36,.26,0,.2)
prog=PROGS['sun']; groove(cG2,cH,1,.8,5,1.05); groove(cH,cI,1,1.15,7,1.05)
put(mus,pad((57,60,64,67),cI2-cI+.1,.30),cI,1.,0,.6)
for k,m in enumerate((76,72,69,72,76)): put(mus,bell(hz(m),.9,5),cI+.15+k*.38,.14,-.3+.12*k,.5)
groove(cI2,cJ,1,1.15,5,1.1); groove(cJ,at(9,5)-.05,0,.6); groove(at(9,5),at(9,10)+.5,1,1.1)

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
