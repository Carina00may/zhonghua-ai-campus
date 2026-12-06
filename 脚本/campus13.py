"""Blender -b Phase12 master -P campus13.py -- <uncompressed GLB working directory>.
Use a copy of Phase12/实时 for the input directory. Existing material UVs, instance
transforms and baked vertex lighting survive the targeted plaza/west GLB edits.
"""
import json
import math
import random
import re
import struct
import sys
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

root = Path(__file__).resolve().parents[1]
raw = Path(sys.argv[sys.argv.index('--') + 1])
scene = bpy.context.scene
zaxis = Vector((0, 0, 1))
assert '13 · 参访路线细部' not in bpy.data.collections
collection = bpy.data.collections.new('13 · 参访路线细部')
scene.collection.children.link(collection)
stats = {}


def load_glb(name):
    contents = (raw / name).read_bytes()
    end = 20 + struct.unpack_from('<I', contents, 12)[0]
    return json.loads(contents[20:end]), bytearray(contents[end + 8:])


def store_glb(name, doc, binary):
    header = json.dumps(doc, ensure_ascii=False, separators=(',', ':')).encode()
    header += b' ' * (-len(header) % 4)
    binary += bytes(-len(binary) % 4)
    size = 28 + len(header) + len(binary)
    data = struct.pack('<4s4I', b'glTF', 2, size, len(header), 0x4e4f534a)
    (raw / name).write_bytes(data + header + struct.pack('<I4s', len(binary), b'BIN\0') + binary)


def material(name, color, rough, metal=0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    bs = mat.node_tree.nodes.get('Principled BSDF')
    for key, value in [('Base Color', mat.diffuse_color), ('Roughness', rough), ('Metallic', metal)]:
        bs.inputs[key].default_value = value
    return mat


def build_mesh(name, builder, mat):
    geom = bpy.data.meshes.new(name)
    builder.normal_update()
    builder.to_mesh(geom)
    builder.free()
    geom.materials.append(mat)
    obj = bpy.data.objects.new(name, geom)
    collection.objects.link(obj)
    matched = re.match(r'^(ZHC-[0-9A-Z]+)',name)
    obj['buildingId'] = matched[1] if matched else 'RIVER'
    return obj


def box(builder, center, dims):
    for vert in bmesh.ops.create_cube(builder, size=1)['verts']:
        vert.co = center + Vector([vert.co[i] * dims[i] for i in range(3)])


def export(objects, name):
    bpy.ops.object.select_all(action='DESELECT')
    for obj in objects:
        obj.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(raw/name), use_selection=True, export_animations=False, export_extras=True)


def surface(obj):
    return BVHTree.FromPolygons([obj.matrix_world @ v.co for v in obj.data.vertices],
                                [p.vertices[:] for p in obj.data.polygons])


# Make the diagonal depth constant so the steel never grows towards the glazing.
plaza, binary = load_glb('plaza.glb')
truss = bpy.data.objects['ZHC-003 | 三组V形腹杆']
chord = bpy.data.objects['ZHC-003 | 正面箱形弦杆']
transverse = zaxis.cross((chord.data.vertices[1].co - chord.data.vertices[0].co).normalized())
mesh = truss.data
corners_before = []
def gltf_point(v):
    return (v.x, v.z, -v.y)

for offset in range(0, len(mesh.vertices), 8):
    group = list(mesh.vertices)[offset:offset + 8]
    coords = np.asarray([list(v.co) for v in group])
    center = Vector(coords.mean(axis=0))
    axis = Vector(np.linalg.svd(coords - np.array(center), full_matrices=False)[2][0])
    across = transverse.cross(axis).normalized()
    for v in group:
        before = gltf_point(v.co)
        v.co += across * (v.co - center).dot(across) * .65
        corners_before.append((Vector(before),Vector(gltf_point(center)),Vector(gltf_point(across))))
mesh.update()
node = next(n for n in plaza['nodes'] if n['name'] == truss.name)
for primitive in plaza['meshes'][node['mesh']]['primitives']:
    a = plaza['accessors'][primitive['attributes']['POSITION']]
    view = plaza['bufferViews'][a['bufferView']]
    start = view.get('byteOffset', 0) + a.get('byteOffset', 0)
    updated = []
    for i in range(a['count']):
        p = start + i * view.get('byteStride', 12)
        point = Vector(struct.unpack_from('<3f',binary,p))
        nearest,center,across=min(corners_before,key=lambda item:(item[0]-point).length_squared)
        assert (point-nearest).length<.1
        xyz = point + across*(point-center).dot(across)*.65
        for field in ['NORMAL','TANGENT']:
            if field not in primitive['attributes']:
                continue
            vec_access = plaza['accessors'][primitive['attributes'][field]]
            vec_view = plaza['bufferViews'][vec_access['bufferView']]
            stride = 16 if field=='TANGENT' else 12
            vi = vec_view.get('byteOffset',0) + vec_access.get('byteOffset',0) + i*vec_view.get('byteStride',stride)
            old = Vector(struct.unpack_from('<3f',binary,vi))
            factor = 1/1.65 - 1 if field=='NORMAL' else .65
            new = (old + across*old.dot(across)*factor).normalized()
            struct.pack_into('<3f',binary,vi,*new)
        struct.pack_into('<3f', binary, p, *xyz)
        updated.append(tuple(xyz))
    a['min'] = np.min(updated,axis=0).tolist()
    a['max'] = np.max(updated,axis=0).tolist()
store_glb('plaza.glb', plaza, binary)
bvh = surface(truss)
glass_names = ['ZHC-003 | 通高幕墙 · 玻璃', 'ZHC-003 | 端跨转角玻璃 · 玻璃',
               'ZHC-003 | 独立中空玻璃外片', 'ZHC-003 | 独立中空玻璃外片.001']
intersections = {n:len(bvh.overlap(surface(bpy.data.objects[n]))) for n in glass_names}
stats['truss'] = {'diagonals': len(mesh.vertices)//8, 'widthRatio':1.65, 'glassIntersections':intersections}

# Steel stools with a recessed charcoal seat. Existing positions anchor new rows.
steel = material('13 思危厅拉丝钢座壳', (.34, .35, .34), .32, .69)
seat_top = material('13 活动厅深灰坐面', (.035, .039, .038), .38)
stools = bpy.data.objects['ZHC-002 | 公共活动厅方凳']
stools.data.materials[0] = steel
west, binary = load_glb('west.glb')
node = next(n for n in west['nodes'] if n['name'] == stools.name)
mat_id = len(west['materials'])
west['materials'].append({'name':steel.name, 'doubleSided':True, 'pbrMetallicRoughness':{
    'baseColorFactor':list(steel.diffuse_color), 'roughnessFactor':.32, 'metallicFactor':.69}})
for prim in west['meshes'][node['mesh']]['primitives']:
    prim['material'] = mat_id
store_glb('west.glb', west, binary)

floor = surface(bpy.data.objects['ZHC-002 | 首层门厅地面'])
bases, caps = bmesh.new(), bmesh.new()
tops = [stools.matrix_world @ p.center for p in stools.data.polygons if p.normal.z > .99]
assert len(tops) == 6
seat_centers = []
for col in range(5):
    a,b = col//2,(col+1)//2
    near = tops[2*a].lerp(tops[2*b], .5)
    far = tops[2*a+1].lerp(tops[2*b+1], .5)
    for row in range(3):
        center = near.lerp(far, row*.5)
        foot = floor.ray_cast(center + zaxis, -zaxis)[0]
        assert foot and abs(center.z - foot.z - .44)<.001
        seat_centers.append([round(v,3) for v in center])
        if col%2 or row%2:
            box(bases,center-zaxis*.22,(.52,.52,.44))
        box(caps,center+zaxis*.012,(.481,.481,.024))
# A 12 mm roll softens the exposed seat edge and produces a continuous highlight.
for bm, width in [(caps,.011),(bases,.006)]:
    bmesh.ops.bevel(bm, geom=list(bm.edges), offset=width, segments=2, affect='EDGES')
build_mesh('ZHC-002 | 活动厅列座钢壳', bases, steel)
build_mesh('ZHC-002 | 活动厅深灰坐面', caps, seat_top)
stats['hall'] = {'totalStools':len(seat_centers),'newSteelBases':9,'seatCenters':seat_centers}

# Vary groups of jackets and leave space between parts of each shelf.
# For existing trim, page blocks and white labels the original colours are retained.
def linear(hexval):
    rgb = [int(hexval[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4 for x in rgb)
rng = random.Random(1314)
palette = [linear(n) for n in ['455f63','83564b','596d81','9c927d','c6bfaa','dad6ca','65715c','ccc2a7','dedccf']]
library = bpy.data.collections['Juewen_Furniture']
changed = dropped = 0
for series in range(5):
    me = bpy.data.objects['通景书架_'+str(series)].data
    tint = me.color_attributes['Tint']
    remove = []
    jacket = palette[0]
    for i in range(0, len(me.vertices)-23, 8):
        corners = [me.vertices[j].co for j in range(i,i+8)]
        limits = np.ptp([list(p) for p in corners],axis=0)
        if not (.023 < limits[0] < .073 and limits[2]>.20 and limits[1]<.20):
            continue
        if rng.random()<.095:
            remove.extend(range(i,i+24))
            dropped += 1
        else:
            if rng.random()<.40:
                jacket = rng.choice(palette)
            for j in range(i,i+8):
                tint.data[j].color=(*jacket,1.)
            changed += 1
    bm=bmesh.new()
    bm.from_mesh(me)
    bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm, geom=[bm.verts[i] for i in remove], context='VERTS')
    bm.to_mesh(me)
    bm.free()
    me.update()
for obj in library.objects:
    obj['buildingId']='ZHC-004'
export(library.objects,'reading.glb')
stats['library']={'sharedShelfPrototypes':5,'recoloredVolumes':changed,'openSpineSpaces':dropped}

# Physical blades on both banks. The rowing line is outside their envelope.
# Roots are sampled on a real bank top; the south-bank dock keeps an unobstructed apron.
rng = random.Random(1303)
bank = bpy.data.objects['SITE04 | 滨河岸肩']
bank_tree = surface(bank)
foliage = bmesh.new()
blade_colors=[]
clumps = []
for side, y0, y1 in [('north',198.51,139.66),('south',153.46,94.89)]:
    for midpoint in [-77, -43, 17, 42, 78, 100, 152, 173, 207]:
        for _ in range(rng.randrange(10,23)):
            x = midpoint + rng.uniform(-6.3,6.3)
            edge = y0 + (x+344.93)*(y1-y0)/(315.36+344.93)
            y = edge + (1 if side=='north' else -1)*rng.uniform(.7,1.65)
            pt, normal, _, _ = bank_tree.ray_cast(Vector((x,y,2)), -zaxis)
            assert pt is not None and normal.z > .95
            clumps.append((x,y,pt.z))
            height = rng.uniform(.65,1.46)
            for i in range(rng.randint(5,11)):
                az = rng.uniform(0, math.tau)
                d = Vector((math.cos(az),math.sin(az),0))
                w = d.cross(zaxis)*rng.uniform(.016,.041)
                base = pt + d*rng.uniform(.03,.2)
                h = height*rng.uniform(.54,1.08)
                mid = base + zaxis*h*.68 + d*h*.12
                tip = base + zaxis*h*.97 + d*h*.37
                a,b,c,dd,e = [foliage.verts.new(p) for p in [base-w*.35,base+w*.35,mid+w,mid-w,tip]]
                foliage.faces.new((a,b,c,dd))
                foliage.faces.new((dd,c,e))
                warm=rng.random()
                tint=Vector((.063+.069*warm,.102+.044*warm,.040+.004*warm))
                blade_colors.extend([(*(tint*scale),1) for scale in [.69,.71,1.05,.94,1.32]])
reeds=build_mesh('朱雀河 · 岸肩挺水草带',foliage,bpy.data.materials['11 河岸草叶'])
assert len(reeds.data.vertices)==len(blade_colors)
colors=reeds.data.color_attributes.new(name='Tint',type='FLOAT_COLOR',domain='POINT')
colors.data.foreach_set('color',[ch for color in blade_colors for ch in color])
stats['river'] = {'supportedClumps':len(clumps), 'minimumDockClearanceAlongX':
    round(min(max(120.29-x, x-144.78) for x,y,h in clumps if h>0),2)}

# Fabrication seams on the large façades follow the existing slab profiles.
# Put returns on the underside of cantilevers; no visible face shares a plane.
gasket = material('13 外墙压边 · 暖灰收口', (.235,.224,.202), .71, .11)
for name in ['ZHC-001 | 水平遮阳压边','ZHC-005 | 水平悬墙下缘','ZHC-006 | 敞开阳台楼面',
             'ZHC-007 | 敞开阳台楼面','ZHC-008 | 低翼屋面']:
    original = bpy.data.objects[name]
    trims = bmesh.new()
    runs = 0
    for face in original.data.polygons:
        if face.normal.z > -.96:
            continue
        pts = [original.matrix_world @ original.data.vertices[i].co for i in face.vertices]
        middle = sum(pts,Vector())/len(pts)
        for a,b in zip(pts,pts[1:]+pts[:1]):
            if (a-b).length < 2.9:
                continue
            direction = (b-a).normalized()
            toward = (middle-(a+b)/2)
            inward = toward-direction*toward.dot(direction)
            if inward.length<.045:continue
            inward.normalize()
            # Three dimensional fold, 28 mm back from the original slab perimeter.
            p = a+direction*.042+inward*.029
            q = b-direction*.042+inward*.029
            if (p-q).length<2:continue
            p1,p2,q1,q2 = [trims.verts.new(v) for v in [p-zaxis*.002,q-zaxis*.002,q+inward*.014-zaxis*.022,p+inward*.014-zaxis*.022]]
            trims.faces.new((p1,p2,q1,q2))
            runs+=1
    if runs:
        build_mesh(name.split(' |')[0]+' | 层板下折边',trims,gasket)
    else:
        trims.free()
    stats.setdefault('facadeFoldRuns',{})[original.name]=runs

# Sunlit aggregate on the bilingual gate wall appears ivory in the school photographs.
gate, binary = load_glb('entrance.glb')
gate_name='10 校门 · 浅灰清水混凝土'
gain=(1.13,1.045,.91,1)
gate_material=next(m for m in gate['materials'] if m['name']==gate_name)
pbr=gate_material['pbrMetallicRoughness']
pbr['baseColorFactor']=[min(1,c*v) for c,v in zip(pbr.get('baseColorFactor',[1]*4),gain)]
store_glb('entrance.glb',gate,binary)
tree=bpy.data.materials[gate_name].node_tree
bs=next(n for n in tree.nodes if n.type=='BSDF_PRINCIPLED')
color=bs.inputs['Base Color']
if color.is_linked:
    upstream=color.links[0].from_socket
    mix=tree.nodes.new('ShaderNodeMixRGB')
    mix.label='校门浅暖灰'
    mix.blend_type='MULTIPLY'
    mix.inputs[0].default_value=1
    mix.inputs[2].default_value=gain
    tree.links.new(upstream,mix.inputs[1])
    tree.links.new(mix.outputs[0],color)
else:
    color.default_value=tuple(min(1,c*v) for c,v in zip(color.default_value,gain))
# Keep authoring and distribution tied to the same build.
sys.path.insert(0,str(Path(__file__).parent))
from split_juewen import split
split(raw)
stats['gate']={'material':gate_name,'linearRGBScale':list(gain[:3])}
bpy.context.view_layer.update()
export(list(bpy.data.collections['12 · 校园近景深化'].objects)+list(collection.objects),'细部12.glb')
stats['editableObjects'] = [o.name for o in collection.objects]
(root/'核验/第十三阶段建模.json').write_text(json.dumps(stats, ensure_ascii=False,indent=2))
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Zhonghua_Campus_Phase13.blend'),compress=True)
