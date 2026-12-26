# HUH FILES voice: joins audio/line_XX.wav with longer gaps so each photo has time. usage: voice.py [gap] [extra "line:seconds" ...] (line = the line the pause follows)
import json,sys,soundfile as sf,numpy as np
g=float(sys.argv[1]) if len(sys.argv)>1 else .34; ex={int(a.split(':')[0]):float(a.split(':')[1]) for a in sys.argv[2:]}
n=len(json.load(open('script.json'))); o=[]
for i in range(n):
    x,sr=sf.read(f'audio/line_{i:02d}.wav'); o.append(x)
    if i<n-1: o.append(np.zeros(int((g+ex.get(i,0))*sr)))
v=np.concatenate(o); sf.write('audio/vo.wav',v,sr); print('voice %.2f s'%(len(v)/sr))
