import * as T from 'three'

// Local diffuse visibility under the stone balls, stems and guard sill, independent of solar azimuth.
export function entranceContact(){
 const w=320,h=128,bytes=new Uint8Array(w*h),balls=[-18.6,-15.85,-12.85,-9.75,8.6,11.45],trees=[4.25,13.2,-22,-27.9,-32]
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=-40+60*(x+.5)/w,n=-5+24*(y+.5)/h;let shade=0
  for(const b of balls){const d=(u-b)**2+(n-1.85)**2;shade=Math.max(shade,.81*Math.exp(-d/.079)+.16*Math.exp(-d/.31))}
  for(const t of trees){const d=(u-t)**2+(n-2.8)**2;shade=Math.max(shade,.45*Math.exp(-d/.21))}
  const side=Math.max(0,Math.abs(u+17.35)-2.34),end=Math.max(0,Math.abs(n+.8)-1.3)
  shade=Math.max(shade,.42*Math.exp(-(side**2+end**2)/.19))
  bytes[y*w+x]=Math.min(255,Math.round(shade*255))
 }
 const tex=new T.DataTexture(bytes,w,h,T.RedFormat);tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;return tex
}
