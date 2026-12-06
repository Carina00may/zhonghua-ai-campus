"""Render matching camera sets. -- --proof DIRECTORY | --beauty | --clay | --single."""
import bpy,json,sys
from pathlib import Path
sc=bpy.context.scene;out=Path(bpy.data.filepath).parent
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else ['--beauty']
proof='--proof' in args
clay='--clay' in args
single='--single' in args
dst=Path(args[args.index('--proof')+1]) if proof else out/('白模' if clay else ('背面与屋顶' if single else '渲染'))
dst.mkdir(parents=True,exist_ok=True)
try:
    prefs=bpy.context.preferences.addons['cycles'].preferences;prefs.compute_device_type='METAL';prefs.refresh_devices()
    if any(d.type=='METAL' for d in prefs.devices):
        for d in prefs.devices:d.use=d.type=='METAL'
        sc.cycles.device='GPU'
except (TypeError,RuntimeError):pass
sc.render.resolution_percentage=25 if proof else 100
sc.render.resolution_x=2560;sc.render.resolution_y=1440
sc.cycles.samples=4 if proof else (8 if clay else 24)
sc.cycles.use_denoising=True;sc.render.image_settings.file_format='PNG'
if clay:
    # Single-colour studio lighting makes reveals and actual frame thickness legible.
    sc.render.engine='BLENDER_WORKBENCH'
    shade=sc.display.shading;shade.light='STUDIO';shade.studio_light='paint.sl'
    shade.color_type='SINGLE';shade.single_color=(.89,.89,.89)
    sc.world.color=(.73,.75,.75);shade.background_type='WORLD';shade.shadow_intensity=.23
    sc.view_settings.view_transform='Standard';sc.view_settings.look='None';sc.view_settings.exposure=.05
    shade.show_shadows=True;shade.show_cavity=True;shade.cavity_type='WORLD';shade.cavity_ridge_factor=.72;shade.cavity_valley_factor=.80
    shade.show_specular_highlight=False;sc.display.render_aa='16'
if single:
    cams=json.loads((out.parent/'Phase01/数据/镜头.json').read_text())
    cams={k:v for k,v in cams.items() if k.startswith('ZHC-') and not k.startswith('ZHC-009')}
else:cams=json.loads((out/'数据/验收机位.json').read_text())
for key,data in cams.items():
    if '--only' in args and key.split('_')[0] not in args[args.index('--only')+1:]:continue
    if key.startswith('R') and '--reference' not in args:continue
    if '--reference' in args and not key.startswith('R'):continue
    if key.startswith('R'):
        dst=out/'实景对照/参考机位';dst.mkdir(parents=True,exist_ok=True)
        sc.render.resolution_x,sc.render.resolution_y=(1080,1440) if data['aspect']=='3:4' else (1440,1080)
    if single:
        sc.render.resolution_percentage=60;sc.cycles.samples=10
    sc.camera=bpy.data.objects[data['object']]
    if single:
        for obj in sc.objects:
            if obj.type!='MESH':continue
            code=obj.get('asset_id');obj.hide_render=code not in (key.split('_')[0],'STUDIO')
            if code=='STUDIO':obj.location.z=3.04
    sc.render.filepath=str(dst/(key+'.png'))
    bpy.ops.render.render(write_still=True)
