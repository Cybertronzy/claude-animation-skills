# Sound for one Short: mix.py <name>. Music pieces and cues come from sounds.py; every cue is placed on a spoken word.
import json,sys,re,os
name=sys.argv[1]; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..',name)); SH=json.load(open('audio/shots.json')); END=SH[-1][1]
exec(open('../../../skills/stick-figure/engine/wide/sound.py').read())
WD=json.load(open('audio/words_new.json')); LN=json.load(open('audio/lines.json'))['lines']; cl=lambda q:re.sub('[^a-z0-9]','',q.lower())
def tm(s):   # "3:egg+.1"  "3:nothing#1"  "3" (line start)  "3$" (line end)
    m=re.match(r"^(\d+)(\$|:([a-z0-9']+)(?:#(\d))?)?([+-][\d.]+)?$",s); assert m,s
    l=int(m[1]); o=float(m[5] or 0)
    if m[2]=='$': return LN[l][2]+o
    if not m[2]: return LN[l][1]+o
    h=[w['s'] for w in WD if w['line']==l and cl(w['w'])==cl(m[3])]; assert h,(name,s); return h[int(m[4] or 0)]+o
P_=lambda t,f=520,g=.36,pan=0.: put(sfx,pop(f),t-.05,g,pan,.1)
Z=dict(pop=lambda t:P_(t),low=lambda t:P_(t,300,.45),hi=lambda t:P_(t,700,.4),stamp=lambda t:stampfx(t,.95),x=lambda t:(put(sfx,whoosh(.12,900,5000,.6),t+.05,.3),put(sfx,tick(0),t+.16,.3)),ok=lambda t:put(sfx,ding(),t,.22,0,.3),
 boom=lambda t:(put(sfx,thud(44,1.1),t,1.,0,.6),),shim=lambda t:put(sfx,shimmer(1.,1175),t,.28,0,.6),splash=lambda t:put(sfx,splash(.7),t,.5,0,.3),bub=lambda t:bubbles(t,t+2.2,6,.2),boing=lambda t:put(sfx,boing(200,.5),t,.2),happy=lambda t:put(sfx,happy(1000),t,.12),
 whoosh=lambda t:put(sfx,whoosh(.8,180,2600,.6),t-.3,.4,0,.2),tick=lambda t:[put(sfx,tick(k%2),t+k*.2,.32,.4) for k in range(5)],count=lambda t:[put(sfx,tick(k%2),t+k*.085,.24) for k in range(16)],rain=lambda t:put(sfx,bed(1.5,1200,6000,0,0),t-.3,.16),thunder=lambda t:put(sfx,thud(38,1.4),t,.9,0,.7),
 slash=lambda t:(put(sfx,whoosh(.12,1800,7000,.6),t,.3),put(sfx,shing(.3),t+.05,.15)),shing=lambda t:put(sfx,shing(.7),t,.22,.2,.3),sad=lambda t:put(sfx,slide(420,220,.6,7),t,.15,0,.2),up=lambda t:put(sfx,slide(300,900,.8,0),t,.12,0,.2),down=lambda t:put(sfx,slide(700,120,.8,0),t,.2,0,.3),
 sonar=lambda t:put(sfx,sonar(),t,.16,0,.8),paper=lambda t:put(sfx,paper(.35),t,.4),scrub=lambda t:[put(sfx,bp(noise(int(.12*SR)),500,2600)*np.hanning(int(.12*SR)),t+k*.28,.4,.2) for k in range(5)],pops=lambda t:[put(sfx,pop(420+i*18),t+i/28,.17,rng.uniform(-.5,.5)) for i in range(31)],gone=lambda t:[put(sfx,slide(900-i*20,420,.25,0),t+i*.055,.11,rng.uniform(-.5,.5),.3) for i in range(19)],
 waves=lambda t:waves(t,3.2,.16),gull=lambda t:put(sfx,gull(),t,.2,.4,.3),steps=lambda t:[put(sfx,step(),t+k*.263,.2) for k in range(9)],drawer=lambda t:put(sfx,bp(noise(int(.35*SR)),200,1200)*np.hanning(int(.35*SR)),t,.55),creak=lambda t:[put(sfx,bp(noise(int(.3*SR)),250,900)*np.hanning(int(.3*SR)),t+k*.92,.28,0,.3) for k in range(3)],wind=lambda t:put(sfx,bed(3.4,160,900,.21,.6),t,.15,0,.2),cheer=lambda t:put(sfx,cheer(1.),t,.18,0,.3),
 jet=lambda t:put(sfx,bed(.8,700,5200,0,0)*np.exp(-T(int(.8*SR))*2.8),t-.05,.4),buzz=lambda t:put(sfx,buzz(.4),t,.18),crash=lambda t:(put(sfx,crash(.9),t,.2),put(sfx,thud(40,1.2),t,1.,0,.6)),beeps=lambda t:[put(sfx,blip(1300,.09),t+k*.45,.16,0,.45) for k in range(5)],flat=lambda t:put(sfx,tone(1300,1.3,.5,.01),t,.13,0,.3),roar=lambda t:put(sfx,bed(1.8,80,1500,7,.4),t-.1,.5),mail=lambda t:[put(sfx,blip(1100+(i%3)*200,.08),t+i*.22,.13,-.5+i*.2) for i in range(6)],hey=lambda t:put(sfx,bp(np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(300,420,int(.45*SR)))/SR)),500,2400)*np.exp(-T(int(.45*SR))*3),t,.26,0,.4))
am=[(45,57,60,64),(41,57,60,65),(43,55,59,62),(40,56,59,64)]; gk=[(50,57,62,65),(48,55,60,64),(46,53,58,62),(45,52,57,61)]; hc=[(43,55,58,62,67),(48,55,60,63,67),(41,53,57,60,65),(38,54,57,62,66)]
dc=[(45,57,64,69,71),(41,57,60,67,72),(48,55,64,67,74),(43,55,62,69,71)]; lf=[(48,55,60,64,67),(43,55,59,62,67),(45,57,60,64,69),(41,53,60,65,69)]; sd=[(45,57,60,64),(41,53,57,60),(38,50,57,62),(40,52,56,59)]; cz=[(45,57,60,64),(48,55,60,64),(43,55,59,62),(50,57,62,66)]; sh=[(50,57,62,65),(50,57,62,65),(48,55,60,64),(45,57,61,64)]
kp={0:[0,2],.5:3,1:4,1.5:3,2:5,2.5:4,3:3,3.5:4}; pl=lambda m:pluck(m,.5,.85)
M=dict(noir=lambda a,b:noir(a,b,1.),lyre=lambda a,b:(riff(a,b,gk,108,{0:[0,4],1:2,1.5:3,2:5,3:3,3.5:2,4:4,5:1,5.5:2},lambda m:pluck(m,.7,.75),.28,-.15,.25,6),drum(a,b,108,(0,3),(),(1.5,4.5),6,.7)),
 harp=lambda a,b:(riff(a,b,hc,138,{0:[0,2],.5:3,1:4,1.5:3,2:2,2.5:3},harps,.21,-.1,.25,3),drum(a,b,138,(0,),(),(1,2),3,.5)),lab=lambda a,b:(riff(a,b,am,128,{0:0,.5:4,1:2,1.5:5,2:3,2.5:4,3:2,3.5:1},marim,.26,.1,.15,4),drum(a,b,128,(0,2.5),(1,3),(.5,1.5,2.5,3.5),4,.8)),
 deep=lambda a,b:(pads(a,b,dc,3.4,.24),riff(a,b,dc,100,{0:2,.5:3,1:4,1.5:3,2:7,2.5:4,3:3,3.5:4},musicbox,.11,.25,.5,4),lows(a,b,[33,29,36,31],2.4,.36),drum(a,b,100,(0,2),(),(.5,1.5,2.5,3.5),4,.55)),
 trip=lambda a,b:(riff(a,b,lf,104,kp,lambda m:keys(m),.24,0,.35,4),pads(a,b,lf,2.3,.16),lows(a,b,[36,31,33,29],2.3,.32),drum(a,b,104,(0,2),(1,3),(.5,1.5,2.5,3.5),4,.6)),sad=lambda a,b:(pads(a,b,sd,3.,.28),riff(a,b,sd,80,{0:2,1:3,2:4,3:3},lambda m:keys(m),.22,0,.5,4)),
 chase=lambda a,b:(riff(a,b,cz,120,{0:0,.5:2,1:3,1.5:2,2:4,2.5:3,3:2,3.5:3},lambda m:pluck(m,.4,.9),.21,.2,.25,4),drum(a,b,120,(0,1,2,3),(1,3),(.5,1.5,2.5,3.5),4,.75),lows(a,b,[q for q in (33,36,31,38) for _ in range(4)],.5,.42),pads(a,b,cz,2.,.14)),
 shanty=lambda a,b:(riff(a,b,sh,156,{0:[0,4],1:[2,3],2:[2,3],3:[1,5],4:[2,3],5:[2,3]},lambda m:reed(m,.26),.15,.15,.2,6),riff(a,b,sh,156,{0:4,2:5,3:6,5:5},pl,.2,-.2,.2,6),drum(a,b,156,(0,3),(),(1,2,4,5),6,.75)),
 dark=lambda a,b:pads(a,b,[(45,57,60,64),(41,53,57,60),(38,50,53,57)],2.9,.34,.8),hope=lambda a,b:(riff(a,b,lf,108,kp,musicbox,.13,.15,.45,4),pads(a,b,lf,2.2,.24),drum(a,b,108,(0,2),(1,3),(),4,.5)))
sys.path.insert(0,'..'); from sounds import S; music,cues=S[name]
T_=lambda q:0. if q=='0' else END-.35 if q=='end' else tm(q)
for st,a,b in music: M[st](T_(a),T_(b))
for s,e,tr in SH[1:]:
    if tr=='whip': put(sfx,whoosh(.4,220,3200,.5),s-.2,.4)
    if tr=='wave_': put(sfx,whoosh(.8,180,2600,.45),s-.15,.5,0,.3); put(sfx,splash(.7),s+.1,.4,0,.3)
    if tr=='fade': put(sfx,whoosh(.7,150,1200,.5),s-.3,.22,0,.3)
put(sfx,thud(60,.5),0,.7); put(sfx,shimmer(.5,1319),.02,.14,0,.4)
for c in cues.split(): n,q=c.split('@'); Z[n](max(0,T_(q)))
for m in (33,45,52,57,60,64): put(mus,pluck(m,1.4,.6),END-.95,.26,0,.5)
FADE=.04   # Shorts end on a hard cut
_r=float(np.sqrt((mus[:,0]**2).mean())); mus*=.115/_r; print('music level %.4f'%_r)   # same music loudness in every Short
mixdown()
