# ren bild av rummet: median per punkt över de bilder där personen (Higgsfields mask, breddad) inte är i vägen -> platta2.png, platta2-antal.npy, platta2-spr.npy
import subprocess,time,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageFilter
import json; G=json.load(open('film.json',encoding='utf-8'))['G']; ND=len(G)-1; ST=5; BANDS=16; bh=1088//BANDS
def mask(d):
    n=len(range(0,G[d+1]-G[d],ST)); u=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'hf/u{d}.mp4','-vf',f"trim=end_frame={G[d+1]-G[d]},select='not(mod(n\\,{ST}))',scale=480:270:flags=area",'-fps_mode','passthrough','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout,np.uint8).reshape(-1,270,480)
    return [np.array(Image.fromarray(((x>34)*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(11)))>0 for x in u][:n]
def band(k):   # halv storlek, 10 band à 54 rader
    y0=k*54; sel="+".join(f"between(n\\,{G[d]}\\,{G[d+1]-1})*not(mod(n-{G[d]}\\,{ST}))" for d in range(ND))
    I=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-threads','3','-i','bred.mp4','-vf',f"select='{sel}',scale=960:540:flags=area,crop=960:54:0:{y0}",'-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout,np.uint8).reshape(-1,54,960,3)
    M=np.load('del/m480.npy')[:len(I)]; M=M[:,(np.arange(54)+y0)//2][:,:,np.arange(960)//2]; n=(~M).sum(0); X=I.astype(np.uint16).copy(); X[M]=999; X=np.sort(np.moveaxis(X,0,-1),-1); g=lambda q: np.take_along_axis(X,np.clip((n*q).astype(int),0,len(I)-1)[:,:,None,None].repeat(3,2),-1)[...,0].astype(np.float32)
    return g(.5),n,(g(.8)-g(.2)).mean(2)
if __name__=='__main__':
    t=time.time()
    with ProcessPoolExecutor(5) as ex: np.save('del/m480.npy',np.array(sum(ex.map(mask,range(ND)),[])))
    with ProcessPoolExecutor(5) as ex: R=list(ex.map(band,range(10)))
    B=np.vstack([r[0] for r in R]); n=np.vstack([r[1] for r in R]); sp=np.vstack([r[2] for r in R]); Image.fromarray(B.clip(0,255).astype(np.uint8)).resize((1920,1080),Image.BICUBIC).save('platta2.png'); np.save('platta2-antal.npy',n.astype(np.int16)); np.save('platta2-spr.npy',sp.astype(np.float32))
    print(np.load('del/m480.npy').shape,'säkra punkter',round(float((n>=8).mean()),3),round(time.time()-t),'s')
    v=B.copy(); v[n<8]=(255,0,0); w=np.clip(sp*6,0,255); Image.fromarray(np.hstack([v,np.repeat(w[...,None],3,2)]).clip(0,255).astype(np.uint8)).resize((1920,540)).save('t.jpg')
