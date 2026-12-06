"""Open the Phase02 campus before running this script. Outputs are confined to Phase03."""
import bpy,bmesh,json,math,sys
from pathlib import Path
from mathutils import Vector,Matrix
here=Path(__file__).resolve().parent;out=here.parent;project=out.parent
sys.dont_write_bytecode=True;sys.path[:0]=[str(here),str(project/'Phase02/脚本')]
from theatre import Parts,GROUPS,palette,shell,auditorium,seats,soffit
from geometry import frame
from campus import revise,terrain
from details import site,signed_entry
assert Path(bpy.data.filepath).resolve()==project/'Phase02/Zhonghua_Campus_Phase02.blend'
bpy.context.preferences.filepaths.save_version=0
sc=bpy.context.scene;D=bpy.data
db=json.loads((project/'Phase01/数据/campus.json').read_text());assets={a['id']:a for a in db['assets']}
roots={o.get('id'):o for o in sc.objects if o.get('id')};r=roots['ZHC-008'];old=list(r.children)
scale=db['calibration']['metres_per_reference_pixel'];ox,oy=-165*scale,-508*scale;angle=math.radians(-42);F=frame((ox,oy),angle)
tcol=r.users_collection[0]
anchor=D.objects.new('剧场建筑坐标 (m)',None);tcol.objects.link(anchor);anchor.parent=r;anchor.location=(ox-r.location.x,oy-r.location.y,0);anchor.rotation_euler.z=angle
groups={}
for g in GROUPS:
    coll=D.collections.new('Theatre_'+g);tcol.children.link(coll)
    node=D.objects.new('Theatre_'+g,None);coll.objects.link(node);node.parent=anchor;node['part']=g;node.empty_display_size=.18
    groups[g]=(coll,node)
bpy.context.view_layer.update()
for o in old:
    name=o.name
    if any(k in name for k in ('低翼','侧门内槛','服务门过梁','后台')):
        g='Roof' if '屋面' in name else 'Exterior';coll,node=groups[g]
        world=o.matrix_world.copy();o.users_collection[0].objects.unlink(o);coll.objects.link(o);o.parent=node;o.matrix_world=world
    else:bpy.data.objects.remove(o,do_unlink=True)
m=palette();p=Parts(m,groups);shell(p);positions=auditorium(p)
p.box('Facade','低翼端部服务玻璃','glass',2.37,30.06,4.10,30.10,.18,2.26)
site(p);p.finish();seats(groups['Seats'],m,positions)
# Remove old stylised avenue trees whose crowns penetrate the drawn theatre footprint.
inv=anchor.matrix_world.inverted()
def inside(v):
    x,y,_=inv@v
    return (-1<x<13 and -1<y<31.5) or (11<x<67 and -.9<y<48.55) or (59<x<82 and -4.9<y<53)
for ob in list(D.collections['23_既有树位'].objects):
    if inside(ob.matrix_world.translation):D.objects.remove(ob,do_unlink=True)
for ob in D.collections['15_Landscape'].objects:
    if ob.name.startswith(('GREEN · 树干','GREEN · 树枝')):
        bm=bmesh.new();bm.from_mesh(ob.data);remove=[v for v in bm.verts if inside(ob.matrix_world@v.co)]
        bmesh.ops.delete(bm,geom=remove,context='VERTS');bm.to_mesh(ob.data);bm.free()

terrain(F);camp_cams=revise(assets,roots,m);signed_entry(assets,roots)
def light(name,typ,pos,target,energy,color,size,mode):
    coll,n=groups['Lighting'];d=D.lights.new(name,typ);o=D.objects.new(name,d);coll.objects.link(o);o.parent=n;o.location=pos
    o.rotation_euler=(Vector(target)-Vector(pos)).to_track_quat('-Z','Y').to_euler();d.color=color;d.energy=energy
    if typ=='AREA':d.shape='DISK';d.size=size
    if typ=='SPOT':d.spot_size=math.radians(61);d.spot_blend=.72;d.shadow_soft_size=.35
    o['simulation']=True;o['mode']=mode;o['watts']=energy
for y in (9.1,21.3):
    light('顶棚漫射 · 模拟','AREA',(42.6,y,soffit(42.6)-.16),(42.6,y,0),3000,(1,.94,.84),4.25,'house')
for x,z in [(30,6.23),(54,8.7),(60,10.0)]:
    light('座区反射补光 · 虚拟','AREA',(x,15.2,z-.22),(x-7,15,1),1750,(.88,.91,1),7.5,'house')
for i,y in enumerate((7.5,13,18.5,23)):
    light('台口展示光 · 虚拟','SPOT',(26.15,y,6.18),(17.8,10+i*3.2,.15),3200,(1,.85,.69),1,'stage')
for y in (4,16,31,43):
    light('门厅漫射 · 模拟','AREA',(72.4,y,3.26 if y>30 else 8.1),(70,y,.2),700,(1,.88,.70),4.7,'foyer')
C={}
def cam(k,pos,target,lens=38,ortho=0):
    coll,n=groups['Cameras'];d=D.cameras.new(k);o=D.objects.new(k,d);coll.objects.link(o);o.parent=n;o.location=pos
    o.rotation_euler=(Vector(target)-Vector(pos)).to_track_quat('-Z','Y').to_euler();d.lens=lens;d.clip_start=.065;d.clip_end=2000
    if ortho:d.type='ORTHO';d.ortho_scale=ortho
    C[k]=o;return o
cam('02_剧场广场全景',(91,84,10.4),(40,25.5,5),25)
cam('03_塔与曲面屋盖',(-29,-46,24),(41,14,7),34)
cam('04_悬挑入口',(87,67,1.78),(70,46.3,4.8),30)
cam('05_前厅公共楼梯',(76,20.3,1.83),(73,6.9,2.52),30)
cam('06_观众厅全景',(60.9,23.7,6.15),(27,14,2.24),28)
cam('07_观众席视角',(48.6,12.0,3.63),(18.5,15.,2.74),36)
cam('08_舞台回望',(15.2,14.2,1.81),(49.4,15.5,3.20),26)
cam('09_纵向建筑剖面',(56,-91,13),(40,15.2,5.6),40,97)
cam('10_蓝调广场',(91,84,10.4),(40,25.5,5),25)
cam('11_低翼转角',(-14,48,2.2),(10,23,5.5),27)
cam('12_两翼与拆顶',(109,102,84),(41,20,4),41,121)
cam('13_座椅构造',(36.61,14.6,.91),(38.76,15.5,.46),46)
# Camera path is sampled from an arc-length polyline. Round corners at walking scale.
walk=[(72.11,65,1.74),(72.11,49.1,1.74),(72.11,47.5,1.83),(72.11,32,1.83),(74.36,15,1.83),(74.36,10.42,1.83),(74.36,5.78,3.98)]
for j in range(1,17):
    a=math.pi*j/16;walk.append((73.38+.98*math.cos(a),5.78-.98*math.sin(a),3.98))
walk += [(72.40,6.10,4.27),(72.40,10.40,6.13),(72.40,11.05,6.13),(70.3,11.05,6.13),(68.2,15.15,6.13),(64.1,15.15,6.13),(64.1,24.8,6.13),(61.4,24.8,6.13),(60.8,24.8,6.13)]
def rounded(points):
    pts=list(map(Vector,points));result=[pts[0]]
    for a,b,c in zip(pts,pts[1:],pts[2:]):
        radius=min(.50,(b-a).length*.28,(c-b).length*.28);u=b+(a-b).normalized()*radius;v=b+(c-b).normalized()*radius
        for j in range(9):
            t=j/8;result.append((1-t)**2*u+2*t*(1-t)*b+t*t*v)
    return result+[pts[-1]]
pts=rounded(walk);dist=[0.]
for a,b in zip(pts,pts[1:]):dist.append(dist[-1]+(b-a).length)
import bisect
def sample(d):
    i=max(0,min(len(pts)-2,bisect.bisect_right(dist,d)-1));return pts[i].lerp(pts[i+1],min(1,max(0,(d-dist[i])/(dist[i+1]-dist[i]))))
def animate(o,keys):
    prev=None
    for f,pos,at in keys:
        o.location=pos;q=(Vector(at)-Vector(pos)).to_track_quat('-Z','Y');eu=q.to_euler('XYZ',prev) if prev else q.to_euler();o.rotation_euler=eu;prev=eu
        o.keyframe_insert('location',frame=f);o.keyframe_insert('rotation_euler',frame=f)
    for fc in o.animation_data.action.fcurves:
        for k in fc.keyframe_points:k.interpolation='BEZIER';k.handle_left_type='AUTO_CLAMPED';k.handle_right_type='AUTO_CLAMPED'
w=cam('FP_道路至观众厅',walk[0],walk[1],32);frames=round(dist[-1]/1.27*24);keys=[]
for f in sorted(set(range(0,frames+1,4))|{frames}):
    s=dist[-1]*f/frames;pos=sample(s);ta=sample(min(dist[-1],s+1.1));dr=ta-pos
    if dr.length<.05:dr=Vector((-1,0,0))
    dr.z*=.23;keys.append((100+f,pos,pos+dr))
animate(w,keys);w['路线']='首层入口—前厅—折返楼梯—上层侧门—观众席后通道；设计平面导览';w['eye_height_m']=1.65
for name,poses,ats in [
    ('CAM_校园推进',[(210,222,165),(148,148,88),(104,103,38)],[(12,15,0),(32,22,3),(42,24,5)]),
    ('CAM_剧场缓弧',[(113,72,14),(103,91,14),(85,107,14)],[(46,24,6)]*3),
    ('CAM_幕墙横移',[(81,63,2.1),(74,63,2.1),(67,63,2.1)],[(71,46,4),(63,46,4),(56,46,4)]),
    ('CAM_剖面缓推',[(75,-98,24),(66,-86,21),(56,-80,18)],[(40,15,5)]*3)]:
    o=cam(name,poses[0],ats[0],39);animate(o,list(zip((100,280,460),poses,ats)))
    o['range']='100–460'
sc.render.fps=24;sc.frame_end=100+frames;sc.frame_set(1)
# Independent lighting presets on frames 1–4, followed by daily mode for the walk.
sun=next(o for o in sc.objects if o.type=='LIGHT' and o.data.type=='SUN')
bg=sc.world.node_tree.nodes['Background'];sky=next(n for n in sc.world.node_tree.nodes if n.type=='TEX_SKY' and n.sky_type=='NISHITA')
mix=sc.world.node_tree.nodes.new('ShaderNodeMixRGB');sc.world.node_tree.links.new(sky.outputs[0],mix.inputs[1]);sc.world.node_tree.links.new(mix.outputs[0],bg.inputs[0]);mix.inputs[2].default_value=(.27,.39,.72,1)
for f,label,sunpow,bgpow,elev,house,stage,foyer in [(1,'A 日光',3,.19,42,.16,.05,.36),(2,'B 日常开放',2,.13,39,1,.50,1),(3,'C 舞台展示',.6,.08,22,.10,1.48,.54),(4,'D 蓝调',.32,.72,5.0,.50,.46,1.6),(100,'第一人称 · 日常开放',2,.13,39,1,.50,1)]:
    mix.inputs[0].default_value=1 if f==4 else 0;mix.inputs[0].keyframe_insert('default_value',frame=f);sc.timeline_markers.new(label,frame=f);sun.data.energy=sunpow;sun.data.keyframe_insert('energy',frame=f)
    sky.sun_elevation=math.radians(elev);sky.keyframe_insert('sun_elevation',frame=f)
    bg.inputs[1].default_value=bgpow;bg.inputs[1].keyframe_insert('default_value',frame=f)
    for o in groups['Lighting'][0].objects:
        if o.type=='LIGHT':
            o.data.energy=o['watts']*{'house':house,'stage':stage,'foyer':foyer}[o['mode']];o.data.keyframe_insert('energy',frame=f)
# Real longitudinal clipping, including finished visible cut faces; shared chairs are culled by row.
sc.frame_set(1);bpy.context.view_layer.update()
coll,node=groups['Section'];mi=anchor.matrix_world.inverted()
for group,(source,_) in groups.items():
    if group in ('Section','Cameras','Lighting'):continue
    for orig in list(source.objects):
        if orig.type!='MESH' or orig.name.startswith(('广场扇形','剧场与文体','草坪边低位','低位灯磨砂')):continue
        mat=mi@orig.matrix_world;by=[(mat@Vector(p)).y for p in orig.bound_box]
        if max(by)<15.2:continue
        o=orig.copy();o.name='剖 · '+orig.name;coll.objects.link(o);o.parent=node;o.matrix_basis=mat
        if min(by)<15.2:
            d=orig.data.copy();bm=bmesh.new();bm.from_mesh(d);bm.transform(mat)
            cut=bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,15.2,0),plane_no=(0,1,0),clear_inner=True,dist=.00001)
            rims=[e for e in cut['geom_cut'] if isinstance(e,bmesh.types.BMEdge) and e.is_boundary]
            if rims:bmesh.ops.holes_fill(bm,edges=rims,sides=0)
            bm.transform(mat.inverted());bm.to_mesh(d);bm.free();o.data=d
        o['derived_section']=True
def lc(layer,c):return layer.layer_collection.children[tcol.name].children[c.name]
sc.view_layers[0].name='完整';lc(sc.view_layers[0],coll).exclude=True
diffuser=D.collections.new('屋顶随动灯面');groups['Lighting'][0].children.link(diffuser)
for o in list(groups['Lighting'][0].objects):
    if o.type=='MESH':
        groups['Lighting'][0].objects.unlink(o);diffuser.objects.link(o)
for title,hidden in [('拆顶',['Section','Roof']),('室内分层',['Section','Roof','Facade','Exterior','Structure']),('纵剖',[g for g in GROUPS if g not in ('Section','Cameras','Lighting')])]:
    l=sc.view_layers.new(title);l.use=False
    for g in hidden:lc(l,groups[g][0]).exclude=True
    if title in ('拆顶','室内分层','纵剖'):lc(l,groups['Lighting'][0]).children[diffuser.name].exclude=True
sc.render.use_single_layer=True
def settings(camera):
    sc.camera=camera;sc.frame_set(1);sc.render.engine='CYCLES';sc.cycles.samples=64;sc.cycles.use_denoising=True
    sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.25
    sc.render.resolution_x=3840;sc.render.resolution_y=2160;sc.render.resolution_percentage=100
    sc['phase']='03 · 剧场与公共空间';sc['lighting_presets']='帧1 日光，2 日常，3 舞台，4 蓝调，100起漫游'
    sc['walk_camera']=w.name;sc['section_plane_local_y_m']=15.2
    for s in D.screens:
        for a in s.areas:
            if a.type=='VIEW_3D':a.spaces.active.region_3d.view_perspective='CAMERA';a.spaces.active.clip_end=3000
settings(D.objects['P2 01_校园鸟瞰'])
cc=D.collections.new('24_校园校准机位');sc.collection.children.link(cc)
cam_names={'pool':'14_起孟楼池厅','dining':'15_起孟楼绿色桁架','teaching':'16_元培楼草坪入口','ZHC-006':'17_芒种楼入口','ZHC-007':'18_谷雨楼入口'}
camera_data={}
for key,(pos,at,lens) in camp_cams.items():
    n=cam_names[key];d=D.cameras.new(n);o=D.objects.new(n,d);cc.objects.link(o);o.location=pos;o.rotation_euler=(Vector(at)-Vector(pos)).to_track_quat('-Z','Y').to_euler();d.lens=lens;camera_data[n]=[pos,at,lens]
(out/'资料/校准相机.json').write_text(json.dumps(camera_data,ensure_ascii=False,indent=2))
(out/'资料/剧场路径.json').write_text(json.dumps({'units':'local xyz metres, z up','speed_m_s':1.27,'first_frame':100,'last_frame':100+frames,'path_xyz':[list(v) for v in pts],'seat_count_model':len(positions)},indent=2))
bpy.ops.outliner.orphans_purge(do_recursive=True)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Zhonghua_Campus_Phase03.blend'),compress=True)
D.libraries.write(str(out/'资产/剧场_PBR材质库.blend'),{mat for mat in m.values() if mat.name.startswith('T3 ')},fake_user=True,compress=True)
# Rebase the independent file in theatre coordinates; source campus transforms are retained in the master.
keep=set(tcol.all_objects)|{sun}
for o in list(D.objects):
    if o not in keep:bpy.data.objects.remove(o,do_unlink=True)
anchor.parent=None;anchor.location=(0,0,0);anchor.rotation_euler=(0,0,0);r.location=(0,0,0);anchor.parent=r
sun.rotation_euler.z-=angle
for c in list(D.collections):
    if not c.all_objects:bpy.data.collections.remove(c)
settings(C['02_剧场广场全景']);sc['coordinate_system']='局部米制，+X 指向前厅，+Y 指向长窗侧'
bpy.ops.outliner.orphans_purge(do_recursive=True)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'资产/山峰剧场_Phase03.blend'),compress=True)
