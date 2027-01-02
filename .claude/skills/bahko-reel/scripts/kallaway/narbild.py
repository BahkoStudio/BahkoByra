# Närbilder ur råfilmen, masken och rummet: python narbild.py ut.jpg bild:x:y [bild:x:y ..]   (x,y = mitten i den färdiga filmens ruta, ~360 px runt om)
import subprocess,sys,json,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
S=1180/1920; J=json.load(open('scener.json',encoding='utf-8'))['scener']; P=json.load(open('plan.json'))['cx']
def x0(i): s=next(s for s in J if s[1]<=i<s[2]); return round(min(0,max(1080-1180,540-float(np.median(P[s[1]:s[2]]))*S)))
def fr(f,i,x,y,extra=0,b=400):
    d=subprocess.run(['ffmpeg','-v','error','-threads','2','-ss',f'{(i-.5)/30:.4f}','-i',f,'-vf',f'crop={b}:{b}:{x}:{y+extra}:exact=1,scale=300:300,format=rgb24','-frames:v','1','-f','rawvideo','-'],capture_output=True).stdout
    return np.frombuffer(d,np.uint8).reshape(300,300,3)
def rad(q):
    i,x,y=map(int,q.split(':')); sx=int(np.clip((x-x0(i))/S-200,0,1520)); sy=int(np.clip((y-1286)/S-200,0,680)); o=Image.fromarray(np.vstack([fr('bred.mp4',i,sx,sy),fr('alfa.mkv',i,sx,sy),fr('rum.mp4',i,sx,sy,200)])); ImageDraw.Draw(o).text((5,4),f'{i}  {sx},{sy}',fill=(255,40,40)); return np.array(o)
if __name__=='__main__':
    with ThreadPoolExecutor(5) as ex: R=list(ex.map(rad,sys.argv[2:]))
    Image.fromarray(np.hstack(R)).save(sys.argv[1],quality=92)
