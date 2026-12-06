"""Run on the saved campus blend. Creates a separate exterior GLB for runtime trials."""
from pathlib import Path
import bpy
root=Path(bpy.data.filepath).parent
dst=root/'实时';dst.mkdir(exist_ok=True)
skip={'STUDIO'}
for ob in list(bpy.context.scene.objects):
 coll={c.name[:2] for c in ob.users_collection}
 if ob.type in ('CAMERA','LIGHT','CURVE') or '99' in coll or ob.get('asset_id') in skip or '细部' in ob.name:
  bpy.data.objects.remove(ob,do_unlink=True);continue
 if '植栽冠幅' in ob.name:
  m=ob.modifiers.new('树冠简化','DECIMATE');m.ratio=.23
 if '外廊栏杆' in ob.name or '外廊扶手' in ob.name:
  bpy.data.objects.remove(ob,do_unlink=True)
bpy.ops.export_scene.gltf(filepath=str(dst/'Zhonghua_Campus_Exterior.glb'),export_format='GLB',export_apply=True,export_extras=True,export_animations=False,export_yup=True)
