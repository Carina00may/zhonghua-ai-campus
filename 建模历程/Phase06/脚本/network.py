"""Connect surveyed paths to the track using only paved and unobstructed samples from the saved scene."""
import bpy,math,heapq,json,re
from pathlib import Path
from mathutils.bvhtree import BVHTree
from mathutils import Vector
from functools import lru_cache
out=Path(__file__).resolve().parents[1];db=json.loads((out.parent/'Phase01/数据/campus.json').read_text());walks=json.loads((out.parent/'Phase05/实时/walks.json').read_text());s=bpy.context.scene
vs=[];faces=[];owners=[]
for o in s.objects:
 if o.type!='MESH' or o.hide_render or not o.visible_get(view_layer=s.view_layers['完整']) or 'lod_mesh' in o or o.name.startswith('席位'):continue
 corners=[o.matrix_world@Vector(v) for v in o.bound_box]
 if max(v.x for v in corners)<-28 or min(v.x for v in corners)>110 or max(v.y for v in corners)<-162 or min(v.y for v in corners)>44 or min(v.z for v in corners)>2.6:continue
 k=len(vs);vs.extend(o.matrix_world@v.co for v in o.data.vertices)
 for f in o.data.polygons:faces.append(tuple(i+k for i in f.vertices));owners.append(o.name)
bvh=BVHTree.FromPolygons(vs,faces)
def inside(x,y,r):
 return sum((a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0] for a,b in zip(r,r[1:]+r[:1]))%2
outlines=[r for a in db['assets'][:8] for r in a['footprints_m']]
segments=[(a[0],-a[1],b[0],-b[1],road['width_m']/2) for road in db['road_axes'] for a,b in zip(road['points_m'],road['points_m'][1:])]
def roadband(x,z):
 for ax,az,bx,bz,r in segments:
  dx,dz=bx-ax,bz-az;t=min(1,max(0,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
  if math.hypot(x-ax-t*dx,z-az-t*dz)<r:return True
 return False
@lru_cache(None)
def legal(x,z):
 p=(x,-z,.48);pt,n,idx,d=bvh.ray_cast(p,(0,0,-1),1)
 if idx is None:return False
 name=owners[idx]
 if not re.search('铺|街段|广场|石板|跑道基面|标线|桥面|人行道|前场|校内基面|街段|转角齐平',name) or re.search('草|植床|植带|草皮|屋|土|基板',name):return False
 if '校内基面' in name:
  for ring in outlines:
   if inside(x,-z,ring):return False
 for h in (.63,1.36):
  pt,_,_,dist=bvh.find_nearest((x,-z,h))
  if dist is not None and dist<.48:return False
 return True
def search(start,goals):
 near=lambda p:(round(p[0]),round(p[2]))
 a=near(start);ends={near(g):g for g in goals};todo=[(0,0,a)];cost={a:0};prev={}
 while todo:
  _,d,p=heapq.heappop(todo)
  if d!=cost[p]:continue
  if p in ends:
   path=[p]
   while path[-1]!=a:path.append(prev[path[-1]])
   pts=[start]+[[x,1.79,z] for x,z in path[-2:0:-1]]+[ends[p]]
   return pts
  for dx,dz in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,1),(1,-1),(-1,-1)):
   x,z=p[0]+dx,p[1]+dz;t=(x,z)
   if not (-26<=x<=108 and -36<=z<=158) or not legal(x,z) or not legal(p[0]+dx*.5,p[1]+dz*.5):continue
   dd=d+math.hypot(dx,dz)*(1 if roadband(x,z) else 1.6)
   if dd>=cost.get(t,1e8):continue
   prev[t]=p;cost[t]=dd;heapq.heappush(todo,(dd+min(math.dist(t,e) for e in ends),dd,t))
 return None
# A wider collision capsule reaches a narrow fixture on the old teaching-street alignment.
# Stay within the same paved corridor by bending the two traces toward its north edge.
for wi in (1,2):
 pts=walks[wi]['points'];i=next(i for i,p in enumerate(pts) if p[0]==6.19)
 pts[i+1:i+1]=[[4.1,1.79,-3.86],[1.5,1.79,-3.83]]
base=[p for w in walks[:5] for p in w['points']]
extra=None
for point in walks[5]['points']:
 extra=search(point,base)
 if extra:break
print('CONNECTION',len(extra) if extra else 0,flush=True)
# If the west promenade is separated by a planting strip, find a mapped paved viewing stop on the track boundary.
if not extra:
 for z in range(25,65,2):
  for x in range(75,108,2):
   if not legal(x,z):continue
   q=[x,1.79,z];extra=search(q,base)
   if extra:break
  if extra:break
if extra:
 reduced=[extra[0]]
 for i in range(1,len(extra)-1):
  a,b,c=extra[i-1:i+2]
  if abs((b[0]-a[0])*(c[2]-b[2])-(b[2]-a[2])*(c[0]-b[0]))>.00001:reduced.append(b)
 reduced.append(extra[-1]);walks.append(dict(name='操场西南侧公共铺地',points=reduced))
def conv(r):return [[x,-y] for x,y in r]
assets=[dict(id=a['id'],outlines=[conv(r) for r in a['footprints_m']]) for a in db['assets'][:9]+[db['assets'][14]]]
mapping={'校门':walks[4]['points'][0],'宿舍区':walks[0]['points'][0],'元培楼':walks[0]['points'][-1],'教学街':walks[1]['points'][0],'起孟楼':walks[1]['points'][-1],'思危楼':walks[2]['points'][-1],'山峰剧场':walks[4]['points'][-1]}
if extra:mapping['操场']=extra[0]
doc=dict(boundary=conv(db['boundary_m']),extra=[[[50,151],[69,159],[78,156],[72,147],[59,143]],[[277,-45],[302,-45],[311,-220],[288,-220]]],private=[a['outlines'] for a in assets if a['id'] in ['ZHC-006','ZHC-007','ZHC-P15','ZHC-005']],buildings=assets,roads=[conv(r['points_m']) for r in db['road_axes']],walks=walks,stops=mapping,water=[[round((x-1180)*db['calibration']['metres_per_reference_pixel'],4),round((y-555)*db['calibration']['metres_per_reference_pixel'],4)] for x,y in [(-45,-150),(2300,59),(2300,218),(-45,10)]])
(out/'实时/校园路网.json').write_text(json.dumps(doc,ensure_ascii=False,separators=(',',':')))
print('FIELD',extra[0] if extra else None,extra[-1] if extra else None)
