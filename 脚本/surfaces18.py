"""Generate seamless luminance modulation tiles for Blender principled finishes."""
from pathlib import Path
import numpy as np
from PIL import Image
rng=np.random.default_rng(1805)
out=Path(__file__).resolve().parents[1]/'资产'
y,x=np.mgrid[:512,:512];s=2*np.pi/512
for label,values in [('矿物面',202+rng.normal(0,17,x.shape)+4*np.cos(5*s*x+np.sin(3*s*y))),('直纹木皮',201+14*np.sin(62*y*s+3*np.sin(x*s)+np.sin(17*y*s))+8*np.sin(91*y*s+np.sin(2*x*s))+rng.normal(0,6,x.shape))]:
    Image.fromarray(np.uint8(np.clip(values,0,255))).convert('RGB').save(out/('18-'+label+'.jpg'),quality=93)
