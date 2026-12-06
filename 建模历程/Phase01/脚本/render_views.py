"""Open the campus blend and run with -P; -- --draft renders quick proofs."""
import bpy,json,sys
from pathlib import Path
root=Path(bpy.data.filepath).parent;dst=root/'预览';dst.mkdir(exist_ok=True)
sc=bpy.context.scene
draft='--draft' in sys.argv
if draft:dst=Path('/tmp/zhcamp26/proofs');dst.mkdir(exist_ok=True)
sc.render.resolution_percentage=45 if draft else 100
sc.cycles.samples=4 if draft else 16
# Request Metal only if Blender exposes an available physical device.
try:
 prefs=bpy.context.preferences.addons['cycles'].preferences;prefs.compute_device_type='METAL';prefs.refresh_devices()
 if any(d.type=='METAL' for d in prefs.devices):
  for d in prefs.devices:d.use=d.type=='METAL'
  sc.cycles.device='GPU'
except (TypeError,RuntimeError):pass
cams=json.loads((root/'数据/镜头.json').read_text())
for key,v in cams.items():
 if '--only' in sys.argv and key not in sys.argv[sys.argv.index('--only')+1:]:continue
 sc.camera=bpy.data.objects[v['object']]
 isolated=key.startswith('ZHC-');asset_id=key.split('_')[0]
 for obj in sc.objects:
  if obj.type not in ('MESH','FONT'):continue
  code=obj.get('asset_id')
  obj.hide_render=isolated and code not in (asset_id,'STUDIO')
  if code=='STUDIO':obj.location.z=3.04 if isolated else 0
 sc.render.filepath=str(dst/(key+'.png'));bpy.ops.render.render(write_still=True)
