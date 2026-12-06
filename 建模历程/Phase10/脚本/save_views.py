from pathlib import Path
import bpy,json,math
from mathutils import Vector
D=Path(__file__).resolve().parents[1];bpy.context.preferences.filepaths.save_version=0
for r in json.loads((D/'实时/摄影机位.json').read_text()):
 name='10 '+r['name'];c=bpy.data.objects.get(name)
 if c is None:
  c=bpy.data.objects.new(name,bpy.data.cameras.new(name));bpy.data.collections['10 摄影机位'].objects.link(c);c.data.clip_end=1700
 p=lambda v:Vector((v[0],-v[2],v[1]));c.location=p(r['eye']);c.rotation_euler=(p(r['at'])-c.location).to_track_quat('-Z','Y').to_euler();c.data.lens=36/(2*math.tan(math.radians(r['fov'])/2)*16/9)
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase10.blend'),compress=True)
