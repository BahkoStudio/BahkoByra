# snabb: alla bildark ur EN genomläsning.  python ark.py film.mp4 bredd perrad ut1.jpg b,b,b ut2.jpg b,b,b ...
import subprocess,sys,numpy as np
from PIL import Image
V,b,k=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); P=[(sys.argv[i],list(map(int,sys.argv[i+1].split(',')))) for i in range(4,len(sys.argv),2)]; A=sorted({x for _,l in P for x in l}); h=b*16//9
A=set(A); D={}; p=subprocess.Popen(['ffmpeg','-v','error','-i',V,'-vf',f'scale={b}:{h}:flags=area','-an','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,bufsize=b*h*3); n=0
while len(D)<len(A) and len(x:=p.stdout.read(b*h*3))==b*h*3:
    if n in A: D[n]=np.frombuffer(x,np.uint8).reshape(h,b,3)
    n+=1
p.stdout.close(); p.terminate(); p.wait(); P=[(u,[x for x in l if x in D]) for u,l in P]
for ut,l in P:
    I=[D[x] for x in l]; I+=[I[0]*0]*(-len(I)%k); Image.fromarray(np.vstack([np.hstack(I[j:j+k]) for j in range(0,len(I),k)])).save(ut,quality=91)
