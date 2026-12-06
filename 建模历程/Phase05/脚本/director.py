"""Make a 36-second Blender camera track. Export the same evaluated transforms for WebGL."""
import bpy,json,math
from pathlib import Path
from mathutils import Vector
out=Path(__file__).resolve().parents[1];s=bpy.context.scene
collection=bpy.data.collections.new('05 · 展示运镜');s.collection.children.link(collection)
shots=[('开场鸟瞰','05 西南低空',16,6),('教学街','04 07_教学街',1.15,.38),('宿舍侧长翼','校准 Y1_P39_宿舍侧长翼',1.7,.7),('绿色桁架','04 05_起孟楼与广场',1.35,.8),('河桥','04 09_朱雀河与碧庭路桥',1.15,.5),('剧场前场','04 06_山峰剧场前场',.85,.35),('观众厅','06_观众厅全景',.12,.10),('河侧鸟瞰','05 河侧低空',-15,-7)]
def vec(v):return [round(v.x,5),round(v.z,5),round(-v.y,5)]
def pose(o):
    p=o.matrix_world.translation;q=p+o.matrix_world.to_quaternion()@Vector((0,0,-6));return [vec(p),vec(q)]
views={}
for key,c in [('ZHC-001','校准 Y1_P39_宿舍侧长翼'),('ZHC-002','04 07_教学街'),('ZHC-003','04 05_起孟楼与广场'),('ZHC-004','05 P02 提高机位复算'),('ZHC-005','P2 09_炎培楼'),('ZHC-006','17_芒种楼入口'),('ZHC-007','18_谷雨楼入口'),('ZHC-008','04 06_山峰剧场前场'),('ZHC-009','04 10B_从跑道回看校园')]:
    o=bpy.data.objects[c];eye,look=pose(o);# rotate around the facade at a useful inspection distance
    p=Vector(eye);q=p+(Vector(look)-p).normalized()*22;views[key]=[eye,list(q)]
def lamp(o):
    return {'pos':vec(o.matrix_world.translation),'power':round(o.data.energy),'color':list(o.data.color),'name':o.name}
(out/'实时/机位与室内照明.json').write_text(json.dumps({'facades':views,'lights':[lamp(o) for o in s.objects if o.type=='LIGHT' and o.name.startswith(('门厅漫射','顶棚漫射','座区反射','台口展示'))]},ensure_ascii=False))
cam=bpy.data.objects.new('05 校园展示 · 36秒',bpy.data.cameras.new('05 展示镜头'));collection.objects.link(cam);cam.data.clip_end=3000
start=6001;dur=108;frames=[];checks=[]
for i,(label,ref,travel,slide) in enumerate(shots):
    src=bpy.data.objects[ref];rot=src.matrix_world.to_quaternion();orig=src.matrix_world.translation;fwd=rot@Vector((0,0,-1));right=rot@Vector((1,0,0))
    at=orig+fwd*(140 if i in (0,7) else 18 if i!=6 else 10)
    for j in range(dur):
        t=j/(dur-1);t=t*t*(3-2*t);p=orig+fwd*(travel*t)+right*(slide*(t-.5))
        r=(at-p).to_track_quat('-Z','Y');fr=start+i*dur+j;cam.location=p;cam.rotation_euler=r.to_euler();cam.data.lens=src.data.lens
        cam.keyframe_insert('location',frame=fr);cam.keyframe_insert('rotation_euler',frame=fr);cam.data.keyframe_insert('lens',frame=fr)
        frames.append([vec(p),vec(at),round(math.degrees(2*math.atan(36*9/16/(2*src.data.lens))),4),int(i==6)])
    a=orig-right*slide*.5;b=orig+fwd*travel+right*slide*.5
    hit=s.ray_cast(bpy.context.evaluated_depsgraph_get(),a,(b-a).normalized(),distance=(b-a).length)
    checks.append([label,start+i*dur,start+(i+1)*dur-1,hit[4].name if hit[0] else None])
for action in [cam.animation_data.action,cam.data.animation_data.action]:
    for fc in action.fcurves:
        for k in fc.keyframe_points:k.interpolation='LINEAR'
cam['镜头表']=json.dumps(checks,ensure_ascii=False);cam['fps']=24;s.frame_end=start+len(frames)-1;s.frame_set(1)
(out/'实时/运镜.json').write_text(json.dumps(frames,separators=(',',':')))
(out/'核验/运镜净空.json').write_text(json.dumps(checks,ensure_ascii=False,indent=2))
bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
