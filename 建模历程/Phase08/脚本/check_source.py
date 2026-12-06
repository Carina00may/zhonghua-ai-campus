import bpy, json
from pathlib import Path
out=Path(__file__).resolve().parents[1]
def read(file):
    bpy.ops.wm.open_mainfile(filepath=str(file));s=bpy.context.scene
    return {'meshes':{o.name for o in s.objects if o.type=='MESH'},'cameras':{o.name for o in s.objects if o.type=='CAMERA'},'images':{i.name:bool(i.packed_file) for i in bpy.data.images if i.source=='FILE'},'library':[x.filepath for x in bpy.data.libraries],'armatures':[o.name for o in s.objects if o.type=='ARMATURE']}
before=read(out.parent/'Phase07/Zhonghua_Campus_Phase07.blend');after=read(out/'Zhonghua_Campus_Phase08.blend')
report={'Blender':bpy.app.version_string,'mesh_count':len(after['meshes']),'missing_meshes':sorted(before['meshes']-after['meshes']),'story_cameras':sorted(after['cameras']-before['cameras']),'images':after['images'],'armatures':after['armatures'],'libraries':after['library'],'source_bytes':(out/'Zhonghua_Campus_Phase08.blend').stat().st_size}
assert not report['missing_meshes'] and all(after['images'].values()) and not after['library']
(out/'核验/源工程回读.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
