"""Write reusable Blender assets and region-sized GLBs from a disposable open session."""
import sys,json,time
from pathlib import Path
sys.dont_write_bytecode=True;sys.path.insert(0,str(Path(__file__).resolve().parent))
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/"Phase04/脚本"))
from common import *
OUT=Path(__file__).resolve().parents[1]
dst=OUT/'实时';lib=OUT/'资产'
def library(name,objects):
    c=bpy.data.collections.new(name)
    for o in dict.fromkeys(objects):
        cp=o.copy();cp.parent=None;cp.matrix_world=o.matrix_world.copy();c.objects.link(cp)
    c.asset_mark();bpy.data.libraries.write(str(lib/(name+'.blend')),{c},fake_user=True,compress=True)
    for ob in list(c.objects):remove(ob)
    bpy.data.collections.remove(c)
def members(names):return [o for n in names for o in cc(n).objects if o.type=='MESH']
c=cc('04 · 实景种植');proto=bpy.data.collections.new('植物原型');x=0
for d in sorted({o.data for o in c.objects if o.type=='MESH' and 'lod_mesh' in o},key=lambda d:d.name):
    for k,mesh in enumerate([d,bpy.data.meshes[d['lod_mesh']]]):
        ob=bpy.data.objects.new(mesh.name,mesh);proto.objects.link(ob);ob.location=(x,k*8,0);ob.scale=(5.7,)*3 if '乔木' in d.name else (1,)*3;ob.asset_mark()
    x+=6
bpy.data.libraries.write(str(lib/'植物原型与LOD.blend'),{proto},fake_user=True,compress=True)
for o in list(proto.objects):remove(o)
bpy.data.collections.remove(proto)
library('公共设施与导视',members(['04 · 公共设施与导向','17_Signage'])+[o for o in sc.objects if '元培楼入口标识' in o.name or 'P31 实拍字牌' in o.name or '坐凳' in o.name])
library('水岸与桥梁',members(['13_Water','14_Bridges'])+[o for o in sc.objects if o.type=='MESH' and any(k in o.name for k in ('桥栏','桥头','河岸收边','滨河岸肩','BANKS'))])
library('运动场与器材',members(['04 · 操场器材','11_SportsField']))
library('道路与地表',members(['04 · 路面与驳岸','04 · 实景地表与边界','01_Masterplan']))
library('公共厅构件',[o for o in sc.objects if o.type=='MESH' and any(x in o.name for x in ('P41','活动厅','公共活动厅方凳','首层门厅地面'))])
# Realtime conversion is performed after writing the source libraries. Flatten procedural shaders to
# their documented swatch except for the original fan colour tile. Generate metric UVs for that tile.
for m in bpy.data.materials:
    if not m.use_nodes:continue
    nt=m.node_tree;bs=nt.nodes.get('Principled BSDF')
    if not bs:continue
    tex=next((n for n in nt.nodes if n.type=='TEX_IMAGE' and n.image and '扇形花岗岩' in n.image.name),None)
    for k in ('Base Color','Roughness','Normal'):
        for l in list(bs.inputs[k].links):nt.links.remove(l)
    bs.inputs['Base Color'].default_value=m.diffuse_color;bs.inputs['Roughness'].default_value=m.roughness
    if tex:
        for lk in list(tex.inputs[0].links):nt.links.remove(lk)
        nt.links.new(tex.outputs['Color'],bs.inputs['Base Color'])
    if '玻璃' in m.name:
        bs.inputs['Alpha'].default_value=.25;bs.inputs['Transmission Weight'].default_value=0;bs.inputs['Base Color'].default_value=(.36,.51,.52,1)
    nt.links.new(bs.outputs[0],nt.nodes['Material Output'].inputs[0])
# Bind compressed metric maps and a tangent-space normal in glTF.
for m in bpy.data.materials:
    if '纹理周期米' not in m:continue
    nt=m.node_tree;bs=nt.nodes['Principled BSDF']
    kind=next(n.image.name.split('_')[0] for n in nt.nodes if n.type=='TEX_IMAGE' and n.image and '_' in n.image.name)
    for channel in ('Roughness','Normal'):
        tex=nt.nodes.new('ShaderNodeTexImage');tex.image=bpy.data.images.load(str(lib/'实时贴图'/(kind+'_'+channel+'.jpg')),check_existing=True);tex.image.colorspace_settings.name='Non-Color'
        if channel=='Normal':
            nm=nt.nodes.new('ShaderNodeNormalMap');nm.inputs['Strength'].default_value=.38;nt.links.new(tex.outputs[0],nm.inputs['Color']);nt.links.new(nm.outputs[0],bs.inputs['Normal'])
        else:
            sep=nt.nodes.new('ShaderNodeSeparateColor');nt.links.new(tex.outputs[0],sep.inputs[0]);nt.links.new(sep.outputs[1],bs.inputs['Roughness'])
    if '绿窗框' in m.name:bs.inputs['Metallic'].default_value=.29
seen=set()
for ob in sc.objects:
    if ob.type!='MESH' or ob.data in seen:continue
    me=ob.data;seen.add(me)
    if not any(m and '纹理周期米' in m for m in me.materials):continue
    uv=me.uv_layers.active or me.uv_layers.new(name='metric')
    for face in me.polygons:
        m=me.materials[face.material_index];tile=m.get('纹理周期米',1.)
        axis=max(range(3),key=lambda i:abs(face.normal[i]));i,j=[(1,2),(0,2),(0,1)][axis]
        for li in face.loop_indices:
            v=me.vertices[me.loops[li].vertex_index].co;uv.data[li].uv=(v[i]/tile,v[j]/tile)
windows=cc('04 · 实景种植')
for ob in windows.objects:
    if ob.type=='MESH' and 'lod_mesh' in ob:ob.data=bpy.data.meshes[ob['lod_mesh']]
for ob in sc.objects:
    if ob.type!='MESH' or not any(m and '扇弧小料石' in m.name for m in ob.data.materials):continue
    d=ob.data;uv=d.uv_layers.active or d.uv_layers.new(name='site_uv')
    for j,loop in enumerate(d.loops):v=d.vertices[loop.vertex_index].co;uv.data[j].uv=(v.x/2.4,v.y/2.4)
groups={'site':['01_Masterplan','02_Terrain','13_Water','14_Bridges','15_Landscape','17_Signage','04 · 路面与驳岸','04 · 实景地表与边界','04 · 外围地形衔接','04 · 公共设施与导向'],
        'field':['11_SportsField','04 · 操场器材'],'planting':['04 · 实景种植'],'west':['08_Mangzhong','09_Guyu','21_WestResidence','04_Siwei'],'teaching':['03_Yuanpei','07_Yanpei'],'plaza':['05_Qimeng','06_Juewen']+['Theatre_'+s for s in ['Exterior','Roof','Structure','Facade']]}
summary=[]
for key,names in groups.items():
    bpy.ops.object.select_all(action='DESELECT')
    obs=[o for o in members(names) if not o.hide_render and '摄影台' not in o.name]
    for o in obs:o.select_set(True)
    now=time.monotonic();path=dst/(key+'.glb')
    bpy.ops.export_scene.gltf(filepath=str(path),use_selection=True,export_format='GLB',export_apply=True,export_extras=False,export_animations=False,export_cameras=False,export_lights=False,export_gpu_instances=True,export_yup=True)
    summary.append(dict(region=key,objects=len(obs),export_seconds=round(time.monotonic()-now,3),bytes=path.stat().st_size))
(OUT/'核验/导出耗时.json').write_text(json.dumps(summary,indent=2))
from instance import pack
pack(dst/'planting.glb')
sys.path.insert(0,str(OUT/'脚本'))
from theatre_export import make_region
make_region()
