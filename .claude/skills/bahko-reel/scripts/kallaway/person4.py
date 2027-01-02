# Friläggning, slutversion: Higgsfields mask (hf/u*.mp4, ljus version: allt över 40 är person) + färgkontroll i ett band längs kanten
#   python person4.py            alla bilder -> person.mp4, alfa.mkv      python person4.py 1030 27 ..  provbilder -> t.jpg
import json, subprocess, sys, time, numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageDraw, ImageFilter
from hal import hal
from snabb import minf,maxf
W,H=1920,1080; X0,X1=0,1920; w=X1-X0; Q=4; FILM=json.load(open('film.json',encoding='utf-8')); G=FILM['G']; ND=len(G)-1
B8=np.array(Image.open('platta2.png').convert('RGB'))[:,X0:X1]; B=B8.astype(np.float32); S=np.array(Image.fromarray(((np.load('platta2-antal.npy')>=6)*255).astype(np.uint8)).resize((1920,1080),Image.NEAREST))[:,X0:X1]>0   # rummet utan person, känt på några ljussteg när
def fl(x,*op):   # filter i tur och ordning, min/max den snabba vägen (snabb.py, samma svar)
    for o in op: x=(minf if isinstance(o,ImageFilter.MinFilter) else maxf)(np.asarray(x),o.size) if isinstance(o,(ImageFilter.MinFilter,ImageFilter.MaxFilter)) else np.array(Image.fromarray(x).filter(o))
    return Image.fromarray(x)
_mk=Image.fromarray(((B.mean(2)<150)*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(9)); MORK=np.array(_mk)>127; TVKANT=np.array(Image.fromarray(np.array(_mk.filter(ImageFilter.MaxFilter(21)))-np.array(_mk.filter(ImageFilter.MinFilter(21)))).filter(ImageFilter.GaussianBlur(3))).astype(np.float32)/255   # mörk skärm bakom handen, och bandet längs dess kant
import os
RV=np.load('rorelse.npy') if os.path.exists('rorelse.npy') else None   # hur fort kanten rör sig (px*8), se rorelse.py
def norm4(I8,v4,r):   # medelfärg av bara de bildpunkter som räknas (v4), på kvartsbild, uppskalad
    I4=np.array(Image.fromarray(I8).resize((w//Q,H//Q),Image.BOX)).astype(np.float32); v=v4.astype(np.float32); f=lambda a: np.array(Image.fromarray(a.astype(np.float32),'F').filter(ImageFilter.BoxBlur(r)).filter(ImageFilter.BoxBlur(r))) if False else bx(a,r)
    n=f(v); c=np.stack([f(I4[...,k]*v) for k in range(3)],-1)/(n[...,None]+1e-4); return np.array(Image.fromarray(c.clip(0,255).astype(np.uint8)).resize((w,H),Image.BILINEAR)),np.array(Image.fromarray((np.clip(n*8,0,1)*255).astype(np.uint8)).resize((w,H),Image.BILINEAR))
def bx(a,k):
    for ax in (0,1):
        for _ in range(2):
            p=np.pad(a,[(k+1,k) if i==ax else (0,0) for i in range(2)],mode='edge'); c=np.cumsum(p,ax,dtype=np.float64); n=c.shape[ax]
            a=((np.take(c,np.arange(2*k+1,n),ax)-np.take(c,np.arange(0,n-2*k-1),ax))/(2*k+1)).astype(np.float32)
    return a
def avst(a,c): d=a-c; l=d.mean(1); k=d[:,0]-d[:,2]; return np.sqrt(l*l+(2.5*k)**2)
def n2_(F2,I8): return (F2[:,:930].astype(np.float32).mean(2)>60)
def hander(I8,m,alfa,mh,rv=None):   # händer: hur stor del av varje punkt är hud och hur stor del är rum? (rummet är känt) -> mjuk kant även när handen är suddig
    m4=np.array(Image.fromarray(m).resize((w//Q,H//Q),Image.BOX)); I4=np.array(Image.fromarray(I8).resize((w//Q,H//Q),Image.BOX)).astype(np.float32); c0=480
    t=np.where((m4[:,c0//2-90:c0//2+90]>127).sum(1)>10)[0]; t=int(t[0]) if len(t) else 10; sx=np.where(m4[t:t+45]>127)[1]; cx=int(np.median(sx)) if len(sx) else c0//2
    hud=(I4[...,0]-I4[...,2]>20)&(I4[...,0]>95); hu=hud&(np.array(fl(m4,ImageFilter.MinFilter(5)))>200); hu[:t+150,cx-46:cx+46]=False; hu=np.array(fl((hu*255).astype(np.uint8),ImageFilter.MedianFilter(5)))>127
    if hu.sum()<60: return I8,alfa,None
    Z4=np.array(fl((hu*255).astype(np.uint8),ImageFilter.MaxFilter(27),ImageFilter.BoxBlur(3)))>127; Z4[:t+62,cx-60:cx+60]=False; Z=np.array(Image.fromarray((Z4*255).astype(np.uint8)).resize((w,H),Image.BILINEAR))>127
    F1,n1=norm4(I8,hu,5); F2,_=norm4(I8,hu,22); k=(n1.astype(np.float32)/255)[...,None]; djup=np.array(Image.fromarray(np.array(fl(m4,ImageFilter.MinFilter(11)))).resize((w,H),Image.BILINEAR))>250
    y,x=np.nonzero(Z&S&~djup); i=I8[y,x].astype(np.float32); f=(F1*k+F2*(1-k))[y,x]; b=B[y,x]; D=avst(i,b); p=np.clip((D-9)/16,0,1); ljus=b.mean(1)>150; gam=alfa[y,x]/255.
    d=f-b; n2=(d*d).sum(1); ap=((i-b)*d).sum(1)/(n2+1); hb=b[:,0]-b[:,2]; ak=(i[:,0]-i[:,2]-hb)/np.maximum(f[:,0]-f[:,2]-hb,12); at=np.clip(np.where(ljus,np.maximum(ap,ak),ap),0,1); ok=n2>40**2
    ny=np.where(ok,np.clip((at-.07)/.78,0,1)*p,np.where(ljus,p,gam)); ny=np.where(~ljus&(i.mean(1)<70),gam,ny)   # tröja mot mörk skärm: gamla masken gäller
    hk=np.array(fl(mh,ImageFilter.MinFilter(11),ImageFilter.MinFilter(11),ImageFilter.GaussianBlur(4.)))[y,x]/255.; ny=np.maximum(ny,hk)   # Higgsfields form, krympt 5 px, är golvet: utbrända fingertoppar får inte försvinna
    A=alfa.astype(np.float32); A[y,x]=ny*255; A8=np.array(fl(A.astype(np.uint8),ImageFilter.MedianFilter(5),ImageFilter.GaussianBlur(1.))); A8=np.minimum(A8,np.array(fl(A8,ImageFilter.MinFilter(7),ImageFilter.MaxFilter(11)))); A8=np.where(MORK,np.maximum(A8,np.array(fl(A8,ImageFilter.MaxFilter(13),ImageFilter.MinFilter(13)))),A8); A8=(A8*(1-TVKANT)+np.array(fl(A8,ImageFilter.GaussianBlur(6)))*TVKANT).astype(np.uint8); alfa=np.where(Z,A8,alfa)
    lum=i.mean(1)[:,None]; C=np.clip((i-(1-at[:,None])*b)/np.maximum(at[:,None],.3),0,255); a1=at[:,None]; C=C*a1+f*(1-a1); C=np.where(ok[:,None],C,i)
    vit=np.clip(1-(i[:,0]-i[:,2])/np.maximum((f[:,0]-f[:,2])*.8,10),0,1)[:,None]*(lum>150); ton=np.minimum(f*(lum/np.maximum(f.mean(1)[:,None],1))**.5,250); C=C*(1-.85*vit)+ton*.85*vit   # vita fläckar i handen får hudton
    ut=I8.copy(); ut[y,x]=np.clip(C,0,255).astype(np.uint8); in_=Z&djup; y,x=np.nonzero(in_); i=I8[y,x].astype(np.float32); f=(F1*k+F2*(1-k))[y,x]; lum=i.mean(1)[:,None]; vit=np.clip(1-(i[:,0]-i[:,2])/np.maximum((f[:,0]-f[:,2])*.6,10),0,1)[:,None]*np.clip((lum-165)/25,0,1); ut[y,x]=np.clip(i*(1-.85*vit)+np.minimum(f*(lum/np.maximum(f.mean(1)[:,None],1))**.5,250)*.85*vit,0,255).astype(np.uint8)
    if rv is not None:   # lugn hand: Higgsfields mask är hel och ren, då gäller den (mjukare kant ju fortare). Snabb, suddig hand: egen räkning ovan
        r=np.array(Image.fromarray(rv).resize((w,H),Image.BILINEAR)).astype(np.float32)/8; ws=np.clip((13-r)/5,0,1)*np.array(fl((Z*255).astype(np.uint8),ImageFilter.GaussianBlur(5))).astype(np.float32)/255; k=np.clip((r-2.5)/7,0,1)
        mh=mh.copy(); mh[:,890:]=np.array(fl(mh,ImageFilter.MaxFilter(11),ImageFilter.MinFilter(11)))[:,890:]; hs=np.array(fl(mh,ImageFilter.MedianFilter(5),ImageFilter.MinFilter(3),ImageFilter.GaussianBlur(1.3)))*(1-k)+np.array(fl(mh,ImageFilter.MinFilter(5),ImageFilter.GaussianBlur(3.2)))*k
        alfa=(alfa*(1-ws)+hs*ws).astype(np.uint8); ws=ws[...,None]; ut=(ut*(1-ws)+I8*ws).astype(np.uint8)
    X=I8[:,:930].astype(np.float32); V=np.clip((X.min(2)-180)/25,0,1)*np.clip((36-(X[...,0]-X[...,2]))/14,0,1)*Z[:,:930]*(n2_(F2,I8)); V=np.array(fl((V*255).astype(np.uint8),ImageFilter.MaxFilter(5),ImageFilter.GaussianBlur(1.5))).astype(np.float32)[...,None]/255
    ut=ut.copy(); ut[:,:930]=(ut[:,:930]*(1-V)+F2[:,:930]*.86*V).astype(np.uint8)   # vit vägg som syns mellan fingrarna (vänsterhanden) får skuggad hudton
    return ut,alfa,Z
def ett(I8,u,rv=None,i=None):
    if FILM.get('ren',1): return ren(I8,u,rv,i)
    m=np.array(fl(((u>40)*255).astype(np.uint8),ImageFilter.MedianFilter(5))); m4=np.array(Image.fromarray(m).resize((w//Q,H//Q),Image.BOX))
    in4=np.array(fl(m4,ImageFilter.MinFilter(9)))>250; ut4=np.array(fl(m4,ImageFilter.MaxFilter(5)))<5; band=(m>127)&~np.array(Image.fromarray((in4*255).astype(np.uint8)).resize((w,H),Image.NEAREST)).astype(bool)
    Fg,nF=norm4(I8,in4,5); Bg,nB=norm4(I8,ut4,6); y,x=np.nonzero(band); i=I8[y,x].astype(np.float32); f=Fg[y,x].astype(np.float32); b=Bg[y,x].astype(np.float32); p=B[y,x]; ps=S[y,x]
    def av(a,c): d=a-c; l=d.mean(1); k=d[:,0]-d[:,2]; return np.sqrt(l*l+(2.5*k)**2)   # ljus + färgton (hud är varmare än väggen)
    da=np.where(nB[y,x]>60,av(i,b),999); dp=np.where(ps,av(i,p),999); d=np.minimum(da,dp); fb=np.minimum(np.where(nB[y,x]>60,av(f,b),999),np.where(ps,av(f,p),999))
    a=np.clip((d-14)/26,0,1); k=np.clip((fb-45)/35,0,1)*(nF[y,x]>60)*(d<900)*(np.where(da<dp,b.mean(1),p.mean(1))>192);   # bara mot ljus vägg, annars gäller Higgsfields mask
    mm=m.astype(np.float32)/255; mm[y,x]=a*k+(1-k); m2=(mm*255).astype(np.uint8)
    m2=np.array(fl(m2,ImageFilter.MedianFilter(5),ImageFilter.GaussianBlur(1.2))); m2=((m2>127)*255).astype(np.uint8)
    bort=(m>127)&(m2<128); hb=np.array(Image.fromarray((bort*255).astype(np.uint8)).resize((w//2,H//2),Image.BOX))>100; ute=np.array(Image.fromarray(m).resize((w//2,H//2),Image.BOX))<100   # bara det som hänger ihop med utsidan får tas bort, aldrig hål inne i handen
    for _ in range(6): ute|=(np.array(fl((ute*255).astype(np.uint8),ImageFilter.MaxFilter(5)))>127)&hb
    ok=np.array(Image.fromarray((ute*255).astype(np.uint8)).resize((w,H),Image.BILINEAR))>60; m2=np.where(bort&~ok,m,m2)
    alfa=np.array(fl(m2,ImageFilter.MinFilter(3),ImageFilter.GaussianBlur(1.1)))
    q4=np.array(Image.fromarray(m2).resize((480,270),Image.BOX))>127; st=np.array(fl(np.pad((q4*255).astype(np.uint8),12),ImageFilter.MaxFilter(17),ImageFilter.MinFilter(17)))[12:-12,12:-12]>127   # slutna hål + smala springor: riktig bakgrund får vara kvar, suddig hand och tröja fylls (mjukt efter hur mycket hud som syns)
    hh=hal(q4[None])[0]; hz=(hh|st)&~q4; upp=lambda b:np.array(Image.fromarray((b*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)).resize((w,H),Image.NEAREST))>0
    if hz.any():
        hz=upp(hz); g=np.where(upp(hh),10,20); y,x=np.nonzero(hz&(alfa<250)); i=I8[y,x].astype(np.float32); hud=i[:,0]-i[:,2]; ljus=i.mean(1)
        d=np.where(S[y,x],av(i,B[y,x]),np.where(ljus<85,99*(y>700),1.6*(hud-14)))
        z=alfa.copy(); z[y,x]=np.maximum(alfa[y,x],np.clip((d-g[y,x])/30,0,1)*255); z=np.array(fl(z,ImageFilter.MedianFilter(5),ImageFilter.GaussianBlur(1.5))); alfa=np.where(hz,np.maximum(alfa,z),alfa); m2=np.where(hz&(z>150),255,m2).astype(np.uint8)
    inre=fl(m2,ImageFilter.MinFilter(7)); t=np.array(inre.filter(ImageFilter.GaussianBlur(1.3))).astype(np.float32)/255; i4=np.array(inre.resize((w//Q,H//Q),Image.BOX))/255.; F2,n2=norm4(np.where(np.array(inre)[...,None]>127,I8,0).astype(np.uint8),np.ones_like(i4),2); N2=np.array(Image.fromarray(bx(i4.astype(np.float32),2),'F').resize((w,H),Image.BILINEAR))
    kant=(t<.995)&(N2>.04)&(alfa>0); y,x=np.nonzero(kant); ut=I8.copy(); T=t[y,x][:,None]; ut[y,x]=(I8[y,x]*T+np.clip(F2[y,x]/N2[y,x][:,None],0,255)*(1-T)).astype(np.uint8)
    ut2,alfa2,Z=hander(I8,m2,alfa,m,rv)
    if Z is not None: ut=np.where(Z[...,None],ut2,ut); alfa=alfa2
    return ut,alfa,Z
FYLL=260
def fyll(I8,m):
    """Hål i masken. Ovanpå kroppen får det aldrig vara hål (där syns inte rummet). Små slutna hål får färgen runt omkring. Stora hål som visar rummet är äkta, mellan arm och kropp."""
    ned=lambda a: np.array(Image.fromarray(a).resize((w//2,H//2),Image.BOX))>127; upp=lambda b: np.array(Image.fromarray((b*255).astype(np.uint8)).resize((w,H),Image.NEAREST))
    q=ned(m); c0=np.pad((q*255).astype(np.uint8),20,mode='edge'); c=minf(maxf(c0,17),17)[20:-20,20:-20]>0; smal=upp((minf(maxf(c0,9),9)[20:-20,20:-20]>0)&~q); h=(c|hal(q[None])[0])&~q
    if h.any():
        y,x=np.nonzero((maxf(upp(h),7)>0)&(m<128)); i=I8[y,x].astype(np.float32); d=avst(i,B[y,x]); rb=i[:,0]-i[:,2]; vagg=((i.min(1)>150)&(rb<42)&(i[:,1]-i[:,0]>-22)&(B[y,x].mean(1)>140)); stol=(i.mean(1)<58)&(rb<12)&(y>620); sm=(maxf(smal,5)>0)[y,x]; gr=i[:,1]-i[:,0]; hud=(rb>20)&(gr<-4); tyg=(gr>4)&(rb>4)&(i.mean(1)<176); ok=(~S[y,x]|(d>30))&~vagg&(sm|((hud|tyg)&~stol)); f=np.zeros((H,w),np.uint8); f[y[ok],x[ok]]=255; f=np.array(Image.fromarray(f).filter(ImageFilter.MedianFilter(3))); m=np.maximum(m,f); m=np.array(fl(np.maximum(m,0),ImageFilter.MedianFilter(5)))
    X=hal(ned(m)[None])[0]; y,x=np.nonzero(X)
    if not len(y): return I8,m
    kvar=np.ones(len(y),bool); I8=I8.copy(); m=m.copy()
    while kvar.any():
        j=np.argmax(kvar); s=kvar&(np.abs(y-y[j])<25)&(np.abs(x-x[j])<25); kvar&=~s
        if s.sum()*4>FYLL: continue
        h=np.zeros((H//2,w//2),bool); h[y[s],x[s]]=True; y0,y1,x0,x1=max(0,y[s].min()*2-40),min(H,y[s].max()*2+42),max(0,x[s].min()*2-40),min(w,x[s].max()*2+42); h=upp(h)[y0:y1,x0:x1]
        n=maxf(h,7)>0; v=((minf(m[y0:y1,x0:x1],5)>127)&~n).astype(np.float32); c=I8[y0:y1,x0:x1].astype(np.float32); t=bx(v,5)+1e-3; f=np.stack([bx(c[...,k]*v,5) for k in range(3)],-1)/t[...,None]; k=np.array(Image.fromarray((n*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5))).astype(np.float32)[...,None]/255*np.clip(t*20,0,1)[...,None]
        I8[y0:y1,x0:x1]=(c*(1-k)+f*k).clip(0,255).astype(np.uint8); m[y0:y1,x0:x1]=np.where(n,255,m[y0:y1,x0:x1])
    return I8,m
KLIPP={b['bild'] for b in json.load(open('bitar.json'))['bitar']}; FYLLT=json.load(open('fyllt.json')) if os.path.exists('fyllt.json') else {}   # bild -> ytor som ska vara täta
RITAT=json.load(open('ritat.json')) if os.path.exists('ritat.json') else {}   # bild -> ytor som maskas bort för hand (spökfingrar där väggen syns igenom)
def ren(I8,u,rv,i=None):   # Higgsfields mask rakt av (den är hel och ren i den här filmen). Lugn kant: krymps 1 px och mjukas lite. Snabb, suddig kant: krymps mer och mjukas mer
    m=np.array(fl(((u>40)*255).astype(np.uint8),ImageFilter.MedianFilter(5))); I8,m=fyll(I8,m)
    if str(i) in RITAT:
        d=Image.new('L',(w,H),0); [ImageDraw.Draw(d).polygon([(x-X0,y) for x,y in q],fill=255) for q in RITAT[str(i)]]; m=np.minimum(m,255-np.array(d)); g=np.array(d.filter(ImageFilter.MaxFilter(25)))>0; m=np.where(g,np.array(fl(np.array(Image.fromarray(m).filter(ImageFilter.GaussianBlur(5))))),m); m=((m>127)*255).astype(np.uint8)
    if str(i) in FYLLT: d=Image.new('L',(w,H),0); [ImageDraw.Draw(d).polygon([(x-X0,y) for x,y in q],fill=255) for q in FYLLT[str(i)]]; m=np.maximum(m,np.array(d))
    r=np.array(Image.fromarray(rv).resize((w,H),Image.BILINEAR)).astype(np.float32)/8; k=np.clip((r-3)/9,0,1)
    if (k>.5).any(): mj=((np.array(Image.fromarray(m).filter(ImageFilter.GaussianBlur(9)))>127)*255).astype(np.uint8); m=np.where(k>.5,mj,m)   # snabb hand: inga taggar i konturen
    a=np.array(fl(m,ImageFilter.MinFilter(3),ImageFilter.GaussianBlur(1.2)))*(1-k)+np.array(fl(m,ImageFilter.MinFilter(7),ImageFilter.GaussianBlur(3.6)))*k
    Z4=np.array(fl(m,ImageFilter.MaxFilter(27)))>0; Z=Z4&(r>5); return I8,a.astype(np.uint8),Z
def oppna(i0,n):
    d=max(k for k in range(ND) if G[k]<=i0); r=lambda f,vf,pf,ss: subprocess.Popen(['ffmpeg','-v','error','-threads','2',*ss,'-i',f,'-vf',vf,'-frames:v',str(n),'-fps_mode','passthrough','-f','rawvideo','-pix_fmt',pf,'-'],stdout=subprocess.PIPE,bufsize=w*H*3)
    p=r('bred.mp4',f'hqdn3d=2:2:3:3,crop={w}:{H}:{X0}:0','rgb24',['-ss',f'{max(0,i0/30-.001):.4f}']); q=r(f'hf/u{d}.mp4',f'trim=start_frame={i0-G[d]},setpts=N/30/TB,crop={w}:{H}:{X0}:0','gray',[])
    return lambda: (np.frombuffer(p.stdout.read(w*H*3),np.uint8).reshape(H,w,3),np.frombuffer(q.stdout.read(w*H),np.uint8).reshape(H,w))
def bit(arg):
    k,i0,i1=arg; n=i1-i0; g=oppna(i0,n)
    e=[subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt',pf,'-s',f'{w}x{H}','-r','30','-i','-','-threads','2',*c,ut],stdin=subprocess.PIPE) for pf,c,ut in (('rgb24',['-c:v','libx264rgb','-crf','10','-preset','ultrafast','-g','15'],f'del/p{k:02d}.mp4'),('gray',['-c:v','ffv1','-g','1'],f'del/a{k:02d}.mkv'))]
    def ut(F,A,Z,a0,a2):   # utom vid händerna: medianen av tre bilder, så att öra och kant inte blinkar
        md=np.maximum(np.minimum(a0,A),np.minimum(np.maximum(a0,A),a2)); md=md if Z is None else np.where(Z,A,md); e[0].stdin.write(F.tobytes()); e[1].stdin.write(md.astype(np.uint8).tobytes())
    zz=[]; fo=None; nu=ett(*g(),RV[i0],i0)
    for j in range(n):
        ne=ett(*g(),RV[i0+j+1],i0+j+1) if j<n-1 else nu; zz.append(np.zeros((135,240),np.uint8) if nu[2] is None else np.array(Image.fromarray((nu[2]*255).astype(np.uint8)).resize((240,135),Image.BOX))); ut(*nu,(nu if fo is None or i0+j in KLIPP else fo)[1],(nu if i0+j+1 in KLIPP else ne)[1]); fo,nu=nu,ne
    for x in e: x.stdin.close(); x.wait()
    np.save(f'del/z{k:02d}.npy',np.stack(zz)); return n
def prov(i): I,u=oppna(i,1)(); f,a,_=ett(I,u,RV[i],i); A=a[...,None]/255.; return np.hstack([I[:,450:1500],(f*A+np.array([40,44,52])*(1-A)).astype(np.uint8)[:,450:1500]])
if __name__=='__main__':
    t=time.time()
    if len(sys.argv)>1:
        L=list(map(int,sys.argv[1:]))
        with ProcessPoolExecutor(6) as ex: R=list(ex.map(prov,L))
        while len(R)%2: R.append(R[-1]*0)
        o=Image.fromarray(np.vstack([np.hstack(R[k:k+2]) for k in range(0,len(R),2)])); o.save('t-full.png'); o.resize((2000,round(2000*o.height/o.width)),Image.LANCZOS).save('t.jpg',quality=92)
    else:
        J=[]; [J.extend([(2*d,G[d],(G[d]+G[d+1])//2),(2*d+1,(G[d]+G[d+1])//2,G[d+1])]) for d in range(ND)]
        with ProcessPoolExecutor(10) as ex: print(sum(ex.map(bit,J)),'bilder')
        np.save('zon.npy',np.concatenate([np.load(f'del/z{k:02d}.npy') for k in range(2*ND)]))
        for p,ut,e in (('p','person.mp4','mp4'),('a','alfa.mkv','mkv')):
            open('del/l.txt','w').write(''.join(f"file '{p}{k:02d}.{e}'\n" for k in range(2*ND))); subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','del/l.txt','-c','copy',ut],check=True)
    print(round(time.time()-t),'s')
