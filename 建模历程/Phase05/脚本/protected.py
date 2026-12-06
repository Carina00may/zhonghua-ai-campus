import bpy,hashlib,json
import numpy as np
from pathlib import Path
out=Path(__file__).resolve().parents[1]
def hashes(path):
 bpy.ops.wm.open_mainfile(filepath=str(path));d={}
 for o in bpy.context.scene.objects:
    if o.type!='MESH' or o.get('asset_id') not in ('ZHC-001','ZHC-003'):continue
    me=o.data;h=hashlib.sha256()
    for seq,p,n,typ in [(me.vertices,'co',3,'f4'),(me.loops,'vertex_index',1,'i4'),(me.polygons,'loop_total',1,'i4')]:
        ar=np.empty(len(seq)*n,typ);seq.foreach_get(p,ar);h.update(ar.tobytes())
    h.update(np.asarray(o.matrix_world,dtype='f4').tobytes());d[o.name]=h.hexdigest()
 return d
a=hashes(out.parent/'Phase04/Zhonghua_Campus_Phase04.blend');b=hashes(out/'Zhonghua_Campus_Phase05.blend');s=bpy.context.scene
r={'count':len(a),'identical':sum(b.get(n)==v for n,v in a.items()),'changed':[n for n,v in a.items() if b.get(n)!=v],'camera_count':sum(o.type=='CAMERA' for o in s.objects),'frames':{},'material_count':len(bpy.data.materials)}
sun=next(o.data for o in s.objects if o.type=='LIGHT' and o.data.type=='SUN')
for fr in (1,25,49,73):
 s.frame_set(fr);r['frames'][fr]=[sun.energy,list(sun.color)]
(out/'核验/重点建筑与预设回读.json').write_text(json.dumps(r,indent=2,ensure_ascii=False))
