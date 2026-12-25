# ai-mirror: score + sound design, every cue read from the word timings
import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100; rng = np.random.default_rng(7)
WD = json.load(open('audio/words_new.json'))
def at(l, i): return [w for w in WD if w['line'] == l][i]['s']
END = WD[-1]['e'] + .6; N = int(END * SR)
c1=at(1,0)-.1; c1b=at(1,5)-.1; c2=at(2,0)-.12; c2b=at(2,4)-.1; c3=at(3,0)-.1; c4=at(4,0)-.1; c4b=at(4,10)-.08; c5=at(5,0)-.1; c5b=at(5,9)-.06; c6=at(6,0)-.1; c7=at(7,0)-.12; c8=at(8,0)-.1; c8b=at(8,7)-.1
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
put(sfx,thud(60,.4),0,.35); put(sfx,whoosh(.45),0,.25); tk=at(0,4)
put(sfx,ratchet(4,.17),.12,.18,-.2,.2); put(sfx,ratchet(12,.085),tk,.42,-.2,.25); put(sfx,shimmer(.9,1047),tk+.05,.22,.2,.6); put(sfx,chirp([520,470,610,560]),1.0,.10,.5,.3)
for c in (c1b,c2,c2b,c3,c4,c4b,c5,c5b,c6,c7): put(sfx,whoosh(.36),c-.2,.34)
put(sfx,whoosh(.35),c1-.2,.34); put(sfx,thud(80,.3),c1+.08,.45); put(sfx,whoosh(.55,300,8000,.35),at(1,4)+.24,.65,.4); put(sfx,slide(700,1500,.4),at(1,4)+.28,.16,.4); put(sfx,crash(.6),at(1,4)+.72,.14,.7,.3)
for k,dt in enumerate((.35,.95)): put(sfx,pop(520+k*120),c1b+dt,.42,.4); put(sfx,happy(820+k*160),c1b+dt+.05,.13,.4,.3)
for k in range(9): put(sfx,bell([1568,1760,2093,2349,2637][k*2%5],.5,9),c1b+.4+k*.15,.09,-.3+.1*(k%5),.4)
put(sfx,shimmer(.6,1568),c1b+.6,.16,-.3,.4)
for i in range(11): put(sfx,bell(784*2**([0,2,4,7,9,12,14,16,19,21,24][i]/12),.4,11),at(2,1)+i*.105,.20,-.5+i*.09,.2)
put(sfx,cheer(.8),at(2,3)+.15,.12,0,.3)
for k in (0,1): put(sfx,slide(240,520+k*60,.32,0),c2b+.12+k*.18,.18,-.4+.8*k)
hit=at(2,8); put(sfx,slide(400,1700,.36,0),hit,.28,.3); put(sfx,thud(58,.5),hit+.3,.85); put(sfx,bell(1319,1.,5),hit+.3,.3,.3,.4); put(sfx,cheer(1.5),hit+.3,.34,.2,.4)
put(sfx,thud(120,.18),c3+.12,.3,-.3); put(sfx,pop(480),c3+.4,.42,.4); put(sfx,happy(980),c3+.45,.15,.4,.3)
for k in range(9): put(sfx,clap_s(),c3+.5+k*.12,.16,.4)
n_=int((c4-c3)*SR); put(sfx,bp(noise(n_),180,420)*0+tone(np.interp(T(n_),[0,(c4-c3)/2,c4-c3],[165,210,170]),(c4-c3),0,.05,(1,.5,.4))*np.minimum(1,(c4-c3-T(n_))/.1),c3,.025,-.3)
put(sfx,buzz(.42),at(3,6)+.02,.55); put(sfx,thud(70,.4),at(3,6)+.06,.75)
k=0
while c4+k/2.15 < c4b-.1:
    t=c4+k/2.15; put(sfx,bed(.2,500,2600+k*250),t,.32,.4); put(sfx,slide(230+k*45,330+k*60,.2,9),t+.03,.22,-.3); k+=1
put(sfx,pop(600),at(4,6),.4,.3); put(sfx,shimmer(.7,1568),at(4,9),.32,-.2,.5); put(sfx,bell(1047,1.,4),at(4,9),.3,-.2,.5)
put(sfx,crash(.5),c4b+.02,.16,-.1,.3); put(sfx,pop(400),c4b+.16,.4); put(sfx,slide(620,250,.3,0),at(4,15)-.32,.24); put(sfx,buzz(.24),at(4,15),.42); put(sfx,thud(75,.35),at(4,15),.7); put(sfx,chirp([700,640,730]),c4b+.5,.07,.7,.3)
fl_=at(5,8)+.0; put(sfx,happy(760),c5+.3,.14,-.4,.3); put(sfx,ratchet(4,.03),fl_-.03,.5,.3); put(sfx,thud(48,.6),fl_+.12,1.,.3,.4); put(sfx,crash(.4),fl_+.12,.12,.3); put(sfx,slide(900,190,.5,0),fl_+.12,.26,0,.4)
t=c5b+.12; k=0
while t < at(5,19)+.3: put(sfx,chirp([260+37*(k*5%7),300+29*(k*3%5)],.07),t,.13,0,.15); t+=.17; k+=1
t=c5b
while t < at(5,19)+.4: put(sfx,tick(int(t*4)%2),t,.17,-.5); t+=.25
f0=at(5,13)-.05; put(sfx,slide(900,300,.5),f0,.18)
for k,dt in enumerate((.42,.5,.6)): put(sfx,thud(130-k*15,.22),f0+dt,.55,-.3+.3*k)
put(sfx,bell(1568,1.2,4),f0+.56,.42,0,.5); put(sfx,shimmer(.6,2093),f0+.58,.2,0,.4)
d0=at(6,5)-.1; put(sfx,chirp([480,430,520]),c6+.35,.10,.4,.3); put(sfx,slide(1700,500,.3,0),d0,.22,.3); put(sfx,thud(85,.3),d0+.3,.65,.3); put(sfx,shimmer(.8,1319),d0+.32,.26,0,.5); put(sfx,pop(450),at(6,10),.42,-.3); put(sfx,chirp([330,392,494]),at(6,10)+.05,.13,.3,.3)
put(sfx,blip(1175),c7+.1,.32,.3); put(sfx,blip(880),at(7,4)-.08,.32,-.3); put(sfx,happy(1000),at(7,4),.11,-.3,.2)
for i,L in zip((10,11,12,13),(3,5,7,3)):
    for q in range(L): put(sfx,tick(q%2),at(7,i)-.03+q*.045,.34,-.1+.05*q)
se=at(7,13)+.3; put(sfx,whoosh(.28,500,8000,.4),se-.02,.45,.3); put(sfx,bell(1760,.7,8),se+.08,.34,.3,.3); put(sfx,bell(2217,.7,8),se+.16,.28,.3,.3)
for k in range(3): put(sfx,blip(520+60*k,.05),se+.35+k*.12,.14)
put(sfx,pop(380),at(8,3),.3,.2); put(sfx,pop(640),at(8,6)-.15,.42,.3); put(sfx,boing(210,.5),at(8,6)+.05,.28,-.3)
mr=at(8,8)-.05; put(sfx,whoosh(.6,1500,9000,.6),mr,.24,0,.5); put(sfx,shimmer(1.1,1047),mr,.36,0,.8); put(sfx,bell(2637,1.,4),at(8,10)+.1,.3,.2,.7); put(sfx,bell(3136,1.,4),at(8,10)+.22,.22,-.2,.7)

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
for m,dt in ((33,0),(45,0),(60,.05),(64,.1),(68,.15),(71,.2)): put(mus,pluck(m,1.2,.8),dt,.30,0,.3)
put(mus,pad((57,60,64,68),c1,.30),0,1.,0,.5); t=.55; k=0
while t < c1-.1: put(mus,pluck([45,48,52,51][k%4],.3,.6),t,.24,0,.1); put(mus,hat(),t+B/2,.08,.3); t+=B; k+=1
groove(c1,c1b,0,1.)
prog=PROGS['sun']; groove(c1b,c2,1,.7,3,1.); prog=PROGS['sly']; groove(c2,c3,1,1.); groove(c3,c4,0,.8,0,.95)
prog=PROGS['sun']; groove(c4,c4b,1,1.,2,1.); put(mus,pad((57,60,63),c5-c4b,.20),c4b,1.,0,.5)
for k in range(5): put(mus,pluck([57,56,55,54,53][k],.5,.6),c4b+.15+k*.36,.26,0,.2)
prog=PROGS['sun']; groove(c5,at(5,6)-.05,0,.6)
put(mus,pad((40,47,52,56),fl_-at(5,6)+.15,.3),at(5,6),1.,0,.4); prog=PROGS['sly']; groove(fl_+.12,c6,0,1.25,0,1.15)
for k in range(8): put(mus,pluck([45,48,52,56][k%4],.35,.6),c6+k*B/2,.28,-.1,.15)
put(mus,pad((57,60,64),d0-c6+.2,.16),c6,1.,0,.4); prog=PROGS['sun']; groove(d0+.3,c7,1,1.,0,1.05)
put(mus,pad((57,64,69,72),at(7,7)-c7,.26),c7,1.,0,.5); t=at(7,7); k=0                       # thins out so the four words land
while t < se: put(mus,pluck(45+[0,7,12,7][k%4],.3,.7),t,.24); t+=B/2; k+=1
put(mus,kick(),se,.7); put(mus,pad((60,64,67,72),c8-se+.2,.4),se,1.,0,.5); prog=PROGS['sun']; groove(c8,c8b,1,1.,0,1.05)
put(mus,pad((57,60,64,68),END-c8b-.1,.34),c8b,1.,0,.7); put(mus,bass(33,.9),c8b,.5)
for k,m in enumerate((69,72,76,80,84,80,76)): put(mus,bell(hz(m),1.1,4),c8b+.12+k*.2,.15,-.4+.13*k,.6)
end=WD[-1]['s']
for m in (33,45,57,60,64,68,71): put(mus,pluck(m,.58,.8),end+.05,.28,0,.3)
put(mus,kick(),end+.05,.6)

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
