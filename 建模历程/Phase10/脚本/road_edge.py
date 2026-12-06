"""Continue the surveyed street profile at its existing outer edge, with the photographed road markings."""
import bpy,math,json
from pathlib import Path
from mathutils import Vector
D=Path(__file__).resolve().parents[1];s=bpy.context.scene;bpy.context.preferences.filepaths.save_version=0
c=bpy.data.collections.new('10 层海路 · 校门街沿与标线');s.collection.children.link(c)
def part(name,faces,m):
    vs=[];fs=[]
    for face in faces:
        coords=list(face)
        if (Vector(coords[1])-Vector(coords[0])).cross(Vector(coords[2])-Vector(coords[1])).z<0:coords.reverse()
        n=len(vs);vs+=coords;fs.append(tuple(n+i for i in range(len(coords))))
    me=bpy.data.meshes.new(name);me.from_pydata(vs,[],fs);me.update();me.materials.append(m);o=bpy.data.objects.new(name,me);c.objects.link(o);return o
def m(name,h):
    a=bpy.data.materials.new(name);a.use_nodes=True;rgb=tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4))+(1,);a.diffuse_color=rgb;b=a.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=rgb;b.inputs['Roughness'].default_value=.84;return a
# The source road perimeter bends through the entrance. Follow all vertices instead of projecting a rectangular overlay through it.
edge=[(46.460,-221.037),(81.938,-168.945),(96.580,-151.206),(130.088,-133.748),(166.411,-123.612)]
outer=[]
for i,x in enumerate(edge):
    tangent=Vector(edge[min(i+1,len(edge)-1)])-Vector(edge[max(0,i-1)]);tangent.normalize();outer.append(Vector((tangent.y,-tangent.x)))
def point(i,d,z):
    p=Vector(edge[i])+outer[i]*d;return (p.x,p.y,z)
def strip(lo,hi,z0,z1):return [[point(i,lo,z0),point(i,hi,z1),point(i+1,hi,z1),point(i+1,lo,z0)] for i in range(len(edge)-1)]
part('层海路 · 对侧路缘石',strip(0,.22,.083,.155),bpy.data.materials['10 粗磨花岗石'])
part('层海路 · 沿街步道',strip(.22,2.95,.155,.106),bpy.data.materials['P2 浅灰板铺步道'])
part('层海路 · 绿带顺接外侧地形',strip(2.95,6.75,.106,-.242),bpy.data.materials['04 · 秋草与裸土'])
paint=m('10 道路标漆 · 低饱和黄色','BBA35B');white=m('10 道路标漆 · 暖白','C9C8B6')
part('层海路 · 成对中心线',strip(-9.46,-9.36,.089,.089)+strip(-9.15,-9.05,.089,.089),paint)
faces=[]
for i in range(len(edge)-1):
    lo,hi=Vector(point(i,-4.30,.089)),Vector(point(i+1,-4.30,.089));v=hi-lo;L=v.length;u=v.normalized();n=Vector((u.y,-u.x,0))*.052
    for j in range(1,int(L)-2,8):
        a=lo+u*j;b=lo+u*(j+2.5);faces.append([a-n,a+n,b+n,b-n])
part('层海路 · 车道间断线',faces,white)
bpy.ops.object.select_all(action='DESELECT')
for o in c.objects:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(D/'实时/forecourt.glb'),use_selection=True,export_format='GLB',export_yup=True,export_animations=False)
# Keep the standalone entrance asset useful as a complete local scene.
gate=bpy.data.collections['10 入口 · 铭牌、门卫及门禁'];trees=bpy.data.collections['10 主入口街沿 · 新植乔木及修剪植带']
bpy.data.libraries.write(str(D/'资产/校门与双语铭牌.blend'),{c,gate,trees},fake_user=True,compress=True)
text=bpy.data.texts['10 机位参数.json'];text.clear();text.write((D/'实时/摄影机位.json').read_text())
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase10.blend'),compress=True)
