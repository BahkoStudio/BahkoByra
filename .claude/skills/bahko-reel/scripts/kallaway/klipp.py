# Klipper råfilmen tätt (Kallaways tempo). Ger bitar.json och rost.wav, och räknar ut bitarna till Higgsfield. Bilden hämtas av bild.py med samma lista.
import json, subprocess, sys, numpy as np, wave
FILM=json.load(open('film.json',encoding='utf-8')); RAW=FILM['ra']; SR=48000; TEMPO=FILM.get('tempo',1.18); FPS=30
FRAS=FILM['fraser']   # [start, slut i råfilmen, paus efter i sekunder i färdig film]
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',RAW,'-vn','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
h=SR//100; e=20*np.log10(np.sqrt((a[:len(a)//h*h].reshape(-1,h)**2).mean(1))+1e-7); golv=np.percentile(e,10); TR=FILM.get('tystnad',-50.)
print('rumsljud',golv.round(1),'dB, gräns',round(TR,1))
bitar=[]
for f,(s,t,paus) in enumerate(FRAS):
    i0,i1=int(s*100),int(t*100); tal=e[i0:i1]>TR
    tal=np.convolve(tal,np.ones(5),'same')>=2; idx=np.where(tal)[0]
    if not len(idx): print('INGET TAL',f); continue
    runs=[[idx[0],idx[0]]]
    for k in idx[1:]:
        if k-runs[-1][1]>16: runs.append([k,k])
        else: runs[-1][1]=k
    runs=[r for r in runs if r[1]-r[0]>=7]
    for n,(p,q) in enumerate(runs):
        sist=n==len(runs)-1; x0=max(s-.05,(i0+p)/100-.075); x1=(i0+q)/100+(.08 if not sist else .06+paus*TEMPO)
        nb=max(3,round((x1-x0)/TEMPO*FPS)); bitar.append({'fras':f,'a':round(x0,4),'n':nb})
ut=[]; fx=int(.006*SR)
for b in bitar:
    n=int(round(b['n']/FPS*TEMPO*SR)); s=int(round(b['a']*SR)); x=a[s:s+n].copy(); r=np.linspace(0,1,fx,dtype=np.float32); x[:fx]*=r; x[-fx:]*=r[::-1]; ut.append(x)
x=np.concatenate(ut); t=0
for b in bitar: b['bild']=t; t+=b['n']
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'rubberband=tempo={TEMPO}:transients=smooth,apad,atrim=end_sample={round(t/FPS*SR)}','-c:a','pcm_s16le','rost.wav'],input=x.tobytes(),check=True)
json.dump({'tempo':TEMPO,'fps':FPS,'n':t,'bitar':bitar},open('bitar.json','w'))
print(len(bitar),'bitar,',round(t/FPS,2),'s')
FILM['n']=t
# bitar till Higgsfield: masken klarar högst cirka 8 sekunder åt gången, förbättringen cirka 27. Delas alltid på ett klipp.
def dela(mx):
    G=[0]; K=[b['bild'] for b in bitar][1:]+[t]
    while G[-1]<t: m=[k for k in K if G[-1]<k<=G[-1]+mx]; G.append(max(m) if m else min(t,G[-1]+mx))
    return G
FILM['G']=dela(237); FILM['GB']=dela(810); json.dump(FILM,open('film.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
