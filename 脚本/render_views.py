"""Render the exact saved presentation camera and real-time environment for each plate."""
from pathlib import Path
import bpy,os,json
D=Path(__file__).resolve().parents[1];s=bpy.context.scene
s.render.engine='CYCLES';s.cycles.samples=int(os.getenv('SAMPLES','10'));s.cycles.use_denoising=True;s.cycles.max_bounces=5;s.cycles.diffuse_bounces=2;s.cycles.glossy_bounces=3;s.cycles.use_auto_tile=False
p=bpy.context.preferences.addons['cycles'].preferences
try:
    p.compute_device_type='METAL';p.refresh_devices()
    for d in p.devices:d.use=d.type=='METAL'
    s.cycles.device='GPU' if any(d.use for d in p.devices) else 'CPU'
except TypeError:pass
s.render.resolution_x=int(os.getenv('WIDTH','1152'));s.render.resolution_y=s.render.resolution_x*9//16;s.render.resolution_percentage=100;s.render.use_sequencer=False;s.render.use_compositing=False
s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=94
ns={};exec(bpy.data.texts['07 环境预设.py'].as_string(),ns)
dst=D/'展示/Blender14';dst.mkdir(exist_ok=True)
for row in json.loads((D/'实时/摄影机位.json').read_text()):
    if os.getenv('NAMES') and row['name'] not in os.environ['NAMES'].split(','):continue
    ns['environment'](row['season'],row['hour'],row['weather'],.16)
    s.camera=bpy.data.objects['10 '+row['name']];s.view_settings.exposure=.17+float(s.camera.get('摄影曝光补偿_EV',0));s.render.filepath=str(dst/(row['name']+'.jpg'))
    if not os.getenv('FORCE') and Path(s.render.filepath).exists():continue
    bpy.ops.render.render(write_still=True,layer='完整')
