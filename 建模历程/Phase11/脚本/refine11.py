"""Run in Blender with the phase 10 master open. Distances in metres."""
import bpy, bmesh, math, json, re
from mathutils import Vector
from pathlib import Path
from math import cos, sin, pi
D=Path(__file__).resolve().parents[1]
sc=bpy.context.scene
bpy.context.preferences.filepaths.save_version=0
mats=bpy.data.materials
def material(name,color,rough,metal=0):
    m=mats.new(name);m.use_nodes=True
    b=m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value=(*color,1);m.diffuse_color=(*color,1)
    b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough
    return m
rubber=material('11 防滑脚垫与密封橡胶',(.026,.029,.026),.86)
alloy=material('11 细磨铝件',(.42,.44,.44),.36,.78)
lens=material('11 灯具磨砂透镜',(.83,.83,.76),.48)
bs=lens.node_tree.nodes.get('Principled BSDF')
bs.inputs['Emission Color'].default_value=(1,.92,.77,1);bs.inputs['Emission Strength'].default_value=.38
class Parts:
    def __init__(self):
        self.v=[];self.f=[];self.mi=[]
    def rings(self,rings,slot):
        start=len(self.v);n=len(rings[0]);k=len(rings)
        for ring in rings:self.v.extend(ring)
        self.f.append(list(reversed(range(start,start+n))))
        for j in range(k-1):
            a=start+j*n
            for i in range(n):
                t=(i+1)%n
                self.f.append([a+i,a+t,a+t+n,a+i+n])
        self.f.append(list(range(start+(k-1)*n,start+k*n)));self.mi.extend([slot]*(2+(k-1)*n))
    def tube(self,a,b,r,slot=0,end=None,sides=12):
        a,b=Vector(a),Vector(b);axis=(b-a).normalized()
        u=axis.cross(Vector((0,0,1)) if abs(axis.z)<.9 else Vector((1,0,0))).normalized()
        v=axis.cross(u)
        self.rings([[p+rad*(u*cos(i*2*pi/sides)+v*sin(i*2*pi/sides)) for i in range(sides)] for p,rad in [(a,r),(b,end or r)]],slot)
    def mesh(self,name,materials):
        me=bpy.data.meshes.new(name);me.from_pydata(self.v,[],self.f);me.update()
        for m in materials:me.materials.append(m)
        for p,i in zip(me.polygons,self.mi):p.material_index=i
        bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(me);bm.free()
        return me
def rounded(w,d,rad,n=5):
    return [(x+rad*cos(t),y+rad*sin(t)) for j,(x,y) in enumerate([(w/2-rad,d/2-rad),(-w/2+rad,d/2-rad),(-w/2+rad,-d/2+rad),(w/2-rad,-d/2+rad)]) for i in range(n+1) for t in [(j+i/n)*pi/2]]
def chair(low=False):
    p=Parts();steps=2 if low else 5;sides=6 if low else 10
    for x in [-1,1]:
        for y in [-1,1]:
            foot=Vector((x*.182,y*.178,0));knee=Vector((x*.154,y*.15,.435))
            p.tube(foot,foot.lerp(knee,.03),.0125,1,sides=sides);p.tube(foot.lerp(knee,.03),knee,.0108,0,.013,sides)
        p.tube((x*.154,-.15,.419),(x*.154,.15,.419),.012,sides=sides)
        p.tube((x*.156,.15,.425),(x*.156,.18,.713),.011,0,.010,sides)
    for y in [-.143,.143]:p.tube((-.154,y,.415),(.154,y,.415),.012,sides=sides)
    # A shallow pressed shell with a rolled perimeter and a back that wraps toward the shoulders.
    def zseat(x,y):return .446+.010*(x/.212)**2+.005*(y/.2)**2
    p.rings([[(x,y,zseat(x,y)+h) for x,y in rounded(w,d,r,steps)] for h,w,d,r in [(-.013,.417,.397,.043),(-.009,.425,.405,.046),(-.003,.425,.405,.047),(0,.418,.398,.046)]],0)
    # Midline profiles define the continuous curved front and rear of the thin backrest.
    profiles=[]
    for yoff in [0,.012]:
        ring=[]
        for x,z in rounded(.392,.174,.043,steps):
            z+=.69;ring.append((x,.17+.075*(z-.60)-.032*(x/.20)**2+yoff,z))
        profiles.append(ring)
    p.rings(profiles,0)
    return p.mesh('11 餐椅'+('远景' if low else '弧背成型壳'),[mats['07 餐椅黄色粉末涂层'],rubber])
def table():
    p=Parts()
    p.rings([[(x,y,z) for x,y in rounded(w,d,.026)] for z,w,d in [(.718,1.54,.75),(.722,1.55,.76),(.745,1.55,.76),(.75,1.54,.75)]],0)
    for x in [-.68,.68]:
        for y in [-.294,.294]:
            p.tube((x,y,0),(x,y,.012),.019,2)
            p.tube((x,y,.012),(x,y,.718),.017,1,.019)
        p.tube((x,-.294,.687),(x,.294,.687),.015,1)
    for y in [-.294,.294]:p.tube((-.68,y,.691),(.68,y,.691),.017,1)
    return p.mesh('11 餐桌封边与底架',[mats['07 白蜡木层压板'],mats['07 餐桌绿脚'],rubber])
def replace_prototype(name,new):
    old=bpy.data.objects[name].data;old.user_remap(new)
    return bpy.data.objects[name]
chairs=replace_prototype('餐椅',chair());tables=replace_prototype('餐桌',table())
# Geometry is shared across every placement. Keep normals flat on broad faces and smooth around tube walls.
def smooth_tubes(mesh):
    bm=bmesh.new();bm.from_mesh(mesh);bm.normal_update()
    for f in bm.faces:f.smooth=True
    for e in bm.edges:e.smooth=e.is_manifold and e.calc_face_angle()<.76
    bm.to_mesh(mesh);bm.free()
for obj in [chairs,tables]:smooth_tubes(obj.data)
def export(items,name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in items:o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(D/name),use_selection=True,export_format='GLB',export_yup=True,export_animations=False,export_extras=False)
def collection(name):
    c=bpy.data.collections.new(name);sc.collection.children.link(c);return c
def obj(name,mesh,c):
    o=bpy.data.objects.new(name,mesh);c.objects.link(o);return o
details=collection('11 入口与首层顶棚 · 安装构件')
E=Vector((cos(math.radians(55)),sin(math.radians(55)),0));N=Vector((E.y,-E.x,0))
def G(x,y,z):return Vector((73.209655,-149.79822,z))+E*x+N*y
seal=Parts();pins=Parts();wheels=Parts()
for x in [-19.40,-18.35,-17.22,-16.12,-15.29]:
    for dx in [-.034,.034]:
        seal.tube(G(x+dx,.397,1.195),G(x+dx,.397,2.73),.0045,sides=8)
for z in [1.197,2.332,2.389,2.732]:
    seal.tube(G(-19.41,.397,z),G(-15.30,.397,z),.0045,sides=8)
for j in range(10):
    x=-14.88+j*.43+.215
    pins.tube(G(x,-.605,.96),G(x,-.48,.96),.027,sides=12)
    pins.tube(G(x,-.48,.96),G(x,-.473,.96),.021,sides=8)
for x in [-14.88,-14.02,-13.16,-12.30,-11.44,-10.58]:
    wheels.tube(G(x,-.60,.232),G(x,-.50,.232),.092,0,sides=16)
    pins.tube(G(x,-.61,.232),G(x,-.49,.232),.035)
    pins.tube(G(x,-.55,.233),G(x,-.55,.40),.020)
for n,p,m in [('门卫窗压条',seal,rubber),('伸缩门轴套及轮叉',pins,alloy),('伸缩门滚轮',wheels,rubber)]:
    obj('校门 · '+n,p.mesh(n,[m]),details)
panel=bpy.data.objects['ZHC-003 | P41 白色吸声顶板'];ring,light=Parts(),Parts()
for f in panel.data.polygons:
    if f.normal.z>-.98:continue
    c=panel.matrix_world@f.center
    ring.tube(c-Vector((0,0,.012)),c+Vector((0,0,.002)),.061,sides=24)
    light.tube(c-Vector((0,0,.014)),c-Vector((0,0,.012)),.046,sides=24)
for n,p,m in [('吸声顶板嵌灯压圈',ring,alloy),('吸声顶板嵌灯透镜',light,lens)]:
    obj('ZHC-003 | '+n,p.mesh(n,[m]),details)
export(details.objects,'实时/近景安装件.glb')
bpy.data.libraries.write(str(D/'资产/入口与吸声顶板安装件.blend'),{details},fake_user=True,compress=True)
# Editable prototypes can be appended as objects without importing the campus.
bpy.data.libraries.write(str(D/'资产/餐厅桌椅.blend'),{chairs,tables},fake_user=True,compress=True)
tmp=collection('11 导出暂存')
near=[obj(o.name+'__11',o.data,tmp) for o in (chairs,tables)]
far=obj('餐椅__LOD',chair(True),tmp)
export([*near,far],'资产/餐厅原型.glb')
# Capture evaluated edge geometry in each source object's LOCAL coordinates.
# The pack step retains the existing node transforms, texture slots and baked vertex colours.
def bevel(name):
    if name.startswith('校门 ·') and any(t in name for t in ['窗框','低檐','门禁端柱','落地收边']):return .004
    if any(t in name for t in ['正面箱形弦杆','侧向回接弦杆','节点箱形立柱','进深方向通长端斜腿','三组V形腹杆','端脚底板']):return .006
    if any(t in name for t in ['拉手','竖梃','通高幕墙 · 横档','栏杆扶手','梯扶手','梯井护栏','露台轻栏','端廊梯扶手']):return .002
    if any(t in name for t in ['P41 公共厅灰色框架','P41 公共厅框架横梁','P41 白色吸声','P41 公共休息长凳面','P41 公厅右侧可见梯段','浮码头与接岸坡道','八支单桨_码头支架']):return .003
    return 0
selected=[]
for o in sc.objects:
    d=bevel(o.name)
    if not d or o.type!='MESH' or len(o.data.polygons)>4000 or len(o.data.materials)!=1:continue
    bev=next((m for m in o.modifiers if m.type=='BEVEL'),None) or o.modifiers.new('11 构件收边','BEVEL')
    bev.width=d;bev.segments=3;bev.limit_method='ANGLE';bev.harden_normals=True
    selected.append(o)
graph=bpy.context.evaluated_depsgraph_get()
proxies=[]
for o in selected:
    mesh=bpy.data.meshes.new_from_object(o.evaluated_get(graph),depsgraph=graph,preserve_all_data_layers=True)
    proxies.append(obj(o.name+'__11',mesh,tmp))
export(proxies,'资产/近景构件.glb')
for o in list(tmp.objects):bpy.data.objects.remove(o,do_unlink=True)
bpy.data.collections.remove(tmp)
def base(m):return next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
# Map aggregate, machining and fabric variation in metres without changing existing UVs.
def finish(m,scale,lo,hi,depth,strength):
    tree=m.node_tree;b=base(m);tex=tree.nodes.new('ShaderNodeTexNoise');tex.name='11 表面微观起伏'
    tc=tree.nodes.new('ShaderNodeTexCoord');tree.links.new(tc.outputs['Object'],tex.inputs[0]);tex.inputs['Scale'].default_value=scale;tex.inputs['Detail'].default_value=2
    rem=tree.nodes.new('ShaderNodeMapRange');rem.inputs['To Min'].default_value=lo;rem.inputs['To Max'].default_value=hi
    tree.links.new(tex.outputs[0],rem.inputs[0]);tree.links.new(rem.outputs[0],b.inputs['Roughness'])
    bump=tree.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=strength;bump.inputs['Distance'].default_value=depth
    if b.inputs['Normal'].is_linked:tree.links.new(b.inputs['Normal'].links[0].from_socket,bump.inputs['Normal'])
    tree.links.new(tex.outputs[0],bump.inputs['Height']);tree.links.new(bump.outputs[0],b.inputs['Normal'])
finishes={'P2 餐厅绿窗框':(190,.34,.49,.00012,.14),'07 餐椅黄色粉末涂层':(220,.37,.51,.0001,.16),'10 粗磨花岗石':(140,.66,.83,.0006,.25),'枫木拼板与嵌线':(92,.38,.51,.00015,.12),'04 · 餐厅抛光水磨石':(175,.30,.45,.00025,.18),'T3 炭灰座椅软包 · 方案色':(310,.83,.98,.00032,.24),'P2 暖砂色露骨料':(155,.68,.86,.0011,.30),'T3 厅壁哑光灰 · 方案色':(85,.69,.84,.00026,.21)}
for n,pars in finishes.items():finish(mats[n],*pars)
for n in ['P2 草坪']+['10 修剪草叶 '+str(i) for i in range(3)]:
    tree=mats[n].node_tree;b=base(mats[n]);tone=tree.nodes.get('休眠期叶色')
    tex=tree.nodes.new('ShaderNodeTexImage');tex.image=bpy.data.images.get('11 草坪长势') or bpy.data.images.load(str(D/'实时/草坪长势.png'));tex.image.name='11 草坪长势';tex.image.colorspace_settings.name='Non-Color';tex.image.pack()
    geo=tree.nodes.new('ShaderNodeNewGeometry');scale=tree.nodes.new('ShaderNodeVectorMath');scale.operation='SCALE';scale.inputs['Scale'].default_value=1/42
    tree.links.new(geo.outputs['Position'],scale.inputs[0]);tree.links.new(scale.outputs[0],tex.inputs[0])
    ramp=tree.nodes.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].position=.24;ramp.color_ramp.elements[0].color=(.52,.68,.46,1)
    ramp.color_ramp.elements[1].position=.75;ramp.color_ramp.elements[1].color=(1.49,1.16,.87,1)
    tree.links.new(tex.outputs[0],ramp.inputs[0]);mix=tree.nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=.84
    incoming=tone.inputs[1]
    if incoming.is_linked:tree.links.new(incoming.links[0].from_socket,mix.inputs[1])
    else:mix.inputs[1].default_value=incoming.default_value
    tree.links.new(ramp.outputs[0],mix.inputs[2]);tree.links.new(mix.outputs[0],incoming)
bpy.data.libraries.write(str(D/'资产/本轮表面材质.blend'),{mats[n] for n in finishes}|{lens,alloy,rubber},fake_user=True,compress=True)
sc['第十一阶段']='起孟楼餐椅、入口安装件、构件收边与微表面'
sc.camera=bpy.data.objects['10 起孟楼绿色桁架']
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase11.blend'),compress=True)
