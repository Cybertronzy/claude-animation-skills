# The Whole Lake That Vanished Down a Hole: every cue read from the word timings
import json,re
VOM=json.load(open('audio/lines.json')); SH=json.load(open('audio/shots.json')); END=SH[-1][1]
exec(open('../../skills/stick-figure/engine/wide/sound.py').read())
WD=json.load(open('audio/words_new.json')); nz=lambda s:re.sub('[^a-z0-9]','',s.lower())
def K(l,w,n=0): return [x['s'] for x in WD if x['line']==l and nz(x['w'])==nz(w)][n]
a0=lambda l: VOM['lines'][l][1]; a1=lambda l: VOM['lines'][l][2]; CS=[a1(l-1)+.55 for l in (4,10,17,22,28,37,45)]
P=lambda t,f=520,g=.32,pan=0.: put(sfx,pop(f),t,g,pan,.1)
W=lambda t,g=.36: put(sfx,whoosh(.42,220,3200,.5),t-.2,g)
X=lambda t,g=.3: (put(sfx,whoosh(.12,900,5000,.6),t,g),put(sfx,tick(0),t+.1,g))
OK=lambda t,g=.2: put(sfx,ding(),t,g,0,.3)
def hit(t,g=1.,root=33):
    put(sfx,thud(44,1.1),t,g,0,.6)
    for m in (root,root+12,root+24,root+27,root+31,root+36): put(mus,pluck(m,2.,.5),t,.32*g,0,.6)
def drain(t,d,g=.5): put(sfx,flush(d),t,g,0,.2); put(sfx,slide(760,110,d,9),t,.13*g*2,0,.2); put(sfx,bed(d,60,420,7,.5),t,g*.7)
def gulp(t,g=.3,pan=0): put(sfx,slide(340,120,.22,4),t,g*.6,pan); put(sfx,bub(300),t+.14,g,pan); put(sfx,splash(.4),t,g*.6,pan)
for s,e,tr in SH[1:]:
    if tr=='whip': W(s)
    if tr=='wave': put(sfx,whoosh(.9,180,2600,.45),s-.15,.5,0,.3); put(sfx,thud(46,.8),s+.1,.5,0,.4)
for c in CS: put(sfx,paper(.3),c+.17,.45); put(sfx,thud(80,.3),c+.3,.5); put(sfx,whoosh(.3,500,3000,.5),c+1.2,.2)
sp=[(33,45,52,57,60),(29,41,48,57,60),(26,38,50,57,62),(28,40,52,56,62)]
hc=[(48,60,64,67,72),(43,59,62,67,71),(45,60,64,69,72),(41,57,60,65,69)]; ar={0:[0,2],.5:3,1:4,1.5:3,2:2,2.5:4,3:3,3.5:1}
def bright(t0,t1,bpm=112,g=.2,dr=1,o=0): riff(t0,t1,hc,bpm,ar,lambda m:marim(m),g,.15,.25,4,o); lows(t0,t1,[36,31,33,29],240/bpm,.34); dr and drum(t0,t1,bpm,(0,2),(1,3),(.5,1.5,2.5,3.5),4,.6)
bayou={0:0,.75:2,1:[3,4],1.5:2,2:1,2.75:2,3:[3,4],3.5:3}; gc=[(43,55,59,62,67),(43,55,59,62,67),(48,55,60,64,67),(38,54,57,62,66)]
def swamp(t0,t1,bpm=104,g=.22,dr=1): riff(t0,t1,gc,bpm,bayou,lambda m:pluck(m,.5,.85),g,-.2,.2,4); lows(t0,t1,[31,31,36,26],240/bpm,.36); dr and drum(t0,t1,bpm,(0,2.5),(1,3),(.5,1.5,2.5,3.5),4,.6)     # banjo-ish lakeside tune
def tense(t0,t1,g=1.): lows(t0,t1,[33,33,29,28],1.1,.42*g); riff(t0,t1,sp,118,{0:2,.5:3,1:2,1.5:4},lambda m:musicbox(m,.8),.10*g,.2,.4,2); pads(t0,t1,sp,2.8,.24*g)
# ---------- opening ----------
g0=K(0,'By')-.1; e0=K(0,'there',1)-.05
swamp(.03,g0-.1,112,.26); put(sfx,shimmer(.6,1047),.02,.12,0,.4); drain(g0,e0-g0+.25,.75); hit(e0+.05,.7); [put(sfx,cluck(300+k*60,.1),e0+.35+k*.17,.13,.3) for k in range(4)]
tense(a0(1)-.1,a0(3)-.2,1.1); put(sfx,bed(a1(1)-a0(1)+.5,70,700,2.2,.5),a0(1)-.15,.42); gulp(K(1,'oil')+1.1,.5); [gulp(K(1,'trees')+1.0+i*.18,.32,-.3+i*.3) for i in range(3)]; [gulp(K(1,'string')+1.2+i*.28,.36,-.4+i*.25) for i in range(3)]
f=K(2,'backwards')-.25; P(a0(2)+.05,480); put(sfx,screech(.5),f,.10,.2,.3); put(sfx,slide(300,700,.5,6),f+.1,.12); [put(sfx,tone((196,233,165)[i],.6,2,.03,(1,.5,.3)),f+.3+i*.16,.10,-.5+i*.5,.3) for i in range(3)]
put(sfx,bed(2.2,50,300,0,0),a0(3)-.1,.45); put(sfx,slide(520,150,1.7,0),a0(3)-.05,.09); pads(a0(3)-.1,a1(3)+1.2,sp,3,.34,.7); put(sfx,clink(1200,.4),K(3,'fifty')+.2,.12,.4,.5); put(sfx,clink(1000,.4),K(3,'fifty')+.55,.10,-.4,.5); T0=a1(3)+.2; hit(T0,1.1); put(sfx,shimmer(1.1,1047),T0,.2,0,.6)
# ---------- 1: a quiet lake ----------
swamp(CS[0]+.4,a0(6)-.2); waves(CS[0],4.5,.10); put(sfx,gull(),a0(4)+.4,.07,.5,.5); stampfx(K(4,'Peigneur')-.1,.5); P(K(4,'Louisiana')-.1,440)
P(K(4,'1980')-.1,520); bubbles(K(4,'In',2),a1(4),4,.12); q=K(4,'catch')-.1; put(sfx,slide(900,420,.45,0),q,.12); P(q+.3,300,.4)
P(K(5,'shallow')-.1,460); put(sfx,thud(80,.3),K(5,'shallow')+.15,.7); put(sfx,boing(260,.5),K(5,'swimming')-.1,.12); put(sfx,splash(.4),K(5,'swimming')-.1,.2)
q=K(6,'underneath')-.2; put(sfx,slide(420,120,2.0,0),q,.10); put(sfx,bed(2.4,50,280,0,0),q,.5); pads(a0(6)-.1,a1(6)+.2,sp,3,.3,.6); P(K(6,'mountain')-.2,380,.4); put(sfx,shimmer(.8,1319),K(6,'salt')-.1,.10,.2,.5); stampfx(K(6,'mine')-.2,.7)
ck=[(45,57,60,64,69),(43,55,59,62,67),(41,53,57,60,65),(40,52,56,59,64)]
bright(a0(7)-.1,K(7,'deepest')-.35,116,.2); put(sfx,engine(5.2,60,88),a0(7)-.05,.16); [put(sfx,clink(1500+rng.integers(0,500),.25),a0(7)+.4+i*.62,.07,rng.uniform(-.6,.6),.3) for i in range(8)]; P(K(7,'1919')-.1,520)
q=K(7,'deepest')-.2; r=K(7,'fifty')+.2; put(sfx,hum(70,r-q),q,.14); put(sfx,ratchet(int((r-q)/.09),.09),q,.22); put(sfx,slide(620,150,r-q,0),q,.07); put(sfx,thud(52,.6),r,.9,0,.4); pads(q-.1,a1(7)+.3,sp,3,.26)
P(K(8,'lake')-.1,560); put(sfx,splash(.3),K(8,'lake'),.14); P(K(8,'giant')-.1,320,.4); put(sfx,slide(300,340,1.6,3),K(8,'empty'),.07); riff(a0(8)-.1,a1(8)+.3,ck,100,{0:0,1:2,2:0,3:2},lambda m:pluck(m,.5,.6),.24,0,.2,4)
q=K(9,'somebody')-.15; put(sfx,bed(1.1,40,220,5,.7),q-.1,.7); [put(sfx,thud(50,.4),q+i*.3,.8) for i in range(4)]; hit(K(9,'oil')-.1,.9,31); P(K(9,'oil'),300,.4)
# ---------- 2: the stuck drill ----------
groove(CS[1]+.4,K(10,'The',2)-.2,1,.8,0,.85); q=K(10,'started')-.2; put(sfx,engine(3.,80,130),q,.24); put(sfx,bed(3.,300,1800,17,.7),q,.12); stampfx(K(10,'Texaco')-.05,.6)
P(K(10,'The',2),280,.4); q=K(10,'pizza')-.15; put(sfx,slide(900,260,.3,0),q,.13); put(sfx,thud(70,.4),q+.3,1.); OK(q+.5,.24); riff(K(10,'The',2)-.1,a1(10)+.3,hc,116,ar,lambda m:marim(m),.2,.2,.2,4)
pads(a0(11)-.1,a0(12)-.1,sp,3.2,.3); [put(sfx,tone(4200,.07,40,.004),a0(11)+i*.31+rng.uniform(0,.05),.025,.6 if i%2 else -.6) for i in range(18)]; q=K(11,'stuck')-.1; put(sfx,screech(.45),q-.1,.09,0,.3); stampfx(q+.05,1.); [put(sfx,growl(.35,80),q+.5+i*.55,.14) for i in range(4)]; P(K(11,'More'),360,.4)
q=K(12,'popping')-.15; [ (put(sfx,pop(330+i*70),q+d,.75,(-.3,.4,-.5,.2)[i],.3),put(sfx,thud(90,.2),q+d,.6)) for i,d in enumerate((0,.35,.7,1.))]; q=K(12,'lean')-.3; put(sfx,slide(180,120,1.2,11),q,.2,0,.3); put(sfx,bed(1.1,900,2600,0,0),q+.2,.06,.3); tense(a0(12)-.1,a1(12)+.3)
P(K(13,'smart')-.1,520); OK(K(13,'smart'),.16); q=K(13,'They',1)-.1; [put(sfx,step(),q+i*.105,.3,-.1-i*.06) for i in range(13)]; riff(q-.1,a1(13)+.4,hc,150,{0:0,.5:2,1:3,1.5:2},lambda m:pluck(m,.3,.8),.24,0,.1,2)
q=K(14,'fell')-.15; put(sfx,screech(.8),q-.05,.08,.2,.4); put(sfx,slide(700,140,.8,4),q,.16); put(sfx,thud(38,1.4),q+.78,1.3,0,.5); put(sfx,splash(.9),q+.78,.7); put(sfx,crash(.9),q+.8,.18); P(K(14,'tall')-.9,560); put(sfx,slide(300,900,.3,0),K(14,'tall')-.9,.10); P(K(14,'three')-.2,760,.4); pads(q+.9,a1(14)+.3,sp,3,.26)
bubbles(a0(15)-.1,a1(15)+.8,9,.24); put(sfx,slide(420,80,1.5,3),a0(15)-.1,.16); put(sfx,flush(1.4),a0(15)-.1,.3)
wind(a0(16)-.2,a1(16)+1.6,.14); [put(sfx,bub(420),a0(16)+.1+i*.8,.2,.3,.4) for i in range(2)]; put(mus,bass(33,2.),a0(16)-.1,.5); T0=a1(16)+.25; hit(T0,1.1,31)
# ---------- 3: the river ----------
riff(CS[2]+.4,K(17,'three')-.2,ck,104,{0:0,.5:2,1:3,1.5:2,2:1,2.5:2,3:4},lambda m:marim(m),.2,.1,.3,4); lows(CS[2]+.4,K(17,'three')-.2,[33,31,29,28],2.3,.34); [put(sfx,clink(1400+(i%3)*160,.25),CS[2]+1.1+i*.5,.07,rng.uniform(-.6,.6),.4) for i in range(6)]
bright(K(17,'three')-.15,a1(17)+.2,126,.2); [P(K(17,'three')-.15+i*.14,480+i*90,.36,-.4+i*.4) for i in range(3)]; stampfx(K(17,'interesting')+.02,.8); put(sfx,happy(880),K(17,'interesting')+.1,.10)
pads(a0(18)-.1,a1(18)+.5,sp,3,.26); q=K(18,'banging')-.1; [(put(sfx,bell(170+i*18,.7,6),q+i*.42,.6,.3,.5),put(sfx,thud(74,.4),q+i*.42,.9,.3,.3)) for i in range(3)]; [put(sfx,tick(i%2),a0(18)+i*.5,.22) for i in range(8)]
put(sfx,bed(a1(19)-a0(19)+.6,90,900,3,.4),a0(19)-.15,.42); tense(a0(19)-.1,a1(19)+.3,1.1); [put(sfx,bell(150+(i%4)*24,.4,9),a0(19)+.2+i*.52,.30,.5-(i%3)*.4,.3) for i in range(9)]
P(K(20,'four')-.1,440); q=K(20,'river')-.55; [put(sfx,tick(i%2),a0(20)+i*.4,.25) for i in range(int((q-a0(20))/.4))]; put(sfx,ratchet(5,.05),q,.35); put(sfx,buzz(.5),q+.22,.2); put(sfx,slide(420,200,.6,5),q+.3,.1)
drum(a0(21)-.1,K(21,'Everybody')-.2,132,(0,1,2,3),(),(.5,1.5,2.5,3.5),4,.7); lows(a0(21)-.1,K(21,'Everybody')-.2,[33,33,34,34],.91,.4)
for i in range(3): q=K(21,'three')-.15+i*.42; put(sfx,thud(66,.25),q,.8); put(sfx,tick(1),q,.6); put(sfx,hum(120,.2),q,.2); put(sfx,tick(0),q+.2,.5)
E0=K(21,'Everybody')-.15; e=a1(21)+.5; al=np.concatenate([tone(740,.22,1,.01,(1,.4)),tone(560,.22,1,.01,(1,.4))]); [put(sfx,al,E0+i*.46,.14,0,.3) for i in range(int((e-E0)/.46))]; [put(sfx,step(),E0+i*.08,.18,rng.uniform(-.7,.7)) for i in range(int((e-E0)/.08))]; put(sfx,cheer(1.2),E0,.08)
# ---------- 4: the lift ----------
riff(CS[3]+.4,K(22,'So')-.2,hc,96,{0:4,1:3,2:2,3:3},musicbox,.12,.2,.5,4); q=CS[3]+1.3; [put(sfx,ghosty(.34,m),q+i*.4,.05,.5,.3) for i,m in enumerate((520,620,580,700,620,520))]
pads(K(22,'So')-.1,a0(23),sp,3,.3); q=K(22,'drove')-.25; put(sfx,engine(2.6,70,150),q,.4,0,.2); put(sfx,screech(.25),q,.06); P(K(22,'Randy')-.1,480); lows(K(22,'So')-.1,a0(23)-.2,[33,33,29,28],1.2,.4)
q=K(23,'four')-.1; [put(sfx,pop(700+i*50),a0(23)+.1+i*.09,.16,-.5+i*.33) for i in range(4)]; put(sfx,tick(1),q+.33,.6); hit(q+.35,.6,36); OK(q+.4,.2); q=K(23,'brought')-.25; put(sfx,engine(1.5,130,80),q,.36); [put(sfx,cheer(.5),q+.1+i*.4,.05) for i in range(3)]; bright(q,a1(23)+.3,130,.2)
tense(a0(24)-.1,a0(25)-.15); P(K(24,'wait')-.1,440); q=K(24,'muddy')-.35; put(sfx,bed(a1(24)-q+.4,120,900,2,.5),q,.3); bubbles(q,a1(24)+.3,5,.16); [put(sfx,tick(i%2),a0(24)+i*.55,.24) for i in range(9)]
for i,(w,n) in enumerate((('Up',0),('down',0),('up',1),('down',1))): q=K(25,w,n)-.15; put(sfx,hum(90+(i%2==0)*30,.45),q,.22); put(sfx,slide(*((220,640) if i%2==0 else (640,220)),.45,0),q,.13); put(sfx,ratchet(5,.08),q,.3); put(sfx,ding(),q+.4,.13,0,.3)
pads(a0(26)-.1,K(26,'stepped')-.3,sp,2,.26); q=K(26,'stepped')-.3; put(sfx,ratchet(6,.07),q,.4); put(sfx,shimmer(1.2,1047),q+.3,.26,0,.6); bright(q+.2,a1(27)+.3,120,.23)
[P(a0(27)+.1+i*.09,340+i*28,.2,-.6+i*.08) for i in range(14)]; q=K(27,'single')-.15; put(sfx,cheer(1.6),q,.35,0,.4); put(sfx,applause(1.6),q+.1,.12,0,.3); hit(q,.9,36)
# ---------- 5: the lake leaves ----------
swamp(CS[4]+.4,K(28,'odd')-.1,96,.2,0); waves(CS[4],3,.1); q=K(28,'odd')-.1; put(sfx,bed(a1(28)-q+.5,60,520,1.4,.6),q,.4); tense(q,a1(28)+.3); put(sfx,ghosty(1.2,240),K(28,'circle')-.1,.09,0,.4)
drum(a0(29)-.1,a1(30)+.2,148,(0,1,2,3),(.5,1.5,2.5,3.5),(),4,.7); riff(a0(29)-.1,a1(30)+.2,sp,148,{0:[0,2],.5:3,1:2,1.5:4},lambda m:pluck(m,.35,.9),.24,0,.1,2); putt(a0(29)-.1,.9,.5,16); put(sfx,ratchet(5,.06),K(29,'tied')-.1,.4); OK(K(29,'tied')+.15,.18); q=K(29,'ran')-.2; [put(sfx,step(),q+i*.075,.3,.1+i*.06) for i in range(9)]
q=K(30,'taking')-.3; put(sfx,bed(2.2,60,700,2,.5),a0(30)-.1,.5); put(sfx,slide(300,90,1.6,5),q,.16); gulp(q+1.55,.6)
put(sfx,bed(K(31,'A')-a0(31),50,600,1.6,.5),a0(31)-.15,.6); hit(K(31,'four')-.2,.9,29); tense(a0(31)-.1,a1(31)+.3,1.1); lows(a0(31)-.1,a1(31),[26,26,29,28],1.4,.4); gulp(K(31,'rig')+1.15,.55,-.2); gulp(K(31,'rig',1)+1.1,.55,.2); [gulp(K(31,'barges')+1.2+i*.16,.34,-.5+i*.2) for i in range(4)]
q=K(31,'A')-.1; put(sfx,bed(a1(31)-q+.4,40,260,9,.6),q,.8); put(sfx,squawk(.4,700),K(31,'garden')-.1,.10,.2,.3)
wind(a0(32)-.2,a0(33)-.1,.2); [put(sfx,lp(noise(int(.09*SR)),900)*np.hanning(int(.09*SR)),a0(32)+.9+i*.5,.3,-.5) for i in range(4)]; put(mus,bass(29,2.5),a0(32)-.1,.5); [put(sfx,cluck(280,.1),a1(32)+.2+i*.22,.13,.4) for i in range(3)]
swamp(a0(33)-.1,K(33,'turned')-.25,112,.24); q=K(33,'turned')-.2; put(sfx,screech(.5),q,.10,.1,.3); [put(sfx,tone((196,165)[i%2],.55,2,.03,(1,.5,.3)),q+.2+i*.3,.11,-.4+i*.8,.3) for i in range(2)]; riff(q+.3,K(33,'About')-.2,[c[::-1] for c in gc],112,bayou,lambda m:pluck(m,.5,.85),.22,.2,.2,4)
q=K(33,'About')-.05; [(put(sfx,thud(70+i*5,.25),q+.1+i*.06,.45,rng.uniform(-.6,.6)),put(sfx,splash(.12),q+.1+i*.06,.18)) for i in range(11)]; put(sfx,slide(240,150,1.6,3),q+1.0,.10); pads(q,a1(33)+.2,sp,3,.24)
put(sfx,bed(a1(34)-a0(34)+.6,300,3600,.8,.25),a0(34)-.15,.34); put(sfx,bed(a1(34)-a0(34)+.6,50,260,1,.3),a0(34)-.15,.6); bright(a0(34)-.1,a1(34)+.3,104,.18,0); P(K(34,'two')-.3,420,.4); put(sfx,squawk(.35,1000),K(34,'edge')-.1,.08,-.2,.3)
waves(a0(35)-.1,4,.1); q=K(35,'popped')-.35; [(put(sfx,pop(260+i*60),q+d,.8,(-.5,.4,0,.6,-.7)[i],.3),put(sfx,splash(.4),q+d,.4,(-.5,.4,0,.6,-.7)[i])) for i,d in enumerate((0,.2,.38,.55,.7))]; bubbles(q-.7,q,9,.2); bright(a0(35)-.1,a1(35)+.4,120,.2)
swamp(a0(36)-.1,a1(36)+.4,92,.2,0); waves(a0(36)-.1,7,.1); P(K(36,'salty')-.1,480,.4); P(K(36,'deeper')-.1,300,.4); q=K(36,'brick')-.3; put(sfx,slide(180,420,.6,0),q,.12); put(sfx,splash(.5),q,.3)
# ---------- 6: the detective ----------
noir(CS[5]+.4,a0(39)-.1,1.); stampfx(K(37,'who')-.02,.7); put(sfx,thud(90,.3),a0(37)+.05,.5)
q=K(38,'drill')-.7; [P(q+i*.08,380+i*60,.3,-.5+i*.2) for i in range(3)]; put(sfx,chirp([500,420,380],.09),q+.3,.12,.4); q=K(38,'straight')-.2; put(sfx,engine(.8,90,170),q,.4); put(sfx,crash(.9),q+.7,.3); put(sfx,thud(48,.8),q+.7,1.1,0,.4)
noir(a0(39)-.05,a1(40)+.2,.9); put(sfx,paper(.4),a0(39),.4); X(K(39,'just')-.05,.4); put(sfx,slide(400,700,.5,0),K(39,'just')+.25,.08)
q=K(40,'squashing')-.3; put(sfx,growl(1.8,62),q,.34); put(sfx,slide(300,150,2.2,9),q,.10); put(sfx,bed(2.2,40,200,6,.6),q,.6); put(sfx,slide(520,300,2.6,0),K(40,'ground'),.08); P(K(40,'centimeters')-.4,400,.4); P(K(40,'another')-.1,300,.4)
[hit(K(41,w)-.12,.5+.15*i,33-i*2) for i,w in enumerate(('drill','mine','both'))]; put(sfx,ratchet(4,.06),K(41,'both')+.1,.35); pads(a0(41)-.1,a1(41)+.2,sp,2.2,.26)
put(sfx,bed(a1(42)-a0(42)+.4,60,420,.5,.4),a0(42)-.1,.4); bubbles(a0(42),a1(42),5,.18); noir(a0(42)-.05,a1(42)+.2,.7,-2,.6); P(K(42,'crime')-.2,460); put(sfx,slide(420,130,2.6,2),K(42,'Even'),.10,.3); put(sfx,thud(58,.5),K(42,'hole')+.1,.5,.3)
[(put(sfx,paper(.12),a0(43)+i*.12,.4),P(a0(43)+i*.12,360+i*36,.2)) for i in range(9)]; put(sfx,ratchet(6,.05),K(43,'answer'),.2); q=K(43,'not')-.15; stampfx(q,1.2); hit(q,.8,28)
riff(a0(44)-.1,a1(44)+.3,hc,120,ar,lambda m:marim(m),.22,.2,.2,4); drum(a0(44)-.1,a1(44)+.3,120,(0,2),(1,3),(.5,1.5,2.5,3.5),4,.6); q=K(44,'thirty-two')-.25; put(sfx,ding(),q,.3,0,.4); [put(sfx,clink(1700+rng.integers(0,900),.3),q+.08+i*.07,.12,rng.uniform(-.6,.6),.3) for i in range(12)]; [put(sfx,bub(600+i*20),a0(44)+.3+i*.55,.12,rng.uniform(-.6,.6)) for i in range(11)]; P(K(44,'settle')-.1,440)
# ---------- 7: the boring meeting ----------
pads(CS[6]+.2,K(46,'fell')-.3,hc,3,.3,.6); riff(CS[6]+.4,K(46,'fell')-.3,hc,88,{0:4,1:3,2:2,3:3},musicbox,.12,.2,.5,4); P(K(45,'best')-.12,640,.4)
q=K(46,'fell')-.1; put(sfx,slide(900,160,.32,0),q-.28,.14); put(sfx,splash(.7),q+.03,.6); put(sfx,thud(42,1.),q+.05,1.1,0,.4); q=K(46,'nobody')-.15; put(sfx,slide(200,900,.4,0),q,.12); bright(q,a1(46)+.3,126,.22); put(sfx,cheer(1.4),q+.1,.28,0,.4)
q=K(47,'Some')-.1; [put(sfx,clink(2100,.16),a0(47)-.1+i*.12,.10,(-.3,.3)[i%2]) for i in range(int((q-a0(47)+.1)/.12))]; put(sfx,clink(1500,.8),q,.3); P(q+.1,420,.4)
meetm=lambda t0,t1: riff(t0,t1,[(36,48,52,55,60),(31,43,47,50,55)],72,{0:0,1:[2,3],2:0,3:[2,3]},lambda m:reed(m,.4),.16,0,.1,4)
meetm(a0(48)-.1,a1(49)+.3); P(a0(48)+.05,520); put(sfx,paper(.25),a0(48),.3); [put(sfx,tone(150*(1+.1*np.sin(i*2.1)),.11,8,.01,(1,.6,.4,.3)),K(48,'And')+i*.15,.09,.4) for i in range(16)]; put(sfx,slide(500,760,1.,0),K(48,'plan')-.5,.06); stampfx(K(48,'Again')-.05,1.)
[put(sfx,tick(i%2),a0(48)+i*.6,.26) for i in range(14)]; [put(sfx,bp(noise(int(.9*SR)),90,420)*np.hanning(int(.9*SR)),a0(49)+.1+i*1.3,.45,-.5,.2) for i in range(2)]; q=K(49,'exciting')-.05; put(sfx,squawk(.2,520),q,.22,.3); put(sfx,squawk(.16,480),q+.2,.18,.3)
pads(a0(50)-.1,K(50,'three')-.2,sp,2,.26)
for i in range(3): q=K(50,'three')-.2+i*.36; put(sfx,thud(66,.25),q,.8); put(sfx,tick(1),q,.6); put(sfx,hum(120,.17),q,.2); put(sfx,tick(0),q+.17,.5)
q=K(50,'everybody')-.15; e=a1(50)+.35; bright(q,e,144,.24); drum(q,e,144,(0,1,2,3),(1,3),(.5,1.5,2.5,3.5),4,.8); [put(sfx,step(),q+i*.085,.2,rng.uniform(-.6,.6)) for i in range(int((e-q)/.085))]; hit(K(50,'exactly')-.1,.8,36)
meetm(a0(51)-.1,a1(51)+.3); put(sfx,slide(330,190,.8,3),K(51,'boring')-.1,.16); P(K(51,'one')-.1,440); stampfx(K(51,'one')-.05,.4)
[put(sfx,bub(760),a0(52)+.1+i*.42,.24,0,.3) for i in range(6)]; q=K(52,'lake')-.22; put(sfx,slide(1200,300,.3,0),q-.24,.14); put(sfx,splash(.8),q+.05,.8); put(sfx,thud(46,.9),q+.05,1.,0,.4); [put(sfx,cluck(320,.1),q+.55+i*.2,.14,.1) for i in range(3)]
# ---------- next story: a march along a hedge ----------
D0=a0(53)-.15; s=K(53,'guard')-.3; te=a1(53)+.3; mc=[(43,55,59,62,67),(38,54,57,62,66),(43,55,59,62,67),(48,55,60,64,67)]
riff(D0,te,mc,112,{0:[2,4],1:3,1.5:3,2:[2,4],3:3},lambda m:reed(m,.26),.15,.1,.2,4); drum(D0,te,112,(0,2),(1,3),(1.5,3.5,3.75),4,.6); [(put(sfx,clink(2300,.12),a0(53)+.1+i*.26,.16,.2),put(sfx,paper(.1),a0(53)+.14+i*.26,.25,.2)) for i in range(int((K(53,'It')-a0(53))/.26))]; P(K(53,'more')-.1,380,.4); put(sfx,slide(300,620,1.2,0),K(53,'more')-.1,.08); put(sfx,thud(60,.5),K(53,'salt')-.12,.9); P(K(53,'salt')-.1,420)
W(te,.4); put(sfx,thud(60,.6),te+.1,.7); riff(te+.05,END-1.,mc,112,{0:[0,2],1:3,1.5:4,2:[1,3],3:2},lambda m:pluck(m,.6,.7),.22,0,.3,4); drum(te+.05,END-1.,112,(0,2),(1,3),(),4,.5)
for m in (38,50,57,62,66,69): put(mus,pluck(m,1.6,.6),END-.95,.3,0,.5)
mixdown(.39,.5)
