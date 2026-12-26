# The Tiny Mistake That Destroyed a Spacecraft: every cue read from the word timings
import json
VOM=json.load(open('audio/lines.json')); SH=json.load(open('audio/shots.json')); END=SH[-1][1]
exec(open('../../skills/stick-figure/engine/wide/sound.py').read())
WD=json.load(open('audio/words_new.json')); LW={}
for w in WD: LW.setdefault(w['line'],[]).append(w['s'])
at=lambda l,i: LW[l][i]; a0=lambda l: VOM['lines'][l][1]; a1=lambda l: VOM['lines'][l][2]; CH=lambda l: a1(l-1)+.55
CS=[CH(l) for l in (9,15,22,30,37,44,50)]
P=lambda t,f=520,g=.32,pan=0.: put(sfx,pop(f),t,g,pan,.1)
W=lambda t,g=.36: put(sfx,whoosh(.42,220,3200,.5),t-.2,g)
X=lambda t,g=.3: (put(sfx,whoosh(.12,900,5000,.6),t,g),put(sfx,tick(0),t+.1,g))
OK=lambda t,g=.2: put(sfx,ding(),t,g,0,.3)
JET=lambda t,d,g=.3: put(sfx,bed(d,700,5200,0,0)*np.exp(-T(int(d*SR))*(2.2/d)),t,g)          # thruster puff
BEEP=lambda t0,t1,s=.55,f=1300,g=.15: [put(sfx,blip(f,.09),t0+k*s,g,0,.45) for k in range(int((t1-t0)/s))]
TK=lambda t0,t1,s=.5,g=.3: [put(sfx,tick(k%2),t0+k*s,g) for k in range(int((t1-t0)/s))]
def hit(t,g=1.,root=33):
    put(sfx,thud(44,1.1),t,g,0,.6)
    for m in (root,root+12,root+24,root+27,root+31,root+36): put(mus,pluck(m,2.,.5),t,.32*g,0,.6)
for s,e,tr in SH[1:]:
    if tr=='whip': W(s)
    if tr=='wave': put(sfx,whoosh(.9,180,2600,.45),s-.15,.5,0,.3); put(sfx,thud(46,.8),s+.1,.5,0,.4)
for c in CS: put(sfx,paper(.3),c+.17,.45); put(sfx,thud(80,.3),c+.3,.5); put(sfx,whoosh(.3,500,3000,.5),c+1.2,.2)
# ---------- opening: a beep that stops ----------
sp=[(33,45,52,57,60),(29,41,48,57,60),(26,38,50,57,62),(28,40,52,56,62)]
noir(.05,a0(1)-.2,1.05); put(sfx,shimmer(.8,880),.02,.2,0,.5); put(sfx,thud(44,1.1),.02,.8,0,.5); put(sfx,screech(.35),.15,.05,.3,.3); hit(at(0,6)-.03,.8); stampfx(at(0,11),1.); OK(at(0,11)+.12,.22)
pads(a0(1)-.1,a0(2),sp,3.4,.32,.7); lows(a0(1)-.1,a0(2),[33,29,26,28],3.4,.32); P(at(1,0),420,.4)
BEEP(a0(1),at(1,15)); X(at(1,15)); put(sfx,slide(620,240,.45,5),at(1,15),.12); BEEP(at(1,17),a0(2)); OK(at(1,17),.14); P(at(1,24)-.1,560)
t=a0(2)+.25; put(sfx,tone(1300,1.5,.4,.01),t,.13,0,.3); put(sfx,thud(40,1.2),t,.9,0,.6)          # flat line
hit(a0(3)+.05,.9); [put(sfx,tick(1),a0(3)+.1+k*.05,.2) for k in range(9)]
TK(a0(4)-.1,a0(5)-.25,.5,.42); pads(a0(4)-.2,a0(5)-.1,[(33,45,52,58)],7,.26,.6); [P(at(4,k)-.1,480+90*i,.4) for i,k in enumerate((10,12,13))]; [put(sfx,clink(1500+60*i,.2),at(4,12)+i*.12,.10,-.3+i*.1) for i in range(6)]; put(sfx,thud(60,.5),at(4,13),.6)
wind(a0(5)-.1,a0(6)-.2,.18); put(sfx,sonar(),a0(5)+.1,.12,0,.9); put(sfx,sonar(),a0(5)+1.4,.06,0,.9)
noir(a0(6)-.15,at(7,3)-.1,1.); put(sfx,crash(.8),at(6,3)-.05,.22); put(sfx,ghosty(.6,420),at(6,7)-.05,.14); put(sfx,whoosh(.6,150,2400,.7),at(6,9)-.2,.35); [X(at(6,k)+.2) for k in (3,7,9)]
P(a0(7)-.3,300,.5); put(sfx,boing(210,.5),a0(7)-.25,.13); OK(at(7,3)-.02,.3); stampfx(at(7,3),.8)
pads(a0(8)-.3,a1(8),[(33,45,52,57,59)],3.4,.3,.7); P(at(8,2)-.1,240,.45); T0=a1(8)+.12; hit(T0,1.1); put(sfx,shimmer(1.1,1047),T0,.24,0,.6)
# ---------- 1: bright and hopeful ----------
hc=[(48,60,64,67,72),(43,59,62,67,71),(45,60,64,69,72),(41,57,60,65,69)]; ar={0:[0,2],.5:3,1:4,1.5:3,2:2,2.5:4,3:3,3.5:1}
def bright(t0,t1,bpm=112,g=.2,dr=1,o=0): riff(t0,t1,hc,bpm,ar,lambda m:marim(m),g,.15,.25,4,o); lows(t0,t1,[36,31,33,29],240/bpm,.34); dr and drum(t0,t1,bpm,(0,2),(1,3),(.5,1.5,2.5,3.5),4,.6)
bright(CS[0]+.4,a0(10)-.2); put(sfx,happy(880),at(9,0)+.2,.13); P(at(9,2)-.1,460)
l=at(9,6); put(sfx,bed(2.2,60,900,0,0),l-.1,.55); put(sfx,thud(38,1.6),l,.9,0,.3); put(sfx,whoosh(1.9,120,2400,.8),l+.2,.35); P(at(9,7)-.1,520)
[P(q,500+i*70) for i,q in enumerate((at(9,17)-.1,at(9,17)+.25,at(9,20)-.1))]; put(sfx,bell(1319,.8),at(9,11)-.1,.13,0,.4)
riff(a0(10)-.1,at(10,6)-.2,hc,96,{0:4,1:3,2:2,3:3},musicbox,.12,.2,.5,4); pads(a0(10)-.1,at(10,6)-.1,hc,2.5,.24); [P(a0(10)+.1+i*.21,380+i*34,.22) for i in range(9)]
bright(at(10,6)-.1,a1(10)+.3,132,.22); put(sfx,slide(300,520,.4,0),at(10,12)-.1,.12); put(sfx,ratchet(6,.09),at(10,18)-.1,.3); q=at(10,22)-.1; put(sfx,whoosh(1.7,300,2600,.4),q,.3); [put(sfx,paper(.1),q+i*(a1(10)+.3-q)/9.5,.24) for i in range(9)]
pads(a0(11)-.1,a1(13)+.2,sp,3.6,.28); lows(a0(11)-.1,a1(13),[33,29,26,28],3.6,.3); riff(a0(11)-.1,a0(12)-.2,sp,104,{0:2,1:4,2:3,3:4},musicbox,.10,.2,.5,4)
[P(a0(11)+i*.14,480+i*60,.26) for i in range(5)]; put(sfx,slide(700,1500,2.2,3),at(11,8),.08,.5,.5); P(at(11,9)-.1,360,.4); put(sfx,gull(700,.5),at(11,13),.08,.6,.6)
P(at(12,1)-.1,300,.45); h=at(12,7); put(sfx,thud(42,1.2),h,1.,0,.5); put(sfx,bed(a1(12)-h+.3,250,2600,9,.4),h,.32); put(sfx,crash(.6),at(12,12),.16)
P(at(13,5)-.1,620); put(sfx,slide(900,220,.6,0),at(13,12),.12); put(sfx,buzz(.5),at(13,18)-.1,.18); hit(at(14,3)-.08,1.1); stampfx(at(14,3)-.08,.9)
# ---------- 2: sly groove, tiny puffs ----------
groove(CS[1]+.4,a0(18)-.15,1,.8,0,.8)
put(sfx,boing(200,.5),at(15,8),.13); put(sfx,paper(.4),at(15,11),.24); P(at(15,13),520); X(at(15,13)+.1,.18); P(at(15,18)-.1,420); put(sfx,chirp([1900,2300,2100],.07),at(15,18)+.1,.10,.5,.3); put(sfx,flaps(1.3,9),at(15,20)-.1,.16,.4)
put(sfx,bed(at(16,14)-at(16,1),500,2200,.5,.6),at(16,1),.09); put(sfx,shimmer(.8,1047),at(16,1),.09,-.4,.4); put(sfx,slide(520,330,2.4,4),at(16,14),.08); P(at(16,7)-.05,460)
w0=a0(17); put(sfx,hum(140,at(17,9)-w0),w0,.09); put(sfx,slide(180,760,at(17,14)-at(17,9),18),at(17,9),.13); put(sfx,buzz(.5),at(17,9)+.1,.10); JET(at(17,15),.9,.42); JET(at(17,15)+.05,.8,.3); put(sfx,slide(700,200,.9,8),at(17,17),.10); P(at(17,15)-.1,500)
pads(a0(18)-.1,a1(18)+.2,hc,2.6,.26); JET(at(18,1)-.05,.8,.34); JET(at(18,9),.7,.34); put(sfx,slide(420,300,1.4,2),at(18,9)+.1,.08); P(at(18,13),420)
groove(a0(19)-.1,a1(19)+.1,1,.9,0,.8); P(at(19,6)-.1,500); [put(sfx,pop(340+i*45),at(19,9)-.1+i*.07,.3,-.5+i*.07) for i in range(14)]; stampfx(at(19,11),.85)
for i,k in enumerate((0,2,4)): JET(at(20,k)-.05,.5,.36); hit(at(20,k)-.03,.5,33-i*2)
riff(at(20,6)-.2,a0(21)-.2,sp,140,{0:2,.5:3,1:4,1.5:3},musicbox,.11,.2,.4,2); [JET(at(20,6)-.1+i*.13,.12,.18) for i in range(9)]; lows(at(20,6)-.2,a0(21)-.2,[26],1.8,.35)
groove(a0(21)-.1,a1(21)+.2,1,.7,0,.75); [put(sfx,tick(i%2),a0(21)+i*.105,.26) for i in range(25)]; P(at(21,11)-.3,300,.45); put(sfx,slide(300,420,.4,6),at(21,11)-.2,.10)
# ---------- 3: two rooms, two instruments ----------
C3=CS[2]; ck=[(43,55,59,62,67),(48,55,60,64,67),(38,54,57,62,66),(43,55,59,62,67)]
riff(C3+.3,a0(24)-.2,ck,108,{0:0,.5:2,1:[3,4],1.5:2,2:1,2.5:2,3:[3,4]},lambda m:pluck(m,.5,.8),.22,-.2,.2,4); drum(C3+.3,a0(24)-.2,108,(0,2),(1,3),(.5,1.5),4,.55)
P(at(22,6)-.1,460); JET(at(22,11),.5,.2); put(sfx,chirp([700,900,1200,1000],.06),at(22,12),.09,.3); put(sfx,whoosh(1.7,250,2200,.5),at(23,2)-.1,.34); put(sfx,paper(.25),at(23,2)+1.6,.35,.4); P(at(23,9)-.5,520); put(sfx,slide(500,900,1.6,0),at(23,10),.06)
hit(a0(24)-.1,.7,38); P(at(24,5)-.1,700,.5)
put(sfx,thud(48,.9),at(25,4)-.1,1.,0,.3); put(sfx,clink(420,.4),at(25,4)-.1,.22); TK(at(25,8),at(25,8)+1.1,.27,.3); lows(a0(25)-.1,a1(25)+.2,[31,31,26,31],1.1,.4); riff(a0(25)-.1,a1(25)+.2,ck,108,{0:0,1:[3,4],2:1,3:[3,4]},lambda m:pluck(m,.5,.7),.2,-.2,.2,4)
P(at(26,5)-.1,720,.45); put(sfx,bub(420),at(26,5),.25); riff(a0(26)-.1,a1(26)+.2,hc,116,ar,lambda m:marim(m),.2,.2,.2,4); drum(a0(26)-.1,a1(26)+.2,116,(0,2),(1,3),(.5,1.5,2.5,3.5),4,.5); put(sfx,thud(80,.3),at(26,9)-.1,.6); OK(at(26,9)+.35,.16)
P(a0(27),440); put(sfx,buzz(.4),at(27,2),.18); put(sfx,thud(60,.4),at(27,2),.6); n=at(27,9)-.2; [P(n+i*.38+.2,420+i*70,.36,.4) for i in range(5)]; put(sfx,slide(200,300,1.7,0),n,.07); OK(n+2,.22); pads(a0(27)-.1,a1(27),[(43,55,59,62)],5,.22)
lows(a0(28)-.1,a1(28),[33,33,29,28],1.4,.45); pads(a0(28)-.1,a1(28)+.1,sp,2.7,.26); s0=SH[[i for i,s in enumerate(SH) if abs(s[0]-(a0(28)-.18))<.05][0]][0]
for k in range(6):
    q=np.ceil(s0*1.1)/1.1+k/1.1
    if q<a1(28): JET(q,.35,.16); put(sfx,thud(52,.4),q,.45,.4); JET(q,.7,.4)
P(at(28,5)+.2,260,.5)
noir(a0(29)-.1,a1(29)+.2,.9); OK(at(29,3),.22); P(at(29,4)-.1,440); X(at(29,7)); put(sfx,buzz(.35),at(29,7)+.05,.14); put(sfx,chirp([600,800],.08),at(29,8),.12); put(sfx,ding(),at(29,11),.14,0,.4)
# ---------- 4: uneasy office ----------
mk=[(45,57,60,64,69),(41,57,60,65,69),(43,55,59,62,67),(40,56,59,64,68)]; mp={0:0,.5:2,1:3,1.5:2,2:4,2.5:3,3:2,3.5:1}
def office(t0,t1,bpm=112,g=.22,d=.6): riff(t0,t1,mk,bpm,mp,marim,g,.1,.2,4); d and drum(t0,t1,bpm,(0,2.5),(1,3),(.5,1.5,2.5,3.5),4,d)
office(CS[3]+.4,a1(30)+.2); P(at(30,4)-.1,360,.4); put(sfx,ding(),at(31,0),.2,0,.3); pads(a0(31)-.1,a1(31)+.3,[(45,57,60,63)],3,.28)
office(a0(32)-.1,a0(34)-.3,120); [put(sfx,buzz(.12),at(32,5)-.3+i*.16,.16) for i in range(7)]; [P(at(32,2)-.1+i*.3,420+i*60,.26,.4) for i in range(4)]; [put(sfx,blip(1100+(i%3)*200,.08),at(32,19)+i*.33,.12,-.5+i*.1) for i in range(10)]; stampfx(at(32,28),.85)
P(a0(33),480); OK(at(33,5),.2); [put(sfx,tick(i%2),at(33,9)+i*.12,.2) for i in range(16)]; put(sfx,slide(300,520,.35,5),at(33,13),.16); P(at(33,13),240,.5)
pads(a0(34)-.2,a0(35)-.3,sp,3.6,.3,.7); [put(sfx,sonar(),a0(34)+k*1.45,.15,0,.7) for k in range(5)]; put(sfx,slide(700,480,1.4,3),at(34,5),.06); P(at(34,17)-.1,360,.4); lows(at(34,17),a1(34)+.2,[28],2.4,.5)
office(a0(35)-.1,at(35,8)-.25,126); [P(a0(35)+i*.3,400+i*90,.3) for i in range(3)]; [put(sfx,whoosh(.3,500,3000,.5),at(35,4)+i*.27,.18,-.5+i*.2) for i in range(6)]
wind(at(35,8)-.1,a1(35)+.3,.13); [put(sfx,tick(0),at(35,8)+.4+i*1.1,.14,.4,.6) for i in range(6)]; pads(at(35,8)-.1,a1(35)+.3,[(33,45,52,58)],7.5,.24,.7); P(at(35,19)-.1,300,.45); put(sfx,thud(52,.7),at(35,25),.8,0,.4)
[P(a0(36)+.1+i*.09,360+(i*97)%240,.2,-.6+i*.2) for i in range(7)]; hit(at(36,5)-.12,.8); put(sfx,shimmer(.8,784),at(36,5)-.1,.13,0,.5)
# ---------- 5: the clock ----------
def tense(t0,t1,bpm=92,g=1.,sh=0): 
    b=60/bpm; i=0
    while t0+i*b<t1-.05: put(mus,bass(33+sh+(0,0,3,0,0,0,-1,-1)[i%8],b*.8),t0+i*b,.5*g); put(sfx,tick(i%2),t0+i*b,.34*g); put(mus,pluck((57,60,64,63)[i%4]+sh,.5,.6),t0+i*b+b/2,.16*g,.3,.4); i+=1
tense(CS[4]+.4,a0(41)-.3); pads(CS[4],a0(41)-.2,sp,4,.24,.6); P(at(37,1)-.1,440); P(at(37,11)-.4,620)
put(sfx,slide(700,380,.7,3),at(38,6)-.1,.2); put(sfx,thud(54,.5),at(38,6)+.55,.6); put(sfx,slide(420,320,.55,3),at(38,11),.18); put(sfx,thud(50,.5),at(38,11)+.5,.6)
OK(at(39,3),.14); [put(sfx,bp(noise(int(.35*SR)),400,1800)*np.hanning(int(.35*SR)),at(39,3)+.1+i*.05,.14,-.5+i*.5) for i in range(3)]
put(sfx,bell(523,1.4),a0(40),.3,0,.6); put(sfx,slide(520,150,.45,0),at(40,6)-.1,.26); hit(at(40,6)+.35,1.)
noir(a0(41)-.1,at(41,20)-.2,.95); put(sfx,paper(.3),a0(41)+.05,.4); put(sfx,whoosh(.35,400,3000,.5),at(41,7)-.1,.35); OK(at(41,7)+.25,.2); JET(at(41,10),1.2,.2); office(at(41,20)-.1,a1(41)+.2,104,.16,0)
tense(a0(42)-.1,a1(42)+.3,120,.9); [X(at(42,k)) or put(sfx,thud(64,.4),at(42,k),.6) for k in (4,9)]; X(at(42,15)-.2); put(sfx,thud(44,1.),at(42,15)-.1,.9,0,.4); put(sfx,bed(a1(42)-a0(42),4000,9000,0,0),a0(42),.05)
b0=at(43,1)-.15; h0=at(43,8)-.1; put(sfx,bed(h0-b0,60,1100,0,0),b0,.6); put(sfx,thud(40,1.2),b0,.9,0,.4); pads(a0(43)-.1,h0,[(28,40,52,59,62)],3.6,.42,.6); BEEP(a0(43),at(43,7)+.1,.4); put(sfx,tone(1300,1.1,.6,.01),at(43,7)+.25,.12); hit(h0,1.2,28)
# ---------- 6: the discovery ----------
pads(CS[5],at(44,4)-.15,[(33,45,52,57)],3,.26,.7); [put(sfx,paper(.09),at(44,0)-1.1+i*.27,.3) for i in range(6)]; [put(sfx,tone(3900,.05,30),at(44,0)+i*.31,.05,.6,.4) for i in range(5)]
P(at(44,4)-.1,300,.4); hit(at(44,6)-.05,.8); put(sfx,clink(420,.4),at(44,6)-.05,.2); hit(at(44,7)-.05,.8,36); put(sfx,bub(420),at(44,7),.25)
tense(a0(45)-.1,a1(46)+.3,132,.9); [put(sfx,blip(700+(i*370)%900,.04),a0(45)+i*.075,.08,rng.uniform(-.5,.5)) for i in range(int((a1(45)-a0(45))/.075))]; OK(at(45,11),.12); put(sfx,ratchet(14,.09),at(45,12)-.1,.3)
P(at(46,1),560); X(at(46,4)); put(sfx,thud(60,.5),at(46,4),.6); P(at(46,6),460); X(at(46,9)-.05); put(sfx,thud(56,.5),at(46,9),.7)
t=a0(47)-.1; hit(t+.05,1.35,28); put(sfx,crash(1.),t,.2); put(sfx,thud(34,1.8),t,1.2,0,.7)
s=a0(48)-.18; put(sfx,bed(a1(48)-s+.4,150,2400,5,.45),s,.5); put(sfx,bed(a1(48)-s+.4,60,240,2,.3),s,.6); put(sfx,screech(.5),s+.2,.05,.2,.4); P(at(48,7)-.1,520,.45); lows(s,a1(48)+.3,[28,31,33],.9,.4)
put(sfx,crash(.9),at(49,3)-.3,.2); pads(a0(49)-.1,at(49,6)-.1,[(33,45,52,57)],3,.28); riff(at(49,6),a1(49)+.5,sp,72,{0:4,1:3,2:2,3:3},musicbox,.13,.2,.8,4); pads(at(49,6)-.1,a1(49)+1.3,sp,3.3,.32,.8); [put(sfx,sonar(),at(49,9)+k*1.6,.08,.5,.9) for k in range(4)]; P(at(49,23)-.15,300,.45)
# ---------- 7: from joke to lesson ----------
bright(CS[6]+.4,a0(51)-.25,126,.22); [put(sfx,cluck(520+(i%4)*60,.12),a0(50)+i*.19,.09,-.5 if i%2 else .5) for i in range(20)]; stampfx(at(50,10),.8); put(sfx,slide(500,220,.5,8),at(50,10)+.2,.12)
noir(a0(51)-.1,a1(52)+.3,.9); put(sfx,paper(.5),a0(51),.5); put(sfx,paper(.5),at(51,13)-.1,.5); P(at(51,16),420); [P(at(51,21)-.1+i*.13,380+i*45,.3,-.2+i*.1) for i in range(8)]; put(sfx,thud(60,.4),at(51,21)+.85,.6)
[P(at(52,k)-.12,420+i*60,.36,(-.4,.4)[i%2]) for i,k in enumerate((0,3,6,11))]; put(sfx,buzz(.3),at(52,14),.08)
g=at(53,5)-.2; pads(a0(53)-.1,a1(53)+.2,sp,2.6,.3); put(sfx,bed(a1(53)-g+.2,60,500,7,.5)*np.linspace(.1,1,int((a1(53)-g+.2)*SR)),g,.7); [put(sfx,tick(0),g+i*(a1(53)-g)/9.5,.25) for i in range(9)]; [put(sfx,whoosh(.3,400,3000,.5),at(53,17)+i*.35,.25,.3) for i in range(3)]; hit(a1(53)-.3,.7)
P(a0(54),300,.45); X(at(54,8)); pads(a0(54)-.1,a1(54)+.3,[(41,53,57,60),(43,55,59,62),(45,57,60,64)],2.5,.3,.6); P(at(54,13)-.1,900,.35); [P(at(54,16)-.1+i*.1,420+i*40,.24,-.5+i*.2) for i in range(6)]
riff(a0(55)-.1,a1(55)+.2,hc,84,{0:2,1:3,2:4,3:3},lambda m:keys(m),.24,0,.4,4); put(sfx,slide(420,300,.4,5),at(55,3),.12); put(sfx,ratchet(2,.08),at(55,3)+.1,.2); P(at(55,9)-.1,360,.4)
q=a0(56)-.18; hit(q+.05,.8,36); put(sfx,bp(np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(300,420,int(.5*SR)))/SR)),500,2400)*np.exp(-T(int(.5*SR))*3),at(56,3)-.05,.24,0,.4); put(sfx,crash(.7),at(56,3),.14); riff(q,a1(56)+.7,hc,126,{0:[0,2,4],1:[1,3],1.5:[2,4],2:[0,2,4],3:[1,3]},harps,.2,0,.3,2); drum(q,a1(56)+.7,126,(0,2),(1,3),(.5,1.5,2.5,3.5),4,.8)
# ---------- next story: the lake that drained ----------
D0=a0(57)-.15; f=at(57,17)-.1; g=at(57,24)-.15; e=at(57,28)-.1
riff(D0,f,hc,92,{0:2,1:3,2:4,3:3},lambda m:keys(m),.22,0,.4,4); P(at(57,3)-.2,460); [put(sfx,sonar(),D0+.6+k*1.7,.04,.4,.9) for k in range(3)]
put(sfx,screech(.6),f,.05,.3,.4); put(sfx,slide(520,130,.7,5),f,.14); put(sfx,crash(1.),f+.65,.2,.3); put(sfx,thud(40,1.),f+.65,.9,.2); pads(f+.6,g+.1,sp,2.4,.3)
put(sfx,bed(e-g+.5,70,1300,6,.45)*np.linspace(.4,1,int((e-g+.5)*SR)),g,.8); put(sfx,slide(700,90,e-g+.2,7),g,.16); hit(e+.05,.9,31); P(e+.15,240,.4); [put(sfx,cluck(300+k*50,.1),e+.4+k*.22,.12,.3) for k in range(5)]
riff(a1(57)+.35,END-1.,hc,112,{0:[0,2],1:3,1.5:4,2:[1,3],3:2},lambda m:pluck(m,.6,.7),.22,0,.3,4); drum(a1(57)+.35,END-1.,112,(0,2),(1,3),(),4,.55)
te=a1(57)+.35; W(te,.4); put(sfx,thud(60,.6),te+.1,.7)
for m in (38,50,57,62,65,69): put(mus,pluck(m,1.6,.6),END-.95,.3,0,.5)
mixdown(.39,.6)
