"""Blender 4.3+  blender -b -P build_campus.py [-- --out DIRECTORY]
Rebuild from the adjacent 数据/campus.json. All working coordinates are metres.
"""
import argparse
import json
import math
import random
import sys
from pathlib import Path
import bpy
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt

project=Path(__file__).resolve().parents[1]
args=argparse.ArgumentParser()
args.add_argument('--out',type=Path,default=project)
args=args.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
out=args.out.resolve()
out.mkdir(exist_ok=True,parents=True)
db=json.loads((project/'数据/campus.json').read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.unit_settings.system='METRIC'
sc.unit_settings.scale_length=1
sc.world=bpy.data.worlds.new('漫射天光')
sc.world.use_nodes=True
sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.84,.87,.93,1)
sc.world.node_tree.nodes['Background'].inputs[1].default_value=.40
sc.render.engine='CYCLES'
sc.cycles.samples=12
sc.cycles.use_denoising=True
sc.render.resolution_x=1440
sc.render.resolution_y=900
sc.render.resolution_percentage=100
sc.render.image_settings.file_format='PNG'
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
sc.render.film_transparent=False
collection_names=['00_Reference','01_Masterplan','02_Terrain','03_Yuanpei','04_Siwei','05_Qimeng','06_Juewen','07_Yanpei','08_Mangzhong','09_Guyu','10_Theatre','11_SportsField','12_Roads','13_Water','14_Bridges','15_Landscape','16_Interiors','17_Signage','18_Lighting','19_Cameras','20_Interaction','21_WestResidence','99_Unverified']
cols={}
for n in collection_names:
 c=bpy.data.collections.new(n);sc.collection.children.link(c);cols[n[:2]]=c
def material(n,rgb):
 m=bpy.data.materials.new(n);m.diffuse_color=(*rgb,1);m.use_nodes=True
 b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=(*rgb,1);b.inputs['Roughness'].default_value=.81
 return m
wall=material('暖白 · 墙体',(.82,.79,.72))
edge=material('象牙白 · 构架',(.94,.925,.87))
roof=material('浅石灰 · 屋面',(.71,.705,.65))
glass=material('雾灰 · 玻璃替代色',(.30,.39,.405))
frame=material('窗框 · 雾银',(.66,.70,.69))
base=material('基座切面',(.44,.43,.39))
pave=material('暖灰 · 铺装',(.66,.64,.58))
walk=material('浅色步道',(.80,.79,.735))
lawn=material('草坪 · 灰鼠尾草色',(.51,.58,.46))
leaf=material('模型树 · 浅灰绿',(.62,.68,.56))
bark=material('模型树干',(.49,.49,.42))
water=material('朱雀河 · 水面',(.39,.54,.55))
trackmat=material('跑道 · 石墨灰',(.39,.43,.43))
bg=material('摄影背景',(.76,.755,.72))
C=cols['01']; parent=None; tag='SITE'; offset=Vector((0,0,0))
batches={}
def begin(col,code,origin=(0,0),parent_obj=None):
 global C,tag,offset,parent
 C=cols[col];tag=code;offset=Vector((*origin,0));parent=parent_obj
def geom(name,mat,verts,faces):
 key=(C.name,tag,name,mat.name); item=batches.setdefault(key,[[],[],parent,offset.copy()]);vs,fs=item[:2];i=len(vs)
 vs.extend([tuple(Vector(p)-offset) for p in verts]);fs.extend([tuple(i+j for j in f) for f in faces])
def flush():
 for (coll,code,name,mat),(verts,faces,par,off) in batches.items():
  mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.materials.append(bpy.data.materials[mat]);mesh.update()
  ob=bpy.data.objects.new(code+' · '+name,mesh);bpy.data.collections[coll].objects.link(ob);ob.parent=par;ob['asset_id']=code
  if par is None:ob.location=off
 batches.clear()
def linebeam(n,m,a,b,w,d=None):
 a=Vector(a);b=Vector(b);axis=(b-a).normalized();other=Vector((0,0,1)) if abs(axis.z)<.99 else Vector((0,1,0))
 side=axis.cross(other).normalized()*w*.5; up=axis.cross(side).normalized()*(d or w)*.5
 v=[p+u*side+k*up for p in (a,b) for u,k in ((-1,-1),(1,-1),(1,1),(-1,1))]
 geom(n,m,v,[(3,2,1,0),(4,5,6,7)]+[(j,(j+1)%4,(j+1)%4+4,j+4) for j in range(4)])
def area(r):return sum(p[0]*q[1]-p[1]*q[0] for p,q in zip(r,r[1:]+r[:1]))*.5
def inside(x,y,r):
 flag=False
 for a,b in zip(r,r[1:]+r[:1]):
  if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:flag=not flag
 return flag
def extrude(n,m,ring,z,h,holes=()):
 # Triangulate the plan constraints so courts remain fully open through each level.
 rings=[list(ring)]+[list(v) for v in holes]
 points=[];edges=[]
 for r in rings:
  if len(r)<3:return
  start=len(points);points.extend([Vector(p[:2]) for p in r]);edges.extend([(start+i,start+(i+1)%len(r)) for i in range(len(r))])
 v,_,fs,*_=delaunay_2d_cdt(points,edges,[],0,.00001)
 selected=[]
 for f in fs:
  x=sum(v[i].x for i in f)/len(f);y=sum(v[i].y for i in f)/len(f)
  if inside(x,y,rings[0]) and not any(inside(x,y,r) for r in rings[1:]):selected.append(tuple(f))
 k=len(v);verts=[(p.x,p.y,t) for t in (z,h) for p in v]
 geom(n,m,verts,[tuple(reversed(f)) for f in selected]+[tuple(i+k for i in f) for f in selected])
 for j,r in enumerate(rings):
  if (area(r)>0)!=(j==0):r=r[::-1]
  for a,b in zip(r,r[1:]+r[:1]):geom(n,m,[(*a,z),(*b,z),(*b,h),(*a,h)],[(0,1,2,3)])
def local(p,angle):
 a=math.radians(angle);cs,sn=math.cos(a),math.sin(a)
 def convert(x,y):return (p[0]+cs*x-sn*y,p[1]+sn*x+cs*y)
 return convert
def rect(n,m,F,x1,y1,x2,y2,z,h):
 extrude(n,m,[F(x1,y1),F(x2,y1),F(x2,y2),F(x1,y2)],z,h)
def stick(n,m,F,x1,y1,z1,x2,y2,z2,w,d=None):
 linebeam(n,m,(*F(x1,y1),z1),(*F(x2,y2),z2),w,d)
def grid(n,F,x1,x2,y,z1,z2,step=2.5):
 count=max(1,round((x2-x1)/step))
 for i in range(count+1):
  x=x1+(x2-x1)*i/count;stick(n,frame,F,x,y,z1,x,y,z2,.11)
def rims(r,z,w,h,n='屋面女儿墙',m=edge):
 for a,b in zip(r,r[1:]+r[:1]):linebeam(n,m,(*a,z),(*b,z),w,h)
def facade(r,H,floors,style,hole=False):
 # Run identical construction modules along each traced segment; joints remain editable by category.
 r=list(r)
 if (area(r)>0)==hole:r=r[::-1]
 level=H/floors
 for a,b in zip(r,r[1:]+r[:1]):
  length=math.dist(a,b);F=local(a,math.degrees(math.atan2(b[1]-a[1],b[0]-a[0])))
  for i in range(floors):
   z=.12+i*level
   if style=='training':
    w=1.38 if i else .45
    rect('水平墙带',wall,F,0,-.34,length,.3,z+level-w,z+level-.04)
    if i and length>20:
     reach=length*(.35 if i%2 else .61)
     rect('错位实墙',wall,F,0 if i%2 else reach,-.30,reach if i%2 else length,.2,z+.1,z+level-w)
   elif style=='residence':
    count=max(1,round(length/5.2));bay=length/count
    for j in range(count):
     x=j*bay
     rect('竖向墙垛',wall,F,x,-.22,x+bay*.40,.18,z,z+level)
     if length>16 and j%2==0 and i>0:
      rect('阳台挑板',edge,F,x+bay*.36,-1.05,x+bay,.11,z,z+.17)
      rect('阳台栏板',wall,F,x+bay*.36,-1.06,x+bay,-.9,z+.17,z+.95)
    rect('层间窗槛',wall,F,0,-.17,length,.22,z,z+.62)
   elif style=='teaching':
    rect('带窗窗槛',wall,F,0,-.34,length,.20,z,z+(.36 if not i else .95))
    if length>7:
     for j in range(max(1,round(length/6.4))):
      x=(j+.15)*length/max(1,round(length/6.4));stick('廊柱',edge,F,x,-.32,z,x,-.32,z+level,.44)
   else:
    rect('悬挑楼板',edge,F,0,-.8,length,.1,z,z+.25)
    rect('层间带',wall,F,0,-.26,length,.2,z,z+.58)
   grid('玻璃分格',F,0,length,-.055,z+.18,min(H,z+level-.15),2.4 if style!='residence' else 2.8)
  if style=='teaching' and length>16 and not hole:
   for i in range(1,floors):
    z=.12+i*level
    rect('外廊挑板',wall,F,0,-1.08,length,.10,z,z+.25)
    stick('外廊扶手',frame,F,0,-1.0,z+1.16,length,-1.0,z+1.16,.07)
    for j in range(round(length/2.2)+1):
     x=j*length/round(length/2.2);stick('外廊栏杆',frame,F,x,-1.0,z+.23,x,-1.0,z+1.16,.06)
  if style in ('dining','teaching'):
   stick('屋面薄檐',edge,F,0,-.3,H,length,-.3,H,.95,.24)
def layered(r,holes,H,floors,style):
 extrude('围护与窗带底层',glass,r,.10,H-.18,holes)
 extrude('屋面层',roof,r,H-.18,H,holes)
 for k in range(floors):
  z=.12+k*H/floors
  for q in [r]+holes:rims(q,z+.12,.52,.24,'楼层边梁',edge)
 for i,q in enumerate([r]+holes):
  rims(q,H+.15,.26,.34)
  facade(q,H,floors,style,i>0)
def worldpix(x,y):
 s=db['calibration']['metres_per_reference_pixel'];return ((x-1180)*s,(555-y)*s)
def field(asset):
 F=local(worldpix(1667,590),-15)
 def stadium(radius):
  return [F(radius*math.cos(t),c+radius*math.sin(t)) for c,start in ((43,0),(-43,math.pi)) for t in [start+i*math.pi/64 for i in range(65)]]
 extrude('跑道基面',trackmat,stadium(44),.12,.19);extrude('场心草皮',lawn,stadium(36.4),.19,.22)
 for i in range(7):rims(stadium(36.7+i*1.16),.236,.09,.018,'弧道标线',edge)
 def mark(a,b):stick('球场标线',edge,F,*a,.25,*b,.25,.14,.03)
 for x in (-31,31):mark((x,-49),(x,49))
 for y in (-49,0,49):mark((-31,y),(31,y))
 for s in (-1,1):
  y=s*49; yy=y-s*14
  mark((-17,y),(-17,yy));mark((-17,yy),(17,yy));mark((17,yy),(17,y))
 rims([F(8.8*math.cos(i*math.tau/64),8.8*math.sin(i*math.tau/64)) for i in range(64)],.25,.14,.03,'中圈',edge)
def sports(asset):
 # Long axis follows the two 7# walls on the public plan. Exterior V frames and glass recess are separate.
 r=asset['footprints_m'][0];o=r[0];L=math.dist(r[0],r[3]);D=math.dist(r[0],r[1]);F=local(o,math.degrees(math.atan2(r[3][1]-o[1],r[3][0]-o[0])))
 H=asset['design_height_m']
 rect('内退幕墙',glass,F,1.1,1.8,L-1.1,D-1.8,.12,H-.32)
 for side in (0,D):
  inset=1.75 if side==0 else D-1.75
  grid('通高幕墙竖梃',F,1.2,L-1.2,inset,.18,H-.3,2.35)
  for z in (4.2,8.7,13):stick('幕墙横梃',frame,F,1,inset,z,L-1,inset,z,.18)
  bays=7
  for j in range(bays):
   x=j*L/bays
   stick('V形混凝土柱列',wall,F,x,side,H-.25,x+L/(2*bays),side,.12,.88,1.2)
   stick('V形混凝土柱列',wall,F,x+L/(2*bays),side,.12,x+L/bays,side,H-.25,.88,1.2)
 for x in (0,L-.62):rect('实墙山面',wall,F,x,.12,x+.62,D-.12,.1,H)
 rect('薄檐挑板',edge,F,-1.25,-1.55,L+1.25,D+1.55,H-.34,H)
 rect('上屋面',roof,F,1.2,1.2,L-1.2,D-1.2,H,H+.35)
def theatre(asset):
 F=local(worldpix(1015,1063),-42)
 # P14/P16 scale: 64 reference pixels per five metres in the 1600px derivative.
 # y=0 at the stage wing's south-west face. Section profile taken in local x.
 rect('舞台后部低翼',wall,F,0,0,12.0,30.4,.10,8.09)
 rect('舞台塔',wall,F,12.0,0,26.7,30.4,.10,17.91)
 # Auditorium envelope, with a continuously sampled rising roof section, P15.
 xs=[(26.7+i*(66.2-26.7)/36) for i in range(37)]
 hs=[11.22+6.68*((x-26.7)/39.5)**1.65 for x in xs]
 def shell(y0,y1):
  v=[]
  for x,h in zip(xs,hs):v.extend([(*F(x,y0),.1),(*F(x,y1),.1),(*F(x,y1),h),(*F(x,y0),h)])
  fs=[(0,3,2,1),tuple(range(len(v)-4,len(v)))]
  for j in range(len(xs)-1):
   k=j*4
   fs.extend([(k+i,k+(i+1)%4,k+(i+1)%4+4,k+i+4) for i in (0,1,3)])
   geom('上扬曲面屋盖',roof,[v[k+3],v[k+2],v[k+6],v[k+7]],[(0,1,2,3)])
  geom('观众厅围护',wall,v,fs)
 shell(0,30.4)
 # North-east elevation: deeply recessed doors and one unbroken horizontal slit.
 rect('侧翼幕墙',glass,F,12.0,30.4,60.0,46.8,.12,10.65)
 grid('侧翼窄窗竖框',F,12.15,59.85,46.85,.12,10.4,2.0)
 rect('侧翼下层悬墙',wall,F,12.0,30.4,60.0,47.5,3.05,7.4)
 rect('侧翼窄窗上墙',wall,F,12.0,30.4,60.0,47.5,7.91,11.20)
 rect('侧翼端墙',wall,F,12,30.2,12.5,47.5,.10,11.2)
 rect('前厅首层内退',glass,F,60.0,-3.9,78.5,48.0,.1,3.50)
 grid('前厅门窗分格',F,60.0,78.4,48.03,.12,3.49,1.8)
 rect('前厅主体',wall,F,66.20,-3.9,81.0,48.4,3.5,11.45)
 rect('广场侧悬挑端部',wall,F,60.0,47.5,81,52.1,3.5,11.45)
 rect('前厅侧翼连体',wall,F,60,30.4,66.2,47.55,3.5,11.2)
 rect('前厅背侧基墙',wall,F,78.5,-3.90,81.0,37.5,.10,3.5)
 for i in range(3):rect('入口浅级',pave,F,61,48+i*.32,77.9,48+(i+1)*.32,.091,.105+(3-i)*.032)
def activity(asset):
 # Two distinct pavilions and a narrow elevated connection trace the irregular roof plan.
 px=lambda seq:[worldpix(*p) for p in seq]
 west=px([(755,402),(882,437),(849,516),(750,426)]);east=px([(912,450),(1010,469),(1000,573),(899,563)])
 H=17
 for r,h in ((west,12.1),(east,H)):
  ctr=Vector((sum(p[0] for p in r)/4,sum(p[1] for p in r)/4))
  inner=[tuple(ctr+(Vector(p)-ctr)*.78) for p in r]
  if h>15:
   extrude('首层内收玻璃',glass,inner,.12,4.35)
   for p0,p1 in zip(inner,inner[1:]+inner[:1]):
    length=math.dist(p0,p1);G=local(p0,math.degrees(math.atan2(p1[1]-p0[1],p1[0]-p0[0])));grid('首层门窗',G,0,length,-.055,.12,4.15,1.45)
  else:
   for p0,p1 in zip(r[:1],r[1:2]):
    a0=Vector(p0);v1=Vector(p1)-a0;foot=a0+.55*v1
    for t in (.25,.85):linebeam('落地斜撑',edge,(*foot,.12),(*(a0+t*v1),6.4),.66,.82)
  for p in inner:linebeam('支承柱',edge,(*p,.1),(*p,5.2),.62)
  extrude('下口横板',edge,r,4.15,4.5)
  extrude('架空层上部幕墙',glass,r,5.2,h-.2);extrude('平屋面',roof,r,h-.2,h)
  for a,b in zip(r,r[1:]+r[:1]):
   length=math.dist(a,b);F=local(a,math.degrees(math.atan2(b[1]-a[1],b[0]-a[0])))
   grid('幕墙竖框',F,0,length,-.02,5.2,h,1.8)
   for z in (5.3,(h+5.3)/2,h-.1):stick('框梁',edge,F,0,0,z,length,0,z,.29)
   n=max(2,round(length/5))
   for i in range(n+1):stick('外框柱',wall,F,i*length/n,0,5.2,i*length/n,0,h,.37)
   if h<15:
    for i in range(n):stick('架空翼桁架',edge,F,i*length/n,0,5.3 if i%2 else h-.3,(i+1)*length/n,0,h-.3 if i%2 else 5.3,.43)
 q=px([(870,469),(911,482),(905,508),(858,492)])
 extrude('空中连廊',glass,q,5.18,9.05);rims(q,5.3,.34,.34,'连廊边梁');rims(q,9.05,.32,.32,'连廊边梁')
 for pt in ((959,493),(800,439)):
  G=local(worldpix(*pt),-11);rect('屋面凸起 · 影像估计',wall,G,-2.25,-1.7,2.25,1.7,17 if pt[0]>900 else 12.1,18.65 if pt[0]>900 else 13.7)
 F=local(worldpix(793,472),-18)
 for j in range(28):
  y=-9.8+j*.35;rect('外部宽台阶',pave,F,0,y,12.4,y+.36,.10,.12+(j+1)*.18)
roots={}
def marker(n,coll,p,size=1):
 ob=bpy.data.objects.new(n,None);cols[coll].objects.link(ob);ob.location=p;ob.empty_display_size=size;return ob
for idx,a in enumerate(db['assets']):
 reserve=a['style']=='reserve'
 coll='99' if reserve else ('21' if a['style']=='westwing' else '%02d'%(3+idx))
 ctr=a['origin_m']; root=marker(a['id']+' · '+a['name'],coll,(*ctr,0),2)
 roots[a['id']]=root
 for key in ('id','name','use','form_confidence','design_height_m'):root[key]=a[key]
 root['source_ids']=' '.join(a['evidence']);root['unresolved']=a['unresolved']
 begin(coll,a['id'],ctr,root)
 style=a['style'];r=a['footprints_m'][0];h=a['design_height_m']
 if style in ('residence','training','dining','teaching'):
  layered(r,a['courtyards_m'],h,a['design_storeys'],style)
  if style=='dining':
   # Photographed external truss bay adjoining the glass dining floors, V1-049.
   F=local(worldpix(962,849),-43)
   # Linear rooflight and a row of raised plant housings are visible at W12 02:04.
   G=local(worldpix(810,819),-43);rect('带形屋顶采光带',glass,G,2,1,43,3.5,h+.02,h+.55)
   for t in range(10):stick('采光带分格',edge,G,3+t*4,1,h+.61,3+t*4,3.5,h+.61,.13)
   for t in range(5):rect('屋面矮设备体 · 近似',wall,G,5+t*9,5.3,7+t*9,7.2,h,h+1.1)
   L=math.dist(worldpix(962,849),worldpix(1047,937))
   for y in (0,1.1):
    for j in range(3):stick('玻璃外廊斜撑',frame,F,j*L/3,y,4.5 if j%2==0 else 13,(j+1)*L/3,y,13 if j%2==0 else 4.5,.42)
 elif style=='westwing':
  layered(r,[],h,6,'residence')
 elif style=='theatre':theatre(a)
 elif style=='sports':sports(a)
 elif style=='activity':activity(a)
 elif style=='track':field(a)
 else:extrude('规划轮廓 · 现状待核',base,r,.09,.32)
 if a.get('entry_candidate_m'):
  pin=marker(a['name']+' · 入口候选','20',(*a['entry_candidate_m'],.2),.8)
  pin['asset_id']=a['id'];pin['confidence']='C';pin['enabled_for_navigation']=False
cols['99'].hide_render=True
cols['99'].hide_viewport=True
begin('02','LAND')
extrude('地块断面',base,db['boundary_m'],-2.9,.025)
extrude('校内基面',pave,db['boundary_m'],.026,.09)
def sitepoly(n,m,points,z,h):extrude(n,m,[worldpix(*p) for p in points],z,h)
begin('13','WATER-01')
sitepoly('朱雀河 · 水面',water,[(-45,-150),(2300,59),(2300,218),(-45,10)],-2.88,-.96)
begin('02','BANKS')
sitepoly('南岸绿带',lawn,[(-45,10),(2300,218),(2300,251),(-45,39)],-2.9,-.15)
sitepoly('北岸绿带',lawn,[(-45,-180),(2300,28),(2300,59),(-45,-150)],-2.9,-.18)
begin('14','BR-01')
F=local(worldpix(2219,320),84.8)
rect('碧庭路跨河桥面 · 概略',pave,F,25,-6,84,6,1.1,1.7)
for y in (-6,6):
 stick('桥面侧缘',edge,F,25,y,2.1,84,y,2.1,.26,.7)
 for x in (26,83):rect('支承示意',base,F,x-1.4,y*.50-1,x+1.4,y*.50+1,-2.85,1.1)
for x0,x1,z0,z1 in [(-6,25,.075,1.7),(84,115,1.7,.075)]:
 verts=[(*F(x0,-6),z0),(*F(x1,-6),z1),(*F(x1,6),z1),(*F(x0,6),z0)]
 geom('桥头坡接示意',pave,verts,[(0,1,2,3)])
begin('12','WALK')
for way in db['road_axes']:
 p=way['points_m']
 # Centre lines are independent of the unioned paving surfaces.
 scurve=bpy.data.curves.new(way['name'],'CURVE');scurve.dimensions='3D';sp=scurve.splines.new('POLY');sp.points.add(len(p)-1)
 for pt,point in zip(sp.points,p):pt.co=(*point,.14,1)
 ob=bpy.data.objects.new(way['id']+' · '+way['name'],scurve);cols['20'].objects.link(ob);ob['status']='C · 推断轴线，待量测';ob['width_m']=way['width_m']
begin('02','STREET')
# A connected street level at the public entrance prevents the eye-height camera from looking over the plinth edge.
sitepoly('层海路街段',pave,[(1270,1304),(1415,1095),(1480,1020),(1600,956),(1739,920),(1930,894),(2220,905),(2225,987),(1950,969),(1771,994),(1642,1030),(1523,1092),(1471,1155),(1345,1340)],-2.9,.083)
sitepoly('东滩大道外缘',pave,[(70,211),(1270,1304),(1345,1340),(1293,1391),(12,226)],-2.9,.083)
sitepoly('碧庭路沿线街段',pave,[(2195,343),(2240,346),(2199,977),(2155,970)],-2.90,.077)
begin('01','PUBLIC')
for k,group in db['paving_surfaces'].items():
 for p in group:extrude('步行铺装 / '+k,walk,p['outer'],.091,.18 if k=='lawn_paths' else .13,p['holes'])
# Small campus name wall, identifiable in official photograph W04. Lettering added as a replaceable object.
F=local(worldpix(1440,1087),55)
rect('主入口校名墙',wall,F,-7,0,7,.45,.12,2.45)
font_path=Path('/System/Library/Fonts/STHeiti Light.ttc')
if font_path.exists():
 cu=bpy.data.curves.new('中文校名','FONT');cu.body='上海中华职业技术学院';cu.size=.82;cu.align_x='CENTER';cu.align_y='CENTER'
 try:cu.font=bpy.data.fonts.load(str(font_path))
 except RuntimeError:pass
 cu.materials.append(base);obj=bpy.data.objects.new('主入口 · 中文校名',cu);cols['17'].objects.link(obj)
 obj.location=(*F(0,-.02),1.42);obj.rotation_euler=(math.pi/2,0,math.radians(55))
begin('15','GREEN')
def patch(n,pts):
 sitepoly(n,lawn,pts,.092,.145)
patch('滨河草地 · 2025开放日航拍',[(685,126),(1239,175),(1214,374),(1154,457),(1066,427),(897,374),(786,318),(614,275)])
patch('主入口草坪',[(1226,910),(1270,859),(1392,968),(1382,982),(1349,993)])
patch('院间绿地',[(897,622),(968,609),(961,747),(927,724)])
patch('谷雨楼庭院',[(734,630),(770,580),(800,598),(814,728),(785,747),(726,700)])
for a in db['assets']:
 for hole in a['courtyards_m']:extrude('庭院地被',lawn,hole,.092,.15)
# Show lawns over unresolved planning parcels only as undifferentiated terrain.
for a in db['assets']:
 if a['style']=='reserve':
  for r in a['footprints_m']:extrude('待核地块底板',pave,r,.09,.107)
random.seed(61)
def tree(x,y,h,ground=.12):
 pos=Vector((x,y,ground))
 linebeam('树干',bark,pos,pos+Vector((0,0,h*.66)),.19,.20)
 for j in range(4):
  theta=j*math.tau/3+.34;rad=h*.15 if j<3 else 0
  mid=pos+Vector((math.cos(theta)*rad,math.sin(theta)*rad,h*(.63 if j<3 else .82)))
  radius=h*(.23 if j<3 else .21)
  if j<3:linebeam('树枝',bark,pos+Vector((0,0,h*.40)),mid,.105)
  v=[];fs=[];sides=9;bands=6
  for k in range(bands+1):
   phi=-math.pi/2+k*math.pi/bands
   for i in range(sides):
    ang=(i+(k%2)*.4)*math.tau/sides;rr=radius*(1+random.uniform(-.12,.12))
    v.append(mid+Vector((rr*math.cos(ang)*math.cos(phi),rr*math.sin(ang)*math.cos(phi),rr*math.sin(phi)*1.27)))
  for k in range(bands):
   for i in range(sides):fs.append((k*sides+i,k*sides+(i+1)%sides,(k+1)*sides+(i+1)%sides,(k+1)*sides+i))
  geom('植栽冠幅 · 示意',leaf,v,fs)
for x in range(75,2141,39):
 y=41+.087*(x-80);tree(*worldpix(x,y-5),random.uniform(4,6.8),-.15)
for x in range(55,2170,66):
 tree(*worldpix(x,-155+.088*(x-80)),random.uniform(4.5,7),-.18)
for a,b,count in [((105,258),(1240,1270),27),((1034,580),(1345,613),0),((1041,536),(1207,545),5),((1219,909),(1361,1031),6),((1000,810),(1132,932),5),((807,372),(959,419),5),((760,584),(807,691),3),((1107,260),(1180,272),4),((1463,907),(1539,917),3)]:
 for i in range(count):
  t=(i+.5)/count;tree(*worldpix(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t),random.uniform(4,6.1))
begin('02','STUDIO')
rect('摄影台',bg,local((0,0),0),-4000,-4000,4000,4000,-3.03,-2.95)
flush()
light=bpy.data.lights.new('午后柔光','SUN');light.energy=2.65;light.angle=math.radians(15)
sun=bpy.data.objects.new('日照',light);cols['18'].objects.link(sun);sun.rotation_euler=(math.radians(32),math.radians(-24),math.radians(-28))
def camera(n,pos,look,ortho=None,lens=38):
 data=bpy.data.cameras.new(n);o=bpy.data.objects.new(n,data);cols['19'].objects.link(o);o.location=pos
 o.rotation_euler=(Vector(look)-Vector(pos)).to_track_quat('-Z','Y').to_euler();data.clip_end=5000;data.lens=lens
 if ortho:data.type='ORTHO';data.ortho_scale=ortho
 return o
def wp(x,y,z):return (*worldpix(x,y),z)
cams={}
cams['01_总平面']=camera('01 · 正北总平面',(-8,8,750),(-8,8,0),800)
cams['01_总平面'].rotation_euler=(0,0,0)
cams['02_校园鸟瞰']=camera('02 · 东南鸟瞰',(353,-460,575),(-5,42,0),813)
cams['03_反向鸟瞰']=camera('03 · 河侧鸟瞰',(-356,463,546),(-7,30,0),824)
cams['04_主入口']=camera('04 · 层海路入口',wp(1505,1099,1.76),wp(1245,950,7.7),lens=27)
cams['05_校园步道']=camera('05 · 活动中心前街',wp(1181,449,1.68),wp(907,516,6.5),lens=29)
cams['06_朱雀河']=camera('06 · 沿河与庭院',wp(1910,-472,91),wp(1020,343,1),lens=38)
for i,a in enumerate([v for v in db['assets'] if v['style']!='reserve'],1):
 x,y=a['origin_m'];r=a['footprints_m'][0]
 span=max(max(p[0] for p in r)-min(p[0] for p in r),max(p[1] for p in r)-min(p[1] for p in r))
 direction=(.60,-.84,.62)
 if a['style'] in ('theatre','dining'):direction=(.77,.67,.54)
 if a['style']=='theatre':direction=(1.05,.13,.48)
 if a['style']=='sports':direction=(-.44,-1,.42)
 if a['style']=='activity':direction=(.56,-1,.48)
 cam=camera(a['id']+' · '+a['name'],(x+direction[0]*span*2,y+direction[1]*span*2,direction[2]*span*2+6),(x,y,a['design_height_m']*.38),span*1.45)
 cams[a['id']+'_'+a['name']]=cam
# Render a 20-second unbroken aerial arc. Radius and altitude clear every building.
tour=camera('巡游 · 缓弧', (0,0,100),(0,0,0),815);sc.frame_start=1;sc.frame_end=480;sc.render.fps=24
for f in list(range(1,480,24))+[480]:
 t=(f-1)/479;t=t*t*(3-2*t);angle=math.radians(-65+43*t)
 tour.location=(math.cos(angle)*550,30+math.sin(angle)*550,400+62*t)
 tour.rotation_euler=(Vector((-5,32,1))-tour.location).to_track_quat('-Z','Y').to_euler()
 tour.keyframe_insert(data_path='location',frame=f);tour.keyframe_insert(data_path='rotation_euler',frame=f)
sc.frame_set(1);sc.camera=cams['02_校园鸟瞰']
for area_ui in bpy.context.screen.areas:
 if area_ui.type=='VIEW_3D':
  sp=area_ui.spaces.active;sp.clip_end=5000;sp.region_3d.view_perspective='CAMERA';sp.overlay.show_overlays=False;sp.shading.color_type='MATERIAL'
sc['coordinate_system']='东 X / 北 Y / 高 Z，1 BU = 1 m；水平位置按规划用地标定'
sc['phase']='01 · 建筑白模 / C级配准；99 为未核实规划'
# Pack the small set of resources required by the actual scene.
# Store the campus name as geometry, so the master has no platform-specific font dependency.
for label in [o for o in sc.objects if o.type=='FONT']:
 label['display_text']=label.data.body
 deps=bpy.context.evaluated_depsgraph_get()
 mesh=bpy.data.meshes.new_from_object(label.evaluated_get(deps),depsgraph=deps)
 obj=bpy.data.objects.new(label.name+' · 字形',mesh);cols['17'].objects.link(obj);obj.matrix_world=label.matrix_world.copy();obj['display_text']=label.data.body
 bpy.data.objects.remove(label,do_unlink=True)
for cu in list(bpy.data.curves):
 if cu.users==0:bpy.data.curves.remove(cu)
for font in list(bpy.data.fonts):
 if font.filepath and font.filepath!='<builtin>':bpy.data.fonts.remove(font,do_unlink=True)
bpy.ops.file.pack_all()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Zhonghua_Campus_Phase01.blend'),compress=True)
(out/'数据').mkdir(exist_ok=True)
(out/'数据/镜头.json').write_text(json.dumps({k:{'object':o.name,'position_m':list(o.location),'rotation_rad':list(o.rotation_euler),'type':o.data.type,'ortho_scale':o.data.ortho_scale,'lens_mm':o.data.lens} for k,o in cams.items()},ensure_ascii=False,indent=2))
# Save a clean stand-alone theatrical project. Rebase to the building origin and preserve the studio setup.
tc=cams['ZHC-008_山峰剧场'];sc.camera=tc;cx,cy=db['assets'][7]['origin_m']
for ob in list(bpy.data.objects):
 if ob in (tc,sun) or ob.parent==roots['ZHC-008'] or ob.get('asset_id')=='STUDIO' or ob==roots['ZHC-008']:continue
 bpy.data.objects.remove(ob,do_unlink=True)
roots['ZHC-008'].location.x-=cx;roots['ZHC-008'].location.y-=cy;tc.location.x-=cx;tc.location.y-=cy
studio=next(o for o in sc.objects if o.get('asset_id')=='STUDIO');studio.location.z=3.04
for c in list(bpy.data.collections):
 if len(c.objects)==0 and not c.children:bpy.data.collections.remove(c)
sc['coordinate_system']='剧场单体局部坐标；米；朝向同总图'
bpy.ops.wm.save_as_mainfile(filepath=str(out/'山峰剧场.blend'),compress=True)
