from pathlib import Path
import bpy,json,struct
out=Path(__file__).resolve().parents[1];report={}
for f in sorted((out/'资产').glob('*.blend')):
 bpy.ops.wm.read_factory_settings(use_empty=True)
 with bpy.data.libraries.load(str(f),link=False) as (src,dst):
    dst.collections=list(src.collections);dst.materials=list(src.materials);dst.worlds=list(src.worlds)
    if f.name=='镜头与光照.blend':dst.objects=list(src.objects)
 misses=[im.name for im in bpy.data.images if im.source=='FILE' and not im.packed_file and not Path(bpy.path.abspath(im.filepath)).exists()]
 report[f.name]={'collections':len(bpy.data.collections),'meshes':len(bpy.data.meshes),'materials':len(bpy.data.materials),'images':len(bpy.data.images),'missing':misses}
 assert not misses
(out/'核验/资产库回读.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
