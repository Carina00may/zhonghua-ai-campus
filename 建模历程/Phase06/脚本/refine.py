import bpy,bmesh,json,math
from pathlib import Path
from mathutils import Vector
out=Path(__file__).resolve().parents[1];s=bpy.context.scene
pairs=json.loads((out/'核验/面片审计.json').read_text());rows=[]
for a,b,expected in pairs:
 seen=set();ob=bpy.data.objects[b];bm=bmesh.new();bm.from_mesh(ob.data)
 def key(o,face):
  pts=[tuple(round(q,4) for q in o.matrix_world@v.co) for v in face.verts]
  return tuple(sorted(pts)),tuple(round(x,3) for x in (o.matrix_world.to_3x3()@face.normal).normalized())
 if a!=b:
  other=bpy.data.objects[a];bm2=bmesh.new();bm2.from_mesh(other.data);seen.update(key(other,f) for f in bm2.faces);bm2.free()
 discard=[]
 for f in bm.faces:
  k=key(ob,f)
  if k in seen:discard.append(f)
  seen.add(k)
 assert len(discard)==expected,(b,len(discard),expected)
 bmesh.ops.delete(bm,geom=discard,context='FACES');bm.to_mesh(ob.data);bm.free();ob.data.update();rows.append([b,expected])
s.cycles.samples=64;s.cycles.adaptive_threshold=.035;s.cycles.use_animated_seed=False;s.cycles.use_denoising=True;s.cycles.sample_clamp_indirect=4.0;s.cycles.blur_glossy=.8
for cam in bpy.data.cameras:
 if cam.type=='PERSP':cam.clip_start=max(cam.clip_start,.16)
s['第六阶段']='窗梃与阳台重合面清理。电影运镜与室内资产沿用。'
def pt(v):return [round(v.x,5),round(v.z,5),round(-v.y,5)]
def pose(name):
 o=bpy.data.objects[name];p=o.matrix_world.translation;return [pt(p),pt(p+o.matrix_world.to_quaternion()@Vector((0,0,-8)))]
views={}
for k,n in [('元培楼入口柱廊','校准 Y2_P28_柱廊入口'),('元培楼翼间入口','校准 Y3_P31_翼间入口'),('餐厅公共厅','04 15B_起孟楼一层公共厅'),('游泳馆池厅','14_起孟楼池厅'),('思危楼活动厅','04 V2I'),('绿色桁架端脚','校准 Q2_P42_下弦与端脚'),('剧场座区构造','13_座椅构造'),('校门','P2 03_层海路主入口')]:views[k]=pose(n)
(out/'实时/公共空间机位.json').write_text(json.dumps(views,ensure_ascii=False))
s.frame_set(1);s.camera=bpy.data.objects['05 西南低空'];bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Zhonghua_Campus_Phase06.blend'),compress=True)
(out/'核验/主工程修复.json').write_text(json.dumps(dict(faces_removed=rows,objects=len(s.objects),cameras=len([o for o in s.objects if o.type=='CAMERA']),packed_images=sum(bool(i.packed_file) for i in bpy.data.images),images_missing=[i.name for i in bpy.data.images if i.source=='FILE' and not i.packed_file and not Path(bpy.path.abspath(i.filepath)).is_file()],samples=s.cycles.samples),ensure_ascii=False,indent=2))
