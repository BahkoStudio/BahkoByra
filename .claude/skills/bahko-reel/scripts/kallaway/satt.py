# Sätter ihop grafik (graf.mp4), Mathias i sitt släckta rum (rum.mp4) och det som sticker upp över rutan (person.mp4 + alfa.mkv) -> bild.mp4. Allt tungt görs i ffmpeg, en bit per scen.
import json, os, subprocess, sys, time, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFilter
W,H=1080,1920; RW,RH=1920,1080; PX,PW=0,1920; J=json.load(open('scener.json',encoding='utf-8')); N=J['n']; SC=J['scener']
L=1180; S=L/RW; LH=round(RH*S); NER=30; Y0=H-LH+NER; RUTA=(69,1405,1011,2100); RAD=50; TOPP=200; BAS=.79; T='settb=1/30,setpts=N'   # alla strömmar räknas i hela bilder, annars hamnar masken en bild fel
LAMPA=json.load(open('film.json',encoding='utf-8')).get('lampa',[1254,1280,215,980]); BYT={int(k):v for k,v in (json.load(open('byt.json')) if os.path.exists('byt.json') else {}).items()}   # trasig bild -> grannbilden visas i stället. Första bilden efter ett klipp är alltid mjukare än nästa
def fz(k,a,s,nr=[0]):   # ingång k med bildbytena för bild a till s
    g=f'[{k}:v]{T}'
    for i,r in sorted(BYT.items()):
        if a<=i<s and a<=r<s: nr[0]+=1; j=nr[0]; g+=f',split[z{j}][y{j}];[z{j}][y{j}]freezeframes=first={i-a}:last={i-a}:replace={r-a}'
    return g
FARG=open('farg.txt',encoding='utf-8').read().strip()
def plan():   # huvudets mitt per scen (hattens mitt): kameran står still inom scenen
    if not os.path.exists('plan.json') or os.path.getmtime('plan.json')<os.path.getmtime('alfa.mkv'):
        a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','alfa.mkv','-vf','scale=480:270:flags=area','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout,np.uint8).reshape(-1,270,480)>127; cx,top,yta=[],[],[]
        for m in a:
            r=np.where(m[:,150:330].sum(1)>10)[0]; y=int(r[0]) if len(r) else 20; s=m[y:y+45].sum(0); k=np.arange(480); s=np.where((k>150)&(k<340),s,0); cx.append(PX+float((s*k).sum()/max(s.sum(),1)*4)); top.append(y*4); yta.append(int(m.sum()))
        json.dump({'cx':cx,'top':top,'yta':yta},open('plan.json','w'))
    P=json.load(open('plan.json')); return [float(np.median(P['cx'][s[1]:s[2]])) for s in SC]
def box(cx,z): h=RH/z; b=h*W/H; return min(max(cx-b/2,PX),PX+PW-b),350-.345*h,b,h   # x, y, bredd, höjd i råfilmen. Ögonen på samma höjd, underkanten alltid täckt
def morker(slut,fil):   # bilden tonar ner i tröjans mörka ton strax före råfilmens slut, olika långt ner beroende på zoomen
    yy,xx=np.mgrid[0:H,0:W]; v=.42*np.clip(((xx-540)/900)**2+np.where(yy<760,(yy-760)/1500,(yy-760)/1350)**2,0,1); d=np.clip((yy-slut+245)/250,0,1); d=d*d*(3-2*d)*.93; v=1-(1-v)*(1-d); vi=np.zeros((H,W,4),np.uint8); vi[...,:3]=(np.clip((yy-1300)/400,0,1)[...,None]*np.array((9,15,11))).astype(np.uint8); vi[...,3]=(v*255+np.random.default_rng(1).random((H,W))).astype(np.uint8); Image.fromarray(vi).save(fil); return ['-loop','1','-framerate','30','-i',fil]
def scen(k,i=None):   # i = bara en provbild
    typ,a,s=SC[k][:3]; ut=f's{k:02d}.mp4'; zz=SC[k][3:5]
    if i is not None: q=(i-a)/max(1,s-a-1); a,s,ut=i,i+1,f'prov{i}.mp4'; r=BYT.get(i,i); zz=zz and [zz[0]+(zz[1]-zz[0])*q*q*(3-2*q)]*2
    n=s-a; cx=CX[k]; ss=lambda f:['-ss',f'{max(0,((a if i is None or f=="graf.mp4" else r)-.5)/30):.4f}','-i',f]
    if typ!='F':   # rutan: Mathias i sitt rum. Det som sticker upp över kanten (hatt, händer) läggs som utklipp ovanpå
        x0=round(min(0,max(W-L,540-cx*S)))   # aldrig en springa mellan handen och bildkanten
        RM.crop((x0,Y0,x0+L,Y0+LH)).save(f'lager/{ut[:-4]}.png'); q=np.array(RAMP).copy(); q[:,:max(0,71-x0)]=255; q[:,1009-x0:]=255; Image.fromarray(q).save(f'lager/{ut[:-4]}-ramp.png')
        g=(f"{fz(1,a,s)},crop={RW}:{RH}:0:{TOPP}:exact=1,scale={L}:{LH}:flags=lanczos,format=yuv444p,noise=c0s=5:c0f=t,format=gbrp[r];[3:v]{T},format=gray[rm];[r][rm]alphamerge[r2];[0:v]{T},format=gbrp[g];[g][r2]overlay={x0}:{Y0}:format=gbrp[h];"
           f"{fz(4,a,s)},scale={L}:{LH}:flags=lanczos,format=yuv444p,noise=c0s=5:c0f=t,format=gbrp[p];{fz(5,a,s)},format=gray{',erosion,erosion' if typ=='L' else ''},scale={L}:{LH}:flags=lanczos[a];[6:v]{T},format=gray[ra];[a][ra]blend=all_mode=multiply[a2];[p][a2]alphamerge[q];[h][q]overlay={x0}:{Y0}:format=gbrp")
        inn=[*ss('graf.mp4'),*ss('rum.mp4'),*VIN,'-loop','1','-framerate','30','-i',f'lager/{ut[:-4]}.png',*ss('upp.mp4'),*ss('alfa.mkv'),'-loop','1','-framerate','30','-i',f'lager/{ut[:-4]}-ramp.png']
    else:
        z0,z1=[BAS*z for z in zz]; lx=max(((LAMPA[0]+LAMPA[1])/2-box(cx,z)[0])*W/box(cx,z)[2] for z in (z0,z1)) if LAMPA else 0; cx+=min(65,max(0,lx-1010))*box(cx,z0)[2]/W   # ljusstaven ska synas bredvid honom, som lampan i förebilden
        VN=morker((RH-box(cx,z0)[1])/box(cx,z0)[3]*H,f'lager/{ut[:-4]}-vin.png'); x,y,b,h=box(cx,z0); bi,hi=round(b/2)*2,round(h/2)*2; inn=[*ss('graf.mp4'),*ss('rum.mp4'),*VN,'-loop','1','-framerate','30','-i','lager/fot.png']
        g=f"{fz(1,a,s)},format=gbrp,split[r1][r0];[r0]crop={RW}:36:0:{RH+TOPP-44},scale=20:1:flags=area,scale={RW}:460:flags=bicubic,format=gbrp[fg];[3:v]{T},format=gbrap,split[f1][f2];[f1]alphaextract[fa];[f2]format=gbrp[mk];[fg][mk]blend=all_mode=multiply[fm];[fm][fa]alphamerge[ft];[r1]pad={RW}:{RH+TOPP+220}:0:0:black[ra];[ra][ft]overlay=0:{TOPP+RH-240}:format=gbrp,crop={bi}:{hi}:{round(x)}:{round(y)+TOPP}:exact=1,scale={W}:{H}:flags=lanczos,format=gbrp"
        if z1!=z0:
            x2,y2,b2,h2=box(cx,z1); t=f'(on/{n-1})'; p=f'({t}*{t}*(3-2*{t}))'; k1=W/b; v=[(x2-x)*k1,(y2-y)*k1,(x2+b2-x)*k1,(y2+h2-y)*k1]; l=lambda s0,s1: f"'{s0:.3f}+({s1-s0:.4f})*{p}'"
            X0,Y_,X1,Y1=l(0,v[0]),l(0,v[1]),l(W,v[2]),l(H,v[3]); g+=f",perspective=x0={X0}:y0={Y_}:x1={X1}:y1={Y_}:x2={X0}:y2={Y1}:x3={X1}:y3={Y1}:interpolation=cubic:sense=source:eval=frame"
        g+=f",format=yuv444p,noise=c0s=8:c0f=t,format=gbrp[f];[2:v]{T}[vi];[f][vi]overlay=0:0:format=gbrp[v];[0:v]{T},crop={W}:240:0:1290,format=gray,split[t1][t2];[t2]split[t3][t4];[t3]gblur=10,lut=c0='clip((val-20)*0.9,0,130)'[s1];[t4]gblur=30:steps=3,lut=c0='clip((val-20)*2.4,0,115)'[s2];[s1][s2]blend=all_mode=screen[sa];color=black:s={W}x240:r=30,{T},format=gbrp[sf];[sf][sa]alphamerge[sk];color=white:s={W}x240:r=30,{T},format=gbrp[vf];[vf][t1]alphamerge[tx];[v][sk]overlay=0:1290:format=gbrp[w];[w][tx]overlay=0:1290:format=gbrp"
    r=subprocess.run(['ffmpeg','-v','error','-y',*inn,'-filter_complex',g+',scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[ut]','-map','[ut]','-frames:v',str(n),'-r','30','-c:v','libx264','-crf','15','-preset','fast','-g','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-video_track_timescale','15360','del/'+ut],capture_output=True,text=True,encoding='utf-8',errors='replace')
    if r.returncode or r.stderr: print(k,r.stderr[-600:])
    return n
if __name__=='__main__':
    t=time.time(); CX=plan(); VIN=['-loop','1','-framerate','30','-i','lager/vin.png']; RAMP=np.repeat(np.r_[np.full(RUTA[1]-Y0,255),np.linspace(255,0,26),np.zeros(LH-26-RUTA[1]+Y0)].astype(np.uint8)[:,None],L,1); q=np.clip((np.arange(241)-172)/66,0,1); q=q*q*(3-2*q); f=np.zeros((460,RW,4),np.uint8); f[...,:3]=np.linspace(255,140,460)[:,None,None]; f[:241,:,3]=(q*255)[:,None]; f[241:,:,3]=255; Image.fromarray(f).save('lager/fot.png')   # nederkanten tonar ut i tröjans mörka ton, aldrig i svart. Färgen tas ur bildens egen nederkant, bild för bild
    m=Image.new('L',(W*2,H*2),0); ImageDraw.Draw(m).rounded_rectangle([v*2 for v in RUTA],RAD*2,fill=255); RM=m.resize((W,H),Image.LANCZOS)
    yy,xx=np.mgrid[0:H,0:W]; v=.42*np.clip(((xx-540)/900)**2+np.where(yy<760,(yy-760)/1500,(yy-760)/1350)**2,0,1); d=np.clip((yy-1430)/250,0,1); d=d*d*(3-2*d)*.93; v=1-(1-v)*(1-d); vi=np.zeros((H,W,4),np.uint8); vi[...,:3]=(np.clip((yy-1300)/400,0,1)[...,None]*np.array((9,15,11))).astype(np.uint8); vi[...,3]=(v*255+np.random.default_rng(1).random((H,W))).astype(np.uint8); Image.fromarray(vi).save('lager/vin.png')
    if len(sys.argv)>1:   # python satt.py 90 150 -> provbilder i t.jpg
        PB=list(map(int,sys.argv[1:])); [scen(next(k for k,c in enumerate(SC) if c[1]<=i<c[2]),i) for i in PB]; g=lambda i:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'del/prov{i}.mp4','-frames:v','1','-vf','scale=540:960:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout,np.uint8).reshape(960,540,3); Image.fromarray(np.hstack([g(i) for i in PB])).save('t.jpg',quality=92); sys.exit()
    with ThreadPoolExecutor(4) as ex: print(sum(ex.map(scen,range(len(SC)))),'bilder')
    open('del/s.txt','w').write(''.join(f"file 's{k:02d}.mp4'\n" for k in range(len(SC)))); subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','del/s.txt','-c','copy','bild.mp4'],check=True); print(round(time.time()-t),'s')
