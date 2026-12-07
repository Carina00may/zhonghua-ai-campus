"""Run in Blender 4.3 with the published Phase 14 master open."""
import bpy
import json
import math
import random
from pathlib import Path
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
assert Path(bpy.data.filepath).name == 'Zhonghua_Campus_Phase14.blend'
plan = json.loads((root/'建模历程/Phase01/数据/campus.json').read_text())
boundary = [Vector(p) for p in plan['boundary_m']]
# Set the line just inside the digitized planning polygon. Mitre the offsets at bends.
def inward(delta):
    d = delta.normalized()
    return Vector((d.y, -d.x))
points = []
for i, p in enumerate(boundary):
    a = inward(p-boundary[i-1])
    b = inward(boundary[(i+1)%len(boundary)]-p)
    points.append(p + (a+b)*(.55/(1+a.dot(b))))

scene = bpy.context.scene
wall = bpy.data.collections.new('15 地块边界 · 栏段、端柱及街沿')
scene.collection.children.link(wall)
def material(name, rgb, roughness, metal=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.diffuse_color = (*rgb,1)
    bs = m.node_tree.nodes.get('Principled BSDF')
    for key,value in [('Base Color',(*rgb,1)),('Roughness',roughness),('Metallic',metal)]:
        bs.inputs[key].default_value = value
    return m
concrete = material('15 细骨料清水基座', (.51,.49,.435), .78)
coping = material('15 浅暖灰预制压顶', (.61,.59,.53), .69)
steel = material('15 石墨灰粉末涂层', (.104,.128,.123), .40, .52)
paving = material('15 透水步道砖', (.39,.37,.33), .87)
# The local mesh coordinates are in metres. All bays of a type share this mesh.
def prototype(name, parts):
    verts, faces, slots = [], [], []
    for x,y,z,w,d,h,mat in parts:
        start = len(verts)
        verts.extend((x+i*w/2,y+j*d/2,z+k*h/2) for k in (-1,1) for j in (-1,1) for i in (-1,1))
        for face in [(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)]:
            faces.append(tuple(start+i for i in face))
        slots.extend([mat]*6)
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    for mat in (concrete,coping,steel,paving): mesh.materials.append(mat)
    for poly,index in zip(mesh.polygons,slots): poly.material_index = index
    mesh.update()
    return mesh

def panel(height):
    parts = [(0,0,.17,2.92,.28,.40,0),(0,0,.397,2.93,.32,.054,1)]
    for z in (.53,height-.075):
        parts.append((0,-.016,z,2.96,.048,.055,2))
    frame = prototype("边界基座及横梁 %.2fm"%height,parts)
    parts = []
    for j in range(17):
        parts.append(((j-8)*.168,.025,(height+.43)/2,.034,.060,height-.43,2))
    return frame, prototype('近景竖栏 %.2fm'%height,parts)
regular,bank = panel(1.61),panel(1.18)
def post(h):
    return prototype('收口立柱 %.2fm'%h,[(0,0,.22,.145,.32,.46,0),(0,0,(h+.43)/2,.088,.106,h-.43,2),(0,0,h+.012,.106,.12,.024,2)])
posts = [post(1.66),post(1.23)]
street = prototype('分缝步道与倒边路缘',[(0,0,.014,2.988,1.36,.088,3),(0,.73,.037,2.994,.10,.13,1)])
def place(mesh, xy, angle, sx=1, z=.09):
    obj = bpy.data.objects.new(mesh.name,mesh)
    wall.objects.link(obj)
    obj.location = (*xy,z)
    obj.rotation_euler.z = angle
    obj.scale.x = sx
    return obj
# Positions of secondary and emergency access on the published plan, projected
# along each boundary segment. The northern break meets the existing dock path.
def gate(u,n):
    a = math.radians(55)
    return Vector((73.209655+math.cos(a)*u+math.sin(a)*n,-149.79822+math.sin(a)*u-math.cos(a)*n))
def fraction(a,b,p):
    return max(0,min(1,(Vector(p)-a).dot(b-a)/(b-a).length_squared))
runs = []
for i,a in enumerate(points):
    b = points[(i+1)%len(points)]
    openings = {0:[((134,103),6.5)],1:[((279,-34),8)],4:[((178,-101),8)],
                9:[((-54,-139),8),((-175,-29),7),((-285,71),8)]}.get(i,[])
    if i==7: b=gate(7.035,-.21)
    if i==8: a=gate(-19.68,-.79)
    cuts = sorted((fraction(a,b,p)-w/2/(b-a).length,fraction(a,b,p)+w/2/(b-a).length) for p,w in openings)
    cursor = 0
    for left,right in cuts+[(1,1)]:
        if left>cursor: runs.append((i,a.lerp(b,cursor),a.lerp(b,left)))
        cursor=right
# The south corner of the built Qimeng mesh overhangs the digitized line.
# Follow the sidewalk through that discrepancy, tapering back before the
# emergency access. The setback is model coordination, not a cadastral claim.
adjusted=[]
for i,a,b in runs:
    if i==9 and -60<a.x<-53:
        axis=(b-a).normalized()
        outer=-inward(axis)
        bends=[a+outer*3.8,a+axis*42+outer*3.8,a+axis*86+outer*2.1,a+axis*98,b]
        adjusted.extend((i,start,end) for start,end in zip(bends,bends[1:]))
    else: adjusted.append((i,a,b))
runs=adjusted
# Shared sedge clumps stand in small groups inside the fence, following the
# planted verge on the aerial. Broad folded leaves retain a silhouette at dusk.
rng=random.Random(1515)
verts=[]; faces=[]
for j in range(44):
    a=rng.random()*math.tau
    x,y=rng.uniform(-.32,.32),rng.uniform(-.21,.21)
    h=rng.uniform(.20,.48); dx,dy=math.cos(a),math.sin(a); w=rng.uniform(.022,.045)
    i=len(verts)
    verts.extend([(x-dy*w,y+dx*w,0),(x+dy*w,y-dx*w,0),
                  (x+dx*.11-dy*w,y+dy*.11+dx*w,h*.74),(x+dx*.11+dy*w,y+dy*.11-dx*w,h*.72),
                  (x+dx*.33,y+dy*.33,h)])
    faces.extend([(i,i+1,i+3,i+2),(i+2,i+3,i+4)])
sedge=bpy.data.meshes.new('沿墙常绿苔草')
sedge.from_pydata(verts,[],faces)
for rgb in [(.103,.174,.067),(.19,.24,.109),(.23,.29,.12)]:
    sedge.materials.append(material('15 绿缘叶片',rgb,.79))
for poly in sedge.polygons:poly.material_index=(poly.index//2)%3
placed_posts=set()
records=[]
for i,a,b in runs:
    delta=b-a
    angle=math.atan2(delta.y,delta.x)
    count=max(1,round(delta.length/3))
    bay=delta.length/count
    for j in range(count+1):
        p=a.lerp(b,j/count)
        key=tuple(round(v,2) for v in p)
        if key not in placed_posts and (p-gate(7.035,-.21)).length>.08 and (p-gate(-19.68,-.79)).length>.08:
            place(posts[int(i==0)],p,angle)
            placed_posts.add(key)
        if j<count:
            mid=a.lerp(b,(j+.5)/count)
            for mesh in (bank if i==0 else regular): place(mesh,mid,angle,bay/3)
            if i in (1,3,4,5,6,8,9) and (i!=9 or not -175<mid.x<-40) and j%8 in (1,2,3,4):
                for u in (-.88,-.29,.30,.91):
                    p=mid+delta.normalized()*u+inward(delta)*rng.uniform(.72,1.06)
                    obj=place(sedge,p,rng.uniform(0,math.tau),1,.095)
                    obj.scale*=rng.uniform(.79,1.16)
            if i in (1,9): place(street,mid-inward(delta)*1.05,angle,bay/3,.08)
    records.append(dict(edge=i,a=list(a),b=list(b),bays=count))
tiles = {}
for obj in list(wall.objects):
    key = tuple(math.floor(v/72) for v in obj.location.xy)
    if key not in tiles:
        tile = bpy.data.objects.new('边界分区 %s %s'%key,None)
        wall.objects.link(tile)
        tiles[key] = tile
    obj.parent = tiles[key]
bpy.ops.object.select_all(action='DESELECT')
for o in wall.objects:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(root/'实时/perimeter.glb'),use_selection=True,export_gpu_instances=True,export_animations=False)
# Apply a small bevel once to each shared prototype, retaining linked instances.
for mesh in {o.data for o in wall.objects if o.type=="MESH" and o.data!=sedge}:
    obj=next(o for o in wall.objects if o.data==mesh)
    mod=obj.modifiers.new('细部倒角','BEVEL'); mod.width=.006; mod.segments=1
    baked=bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    obj.modifiers.clear()
    for o in wall.objects:
        if o.data==mesh:o.data=baked
tree=concrete.node_tree
noise=tree.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=110
coord=tree.nodes.new('ShaderNodeTexCoord');tree.links.new(coord.outputs['Object'],noise.inputs['Vector'])
bump=tree.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.16;bump.inputs['Distance'].default_value=.0015
tree.links.new(noise.outputs['Fac'],bump.inputs['Height'])
tree.links.new(bump.outputs['Normal'],tree.nodes.get('Principled BSDF').inputs['Normal'])
bpy.context.preferences.filepaths.save_version=0
bpy.ops.object.select_all(action='DESELECT')
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Zhonghua_Campus_Phase15.blend'),compress=True)
(root/'实时/perimeter.json').write_text(json.dumps(records,separators=(',',':')))
# Save the component as an independently openable scene, with the same entrance.
asset_scene=bpy.data.scenes.new('围墙与主入口')
asset_scene.collection.children.link(wall)
asset_scene.collection.children.link(bpy.data.collections['10 入口 · 铭牌、门卫及门禁'])
bpy.context.window.scene=asset_scene
for other in list(bpy.data.scenes):
    if other!=asset_scene:bpy.data.scenes.remove(other)
for datablocks in (bpy.data.collections,bpy.data.meshes,bpy.data.materials,bpy.data.images,bpy.data.node_groups,bpy.data.worlds,bpy.data.textures):
    for block in datablocks:block.use_fake_user=False
bpy.data.orphans_purge(do_recursive=True)
bpy.ops.wm.save_as_mainfile(filepath=str(root/'资产/地块边界与街沿.blend'),compress=True)
