"""Rasterise visible roof and overhead slab faces into a top-height map for exterior weather."""
from pathlib import Path
import bpy,numpy as np,re
out=Path(__file__).resolve().parents[1];n=640;height=np.zeros((n,n),dtype='f4')
for o in bpy.context.scene.objects:
    if o.type!='MESH' or o.hide_render or not re.search('屋面|屋顶|屋盖|上盖|楼板|天棚|顶板|楼面|平台|上层箱体|雨棚|挑檐|薄檐|顶棚|廊底|廊顶|夹层|吊顶板|下弦板',o.name):continue
    o.data.calc_loop_triangles();pts=np.array([tuple(o.matrix_world@v.co) for v in o.data.vertices])
    for tri in o.data.loop_triangles:
        v=pts[list(tri.vertices)]
        if v[:,2].min()<2:continue
        x=v[:,0]+320;y=280-v[:,1];l=max(0,int(min(x)));r=min(n,int(max(x))+1);a=max(0,int(min(y)));b=min(n,int(max(y))+1)
        if r<=l or b<=a:continue
        ar=(x[1]-x[0])*(y[2]-y[0])-(x[2]-x[0])*(y[1]-y[0])
        if abs(ar)<.0001:continue
        Y,X=np.ogrid[a:b,l:r];x0=X+.5-x[0];y0=Y+.5-y[0];u=(x0*(y[2]-y[0])-y0*(x[2]-x[0]))/ar;w=((x[1]-x[0])*y0-(y[1]-y[0])*x0)/ar
        z=v[0,2]+u*(v[1,2]-v[0,2])+w*(v[2,2]-v[0,2]);mask=(u>=0)&(w>=0)&(u+w<=1)
        h=height[a:b,l:r];np.maximum(h,z,out=h,where=mask)
(out/'实时/遮雨高度.bin').write_bytes((np.clip(height*6,0,255)).astype('uint8').tobytes())
