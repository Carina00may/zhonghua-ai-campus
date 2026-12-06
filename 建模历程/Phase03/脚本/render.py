import bpy,sys,math,os
from pathlib import Path
out=Path(__file__).resolve().parents[1];sc=bpy.context.scene
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
proof='proof' in args;before='before' in args;dst=Path(os.getenv('CAMPUS_PREVIEW_DIR',str(out/'渲染')))
dst.mkdir(exist_ok=True,parents=True)
prefs=bpy.context.preferences.addons['cycles'].preferences
try:
    prefs.compute_device_type='METAL';prefs.refresh_devices()
    for d in prefs.devices:d.use=d.type=='METAL'
    if any(d.use for d in prefs.devices):sc.cycles.device='GPU'
except RuntimeError:pass
from mathutils import Vector
import json
if before:
    from mathutils import Matrix
    for n,cam in json.loads((out/'资料/剧场对照相机.json').read_text()).items():
        d=bpy.data.cameras.new(n);ob=bpy.data.objects.new(n,d);sc.collection.objects.link(ob);ob.matrix_world=Matrix(cam['matrix']);d.lens=cam['lens']
    for n,(pos,at,lens) in json.loads((out/'资料/校准相机.json').read_text()).items():
        d=bpy.data.cameras.new(n);ob=bpy.data.objects.new(n,d);sc.collection.objects.link(ob);ob.location=pos;ob.rotation_euler=(Vector(at)-Vector(pos)).to_track_quat('-Z','Y').to_euler();d.lens=lens
studio='资产' in Path(bpy.data.filepath).parts
cams=[o for o in sc.objects if o.type=='CAMERA' and o.name[:2].isdigit() and o.name[2:3]=='_']
if not studio:cams+=[bpy.data.objects['P2 01_校园鸟瞰']]
if studio:
    bpy.ops.mesh.primitive_plane_add(size=1500,location=(40,15,-2.05));plate=bpy.context.object
    mat=bpy.data.materials.new('剖面背景');mat.diffuse_color=(.23,.24,.24,1);plate.data.materials.append(mat)
for o in sorted(cams,key=lambda o:o.name):
    key=o.name.removeprefix('P2 ');i=int(key[:2])
    if not any(str(i)==t for t in args) and 'all' not in args:continue
    mode= '纵剖' if i==9 else '拆顶' if i==12 else '完整'
    if not before:
        bpy.context.window.view_layer=sc.view_layers[mode]
        for l in sc.view_layers:l.use=l.name==mode
    sc.camera=o;sc.frame_set({5:2,6:2,7:3,8:2,9:2,10:4,12:2,13:2}.get(i,1))
    if studio and i==9:
        # A shallow orthographic view needs room in front of the ground plane
        # for every ray, including those at the bottom of the image.
        o.location+=o.rotation_euler.to_matrix()@Vector((0,0,480))
        o.data.clip_end=2400
    sc.render.resolution_x=640 if proof else (3840 if i in (2,9) else 2560);sc.render.resolution_y=sc.render.resolution_x*9//16;sc.render.resolution_percentage=100
    sc.cycles.samples=5 if proof else (24 if i in (5,6,7,8,14) else 16)
    sc.cycles.use_auto_tile=True;sc.cycles.tile_size=384
    if os.getenv('CAMPUS_CPU'):sc.cycles.device='CPU'
    if os.getenv('CAMPUS_WIDTH'):
        sc.render.resolution_x=int(os.environ['CAMPUS_WIDTH']);sc.render.resolution_y=sc.render.resolution_x*9//16
    sc.cycles.use_denoising=True;sc.cycles.max_bounces=7
    sc.render.filepath=str(dst/(key+'.png'));bpy.ops.render.render(write_still=True,layer=bpy.context.window.view_layer.name)
