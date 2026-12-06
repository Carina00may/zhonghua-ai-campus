"""Deterministic periodic height fields; 1 tile covers the distance in MATERIALS."""
from pathlib import Path
import numpy as np
from PIL import Image
out=Path(__file__).resolve().parents[1]/'资产/纹理'
out.mkdir(parents=True,exist_ok=True)
rng=np.random.default_rng(1918)
for name,n,width,rough in [('矿物',2048,.72,.72),('织纹',1024,.096,.87),('木纹',2048,.65,.51),('树皮',1024,.38,.84)]:
    y,x=np.ogrid[:n,:n];x=x/n*np.pi*2;y=y/n*np.pi*2
    h=rng.normal(0,.09,(n,n)).astype('float32')
    for f in (2,5,11,23,47,97,193):
        a,b=rng.integers(1,f+1,2);h+=np.sin(a*x+b*y+rng.random()*6)*.12
    if name=='织纹':h+=.5*(np.cos(x*78)*(1+.45*np.cos(y*64))+np.cos(y*64)*(1-.45*np.cos(x*78)))
    if name in ('木纹','树皮'):h+=.65*np.sin(x*(52 if name=='木纹' else 23)+1.3*np.sin(y*2+x*2)+.72*np.sin(y*4))
    def save(ch,v):Image.fromarray(np.uint8(np.clip(v,0,1)*255)).save(out/(name+'_'+ch+'.png'))
    save('Height',.5+h*.26);save('Roughness',rough+h*.10)
    dy=(np.roll(h,-1,0)-np.roll(h,1,0))*.6;dx=(np.roll(h,-1,1)-np.roll(h,1,1))*.6
    normals=np.stack((-dx,dy,np.ones_like(h)),-1);normals/=np.linalg.norm(normals,axis=-1)[...,None];save('Normal',normals*.5+.5)
    save('Albedo',np.stack([.78+h*.09,.77+h*.09,.75+h*.09],axis=-1))
