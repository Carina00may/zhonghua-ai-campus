"""Matched Cycles evidence, plus two 4K perspectives. No geometry or lights are saved here."""
import bpy,os,json,sys,math,time
from pathlib import Path
from mathutils import Vector
out=Path(__file__).resolve().parents[1];s=bpy.context.scene
args=sys.argv[sys.argv.index('--')+1:];label=args[0];hero='4K' in args
s.render.engine='CYCLES';p=bpy.context.preferences.addons['cycles'].preferences;p.compute_device_type='METAL';p.refresh_devices()
for d in p.devices:d.use=d.type=='METAL'
s.cycles.device='GPU' if any(d.use for d in p.devices) else 'CPU';s.cycles.samples=15 if hero else 5;s.cycles.use_denoising=True
s.render.resolution_x=3840 if hero else 720;s.render.resolution_y=2160 if hero else 405;s.render.resolution_percentage=100
s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=94
s.render.use_sequencer=False;s.render.use_compositing=False
q=json.loads((out/'实时/机位与室内照明.json').read_text())['facades']
views=json.loads((out/'核验/室内透视机位.json').read_text()); names={x['id']:x['name'] for x in json.loads((out/'实时/buildings.json').read_text())}
dest=out/'展示'/('Cycles 4K' if hero else 'Cycles 同机位');dest.mkdir(exist_ok=True)
cam=bpy.data.objects.new('专项核验相机',bpy.data.cameras.new('专项核验'));s.collection.objects.link(cam);cam.data.lens=26;cam.data.clip_end=1500
for k in views:
    if os.environ.get('CAMPUS_GLASS_BUILDING') and k!=os.environ['CAMPUS_GLASS_BUILDING']:continue
    if hero and k not in ('ZHC-001','ZHC-003'):continue
    if k not in q:
        a=next(x for x in json.loads((out/'实时/buildings.json').read_text()) if x['id']==k);q[k]=[[-254,29,-127],[-208,6,-94]]
    modes=[('日间立面',q[k],1),('室内',views[k],1),('夜间立面',q[k],73)]
    if hero:modes=[('餐厅窗边',views[k],1)] if k=='ZHC-003' else [('宿舍侧立面',q[k],49)]
    for kind,(eye,at),fr in modes:
        path=dest/(names[k]+'_'+label+'_'+kind+'.jpg')
        if path.exists():continue
        s.frame_set(fr);s.camera=cam;a,b=[Vector((x,-z,y)) for x,y,z in (eye,at)];cam.location=a;cam.rotation_euler=(b-a).to_track_quat('-Z','Y').to_euler()
        if kind=='夜间立面':
            sky=s.world.node_tree.nodes.get('Background');sky.inputs['Strength'].default_value=.13
            for o in s.objects:
                if o.type=='LIGHT' and o.data.type=='SUN':o.data.energy=.035
        s.render.filepath=str(path);t=time.monotonic();bpy.ops.render.render(write_still=True,layer='完整');print('EVIDENCE',path.name,round(time.monotonic()-t,1),flush=True)
