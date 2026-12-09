"""Original maple boards and painted markings in one albedo atlas."""
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
rng=np.random.default_rng(912)
W,H=4096,2048
arr=np.zeros((H,W,3),np.uint8)
for y in range(0,H,15):
    x=-int(rng.integers(80,220))
    while x<W:
        end=x+int(rng.integers(160,340)); start=max(0,x); stop=min(W,end); n=stop-start
        if n>0:
            h=min(15,H-y); yy,xx=np.mgrid[:h,:n]
            grain=(np.sin(yy*1.15+.0013*(xx-75)**2*.09+rng.uniform(0,6))*.8+
                   rng.normal(0,.7,(h,n))+rng.normal(0,3))
            tile=np.array([193,149,98])+grain[:,:,None]*[1,.94,.75]
            tile[0]-=6;tile[:,0]-=5;arr[y:y+h,start:stop]=tile.clip(0,255)
        x=end
img=Image.fromarray(arr);d=ImageDraw.Draw(img);ink=(235,228,204)
# 52 x 30 m. Place a 28 x 15 m court about the centre.
def pt(x,y):return ((-y+26)*W/52,(15-x)*H/30)
def path(p):d.line([pt(*q) for q in p],fill=ink,width=4,joint='curve')
def arc(x,y,r,a,b):
    t=np.linspace(a,b,161);path([(x+r*np.cos(n),y+r*np.sin(n)) for n in t])
path([(-14,-7.5),(14,-7.5),(14,7.5),(-14,7.5),(-14,-7.5)]);path([(0,-7.5),(0,7.5)]);arc(0,0,1.8,0,2*np.pi)
for sign in (-1,1):
    x=sign*14;key=sign*8.2; basket=sign*12.425
    path([(x,-2.45),(key,-2.45),(key,2.45),(x,2.45)])
    arc(key,0,1.8,np.pi/2 if sign>0 else -np.pi/2,3*np.pi/2 if sign>0 else np.pi/2)
    dy=6.60;dx=np.sqrt(6.75**2-dy**2);a=np.arcsin(dy/6.75)
    arc(basket,0,6.75,np.pi-a if sign>0 else -a,np.pi+a if sign>0 else a)
    for s in (-1,1):path([(x,s*dy),(basket-sign*dx,s*dy)])
img.save(Path(__file__).resolve().parents[1]/'资产/枫木球场横向.jpg',quality=94,subsampling=0)
