# slutna hål i en mask: allt som inte är person och inte hänger ihop med bildens kant
import numpy as np
def sopa(o,m):   # en svepning åt fyra håll: "ute" sprids genom allt som inte är person
    for ax in (1,2):
        for sp in (1,-1):
            a=np.moveaxis(o,ax,-1)[...,::sp]; b=np.moveaxis(m,ax,-1)[...,::sp]; k=np.arange(a.shape[-1]); s=np.maximum.accumulate(np.where(a&~b,k,-1),-1); v=np.maximum.accumulate(np.where(b,k,-1),-1); o=np.moveaxis((s>v)[...,::sp],-1,ax)
    return o
def hal(m):
    o=np.zeros_like(m); o[:,0]=o[:,:,0]=o[:,:,-1]=True; o&=~m; n=-1
    while (s:=int(o.sum()))!=n: n=s; o=sopa(o,m)|o
    return ~m&~o
