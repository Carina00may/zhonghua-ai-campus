"""Open Phase16 in Blender 4.3, pass the mesh output and the stable Phase16 site directories after --."""
import json
import math
import sys
import runpy
from collections import defaultdict
from pathlib import Path

import bpy
from mathutils import Matrix, Vector

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[sys.argv.index('--') + 1])
out.mkdir(parents=True, exist_ok=True)
assert Path(bpy.data.filepath).stem == 'Zhonghua_Campus_Phase16'
scene = bpy.context.scene
bpy.context.preferences.filepaths.save_version = 0
identity = Matrix.Identity(4)
court = bpy.data.objects['L3_球场木地板'].matrix_world.copy()
packs = defaultdict(list)
removed = defaultdict(list)
palette = {}


def linear(code):
    vals = [int(code[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple(v/12.92 if v < .04045 else ((v+.055)/1.055)**2.4 for v in vals)+(1,)


def finish(name, code, rough, metallic=0, emission=0):
    m = bpy.data.materials.new('17 '+name)
    m.use_nodes = True
    bs = m.node_tree.nodes['Principled BSDF']
    m.diffuse_color = linear(code)
    for k, v in [('Base Color', m.diffuse_color), ('Roughness', rough), ('Metallic', metallic)]:
        bs.inputs[k].default_value = v
    if emission:
        bs.inputs['Emission Color'].default_value = m.diffuse_color
        bs.inputs['Emission Strength'].default_value = emission
    palette[m.name] = dict(sRGB='#'+code, roughness=rough, metallic=metallic)
    return m


class Mesh:
    def __init__(self):
        self.verts, self.faces = [], []

    def prism(self, bottom, top):
        n, i = len(bottom), len(self.verts)
        self.verts.extend(bottom)
        self.verts.extend(top)
        self.faces.extend([tuple(range(i+n-1, i-1, -1)), tuple(range(i+n, i+2*n))])
        for j in range(n):
            k = (j+1)%n
            self.faces.append((i+j, i+k, i+k+n, i+j+n))

    def box(self, x, y, z, X, Y, Z):
        quad = [(x,y),(X,y),(X,Y),(x,Y)]
        self.prism([(a,b,z) for a,b in quad], [(a,b,Z) for a,b in quad])

    def rod(self, a, b, radius, sides=10):
        a, b = Vector(a), Vector(b)
        axis = (b-a).normalized()
        u = axis.cross(Vector((1,0,0)) if abs(axis.x)<.85 else Vector((0,1,0))).normalized()
        v = axis.cross(u)
        ring = [radius*(u*math.cos(i*math.tau/sides)+v*math.sin(i*math.tau/sides)) for i in range(sides)]
        self.prism([a+p for p in ring], [b+p for p in ring])

    def object(self, name, mat, group, basis, package):
        data = bpy.data.meshes.new(name)
        data.from_pydata(self.verts, [], self.faces)
        data.update()
        data.materials.append(mat)
        obj = bpy.data.objects.new(name, data)
        group.objects.link(obj)
        if group == roof:
            obj['walkCollision'] = False
        obj.matrix_world = basis
        packs[package].append(obj)
        return obj


def group(name):
    c = bpy.data.collections.new('17 '+name)
    scene.collection.children.link(c)
    return c


def discard(package, name):
    removed[package].append(name)
    bpy.data.objects.remove(bpy.data.objects[name], do_unlink=True)


def write_parts(parts, label, collection, basis, package):
    for material, mesh in parts.items():
        mesh.object(label+' '+material.name, material, collection, basis, package)


def frame(origin, u):
    x, y = u
    return Matrix(((x,-y,0,origin[0]),(y,x,0,origin[1]),(0,0,1,0),(0,0,0,1)))


glasscell = finish('蓝黑层压板面','263D55',.26,.24)
alloy = finish('板边铝框','A5AFB5',.37,.68)
graphite = finish('屋面压条','59656C',.52,.48)
mineral = finish('预制灰色支座','AAACA7',.83)
fascia = finish('设备外壳','D6D9D5',.47,.43)
blade = finish('风口扇叶','59646A',.59,.36)
roof = group('屋面板阵与设备带')

def array(parts, x, y, nx, ny, sx, sy, z):
    # Aluminium rim around each glass face, on two sleepers per strip.
    for row in range(ny):
        by = y+row*(sy+.18)
        for d in (.22,sy-.22):
            parts[graphite].box(x,by+d,z+.074,x+nx*(sx+.04)-.04,by+d+.055,z+.17)
        for col in range(nx):
            bx = x+col*(sx+.04)
            parts[alloy].box(bx,by,z+.17,bx+sx,by+sy,z+.215)
            parts[glasscell].box(bx+.026,by+.024,z+.215,bx+sx-.026,by+sy-.024,z+.223)
            if col%3==0:
                for d in (.18,sy-.26):
                    parts[mineral].box(bx+.12,by+d,z,bx+.46,by+d+.23,z+.074)

p = defaultdict(Mesh)
for x, nx, y, ny in [(3.1,13,10.0,15),(34.8,15,3.1,19)]:
    for row in range(0,ny,5):
        array(p,x,y+row*1.85+(row//5)*.46,nx,min(5,ny-row),2.24,1.64,18.35)
for i in range(6):
    x=4.4+i*4.45
    p[mineral].box(x,4.5,18.35,x+2.45,6.5,18.51)
    p[fascia].box(x+.10,4.63,18.51,x+2.35,6.37,19.46)
    for dx in (.65,1.72):
        cx,cy=x+dx,5.5
        p[blade].rod((cx,cy,19.46),(cx,cy,19.48),.42,24)
        for j in range(-3,4):
            yy=j*.099; hw=math.sqrt(.41**2-yy**2)
            p[alloy].box(cx-hw,cy+yy-.009,19.481,cx+hw,cy+yy+.009,19.5)
write_parts(p,'ZHC-004 | 上屋面',roof,court,'plaza')

# Follow the two outside arms of the polygon, keeping each strip over solid roof.
yan=bpy.data.objects['ZHC-005 · 屋面层']
inv=yan.matrix_world.inverted()
def supported(mat,x,y):
    origin=inv@(mat@Vector((x,y,19.4)))
    hit,point,_,_=yan.ray_cast(origin,inv.to_3x3()@Vector((0,0,-1)))
    return hit and abs((yan.matrix_world@point).z-17.95)<.03
for start,end in [((-42.52,-.85),(50.68,-11.26)),((48.43,-36.04),(-10.98,-99.4)),((-10.98,-99.4),(-48.15,-66.17))]:
    delta=Vector(end)-Vector(start)
    along=delta.normalized()
    basis=frame(start,along)
    p=defaultdict(Mesh)
    for i in range(2,int(delta.length/2.34)-2):
        for j in range(1,6):
            x,y=i*2.34,-j*1.9-1.7
            if i%14!=0 and all(supported(basis,x+a,y+b) for a in (0,2.2) for b in (0,1.65)):
                array(p,x,y,1,1,2.20,1.65,17.95)
    write_parts(p,'ZHC-005 | 屋面板带',roof,basis,'teaching')

pool=group('起孟楼泳池采光与端墙')
water=bpy.data.objects['ZHC-003 | P44 水面']
vs=[water.matrix_world@v.co for v in water.data.vertices]
corners=[v for v in vs if abs(v.z+.54)<.001]
along=(corners[1]-corners[0]).to_2d().normalized()
basis=frame(corners[0].to_2d()-along*.13-Vector((-along.y,along.x))*.13,along)
p=defaultdict(Mesh)
concrete=finish('池厅清水梁','A6ABA5',.73)
warm=finish('池厅浅灰墙板','D8D9D1',.78)
green=finish('池畔烤漆绿铝','427D64',.42,.4)
pane=bpy.data.objects['ZHC-003 | P44 方窗玻璃'].data.materials[0]
for n in ('池厅上盖','方窗墙垛','方窗玻璃','池端实墙与窗下槛'):
    discard('plaza','ZHC-003 | P44 '+n)
# End wall, five unobstructed square reveals and an open side passage.
u=26.30
p[warm].box(u,-1.6,.18,u+.24,15.18,1.12)
p[warm].box(u,-1.6,2.34,u+.24,15.18,3.05)
jamb=finish('泳池方窗深色窗框','48604B',.45,.32)
inner=finish('泳池后廊背墙','97947C',.82)
last=-1.6
for center in (0.53,3.55,6.57,9.59,12.61):
    lo,hi=center-.61,center+.61
    p[warm].box(u,last,1.12,u+.24,lo,2.34)
    p[pane].box(u+.14,lo,1.12,u+.16,hi,2.34)
    for edge in (lo,hi-.045):
        p[jamb].box(u+.06,edge,1.12,u+.15,edge+.045,2.34)
    for edge in (1.12,2.295):
        p[jamb].box(u+.06,lo,edge,u+.15,hi,edge+.045)
    # Back wall of the reveal remains behind the plane of the opening.
    p[inner].box(u+.77,lo-.25,.94,u+.83,hi+.25,2.52)
    last=hi
p[warm].box(u,last,1.12,u+.24,15.18,2.34)
p[warm].box(u,15.18,2.41,u+.24,16.2,3.05)
# An open central lightwell with transverse downstand beams and opaque side bays.
for a,b in [(-1.98,3.07),(11.60,16.2)]:
    p[warm].box(-2.69,a,6.65,26.59,b,6.95)
for y in (3.03,11.53):
    p[concrete].box(-2.69,y,6.30,26.59,y+.17,6.97)
for x in (0.05,8.20,16.35,24.45):
    p[concrete].box(x,-1.98,6.00,x+.40,16.2,6.95)
# Sloping glazed heads over the poolside glazed gallery.
for i in range(10):
    x=i*2.44
    def sloping(m,x0,x1):
        verts=[(x0,-2.08,5.46),(x1,-2.08,5.46),(x1,-1.24,4.51),(x0,-1.24,4.51)]
        m.prism(verts,[(a,b,z+.045) for a,b,z in verts])
    sloping(p[green],x,x+.065)
    sloping(p[pane],x+.065,x+2.44)
p[green].box(0,-1.30,4.43,24.4,-1.20,4.55)
write_parts(p,'ZHC-003 | 池厅',pool,basis,'plaza')

# The initial runtime plate exposed two infill floors above the pool's open well.
# Use the existing pool basis for a continuous cut and the surrounding gallery.
import numpy as np
pool_frame=basis.copy()
pool_inv=pool_frame.inverted()
slot=(3.2,21.2,4.4,10.6)
x0,x1,y0,y1=slot
def in_slot(x,y,margin):
    p=pool_inv@Vector((x,y,0))
    return x0-margin<p.x<x1+margin and y0-margin<p.y<y1+margin

bpy.ops.mesh.primitive_cube_add(size=1)
cutter=bpy.context.object
cutter.matrix_world=pool_frame@Matrix.Translation(((x0+x1)/2,(y0+y1)/2,12.4))@Matrix.Diagonal((x1-x0,y1-y0,11.4,1))
for name in ['屋面层','补全餐厅楼板','内廊墙与门洞','开间分隔墙','吊顶横梁','吊顶板','门侧衬板','门洞过梁','室内线形灯','室内线形灯.001','室内线形灯.002']:
    pkg='plaza' if name=='屋面层' else 'interior-ZHC-003'
    obj=bpy.data.objects['ZHC-003'+(' · ' if name=='屋面层' else ' | ')+name]
    mod=obj.modifiers.new('泳池采光井','BOOLEAN')
    mod.operation='DIFFERENCE'
    mod.solver='EXACT'
    mod.object=cutter
    bpy.context.view_layer.objects.active=obj
    bpy.ops.object.modifier_apply(modifier=mod.name)
    removed[pkg].append(obj.name)
    packs[pkg].append(obj)
bpy.data.objects.remove(cutter,do_unlink=True)
p=defaultdict(Mesh)
for z in (8.62,12.16):
    for a,b in [((x0,y0),(x1,y0)),((x1,y0),(x1,y1)),((x1,y1),(x0,y1)),((x0,y1),(x0,y0))]:
        for h,r in [(1.08,.025),(.62,.013),(.31,.013)]:
            p[alloy].rod((*a,z+h),(*b,z+h),r,10)
        count=math.ceil(math.dist(a,b)/1.35)
        for i in range(count):
            t=i/count
            x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t
            p[alloy].rod((x,y,z),(x,y,z+1.08),.021,10)
for i in range(13):
    x=x0+(x1-x0)*i/12
    p[alloy].box(x-.034,y0-.12,17.36,x+.034,y1+.12,17.58)
for j in range(5):
    y=y0+(y1-y0)*j/4
    p[alloy].box(x0-.1,y-.031,17.44,x1+.1,y+.031,17.60)
p[pane].box(x0,y0,17.52,x1,y1,17.55)
write_parts(p,'ZHC-003 | 泳池采光井栏杆与采光顶',pool,pool_frame,'plaza')
# Preserve complete table-and-chair groups when clearing the opened well.
baseline=Path(sys.argv[sys.argv.index('--')+2])
furniture_file='ZHC-003-furniture.json'
rows=json.loads((baseline/furniture_file).read_text())
assert len(rows)%5==0
remaining=[]
cleared=set()
for i in range(0,len(rows),5):
    party=rows[i:i+5]
    assert party[0][0]=='餐桌' and all(r[0]=='餐椅' for r in party[1:])
    if not any(z>6.97 and in_slot(x,-my,1.05 if typ=='餐桌' else .41) for typ,x,z,my,_ in party):
        remaining.extend(party)
    else:
        cleared.update((round(x,2),round(-my,2),round(z,2)) for _,x,z,my,_ in party)
for ob in list(scene.objects):
    if ob.name.startswith(('餐桌','餐椅')):
        pos=tuple(round(v,2) for v in ob.matrix_world.translation)
        if pos in cleared:bpy.data.objects.remove(ob,do_unlink=True)
(root/'实时'/furniture_file).write_text(json.dumps(remaining,ensure_ascii=False,separators=(',',':')))
# A tile atlas uses the same world scale on the bed and overflow surround.
def ceramic(label,code,joint,rough,step):
    m=finish(label,code,rough)
    nodes=m.node_tree.nodes
    im=bpy.data.images.new('17 '+label,256,256)
    yy,xx=np.mgrid[:256,:256]
    rng=np.random.default_rng(17)
    groutline=np.minimum(xx%32,yy%32)<1
    rgb=np.array(linear(code)[:3])
    mortar=np.array(linear(joint)[:3])
    rgba=np.ones((256,256,4),np.float32)
    rgba[:,:,:3]=np.where(groutline[:,:,None],mortar,rgb)*(1+rng.normal(0,.018,(256,256,1)))
    # Blender generated image pixel data is scene-linear.
    im.pixels.foreach_set(rgba.ravel());im.pack()
    tex=nodes.new('ShaderNodeTexImage');tex.image=im
    m.node_tree.links.new(tex.outputs['Color'],nodes['Principled BSDF'].inputs['Base Color'])
    return m,8*step

def reassign(name,mat,period=None):
    obj=bpy.data.objects['ZHC-003 | P44 '+name]
    obj.data.materials[0]=mat
    if period:
        uv=obj.data.uv_layers.active or obj.data.uv_layers.new()
        for face in obj.data.polygons:
            normal=(pool_inv.to_3x3()@obj.matrix_world.to_3x3()@face.normal).normalized()
            for i in face.loop_indices:
                v=pool_inv@obj.matrix_world@obj.data.vertices[obj.data.loops[i].vertex_index].co
                a,b=(v.x,v.y) if abs(normal.z)>.7 else (v.x if abs(normal.y)>.7 else v.y,v.z)
                uv.data[i].uv=(a/period,b/period)
    removed['plaza'].append(obj.name);packs['plaza'].append(obj)
tile,repeat=ceramic('浅蓝釉面池砖','56B9CB','93CBCE',.33,.061)
reassign('池底与壁面',tile,repeat)
coping,repeat=ceramic('池沿白瓷砖','DCDDD4','BDBFB6',.32,.079)
for name in ('浅色池岸','端部池岸'):reassign(name,coping,repeat)
reassign('六道池底黑线',finish('深青泳道嵌砖','1F4049',.39))
# Retain one upward-facing water surface. The thin old closed slab blended twice.
discard('plaza',water.name)
aqua=finish('池水','4EB4C3',.095)
aqua.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value=.94
aqua.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.333
g=Mesh()
g.verts=[(.13,.13,.085),(24.27,.13,.085),(24.27,14.47,.085),(.13,14.47,.085)]
g.faces=[(0,1,2,3)]
g.object('ZHC-003 | P44 水面',aqua,pool,pool_frame,'plaza')
# Sky-facing gap between the outer folding head and existing upright glazing.
for k in range(10):
    xx=2.44*k
    p=Mesh()
    p.rod((xx,-2.06,5.48),(xx,-2.06,6.63),.032,8)
    p.object('ZHC-003 | 池畔高窗竖框',green,pool,pool_frame,'plaza')

hall=group('厥文楼一层照明与三层吊顶')
paint=finish('细孔板暖白','E1DFD6',.77)
oak=finish('篮球馆木格栅','BD8A52',.52)
recess=finish('灯槽暗衬','514C45',.79)
opal=finish('乳白灯面','FFF7E6',.43,emission=2.4)
p=defaultdict(Mesh)
for n in [o.name for o in scene.objects if o.name.startswith(('L1_线灯','L3_线灯','Roof_木色吸声格栅'))]:
    discard('juewen',n)
# Limit the ceiling to the lounge, beyond the lobby and stair opening.
for i in range(14):
    x=12.08+i*4.26
    p[paint].box(x,2.26,3.598,x+4.248,39.38,3.643)
for y in (6.65,14.30,23.28,32.16):
    p[recess].box(12.15,y-.064,3.582,71.43,y+.064,3.598)
    p[opal].box(12.19,y-.034,3.576,71.39,y+.034,3.582)
for y in (10.18,27.80):
    for i in range(10):
        x=12.4+5.92*i
        p[recess].box(x,y,3.584,x+4.95,y+.105,3.598)
        for j in (1,2):p[alloy].box(x,y+j*.035,3.580,x+4.95,y+j*.035+.009,3.584)
write_parts(p,'L1_休闲厅吊顶',hall,court,'juewen')
p=defaultdict(Mesh)
p[recess].box(.75,2.32,17.08,73.05,39.40,17.115)
for i in range(380):
    x=.8+i*.19
    p[oak].box(x,2.32,16.86,x+.131,39.40,17.08)
for x in (8.36,18.62,28.88,39.14,49.40,59.66,69.92):
    for y in (6.8,15.9,25.0,34.1):
        p[recess].rod((x,y,16.84),(x,y,16.87),.074,14)
        p[opal].rod((x,y,16.835),(x,y,16.84),.054,14)
write_parts(p,'Roof_篮球馆',hall,court,'juewen')

# Separate moulded seat/back in stained plywood on an exposed tubular chair frame.
chairs=group('厥文楼首层木背餐椅')
wood=finish('休闲厅染色曲木','AA6D43',.49)
silver=finish('休闲厅细管钢架','ABB2B1',.36,.65)
p=defaultdict(Mesh)
def rounded(w,d,r):
    return [(cx+r*math.cos(a),cy+r*math.sin(a)) for cx,cy,st in
            [(w/2-r,d/2-r,0),(-w/2+r,d/2-r,90),(-w/2+r,-d/2+r,180),(w/2-r,-d/2+r,270)]
            for a in [math.radians(st+j*18) for j in range(6)]]
ring=rounded(.434,.413,.047)
p[wood].prism([(x,y,.433+.05*y*y) for x,y in ring],[(x,y,.454+.05*y*y) for x,y in ring])
# The back spans the two upturned rear tubes, with a clear slot beneath it.
ring=rounded(.443,.180,.030)
back=[(x,.19+.17*z-.49*x*x,.72+z) for x,z in reversed(ring)]
p[wood].prism(back,[(x,y+.017,z) for x,y,z in back])
for side in (-1,1):
    x=.183*side
    for sy in (-1,1):
        p[silver].rod((x*1.13,.197*sy,.012),(x,.157*sy,.433),.012)
    p[silver].rod((x,-.170,.424),(x,.163,.424),.014)
    p[silver].rod((x,.157,.431),(x,.198,.777),.011)
for y in (-.141,.143):p[silver].rod((-.188,y,.425),(.188,y,.425),.014)
# Share a single mesh per material across all occurrences. Existing chair hitboxes and seats still fit.
old=[o for o in bpy.data.collections['Juewen_Furniture'].objects if o.name.startswith('曲木阅读椅') and o.matrix_world.translation.z<1]
for mat,g in p.items():
    template=None
    for i,prev in enumerate(old):
        name='曲木阅读椅 首层'+('木件' if mat==wood else '钢架')+f' {i:03d}'
        if template is None:
            template=g.object(name,mat,chairs,prev.matrix_world,'reading-lounge')
        else:
            ob=bpy.data.objects.new(name,template.data)
            chairs.objects.link(ob)
            ob.matrix_world=prev.matrix_world.copy()
            packs['reading-lounge'].append(ob)
for ob in old:discard('reading-lounge',ob.name)
# Rake the two upper glazed walls out towards the roof. Operate in hall
# coordinates so the glass, mullions and gaskets keep their original offsets.
for suffix in ('独立中空玻璃外片','压条与胶缝','竖梃与窗扇','框顶及下槛','幕墙上部封边','上亮横档'):
    obj=bpy.data.objects['ZHC-004 | '+suffix]
    local=court.inverted() @ obj.matrix_world
    restore=local.inverted()
    changed=False
    for vertex in obj.data.vertices:
        v=local @ vertex.co
        if v.z>8.67 and (v.y<2.5 or v.y>39.2):
            v.y+=(1 if v.y>20 else -1)*min(v.z-8.67,9)*.158
            vertex.co=restore @ v
            changed=True
    if changed:
        obj.data.update()
        removed['plaza'].append(obj.name)
        packs['plaza'].append(obj)

# The tall end wall admits daylight through two vertical reveals.
endwall=bpy.data.objects['ZHC-004 | 另一侧端墙']
for y,width in ((17.38,.37),(32.36,.81)):
    bpy.ops.mesh.primitive_cube_add(size=1)
    cutter=bpy.context.object
    cutter.matrix_world=court @ Matrix.Translation((73.66,y,12.77)) @ Matrix.Diagonal((2.0,width,8.20,1))
    bpy.context.view_layer.update()
    mod=endwall.modifiers.new('三层端墙采光缝','BOOLEAN')
    mod.operation='DIFFERENCE'
    mod.object=cutter
    bpy.context.view_layer.objects.active=endwall
    bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.data.objects.remove(cutter,do_unlink=True)
for pkg in ('plaza','juewen-shell'):
    removed[pkg].append(endwall.name)
    packs[pkg].append(endwall)
# Align the observed pair of suspended hoops with the glazed long sides.
# Keep the established regulation-size markings and original hall dimensions.
pivot=Vector((37,20.8,0))
rotate=Matrix.Translation(pivot)@Matrix.Rotation(math.pi/2,4,'Z')@Matrix.Translation(-pivot)
rigparts=defaultdict(Mesh)
rigpaint=finish('篮架白色粉末涂层','D9DAD3',.44,.32)
for obj in bpy.data.collections['Juewen_Floor03_Basketball'].objects:
    if obj.name.startswith(('L3_透明篮板','L3_悬吊篮架')):
        obj.matrix_world=court@rotate@court.inverted()@obj.matrix_world
        removed['juewen'].append(obj.name);packs['juewen'].append(obj)
        if '悬吊' in obj.name:
            colors=obj.data.color_attributes.active_color
            for vert in obj.data.vertices:
                if vert.co.z>12.21 and abs(vert.co.y-20.8)<.69:
                    colors.data[vert.index].color=linear('D2D4CF')
for sign in (-1,1):
    x=37+sign*12.8
    for side in (-1,1):
        y=20.8+side*.64
        for dx in (1.25,2.38):
            bx=x+sign*dx
            rigparts[rigpaint].box(bx-.12,y-.11,16.72,bx+.12,y+.11,16.86)
        rigparts[rigpaint].rod((x+sign*.68,y,14.57),(x+sign*1.69,y,15.33),.037)
    rigparts[rigpaint].rod((x+sign*1.25,20.04,16.72),(x+sign*1.25,21.56,16.72),.048)
write_parts(rigparts,'L3_悬吊连接座',hall,court@rotate,'juewen')
floor=bpy.data.objects['L3_球场木地板']
atlas=bpy.data.images.load(str(root/'资产/枫木球场横向.jpg'))
atlas.pack();atlas.filepath='//资产/枫木球场横向.jpg'
mat=floor.data.materials[0]
mat.node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.27
for tex in mat.node_tree.nodes:
    if tex.type=='TEX_IMAGE':tex.image=atlas
removed['juewen'].append(floor.name);packs['juewen'].append(floor)
# Two-person tables occupy the central seating band. Leave cross aisles by the columns.
nav=json.loads((baseline/'特写机位.json').read_text())
def viewpos(v):
    q=court@Vector(v)
    return [round(q.x,4),round(q.z,4),round(-q.y,4)]
nav['views']['三层篮球场']=[viewpos((17.6,20.8,10.29)),viewpos((69.0,20.8,11.4))]
nav['views']['篮架细部']=[viewpos((34.1,29.0,10.5)),viewpos((37,33.35,11.9))]
table_geo=defaultdict(Mesh)
table_geo[wood].box(-.71,-.41,.719,.71,.41,.761)
for x in (-.63,.63):
    for y in (-.33,.33):
        table_geo[silver].rod((x,y,.012),(x,y,.716),.019)
for y in (-.33,.33):table_geo[silver].box(-.63,y-.014,.672,.63,y+.014,.72)
templates=[ob for ob in chairs.objects if ob.name.endswith('000')]
def instance(src,name,matrix,pkg):
    inst=bpy.data.objects.new(name,src.data);chairs.objects.link(inst)
    inst.matrix_world=matrix
    packs[pkg].append(inst)
table_templates=[]
for i,x in enumerate((16.4,22.1,27.8,32.7,44.0,49.7,55.4,61.1,66.8)):
    y=19.8
    matrix=court@Matrix.Translation((x,y,.18))
    if not i:
        for mat,g in table_geo.items():table_templates.append(g.object('首层长方餐桌 '+mat.name,mat,chairs,matrix,'reading-lounge'))
    else:
        for ob in table_templates:instance(ob,ob.name,matrix,'reading-lounge')
    nav['obstacles'].append([x,y,.18,1.42,.82,.761])
    for side in (-1,1):
        cy=y+side*.70
        m=court@Matrix.Translation((x,cy,.18))@Matrix.Rotation(0 if side>0 else math.pi,4,'Z')
        for ob in templates:instance(ob,ob.name+' 中区',m,'reading-lounge')
        nav['obstacles'].append([x,cy,.18,.49,.52,.82])
        nav['seats'][0].append([viewpos((x,cy,1.35)),viewpos((x,cy-side*6,1.61))])
# Closed quiet booths between the stacks and perimeter reading seats.
booths=group('厥文楼图书馆静音舱')
felt=finish('静音舱蓝灰吸声面','657785',.87)
trim=finish('静音舱灰铝外壳','99A2AB',.43,.39)
p=defaultdict(Mesh)
for x in (57.7,60.15):
    y=29.7;z=4.20
    p[trim].box(x-.74,y-.71,z,x+.74,y+.71,z+.065)
    p[trim].box(x-.74,y-.71,z+2.19,x+.74,y+.71,z+2.27)
    p[felt].box(x-.74,y+.63,z+.065,x+.74,y+.71,z+2.19)
    for side in (-1,1):
        xx=x+side*.69
        p[felt].box(xx-.047,y-.70,z+.065,xx+.047,y+.64,z+2.19)
        p[trim].box(xx-.036,y-.718,z+.065,xx+.036,y-.67,z+2.19)
    p[pane].box(x-.65,y-.695,z+.09,x+.65,y-.679,z+2.18)
    p[trim].rod((x+.50,y-.751,z+.89),(x+.50,y-.751,z+1.13),.011)
    for h in (.89,1.13):p[trim].rod((x+.5,y-.75,z+h),(x+.50,y-.68,z+h),.012)
    p[felt].box(x-.6,y+.14,z+.39,x+.6,y+.60,z+.47)
    nav['obstacles'].append([x,y,z,1.48,1.44,2.27])
write_parts(p,'L2_静音舱',booths,court,'library-finish')
(root/'实时/特写机位.json').write_text(json.dumps(nav,ensure_ascii=False,indent=1))
# Cross-check the pool observation position on the existing end deck.
poses=json.loads((baseline/'公共空间机位.json').read_text())
def pool_pose(x,y,z):
    v=pool_frame@Vector((x,y,z))
    return [round(v.x,4),round(v.z,4),round(-v.y,4)]
poses['游泳馆池厅']=[pool_pose(-1.25,7.5,1.845),pool_pose(23,7.5,2.1)]
(root/'实时/公共空间机位.json').write_text(json.dumps(poses,ensure_ascii=False,indent=2)+'\n')

# UV scale is explicit in metres in both the realtime mesh and the Blender scene.
for suffix,texture,period,swatch,roughness in (
    ('场心草皮','运动草纤维.jpg',1.05,'4A6F36',.89),
    ('跑道基面','蓝绿跑道颗粒.jpg',.74,'597778',.91),
):
    obj=bpy.data.objects['ZHC-009 · '+suffix]
    material=finish(suffix+'近景',swatch,roughness)
    obj.data.materials[0]=material
    coords=obj.data.uv_layers.new(name='运动面米制')
    for loop in obj.data.loops:
        point=obj.data.vertices[loop.vertex_index].co
        coords.data[loop.index].uv=(point.x/period,point.y/period)
    tile=bpy.data.images.load(str(root/'资产'/texture))
    tile.pack()
    tile.filepath='//资产/'+texture
    node=material.node_tree.nodes.new('ShaderNodeTexImage')
    node.image=tile
    bs=material.node_tree.nodes.get('Principled BSDF')
    material.node_tree.links.new(node.outputs['Color'],bs.inputs['Base Color'])
    removed['field'].append(obj.name)
    packs['field'].append(obj)

bpy.context.view_layer.update()
for name,objects in packs.items():
    bpy.ops.object.select_all(action='DESELECT')
    for ob in objects:ob.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(out/(name+'.glb')),use_selection=True,export_yup=True,
        export_animations=False,export_lights=False,export_cameras=False,export_extras=True)
(out/'removed.json').write_text(json.dumps(removed,ensure_ascii=False))
(root/'reference/phase17-palette.json').write_text(json.dumps(palette,ensure_ascii=False,indent=2)+'\n')
bpy.data.libraries.write(str(root/'资产/第十七阶段构件.blend'),{roof,pool,hall,chairs,booths},fake_user=True,compress=True)
bpy.data.libraries.write(str(root/'资产/第十七阶段材质.blend'),{bpy.data.materials[k] for k in palette},fake_user=True,compress=True)
bpy.ops.object.select_all(action='DESELECT')
runpy.run_path(str(root/'脚本/lounge_lighting17.py'))['install']()
runpy.run_path(str(root/'脚本/phase17_views.py'))['install_cameras']()
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Zhonghua_Campus_Phase17.blend'),compress=True)
