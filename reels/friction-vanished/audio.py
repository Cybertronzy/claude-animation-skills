# friction-vanished: score + sound design, every cue read from the word timings
import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100; rng = np.random.default_rng(7)
WD = json.load(open('audio/words_new.json'))
def at(l, i): return [w for w in WD if w['line'] == l][i]['s']
END = WD[-1]['e'] + .6; N = int(END * SR)
A2 = at(1,0)-.06; B2 = at(1,7)-.04; C = at(2,0)-.08; D = at(3,0)-.08; D2 = at(3,3)-.1; E = at(4,0)-.1; F = at(5,0)-.12; F2 = at(5,6)-.05; F3 = at(5,9)-.05
G = at(6,0)-.3; G2 = at(6,5)-.06; HH = at(6,11)+.3; R = at(7,10)-.12; I = at(8,0)-.12; ZERO = at(8,3)+.1; WALK = at(8,6)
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
    for _ in range(26): k=int(rng.random()**2*.6*SR); y=bell(rng.uniform(2200,6800),.25,20)*rng.uniform(.2,.6); m=min(n-k,len(y)); x[k:k+m]+=y[:m]
    return x+np.pad(thud(95,.3),(0,n-int(.3*SR)))*.9
def moo(d=.95):
    n=int(d*SR); t=T(n); f=np.interp(t/d,[0,.2,.7,1],[128,172,165,118]); ph=(np.cumsum(f)/SR)%1; s=2*ph-1; return (bp(s,260,520)*1.3+bp(s,780,1150)*.6+lp(s,240)*.6)*np.minimum(1,t/.09)*np.minimum(1,(d-t)/.2)
def screech(d=.5):
    n=int(d*SR); t=T(n); f=np.interp(t/d,[0,.7,1],[1900,1500,900])*(1+.02*np.sin(2*np.pi*37*t)); ph=2*np.pi*np.cumsum(f)/SR; return (np.sign(np.sin(ph))*.25+np.sin(ph*1.503)*.3+bp(noise(n),1200,4200)*.6)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.1)
def step(soft=0): n=int(.16*SR); t=T(n); return (lp(noise(n),500)*np.exp(-t*42)*1.4 if soft else lp(noise(n),2400)*np.exp(-t*60)*.9+np.sin(2*np.pi*150*t)*np.exp(-t*38))
def bed(d,lo,hi,rate=0.,depth=0.): n=int(d*SR); t=T(n); return bp(noise(n),lo,hi)*(1+depth*np.sin(2*np.pi*rate*t))*np.minimum(1,t/.12)*np.minimum(1,(d-t)/.12)

# ---------- sound effects ----------
put(sfx,slide(420,1500,.55),0.,.24,.1,.3); put(sfx,whoosh(.5),0.,.35); put(sfx,shimmer(1.0),at(0,3)-.1,.42,.2,.6); put(sfx,whoosh(.8,900,9000,.35),at(0,3)-.1,.22); put(sfx,bell(1760),1.62,.32,-.5,.4)
t=1.9
while t < ZERO-.05:                                                        # the clock runs under everything
    late=t>at(7,6); hush=F-.1<t<G; put(sfx,tick(int(t*2)%2),t,.10*(2.4 if hush else 1.7 if late else 1),-.4,.35 if hush else 0); t+=.25 if t>ZERO-1.6 else .5
put(sfx,thud(62,.4),at(1,2)+.12-.06,.75); go=at(1,5)-.02; put(sfx,whoosh(.45,500,9000,.2),go,.75,.4); put(sfx,slide(500,1900,.35),go,.25,.4); put(sfx,boing(210,.5),go+.05,.3)
k=0; t=B2+.03
while t < C-.12: put(sfx,step(),t,.34,-.1+.2*(k%2)); t+=.1163; k+=1
put(sfx,slide(980,1240,.5,10),B2+.45,.10,.5)
n=int((D-C)*SR); tt=T(n); hum=(2*((np.cumsum(92*(1+.12*tt)*(1+.01*np.sin(2*np.pi*23*tt)))/SR)%1)-1); put(sfx,lp(hum,420)*np.minimum(1,tt/.05)*np.minimum(1,(tt[-1]-tt)/.1),C,.20)
put(sfx,bed(D-C,500,4200,3,.3),C,.10); st=at(2,2)-.08; put(sfx,thud(95,.25),st+.05,.7,.2); put(sfx,tone(330,.12,18,.002,(1,.5,.4)),st+.05,.25); put(sfx,whoosh(.55,300,6000,.4),at(2,3)-.3,.5); put(sfx,whoosh(.4,400,7000,.4),at(2,5),.4,.5); put(sfx,slide(700,1100,.7,13),at(2,3)+.1,.10)
u=at(3,1)-.15
for i in range(5): put(sfx,bed(.26,1400,5200,34,.8)*np.linspace(1,.4,int(.26*SR)),u+i*.22,.17,-.3+.15*i)
put(sfx,slide(300,900,.5),u,.16); put(sfx,pop(420),u+.55,.45)
for i in range(3): put(sfx,slide(1500+i*220,2300+i*240,.2,22),at(3,3)+.06+i*.21,.11,-.3+.3*i)
fa=at(3,5)+.12; put(sfx,slide(1700,420,.55),fa,.22); 
for dt,p in ((0,0),(.2,.5),(.32,-.5)): put(sfx,pop(700-dt*600),fa+dt,.4,p)
put(sfx,crash(.9),fa+.62,.40,0,.3)
g0=at(4,4)-.1; put(sfx,slide(1500,520,1.7,5),g0,.18,0,.3); put(sfx,moo(),E+.12,.32,-.2,.3); put(sfx,moo(.7),g0+1.0,.22,.1,.3)
x=bed(F-g0,350,3800); put(sfx,x*np.linspace(.2,1,len(x)),g0,.24)
for i in range(7): put(sfx,pop(360+(i*137)%260),g0+.3+i*.2,.26,-.5+i*.15)
put(sfx,whoosh(.9,200,2500,.25),F,.30); put(sfx,bed(G-F,250,900,.4,.5),F,.05,0,.5)
for i in range(3): put(sfx,bell(660-i*70,.8,6),at(5,5)+i*.17,.10,0,.9)
k=0; t=F2+.05
while t < F3-.25: put(sfx,slide(700+(k%2)*160,1000+(k%2)*160,.09,0),t,.10,-.2+.4*(k%2),.2); put(sfx,step(),t,.2); t+=.125; k+=1
t=F3+.08; k=0
while t < at(5,11): put(sfx,slide(520,760-(k%2)*120,.2,0),t,.10,-.3+.6*(k%2),.2); t+=.28; k+=1
put(sfx,slide(420,170,.55,6),at(5,11)+.12,.20,0,.4)
put(sfx,bell(1568,1.4,3.5),at(6,2),.45,.3,.6); put(sfx,shimmer(.7,2093),at(6,2)+.05,.22,.3,.5); put(sfx,whoosh(.35),G2-.2,.35)
put(sfx,pop(300),G2+.42,.6); put(sfx,shimmer(.6,2637),G2+.5,.16,.3,.5); put(sfx,slide(300,520,.45,5),at(6,9)-.05,.16); put(sfx,whoosh(.55,250,8000,.6),HH-.36,.8,.1)
put(sfx,thud(52,.7),HH,.95,0,.5); put(sfx,whoosh(1.7,180,1800,.12),HH+.02,.42,.4,.4); put(sfx,pop(480),at(7,2),.42,.4,.2); put(sfx,pop(380),at(7,6),.42,-.4,.2)
d=I-R; n=int(d*SR); tt=T(n); put(sfx,(lp(noise(n),240)*2.6+bp(noise(n),400,1500)*.22)*np.minimum(1,tt/.06)*np.minimum(1,(d-tt)/.18),R,.42)
put(sfx,whoosh(.4),I-.15,.35); put(sfx,screech(.42),ZERO-.12,.30); put(sfx,thud(64,.5),ZERO+.1,.8,0,.2); put(sfx,bell(1319,1.2,4),ZERO,.42,-.4,.4); put(sfx,bell(1319,1.,4),ZERO+.12,.32,-.4,.4); put(sfx,shimmer(.8,1568,0),ZERO+.05,.18,0,.4); put(sfx,boing(150,.5),ZERO+.12,.25)
k=0; t=WALK
while t < END-.05: put(sfx,step(k%2),t,.62 if k%2==0 else .5,.1); t+=.5; k+=1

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
B=60/116; S16=B/4
prog=[(36,(64,67,71,74)),(33,(64,67,69,72)),(38,(65,69,72,76)),(31,(65,67,71,74))]    # Cmaj9 Am7 Dm9 G7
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
            mel={0:79,3:76,4:79,7:83,10:81,12:79,14:76}
            if (i//16)%2==0 and s in mel: put(mus,bell(hz(mel[s]+shift),.6,7),t,.13*g,.15,.35)
        i+=1
van=at(0,3)
for m,dt in ((48,0),(60,0),(64,.04),(67,.08),(71,.12)): put(mus,pluck(m,1.1,.9),dt,.32,0,.2)
put(mus,pad((60,64,67,71),A2-.0,.34),0.,1.,0,.3); put(mus,pad((61,65,68,72),A2-van+.1,.30),van,1.,0,.5)
groove(A2,D,1,1.); groove(D,E,0,.55,2,.9); groove(E,F-.08,1,1.,2,1.05)
put(mus,bass(29,.5),F-.05,.5)                                                   # everything stops: he is stuck
put(mus,pad((57,64,71),G-F,.16),F,1.,0,.7); put(mus,pluck(45,.9),F2,.2,0,.4); put(mus,pluck(44,.9),F3,.2,0,.4)
i6=at(6,2); 
for k,m in enumerate((60,64,67,71,72,76,79,83)): put(mus,bell(hz(m),.7,6),i6+k*.075,.17,-.3+.08*k,.4)
t=i6; k=0
while t < HH-.12:                                                               # climb towards the throw
    p=(t-i6)/(HH-i6); put(mus,pluck(48+[0,7,12,7][k%4]+int(p*4)*2,.3,.8),t,.26+.14*p); put(mus,hat(),t,.10+.12*p,.25); t+=B/2; k+=1
n=int((HH-.3-i6)*SR); put(mus,bp(noise(n),700,6000)*np.linspace(0,1,n)**3,i6,.13)
put(mus,pad((48,60,64,67,74),R-HH+.1,.62),HH,1.,0,.6)
for k,m in enumerate((79,83,86,91,86,83,79,76)): put(mus,bell(hz(m),1.2,3.5),HH+.12+k*.36,.14,.5*np.sin(k),.6)
put(mus,pad((53,60,65,69,72),(I-R)*.5+.1,.75),R,1.,0,.4); put(mus,pad((55,62,67,71,74),(I-R)*.5+.1,.8),R+(I-R)*.5,1.,0,.4)
t=R; k=0
while t < I-.05: put(mus,kick(),t,.42); put(mus,pluck([53,60,65,72][k%4]+(2 if t>R+(I-R)/2 else 0),.3,.9),t,.26); t+=B/2; k+=1
put(mus,pad((60,64,67,71),ZERO-I,.36),I,1.,0,.4)
end=WD[-1]['s']; w0=WALK+.10-0*B; groove(w0,end,1,1.,0,1.12)
for m in (36,48,60,64,67,72,76): put(mus,pluck(m,.58,.9),end+.02,.30); 
put(mus,kick(),end+.02,.8); put(mus,bell(hz(84),.58,5),end+.02,.3,.2,.2)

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
