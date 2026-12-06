"""Seamless, original material studies in metres. Deterministic and editable."""
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
out=Path(__file__).resolve().parents[1]/'资产'
rng=np.random.default_rng(942);n=1024
def noise(k):
    a=rng.normal(128,23,(k,k)).clip(0,255).astype('uint8')
    return (np.asarray(Image.fromarray(a).resize((n,n),Image.Resampling.BICUBIC)).astype(float)-128)/23
mottle=noise(12)*1.8+noise(100)*1.0+rng.normal(0,1.45,(n,n))
a=np.array([179,179,170])+mottle[:,:,None]
a[[0,-1]]-=12;a[:,[0,-1]]-=10
im=Image.fromarray(a.clip(0,255).astype('uint8'));d=ImageDraw.Draw(im)
for x in [256,768]:
 for y in [256,768]:
    d.ellipse((x-7,y-10,x+7,y+10),fill=(149,148,141));d.ellipse((x-5,y-8,x+5,y+8),fill=(161,160,151))
im.save(out/'清水模板.jpg',quality=94)
t=noise(6)*1.2+rng.normal(0,1.2,(n,n))
im=Image.fromarray((np.array([185,181,170])+t[:,:,None]).clip(0,255).astype('uint8'));d=ImageDraw.Draw(im)
for _ in range(33000):
 x,y=rng.integers(0,n,2);v=int(rng.integers(-36,29));r=rng.choice([1,1,2,2,3,4])
 d.polygon([(x,y),(x+r,y-1),(x+r+1,y+r//2),(x+1,y+r)],fill=(185+v,181+v,170+v))
d.line([(0,0),(0,n),(n,n)],fill=(139,137,129),width=2);im.save(out/'细粒石地面.jpg',quality=93)
