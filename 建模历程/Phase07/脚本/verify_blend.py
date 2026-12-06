import bpy,json,hashlib,numpy as np
from pathlib import Path
out=Path(__file__).resolve().parents[1]
def digest():
 rows={}
 for o in bpy.context.scene.objects:
  if o.type!='MESH':continue
  m=o.data;h=hashlib.sha256(np.asarray(o.matrix_world,dtype='f4').tobytes())
  for seq,key,n,t in [(m.vertices,'co',3,'f4'),(m.loops,'vertex_index',1,'i4'),(m.polygons,'loop_total',1,'i4')]:
   a=np.empty(len(seq)*n,t);seq.foreach_get(key,a);h.update(a.tobytes())
  rows[o.name]=h.hexdigest()
 return rows
bpy.ops.wm.open_mainfile(filepath=str(out.parent/'Phase06/Zhonghua_Campus_Phase06.blend'));a=digest()
bpy.ops.wm.open_mainfile(filepath=str(out/'Zhonghua_Campus_Phase07.blend'));b=digest();s=bpy.context.scene
r=dict(meshes=len(b),unchanged=sum(a.get(k)==v for k,v in b.items()),baseline=len(a),added=len(b.keys()-a.keys()),changed=[k for k in a.keys() & b.keys() if a[k]!=b[k]],suppressed=[o.name for o in s.objects if o.name in a and o.hide_render and ('窗后遮挡' in o.name or '窗后浅层墙段' in o.name)],removed=list(a.keys()-b.keys()),lights=len([o for o in s.objects if o.type=='LIGHT']),camera_count=len([o for o in s.objects if o.type=='CAMERA']),references=[(i.name,bool(i.packed_file)) for i in bpy.data.images if i.source=='FILE'],libraries=[l.filepath for l in bpy.data.libraries],armatures=[o.name for o in s.objects if o.type=='ARMATURE'])
(out/'核验/源工程差异.json').write_text(json.dumps(r,ensure_ascii=False,indent=2))
