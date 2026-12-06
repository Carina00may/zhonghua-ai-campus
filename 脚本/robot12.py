"""Blender industrial design master, metre units. The front of the sensor faces -Y."""
import bpy,math,json
from mathutils import Vector
from math import pi,cos,sin
from pathlib import Path
D=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.unit_settings.system='METRIC';bpy.context.preferences.filepaths.save_version=0
col=bpy.data.collections.new('ZHI-01 · 折页光学向导');sc.collection.children.link(col)
def mat(name,c,r,m=0,coat=0,emit=0):
    a=bpy.data.materials.new(name);a.use_nodes=True;b=a.node_tree.nodes.get('Principled BSDF')
    for k,v in [('Base Color',(*c,1)),('Roughness',r),('Metallic',m),('Coat Weight',coat),('Coat Roughness',.16),('Emission Color',(*c,1)),('Emission Strength',emit)]:b.inputs[k].default_value=v
    a.diffuse_color=(*c,1);return a
pearl=mat('氧化珍珠白陶瓷涂层',(.73,.734,.653),.32,.18,.26)
pine=mat('墨绿微砂阳极氧化铝',(.023,.078,.066),.38,.67)
rubber=mat('石墨硅胶与接缝',(.015,.021,.02),.74)
silver=mat('细磨钛银',(.43,.48,.46),.27,.86)
glass=mat('烟晶光学面板',(.009,.025,.029),.115,.35,.9)
deep=mat('多层镀膜 · 蓝绿',(.024,.119,.132),.12,.69,.9)
led=mat('低亮度玉色指示',(.47,.87,.68),.27,.21,.3,.7)
def link(o,name,m):
    o.name=name
    for c in list(o.users_collection):c.objects.unlink(o)
    col.objects.link(o);o.data.materials.append(m)
    return o
def shell(name,rows,material,ex=3.35):
    n=96;vs=[];fs=[]
    for z,a,b,offset in rows:
        for i in range(n):
            u=2*pi*i/n;c=cos(u);s=sin(u);vs.append((a*math.copysign(abs(c)**(2/ex),c),offset+b*math.copysign(abs(s)**(2/ex),s),z))
    for j in range(len(rows)-1):
        for i in range(n):
            a=j*n+i;b=j*n+(i+1)%n;fs.append((a,b,b+n,a+n))
    fs+=[tuple(reversed(range(n))),tuple(range(len(vs)-n,len(vs)))]
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(vs,[],fs);mesh.update();o=link(bpy.data.objects.new(name,mesh),name,material)
    for p in mesh.polygons:p.use_smooth=len(p.vertices)==4
    return o
def box(name,loc,size,bev,m):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=link(bpy.context.object,name,m);o.dimensions=size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    mod=o.modifiers.new('铣削圆角','BEVEL');mod.width=bev;mod.segments=8
    mod=o.modifiers.new('加工面法线','WEIGHTED_NORMAL');mod.keep_sharp=True;return o
def disc(name,loc,r,depth,axis,m):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=r,depth=depth,location=loc,rotation=(pi/2,0,0) if axis=='y' else (0,pi/2,0))
    o=link(bpy.context.object,name,m)
    b=o.modifiers.new('车削圆角','BEVEL');b.width=min(depth*.22,.005);b.segments=4
    for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
    o.modifiers.new('端面法线','WEIGHTED_NORMAL');return o
shell('01 · 浮动防撞底裙',[(.068,.190,.196,0),(.072,.215,.219,0),(.09,.231,.229,0),(.123,.242,.237,0),(.133,.24,.236,0)],rubber)
shell('02 · 可拆服务舱',[(.126,.24,.236,0),(.135,.249,.244,0),(.155,.253,.248,0),(.224,.259,.248,.001),(.23,.258,.247,.001)],pine)
shell('03 · 壳体暗缝',[(.228,.257,.246,.001),(.237,.257,.246,.001)],rubber)
shell('04 · 折页外壳',[(.235,.257,.245,.001),(.241,.261,.25,.001),(.255,.264,.252,.001),(.32,.26,.247,.004),(.385,.25,.235,.008),(.435,.235,.218,.01),(.462,.218,.203,.012),(.479,.194,.179,.014),(.484,.176,.158,.015)],pearl)
shell('05 · 转台密封环',[(.481,.14,.124,.02),(.489,.145,.129,.02),(.501,.144,.128,.02),(.509,.134,.121,.02)],rubber,2)
shell('06 · 镜座钛肩',[(.498,.131,.119,.02),(.513,.136,.124,.02),(.54,.125,.113,.02),(.557,.115,.103,.02)],silver,2)
head=shell('OpticalHead',[(.526,.153,.122,.015),(.531,.183,.139,.015),(.551,.207,.151,.014),(.616,.218,.157,.01),(.688,.214,.153,.01),(.721,.204,.142,.011),(.74,.18,.124,.012),(.747,.153,.102,.012)],pearl,3.8)
# A flanged optical cartridge seats in the front of the head.
members=[]
for n,loc,dim,b,m in [
 ('07 · 光学匣墨绿边框',(0,-.135,.65),(.385,.077,.145),.036,pine),
 ('08 · 光学匣银色压环',(0,-.166,.65),(.366,.025,.124),.012,silver),
 ('09 · 烟晶显示窗',(0,-.175,.65),(.357,.021,.116),.010,glass)]:
    members.append(box(n,loc,dim,b,m))
for n,r,y,z,m in [('镜筒',.047,-.181,.655,pine),('滚花聚焦环',.039,-.192,.655,silver),('遮光圈',.033,-.20,.655,rubber),('双层镜片',.026,-.204,.655,deep),('入瞳',.012,-.208,.655,glass)]:
    members.append(disc(n,(-.098,y,z),r,.009,'y',m))
for i,x in enumerate([.033,.092]):
    members.append(box('Indicator'+str(i),(x,-.187,.655),(.031,.006,.012),.003,led))
for i in range(6):
    members.append(box('传感器细槽',(-.065+i*.024,.139,.65),(.01,.007,.041),.003,rubber))
bpy.context.view_layer.update()
for o in members:o.parent=head;o.matrix_parent_inverse=head.matrix_world.inverted()
for x in [-.174,.174]:
    for y in [-.124,.124]:
        disc('包胶驱动轮',(x,y,.084),.084,.058,'x',rubber)
        disc('轮毂端盖',(x+math.copysign(.028,x),y,.084),.052,.009,'x',pine)
        disc('轮轴扣',(x+math.copysign(.034,x),y,.084),.019,.006,'x',silver)
for i in range(9):box('散热格栅',(-.085+i*.021,-.247,.185),(.008,.006,.031),.002,rubber)
box('呼吸指示',(.154,-.24,.183),(.029,.006,.006),.002,led)
# Pivot around the vertical axis. Base geometry stays fixed on its wheel tangent plane.
for fr,ang in [(1,0),(42,-.10),(86,.12),(132,0)]:
    head.rotation_euler.z=ang;head.keyframe_insert(data_path='rotation_euler',frame=fr)
sc.frame_start=1;sc.frame_end=132;sc.frame_set(1)
def camera(pos,target):
    bpy.ops.object.camera_add(location=pos);o=bpy.context.object;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler();sc.camera=o;o.data.type='ORTHO';o.data.ortho_scale=1.08
def light(pos,watts,size,color):
    bpy.ops.object.light_add(type='AREA',location=pos);o=bpy.context.object;o.data.energy=watts;o.data.shape='DISK';o.data.size=size;o.data.color=color;o.rotation_euler=(Vector((0,0,.36))-o.location).to_track_quat('-Z','Y').to_euler()
camera((1.05,-1.85,.94),(0,0,.37));light((-1.2,-1.7,2.1),100,1.5,(1,.95,.88));light((1.4,-.25,1.3),70,.95,(.80,.91,1));light((-.55,1.4,1.45),115,.8,(1,.91,.75))
sc.world=bpy.data.worlds.new('磨砂白摄影棚');sc.world.use_nodes=True;sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.65,.7,.68,1);sc.world.node_tree.nodes['Background'].inputs[1].default_value=.42
sc.render.engine='CYCLES';sc.cycles.samples=32;sc.cycles.use_denoising=True;sc.render.resolution_x=760;sc.render.resolution_y=810;sc.render.resolution_percentage=100;sc.render.film_transparent=True
sc.render.filepath=str(D/'实时/guide-portrait.png')
bpy.ops.wm.save_as_mainfile(filepath=str(D/'资产/ZHI-01.blend'),compress=True)
bpy.ops.object.select_all(action='DESELECT')
for o in col.objects:
    o.select_set(True)
    for m in o.modifiers:
        if m.type=='BEVEL':m.segments=3
bpy.ops.export_scene.gltf(filepath=str(D/'实时/ZHI-01.glb'),use_selection=True,export_apply=True,export_animations=True)
bpy.ops.wm.open_mainfile(filepath=str(D/'资产/ZHI-01.blend'));bpy.ops.render.render(write_still=True)
