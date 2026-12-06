from pathlib import Path
import bpy
from mathutils import Vector
s=bpy.context.scene;out=Path(__file__).resolve().parents[1]
p=Vector((106,169,2.75));q=Vector((48,89,5.8))
d=bpy.data.cameras.new('北岸朝教学组团');o=bpy.data.objects.new('05 北岸朝教学组团',d);bpy.data.collections['05 · 公共空间照明'].objects.link(o)
o.location=p;o.rotation_euler=(q-p).to_track_quat('-Z','Y').to_euler();d.lens=38;d.clip_end=2500
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
