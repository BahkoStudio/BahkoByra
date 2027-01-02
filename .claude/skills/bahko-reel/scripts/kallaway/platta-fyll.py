# rummet utan Mathias, med ytan bakom kroppen ifylld från väggen runt omkring -> platta3.png (mjuk, som en bakgrund ur fokus)
import numpy as np
from PIL import Image,ImageFilter
P=np.array(Image.open('platta2.png').convert('RGB')).astype(np.float32); n=np.array(Image.fromarray(np.load('platta2-antal.npy').astype(np.float32)).resize((1920,1080),Image.BILINEAR))
k=np.array(Image.fromarray(((n>=14)*255).astype(np.uint8)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32)/255; ut=P*k[...,None]; v=k.copy(); fyll=ut.copy(); fv=v.copy()
g=lambda a,s:np.array(Image.fromarray(a.astype(np.float32),'F').resize((480,270),Image.BOX)) if s==0 else a
def bl(a,s):   # stor oskärpa på kvartsbild
    r=max(1,s//4); 
    for ax in (0,1):
        for _ in range(3):
            p=np.pad(a,[(r+1,r) if i==ax else (0,0) for i in range(2)],mode='edge'); c=np.cumsum(p,ax,dtype=np.float64); a=(np.take(c,np.arange(2*r+1,c.shape[ax]),ax)-np.take(c,np.arange(0,c.shape[ax]-2*r-1),ax))/(2*r+1)
    return a.astype(np.float32)
v4=g(v,0); c4=[g(ut[...,i],0) for i in range(3)]; up=lambda a:np.array(Image.fromarray(a.astype(np.float32),'F').resize((1920,1080),Image.BILINEAR))
for s in (12,24,48,96,190,380):   # närmaste kända vägg först, sedan längre och längre bort
    w=bl(v4,s); f=np.stack([up(bl(c,s)/np.maximum(w,1e-5)) for c in c4],-1); wt=np.clip(up(w)*3,0,1)*(1-fv); fyll+=f*wt[...,None]; fv=fv+wt
ut=fyll/np.maximum(fv,1e-4)[...,None]; im=Image.fromarray(ut.clip(0,255).astype(np.uint8)); m=Image.fromarray(((1-k)*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.GaussianBlur(20)); im=Image.composite(im.filter(ImageFilter.GaussianBlur(16)),im.filter(ImageFilter.GaussianBlur(6)),m); im.save('platta3.png')
