"""Restore the diffuser mesh that was left out of the auditorium export; fit metal housings to the dining lights."""
import bpy,bmesh,json
from pathlib import Path
from mathutils import Vector
D=Path(__file__).resolve().parents[1];s=bpy.context.scene;bpy.context.preferences.filepaths.save_version=0
def export(objects,file):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(D/'实时'/file),use_selection=True,export_format='GLB',export_yup=True,export_animations=False,export_apply=True)
o=bpy.data.objects['圆形漫射灯面 · 设计图']
export([o],'剧场灯面.glb')
c=bpy.data.collections['11 入口与首层顶棚 · 安装构件']
p=bpy.data.objects.get('ZHC-003 | 线灯铝罩与吊顶连接')
if not p:
    bm=bmesh.new()
    def bar(center,u,v,l,w,h):
        for vert in bmesh.ops.create_cube(bm,size=1)['verts']:
            a=vert.co.copy();vert.co=center+u*(a.x*l)+v*(a.y*w)+Vector((0,0,a.z*h))
    count=0
    for source in s.objects:
        if not source.name.startswith('ZHC-003 | 室内线形灯'):continue
        for f in source.data.polygons:
            if f.normal.z<.98:continue
            pts=[source.matrix_world@source.data.vertices[i].co for i in f.vertices]
            e=max((b-a for a,b in zip(pts,pts[1:]+pts[:1])),key=lambda v:v.length);u=e.normalized();v=Vector((-u.y,u.x,0))
            center=source.matrix_world@f.center
            bar(center+Vector((0,0,.0085)),u,v,e.length+.018,.123,.017)
            for side in [-1,1]:
                bar(center+v*side*.057+Vector((0,0,-.020)),u,v,e.length+.01,.009,.045)
            count+=1
    me=bpy.data.meshes.new('灯具挤出铝型材');bm.to_mesh(me);bm.free();me.materials.append(bpy.data.materials['11 细磨铝件'])
    p=bpy.data.objects.new('ZHC-003 | 线灯铝罩与吊顶连接',me);c.objects.link(p);m=p.modifiers.new('收边','BEVEL');m.width=.0014;m.segments=2
    p['已匹配线灯']=count
export(list(c.objects),'近景安装件.glb')
bpy.data.libraries.write(str(D/'资产/入口与吸声顶板安装件.blend'),{c},fake_user=True,compress=True)
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase11.blend'),compress=True)
