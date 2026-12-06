"""Seat the circular rubber soles horizontally at the original placement level, in both LODs."""
import bpy,json
from pathlib import Path
D=Path(__file__).resolve().parents[1];scene=bpy.context.scene
bpy.context.preferences.filepaths.save_version=0
def level_sole(mesh):
    bottom=[v for v in mesh.vertices if v.co.z<.004]
    assert bottom and all(abs(v.co.x)>.14 and abs(v.co.y)>.14 for v in bottom)
    for v in bottom:v.co.z=0
    mesh.update()
base=bpy.data.objects['餐椅'];level_sole(base.data)
old=set(bpy.data.objects)
file=D/'资产/餐厅原型.glb'
bpy.ops.import_scene.gltf(filepath=str(file))
added=set(bpy.data.objects)-old
far=next(o for o in added if o.name=='餐椅__LOD' and o.type=='MESH')
level_sole(far.data)
# Use the master mesh and its smooth shading for near views, retain the original far prototype.
near=next(o for o in added if o.name=='餐椅__11')
near.data=base.data
table=next(o for o in added if o.name=='餐桌__11')
table.data=bpy.data.objects['餐桌'].data
# Remove Blender's duplicate suffix from the materials created by this temporary import.
for i,mat in enumerate(far.data.materials):
    original=bpy.data.materials.get(mat.name.rsplit('.00',1)[0])
    if original:far.data.materials[i]=original
bpy.ops.object.select_all(action='DESELECT')
for o in (near,far,table):o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(file),use_selection=True,export_format='GLB',export_yup=True,export_animations=False)
for o in added:bpy.data.objects.remove(o,do_unlink=True)
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase11.blend'),compress=True)
