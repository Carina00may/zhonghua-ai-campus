from pathlib import Path
from mathutils import Vector
import bpy
D=Path(__file__).resolve().parents[1];s=bpy.context.scene
s.render.resolution_percentage=90;s.cycles.samples=20
out=D/'展示/机器人设计';out.mkdir(exist_ok=True)
for title,pos in [('正面',(0,-2.3,.42)),('左侧',(-2.3,0,.42)),('后侧',(.9,1.45,.96))]:
    s.camera.location=pos;s.camera.rotation_euler=(Vector((0,0,.37))-s.camera.location).to_track_quat('-Z','Y').to_euler()
    s.render.filepath=str(out/(title+'.png'));bpy.ops.render.render(write_still=True)
