"""A short Cycles continuity proof. The first four frames repeat one pose."""
import bpy,sys
from pathlib import Path
from mathutils import Vector
out=Path(__file__).resolve().parents[1];s=bpy.context.scene;label=sys.argv[-1]
dest=out/'核验'/('Cycles连续帧_'+label);dest.mkdir(exist_ok=True)
p=bpy.context.preferences.addons['cycles'].preferences;p.compute_device_type='METAL';p.refresh_devices()
for d in p.devices:d.use=d.type=='METAL'
s.cycles.device='GPU' if any(d.use for d in p.devices) else 'CPU'
s.frame_set(1)
ref=bpy.data.objects['04 05_起孟楼与广场'];cam=ref.copy();cam.data=ref.data.copy();cam.animation_data_clear();cam.data.animation_data_clear();s.collection.objects.link(cam)
initial=cam.location.copy();side=cam.rotation_euler.to_quaternion()@Vector((1,0,0))
# Hold saved daylight and material inputs, including animated water, while exercising a real camera action.
for block in [*bpy.data.objects,*bpy.data.worlds,*bpy.data.lights,*bpy.data.materials,*[m.node_tree for m in bpy.data.materials if m.node_tree],s.world.node_tree,s]:
 if block and block.animation_data and block.animation_data.action:
  for f in block.animation_data.action.fcurves:f.mute=True
for f in (1,4,16):
 cam.location=initial+side*(max(0,f-4)*.025);cam.keyframe_insert('location',frame=f)
for c in cam.animation_data.action.fcurves:
 for k in c.keyframe_points:k.interpolation='LINEAR'
s.render.resolution_x=480;s.render.resolution_y=270;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB'
for f in range(1,17):
 s.frame_set(f);s.camera=cam;s.render.filepath=str(dest/f'{f:03}.png');bpy.ops.render.render(write_still=True,layer='完整')
