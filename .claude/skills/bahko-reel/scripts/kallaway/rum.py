# Mathias i sitt riktiga rum, men med lampan släckt och ett grönt sken från höger. Mjuk mask, inga utklippskanter -> rum.mp4 (1920x1280, 200 extra rader tak överst)
#   python rum.py            alla bilder        python rum.py 90 302 ..   provbilder -> t.jpg
import json,subprocess,sys,time,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageFilter
from snabb import minf,maxf
W,H,TOPP,UPP=1920,1080,200,1080; FILM=json.load(open('film.json',encoding='utf-8')); N=FILM['n']; LAMPA=FILM.get('lampa',[1254,1280,215,980]); DEL=9; FARG=open('farg.txt',encoding='utf-8').read().strip(); GB=ImageFilter.GaussianBlur
yy,xx=np.mgrid[-TOPP:H,0:W].astype(np.float32)
def karta(bas=.012,styrka=.032,gron=(.12,1,.62)):   # hur mycket ljus som är kvar på väggen
    h=np.exp(-(((xx-1340)/330)**2+((yy-430)/520)**2))[...,None]*np.array(gron,np.float32)*styrka; m=np.exp(-(((xx-930)/600)**2+((yy-430)/500)**2))[...,None]*np.array((.92,1,1.06),np.float32)*bas
    return (h+m+np.array((.008,.0105,.012),np.float32))**(1/2.2)
YY,XX=np.mgrid[0:H,0:W].astype(np.float32); LAG,HOG=.21,.62; K=karta(); RP=np.array(Image.open('platta3.png')).astype(np.float32); TK=np.array(Image.fromarray(np.repeat(RP[:60].mean(0,keepdims=True),8,0).astype(np.uint8)).filter(GB(60))).astype(np.float32)[4:5]; f_=np.clip((np.arange(H)-0)/70,0,1)[:,None,None]; PL=np.concatenate([np.repeat(TK,TOPP,0),TK*(1-f_)+RP*f_])*K; BR=np.random.default_rng(3).random((H+TOPP,W,1)).astype(np.float32)
b=lambda a,s:np.array(Image.fromarray(a).filter(GB(s)))
def lampa(x0,x1,y0,y1):   # en varm, oskarp ljusstav bakom honom ger djup, som lampan i förebilden
    m=np.zeros((H+TOPP,W),np.uint8); m[y0+TOPP:y1+TOPP,x0:x1]=255; g=lambda s:np.array(Image.fromarray(m).resize((W//4,(H+TOPP)//4),Image.BOX).filter(GB(s/4)).resize((W,H+TOPP),Image.BICUBIC)).astype(np.float32)/255
    k=np.array(Image.fromarray(m).filter(GB(5))).astype(np.float32)/255; h1=g(22); h2=g(90); h2/=h2.max(); return k[...,None]*np.array((250,206,140),np.float32)+h1[...,None]*np.array((120,74,30),np.float32)*.55+h2[...,None]*np.array((46,29,13),np.float32)
PL=255-(255-PL)*(255-lampa(*LAMPA).clip(0,250))/255 if LAMPA else PL
def kant(p,i,a):   # kanten får aldrig vara ljusare än kroppen strax innanför: väggens vita ljus bort från fingrar, öra och axlar
    q=lambda x:np.array(Image.fromarray(x.astype(np.float32),'F').resize((W//4,H//4),Image.BOX)); I=np.clip((b(minf(a,15),1).astype(np.float32)-160)/90,0,1); v=q(I); f=lambda x:np.array(Image.fromarray(bl(x),'F').resize((W,H),Image.BILINEAR)); n=f(v)
    F=np.stack([f(q(p[...,k]*I)) for k in range(3)],-1)/np.maximum(n,1e-3)[...,None]; k=(np.clip(n*12,0,1)*(1-I))[...,None]*(a>0)[...,None]; lp=p.mean(2,keepdims=True); lf=F.mean(2,keepdims=True); m=np.minimum(1,lf*1.02/np.maximum(lp,1)); t=np.clip((lp-lf)/25,0,1)*.7; return p*(1-k)+(p*m*(1-t)+F*t)*k
def bl(a,r=3):
    for ax in (0,1):
        for _ in range(2):
            c=np.cumsum(np.pad(a,[(r+1,r) if j==ax else (0,0) for j in range(2)],mode='edge'),ax,dtype=np.float64); a=((np.take(c,np.arange(2*r+1,c.shape[ax]),ax)-np.take(c,np.arange(0,c.shape[ax]-2*r-1),ax))/(2*r+1)).astype(np.float32)
    return a
def hatt(p,a,pn):   # hatten är ljusast i bilden och stjäl blicken: dämpas (bara hatten: ljusa, inte hudfärgade ytor ovanför ögonen)
    m4=np.array(Image.fromarray(a[:460,560:1400]).resize((210,115),Image.BOX)); t=np.where((m4>127).sum(1)>6)[0]
    if not len(t): return p
    t=int(t[0])*4; x=p[:460,560:1400]; l=x.mean(2); hud=x[...,0]-x[...,1]; y=np.arange(460)[:,None]; w=np.clip((l-52)/28,0,1)*np.clip((36-hud)/9,0,1)*np.maximum(np.clip((62-(x[...,0]-x[...,2]))/14,0,1),np.clip((22-hud)/8,0,1))*np.clip((t+350-y)/40,0,1)*(a[:460,560:1400]>8)*(1-pn)
    w=Image.fromarray((w*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(13)).filter(GB(3)); w=(np.array(w).astype(np.float32)/255)[...,None]; g=l[...,None]; gr=(.55+.4*np.clip((26-(x[...,1]-x[...,2]))/22,0,1))[...,None]; ny=(g*np.array((.99,1.115,.795),np.float32)*gr+x*(1-gr))*np.minimum(1,(52+.46*g)/np.maximum(g,1)); p=p.copy(); p[:460,560:1400]=x*(1-w)+ny*w; return p
def panna(p,a):   # 1 = ansiktet under hattens brätte. Brättets underkant letas upp i varje bild: sista gröna raden mitt på
    m4=np.array(Image.fromarray(a[:460,560:1400]).resize((210,115),Image.BOX))>127; t=np.where(m4.sum(1)>6)[0]
    if not len(t): z=np.zeros((460,840),np.float32); return z,z,350.
    r=m4[t[0]:t[0]+20]; cx=float((r.sum(0)*np.arange(210)).sum()/max(r.sum(),1))*4+12; t=int(t[0])*4; k=slice(max(0,int(cx)-30),int(cx)+30); y0,y1=t+90,min(455,t+300); g=np.convolve((p[y0-3:y1+3,560:1400][:,k,1]-p[y0-3:y1+3,560:1400][:,k,0]).mean(1),np.ones(7)/7,'valid'); e=np.where(g>3)[0]; e=y0+int(e[-1]) if len(e) else t+165
    yy_,xx_=np.mgrid[0:460,0:840].astype(np.float32); u=(xx_-cx)/165; v=yy_-e-62*u*u; s_=np.clip((1.13-np.abs(u))/.06,0,1); return np.clip((v+2)/9,0,1)*s_,np.exp(-((v+3)/9)**2)*s_,cx
def troja(p,a):   # grön tröja: mörkare och lugnare grön, så att ansiktet och händerna är ljusast. Ansiktet undantas, och skuggan under hatten får hudton i stället för blågrått
    q=np.array(Image.fromarray(p.clip(0,255).astype(np.uint8)).resize((W//2,H//2),Image.BOX)).astype(np.float32); m=np.array(Image.fromarray(a[:240]).resize((480,60),Image.BOX)); t=np.where((m>127).sum(1)>8)[0]
    if len(t): r=m[int(t[0]):int(t[0])+20]>127; cx=float((r.sum(0)*np.arange(480)).sum()/max(r.sum(),1))*2
    else: cx=480.
    yh,xh=np.mgrid[0:H//2,0:W//2].astype(np.float32); an=np.clip(1.25-np.sqrt(((xh-cx)/92)**2+((yh-205)/122)**2),0,.12)/.12; an=np.maximum(an,np.clip((285-yh)/30,0,1))   # 1 = huvudet
    g=np.clip((q[...,1]-q[...,0]+13)/13,0,1)*(1-an)*np.clip((168-q.mean(2))/22,0,1); g=g*(1-np.clip((q[...,0]-q[...,2]-22)/12,0,1)*np.clip((9-q[...,1]+q[...,0])/7,0,1)*np.clip((q.mean(2)-95)/20,0,1)); f=lambda x,s:np.array(Image.fromarray((x*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(GB(s)).resize((W,H),Image.BILINEAR)).astype(np.float32)[...,None]/255
    w=f(np.array(Image.fromarray((g*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(3))).astype(np.float32)/255,1.); l=p.mean(2,keepdims=True); ny=(l+(p-l)*.5)*np.array((.66,.72,.68),np.float32); p=p*(1-w)+ny*w
    lh=q.mean(2); sk=np.clip((50-(q[...,0]-q[...,2]))/40,0,1)*np.clip((lh-55)/30,0,1)*np.clip((165-lh)/30,0,1)*np.clip(1.05-np.sqrt(((xh-cx)/88)**2+((yh-200)/92)**2),0,.25)/.25; w=f(sk,5); l=p.mean(2,keepdims=True); return p*(1-w)+(p*.35+l*np.array((1.27,.955,.775),np.float32)*.65)*w
def hy(p,cx):   # huden drar åt gulgrönt i skuggan (halsen, händerna): nyansen trycks ihop mot ansiktets egen
    r,g,b_=p[...,0],p[...,1],p[...,2]; d=np.maximum(r-b_,1); k=(g-b_)/d; ned=np.clip((YY-420)/60,0,1); w=np.clip((r-b_-22)/16,0,1)*np.clip((.86+.27*ned-k)/.12,0,1)*np.clip((k-.38)/.06,0,1)*np.maximum(1-ned,np.clip(((r+g+b_)/3-70)/25+np.clip((.86-k)/.12,0,1),0,1)); n=np.where(k>.41,.41+.3*(k-.41),k); g2=b_+n*d; m=(r+g+b_)/np.maximum(r+g2+b_,1); q=np.stack([r*m,g2*m,b_*m],-1); w=np.array(Image.fromarray((w*255).astype(np.uint8)).filter(GB(2.5))).astype(np.float32)[...,None]/255
    p=p*(1-w)+q*w; l=p.mean(2); w=np.clip((l-150)/45,0,1)*np.clip((p[...,0]-p[...,1]+6)/8,0,1)*np.clip(np.sqrt(((XX-cx)/178)**2+((YY-440)/265)**2)*8-8,0,1); w[:330]=0   # fönstrets vita ljus på hals och fingrar: ner till hudens egen ton, ansiktet rörs inte
    w=np.array(Image.fromarray((w*255).astype(np.uint8)).filter(GB(4))).astype(np.float32)/255; n=np.where(l>140,140+(l-140)*.42,l); return p*(1-w[...,None])+n[...,None]*np.array((1.21,.985,.805),np.float32)*w[...,None]
def ett(p,r,a,rg,z=None,v=None):
    i=np.clip(b(minf(a,9),3).astype(np.float32)/255*1.6-.5,0,1)[...,None]; p=kant(p*(1-i)+rg*i,i,a); l=p.mean(2,keepdims=True); rb=p[...,:1]-p[...,2:]; p=l+(p-l)*(1-.5*np.clip((70-l)/45,0,1)); p=troja(p,a) if FILM.get('troja',1) else p; pn,br,cx=panna(p,a); p=hatt(p,a,pn) if FILM.get('hatt',1) else p; p=hy(p,cx+560); x=p[:460,560:1400]; m=np.stack([bl(x[...,k],2) for k in range(3)],-1) if br.any() else x; p[:460,560:1400]=x+(m-x)*br[...,None]*.85   # inne i handen: råfilmen som den är, bara kanten är rättad
    ut=PL.copy(); y1=235; x0,x1=700,1340; rr=r[:y1,x0:x1]; a4=np.array(Image.fromarray(maxf(a[:y1,x0:x1],3)).filter(GB(16))).astype(np.float32); n=(np.clip(a4/60,0,1)*np.clip((y1-np.arange(y1))/45,0,1)[:,None])[...,None]
    lj=np.array(Image.fromarray(rr.mean(2).astype(np.uint8)).filter(GB(14))).astype(np.float32)[...,None]; ut[TOPP:TOPP+y1,x0:x1]*=1+n*(np.clip(rr.mean(2,keepdims=True)/np.maximum(lj,30),1,1.9)-1)*1.6   # bara fjäderns ljusa strån hämtas från råfilmen, resten är det stilla rummet
    hx=np.clip((250-np.abs(XX-cx-560))/40,0,1)*np.clip((YY-500)/30,0,1)*np.clip((690-YY)/30,0,1); a_=(a*(1-hx)+minf(a,9)*hx).astype(np.uint8) if z is not None else a
    A=np.clip((b(a_,2.6).astype(np.float32)/255-LAG)/HOG,0,1)[...,None]; A=A*A*(3-2*A)
    if z is not None: z=np.array(Image.fromarray(z).filter(GB(1)).resize((W,H),Image.BILINEAR)).astype(np.float32)[...,None]/255; A=A*(1-z)+b(a,.8).astype(np.float32)[...,None]/255*z   # vid händerna: äkta mjuk kant
    ut[TOPP:]=ut[TOPP:]*(1-A)+p*A
    if v is not None:
        w=np.clip((v.astype(np.float32)-34)/36,0,1); w=np.array(Image.fromarray((w*255).astype(np.uint8)).filter(GB(1.2)).resize((W,H),Image.BILINEAR)).astype(np.float32)/255; w*=np.clip((np.sqrt(((XX-cx-560)/215)**2+((YY-300)/330)**2)-1)*6,0,1); w=w[...,None]
        if w.max()>.05: ut[TOPP:]=ut[TOPP:]*(1-w)+mj(ut[TOPP:])*w; p=p*(1-w)+mj(p)*w
    return (ut+BR).clip(0,255).astype(np.uint8),p[:UPP].clip(0,255).astype(np.uint8)
mj=lambda x:np.array(Image.fromarray(x.clip(0,255).astype(np.uint8)).filter(GB(4))).astype(np.float32)
def oppna(i,n):
    def r(f,vf,pf,c):
        q=subprocess.Popen(['ffmpeg','-v','error','-threads','2','-ss',f'{max(0,(i-.5)/30):.4f}','-i',f,'-vf',vf,'-frames:v',str(n),'-fps_mode','passthrough','-f','rawvideo','-pix_fmt',pf,'-'],stdout=subprocess.PIPE,bufsize=W*H*3); return lambda:np.frombuffer(q.stdout.read(W*H*c),np.uint8).reshape((H,W,c) if c>1 else (H,W))
    a,b_,c,d=r('person.mp4',FARG+',format=gbrp','rgb24',3),r('bred.mp4','hqdn3d=3:3:6:6','rgb24',3),r('alfa.mkv','format=gray','gray',1),r('bred.mp4',FARG+',format=gbrp','rgb24',3); return lambda:(a().astype(np.float32),b_().astype(np.float32),c(),d().astype(np.float32))
def bit(k):
    i0,i1=k*N//DEL,(k+1)*N//DEL; f=max(0,i0-6); g=oppna(f,i1-f); [g() for _ in range(i0-f)]   # sex bilder före, så att brusfiltret hinner lugna sig
    e=[subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{h}','-r','30','-i','-','-threads','2','-c:v','libx264rgb','-crf','9','-preset','ultrafast','-g','15',f'del/{f}{k:02d}.mp4'],stdin=subprocess.PIPE) for f,h in (('r',H+TOPP),('v',UPP))]
    Z=np.load('zon.npy',mmap_mode='r'); V=np.load('fart.npy',mmap_mode='r')
    for j in range(i0,i1): [x.stdin.write(o.tobytes()) for x,o in zip(e,ett(*g(),np.array(Z[j]),np.array(V[j])))]
    for x in e: x.stdin.close(); x.wait()
    return i1-i0
def prov(i): f=max(0,i-4); g=oppna(f,i-f+1); [g() for _ in range(i-f)]; return ett(*g(),np.array(np.load('zon.npy',mmap_mode='r')[i]),np.array(np.load('fart.npy',mmap_mode='r')[i]))[0][200:]
if __name__=='__main__':
    t=time.time()
    if len(sys.argv)>1:
        with ProcessPoolExecutor(6) as ex: Image.fromarray(np.hstack(list(ex.map(prov,map(int,sys.argv[1:]))))).save('t.jpg',quality=93)
    else:
        with ProcessPoolExecutor(DEL) as ex: print(sum(ex.map(bit,range(DEL))),'bilder')
        [(open('del/l.txt','w').write(''.join(f"file '{f}{k:02d}.mp4'\n" for k in range(DEL))),subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','del/l.txt','-c','copy',u],check=True)) for f,u in (('r','rum.mp4'),('v','upp.mp4'))]
    print(round(time.time()-t),'s')
