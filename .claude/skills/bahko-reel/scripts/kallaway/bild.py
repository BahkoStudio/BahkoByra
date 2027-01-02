# Hämtar bilderna i full bredd (1920x1080) efter bitar.json -> bred.mp4, bild för bild i takt med rost.wav
import json, subprocess, sys, numpy as np
from concurrent.futures import ThreadPoolExecutor
J=json.load(open('bitar.json')); FILM=json.load(open('film.json',encoding='utf-8')); RAM=FILM.get('ram')   # ram = [x,y,bredd,höjd] i råfilmen, 16:9
BESK=(f'crop={RAM[2]}:{RAM[3]}:{RAM[0]}:{RAM[1]}:exact=1,scale=1920:1080:flags=lanczos,' if RAM else '')+'setpts=PTS-STARTPTS,fps=60,tpad=stop_mode=clone:stop_duration=0.3'
T,F=J['tempo'],J['fps']; W,H=1920,1080; S=W*H*3//2
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','yuv420p','-s',f'{W}x{H}','-r',str(F),'-color_range','tv','-colorspace','bt709','-i','-','-c:v','libx264','-crf','10','-preset','veryfast','-g','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','bred.mp4'],stdin=subprocess.PIPE)
def ta(b):
    d=b['n']/F*T+.12; idx=np.round(np.arange(b['n'])/F*T*60).astype(int)
    r=subprocess.run(['ffmpeg','-v','error','-ss',f"{b['a']:.4f}",'-t',f'{d:.3f}','-i',FILM['ra'],'-an','-vf',BESK,'-pix_fmt','yuv420p','-f','rawvideo','-'],capture_output=True).stdout
    n=len(r)//S; m=memoryview(r); return [bytes(m[min(i,n-1)*S:(min(i,n-1)+1)*S]) for i in idx]
t=0
with ThreadPoolExecutor(2) as ex:
    B=J['bitar']
    for k in range(0,len(B),2):
        for ram in ex.map(ta,B[k:k+2]):
            for x in ram: enc.stdin.write(x); t+=1
enc.stdin.close(); enc.wait(); print(t,'bilder, ska vara',J['n'])
# bitarna till Higgsfield: hf/d*.mp4 till masken (ljusare och plattare, då hittar den mörka tröjan), hf/b*.mp4 till förbättringen
import os; os.makedirs('hf',exist_ok=True)
G,GB=FILM['G'],FILM['GB']; C=['-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv']
LJUS="lutrgb=r='67+val*0.722':g='67+val*0.722':b='67+val*0.722',format=yuv420p"
def bit(x):
    typ,i,a,s=x; vf=f'trim=start_frame={a}:end_frame={s},setpts=N/30/TB'+(','+LJUS if typ=='d' else '')
    subprocess.run(['ffmpeg','-v','error','-y','-threads','2','-i','bred.mp4','-vf',vf,'-r','30','-c:v','libx264','-crf','15' if typ=='d' else '13','-preset','fast','-threads','4','-pix_fmt','yuv420p',*(C if typ=='b' else []),f'hf/{typ}{i}.mp4'],check=True)
with ThreadPoolExecutor(3) as ex: list(ex.map(bit,[(k,i,g[i],g[i+1]) for k,g in (('d',G),('b',GB)) for i in range(len(g)-1)]))
print('till masken: d0 till',f'd{len(G)-2}.mp4','| till förbättringen: b0 till',f'b{len(GB)-2}.mp4')
