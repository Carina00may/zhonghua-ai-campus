"""Author pollarded young entrance trees, narrow beds and material-specific mineral/timber detail."""
import bpy,random,math,json
from pathlib import Path
from mathutils import Vector
D=Path(__file__).resolve().parents[1];sc=bpy.context.scene
bpy.context.preferences.filepaths.save_version=0
def lin(s):return tuple(((int(s[i:i+2],16)/255+.055)/1.055)**2.4 for i in [1,3,5])
def paint(m,hex):
    m.diffuse_color=(*lin(hex),1);b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED');b.inputs['Base Color'].default_value=m.diffuse_color;return b
def material(n,s,r):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=paint(m,s);b.inputs['Roughness'].default_value=r;return m
a=bpy.data.materials
for n,hex in [('10 校门 · 浅灰清水混凝土','#D4CFBC'),('10 校名 · 刻字槽底','#79776C'),('10 校名 · 字槽侧壁','#645E52'),('10 校名 · 红色嵌面','#D02435')]:paint(a[n],hex)
m=a['10 校门 · 浅灰清水混凝土'];nt=m.node_tree;bs=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');tc=next(n for n in nt.nodes if n.type=='TEX_COORD');noise=nt.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=6;noise.inputs['Detail'].default_value=5;nt.links.new(tc.outputs['Object'],noise.inputs[0]);r=nt.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(*lin('#B7B3A1'),1);r.color_ramp.elements[1].color=(*lin('#E0DBCA'),1);nt.links.new(noise.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],bs.inputs['Base Color'])
C=bpy.data.collections.new('10 主入口街沿 · 新植乔木及修剪植带');sc.collection.children.link(C);rng=random.Random(511)
E=(math.cos(math.radians(55)),math.sin(math.radians(55)));N=(E[1],-E[0])
def G(u,n,z):return Vector((73.209655+E[0]*u+N[0]*n,-149.79822+E[1]*u+N[1]*n,z))
bark=material('10 乔木 · 灰褐树皮','#706D5C',.92);wrap=material('10 幼树 · 青绿护干布','#497F71',.86)
twigs=material('10 小枝 · 木质化枝梢','#716D50',.86);soil=material('10 路边植带土','#625C48',.95);stone=a['10 粗磨花岗石'];supports=a['P2 阳极氧化铝']
fol=[material('10 阔叶 · '+str(i),x,.84) for i,x in enumerate(['#6F8351','#849765','#657D49','#82905A'])]
data={}
def face(m,vs):data.setdefault(m,[]).append([tuple(v) for v in vs])
def branch(a,b,r0,r1,m,sides=6):
    axis=(b-a).normalized();ref=Vector((1,0,0)) if abs(axis.z)>.85 else Vector((0,0,1));u=axis.cross(ref).normalized();v=axis.cross(u)
    directions=[u*math.cos(i*math.tau/sides)+v*math.sin(i*math.tau/sides) for i in range(sides)]
    for i in range(sides):
        j=(i+1)%sides;face(m,[a+directions[i]*r0,a+directions[j]*r0,b+directions[j]*r1,b+directions[i]*r1])
    face(m,[b+z*r1 for z in directions])
def leaf(p,theta,l,w,drop,m):
    u=Vector((math.cos(theta),math.sin(theta),-.14));v=Vector((-u.y,u.x,0));tip=p+u*l+Vector((0,0,drop));mid=p+(tip-p)*.54
    spine=mid+Vector((0,0,w*.34))
    for loop in [[p,mid-v*w,spine],[p,spine,mid+v*w],[spine,mid-v*w,tip],[mid+v*w,spine,tip]]:face(m,loop)
def young(u,n,h,leafiness):
    base=G(u,n,.16);trunk=base+Vector((rng.uniform(-.19,.19),rng.uniform(-.15,.15),h*.71));branch(base,trunk,.105,.046,bark,11);branch(base,base+(trunk-base)*.43,.115,.093,wrap,12)
    for k in range(3):
        t=.5+k*math.tau/3;foot=base+Vector((math.cos(t)*1.08,math.sin(t)*1.08,0));branch(foot,base+(trunk-base)*.49,.024,.018,supports)
    for j in range(22):
        theta=j*2.4+rng.uniform(-.35,.35);z=rng.uniform(.38,.91)
        start=base+(trunk-base)*z;horiz=rng.uniform(.85,1.7)*(1.3-z*.41)
        elbow=start+Vector((math.cos(theta)*horiz*.45,math.sin(theta)*horiz*.45,rng.uniform(.38,.91)))
        end=elbow+Vector((math.cos(theta+.12)*horiz*.60,math.sin(theta+.12)*horiz*.60,rng.uniform(.43,1.04)))
        branch(start,elbow,.043,.026,bark);branch(elbow,end,.027,.013,bark)
        for k in range(7):
            t=theta+(-1)**k*rng.uniform(.45,1.5);origin=elbow.lerp(end,rng.random());tip=origin+Vector((math.cos(t)*rng.uniform(.25,.65),math.sin(t)*rng.uniform(.24,.65),rng.uniform(.25,.72)));branch(origin,tip,.013,.004,twigs,5)
            for j2 in range(leafiness):
                lpos=origin.lerp(tip,rng.uniform(.15,1));q=t+rng.uniform(-1.5,1.5);twig=lpos+Vector((math.cos(q)*rng.uniform(.15,.37),math.sin(q)*rng.uniform(.13,.35),rng.uniform(-.09,.19)));branch(lpos,twig,.0034,.0015,twigs,4)
                for j3 in range(5):leaf(twig.lerp(lpos,j3*.15),q+(-1)**j3*rng.uniform(.56,1.42),rng.uniform(.075,.145),rng.uniform(.019,.036),rng.uniform(-.035,.035),rng.choice(fol))
# Staked trees stand outside the lettering sightline and leave the historic walking throat open.
for u,n,h,leaves in [(4.25,2.9,5.9,7),(13.2,2.7,6.75,5),(-22,2.9,5.4,5),(-27.9,2.7,6.6,5),(-32,1.9,5.1,4)]:young(u,n,h,leaves)
for u0,u1 in [(2.5,16.7),(-33.6,-20.1)]:
    p=[G(u0,1.85,.14),G(u0,3.52,.14),G(u1,3.52,.14),G(u1,1.85,.14)]
    face(soil,p)
    for pos in [1.82,3.55]:
        face(stone,[G(u0,pos-.057,.165),G(u0,pos+.057,.165),G(u1,pos+.057,.165),G(u1,pos-.057,.165)])
    for i in range(round((u1-u0)*33)):
        u=rng.uniform(u0,u1);n=rng.uniform(1.91,3.44);p=G(u,n,.145)
        for j in range(6):leaf(p,rng.random()*math.tau,rng.uniform(.08,.16),rng.uniform(.007,.018),rng.uniform(.06,.24),rng.choice(fol))
for m,faces in data.items():
    vs=[];indices=[];index={}
    for f in faces:
        poly=[]
        for v in f:
            key=tuple(round(n,5) for n in v)
            if key not in index:index[key]=len(vs);vs.append(key)
            poly.append(index[key])
        if len(set(poly))>=3:indices.append(poly)
    me=bpy.data.meshes.new(m.name);me.from_pydata(vs,[],indices);me.update();me.materials.append(m);o=bpy.data.objects.new('街沿 · '+m.name,me);C.objects.link(o)
def export(items,dest):
    bpy.ops.object.select_all(action='DESELECT')
    for o in items:o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(D/'实时'/dest),use_selection=True,export_format='GLB',export_yup=True,export_cameras=False,export_animations=False)
gate=bpy.data.collections['10 入口 · 铭牌、门卫及门禁'];export(list(gate.objects),'entrance.glb');export(list(C.objects),'avenue.glb')
bpy.data.libraries.write(str(D/'资产/入口幼树与街沿.blend'),{C},fake_user=True,compress=True)
bpy.data.libraries.write(str(D/'资产/校门与双语铭牌.blend'),{gate},fake_user=True,compress=True)
bpy.data.libraries.write(str(D/'资产/双语铭牌.blend'),{o for o in gate.objects if any(n in o.name for n in ['墙面','外缘','背面','字槽','标志','模板','落地'])},fake_user=True,compress=True)
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase10.blend'),compress=True)
