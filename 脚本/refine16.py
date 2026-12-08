"""Blender 4.3: open Phase15, pass an empty output directory after -- for raw GLBs."""
import json
import math
import random
import sys
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

root = Path(__file__).resolve().parents[1]
assert Path(bpy.data.filepath).name == 'Zhonghua_Campus_Phase15.blend'
out = Path(sys.argv[sys.argv.index('--')+1])
out.mkdir(exist_ok=True, parents=True)
scene = bpy.context.scene
scene.render.use_sequencer = False
scene.render.use_compositing = False
bpy.context.preferences.filepaths.save_version = 0
rng = random.Random(1608)

def collection(name):
    c = bpy.data.collections.new(name)
    scene.collection.children.link(c)
    return c

def srgb(hexcode):
    channels = [int(hexcode[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in channels)+(1,)

def material(name, color, rough, metallic=0):
    m = bpy.data.materials.new('16 '+name)
    m.use_nodes = True
    bs = m.node_tree.nodes.get('Principled BSDF')
    m.diffuse_color = srgb(color)
    for key, value in [('Base Color',m.diffuse_color),('Roughness',rough),('Metallic',metallic)]:
        bs.inputs[key].default_value = value
    return m

class Parts:
    def __init__(self):
        self.vertices, self.faces, self.slots, self.materials = [], [], [], []

    def prism(self, outline, z0, z1, mat, matrix):
        offset = len(self.vertices)
        count = len(outline)
        self.vertices.extend(matrix @ Vector((x,y,z)) for z in (z0,z1) for x,y in outline)
        faces = [list(reversed(range(count))),list(range(count,2*count))]
        faces.extend((i,(i+1)%count,count+(i+1)%count,count+i) for i in range(count))
        if mat not in self.materials:
            self.materials.append(mat)
        self.faces.extend(tuple(offset+i for i in f) for f in faces)
        self.slots.extend([self.materials.index(mat)]*len(faces))

    def box(self,x,y,z,w,d,h,mat,matrix):
        self.prism([(x-w/2,y-d/2),(x+w/2,y-d/2),(x+w/2,y+d/2),(x-w/2,y+d/2)],z,z+h,mat,matrix)

    def object(self,name,group):
        mesh=bpy.data.meshes.new(name)
        mesh.from_pydata(self.vertices,[],self.faces)
        for m in self.materials: mesh.materials.append(m)
        mesh.polygons.foreach_set('material_index',self.slots)
        mesh.update()
        obj=bpy.data.objects.new(name,mesh)
        group.objects.link(obj)
        return obj

def export(name,objects):
    bpy.ops.object.select_all(action='DESELECT')
    for obj in objects: obj.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(out/(name+'.glb')),use_selection=True,
        export_yup=True,export_animations=False,export_lights=False,export_cameras=False,export_extras=True)

# Locate the existing ramp and fenders in their original coordinate system.
dock = bpy.data.objects['浮码头与接岸坡道']
bank = dock.matrix_world.copy()
bm=bmesh.new()
bm.from_mesh(dock.data)
# The Phase09 mesh begins with 127 boards followed by one continuous pontoon.
bm.verts.ensure_lookup_table()
boards=[bm.verts[i] for i in range(128*8)]
assert all(-1.021<v.co.z<-.589 for v in boards)
bmesh.ops.delete(bm,geom=boards,context='VERTS')
bm.to_mesh(dock.data)
bm.free()
blue=material('浮筒 · 钴蓝防滑聚乙烯','326DB0',.69)
cap=material('浮筒 · 浅灰连接帽','B3B7B8',.60)
tread=material('浮筒 · 防滑凸纹','3979BD',.72)
parts=Parts()
for col in range(42):
    for row in range(5):
        x=(col-20.5)*.495
        y=3.15+(row-2)*.448
        w,d,r=.243,.220,.046
        outline=[(-w+r,-d),(w-r,-d),(w,-d+r),(w,d-r),(w-r,d),(-w+r,d),(-w,d-r),(-w,-d+r)]
        parts.prism([(x+a,y+b) for a,b in outline],-1.01,-.59,blue,bank)
        for i in range(-2,3):
            parts.prism([(x+i*.071-.029,y-.085),(x+i*.071+.038,y+.054),
                         (x+i*.071+.033,y+.074),(x+i*.071-.034,y-.065)],-.59,-.586,tread,bank)
        if col<41 and row<4:
            cx,cy=x+.2475,y+.224
            parts.prism([(cx+.055*math.cos(i*math.tau/12),cy+.055*math.sin(i*math.tau/12)) for i in range(12)],-.615,-.583,cap,bank)
modules=parts.object('蓝色拼装浮筒与连接帽',dock.users_collection[0])
dock_objects=[dock,modules,bpy.data.objects['八支单桨_码头支架'],bpy.data.objects['朱雀河低岸草丛']]
export('dock',dock_objects)

lib=collection('16 厥文楼 · 书格、供电架与木地面')
ash=material('书柜 · 白蜡木封边','C69B70',.54)
alum=material('喷砂铝台架','BEC3C4',.35,.58)
dark=material('插座面板','42474B',.53)
pages=material('书口与分类签','E5DFCD',.8)
spines=[material('书脊 '+c,c,.7) for c in ['5D7887','A34D47','DAC3A0','D1D1C8','819682','495871','CAA966']]
parts=Parts()
for obj in bpy.data.collections['Juewen_Furniture'].objects:
    m=obj.matrix_world
    if obj.name.startswith('共读长桌') and obj.location.z>4:
        for x in (-1.02,1.02):
            parts.box(x,0,.765,.044,.063,.42,alum,m)
            parts.box(x,-.033,.82,.031,.004,.073,dark,m)
        parts.box(0,0,1.185,2.09,.07,.049,alum,m)
    if not obj.name.startswith('通景书架'):continue
    parts.box(0,0,1.37,1.27,.55,.04,ash,m)
    for side in (-1,1):
        parts.box(side*.51,0,.945,.246,.55,.04,ash,m)
        parts.box(side*.384,0,.56,.026,.55,.81,ash,m)
    for z in (.52,.945,1.37):
        for side in (-1,1):
            x=-.621
            while x<.53:
                if z<1.37 and -.411<x<.400:
                    x=.400
                width=min(rng.uniform(.033,.065),.626-x)
                h=rng.uniform(.255,.351)
                parts.box(x+width/2,side*.135,z+.04,width,.204,h,rng.choice(spines),m)
                parts.box(x+width/2,side*.238,z+.077,width*.89,.003,.045,pages,m)
                x+=width+.007
parts.object('连续书格与桌上供电横架',lib)

# Staggered oak floorboards. Keep the original stair void and landing clear.
floor=bpy.data.objects['L2_公共楼板']
mat=material('图书馆 · 橡木拼板','C99F73',.49)
size=512
ys,xs=np.mgrid[:size,:size]
noise=np.random.default_rng(1608)
row=ys//32
stagger=xs+row*97
grain=.013*np.sin(ys*4+1.4*np.sin(xs*math.tau/size)+.6*np.cos(xs*math.tau*3/size))
tone=grain+.020*np.sin(row*17+(stagger//256)*3)+noise.normal(0,.006,(size,size))
tone-=.065*((ys%32==0)|(stagger%256==0))
arr=np.ones((size,size,4),np.float32)
for ch,v in enumerate([.77,.62,.46]):arr[:,:,ch]=np.clip(v+tone,0,1)
img=bpy.data.images.new('16 橡木拼板 · 原创纹理',size,size)
img.pixels.foreach_set(arr.ravel())
img.pack()
tex=mat.node_tree.nodes.new('ShaderNodeTexImage')
tex.image=img
mat.node_tree.links.new(tex.outputs['Color'],mat.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
verts=[];faces=[];uvs=[]
for p in floor.data.polygons:
    if p.normal.z<.99: continue
    face=[]
    for i in p.vertices:
        v=floor.data.vertices[i].co.copy()
        face.append(len(verts))
        uvs.append((v.x/4,v.y/2.8))
        v.z+=.004
        verts.append(floor.matrix_world@v)
    faces.append(face)
mesh=bpy.data.meshes.new('楼梯洞口内收的拼板面层')
mesh.from_pydata(verts,[],faces)
mesh.materials.append(mat)
uv=mesh.uv_layers.new()
for loop in mesh.loops:uv.data[loop.index].uv=uvs[loop.vertex_index]
lib.objects.link(bpy.data.objects.new(mesh.name,mesh))
export('library-finish',lib.objects)

stage=collection('16 山峰剧场 · 台口实景构件')
stage_space=bpy.data.objects['舞台木地板'].matrix_world
black=material('返听音箱与屏幕边框','252832',.76)
wing=material('台口 · 灰白侧片','BEC3CE',.77)
parts=Parts()
parts.box(12.67,15.2,.43,.17,15.85,6.37,black,stage_space)
for side in [-1,1]:
    for i,x in enumerate([14.1,16.9,19.8]):
        parts.box(x,15.2+side*(8.55+i*.28),.15,.14,1.13,7.1,wing,stage_space)
    parts.box(23.83,15.2+side*5.4,.15,.52,.80,.36,black,stage_space)
parts.object('镜框舞台侧片、边框与返听音箱',stage)
# Original campus still as screen programme, authored independently of the panorama.
mat=material('舞台显示屏','FFFFFF',.61)
image=bpy.data.images.load(str(root/'图集/Phase15/鸟瞰.jpg'),check_existing=True)
image.pack()
image.filepath='//图集/Phase15/鸟瞰.jpg'
tex=mat.node_tree.nodes.new('ShaderNodeTexImage');tex.image=image
bs=mat.node_tree.nodes['Principled BSDF']
mat.node_tree.links.new(tex.outputs['Color'],bs.inputs['Base Color'])
mat.node_tree.links.new(tex.outputs['Color'],bs.inputs['Emission Color'])
bs.inputs['Emission Strength'].default_value=.30
mesh=bpy.data.meshes.new('台口中央影像')
mesh.from_pydata([stage_space@Vector((12.77,y,z)) for y,z in [(7.38,.54),(23.02,.54),(23.02,6.68),(7.38,6.68)]],[],[(0,1,2,3)])
mesh.materials.append(mat)
uv=mesh.uv_layers.new()
for i,co in enumerate([(0,.15),(1,.15),(1,.85),(0,.85)]):uv.data[i].uv=co
stage.objects.link(bpy.data.objects.new(mesh.name,mesh))
export('stage-finish',stage.objects)

lawn=collection('16 元培楼前 · 草坪立体字')
white=material('草坪字 · 暖白烤漆','F1EFE5',.42,.12)
red=material('草坪字 · 红色烤漆','C13B45',.43,.12)
# Observer faces east towards the long teaching wing. Local X runs south.
frame=Matrix.Translation(Vector((-24,54,.15)))@Matrix.Rotation(-math.pi/2,4,'Z')@Matrix.Rotation(math.pi/2,4,'X')
for label,x in [('I',0),('ZHC',2.0)]:
    curve=bpy.data.curves.new('立体字 '+label,'FONT')
    curve.body=label;curve.size=1.72;curve.extrude=.091;curve.bevel_depth=.012
    curve.materials.append(white)
    obj=bpy.data.objects.new(curve.name,curve);lawn.objects.link(obj)
    obj.matrix_world=frame@Matrix.Translation(Vector((x,0,0)))
    bpy.context.view_layer.objects.active=obj
    bpy.ops.object.select_all(action='DESELECT');obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
outline=[]
for i in reversed(range(80)):
    t=math.tau*i/80
    outline.append((1.15+.044*16*math.sin(t)**3,.71+.040*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))))
parts=Parts();parts.prism(outline,-.095,.095,red,frame);parts.object('草坪红心',lawn)
export('lawn-sign',lawn.objects)
# Fit the visible computer-room and industrial training-room fixtures into two
# existing bays. Their position in these wings is an interpretation, not a survey.
studies=collection('16 教学与实训 · 全景陈设')
volumes=json.loads((root/'实时/室内分区.json').read_text())['volumes']
screen=material('显示器 · 深灰屏面','25373C',.29)
keys=material('键盘 · 石墨灰','474B4E',.70)
diffuser=material('线性灯 · 乳白扩散片','FFF5DA',.42)
diffuser.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(1,.89,.71,1)
diffuser.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=1.3
for ident,index,kind,height in [('ZHC-001',26,'教学双桌',.74),('ZHC-005',30,'实训工作台',.90)]:
    a,b,c,d,z,top=volumes[ident][index]
    u=(Vector(b)-Vector(a)).normalized()
    v=(Vector(d)-Vector(a)).normalized()
    basis=Matrix(((u.x,v.x,0,a[0]),(u.y,v.y,0,a[1]),(0,0,1,z),(0,0,0,1)))
    parts=Parts()
    rows=json.loads((root/'实时'/(ident+'-furniture.json')).read_text())
    for typ,x,base,mz,angle in rows:
        q=Vector((x,-mz))-Vector(a)
        if typ!=kind or abs(base-z)>.005 or not(0<q.dot(u)<8.3 and 0<q.dot(v)<6):continue
        m=Matrix.Translation(Vector((x,-mz,base+height)))@Matrix.Rotation(angle,4,'Z')
        parts.box(0,0,0,.205,.151,.014,black,m)
        parts.box(0,.026,.014,.053,.041,.152,alum,m)
        parts.box(0,.041,.135,.51,.038,.306,black,m)
        parts.box(0,.020,.149,.481,.003,.271,screen,m)
        parts.box(0,-.132,0,.364,.116,.016,keys,m)
        for n in range(4):
            for j in range(12):
                parts.box((j-5.5)*.025,-.166+n*.021,.016,.018,.013,.003,black,m)
    # The recorded ceiling is warm acoustic board with long, flush light strips.
    for i in range(6):
        parts.box(4.23,.67+.87*i,top-z-.133,7.75,.864,.046,ash,basis)
    for i in (1,4):
        parts.box(4.23,.67+.87*i,top-z-.142,7.70,.044,.009,diffuser,basis)
    if ident=='ZHC-005':
        for t in (2.,4.):
            parts.box(.19,t,1.12,.085,1.64,.96,black,basis)
            parts.box(.238,t,1.15,.008,1.58,.89,screen,basis)
    obj=parts.object(ident+' | '+('计算机房陈设' if ident=='ZHC-001' else '工业互联网实训室陈设'),studies)
    export('interior-'+ident+'-study',[obj])
bpy.ops.object.select_all(action='DESELECT')
bpy.data.libraries.write(str(root/'资产/第十六阶段实景构件.blend'),{stage,lib,lawn,studies,*dock_objects},fake_user=True,compress=True)
materials = {mat for group in (stage, lib, lawn, studies) for obj in group.objects
             if obj.type == 'MESH' for mat in obj.data.materials if mat}
materials.update((blue, cap, tread))
bpy.data.libraries.write(str(root/'资产/第十六阶段实景材质.blend'),materials,fake_user=True,compress=True)
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Zhonghua_Campus_Phase16.blend'),compress=True)
