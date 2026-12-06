from pathlib import Path
import bpy,math,struct,random,json,os
from mathutils import Vector
from mathutils.bvhtree import BVHTree
D=Path(__file__).resolve().parents[1];sc=bpy.context.scene;vs=[];fs=[];keep=[]
for o in sc.objects:
 if o.type!='MESH' or o.hide_render or not o.visible_get() or not o.data.polygons:continue
 n=o.name;bb=[o.matrix_world@Vector(v) for v in o.bound_box]
 if min(v.z for v in bb)>1 or max(v.z for v in bb)<.079 or max(v.x for v in bb)<-158 or min(v.x for v in bb)>105 or max(v.y for v in bb)<-185 or min(v.y for v in bb)>130:continue
 if any(q in n for q in ['乔木','树干','树皮','树冠','小枝','草簇','草叶','植株','草丛','树枝','花穗','树撑','湖滨草']) or len(o.data.polygons)>16000:continue
 offset=len(vs);vs.extend(o.matrix_world@v.co for v in o.data.vertices);grass=any(m and m.name=='P2 草坪' for m in o.data.materials)
 for p in o.data.polygons:fs.append([offset+i for i in p.vertices]);keep.append(grass)
tree=BVHTree.FromPolygons(vs,fs)
def good(x,y):
 co,n,j,_=tree.ray_cast((x,y,1),(0,0,-1),1.35)
 return j is not None and keep[j] and n.z>.75
protos={i:[(v.co.x,v.co.y) for v in bpy.data.objects['草叶母本 '+str(i)].data.vertices] for i in range(3)}
risks=[];roots=0;near=0;tested=0
for i,(x,z,ny,rot,sz,k) in enumerate(struct.iter_unpack('<6f',(D/'实时/草坪点位.bin').read_bytes())):
 y=-ny;roots+=not good(x,y)
 if all(good(x+.256*math.cos(a*math.tau/12),y+.256*math.sin(a*math.tau/12)) for a in range(12)):continue
 near+=1;co,si=math.cos(-rot)*sz,math.sin(-rot)*sz
 for dx,dy in protos[int(k)]:
  tested+=1
  if not good(x+dx*co-dy*si,y+dx*si+dy*co):
   risks.append(i);break
out=dict(rootMisses=roots,nearEdgeClumps=near,projectedVerticesExamined=tested,riskClumps=risks)
(D/'核验/草叶边界实面检查.json').write_text(json.dumps(out));print('GRASS',roots,near,tested,len(risks))
