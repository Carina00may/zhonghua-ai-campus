"""Render the two original Phase08 chapter cameras for a source-file review."""
from pathlib import Path
import bpy,os
out=Path(__file__).resolve().parents[1]
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=18
scene.cycles.use_denoising=True
scene.cycles.device='CPU'
prefs=bpy.context.preferences.addons['cycles'].preferences
try:
    prefs.compute_device_type='METAL';prefs.refresh_devices()
    for device in prefs.devices:device.use=device.type=='METAL'
    if any(d.use for d in prefs.devices):scene.cycles.device='GPU'
except TypeError:pass
scene.render.threads_mode='FIXED';scene.render.threads=2
scene.render.resolution_x=1920;scene.render.resolution_y=1080;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='JPEG';scene.render.image_settings.quality=94
scene.render.use_sequencer=False;scene.render.use_compositing=False
ns={};exec(bpy.data.texts['07 环境预设.py'].as_string(),ns)
for name,tag,hour in [('08 开场 · 起孟楼 · 晨光','起孟楼晨光',7.2),('08 日常 · 餐厅 · 窗边席位','餐厅窗边',15.2)]:
    if os.getenv('CAMPUS_FRAME') and os.environ['CAMPUS_FRAME']!=tag:continue
    ns['environment']('秋季',hour,'晴天',.18)
    scene.camera=bpy.data.objects[name]
    scene.render.filepath=str(out/'核验/Cycles'/(tag+'.jpg'))
    bpy.ops.render.render(write_still=True,layer='完整')
