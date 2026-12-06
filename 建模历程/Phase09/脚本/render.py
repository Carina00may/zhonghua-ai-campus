"""Architectural stills from the editable master."""
from pathlib import Path
import bpy,os
out=Path(__file__).resolve().parents[1]/'展示';s=bpy.context.scene
s.render.engine='CYCLES';s.cycles.samples=int(os.getenv('SAMPLES','16'));s.cycles.use_denoising=True;s.cycles.max_bounces=5;s.cycles.diffuse_bounces=2;s.cycles.glossy_bounces=2;s.cycles.use_auto_tile=False
p=bpy.context.preferences.addons['cycles'].preferences
try:
    p.compute_device_type='METAL';p.refresh_devices()
    for d in p.devices:d.use=d.type=='METAL'
    s.cycles.device='GPU' if any(d.use for d in p.devices) else 'CPU'
except TypeError:pass
s.render.resolution_x=3840;s.render.resolution_y=2160;s.render.resolution_percentage=int(os.getenv('SCALE','100'))
s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=94
s.render.use_sequencer=False;s.render.use_compositing=False
ns={};exec(bpy.data.texts['07 环境预设.py'].as_string(),ns)
for name in os.getenv('SHOTS','二层图书馆,通景书架,三层篮球场,一层休闲厅,完整建筑,赛艇器材,赛艇码头').split(','):
    ns['environment']('秋季',9.4 if name!='赛艇码头' else 16.4,'晴天',.16)
    camera_name='04 01_校园东南鸟瞰' if name=='校园鸟瞰' else '09 '+name
    s.camera=bpy.data.objects[camera_name];s.render.filepath=str(out/('建筑摄影_'+name+'.jpg'));bpy.ops.render.render(write_still=True,layer='完整')
