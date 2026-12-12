"""Open the Phase18 master in background Blender; export one standalone scene per building."""
import bpy
import sys
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
label=sys.argv[-1]
assert label in ('Yanpei','Yuanpei') and Path(bpy.data.filepath).stem=='Zhonghua_Campus_Phase18'
group=bpy.data.collections[label+' · Phase18']
old=bpy.context.scene
new=bpy.data.scenes.new(label)
new.collection.children.link(group)
keep=set(group.all_objects)
# Remove references to parent rigs and animated campus-wide controls while preserving transforms.
for obj in keep:
    world=obj.matrix_world.copy()
    if obj.parent and obj.parent not in keep:obj.parent=None;obj.matrix_world=world
    if obj.type=='LIGHT' and obj.data.animation_data:obj.data.animation_data_clear()
new.world=bpy.data.worlds.new('建筑日光');new.world.color=(.65,.65,.65)
for win in bpy.context.window_manager.windows:win.scene=new
for sc in list(bpy.data.scenes):
    if sc!=new:bpy.data.scenes.remove(sc)
for obj in list(bpy.data.objects):
    if obj not in keep:bpy.data.objects.remove(obj,do_unlink=True)
for c in list(bpy.data.collections):
    if c!=group and c not in list(group.children_recursive):bpy.data.collections.remove(c)
for t in list(bpy.data.texts):bpy.data.texts.remove(t)
for store in (bpy.data.materials,bpy.data.images,bpy.data.meshes,bpy.data.worlds,bpy.data.actions):
    for block in store:block.use_fake_user=False
bpy.data.orphans_purge(do_recursive=True)
new.camera=next((o for o in keep if o.type=='CAMERA' and ('草坪正面' in o.name or '街面' in o.name)),None)
new.unit_settings.system='METRIC'
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            area.spaces.active.region_3d.view_distance=120
            area.spaces.active.region_3d.view_location=(45,57,6) if label=='Yuanpei' else (-4,-42,6)
            area.spaces.active.shading.color_type='MATERIAL'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'资产'/(label+'_Phase18.blend')),compress=True)
print(label,len(keep),len(bpy.data.objects),len(bpy.data.images))
