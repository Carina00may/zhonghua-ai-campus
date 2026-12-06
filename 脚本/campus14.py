"""Run once with Blender 4.3 on the Phase 13 master and a fresh copy of its web GLBs."""
import bpy
import bmesh
import json
import struct
from pathlib import Path
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
baseline = root.parent / 'Phase13'
if Path(bpy.data.filepath).name != 'Zhonghua_Campus_Phase13.blend' or not (baseline/'实时').is_dir():
    raise RuntimeError('请打开第十三阶段主工程，并保留相邻 Phase13/实时 的原始模型')
scene = bpy.context.scene
presets = bpy.data.texts['07 环境预设.py']
source = presets.as_string().replace('.11+daylight*.53', '.15+daylight*.74').replace('3.2*max', '3.05*max')
presets.from_string(source)
namespace = {}
exec(source, namespace)
namespace['environment']()
scene.view_settings.look = 'AgX - Base Contrast'
scene.view_settings.exposure = .17
scene.camera = bpy.data.objects['10 校门整体']
scene.render.use_sequencer = False
for light in bpy.data.lights:
    if light.type == 'AREA' and any(word in light.name for word in ('漫射', '座区', '阅览', '餐厅')):
        light.energy *= 1.32

# Apply the same linear colour gains to the authored and streamed versions.
finishes = {'P2 餐厅绿窗框': (1.07,1.12,1.02), 'P2 教学楼砂色端墙': (1.16,1.08,.99),
           '04 · 餐厅抛光水磨石': (1.12,1.105,1.06), '04 · 香槟色阳台护栏': (1.11,1.065,1.0),
           '09 清水混凝土模板': (1.10,1.09,1.08), 'T3 炭灰座椅软包 · 方案色': (1.18,1.08,1.025),
           '04 · 道路沥青': (1.12,1.11,1.09)}
for name, gain in finishes.items():
    mat = bpy.data.materials[name]
    tree = mat.node_tree
    bs = next(n for n in tree.nodes if n.type=='BSDF_PRINCIPLED')
    base = bs.inputs['Base Color']
    if base.is_linked:
        upstream = base.links[0].from_socket
        mix = tree.nodes.new('ShaderNodeMixRGB')
        mix.label = '日光材质校色'
        mix.blend_type = 'MULTIPLY'
        mix.inputs[0].default_value = 1
        mix.inputs[2].default_value = (*gain,1)
        tree.links.new(upstream,mix.inputs[1])
        tree.links.new(mix.outputs[0],base)
    else:
        base.default_value = tuple(min(1,c*g) for c,g in zip(base.default_value,(*gain,1)))
touched = {}
for original in (baseline/'实时').glob('*.glb'):
    glb = root/'实时'/original.name
    blob = original.read_bytes()
    end = 20 + struct.unpack_from('<I',blob,12)[0]
    doc = json.loads(blob[20:end])
    used = []
    for mat in doc.get('materials',[]):
        gain = finishes.get(mat.get('name'))
        if gain:
            pbr = mat.setdefault('pbrMetallicRoughness',{})
            pbr['baseColorFactor'] = [min(1,c*g) for c,g in zip(pbr.get('baseColorFactor',[1]*4),(*gain,1))]
            used.append(mat['name'])
    if used:
        header = json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode()
        header += b' '*(-len(header)%4)
        glb.write_bytes(struct.pack('<4s4I',b'glTF',2,len(blob)-end+20+len(header),len(header),0x4e4f534a)+header+blob[end:])
        touched[glb.name] = used

# Bolted joints follow each outward face and remain within the existing beam footprint.
truss = bpy.data.objects['ZHC-003 | 三组V形腹杆']
eye = bpy.data.objects['10 起孟楼绿色桁架'].matrix_world.translation
builder = bmesh.new()
count = 0
for offset in range(0,len(truss.data.vertices),8):
    faces = [p for p in truss.data.polygons if all(offset<=i<offset+8 for i in p.vertices)]
    face = max(faces,key=lambda p:(truss.matrix_world.to_3x3()@p.normal).dot((eye-truss.matrix_world@p.center).normalized()) if abs(p.normal.z)<.1 else -1)
    points = [truss.matrix_world@truss.data.vertices[i].co for i in face.vertices]
    edges = [points[(i+1)%4]-points[i] for i in range(4)]
    along = max(edges,key=lambda v:v.length).normalized()
    across = min(edges,key=lambda v:v.length).normalized()
    normal = (truss.matrix_world.to_3x3()@face.normal).normalized()
    mid = sum(points,Vector())/4
    for side in (-1,1):
        center = mid+side*along*(max(v.length for v in edges)/2-.39)
        for v in bmesh.ops.create_cube(builder,size=1)['verts']:
            x,y,z=v.co
            v.co=center+along*x*.49+across*y*.20+normal*(.008+z*.016)
        for u in (-.16,.16):
            for w in (-.059,.059):
                for v in bmesh.ops.create_cone(builder,segments=6,radius1=.019,radius2=.019,depth=.012,cap_ends=True)['verts']:
                    x,y,z=v.co
                    v.co=center+along*(u+x)+across*(w+y)+normal*(.022+z)
        count+=1
mesh=bpy.data.meshes.new('起孟楼连接板及六角螺栓')
builder.normal_update()
builder.to_mesh(mesh)
builder.free()
obj=bpy.data.objects.new('ZHC-003 | 腹杆端部连接板与螺栓',mesh)
scene.collection.objects.link(obj)
obj['buildingId']='ZHC-003'
mesh.materials.append(truss.data.materials[0])
bpy.ops.object.select_all(action='DESELECT')
obj.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(root/'实时/joints.glb'),use_selection=True,export_animations=False,export_extras=True)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Zhonghua_Campus_Phase14.blend'),compress=True)
print('PHASE14',json.dumps({'plates':count,'bolts':count*4,'glbs':touched},ensure_ascii=False))
