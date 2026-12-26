# Long-form voice: script.json = [[chapter, sentence(s), pause after in seconds], ...]
# voice.py [speed]  -> one Kokoro take per line, joined with the pauses, and word timings measured line by line
import json,sys,os,re,glob,difflib,tempfile,shutil,numpy as np,soundfile as sf,sherpa_onnx
KIT=os.path.realpath(os.path.join(os.path.dirname(os.path.realpath(__file__)),'../../../../kit'))
speed=float(sys.argv[1]) if len(sys.argv)>1 else 1.05; LEAD=float(os.environ.get('LEAD','.35'))
from kokoro_onnx import Kokoro,EspeakConfig
import espeakng_loader
data=espeakng_loader.get_data_path()
if len(data)>100:
    s=os.path.join(tempfile.gettempdir(),'kokoro-espeak-ng-data')
    if not os.path.exists(os.path.join(s,'phontab')): shutil.rmtree(s,ignore_errors=True); shutil.copytree(data,s)
    data=s
L=json.load(open('script.json')); SAY=json.load(open('say.json')) if os.path.exists('say.json') else {}
old=json.load(open('audio/cache.json')) if os.path.exists('audio/cache.json') else {}
PHON=json.load(open('phonemes.json')) if os.path.exists('phonemes.json') else {}   # fix a mispronounced name: {"wrong phonemes": "right phonemes"}
TIMES=json.load(open('timing.json')) if os.path.exists('timing.json') else {}      # {"line": [word starts in seconds]} when number words are misheard
k=None; key=lambda t:f'{speed}|{t}|{json.dumps(PHON)}'; cache={}
d=glob.glob(KIT+'/models/sherpa-onnx-nemo-parakeet*')[0]
rec=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=d+'/encoder.int8.onnx',decoder=d+'/decoder.int8.onnx',joiner=d+'/joiner.int8.onnx',tokens=d+'/tokens.txt',model_type='nemo_transducer')
norm=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
out=[np.zeros(int(LEAD*24000))]; t=LEAD; W=[]; rows=[]
for i,(ch,line,gap) in enumerate(L):
    say=line
    for a,b in SAY.items(): say=say.replace(a,b)
    f=f'audio/line_{i:02d}.wav'
    if old.get(str(i))!=key(say) or not os.path.exists(f):
        k=k or Kokoro(KIT+'/models/kokoro-v1.0.onnx',KIT+'/models/voices-v1.0.bin',espeak_config=EspeakConfig(lib_path=espeakng_loader.get_library_path(),data_path=data))
        ph=k.tokenizer.phonemize(say,'en-us')
        for a,b in PHON.items(): ph=ph.replace(a,b)
        x,sr=k.create(ph,voice='am_michael',speed=speed,is_phonemes=True); q=np.where(np.abs(x)>.01)[0]; x=x[max(0,q[0]-480):q[-1]+1600]; sf.write(f,x,sr)
    cache[str(i)]=key(say); x,sr=sf.read(f,dtype='float32'); dur=len(x)/sr
    y=np.interp(np.arange(int(dur*16000)+4800)/16000,np.arange(len(x))/sr,x,right=0).astype(np.float32)
    s=rec.create_stream(); s.accept_waveform(16000,y); rec.decode_stream(s); asr=[]
    for tok,ts in zip(s.result.tokens,s.result.timestamps):
        if tok[0] in ' \u2581' or not asr: asr.append([tok.strip(' \u2581'),ts])
        else: asr[-1][0]+=tok
    ws=line.split(); st=[None]*len(ws); sm=difflib.SequenceMatcher(a=[norm(w) for w in ws],b=[norm(a[0]) for a in asr],autojunk=False)
    for b in sm.get_matching_blocks():
        for q in range(b.size): st[b.a+q]=asr[b.b+q][1]
    if str(i) in TIMES: st=list(TIMES[str(i)])
    miss=[ws[j] for j in range(len(ws)) if st[j] is None]
    if st[0] is None: st[0]=0
    used={b.b+q for b in sm.get_matching_blocks() for q in range(b.size)}
    j=0
    while j<len(ws):                       # a run of unheard words (usually a number the listener wrote as digits)
        if st[j] is not None: j+=1; continue
        h=j
        while h<len(ws) and st[h] is None: h+=1
        lo=st[j-1]; hi=st[h] if h<len(ws) else dur-.12; cand=[a[1] for q,a in enumerate(asr) if q not in used and lo<a[1]<hi]
        b0=min(cand) if cand else lo+(hi-lo)/(h-j+1); w8=[len(norm(w))+1 for w in ws[j:h]]; acc=0
        for q in range(j,h): st[q]=b0+(hi-b0)*acc/sum(w8); acc+=w8[q-j]
        j=h
    for j,w in enumerate(ws):
        e=st[j+1] if j+1<len(ws) else dur; W.append(dict(w=w,s=round(t+st[j],3),e=round(t+min(e,st[j]+1.2),3),line=i))
    rows.append((i,ch,round(t,2),round(dur,2),miss)); out+=[x,np.zeros(int(gap*sr))]; t+=len(x)/sr+int(gap*sr)/sr
v=np.concatenate(out); sf.write('audio/vo.wav',v,24000); json.dump(cache,open('audio/cache.json','w')); json.dump(W,open('audio/words_new.json','w'))
meta=dict(end=round(t,3),lines=[[r[1],r[2],round(r[2]+r[3],3)] for r in rows])
open('web/words.js','w').write('const WORDS='+json.dumps(W)+';const VO='+json.dumps(meta)+';'); json.dump(meta,open('audio/lines.json','w'))
for r in rows: print(*r)
print('total %.1f s, %d words'%(t,len(W)))
