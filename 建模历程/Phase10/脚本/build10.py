"""Build the Phase 10 source, editable gate, point-instanced lawn and interchange assets from Phase 09."""
import bpy,math,random,json,struct,os
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from collections import defaultdict
D=Path(__file__).resolve().parents[1];sc=bpy.context.scene
bpy.context.preferences.filepaths.save_version=0
def collection(name):
    c=bpy.data.collections.new(name);sc.collection.children.link(c);return c
gate=collection('10 入口 · 铭牌、门卫及门禁');turf=collection('10 草坪 · 修剪草叶实例');cams=collection('10 摄影机位')
def lin(s):
    def f(v):return ((v+.055)/1.055)**2.4 if v>.04045 else v/12.92
    return tuple(f(int(s[i:i+2],16)/255) for i in (1,3,5))
def mat(name,s,r,m=0):
    a=bpy.data.materials.new(name);a.use_nodes=True;bs=a.node_tree.nodes.get('Principled BSDF');rgb=(*lin(s),1);a.diffuse_color=rgb
    for k,v in [('Base Color',rgb),('Roughness',r),('Metallic',m)]:bs.inputs[k].default_value=v
    return a
palette=json.loads((D/'实时/材质基准.json').read_text())
for n,row in palette.items():
    a=bpy.data.materials.get(n)
    if not a or not a.use_nodes:continue
    tree=a.node_tree;bs=next((v for v in tree.nodes if v.type=='BSDF_PRINCIPLED'),None)
    if not bs:continue
    rgb=lin(row['srgb']);a.diffuse_color=(*rgb,1);inp=bs.inputs['Base Color']
    if inp.is_linked:
        prev=inp.links[0].from_socket;old=inp.default_value[:3]
        mix=tree.nodes.new('ShaderNodeMixRGB');mix.name='10 实拍反射色平衡';mix.blend_type='MULTIPLY';mix.inputs[0].default_value=1
        mix.inputs[2].default_value=tuple(min(2.2,max(.45,r/max(.02,v))) for r,v in zip(rgb,old))+(1,)
        tree.links.new(prev,mix.inputs[1]);tree.links.new(mix.outputs[0],inp)
    inp.default_value=(*rgb,1);bs.inputs['Metallic'].default_value=row['metalness'];bs.inputs['Roughness'].default_value=row['roughness']
for o in list(sc.objects):
    if '主入口校名墙' in o.name or '主入口 · 中文校名' in o.name:bpy.data.objects.remove(o,do_unlink=True)
E=(math.cos(math.radians(55)),math.sin(math.radians(55)));N=(E[1],-E[0])
def G(u,n,z):return (73.209655+E[0]*u+N[0]*n,-149.79822+E[1]*u+N[1]*n,z)
def mesh(name,polys,m,c,xf=lambda *v:v):
    ids={};verts=[];faces=[]
    for poly in polys:
        face=[]
        for v in poly:
            key=tuple(round(float(i),6) for i in v)
            if key not in ids:ids[key]=len(verts);verts.append(xf(*key))
            face.append(ids[key])
        if len(set(face))>=3:faces.append(face)
    me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update();o=bpy.data.objects.new(name,me);c.objects.link(o);me.materials.append(m);return o
def box(x,y,z,w,d,h):
    V=[(x+a*w/2,y+b*d/2,z+k*h/2) for k in (-1,1) for b in (-1,1) for a in (-1,1)]
    return [[V[i] for i in face] for face in [(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]]
def rod(a,b,r,sides=8):
    a,b=map(Vector,(a,b));axis=(b-a).normalized();u=axis.cross(Vector((0,0,1)))
    if u.length<.01:u=axis.cross(Vector((1,0,0)))
    u.normalize();v=axis.cross(u);ring=[u*r*math.cos(2*math.pi*i/sides)+v*r*math.sin(2*math.pi*i/sides) for i in range(sides)]
    return [[a+ring[i],b+ring[i],b+ring[(i+1)%sides],a+ring[(i+1)%sides]] for i in range(sides)]+[[a+t for t in ring],[b+t for t in reversed(ring)]]
con=mat('10 校门 · 浅灰清水混凝土','#C6C4B9',.78);side=mat('10 校名 · 字槽侧壁','#85847C',.82);bed=mat('10 校名 · 刻字槽底','#98988F',.84)
red=mat('10 校名 · 红色嵌面','#A54437',.51,.03);seal=mat('10 模板接缝与栓孔','#A09F96',.87);metal=mat('10 银灰伸缩铝材','#9A9FA0',.38,.66);frame=mat('10 门卫深灰框','#414B4D',.44,.43);glass=mat('10 门卫窗玻璃','#54635E',.22,.22);kerb=mat('10 粗磨花岗石','#9C9E96',.83)
def gatepart(name,faces,m):return mesh('校门 · '+name,faces,m,gate,G)
for name,faces in json.loads((D/'资产/校名墙轮廓.json').read_text()).items():
    gatepart(name,faces,{'字槽底':bed,'字槽侧壁':side,'标志红色嵌面':red,'标志凹口':side}.get(name,con))
# Flush shuttering joints, short side returns and cap. The inscription stays clear of butt seams.
f=[]
for x in [-5.85,-.99,3.65]:f.extend(box(x,.0009,1.57,.009,.002,2.87))
for z in [.71,2.48]:f.extend(box(0,.0009,z,14,.002,.006))
for x in [-6.53,-5.75,-3.45,-1.32,1.05,3.22,5.48,6.64]:
    for z in [.43,2.70]:
        f.extend(rod((x,0,z),(x,.0028,z),.017,12))
gatepart('模板接缝及堵头',f,seal)
gatepart('落地收边',box(0,-.21,.135,14.06,.53,.08),kerb)
gatepart('门卫房 · 低檐与窗台',box(-17.35,-.81,2.91,4.88,2.72,.25)+box(-17.35,-.79,.65,4.65,2.55,1.05)+box(-19.56,-.80,1.92,.23,2.55,1.52)+box(-15.15,-.82,1.92,.24,2.53,1.52)+box(-17.36,-2.04,1.94,4.58,.18,1.7),con)
gatepart('门卫窗玻璃',box(-17.35,.37,1.96,4.19,.023,1.55),glass)
f=[]
for u in [-19.44,-18.35,-17.22,-16.12,-15.25]:f+=box(u,.408,1.98,.055,.07,1.66)
for z in [1.17,2.36,2.76]:f+=box(-17.35,.407,z,4.25,.07,.048)
gatepart('窗框与横梃',f,frame)
f=[]
for j in range(10):
    a=-14.88+j*.43
    f+=rod((a,-.51,.40),(a+.43,-.51,1.52),.024)+rod((a,-.58,1.52),(a+.43,-.58,.40),.024)
    if j%2==0:f+=rod((a,-.55,.24),(a,-.55,1.69),.032)
for z in [.38,1.57]:f+=rod((-14.95,-.55,z),(-10.52,-.55,z),.037)
gatepart('收拢伸缩门 · 交叉杆',f,metal)
gatepart('门禁端柱',box(-10.52,-.55,.97,.26,.30,1.59),frame)
for i,u in enumerate([-18.6,-15.85,-12.85,-9.75,8.6,11.45]):
    loc=G(u,1.85,.40);bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,radius=.32,location=loc);o=bpy.context.object;o.name=f'校门 · 石球 {i+1}';[c.objects.unlink(o) for c in list(o.users_collection)];gate.objects.link(o);o.data.materials.append(kerb)
    for p in o.data.polygons:p.use_smooth=True
# Face grain and roughness at physical scale in the source.
for a in [con,kerb,side]:
    nt=a.node_tree;bs=nt.nodes.get('Principled BSDF');tc=nt.nodes.new('ShaderNodeTexCoord');noise=nt.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=245;nt.links.new(tc.outputs['Object'],noise.inputs[0]);bump=nt.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.14;bump.inputs['Distance'].default_value=.0008;nt.links.new(noise.outputs['Fac'],bump.inputs['Height']);nt.links.new(bump.outputs[0],bs.inputs['Normal'])
def export(objs,name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(D/'实时'/name),use_selection=True,export_format='GLB',export_yup=True,export_cameras=False,export_animations=False,export_extras=False)
export(list(gate.objects),'entrance.glb')
# Rays select the highest visible low surface and reject a 12 cm footprint near paved edges.
verts=[];faces=[];types=[]
for o in list(sc.objects):
    if o.type!='MESH' or o.hide_render or not o.visible_get() or not o.data.vertices:continue
    n=o.name;bb=[o.matrix_world@Vector(v) for v in o.bound_box];lo=min(v.z for v in bb);hi=max(v.z for v in bb)
    if lo>1 or hi<.08 or max(v.x for v in bb)<-158 or min(v.x for v in bb)>105 or max(v.y for v in bb)<-185 or min(v.y for v in bb)>130:continue
    if any(q in n for q in ['乔木','树干','树皮','树冠','小枝','草簇','草叶','植株','草丛','树枝','花穗','树撑','湖滨草']):continue
    # Rejecting large planted/canopy meshes keeps vegetation from masking its own bed.
    if len(o.data.polygons)>16000:continue
    keep=any(m and m.name=='P2 草坪' for m in o.data.materials)
    offset=len(verts);verts.extend(o.matrix_world@v.co for v in o.data.vertices)
    for p in o.data.polygons:
        faces.append([offset+i for i in p.vertices]);types.append(keep)
tree=BVHTree.FromPolygons(verts,faces);del verts,faces
def top(x,y):
    co,n,idx,_=tree.ray_cast((x,y,1.0),(0,0,-1),1.3)
    return co.z if idx!=None and types[idx] and n.z>.75 else None
rng=random.Random(202610);records=[];by=[[] for _ in range(3)]
for xa,xb,ya,yb,step in [(-155,19,19,115,.37),(46,100,-181,-124,.43)]:
    for ix in range(math.ceil((xb-xa)/step)):
        for iy in range(math.ceil((yb-ya)/step)):
            x=xa+(ix+rng.random())*step;y=ya+(iy+rng.random())*step;z=top(x,y)
            if z==None or any(top(x+dx,y+dy)==None for dx,dy in [(-.12,0),(.12,0),(0,-.12),(0,.12)]):continue
            k=rng.randrange(3);yaw=rng.random()*math.tau;scale=rng.uniform(.71,1.21);records.append((x,z,-y,-yaw,scale,k));by[k].append((x,y,z,yaw,scale))
(D/'实时/草坪点位.bin').write_bytes(b''.join(struct.pack('<6f',*r) for r in records))
print('TURF POINTS',len(records),flush=True)
grasses=[mat('10 修剪草叶 '+str(i),s,.84) for i,s in enumerate(['#73824F','#90925F','#6C7952'])]
protos=[]
for k,points in enumerate(by):
    f=[]
    for j in range(22):
        th=rng.random()*math.tau;rad=rng.random()**.5*.116;x=rad*math.cos(th);y=rad*math.sin(th);a=th+rng.uniform(-1.7,1.7);u,v=math.cos(a),math.sin(a);h=rng.uniform(.035,.083)*(1+k*.09);w=rng.uniform(.0035,.006);bend=h*rng.uniform(.35,.83)
        f.append([(x-v*w,y+u*w,0),(x+v*w,y-u*w,0),(x+u*bend*.24+v*w*.64,y+v*bend*.24-u*w*.64,h*.68),(x+u*bend*.24-v*w*.64,y+v*bend*.24+u*w*.64,h*.68)])
        f.append([f[-1][3],f[-1][2],(x+u*bend,y+v*bend,h)])
    prot=mesh('草叶母本 '+str(k),f,grasses[k],turf);protos.append(prot)
    geo=bpy.data.meshes.new('合法种植点');geo.from_pydata([v[:3] for v in points],[],[]);geo.update()
    for name,index in [('yaw',3),('size',4)]:
        att=geo.attributes.new(name,'FLOAT','POINT');att.data.foreach_set('value',[v[index] for v in points])
    obj=bpy.data.objects.new('草坪点集 '+str(k),geo);turf.objects.link(obj)
    ng=bpy.data.node_groups.new('修剪草坪 · 实例 '+str(k),'GeometryNodeTree');ng.interface.new_socket(name='Geometry',in_out='INPUT',socket_type='NodeSocketGeometry');ng.interface.new_socket(name='Geometry',in_out='OUTPUT',socket_type='NodeSocketGeometry')
    ni=ng.nodes.new('NodeGroupInput');no=ng.nodes.new('NodeGroupOutput');inst=ng.nodes.new('GeometryNodeInstanceOnPoints');oi=ng.nodes.new('GeometryNodeObjectInfo');oi.inputs['Object'].default_value=prot
    ng.links.new(ni.outputs[0],inst.inputs['Points']);ng.links.new(oi.outputs['Geometry'],inst.inputs['Instance']);ng.links.new(inst.outputs[0],no.inputs[0])
    rot=ng.nodes.new('ShaderNodeCombineXYZ')
    for name,socket in [('yaw',rot.inputs[2]),('size',inst.inputs['Scale'])]:
        na=ng.nodes.new('GeometryNodeInputNamedAttribute');na.data_type='FLOAT';na.inputs['Name'].default_value=name;ng.links.new(na.outputs['Attribute'],socket)
    ng.links.new(rot.outputs[0],inst.inputs['Rotation']);obj.modifiers.new('散布修剪草叶','NODES').node_group=ng
export(protos,'turf.glb')
for prot in protos:prot.location.z=-12
# Tile fine grass detail in world metres. The surface remains visible under every LOD.
img=bpy.data.images.load(str(D/'实时/修剪草坪.jpg'));img.pack();a=bpy.data.materials['P2 草坪'];nt=a.node_tree;bs=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
tex=nt.nodes.new('ShaderNodeTexImage');tex.image=img;pos=nt.nodes.new('ShaderNodeNewGeometry');scale=nt.nodes.new('ShaderNodeVectorMath');scale.operation='SCALE';scale.inputs['Scale'].default_value=1/1.8;nt.links.new(pos.outputs['Position'],scale.inputs[0]);nt.links.new(scale.outputs[0],tex.inputs['Vector']);nt.links.new(tex.outputs[0],bs.inputs['Base Color'])
bump=nt.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.24;bump.inputs['Distance'].default_value=.004;nt.links.new(tex.outputs[0],bump.inputs['Height']);nt.links.new(bump.outputs[0],bs.inputs['Normal'])
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.1
for row in json.loads((D/'实时/摄影机位.json').read_text()):
    cam=bpy.data.cameras.new(row['name']);cam.lens=36/(2*math.tan(math.radians(row['fov'])/2)*16/9);cam.clip_end=1700
    o=bpy.data.objects.new('10 '+row['name'],cam);cams.objects.link(o)
    def cv(v):return Vector((v[0],-v[2],v[1]))
    o.location=cv(row['eye']);o.rotation_euler=(cv(row['at'])-o.location).to_track_quat('-Z','Y').to_euler()
sc.camera=bpy.data.objects['10 校门整体']
for c,fn in [(gate,'校门与双语铭牌'),(turf,'草坪与修剪草叶')]:bpy.data.libraries.write(str(D/'资产'/(fn+'.blend')),{c},fake_user=True,compress=True)
bpy.data.libraries.write(str(D/'资产/校园校准材质库.blend'),{a for a in bpy.data.materials if a.name in palette or a.name.startswith('10 ')},fake_user=True,compress=True)
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase10.blend'),compress=True)
