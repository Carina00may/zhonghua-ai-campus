"""Run Blender in background with the Phase01 master opened, then -P this file."""
import bpy
import json
import math
import sys
from pathlib import Path
from mathutils import Vector

here=Path(__file__).resolve().parent
sys.dont_write_bytecode=True
sys.path.insert(0,str(here))
from geometry import Builder,frame
from facades import Envelope
from materials import palette
from canopy import refresh_trees

out=here.parent
base=out.parent/'Phase01'
assert Path(bpy.data.filepath).resolve()==(base/'Zhonghua_Campus_Phase01.blend').resolve()
sc=bpy.context.scene
db=json.loads((base/'数据/campus.json').read_text())
config=json.loads((out/'数据/立面参数.json').read_text())
m=palette(config['ZHC-008'])
roots={o.get('id'):o for o in sc.objects if o.get('id')}
scale=db['calibration']['metres_per_reference_pixel']
def wp(x,y):return ((x-1180)*scale,(555-y)*scale)
theatre_frame=frame(wp(1015,1063),math.radians(-42))
keep={
    'teaching':['屋面层','屋面女儿墙','屋面薄檐'],
    'training':['屋面层','屋面女儿墙'],
    'residence':['屋面层','屋面女儿墙'],
    'dining':['屋面层','屋面女儿墙','屋面薄檐','带形屋顶采光带','采光带分格','屋面矮设备体'],
    'sports':['薄檐挑板','上屋面'],
    'activity':['屋面凸起'],
}
evidence={'ZHC-001':'P09 P22 V3-009 V3-133 V3-145','ZHC-002':'P03 P17 P26 V2-017 W12-130 W12-142','ZHC-003':'P04 P10 V1-049 W12-124','ZHC-004':'P02 P08 P18 P23','ZHC-005':'P07 P12 V1-009 V1-121','ZHC-006':'P11 P19 W12-124','ZHC-007':'P13 P17 P20 W12-124','ZHC-008':'P05 P06 P14 P15 P16 P24 V1-101'}
changes={}
for a in db['assets'][:8]:
    code=a['id'];root=roots[code];style=a['style']
    root['phase02_evidence']=evidence[code]
    root['phase02_dimensions']='设计总高；现场重复构件模数和退距为可编辑推断。'
    root['phase02_parameters']=json.dumps(config[code],ensure_ascii=False)
    replaced=[]; inherited=[]
    for ob in list(root.children):
        replace=not any(key in ob.name for key in keep.get(style,[]))
        if style=='theatre':
            replace=any(key in ob.name for key in ('舞台后部低翼','侧翼端墙','侧翼幕墙','侧翼窄窗竖框','前厅首层内退','前厅门窗分格'))
        if replace:
            replaced.append(ob.name);bpy.data.objects.remove(ob,do_unlink=True)
        else:
            inherited.append(ob.name)
            if ob.type=='MESH' and ob.data.materials:
                name=ob.name
                key='light'
                if any(k in name for k in ('屋面层','上屋面','曲面屋盖')):key='roof'
                elif '采光带' in name:key='al' if '分格' in name else 'glass'
                elif style=='theatre':key='pave' if '浅级' in name else 'stone'
                elif style=='teaching':key='sand'
                elif style=='residence':key='aggregate'
                ob.data.materials[0]=m[key]
    builder=Builder(root);e=Envelope(builder,m,a,config[code])
    if style=='activity':e.activity(wp)
    elif style=='theatre':e.theatre(theatre_frame)
    else:getattr(e,style)()
    builder.finish();changes[code]={'保留一级构件':inherited,'已替换一级构件':replaced}
for ob in sc.objects:
    if ob.get('display_text') and ob.type=='MESH':
        ob.data.materials.clear();ob.data.materials.append(m['carbon'])
    if '主入口校名墙' in ob.name:
        ob.data.materials[0]=m['precast']
# PBR updates for the common ground only. The modelled field is retained as a Phase01 reference.
site_map={'暖灰 · 铺装':'pave','浅色步道':'path','草坪 · 灰鼠尾草色':'lawn','模型树 · 浅灰绿':'leaf','模型树干':'bark'}
for ob in sc.objects:
    if ob.type!='MESH' or (ob.get('asset_id') or '').startswith('ZHC'):continue
    for slot in ob.material_slots:
        if slot.material and slot.material.name in site_map:slot.material=m[site_map[slot.material.name]]
for ob in bpy.data.collections['11_SportsField'].objects:
    ob['phase02_status']='施工范围，沿用第一阶段占位'
site_root=bpy.data.objects.new('草坪南缘与坐凳 | P22 P26',None)
bpy.data.collections['15_Landscape'].objects.link(site_root)
site_root['id']='PUBLIC-02';site_root['source']='P22 P26；边缘位置近似，保留原步道铺装'
site=Builder(site_root)
for shape in json.loads((out/'数据/草坪边缘.json').read_text()):
    site.slab('草坪南缘',m['lawn'],shape['outer'],.092,.145,shape['holes'])
G=frame((6.1,14.6),math.radians(83))
site.box('草坪边坐凳基座',m['precast'],G,0,-.23,4.4,.23,.13,.43)
site.box('草坪边坐凳座面',m['sand'],G,-.12,-.36,4.52,.35,.43,.56)
site.finish()
refresh_trees(sc,m)
# Lighting is an editable solar direction + physical sky with its sun disk disabled.
sun=next(o for o in sc.objects if o.type=='LIGHT' and o.data.type=='SUN')
solar=Vector((-.48,-.75,.82)).normalized()
sun.rotation_euler=(-solar).to_track_quat('-Z','Y').to_euler()
sun.data.angle=math.radians(2.2);sun.data.energy=3.0;sun.data.color=(1,.965,.91)
bg=sc.world.node_tree.nodes['Background'];sky=sc.world.node_tree.nodes.new('ShaderNodeTexSky')
sky.sky_type='NISHITA';sky.sun_disc=False;sky.sun_elevation=math.asin(solar.z);sky.sun_rotation=math.atan2(solar.y,solar.x)
sky.air_density=1.0;sky.dust_density=.65
bg.inputs[1].default_value=.19;sc.world.node_tree.links.new(sky.outputs[0],bg.inputs[0])
sc.view_settings.look='AgX - Medium High Contrast'
sc.view_settings.exposure=.30
sc.cycles.samples=48;sc.cycles.use_denoising=True;sc.cycles.max_bounces=8;sc.cycles.transmission_bounces=6;sc.cycles.transparent_max_bounces=6
sc.render.resolution_x=2560;sc.render.resolution_y=1440;sc.render.resolution_percentage=100
sc.render.image_settings.file_format='PNG';sc.render.filepath='//渲染/'
sc['phase']='02 · 外立面与首版实景材质'
sc['excluded_area']='操场及厥文楼旁施工地块；模型保留原阶段占位'
# Additional inspection cameras stay in the campus so that live comparisons are reproducible.
cams={}; coll=bpy.data.collections.new('22_Phase02_Cameras');sc.collection.children.link(coll)
def camera(key,position,target,lens,reference='',scale=None,shift=0):
    d=bpy.data.cameras.new(key);o=bpy.data.objects.new('P2 '+key,d);coll.objects.link(o)
    o.location=position;o.rotation_euler=(Vector(target)-Vector(position)).to_track_quat('-Z','Y').to_euler()
    d.lens=lens;d.clip_end=4500;d.shift_y=shift
    if scale:d.type='ORTHO';d.ortho_scale=scale
    o['source_id']=reference;cams[key]=o
camera('01_校园鸟瞰',(325,-407,310),(-14,8,0),45,scale=795)
camera('02_反向鸟瞰',(-375,420,295),(-12,15,0),45,scale=810)
camera('03_层海路主入口',(91.5,-153.2,1.8),(63,-136.9,3.45),29)
camera('04_校园主干道',(3,27,1.75),(-70,15,6.0),32,'P01')
camera('05_元培楼',(-42,5,1.70),(35,51,5.6),33,'P09')
camera('06_思危楼',(-7.5,32,1.68),(-63,11,7.65),29,'P03')
camera('07_起孟楼',(7,-106,1.75),(-70,-93,7.1),31,'P10')
camera('08_厥文楼',(26.3,-136.2,1.75),(68,-90.5,7.25),23,'P08')
camera('09_炎培楼',(-79,-45,1.70),(-32,-39,7.85),25,'P07')
camera('10_芒种楼',(-97,65,1.7),(-164,38,7.60),36,'P19')
camera('11_谷雨楼',(-57,-11,1.7),(-97,-20,8.85),27,'P20')
camera('12_山峰剧场广场侧',(*theatre_frame(87,78),1.72),(*theatre_frame(65,45),6.1),30,'P06')
camera('13_山峰剧场西北低翼',(*theatre_frame(-14,52),2.05),(*theatre_frame(9,24),6.2),26,'P24')
camera('14_思危楼公共外梯',(-97,3,1.76),(-107.9,23.9,4.65),26,'P17')
camera('15_餐厅绿色桁架',(-40,-87,2.5),(-50,-93,7.1),28,'V1-049')
camera('16_元培楼廊窗',(-1,51,2.4),(22,57,6.2),36,'V3-145')
camera('17_文体中心柱脚与幕墙',(*frame((26.187,-79.967),math.radians(-43))(39,-13),2.1),(*frame((26.187,-79.967),math.radians(-43))(46,1.5),4.1),35,'P08')
camera('18_思危楼连桥及屋顶',(-115,84,35),(-82,19,7.8),47,'W12-130')
camera('19_公共建筑群斜鸟瞰',(-181,-226,134),(-54,-3,4),43,'W12-124')
# Dedicated reference cameras use the display aspect of each original; field of view is approximate.
# Phone compass metadata constrains the two adjacent lawn views. GPS is not a campus control network.
def ref(key,position,heading,z_look,lens,source,aspect):
    angle=math.radians(heading)
    target=(position[0]+42*math.sin(angle),position[1]+42*math.cos(angle),z_look)
    camera(key,position,target,lens,source)
    cams[key]['reference_aspect']=aspect
ref('R22_草坪与教学翼',(6.5,8.4,1.72),349.3,2.45,33,'P22','4:3')
ref('R26_草坪与活动中心',(-2.6,5.8,1.72),310.0,3.25,39,'P26','4:3')
ref('R24_剧场低翼竖幅',(*theatre_frame(-22,46),2.05),155.0,6.6,20,'P24','3:4')
ref('R03_活动中心入口',(-33.0,5.8,1.70),292.5,8.9,20,'P03','4:3')
# Inspection of the secondary/rear faces uses isolated, inherited single-building cameras.
sc.camera=cams['01_校园鸟瞰']
bpy.context.preferences.filepaths.save_version=0
for s in bpy.data.screens:
    for area in s.areas:
        if area.type=='VIEW_3D':
            area.spaces.active.shading.color_type='MATERIAL'
            area.spaces.active.overlay.show_overlays=False
            area.spaces.active.region_3d.view_perspective='CAMERA'
def dump(path,content):path.write_text(json.dumps(content,ensure_ascii=False,indent=2))
dump(out/'数据/构件修订.json',changes)
dump(out/'数据/验收机位.json',{key:{'object':o.name,'source':o['source_id'],'position':list(o.location),'lens':o.data.lens,'aspect':o.get('reference_aspect','16:9')} for key,o in cams.items()})
bpy.ops.outliner.orphans_purge(do_recursive=True)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Zhonghua_Campus_Phase02.blend'),compress=True)
bpy.data.libraries.write(str(out/'材质库/校园建筑_PBR.blend'),set(m.values()),fake_user=True,compress=True)
# Export an independent theatre scene using the exact revised master geometry, rebased for subsequent section work.
theatre=roots['ZHC-008'];rebase=theatre.location.copy();sc.camera=cams['12_山峰剧场广场侧']
kept=[theatre,sun,cams['12_山峰剧场广场侧'],cams['13_山峰剧场西北低翼']]
for ob in list(sc.objects):
    if ob.get('asset_id')=='STUDIO':
        ob.location.z=3.04
    elif ob not in kept and ob.parent!=theatre:bpy.data.objects.remove(ob,do_unlink=True)
theatre.location-=rebase
for ob in kept[2:]:ob.location-=rebase
for c in list(bpy.data.collections):
    if not c.all_objects:bpy.data.collections.remove(c)
sc['coordinate_system']='ZHC-008 局部米制坐标；朝向同主工程'
bpy.ops.outliner.orphans_purge(do_recursive=True)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'山峰剧场_Phase02.blend'),compress=True)
