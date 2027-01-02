# letar maskfel som blinkar till i en enda bild: finns i vår bild (rum.mp4) men inte i råfilmen (bred.mp4).  python blink.py -> lista + blink.jpg
import subprocess,sys,numpy as np
from PIL import Image
b,h=480,270
def las(V,vf): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',V,'-vf',vf+f'scale={b}:{h}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout,np.uint8).reshape(-1,h,b,3)
A=las('rum.mp4','crop=1920:1080:0:200,'); B=las('bred.mp4',''); R=[]; P=lambda F,i:F[i].astype(np.int16)
def bl(F,i): a,c,d=P(F,i-1),P(F,i),P(F,i+1); return np.minimum(np.abs(c-a).max(2),np.abs(c-d).max(2)),np.abs(a-d).max(2)
for i in range(1,len(A)-1):
    u,g=bl(A,i); v,_=bl(B,i); x=((u>14)&(g<u*.6)&(v<u*.45)).astype(np.float32); c=x.reshape(h//6,6,b//6,6).sum((1,3)); s=c.max()
    if s>=9: y,z=np.unravel_index(c.argmax(),c.shape); R.append((int(s),i,int(z*24+12),int(y*24+12),int(x.sum())))
R.sort(reverse=True); print(len(R)); print(R)
T=[]
for s,i,x,y,_ in R[:30]:
    x0,y0=min(max(x-130,0),1660),min(max(y-130,0),820); r=subprocess.run(['ffmpeg','-v','error','-ss',f'{(i-1.5)/30:.4f}','-i','rum.mp4','-frames:v','3','-vf',f'crop=260:260:{x0}:{y0+200},scale=160:160','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    T.append(np.hstack(list(np.frombuffer(r,np.uint8).reshape(3,160,160,3))+[np.zeros((160,12,3),np.uint8)]))
while len(T)%5: T.append(T[0]*0)
Image.fromarray(np.vstack([np.hstack(T[k:k+5]) for k in range(0,len(T),5)])).save('blink.jpg',quality=92)
