"""Reel i Kallaway-stil, från råfilm till färdig fil. Allt sparas i arbetsmappen och går att köra om från vilket steg som helst:
    python k.py start  <raw.mp4> <mapp> [--ledtrad "namn och ovanliga ord"]   lyssnar, skriver film.json
    python k.py klipp  <mapp>                       läser film.json -> bred.mp4, rost.wav, ord-utkast.txt, bitarna i hf/
    python k.py skicka <mapp> d0.mp4 <adress> ...   lägger upp bitar hos Higgsfield (adresserna ur media_upload)
    python k.py hamta  <mapp> u0.mp4 <adress> ...   hämtar svaren och räknar bilderna
    python k.py mask   <mapp>                       friläggning, tomt rum, provbilder (ca 4 min)
    python k.py rum    <mapp> [bild bild ...]       rummet runt honom, bild för bild (ca 20 min). Med bildnummer: bara provbilder
    python k.py graf   <mapp> [bild bild ...]       bygger film.mjs, med provbilder ur grafiken
    python k.py prov   <mapp> bild [bild ...]       provbilder ur den färdiga sammansättningen
    python k.py klar   <mapp>                       allt ihop -> FINAL.mp4, leverans.mp4, mobil.mp4, granskning/
    python k.py nara   <mapp> bild [bild ...]       förstorade bilder ur FINAL.mp4 -> granskning/nara.jpg"""
import json, os, re, shutil, subprocess, sys, time, types
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
HAR=Path(__file__).resolve().parent; SKILL=HAR.parents[1]; sys.path[:0]=[str(HAR),str(HAR.parent)]
import reel; from PIL import Image
LJUD=Path('C:/Users/mathi/video-factory/content-os/bank/ljud/kallaway'); MUSIK='C:/Users/mathi/video-factory/content-os/bank/musik/bb/lofi-lugn-elevenlabs-2026-12-30.mp3'
MILJO={**os.environ,'PYTHONUTF8':'1','PRODUCER_EXPERIMENTAL_FAST_CAPTURE':'false'}   # snabbläget gav svarta och felplacerade bilder
def stopp(t): sys.exit('STOPP: '+t)
def film(): return json.load(open('film.json',encoding='utf-8'))
def spara(F): json.dump(F,open('film.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
def kor(*c,tyst=False):
    r=subprocess.run([str(x) for x in c],env=MILJO,capture_output=True,text=True,encoding='utf-8',errors='replace')
    if r.returncode: stopp(f"{Path(str(c[1])).name if len(c)>1 else c[0]} föll:\n"+(r.stdout+r.stderr)[-1800:])
    if r.stdout.strip() and not tyst: print(r.stdout.strip())
    return r.stdout
def py(namn,*a,**k): return kor(sys.executable,HAR/namn,*a,**k)
def antal(f): return int(subprocess.run(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().strip(',') or 0)

def start(raw,mapp,ledtrad=''):
    raw=Path(raw).resolve().as_posix(); i=reel.matt(Path(raw))
    if i['w']/i['h']<1.7: stopp(f"filmen är {i['w']}x{i['h']}. Kallaway-stilen behöver en liggande film (16:9). Använd reel.py för stående film.")
    reel.start(types.SimpleNamespace(raw=raw,mapp=mapp,ledtrad=ledtrad,k=True)); os.chdir(mapp); J=reel.las('jobb.json'); s=1920/i['w']; topp,mitt=J['huvud_topp']*s,J['huvud_mitt']*s
    for d in ('hf','del','lager','old','ljud','graf/fonts','granskning'): os.makedirs(d,exist_ok=True)
    K=SKILL/'assets/kallaway'; shutil.copy(K/'farg.txt','farg.txt'); [shutil.copy(x,'graf/fonts') for x in (K/'fonts').glob('*.ttf')]; shutil.copy(SKILL/'assets/gsap.min.js','graf'); [shutil.copy(x,'ljud') for x in LJUD.glob('*.mp3')]
    if not os.path.exists('film.json'): spara({'ra':raw,'ram':None,'tempo':1.18,'tystnad':-50,'ledtrad':ledtrad,'fraser':[],'ren':1,'hatt':1,'troja':1,'lampa':[1254,1280,215,980],'musik':MUSIK})
    print(f"\nI 1920x1080: hattens topp ligger på y {topp:.0f}, huvudets mitt på x {mitt:.0f}. Ska vara y 30 till 170 och x 820 till 1100.",'Bra som den är ("ram": null).' if 30<=topp<=170 and 820<=mitt<=1100 else 'Sätt "ram" i film.json.')

def klipp():
    F=film()
    if not F['fraser']: stopp('"fraser" i film.json är tom')
    if os.path.exists('hf/u0.mp4'): stopp('det finns redan masker i hf/. Klipps filmen om måste de göras om. Flytta hf/ till old/ först.')
    F.pop('uppskalad',None); spara(F); py('klipp.py')
    with ThreadPoolExecutor(1) as ex: b=ex.submit(py,'bild.py'); W=reel.horselprov(reel.ljud16('rost.wav'),F.get('ledtrad','')); b.result()
    F=film(); print(len(W),'ord,',round(len(W)/(F['n']/1800)),'per minut. Ord@bild:\n'+' '.join(f'{w[2]}@{round(w[0]*30)}' for w in W)); B=json.load(open('bitar.json'))['bitar']
    open('ord-utkast.txt','w',encoding='utf-8').write(json.dumps([[round(w[0]*30),w[2]] for w in W],ensure_ascii=False))
    print('klipp i filmen på bild',[b['bild'] for b in B][1:]); print(f"Higgsfield: {len(F['G'])-1} masker (1 kredit styck) och {len(F['GB'])-1} förbättringar (cirka {max(3,round(F['n']/30*.35))} krediter)")

def skicka(*a):
    def en(x): return x[0],subprocess.run(['curl','-sS','-o',os.devnull,'-w','%{http_code}','-X','PUT','-H','Content-Type: video/mp4','-H','If-None-Match: *','--data-binary','@hf/'+x[0],x[1]],capture_output=True,text=True).stdout
    with ThreadPoolExecutor(4) as ex: [print(f,'uppe' if s=='200' else 'FEL '+s) for f,s in ex.map(en,zip(a[::2],a[1::2]))]

def ratt_antal(f):
    F=film(); typ,i=f[0],int(re.search(r'\d+',f)[0]); g=F['G'] if typ in 'du' else F['GB']; return antal('hf/'+f),g[i+1]-g[i]
def hamta(*a):
    def en(x): subprocess.run(['curl','-sS','-f','-o','hf/'+x[0],x[1]],check=True); return x[0],*ratt_antal(x[0])
    with ThreadPoolExecutor(4) as ex: [print(f,n,'bilder','ok' if n==s else f'FEL, ska vara {s}') for f,n,s in ex.map(en,zip(a[::2],a[1::2]))]

def mask():
    F=film(); G,GB=F['G'],F['GB']; fel=[f'u{i}.mp4' for i in range(len(G)-1) if not os.path.exists(f'hf/u{i}.mp4') or ratt_antal(f'u{i}.mp4')[0]!=G[i+1]-G[i]]
    if fel: stopp('saknas eller har fel antal bilder i hf/: '+', '.join(fel))
    T=[f'hf/t{i}.mp4' for i in range(len(GB)-1)]; t0=time.time()
    if not F.get('uppskalad') or not os.path.exists('platta3.png'): py('platta2.py',tyst=True); py('platta-fyll.py',tyst=True)   # rummet räknas ur filmen före förbättringen, den har jämnare ljus
    if not F.get('uppskalad') and all(map(os.path.exists,T)):
        for i in range(len(T)):
            n,s=ratt_antal(f't{i}.mp4')
            if n!=s: stopp(f't{i}.mp4 har {n} bilder, ska vara {s}')
        os.makedirs('old',exist_ok=True); shutil.copy('bred.mp4','old/bred-fore.mp4'); inn=sum([['-i',x] for x in T],[]); m=len(T)
        kor('ffmpeg','-v','error','-y',*inn,'-filter_complex',''.join(f'[{i}:v]' for i in range(m))+f'concat=n={m}:v=1,setpts=N/30/TB','-r','30','-c:v','libx264','-crf','10','-preset','veryfast','-g','30','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','bred2.mp4')
        if antal('bred2.mp4')!=F['n']: stopp('den förbättrade filmen fick fel antal bilder')
        os.replace('bred2.mp4','bred.mp4'); F['uppskalad']=1; spara(F); print('förbättrad bild inlagd')
    elif not F.get('uppskalad'): print('OBS utan Topaz-förbättring (t0.mp4 saknas): ansiktet blir mjukare')
    with ThreadPoolExecutor(2) as ex: [x.result() for x in [ex.submit(py,'rorelse.py'),ex.submit(py,'fart.py')]]
    py('person4.py'); n=F['n']; P=[round(n*x) for x in (.03,.25,.5,.75,.97)]; py('person4.py',*P,tyst=True); shutil.copy('t.jpg','granskning/mask.jpg'); py('rum.py',*P[1:4],tyst=True); shutil.copy('t.jpg','granskning/rum-prov.jpg')
    print(f'klart på {time.time()-t0:.0f} s. Titta på granskning/mask.jpg och granskning/rum-prov.jpg')

def rum(*prov):
    if prov: py('rum.py',*prov,tyst=True); shutil.copy('t.jpg','granskning/rum-prov.jpg'); return print('granskning/rum-prov.jpg')
    py('rum.py'); s=py('blink.py',tyst=True).strip().split('\n'); shutil.copy('blink.jpg','granskning/blink.jpg') if os.path.exists('blink.jpg') else 0
    print(f'{s[0]} ställen där masken kan blinka: granskning/blink.jpg, listan är (styrka, bild, x, y, storlek). Titta på de fem första. Är handen hel och ser ut som i råfilmen är det vanlig rörelse. Saknas en bit: lägg den i fyllt.json och kör mask igen.'); print(s[1][:700])
def nara(*b):
    if not b: stopp('skriv vilka bilder, t.ex. nara <mapp> 848 880 906')
    py('ark.py','FINAL.mp4',540,min(4,len(b)),'granskning/nara.jpg',','.join(b)); print('granskning/nara.jpg')

def graf(*bilder):
    kor('node',HAR/'grund.mjs')
    if bilder:
        ut=Path('del/snap'); shutil.rmtree(ut,ignore_errors=True); kor(shutil.which('npx'),'--no-install','hyperframes','snapshot','graf','--no-end','--at',','.join(f'{(int(b)+.5)/30:.4f}' for b in bilder),'--output',ut.resolve(),tyst=True)
        I=sorted([x for x in ut.rglob('*.png') if 'contact' not in x.name.lower()],key=lambda x:[int(y) for y in re.findall(r'\d+',x.name)]); ark([Image.open(x).convert('RGB') for x in I],'granskning/graf.jpg',360); print(f'{len(I)} bilder: granskning/graf.jpg')
def ark(B,ut,b,rad=6):
    h=round(b*B[0].height/B[0].width); o=Image.new('RGB',(b*min(rad,len(B)),h*-(-len(B)//rad)))
    for i,x in enumerate(B): o.paste(x.resize((b,h),Image.LANCZOS),(i%rad*b,i//rad*h))
    o.save(ut,quality=91)
def rita():
    kor('node',HAR/'grund.mjs')
    if os.path.exists('graf.mp4') and os.path.exists('graf-av.txt') and open('graf-av.txt',encoding='utf-8').read()==open('graf/index.html',encoding='utf-8').read(): return
    t=time.time(); kor(shutil.which('npx'),'--no-install','hyperframes','render','graf','--output','graf.mp4','--crf','10',tyst=True); shutil.copy('graf/index.html','graf-av.txt'); os.utime('graf.mp4')
    if antal('graf.mp4')!=film()['n']: stopp('grafiken fick fel antal bilder')
    print(f'grafiken ritad på {time.time()-t:.0f} s')
def prov(*b): rita(); py('satt.py',*b,tyst=True); shutil.copy('t.jpg','granskning/prov.jpg'); print('granskning/prov.jpg')

def klar():
    t=time.time(); rita(); n=film()['n']
    with ThreadPoolExecutor(2) as ex: [x.result() for x in [ex.submit(py,'satt.py'),ex.submit(py,'ljud.py')]]
    kor('ffmpeg','-v','error','-y','-i','bild.mp4','-i','ljud.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart','FINAL.mp4')
    if antal('FINAL.mp4')!=n: stopp('FINAL.mp4 fick fel antal bilder')
    C=['-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv']; FF=['ffmpeg','-v','error','-y','-i','FINAL.mp4']
    def mobil(): kor(*FF,'-c:v','libx264','-preset','medium','-b:v','4500k','-pass','1','-passlogfile','del/mob','-pix_fmt','yuv420p','-an','-f','null','-'); kor(*FF,'-c:v','libx264','-preset','medium','-b:v','4500k','-maxrate','9M','-bufsize','12M','-pass','2','-passlogfile','del/mob',*C,'-c:a','aac','-b:a','192k','-movflags','+faststart','mobil.mp4')
    def granska():
        S=json.load(open('scener.json',encoding='utf-8'))['scener']; K=[x[1] for x in S[1:]]; A=list(range(0,n,12)); top=json.load(open('plan.json'))['top']; par=[]
        for x in Path('granskning').glob('klipp*.jpg'): x.unlink()
        for i in range(0,len(K),5): par+=[f'granskning/klipp-{i//5+1}.jpg',','.join(str(min(n-1,max(0,b))) for k in K[i:i+5] for b in range(k-4,k+6))]   # regel 22: 10 bilder i följd vid varje byte
        R=[(max(top[i:i+30])-min(top[i:i+30]),i) for t,a,s,*_ in S if t!='F' for i in range(a,max(a+1,s-29))]; i=max(R)[1]; hatt=','.join(map(str,range(i,min(n,i+30))))   # och 30 i följd där hatten rör sig mest
        for i in range(0,len(A),60): par+=[f'granskning/hela-{i//60+1}.jpg',','.join(map(str,A[i:i+60]))]
        with ThreadPoolExecutor(3) as e: [x.result() for x in [e.submit(py,'ark.py','FINAL.mp4',216,12,*[x for q in zip(par[::2],par[1::2]) if 'hela' in q[0] for x in q]),e.submit(py,'ark.py','FINAL.mp4',240,10,*[x for q in zip(par[::2],par[1::2]) if 'klipp' in q[0] for x in q]),e.submit(py,'ark.py','FINAL.mp4',300,10,'granskning/hatt.jpg',hatt)]]
    with ThreadPoolExecutor(4) as ex:
        j=[ex.submit(kor,*FF,'-c:v','libx264','-preset','fast','-b:v','16M','-maxrate','22M','-bufsize','32M',*C,'-c:a','copy','-movflags','+faststart','leverans.mp4'),ex.submit(mobil),ex.submit(granska),ex.submit(py,'koll.py','FINAL.mp4')]; [x.result() for x in j]
    print(f"klart på {time.time()-t:.0f} s: FINAL.mp4, leverans.mp4 ({os.path.getsize('leverans.mp4')/1e6:.0f} MB), mobil.mp4 ({os.path.getsize('mobil.mp4')/1e6:.0f} MB). Titta på alla bilder i granskning/")

if __name__=='__main__':
    a=sys.argv[1:]
    if len(a)<2 or a[0] not in ('start','klipp','skicka','hamta','mask','rum','graf','prov','klar','nara'): sys.exit(__doc__)
    reel.vaken()
    if a[0]=='start':
        l=''
        if '--ledtrad' in a: i=a.index('--ledtrad'); l=a[i+1]; del a[i:i+2]
        start(a[1],a[2],l)
    else: os.chdir(a[1]); globals()[a[0]](*a[2:])
