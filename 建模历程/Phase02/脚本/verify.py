"""Reopen the independent deliveries with Blender; compare inherited site mesh data."""
import sys,math,struct,json,hashlib
from pathlib import Path
from collections import Counter
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from bpy_extras.object_utils import world_to_camera_view
out=Path(__file__).resolve().parents[1];first=out.parent/'Phase01'
def save(p,d):p.write_text(json.dumps(d,ensure_ascii=False,indent=2))
def site_signature(sc):
    result={}
    for ob in sc.objects:
        if ob.type!='MESH' or not (ob.get('asset_id') in ('BR-01','PUBLIC','WATER-01','BANKS','LAND','STREET','ZHC-009') or any(c.name.startswith(('12_Roads','99_','21_West')) for c in ob.users_collection)):continue
        d=hashlib.sha256()
        for v in ob.data.vertices:d.update(struct.pack('fff',*v.co))
        for row in ob.matrix_world:d.update(struct.pack('ffff',*row))
        for poly in ob.data.polygons:d.update(struct.pack(str(len(poly.vertices))+'I',*poly.vertices))
        result[ob.name]=d.hexdigest()
    return result
def reopen(p):
    bpy.ops.wm.open_mainfile(filepath=str(p));return bpy.context.scene
def summary(sc):
    mesh_objects=[o for o in sc.objects if o.type=='MESH']
    def tris(m):return sum(len(p.vertices)-2 for p in m.polygons)
    tri={o.data:tris(o.data) for o in mesh_objects}
    return {'对象':len(sc.objects),'网格对象':len(mesh_objects),'唯一网格三角面含树冠代理':sum(tri.values()),'相机':sum(o.type=='CAMERA' for o in sc.objects),'人物骨架':sum(o.type=='ARMATURE' for o in sc.objects),'外链库':[a.name for a in bpy.data.libraries],'未打包外部图像':[im.filepath for im in bpy.data.images if im.filepath and not im.packed_file],'外部字体':[f.name for f in bpy.data.fonts if f.filepath and f.filepath!='<builtin>' and not f.packed_file]}
sc=reopen(first/'Zhonghua_Campus_Phase01.blend')
old_sig=site_signature(sc);old_roots={o['id']:list(o.location) for o in sc.objects if o.get('id')}
sc=reopen(out/'Zhonghua_Campus_Phase02.blend');sig=site_signature(sc)
qa={'Blender':bpy.app.version_string,'主工程':summary(sc),'第一阶段源文件SHA256':hashlib.sha256((first/'Zhonghua_Campus_Phase01.blend').read_bytes()).hexdigest(),'原16项资产原点复核':{o['id']:list(o.location)==old_roots[o['id']] for o in sc.objects if o.get('id') in old_roots},'继承的场地网格复核':{n:sig.get(n)==v for n,v in old_sig.items()}}
assert all(qa['原16项资产原点复核'].values()) and all(qa['继承的场地网格复核'].values())
assert not qa['主工程']['外链库'] and not qa['主工程']['未打包外部图像']
A={};bvh={};boxes={}
for root in sc.objects:
    code=root.get('id','')
    if code not in ['ZHC-%03d'%i for i in range(1,9)]+['ZHC-P15']:continue
    vs=[];fs=[];tris=0;nodes=0;glass=0
    for o in root.children:
        if o.type!='MESH':continue
        nodes+=1;n=len(vs);vs.extend(o.matrix_world@v.co for v in o.data.vertices)
        tris+=sum(len(p.vertices)-2 for p in o.data.polygons)
        fs.extend(tuple(n+i for i in p.vertices) for p in o.data.polygons)
        if o.get('component')=='独立中空玻璃外片':glass=len(o.data.polygons)//6
    bbox=[(min(v[k] for v in vs),max(v[k] for v in vs)) for k in range(3)]
    bvh[code]=BVHTree.FromPolygons(vs,fs);boxes[code]=bbox
    A[code]={'名称':root['name'],'网格组':nodes,'建筑三角面':tris,'模块玻璃片':glass,'世界坐标包围盒':bbox}
qa['建筑']=A
def overhead(code,x,y):
    return bvh[code].ray_cast(Vector((x,y,50)),Vector((0,0,-1)),55)[0] is not None
overlaps=[]
for i,code in enumerate(sorted(A)):
    for other in sorted(A)[i+1:]:
        bounds=[(max(boxes[code][k][0],boxes[other][k][0]),min(boxes[code][k][1],boxes[other][k][1])) for k in (0,1)]
        hits=0;firsthit=None
        for x in range(math.ceil(bounds[0][0]*2),math.floor(bounds[0][1]*2)+1):
            for y in range(math.ceil(bounds[1][0]*2),math.floor(bounds[1][1]*2)+1):
                if overhead(code,x/2,y/2) and overhead(other,x/2,y/2):
                    hits+=1;firsthit=firsthit or [x/2,y/2]
        if hits:overlaps.append({'编号':[code,other],'共同投影采样点':hits,'例':firsthit})
qa['逐栋顶部射线投影检查']={'步距_米':.5,'交叠':overlaps}
# Actual IDs at the centre and around it, excluding sky and projected overlays.
dg=bpy.context.evaluated_depsgraph_get();views=json.loads((out/'数据/验收机位.json').read_text());camcheck={}
for key,dat in views.items():
    cam=bpy.data.objects[dat['object']]
    if cam.data.type!='PERSP':continue
    p=cam.matrix_world.translation
    hit=sc.ray_cast(dg,p,cam.matrix_world.to_quaternion()@Vector((0,0,-1)))
    camcheck[key]={'中心射线':hit[4].name if hit[0] else '天空','首个表面距离_米':round((hit[1]-p).length,2) if hit[0] else None}
qa['机位检查']=camcheck
# Contours projected on a 3:4 image, retaining the unaltered camera registration.
if '--mask' in sys.argv:
    maskpath=Path(sys.argv[sys.argv.index('--mask')+1])
    cam=bpy.data.objects[views['R24_剧场低翼竖幅']['object']]
    sc.render.resolution_x=1080;sc.render.resolution_y=1440
    faces=[]
    for o in sc.objects:
        if o.get('asset_id')!='ZHC-008' or o.type!='MESH':continue
        co=[world_to_camera_view(sc,cam,o.matrix_world@v.co) for v in o.data.vertices]
        for f in o.data.polygons:
            coords=[co[i] for i in f.vertices]
            if all(v.z>0 for v in coords):faces.append([[round(v.x*1080),round((1-v.y)*1440)] for v in coords])
    save(maskpath,faces)
sc=reopen(out/'山峰剧场_Phase02.blend');qa['剧场独立工程']=summary(sc)
assert all(o.get('asset_id') in ('ZHC-008','STUDIO') for o in sc.objects if o.type=='MESH')
sc=reopen(out/'材质库/校园建筑_PBR.blend')
qa['材质库']=sorted(m.name for m in bpy.data.materials if m.asset_data)
bpy.ops.wm.read_factory_settings(use_empty=True)
glb=out/'实时/Zhonghua_Campus_Phase02.glb';bpy.ops.import_scene.gltf(filepath=str(glb))
sc=bpy.context.scene
qa['实时GLB']={'文件字节':glb.stat().st_size,'导回Blender':True,'楼宇及场地根ID':sorted(o['id'] for o in sc.objects if 'id' in o and o['id'].startswith('ZHC')),'入口候选':{o.name:o.parent.get('id') if o.parent else None for o in sc.objects if o.get('role')=='entry_candidate'},'三角面':sum(len(p.vertices)-2 for o in sc.objects if o.type=='MESH' for p in o.data.polygons)}
assert len(qa['实时GLB']['入口候选'])==6
save(out/'数据/工程核验.json',qa)
print('OVERLAP',overlaps,'CANDIDATES',qa['实时GLB']['入口候选'])
