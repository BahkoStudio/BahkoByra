# python koll.py runda1.mp4 -> dubblerade bilder, blinkningar, hattens marginal, skarvar, ljud
import json,re,subprocess,sys,numpy as np
V=sys.argv[1]
def spann(L):
    r=[]
    for i in L:
        if r and i<=r[-1][1]+3: r[-1][1]=i
        else: r.append([i,i])
    return r
S=json.load(open('scener.json',encoding='utf-8'))['scener']; P=json.load(open('plan.json'))
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',V,'-vf','scale=108:192:flags=area','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout,np.uint8).reshape(-1,192,108).astype(np.int16)
d=np.abs(np.diff(a,axis=0)).mean((1,2)); klipp=[s[1] for s in S[1:]]
print(len(a),'bilder. stillastående bildpar:',int((d<.02).sum()),'| svarta bilder:',int((a.mean((1,2))<4).sum()))
print('klipp hittade där de ska:',[k for k in klipp if d[k-1]>8]==klipp,'| snabb rörelse utanför klippen, ska vara kameraåkningar du lagt in:',', '.join(f'{a}-{s}' if s>a else str(a) for a,s in spann([i+1 for i,x in enumerate(d) if x>8 and i+1 not in klipp])) or 'ingen')
bl=[i for i in range(1,len(a)-1) if np.abs(a[i]-a[i-1]).mean()>4 and np.abs(a[i]-a[i+1]).mean()>4 and np.abs(a[i-1]-a[i+1]).mean()<2 ]; print('enstaka blinkande bilder:',bl)
top=[1286+P['top'][i]*.6146 for s in S if s[0]!='F' for i in range(s[1],s[2])]; print('hatten över rutans kant: minst',round(1405-max(top)),'mest',round(1405-min(top)),'px')
t=subprocess.run(['ffmpeg','-hide_banner','-i',V,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True,encoding='utf-8',errors='replace').stderr; print('ljud',re.findall(r'(I:\s+-?[\d.]+ LUFS|LRA:\s+[\d.]+ LU|Peak:\s+-?[\d.]+ dBFS)',t)[-3:])
