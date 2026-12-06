"""Read back the saved master, its cameras, fitted meshes and distributable asset libraries."""
import bpy, json
from pathlib import Path
D=Path(__file__).resolve().parents[1]
scene=bpy.context.scene
rows=json.loads((D/'实时/摄影机位.json').read_text())
def mesh(name):
    o=bpy.data.objects[name]
    return dict(vertices=len(o.data.vertices),faces=len(o.data.polygons),
                sameMeshInScene=sum(1 for p in scene.objects if p.data==o.data),
                dimensionsMetres=[round(v,4) for v in o.dimensions])
def location_error(row):
    x,y,z=bpy.data.objects['10 '+row['name']].matrix_world.translation
    return max(abs(a-b) for a,b in zip([x,z,-y],row['eye']))
images=[i for i in bpy.data.images if i.source=='FILE']
libraries={}
for p in sorted((D/'资产').glob('*.blend')):
    with bpy.data.libraries.load(str(p)) as (blocks,_):
        libraries[p.name]={'objects':len(blocks.objects),'collections':len(blocks.collections),'materials':len(blocks.materials),'bytes':p.stat().st_size}
report=dict(blender=bpy.app.version_string,file=Path(bpy.data.filepath).name,
            sceneObjects=len(scene.objects),armatures=sum(o.type=='ARMATURE' for o in scene.objects),
            fileImages=len(images),unpackedFileImages=[i.name for i in images if not i.packed_file],
            missingFonts=[f.name for f in bpy.data.fonts if f.filepath and f.filepath!='<builtin>' and not f.packed_file and not Path(bpy.path.abspath(f.filepath)).is_file()],
            linkedLibraries=[p.filepath for p in bpy.data.libraries],
            fixedCameras=len(rows),maxEyeDeltaMetres=max(location_error(row) for row in rows),
            details={n:mesh(n) for n in ['餐椅','餐桌','朱雀河低岸草丛','圆形漫射灯面 · 设计图','校门 · 伸缩门滚轮','ZHC-003 | 线灯铝罩与吊顶连接']},
            matchedLinearLights=bpy.data.objects['ZHC-003 | 线灯铝罩与吊顶连接']['已匹配线灯'],libraries=libraries)
(D/'核验/源工程回读.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
assert report['maxEyeDeltaMetres']<.001 and not report['missingFonts'] and not report['unpackedFileImages']
assert report['details']['朱雀河低岸草丛']['vertices']==7504*7
