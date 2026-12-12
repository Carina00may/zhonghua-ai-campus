import bpy,json,math
from pathlib import Path
from mathutils import Vector
import sys,os
series=sys.argv[sys.argv.index('--')+1]
r=Path.cwd();s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=16;s.cycles.use_denoising=True;s.cycles.max_bounces=6
pref=bpy.context.preferences.addons['cycles'].preferences
# Use an available local backend. CPU Cycles renders the same validation poses.
s.cycles.device = 'CPU'
for backend in ('METAL', 'OPTIX', 'CUDA', 'HIP', 'ONEAPI'):
    try:
        pref.compute_device_type = backend
        pref.refresh_devices()
    except (TypeError, RuntimeError):
        continue
    if any(device.type == backend for device in pref.devices):
        for device in pref.devices:
            device.use = device.type == backend
        s.cycles.device = 'GPU'
        break
s.render.resolution_x=1280;s.render.resolution_y=720;s.render.resolution_percentage=100
s.render.use_sequencer=False;s.render.use_compositing=False;s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=92
ns={};exec(bpy.data.texts['07 环境预设.py'].as_string(),ns);ns['environment']('春季',11,'晴天',.16)
for label,(eye,target,fov) in json.load(open('核验/Phase18/机位.json')).items():
    if os.environ.get("PLATE") and label!=os.environ["PLATE"]:continue
    cam=bpy.data.cameras.new(label);ob=bpy.data.objects.new(label,cam);s.collection.objects.link(ob)
    def point(a):return Vector((a[0],-a[2],a[1]))
    ob.location=point(eye);ob.rotation_euler=(point(target)-ob.location).to_track_quat('-Z','Y').to_euler()
    cam.lens=36/(2*math.tan(math.radians(fov/2))*16/9);cam.clip_start=.075;cam.clip_end=1500;s.camera=ob
    s.render.filepath=str(r/'图集/Phase18'/(series+'-'+label+'.jpg'));bpy.ops.render.render(write_still=True,layer='完整')
