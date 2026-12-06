"""Open either campus and render the documented cameras. -- proof | before | hd [camera prefixes]."""
import sys,time
from pathlib import Path
sys.dont_write_bytecode=True;sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import *
from views import cameras
args=sys.argv[sys.argv.index('--')+1:];mode=args[0];keys=args[1:];isbefore='Phase03' in bpy.data.filepath
if isbefore:
    cameras()
    from interior_review import cameras as interior_cameras
    interior_cameras()
s=sc;s.frame_set(1);s.render.engine='CYCLES';s.cycles.use_denoising=True;s.cycles.max_bounces=6;s.cycles.transmission_bounces=5
s.cycles.samples=4 if mode=='proof' else 14 if mode=='hd' else 10
s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.075 if mode=='hd' else .12
try:
    prefs=bpy.context.preferences.addons['cycles'].preferences;prefs.compute_device_type='METAL';prefs.refresh_devices()
    for d in prefs.devices:d.use=d.type=='METAL'
    if any(d.use for d in prefs.devices):s.cycles.device='GPU'
except RuntimeError:pass
bpy.context.window.view_layer=s.view_layers['完整']
for l in s.view_layers:l.use=l.name=='完整'
out=Path('/tmp/zh4/proof') if mode=='proof' else OUT/('对照/旧模型' if isbefore else '渲染');out.mkdir(parents=True,exist_ok=True)
s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG'
for ob in sorted(list(sc.objects),key=lambda o:o.name):
    if ob.type!='CAMERA' or not ob.name.startswith('04 '):continue
    key=ob.name[3:]
    if key.startswith('·'):continue
    if keys and not any(key.startswith(k) for k in keys):continue
    if isbefore and not key.startswith(('P','V2I')):continue
    route=key.startswith('漫游')
    if route and key!='漫游 教学街至起孟楼':continue
    for j in ([.07,.39,.76,.95] if route else [None]):
        fname=key if not route else '16_漫游_'+str(round(j*100)).zfill(2)
        dest=out/(fname+'.png')
        if dest.exists():continue
        if route:s.frame_set(round(100+j*(ob['last_frame']-100)))
        else:s.frame_set(1)
        xy=ob.get('aspect',[16,9]);wide=520 if mode=='proof' else (1280 if isbefore or key.startswith(('P','V2I')) else 2560)
        s.render.resolution_x=round(wide*xy[0]/max(xy));s.render.resolution_y=round(wide*xy[1]/max(xy))
        s.camera=ob;s.render.filepath=str(dest);t=time.monotonic()
        bpy.ops.render.render(write_still=True,layer='完整')
        print('SHOT',fname,round(time.monotonic()-t,2),flush=True)

if mode=='hd' and not keys:
    s.frame_set(1);s.camera=bpy.data.objects['04 05_起孟楼与广场']
    sky=s.world.node_tree.nodes['Background'];sky.inputs[1].default_value=.33
    sun=next(o for o in sc.objects if o.type=='LIGHT' and o.data.type=='SUN');sun.data.energy=.65;sun.data.angle=math.radians(17)
    s.render.resolution_x=2560;s.render.resolution_y=1440;s.render.filepath=str(out/'17_起孟楼阴天光照测试.png')
    bpy.ops.render.render(write_still=True,layer='完整')
