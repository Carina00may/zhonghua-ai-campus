"""Seeded seamless 1.8 m cut sward. Crossed bent leaves lie above a low frequency soil bed."""
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
d=Path(__file__).resolve().parents[1];rng=np.random.default_rng(1010);n=1024
def field(scale):
    a=rng.integers(0,256,(scale,scale),dtype='uint8')
    b=np.tile(a,(3,3))
    return np.asarray(Image.fromarray(b).resize((3*n,3*n),Image.Resampling.BICUBIC),dtype=float)[n:2*n,n:2*n]/255
base=field(6)*.29+field(29)*.25+field(86)*.23+rng.random((n,n))*.23
im=Image.fromarray(np.uint8(np.stack([101+base*56,105+base*53,63+base*55],2)));draw=ImageDraw.Draw(im)
for i in range(112000):
    x,y=rng.integers(0,n,2);angle=rng.random()*6.283+.46*np.sin(x/n*6.283);length=rng.uniform(2,13);dx=np.cos(angle)*length;dy=np.sin(angle)*length
    value=rng.uniform(-29,34)+26*base[y,x];rgb=tuple(int(v+value) for v in (115,125,77));w=int(rng.choice([1,1,2,2,3]))
    for X in ([x,x+n] if x<14 else [x,x-n] if x>n-14 else [x]):
        for Y in ([y,y+n] if y<14 else [y,y-n] if y>n-14 else [y]):draw.line([(X,Y),(X+dx*.52,Y+dy*.48),(X+dx-dy*.12,Y+dy+dx*.12)],fill=rgb,width=w)
im.save(d/'实时/修剪草坪.jpg',quality=92,subsampling=0)
