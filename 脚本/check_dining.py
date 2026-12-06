"""Use broad-phase bins and triangle overlaps to check the new dining prototypes at their placed transforms."""
import bpy,json,math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from pathlib import Path
D=Path(__file__).resolve().parents[1];scene=bpy.context.scene
prototypes={bpy.data.objects[n].data:n for n in ['餐桌','餐椅']}
bins={};info={};trees={};collisions=[];offsets={};pairs=set()
for obj in scene.objects:
    if obj.type!='MESH' or obj.data not in prototypes:continue
    pts=[obj.matrix_world@Vector(v) for v in obj.bound_box]
    lo=[min(p[i] for p in pts) for i in range(3)];hi=[max(p[i] for p in pts) for i in range(3)]
    offsets.setdefault(prototypes[obj.data],[]).append(lo[2]-obj.matrix_world.translation.z)
    info[obj.name]=(lo,hi)
    for x in range(math.floor(lo[0]/2),math.floor(hi[0]/2)+1):
        for y in range(math.floor(lo[1]/2),math.floor(hi[1]/2)+1):
            previous=bins.setdefault((x,y),[])
            for other in previous:
                low,high=info[other]
                if min(min(high[k],hi[k])-max(low[k],lo[k]) for k in range(3))>.001:
                    pairs.add(tuple(sorted([other,obj.name])))
            previous.append(obj.name)
def tree(name):
    if name not in trees:
        ob=bpy.data.objects[name]
        trees[name]=BVHTree.FromPolygons([ob.matrix_world@v.co for v in ob.data.vertices],[p.vertices[:] for p in ob.data.polygons])
    return trees[name]
for a,b in sorted(pairs):
    if tree(a).overlap(tree(b)):collisions.append([a,b])
result={'placementCount':len(info),'broadPhasePairs':len(pairs),'triangularIntersections':collisions,'footOffsetFromPlacedLevelMetres':{k:[min(v),max(v)] for k,v in offsets.items()}}
(D/'核验/餐桌椅实面复核.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
print('DINING',len(info),len(pairs),len(collisions))
