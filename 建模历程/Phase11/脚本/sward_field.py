"""Seamless scalar patchiness field. One tile spans 42 m on the inherited lawn."""
from pathlib import Path
import numpy as np
from PIL import Image
rng=np.random.default_rng(211);size=1024
fy=np.fft.fftfreq(size)[:,None];fx=np.fft.rfftfreq(size)[None,:];field=np.zeros((size,size))
for scale,weight in [(90,.43),(29,.32),(11,.18),(3,.07)]:
    seed=rng.normal(size=(size,size))
    blur=np.fft.irfft2(np.fft.rfft2(seed)*np.exp(-2*np.pi**2*(fx**2*.9+fy**2*1.2)*scale**2),s=seed.shape,axes=(0,1))
    field+=weight*(blur-blur.mean())/blur.std()
Image.fromarray(np.uint8(np.clip(.50+.28*field,0,1)*255)).save(Path(__file__).resolve().parents[1]/'实时/草坪长势.png')
