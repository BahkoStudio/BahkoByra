# Hur många bildpunkter per bild kroppens kant rör sig, lokalt (1/8 av storleken) -> rorelse.npy
import subprocess,json,numpy as np
from person4 import G,ND,bx
M=np.concatenate([np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'hf/u{d}.mp4','-vf',"format=gray,lut=c0='if(gt(val,40),255,0)',scale=240:135:flags=area",'-frames:v',str(G[d+1]-G[d]),'-fps_mode','passthrough','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout,np.uint8).reshape(-1,135,240) for d in range(ND)]).astype(np.float32)/255
d=np.abs(np.diff(M,axis=0)); d=np.concatenate([d[:1],d,d[-1:]]); ut=[]
for c in [b['bild'] for b in json.load(open('bitar.json'))['bitar']][1:]: d[c]=0   # klipp: bilderna på var sida hör inte ihop
for i,m in enumerate(M):
    c=np.maximum(d[i],d[i+1]); gy,gx=np.gradient(m); e=np.hypot(gx,gy); ut.append(np.clip(bx(c,6)/np.maximum(bx(e,6),2e-3)*8*8,0,255))
R=np.stack(ut).astype(np.uint8); np.save('rorelse.npy',R)   # sparat som px*8
