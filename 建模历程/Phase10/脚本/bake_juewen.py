"""Bake short-range and sky occlusion for the actual rebuilt three-storey structure in campus coordinates."""
import bpy,math
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
D=Path(__file__).resolve().parents[1];vs=[];fs=[];names=set()
for c in bpy.data.collections:
    if not(c.name.startswith(('Juewen_','06_Juewen'))):continue
    if 'Furniture' in c.name:continue
    for o in c.all_objects:
        if o.name in names or o.type!='MESH' or o.hide_render:continue
        names.add(o.name);offset=len(vs);vs.extend(o.matrix_world@v.co for v in o.data.vertices)
        for p in o.data.polygons:
            m=o.data.materials[p.material_index] if len(o.data.materials)>p.material_index else None
            if m and any(t in m.name for t in ['玻璃','灯罩','透明']):continue
            fs.append([offset+i for i in p.vertices])
tree=BVHTree.FromPolygons(vs,fs);data=bytearray()
dirs=[Vector((math.cos(i*2.39996)*math.sqrt(1-h*h),math.sin(i*2.39996)*math.sqrt(1-h*h),h)) for i in range(18) for h in [(i+.45)/18]]
for k in range(20):
    for j in range(64):
        for i in range(112):
            p=Vector((12+i+.5,-(54+j+.5),k+.5));sky=0;local=0
            for d in dirs:
                v,_,_,dist=tree.ray_cast(p,d,24)
                if dist!=None:sky+=(1-dist/24)**.58;local+=max(0,1-dist/3.7)
            data.extend([round(sky*255/len(dirs)),round(local*255/len(dirs))])
(D/'实时/厥文分层遮蔽.bin').write_bytes(data);print('LOCAL_VOLUME',len(names),len(fs),len(data))
