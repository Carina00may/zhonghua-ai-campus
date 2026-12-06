"""Actually append each native asset library into an empty Blender scene and resolve file dependencies."""
import bpy,json
from pathlib import Path
out=Path(__file__).resolve().parents[1];report={}
for file in sorted((out/'资产').glob('*.blend')):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    with bpy.data.libraries.load(str(file),link=False) as (src,dest):
        dest.collections=list(src.collections)
    for c in dest.collections:bpy.context.scene.collection.children.link(c)
    bpy.context.view_layer.update()
    objs=list(bpy.context.scene.objects);images=[]
    for i in bpy.data.images:
        if i.source=='FILE':
            # Resolve actual image size after append, including packed data.
            imsize=list(i.size);images.append({'image':i.name,'size':imsize,'packed':bool(i.packed_file),'ok':min(imsize)>0 and (bool(i.packed_file) or Path(bpy.path.abspath(i.filepath)).is_file())})
    missing=[o.name for o in objs if o.type=='MESH' and (len(o.data.polygons)==0 or not o.material_slots or any(s.material is None for s in o.material_slots))]
    report[file.name]={'appended_mesh_objects':sum(o.type=='MESH' for o in objs),'images':images,'broken_mesh_or_material':missing}
assert all(v['appended_mesh_objects']>0 and not v['broken_mesh_or_material'] and all(i['ok'] for i in v['images']) for v in report.values())
(out/'核验/追加资产库检查.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print('APPEND',len(report),'passed')
