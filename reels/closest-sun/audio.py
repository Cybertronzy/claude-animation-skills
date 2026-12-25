# closest-sun: score + sound design, every cue read from the word timings
import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100; rng = np.random.default_rng(7)
WD = json.load(open('audio/words_new.json'))
def at(l, i): return [w for w in WD if w['line'] == l][i]['s']
END = WD[-1]['e'] + .6; N = int(END * SR)
cB=at(1,0)-.1; cC=at(2,0)-.1; cC2=at(2,8)-.1; cD=at(3,0)-.1; cE=at(4,0)-.1; cE2=at(4,12)-.1; cF=at(5,0)-.1; cF2=at(5,4)-.1; cG=at(6,0)-.1; cG2=at(6,4)-.1; cH=at(7,0)-.1; cH2=at(7,6)-.1; cI=at(8,0)-.1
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
put(sfx,shimmer(1.0),0.,.30,-.3,.5); put(sfx,thud(60,.4),0,.35); put(sfx,teeth(.7),.55,.30,.4); put(sfx,teeth(.7),1.7,.30,.4); put(sfx,bed(cC,900,3200,.35,.5),0,.045)
for c in (cB,cC,cC2,cD,cE,cE2,cF2,cG2,cH,cI): put(sfx,whoosh(.36),c-.2,.34)
put(sfx,teeth(.5),cB+.2,.26); put(sfx,slide(700,480,.5,9),cB+1.1,.12,0,.3)
put(sfx,whoosh(1.5,250,3000,.7),cC+.1,.30,0,.2); put(sfx,pop(520),at(2,1),.42,0,.2); put(sfx,bell(1319,.8,6),at(2,4),.30,-.4,.4); put(sfx,pop(360),at(2,7)-.1,.40,.4)
for k in (0,1): put(sfx,slide(240,470,.3,0),cC2+.08,.16,k*.6)
put(sfx,pop(900),at(2,13),.40,.4); put(sfx,slide(620,300,.4,14),at(2,13)+.12,.20,.4); put(sfx,slide(330,210,.55,5),at(2,13)+.62,.16,-.5,.2)
put(sfx,bell(784,.9,5),at(3,2),.26,0,.4); put(sfx,bell(1047,.9,5),at(3,2)+.12,.26,0,.4); tl=at(3,5); put(sfx,slide(380,820,.3,0),tl-.02,.22); put(sfx,boing(150,.8),tl+.05,.42,0,.2); put(sfx,thud(66,.4),tl+.03,.55); put(sfx,slide(520,820,.6,8),at(3,8),.14,.3,.3)
put(sfx,tick(1),cE+.45,.7); put(sfx,pop(700),cE+.45,.25); put(sfx,slide(400,1100,.35,0),cE+.75,.18,.2); put(sfx,shimmer(.6,1568),at(4,9),.24,.2,.4); put(sfx,whoosh(.5,300,4000,.5),cE2,.34,.3); put(sfx,teeth(.5),at(4,15),.24,.4); put(sfx,slide(900,420,.6,6),at(4,18),.14,.3,.3); put(sfx,bed(cF-cE2,900,3200,.4,.5),cE2,.05)
put(sfx,whoosh(1.4,180,2600,.6),cF,.45,.2,.3); put(sfx,slide(700,250,.9,3),cF+.1,.12,0,.4); put(sfx,pop(440),at(5,1)+.15,.45,.1); put(sfx,bell(1568,.8,6),at(5,1)+.2,.22,.1,.4)
x=bed(cG-cF2,180,2400,.55,.6); put(sfx,x,cF2,.34); put(sfx,whoosh(1.1,200,3500,.5),cF2+.4,.30,.3); put(sfx,cheer(.9),at(5,12),.14,0,.3)
for k in range(3): put(sfx,slide(1700,2300,.10,0),cF2+.7+k*.16,.05,-.6,.4)
for k in range(3): put(sfx,pop(420+k*140),cG+.15+k*.22,.36,-.3+.3*k,.2)
ho=at(6,9); put(sfx,slide(300,1250,1.1,6),ho-.2,.16,.3,.2); put(sfx,sizzle(cH-ho),ho-.1,.11); put(sfx,bell(1175,.7,7),ho+.2,.32,.3,.4); put(sfx,pop(380),at(6,11)-.1,.34,-.5); put(sfx,slide(1100,520,.5,0),at(6,14)-.1,.18,-.2,.3)
put(sfx,whoosh(.9,250,2500,.5),cH+.1,.26); put(sfx,pop(560),cH+.35,.4); put(sfx,sizzle(cI-cH2),cH2,.20,-.4); put(sfx,slide(330,1500,1.2,0),cH2+.1,.11,-.3); put(sfx,chirp([420,380],.11),cH2+.75,.16,.5); put(sfx,bed(cI-cH2,200,1200,.6,.5),cH2,.07,.5)
y1=at(8,6); fl_=at(8,10); put(sfx,slide(360,640,.9,12),y1-.1,.13,-.2); put(sfx,boing(190,.4),fl_-.05,.35); put(sfx,slide(1500,260,.95,4),fl_+.05,.30,-.4,.3); put(sfx,pop(300),fl_+.02,.4)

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
put(mus,pad((60,64,67,71),cB+.1,.34),0,1.,0,.5)
for k,m in enumerate((72,76,79,83,79,76)): put(mus,bell(hz(m),.9,5),.05+k*.42,.16,-.3+.12*k,.5)
t=.55; k=0
while t < cB-.1: put(mus,pluck([48,55,52,55][k%4],.3,.7),t,.24,0,.1); put(mus,hat(),t+B/2,.08,.3); t+=B; k+=1
prog=PROGS['sun']; groove(cB,cC,0,.6); groove(cC,cC2,1,1.); groove(cC2,cD,0,1.,0,.95)
put(mus,bass(36,.4),cD,.5); prog=PROGS['sly']; groove(cD,at(3,5)-.05,0,.7); groove(at(3,5)+.05,cE,1,1.1)
prog=PROGS['sun']; groove(cE,cE2,1,.8,2,1.); prog=PROGS['sly']; groove(cE2,cF,0,.6,0,.9)
put(mus,pad((60,65,69,72),cF2-cF+.1,.32),cF,1.,0,.5); prog=PROGS['sun']; groove(cF+.3,cF2,0,.7,5); groove(cF2,cG-.05,1,1.15,5,1.15)
put(mus,pad((57,60,64),cG2-cG+.1,.20),cG,1.,0,.6)                              # hush for the strange part
for k in range(4): put(mus,pluck([45,48,46,51][k],.4,.6),cG+.1+k*.4,.26,0,.2)
prog=PROGS['sly']; groove(cG2,cH,1,1.15,0,1.1); prog=PROGS['sun']; groove(cH,cI,1,1.,2,1.)
put(mus,pad((60,64,67,71),at(8,6)-cI,.34),cI,1.,0,.5)
for k,m in enumerate((79,76,72,76,79,84)): put(mus,bell(hz(m),.9,5),cI+.1+k*.27,.15,-.3+.1*k,.5)
t=y1; k=0
while t < fl_-.05: put(mus,pluck(48+[0,4,7,11][k%4],.25,.8),t,.26); put(mus,hat(),t,.1,.2); t+=B/4; k+=1
end=WD[-1]['s']
for m in (36,48,60,64,67,72,76): put(mus,pluck(m,.6,.9),end+.28,.28)
put(mus,kick(),end+.28,.8)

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
