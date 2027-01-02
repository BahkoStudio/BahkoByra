# Var bilden ändras fort (händerna) -> fart.npy, 240x135 per bild, 0-255. Jämför aldrig över ett klipp.
import subprocess,json,numpy as np
from snabb import maxf
p=subprocess.Popen(['ffmpeg','-v','error','-i','bred.mp4','-vf','scale=240:135:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE); M=[]
while len(b:=p.stdout.read(240*135*3))==240*135*3: M.append(np.frombuffer(b,np.uint8).reshape(135,240,3).astype(np.int16))
d=[np.abs(M[i]-M[i-1]).max(2) if i else np.zeros((135,240),np.int16) for i in range(len(M))]+[np.zeros((135,240),np.int16)]
for b in json.load(open('bitar.json'))['bitar']: d[b['bild']]=np.zeros((135,240),np.int16)
R=np.stack([maxf(np.maximum(d[i],d[i+1]).clip(0,255).astype(np.uint8),5) for i in range(len(M))]); np.save('fart.npy',R)
