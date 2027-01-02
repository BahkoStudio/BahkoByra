# MinFilter/MaxFilter som i PIL men snabbt: fönstret byggs av fördubblingar, en ledd i taget. Samma svar, även i kanten.
import numpy as np
def _led(a,k,ax,op):
    r=k//2; p=np.pad(a,[(r,r) if i==ax else (0,0) for i in range(2)],mode='edge'); s=1
    snitt=lambda x,f,t:x[f:t] if ax==0 else x[:,f:t]
    while s<k:
        d=min(s,k-s); n=p.shape[ax]; p=op(snitt(p,0,n-d),snitt(p,d,n)); s+=d
    return p
def minf(a,k): return _led(_led(a,k,0,np.minimum),k,1,np.minimum)
def maxf(a,k): return _led(_led(a,k,0,np.maximum),k,1,np.maximum)
if __name__=='__main__':
    from PIL import Image,ImageFilter as F
    a=np.random.default_rng(1).integers(0,256,(300,411),np.uint8)
    for k in (3,5,7,9,11,13,15,17,21,27): assert (np.array(Image.fromarray(a).filter(F.MinFilter(k)))==minf(a,k)).all() and (np.array(Image.fromarray(a).filter(F.MaxFilter(k)))==maxf(a,k)).all(),k
    print('samma svar som PIL')
