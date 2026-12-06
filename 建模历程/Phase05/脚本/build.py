"""Run with Blender 4.3 in background, with the Phase04 campus open."""
from pathlib import Path
import bpy, math, sys, json, random
from mathutils import Vector
out=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(out.parent/'Phase04/脚本'));sys.dont_write_bytecode=True
sys.path.insert(0,str(out/'脚本'))
from common import edge,linear
s=bpy.context.scene
s.render.engine='CYCLES';s.view_settings.view_transform='AgX';s.cycles.use_denoising=True;s.cycles.samples=32
s.cycles.max_bounces=8;s.cycles.transmission_bounces=6
bpy.context.preferences.filepaths.save_version=0
bpy.context.window.view_layer=s.view_layers['完整']
for l in s.view_layers:l.use=l.name=='完整'
def node(nt,kind,x,y,label):
    n=nt.nodes.new(kind);n.location=(x,y);n.label=label;return n
def tex(m,kind,tile):
    nt=m.node_tree;b=nt.nodes.get('Principled BSDF');wire=nt.links.new
    co=node(nt,'ShaderNodeTexCoord',-1150,-600,'局部米制');scale=node(nt,'ShaderNodeVectorMath',-930,-600,'米 / 重复周期');scale.operation='SCALE';scale.inputs['Scale'].default_value=1/tile;wire(co.outputs['Object'],scale.inputs[0])
    for i,channel in enumerate(('Height','Roughness','Albedo')):
        im=bpy.data.images.load(str(out/'资产/纹理'/(kind+'_'+channel+'.png')),check_existing=True)
        im.colorspace_settings.name='sRGB' if i==2 else 'Non-Color'
        t=node(nt,'ShaderNodeTexImage',-700,-440-285*i,channel);t.image=im;t.projection='BOX';t.projection_blend=.17;wire(scale.outputs[0],t.inputs[0])
        if i==0:
            bump=node(nt,'ShaderNodeBump',-150,-450,'表面微结构');bump.inputs['Strength'].default_value=.22;bump.inputs['Distance'].default_value=.00042 if kind=='织纹' else .0011
            if b.inputs['Normal'].is_linked:wire(b.inputs['Normal'].links[0].from_socket,bump.inputs['Normal'])
            wire(t.outputs[0],bump.inputs['Height']);wire(bump.outputs[0],b.inputs['Normal'])
        if i==1:wire(t.outputs[0],b.inputs['Roughness'])
        if i==2:
            mix=node(nt,'ShaderNodeMixRGB',-120,-920,'保留原有分缝与颜色');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=.24
            bc=b.inputs['Base Color'];mix.inputs[1].default_value=bc.default_value
            if bc.is_linked:wire(bc.links[0].from_socket,mix.inputs[1])
            wire(t.outputs[0],mix.inputs[2]);wire(mix.outputs[0],bc)
    m['纹理周期米']=tile
def noise_ramp(m,scale,a,b):
    nt=m.node_tree;co=node(nt,'ShaderNodeTexCoord',-720,560,'物体坐标');n=node(nt,'ShaderNodeTexNoise',-480,560,'局部差异');n.inputs['Scale'].default_value=scale;nt.links.new(co.outputs['Object'],n.inputs[0])
    r=node(nt,'ShaderNodeValToRGB',-210,560,'色域');r.color_ramp.elements[0].color=a;r.color_ramp.elements[1].color=b;nt.links.new(n.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
for m in bpy.data.materials:
    if not m.use_nodes:continue
    nt=m.node_tree;b=nt.nodes.get('Principled BSDF')
    if not b:continue
    n=m.name
    if any(k in n for k in ['混凝土','砂色端墙','露骨料','灰石板','浅石面','石材','矿物墙面','横纹浅','道路沥青','蓝绿色跑道','室内暖白','前厅浅石']):tex(m,'矿物',.72)
    elif '软包' in n:tex(m,'织纹',.096);b.inputs['Sheen Weight'].default_value=.58
    elif '木面' in n:tex(m,'木纹',.65)
    elif '树皮' in n:tex(m,'树皮',.38)
    elif '玻璃' in n and '替代' not in n:
        b.inputs['Base Color'].default_value=linear('f2f7f5');b.inputs['Transmission Weight'].default_value=.985;b.inputs['Roughness'].default_value=.048;b.inputs['IOR'].default_value=1.51
    elif '绿窗框' in n:
        b.inputs['Base Color'].default_value=linear('43816a');b.inputs['Coat Weight'].default_value=.32;b.inputs['Coat Roughness'].default_value=.29;b.inputs['Metallic'].default_value=.29
    elif any(k in n for k in ['窗框','钢材','喷粉','氧化铝','不锈钢','栏杆']):b.inputs['Coat Weight'].default_value=.12
    elif '叶色' in n:
        tr=node(nt,'ShaderNodeBsdfTranslucent',0,-230,'逆光叶肉');tr.inputs[0].default_value=b.inputs[0].default_value;mx=node(nt,'ShaderNodeMixShader',370,0,'薄叶透光');mx.inputs[0].default_value=.24
        nt.links.new(b.outputs[0],mx.inputs[1]);nt.links.new(tr.outputs[0],mx.inputs[2]);nt.links.new(mx.outputs[0],nt.nodes['Material Output'].inputs[0])
    elif any(k in n for k in ['远景','外围','秋草','场心运动草皮']):
        col=b.inputs[0].default_value[:3];noise_ramp(m,.14 if '草皮' not in n else 2,tuple(.66*c for c in col)+(1,),tuple(min(1,c*1.23) for c in col)+(1,))
    elif '朱雀河' in n:
        b.inputs['Coat Weight'].default_value=.06;b.inputs['Roughness'].default_value=.095;b.inputs['Transmission Weight'].default_value=.30
        no=next(v for v in nt.nodes if v.type=='TEX_NOISE');no.noise_dimensions='4D';no.inputs['W'].default_value=.32;no.inputs['W'].keyframe_insert('default_value',frame=1);no.inputs['W'].default_value=.92;no.inputs['W'].keyframe_insert('default_value',frame=480)
    m.asset_mark()
# Use sub-centimetre bevels only on opaque fabricated edges. Leave protected building meshes untouched.
edged=[]
for ob in list(s.objects):
    if ob.type!='MESH' or not ob.data.materials or not ob.name.startswith(('ZHC-','FIX04','LAND04')):continue
    if any(k in ob.name for k in ['管箍支座','门前石板步道','座面支承','洞口过梁','雨水管','门窗横框','转角栏板','窗台压顶','金属扶手','门扇竖框','台阶踏步','浅色长凳']):
        mod=ob.modifiers.new('05 加工棱边','BEVEL');mod.width=.003;mod.segments=3;mod.limit_method='ANGLE';mod.harden_normals=True
        edged.append(ob.name)
# Round the shared sapling leaves in plan by adding a curved shoulder on every blade edge.
import bmesh
for me in list(bpy.data.meshes):
    if not me.name.startswith('落叶乔木') or '近景' not in me.name:continue
    bm=bmesh.new();bm.from_mesh(me)
    leafedges=[e for e in bm.edges if e.is_boundary and e.link_faces and '叶色' in me.materials[e.link_faces[0].material_index].name]
    desc=[(e, (e.verts[0].co+e.verts[1].co)/2-e.link_faces[0].calc_center_median()) for e in leafedges]
    import bmesh.utils
    for e,offset in desc:
        _,v=bmesh.utils.edge_split(e,e.verts[0],.5);v.co+=offset*.34
    for f in bm.faces:
        if '叶色' in me.materials[f.material_index].name:f.smooth=True
    bm.to_mesh(me);bm.free();me.update()
# Four lighting exposures on marked frames, plus persistent named World assets.
col=bpy.data.collections.new('05 · 公共空间照明');s.collection.children.link(col)
def area(name,pos,w,power):
    d=bpy.data.lights.new(name,'AREA');o=bpy.data.objects.new(name,d);col.objects.link(o);o.location=pos;d.specular_factor=.12;d.shape='RECTANGLE';d.size=w*1.5;d.size_y=.68;d.energy=power;d.color=(1,.84,.65);return o
F,L=edge('ZHC-001',2)
lamps=[]
for row,z in [(0,4.05),(1,8.45),(2,12.80),(3,17.17)]:
    for j in (1,3,5):
        lamps.append(area('元培南廊间接光',(*F((j+.42)*L*.81/6,1.48),z),2.1,180))
F,L=edge('ZHC-003',5)
for x in (6,14,23):lamps.append(area('餐厅公共厅间接光',(*F(x,23),4.05),3,340))
world=bpy.data.worlds.new('05 · 天空与云层');s.world=world;world.use_nodes=True
nt=world.node_tree;bg=nt.nodes['Background'];sky=node(nt,'ShaderNodeTexSky',-620,260,'物理天空');sky.sky_type='NISHITA';sky.sun_disc=False
co=node(nt,'ShaderNodeTexCoord',-890,-120,'天空方向');noise=node(nt,'ShaderNodeTexNoise',-660,-120,'薄云覆盖');noise.inputs['Scale'].default_value=5.2;noise.inputs['Detail'].default_value=4;noise.inputs['Distortion'].default_value=.36;nt.links.new(co.outputs['Normal'],noise.inputs[0])
r=node(nt,'ShaderNodeValToRGB',-440,-140,'薄云密度');r.color_ramp.elements[0].position=.48;r.color_ramp.elements[1].position=.75;r.color_ramp.elements[1].color=(.56,.56,.56,1);nt.links.new(noise.outputs[0],r.inputs[0])
mx=node(nt,'ShaderNodeMixRGB',-130,100,'天空散射');nt.links.new(r.outputs[0],mx.inputs[0]);nt.links.new(sky.outputs[0],mx.inputs[1]);nt.links.new(mx.outputs[0],bg.inputs[0])
sun=next(o for o in s.objects if o.type=='LIGHT' and o.data.type=='SUN')
sun.animation_data_clear();sun.data.animation_data_clear()
indoor=[(o,o.data.energy) for o in s.objects if o.type=='LIGHT' and o!=sun and o not in lamps]
for fr,label,el,az,intensity,power,angle,colour,cloud,inter in [
 (1,'晴天',36,-48,.19,3.2,2.1,(1,.90,.77),(.95,1.08,1.3,1),.45),
 (25,'阴天',40,-42,.19,.22,18,(.91,.94,1),(1.3,1.4,1.55,1),.65),
 (49,'黄金时刻',13,82,.25,2.45,2,(1,.74,.48),(1.18,.96,.84,1),.75),
 (73,'蓝调',2.2,60,.43,.24,6,(.52,.66,1),(.55,.81,1.65,1),1.80)]:
    theta,phi=map(math.radians,(el,az));direction=Vector((math.cos(phi)*math.cos(theta),math.sin(phi)*math.cos(theta),math.sin(theta)))
    sun.rotation_euler=(-direction).to_track_quat('-Z','Y').to_euler();sun.keyframe_insert('rotation_euler',frame=fr)
    for prop,val in [('energy',power),('color',colour),('angle',math.radians(angle))]:
        setattr(sun.data,prop,val);sun.data.keyframe_insert(prop,frame=fr)
    for prop,val in [('sun_elevation',theta),('sun_rotation',phi),('air_density',1.),('dust_density',1.1)]:
        setattr(sky,prop,val);sky.keyframe_insert(prop,frame=fr)
    for sock,val in [(bg.inputs[1],intensity),(mx.inputs[2],cloud)]:
        sock.default_value=val;sock.keyframe_insert('default_value',frame=fr)
    for o in lamps:
        o.data.energy=(100 if '元培' in o.name else 310)*(.04 if fr<49 else .4 if fr==49 else 1);o.data.keyframe_insert('energy',frame=fr)
    for o,base in indoor:
        o.data.energy=base*(inter if '台口' not in o.name else (.1 if fr!=73 else 3.5));o.data.keyframe_insert('energy',frame=fr)
    s.timeline_markers.new('05 '+label+(' · 舞台展示' if fr==73 else ' · 日常开放'),frame=fr)
for owner in [sun,sun.data,nt]+[o.data for o in lamps]+[o.data for o,_ in indoor]:
    if owner.animation_data and owner.animation_data.action:
        for fc in owner.animation_data.action.fcurves:
            for k in fc.keyframe_points:k.interpolation='CONSTANT'
def camera(name,pos,target,lens):
    d=bpy.data.cameras.new(name);o=bpy.data.objects.new('05 '+name,d);col.objects.link(o);o.location=pos;o.rotation_euler=(Vector(target)-Vector(pos)).to_track_quat('-Z','Y').to_euler();d.lens=lens;d.clip_end=3000;return o
from repair import refine
refine(out,camera)
camera('西南低空',(-339,-408,195),(-33,-5,0),34)
camera('河侧低空',(306,312,185),(-27,-7,0),32)
s.camera=bpy.data.objects['05 西南低空'];s.frame_set(1);s.render.resolution_x=3840;s.render.resolution_y=2160;s.render.resolution_percentage=100
s.render.film_transparent=False
# Blue-hour sky retains a cool diffuse component even when the sun is below the facade.
for owner in [nt]:
    for fr,value in [(1,(1,1,1,1)),(25,(.88,.93,1,1)),(49,(1,1,1,1)),(73,(.37,.58,1.0,1))]:
        if fr==1:
            tint=node(nt,'ShaderNodeMixRGB',80,105,'天空色温');tint.blend_type='MULTIPLY';tint.inputs[0].default_value=1
            nt.links.new(mx.outputs[0],tint.inputs[1]);nt.links.new(tint.outputs[0],bg.inputs[0])
        tint.inputs[2].default_value=value;tint.inputs[2].keyframe_insert('default_value',frame=fr)
s.frame_set(1)
bpy.data.texts.load(str(out/'脚本/presets.py'),internal=True)
bpy.ops.file.pack_all()
for im in bpy.data.images:
    if im.packed_file and im.filepath:im.filepath='//资产/纹理/'+Path(im.filepath).name
bpy.data.libraries.write(str(out/'资产/镜头与光照.blend'),{world}|{o for o in s.objects if o.type in ('CAMERA','LIGHT')},fake_user=True,compress=True)
bpy.data.libraries.write(str(out/'资产/校园表面.blend'),set(bpy.data.materials),fake_user=True,compress=True)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Zhonghua_Campus_Phase05.blend'),compress=True)
(out/'核验/建模.json').write_text(json.dumps(dict(beveled=edged,materials=len(bpy.data.materials),images=[(i.name,bool(i.packed_file)) for i in bpy.data.images if i.type=='IMAGE']),ensure_ascii=False,indent=2))
