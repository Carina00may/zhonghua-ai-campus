"""Run with the Phase11 campus open. Add editable finish details to existing surfaces."""
import bpy,bmesh,json,math,random
from pathlib import Path
from mathutils import Vector
D=Path(__file__).resolve().parents[1];s=bpy.context.scene;bpy.context.preferences.filepaths.save_version=0
col=bpy.data.collections.new('12 · 校园近景深化');s.collection.children.link(col)
def mesh(name,bm,material):
    data=bpy.data.meshes.new(name);bm.normal_update();bm.to_mesh(data);bm.free();data.materials.append(material)
    o=bpy.data.objects.new(name,data);col.objects.link(o);return o
def bar(bm,center,u,v,length,width,height):
    for vt in bmesh.ops.create_cube(bm,size=1)['verts']:
        a=vt.co.copy();vt.co=center+u*a.x*length+v*a.y*width+Vector((0,0,a.z*height))
def tube(bm,a,b,r):
    axis=b-a;rot=axis.to_track_quat('Z','Y').to_matrix()
    for v in bmesh.ops.create_cone(bm,cap_ends=True,segments=12,radius1=r,radius2=r,depth=axis.length)['verts']:
        v.co=(a+b)/2+rot@v.co
z=Vector((0,0,1));mats=bpy.data.materials
housing=bmesh.new();slats=bmesh.new();pipes=bmesh.new();ties=bmesh.new()
panel=bpy.data.objects['ZHC-003 | P41 白色吸声顶板']
for f in panel.data.polygons:
    if f.normal.z>-.98:continue
    pts=[panel.matrix_world@panel.data.vertices[i].co for i in f.vertices];center=panel.matrix_world@f.center
    u=max((b-a for a,b in zip(pts,pts[1:]+pts[:1])),key=lambda d:d.length).normalized();v=z.cross(u);c=center+u*1.25
    bar(housing,c-z*.012,u,v,1.42,.135,.022)
    for j in range(5):bar(slats,c+v*((j-2)*.021)-z*.028,u,v,1.38,.008,.012)
for o in s.objects:
    if not o.name.startswith('ZHC-003 | 室内线形灯'):continue
    for f in o.data.polygons:
        if f.normal.z<.98:continue
        center=o.matrix_world@f.center
        if center.z>5:continue
        pts=[o.matrix_world@o.data.vertices[i].co for i in f.vertices]
        edge=max((b-a for a,b in zip(pts,pts[1:]+pts[:1])),key=lambda d:d.length)
        u=edge.normalized();v=z.cross(u);c=center+v*.22-z*.092
        for offset in [-.046,.046]:
            a=c+v*offset;tube(pipes,a-edge*.49,a+edge*.49,.021)
        for shift in [-.36,0,.36]:
            a=c+edge*shift;bar(ties,a-z*.026,u,v,.022,.155,.010)
            for side in [-1,1]:tube(ties,a+v*.073*side-z*.02,a+v*.073*side+z*.1,.005)
mesh('ZHC-003 | 顶板线形风口槽',housing,mats['11 防滑脚垫与密封橡胶']);mesh('ZHC-003 | 风口铝翅片',slats,mats['11 细磨铝件'])
mesh('ZHC-003 | 首层线灯侧平行套管',pipes,mats['P2 浅灰烤漆金属']);mesh('ZHC-003 | 成组吊夹',ties,mats['11 细磨铝件'])
# Soil margins at existing trunk positions. Only place a patch if all perimeter probes hit lawn.
rng=random.Random(121);soil=bmesh.new();dg=bpy.context.evaluated_depsgraph_get();roots=[]
lawns=[o for o in s.objects if o.type=='MESH' and any(m and ('草坪' in m.name or '草院' in m.name) for m in o.data.materials) and len(o.data.polygons)<1500]
def lawn(x,y,base):
    best=None
    for o in lawns:
        inv=o.matrix_world.inverted_safe();ok,pt,_,_=o.ray_cast(inv@Vector((x,y,base+.34)),(inv.to_3x3()@(-z)).normalized())
        if ok:
            h=(o.matrix_world@pt).z
            if abs(h-base)<.28:best=h if best is None else max(best,h)
    return best
for o in list(s.objects):
    if not o.name.startswith(('落叶乔木','常绿乔木','幼树')):continue
    x,y,h=o.matrix_world.translation
    if not (-154<x<18 and 18<y<114):continue
    ring=[];r=rng.uniform(.46,.85)
    for i in range(18):
        a=i*math.tau/18;ri=r*rng.uniform(.86,1.1);px=x+ri*math.cos(a);py=y+ri*.78*math.sin(a);pz=lawn(px,py,h)
        if pz is None:break
        ring.append((px,py,pz+.004))
    else:
        ch=lawn(x,y,h)
        if ch is None:continue
        mid=soil.verts.new((x,y,ch+.022));vs=[soil.verts.new(v) for v in ring]
        for i in range(len(vs)):soil.faces.new((mid,vs[i],vs[(i+1)%len(vs)]))
        roots.append([x,y,r])
if roots:mesh('草院树盘 · 不规则露土边',soil,mats['04 · 场边种植土'])
else:soil.free()
finish=json.loads((D/'实时/surface-finish.json').read_text())
for name,(r,g,b,rough) in finish.items():
    m=mats.get(name)
    if not m or not m.use_nodes:continue
    tree=m.node_tree;bs=next(n for n in tree.nodes if n.type=='BSDF_PRINCIPLED');base=bs.inputs['Base Color']
    if base.is_linked:
        source=base.links[0].from_socket;mix=tree.nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=1;mix.inputs[2].default_value=(r,g,b,1);tree.links.new(source,mix.inputs[1]);tree.links.new(mix.outputs[0],base)
    else:base.default_value=tuple(min(1,v*f) for v,f in zip(base.default_value,(r,g,b,1)))
    if not bs.inputs['Roughness'].is_linked:bs.inputs['Roughness'].default_value=rough
    if '软包' in name:
        bs.inputs['Sheen Weight'].default_value=.32
        noise=tree.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=320
        bump=tree.nodes.new('ShaderNodeBump');bump.inputs['Distance'].default_value=.0004;bump.inputs['Strength'].default_value=.22
        tree.links.new(noise.outputs['Fac'],bump.inputs['Height']);tree.links.new(bump.outputs['Normal'],bs.inputs['Normal'])
bpy.ops.object.select_all(action='DESELECT')
for o in col.objects:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(D/'实时/细部12.glb'),use_selection=True,export_animations=False)
with bpy.data.libraries.load(str(D/'资产/ZHI-01.blend'),link=False) as (a,b):b.collections=[n for n in a.collections if n.startswith('ZHI-01')]
proto=b.collections[0];o=bpy.data.objects.new('小知 · 入口展示位',None);s.collection.objects.link(o);o.instance_type='COLLECTION';o.instance_collection=proto;o.location=(74.8,-154.7,.083);o.rotation_euler.z=.40
(D/'核验/校园源模型增量.json').write_text(json.dumps(dict(objects=[o.name for o in col.objects],roots=roots,materials=list(finish),supportSurface='STREET · 层海路街段',robotOrigin=list(o.location)),ensure_ascii=False,indent=2))
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase12.blend'),compress=True)
