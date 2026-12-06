"""Replant three conflicting roadside trees in the existing planted strip and carry their stakes."""
import bpy, math, json
from pathlib import Path
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

root=Path(__file__).resolve().parents[1]
scene=bpy.context.scene
if scene.get('Phase12_tree_glass_fix'):
    raise SystemExit('Tree correction already applied')
strip=bpy.data.objects['LAND04 | 餐厅西南路侧植带']
facade=bpy.data.objects['ZHC-003 | 独立中空玻璃外片']
names=['落叶乔木5.020','落叶乔木1.021','落叶乔木2.021']
def bvh(obj):
    return BVHTree.FromPolygons([obj.matrix_world@v.co for v in obj.data.vertices],[p.vertices[:] for p in obj.data.polygons])
ground=bvh(strip);pane=bvh(facade)
def soil(x,y):
    p=ground.ray_cast(Vector((x,y,.8)),Vector((0,0,-1)),1.4)[0]
    return p.z if p is not None else None
moved=[]
for name in names:
    obj=bpy.data.objects[name];old=obj.matrix_world.translation.copy()
    vertices=[obj.matrix_world@v.co for v in obj.data.vertices]
    faces=[p.vertices[:] for p in obj.data.polygons]
    others=[o.matrix_world.translation for o in scene.objects if o.name.startswith('落叶乔木') and o!=obj]
    candidates=[]
    for step in range(2,41):
        radius=step*.20
        for degrees in range(0,360,5):
            a=math.radians(degrees);x=old.x+radius*math.cos(a);y=old.y+radius*math.sin(a);z=soil(x,y)
            if z is None:continue
            if any(soil(x+.58*math.cos(t*math.tau/8),y+.58*math.sin(t*math.tau/8)) is None for t in range(8)):continue
            if min(math.hypot(p.x-x,p.y-y) for p in others)<3:continue
            distance=pane.find_nearest(Vector((x,y,2)))[3]
            if distance<2.4:continue
            candidates.append((radius,-distance,Vector((x,y,z))))
        if candidates:
            for _,_,point in sorted(candidates,key=lambda c:c[:2]):
                delta=point-old
                tree=BVHTree.FromPolygons([v+delta for v in vertices],faces)
                if not tree.overlap(pane):break
            else:
                candidates=[];continue
            break
    if not candidates:raise ValueError(name)
    obj.matrix_world=Matrix.Translation(delta)@obj.matrix_world
    stakes={}
    for fixture in ('VEG04 | 三点树撑','VEG04 | 植穴土面'):
        ob=bpy.data.objects[fixture];inv=ob.matrix_world.inverted_safe();count=0
        for v in ob.data.vertices:
            pt=ob.matrix_world@v.co
            if math.hypot(pt.x-old.x,pt.y-old.y)<.99:
                v.co=inv@(pt+delta);count+=1
        ob.data.update();stakes[fixture]=count
    moved.append({'object':name,'before':list(old),'after':list(point),'strip':strip.name,'fixtureVertices':stakes,'trunkToFacadeAt2m':round(pane.find_nearest(Vector((point.x,point.y,2)))[3],3)})
    bpy.context.view_layer.update()
scene['Phase12_tree_glass_fix']=True
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
(root/'核验/起孟楼外乔木移栽.json').write_text(json.dumps(moved,ensure_ascii=False,indent=2))
