"""Original seamless terrazzo and sand finish. RGB stores reflectance variation and two signed slopes."""
from PIL import Image, ImageDraw
from pathlib import Path
import numpy as np
size=1024;rng=np.random.default_rng(9011);im=Image.new('L',(size,size),122);pen=ImageDraw.Draw(im)
for i in range(34000):
    cx,cy=rng.uniform(0,size,2);r=rng.uniform(.65,3.5);v=int(rng.choice([78,91,145,165,187,204,225]))
    angles=np.arange(5)*np.pi*2/5+rng.random()
    pts=np.stack((np.cos(angles),np.sin(angles)*rng.uniform(.4,1)),axis=1)*rng.uniform(.66,1.2,(5,1))*r
    for dx in ([0,size] if cx<5 else [0,-size] if cx>size-5 else [0]):
        for dy in ([0,size] if cy<5 else [0,-size] if cy>size-5 else [0]):
            pen.polygon(list(map(tuple,pts+[cx+dx,cy+dy])),v)
a=np.clip(np.asarray(im,dtype=float)+rng.normal(0,7,(size,size)),0,255)
dx=(np.roll(a,1,1)-np.roll(a,-1,1))*.37;dy=(np.roll(a,1,0)-np.roll(a,-1,0))*.37
out=np.stack((a,128+dx,128+dy),axis=-1)
Image.fromarray(np.clip(out,0,255).astype(np.uint8)).save(Path(__file__).resolve().parents[1]/'实时/矿物颗粒.png')
