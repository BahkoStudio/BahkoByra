# Röst + musik + ljudeffekter -> ljud.wav. Tider i bilder (30/s). Nivå = effektens topp i dBFS. Rösten på -14,5 LUFS, slutet på -14.
import json,subprocess,re,numpy as np
SR=48000; N=json.load(open('film.json',encoding='utf-8'))['n']; n=N*SR//30
def las(f,af='anull'): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af',af,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def skriv(f,x): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-c:a','pcm_s24le',f],input=x.astype(np.float32).tobytes(),check=True)
def lufs(f):
    t=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True,encoding='utf-8',errors='replace').stderr
    return float(re.findall(r'I:\s+(-?[\d.]+)',t)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+)',t)[-1])
db=lambda x:10**(x/20)
ROST='pan=stereo|c0=c0|c1=c0,highpass=f=80:poles=2,equalizer=f=290:t=q:w=0.9:g=2.5,equalizer=f=1900:t=q:w=0.7:g=-6,equalizer=f=5600:t=q:w=1.1:g=4,equalizer=f=10500:t=q:w=1.0:g=-3,acompressor=threshold=-22dB:ratio=3:attack=8:release=120:knee=4'
r=las('rost.wav',ROST); r=np.pad(r,((0,max(0,n-len(r))),(0,0)))[:n]; skriv('del/r.wav',r); r=r*db(-14.5-lufs('del/r.wav')[0])
# musik: 16 dB under rösten, viker undan mjukt när rösten hörs, lite plats runt 3 kHz
m=las(json.load(open('film.json',encoding='utf-8')).get('musik','ljud/musik.mp3'),'highpass=f=70,equalizer=f=3000:t=q:w=1.2:g=-4')[:n]; skriv('del/m.wav',m); m=m*db(-28.5-lufs('del/m.wav')[0])
q=480; e=np.sqrt((r[:n//q*q]**2).mean(1).reshape(-1,q).mean(1)); e=np.sqrt(np.convolve(e**2,np.ones(5)/5,'same')); g=np.where(e>db(-32),db(-3),1.0); h=np.hanning(91); g=np.convolve(np.pad(g,45,mode='edge'),h/h.sum(),'valid'); g=np.interp(np.arange(n),np.arange(len(g))*q+q/2,g)   # räknas i 100 steg per sekund
t=np.arange(n)/SR; ut=np.clip((n/SR-t)/1.6,0,1); m=m*(g*np.clip(t/.05,0,1)*ut)[:,None]
# effekter: (bild, fil, topp dBFS, punkt i filen som ska landa på bilden i s, start i s, slut i s)
F={'svep':(.80,.35,1.5),'svep-kort':(.36,.1,.95),'duns':(.03,0,1.7),'klick':(0,0,.42),'pop':(0,0,.16),'klang':(.09,0,1.6),'fel':(.02,0,.45),'tangenter':(0,0,.55),'linje':(.1,0,1.2)}
H=json.load(open('scener.json',encoding='utf-8'))['ljud']   # [bild, effekt, nivå], ur LJUD i film.mjs
s=np.zeros((n,2)); C={}
for b,f,niv in H:
    land,a,z=F[f]
    if f not in C:
        x=las(f'ljud/{f}.mp3')[int(a*SR):int(z*SR)].copy(); x/=np.abs(x).max(); q=min(480,len(x)//4); x[-q*4:]*=np.linspace(1,0,q*4)[:,None]; C[f]=(x,(np.abs(x).max(1).argmax()/SR if land is None else land-a))
    x,l=C[f]; p=int((b/30-l)*SR); x=x*db(niv); i0=max(0,-p); x=x[i0:]; p=max(0,p); x=x[:n-p]; s[p:p+len(x)]+=x
skriv('del/s.wav',s); skriv('del/m2.wav',m)
x=r+m+s; skriv('del/x.wav',x); I,_=lufs('del/x.wav'); x=x*db(-14.1-I); skriv('del/x.wav',x)
subprocess.run(['ffmpeg','-v','error','-y','-i','del/x.wav','-af','alimiter=limit=0.77:attack=4:release=60:level=false','-ar','48000','-c:a','pcm_s24le','ljud.wav'],check=True)
print('färdigt',lufs('ljud.wav'),'musik',lufs('del/m2.wav')[0],'effekter',len(H),'topp',round(20*np.log10(np.abs(s).max()),1))
