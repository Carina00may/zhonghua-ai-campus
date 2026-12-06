from pathlib import Path
import bpy,json,re,collections,math
from mathutils.bvhtree import BVHTree
from mathutils import Vector
out=Path(__file__).resolve().parents[1];s=bpy.context.scene
floors=re.compile('可见楼板|廊梯层楼板|楼面|补全餐厅楼板|首层基板|挑体楼板|回接楼面|上部箱体下弦板|首层门厅地面|前厅浅石|门厅通行地坪|门厅地坪|大厅水磨石地坪|地坪与薄檐|公共楼面|场地地板')
pts=[];faces=[]
for o in s.objects:
    if o.type!='MESH' or o.hide_render or not floors.search(o.name):continue
    for f in o.data.polygons:
        n=o.matrix_world.to_3x3()@f.normal
        if n.z<=.85:continue
        ix=len(pts);pts.extend(o.matrix_world@o.data.vertices[i].co for i in f.vertices);faces.append(list(range(ix,len(pts))))
tree=BVHTree.FromPolygons(pts,faces);errors=collections.defaultdict(list);count=collections.Counter()
for o in s.objects:
    if o.type!='MESH' or not o.data.name.startswith('07 原型'):continue
    p=o.matrix_world.translation;hit=tree.ray_cast(p+Vector((0,0,.29)),(0,0,-1),1.3)[0]
    group=o.users_collection[0].name.split(' · ')[0];count[group]+=1
    if hit is None or abs(hit.z-p.z)>.035:
        errors[group].append([o.name,tuple(p),None if hit is None else round(p.z-hit.z,4)])
if '--resolve' in __import__('sys').argv:
    # The front and side wings have different slab datums. Leave any table group crossing their joint clear.
    source=out/'实时/ZHC-003-furniture.json';rows=json.loads(source.read_text());assert len(rows)%5==0
    by_position={tuple(round(v,3) for v in p):n for n,p,_ in errors['起孟楼']}
    objects={tuple(round(v,3) for v in o.location):o for o in s.objects if o.type=='MESH' and o.data.name.startswith('07 原型') and '起孟楼' in o.users_collection[0].name}
    keep=[];removed=0
    for i in range(0,len(rows),5):
        part=rows[i:i+5];coords=[(round(x,3),round(-z,3),round(h,3)) for _,x,h,z,_ in part]
        def nearest(p):
            return min(objects,key=lambda q:math.dist(q,p))
        matched=[p if p in objects else nearest(p) for p in coords]
        if any(p in by_position for p in matched):
            for p in matched:bpy.data.objects.remove(objects.pop(p),do_unlink=True)
            removed+=len(part)
        else:keep.extend(part)
    source.write_text(json.dumps(keep,ensure_ascii=False))
    audit=out/'核验/增量资产统计.json';counts=json.loads(audit.read_text());counts['ZHC-003']['家具实例数']=len(keep);audit.write_text(json.dumps(counts,ensure_ascii=False,indent=1))
    print('cleared at split levels',removed)
    bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
else:
    dest=out/'核验/家具支承.json';dest.write_text(json.dumps(dict(count=count,failures=errors),ensure_ascii=False,indent=1))
    print('support',count,{k:len(v) for k,v in errors.items()})
