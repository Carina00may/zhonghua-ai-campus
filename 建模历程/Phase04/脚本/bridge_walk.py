"""Add the continuous crossing, sampling the existing ramps for eye height. Run in Blender."""
import json, math, bpy
from mathutils import Vector
def add_bridge_walk():
    s=bpy.context.scene
    scale=.28157559427015827
    origin=Vector(((2219-1180)*scale,(555-320)*scale))
    angle=math.radians(84.8);forward=Vector((math.cos(angle),math.sin(angle)))
    side=Vector((-forward.y,forward.x))
    points=[];zs=[]
    for x,h in [(-7.7,.075),(-6,.075),(25,1.7),(84,1.7),(115,.075),(145,.075)]:
        p=origin+forward*x+side*4.85;points.append(tuple(p));zs.append(h+1.65)
    name='04 漫游 碧庭路桥南向北'
    if bpy.data.objects.get(name):return
    ob=bpy.data.objects.new(name,bpy.data.cameras.new(name));bpy.data.collections['04 · 校园校验镜头'].objects.link(ob)
    ob.data.lens=28;ob.data.clip_end=1500;length=0;coords=[Vector((*p,z)) for p,z in zip(points,zs)]
    for i,co in enumerate(coords):
        if i:length+=(coords[i]-coords[i-1]).length
        f=100+round(length/1.42*24);ob.location=co
        # Keep a level horizon while eye elevation follows the bridge deck.
        ob.rotation_euler=Vector((*forward,0)).to_track_quat('-Z','Y').to_euler()
        ob.keyframe_insert('location',frame=f);ob.keyframe_insert('rotation_euler',frame=f)
    for fc in ob.animation_data.action.fcurves:
        for key in fc.keyframe_points:key.interpolation='LINEAR'
    ob['walk_points']=json.dumps(points);ob['walk_eye_z']=json.dumps(zs);ob['start_frame']=100;ob['last_frame']=f;ob['eye_above_nominal_ground_m']=1.65;s.frame_set(1)
if __name__=='__main__':
    add_bridge_walk();bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
