"""Reopen both masters and compare geometry, applied transforms, and external dependencies."""
from pathlib import Path
import bpy,hashlib,json,re,struct
import numpy as np
D=Path(__file__).resolve().parents[1]
def data():
    result={};seen={}
    for o in bpy.context.scene.objects:
        if o.type!='MESH':continue
        k=o.data.as_pointer()
        if k not in seen:
            h=hashlib.sha256()
            for s,attr,n,dtype in [(o.data.vertices,'co',3,'f4'),(o.data.loops,'vertex_index',1,'i4'),(o.data.polygons,'loop_total',1,'i4')]:
                ar=np.empty(len(s)*n,dtype);s.foreach_get(attr,ar);h.update(ar.tobytes())
            seen[k]=h.hexdigest()
        result[o.name]=(seen[k],np.array(o.matrix_world).round(6).tolist())
    return result
bpy.ops.wm.open_mainfile(filepath=str(D.parent/'Phase09/Zhonghua_Campus_Phase09.blend'));prior=data()
bpy.ops.wm.open_mainfile(filepath=str(D/'Zhonghua_Campus_Phase10.blend'));now=data()
s=bpy.context.scene;gate=bpy.data.collections['10 入口 · 铭牌、门卫及门禁'];A=D/'资产'
res=dict(baselineMeshes=len(prior),currentMeshes=len(now),unchangedGeometryAndTransform=sum(prior[n]==v for n,v in now.items() if n in prior),
 replacedOrRemoved=sorted(set(prior)-set(now)),changedSharedIds=[n for n in now if n in prior and now[n]!=prior[n]],newMeshes=len(set(now)-set(prior)),gateMeshes=len(gate.objects),
 cameraCount=len(bpy.data.collections['10 摄影机位'].objects),groundPoints=(D/'实时/草坪点位.bin').stat().st_size//24,
 unlocatedImages=[i.name for i in bpy.data.images if i.source=='FILE' and i.filepath and not i.packed_file and not Path(bpy.path.abspath(i.filepath)).is_file()],
 humanRigsOrNames=[o.name for o in s.objects if o.type=='ARMATURE' or re.search('人物|人形|行人模型|学生模型|humanoid|pedestrian',o.name,re.I)],colorTransform=[s.view_settings.view_transform,s.view_settings.look,s.view_settings.exposure],
 missingMaterials=[o.name for o in s.objects if o.type=='MESH' and len(o.data.polygons) and (not len(o.material_slots) or any(m.material==None for m in o.material_slots))])
res['libraries']={}
for file in A.glob('*.blend'):
 with bpy.data.libraries.load(str(file)) as (source,dest):
    res['libraries'][file.name]={'collections':len(source.collections),'meshes':len(source.meshes),'materials':len(source.materials)}
(D/'核验/源工程与资产回读.json').write_text(json.dumps(res,ensure_ascii=False,indent=2))
print(res,flush=True)
