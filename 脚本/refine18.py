"""Blender 4.3: open Phase17.blend, then pass baseline site, delta folder, pass (1–3).
All dimensions are estimates in the existing campus metric coordinate system.
"""
import bpy
import bmesh
import json
import math
import random
import sys
from collections import defaultdict
from pathlib import Path
from mathutils import Matrix, Vector

root = Path(__file__).resolve().parents[1]
baseline, output, iteration = sys.argv[sys.argv.index('--')+1:]
baseline, output, iteration = Path(baseline), Path(output), int(iteration)
output.mkdir(exist_ok=True, parents=True)
assert Path(bpy.data.filepath).stem == 'Zhonghua_Campus_Phase17'
scene = bpy.context.scene
bpy.context.preferences.filepaths.save_version = 0
packs, removed = defaultdict(list), defaultdict(list)
palette, groups = {}, {}
ids = {'Yuanpei':'ZHC-001','Yanpei':'ZHC-005'}
master = {}
for label, code in ids.items():
    c = bpy.data.collections.new(label+' · Phase18')
    scene.collection.children.link(c)
    c['buildingId'] = code
    master[label] = c

def collection(name):
    if name not in groups:
        c = bpy.data.collections.new(name)
        master[name.split('_')[0]].children.link(c)
        groups[name] = c
    return groups[name]

def mat(name, color, rough, metal=0):
    m = bpy.data.materials.new('18 '+name)
    rgb = [int(color[k:k+2],16)/255 for k in (0,2,4)]
    m.diffuse_color = tuple(v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4 for v in rgb)+(1,)
    m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF')
    for k,val in [('Base Color',m.diffuse_color),('Roughness',rough),('Metallic',metal)]:
        bs.inputs[k].default_value=val
    palette[m.name]=[color,rough,metal]
    return m

sand=mat('元培暖砂骨料','AC987E',.85)
cream=mat('元培柱廊梁底','C5B396',.78)
alu=mat('元培窗梃氧化铝','B9BFBE',.36,.62)
bronze=mat('元培门框浅金','B5A875',.41,.48)
stone=mat('元培细磨水磨石','B6B4A8',.59)
wood=mat('元培层压浅木','DDC6A8',.55)
ivory=mat('元培米白椅框','E0DACB',.44,.24)
iron=mat('元培座席钢脚','545956',.42,.45)
chalk=mat('投写白板','E2E4E0',.56)
screen=mat('教学显示器息屏','293940',.26,.13)
concrete=mat('炎培浅灰矿物面','C6C7C2',.78)
white=mat('炎培悬墙灰白','D6D6D0',.78)
floor=mat('炎培灰色磨石','AAA9A4',.52)
oak=mat('炎培木梯饰面','B48A5A',.54)
dark=mat('炎培石墨收口','4F5553',.46,.48)
silver=mat('炎培铝合金','ADB4B4',.36,.61)
fabric=mat('炎培炭灰软垫','4A4C4D',.93)
yellow=mat('炎培座架芥黄','D4AE52',.56,.19)
light=mat('乳白线形灯罩','F3EADB',.38)
bs=light.node_tree.nodes.get('Principled BSDF')
bs.inputs['Emission Color'].default_value=(1,.90,.74,1)
bs.inputs['Emission Strength'].default_value=1.35
glass=bpy.data.objects['ZHC-001 | 两层连桥带窗 · 玻璃'].data.materials[0]
yg=bpy.data.objects['ZHC-005 | 独立中空玻璃外片'].data.materials[0]

def frame(origin,direction):
    d=Vector(direction).normalized()
    return Matrix(((d.x,-d.y,0,origin[0]),(d.y,d.x,0,origin[1]),(0,0,1,0),(0,0,0,1)))
I=Matrix.Identity(4)
class Batch:
    def __init__(self, group, label, basis, pkg='teaching'):
        self.group,self.label,self.basis,self.pkg=group,label,basis,pkg
        if iteration>=3 and self.pkg=='teaching' and group in ('Yanpei_Furniture','Yuanpei_Furniture','Yanpei_Lighting'):
            self.pkg='interior-'+ids[group.split('_')[0]]
        self.data=defaultdict(lambda:([],[]))
    def prism(self,m,lo,hi):
        vs,fs=self.data[m]; i=len(vs); n=len(lo)
        vs.extend(lo);vs.extend(hi)
        fs.extend([tuple(range(i+n-1,i-1,-1)),tuple(range(i+n,i+2*n))])
        fs.extend((i+j,i+(j+1)%n,i+n+(j+1)%n,i+n+j) for j in range(n))
    def box(self,m,x,y,z,X,Y,Z):
        if min(X-x,Y-y,Z-z)<=0:raise ValueError((self.label,x,y,z,X,Y,Z))
        q=((x,y),(X,y),(X,Y),(x,Y))
        self.prism(m,[(a,b,z) for a,b in q],[(a,b,Z) for a,b in q])
    def rod(self,m,a,b,r,n=12):
        a,b=Vector(a),Vector(b); axis=(b-a).normalized()
        u=axis.cross(Vector((1,0,0) if abs(axis.x)<.8 else (0,1,0))).normalized()
        v=axis.cross(u)
        ring=[r*(math.cos(j*math.tau/n)*u+math.sin(j*math.tau/n)*v) for j in range(n)]
        self.prism(m,[a+p for p in ring],[b+p for p in ring])
    def slope(self,m,x,X,y,Y,z,Z,h):
        lo=[(x,y,z),(X,y,Z),(X,Y,Z),(x,Y,z)]
        self.prism(m,lo,[(a,b,c+h) for a,b,c in lo])
    def finish(self,bevel=0,collision=True):
        for material,(vs,fs) in self.data.items():
            name=ids[self.group.split('_')[0]]+' | '+self.label+' '+material.name
            me=bpy.data.meshes.new(name);me.from_pydata(vs,[],fs);me.update();me.materials.append(material)
            ob=bpy.data.objects.new(name,me);collection(self.group).objects.link(ob);ob.matrix_world=self.basis
            ob['buildingId']=ids[self.group.split('_')[0]];ob['walkCollision']=collision
            if bevel and iteration>=2:
                mod=ob.modifiers.new('制作倒角','BEVEL');mod.width=bevel;mod.segments=2
                mod=ob.modifiers.new('大面法线','WEIGHTED_NORMAL')
            packs[self.pkg].append(ob)

def drop(o,pkg):
    removed[pkg].append(o.name);bpy.data.objects.remove(o,do_unlink=True)

def trim(o,pkg,test):
    # Baseline surfaces are loose parametric solids. Remove complete solids, never clip a face.
    bm=bmesh.new();bm.from_mesh(o.data);unseen=set(bm.verts);dead=[]
    while unseen:
        seed=unseen.pop();part=[seed]
        for vert in part:
            for edge in vert.link_edges:
                other=edge.other_vert(vert)
                if other in unseen:unseen.remove(other);part.append(other)
        center=o.matrix_world@(sum((v.co for v in part),Vector())/len(part))
        if test(center):dead.extend(part)
    if dead:
        if len(dead)==len(bm.verts):bm.free();drop(o,pkg);return
        bmesh.ops.delete(bm,geom=dead,context='VERTS');bm.to_mesh(o.data);o.data.update()
        removed[pkg].append(o.name);packs[pkg].append(o)
    bm.free()

# Lawn elevation: x follows the bridge from the northern wing, positive y enters it.
bridge=frame((23.55,93.05),(-3.34,-36.85))
for suffix in ('玻璃','横档','竖梃'):
    o=bpy.data.objects['ZHC-001 | 两层连桥带窗 · '+suffix]
    trim(o,'teaching',lambda p:(bridge.inverted()@p).y<1)
g=Batch('Yuanpei_DormSide','草坪侧连桥带窗',bridge)
length=37.0
for bottom,top in [(4.87,8.64),(9.27,13.03)]:
    for i in range(11):
        a,b=i*length/11,(i+1)*length/11
        for low,high in [(bottom,bottom+.87),(bottom+.92,top-.52),(top-.47,top)]:
            g.box(glass,a+.035,.065,low,b-.035,.084,high)
        for z in (bottom+.87,top-.52):
            g.box(alu,a,.018,z,b,.121,z+.05)
        g.box(alu,a,-.008,bottom,a+.064,.128,top)
        if iteration>=2:
            g.box(iron,a+.064,.053,bottom,a+.076,.067,top)
    g.box(alu,length-.06,-.008,bottom,length,.128,top)
g.finish(.003)
g=Batch('Yuanpei_Roof','连桥屋面斜采光顶',bridge)
for i in range(6):
    y=1.2+i*.78
    g.slope(glass,6.3,10.4,y+.035,y+.735,13.60,14.64,.027)
    g.slope(alu,6.26,10.44,y,y+.045,13.57,14.61,.10)
for x in (6.3,7.67,9.04,10.40):
    z=13.60+(x-6.3)*1.04/4.1
    g.box(alu,x-.024,1.2,z-.015,x+.024,5.89,z+.065)
    if x>6.4:g.box(alu,x-.035,5.81,13.50,x+.035,5.88,z)
g.finish(.004)
g=Batch('Yuanpei_Structure','柱廊柱帽与密肋梁底',bridge)
for x in (0,9.3,18.5,27.8,36.8):
    for y in (.4,15.25):
        g.box(cream,x-.48,y-.48,4.03,x+.48,y+.48,4.37)
    g.box(cream,x-.21,.0,3.98,x+.21,15.7,4.22)
g.finish(.012)
# Rebuild the ground-floor teaching room within two consecutive baseline bays.
data=json.loads((baseline/'室内分区.json').read_text())
rooms=data['volumes']['ZHC-001']; a,b,_,d,z,h=rooms[19]
room=frame(a,(b[0]-a[0],b[1]-a[1]));rinv=room.inverted()
def in_room(p):
    v=rinv@p
    return -.01<v.x<16.59 and -.03<v.y<6.05 and v.z<4.46
interior='interior-ZHC-001'
for ob in list(bpy.data.collections['元培楼 · 室内'].objects):
    if ob.type=='MESH' and ob.name.startswith('ZHC-001 |'):
        trim(ob,interior,in_room)
    elif ob.type in ('MESH','LIGHT') and in_room(ob.matrix_world.translation):
        bpy.data.objects.remove(ob,do_unlink=True)
rows=json.loads((baseline/'ZHC-001-furniture.json').read_text())
rows=[r for r in rows if not in_room(Vector((r[1],-r[3],r[2])))]
(root/'实时/ZHC-001-furniture.json').write_text(json.dumps(rows,ensure_ascii=False,indent=1))
data['volumes']['ZHC-001']=[r for j,r in enumerate(rooms) if j not in (19,20)]
data['lights']=[l for l in data['lights'] if l['building']!='ZHC-001' or not in_room(Vector((l['pos'][0],-l['pos'][2],l['pos'][1])))]
g=Batch('Yuanpei_Interior','阶梯教室楼板踏步',room,interior)
g.box(stone,0,0,.306,16.58,6,.327)
for i in range(7):
    x=3.85+i*1.63;top=.327+(i+1)*.142
    g.box(stone,x,0,.327,x+1.63,6,top)
    if i==6:g.box(stone,x+1.63,0,.327,16.58,6,top)
g.finish(.004)
g=Batch('Yuanpei_Interior','阶梯教室隔墙与讲台',room,interior)
g.box(cream,.03,0,.33,.20,6,4.44)
g.box(cream,0,0,4.39,16.58,6,4.44)
g.box(cream,1.37,5.91,.327,16.55,6,1.96)
for j in range(12):
    x=j*1.38
    g.box(bronze,x,5.86,.33 if j==0 else 1.94,x+.054,5.99,4.39)
    g.box(glass,x+.054,5.921,2.55 if j==0 else 1.96,x+1.38,5.94,4.38)
g.box(bronze,0,5.86,2.49,16.56,5.99,2.55)
g.box(chalk,.2,2.35,1.32,.27,3.88,2.43)
for y in (.75,3.9):
    g.box(iron,.2,y,1.28,.29,y+1.58,2.45)
    g.box(screen,.29,y+.018,1.31,.30,y+1.562,2.42)
g.box(wood,.6,.57,.327,1.42,1.48,1.27)
g.finish(.005)
g=Batch('Yuanpei_Furniture','阶梯教室固定排桌',room,interior)
for i in range(7):
    x=3.85+i*1.63;z=.327+(i+1)*.142
    g.box(wood,x+.09,.66,z+.74,x+.51,4.89,z+.774)
    g.box(wood,x+.13,.70,z+.49,x+.17,4.84,z+.74)
    for y in (.82,2.72,4.72):
        g.box(iron,x+.215,y,z,x+.29,y+.055,z+.74)
    for j in range(6):
        y=.94+j*.70
        g.box(wood,x+.69,y-.20,z+.44,x+1.08,y+.20,z+.474)
        g.slope(wood,x+1.015,x+1.09,y-.20,y+.20,z+.47,z+.79,.032)
        for side in (-.19,.19):
            g.rod(ivory,(x+.69,y+side,z+.012),(x+.77,y+side,z+.45),.015)
            g.rod(ivory,(x+1.12,y+side,z+.012),(x+1.02,y+side,z+.62),.015)
g.finish(.006)
# Courtyard opening in the inherited envelope. Coordinates below are aligned with its north side.
hole=[(-20.27,-18.58),(15.2,-22.53),(8.73,-59.41),(-3.66,-74.9),(-27.31,-56.31)]
court=frame(hole[0],(hole[1][0]-hole[0][0],hole[1][1]-hole[0][1]))
poly=[tuple((court.inverted()@Vector((*p,0)))[:2]) for p in hole][::-1]
def clipped(p,axis,edge,sign):
    result=[]
    for a,b in zip(p,p[1:]+p[:1]):
        da=(a[axis]-edge)*sign; db=(b[axis]-edge)*sign
        if da>=0:result.append(a)
        if da*db<0:
            t=da/(da-db);result.append(tuple(a[k]+t*(b[k]-a[k]) for k in range(2)))
    return result
def slab(g,material,z,t,voids):
    xs=sorted({-15,48,*[x for r in voids for x in (r[0],r[2])]})
    ys=sorted({-75,2,*[y for r in voids for y in (r[1],r[3])]})
    for a,b in zip(xs,xs[1:]):
        for c,d in zip(ys,ys[1:]):
            if any(x<(a+b)/2<X and y<(c+d)/2<Y for x,y,X,Y in voids):continue
            q=poly
            for axis,edge,sign in [(0,a,1),(0,b,-1),(1,c,1),(1,d,-1)]:q=clipped(q,axis,edge,sign)
            if len(q)>2:g.prism(material,[(x,y,z-t) for x,y in q],[(x,y,z) for x,y in q])
for n in ['中庭公共廊板','栏杆扶手','栏杆立柱','栏杆横档']:
    drop(bpy.data.objects['ZHC-005 | '+n],'teaching')
# Rectangular wells and landings follow the visible through-floor relationships.
well=(3,-35,28,-7)
heights=(.315,4.76,9.22,13.67,17.95)
g=Batch('Yanpei_Courtyard','中庭公共地坪',court);slab(g,floor,heights[0],.18,[]);g.finish()
g=Batch('Yanpei_Structure','中庭回廊楼板',court)
for h in heights[1:-1]:slab(g,white,h,.62,[well])
g.finish()
roof_wells=[(3,-34,14,-8),(16,-34,28,-8)]
g=Batch('Yanpei_Roof','中庭矩形顶光井',court)
slab(g,white,heights[-1],.92,roof_wells)
for x,y,X,Y in roof_wells:
    for i in range(8):
        a=y+(Y-y)*i/8;b=y+(Y-y)*(i+1)/8
        for j in range(3):
            c=x+(X-x)*j/3;d=x+(X-x)*(j+1)/3
            g.box(yg,c+.028,a+.032,17.99,d-.028,b-.032,18.014)
        g.box(silver,x,a-.026,17.88,X,a+.026,18.03)
    for j in range(4):
        c=x+(X-x)*j/3
        g.box(silver,c-.036,y,17.86,c+.036,Y,18.04)
g.finish(.003)
g=Batch('Yanpei_FeatureColumns','中庭清水圆柱',court)
for x in (1.3,15.0,29.4):
    for y in (-5.7,-22,-36.5):
        # Intermediate posts only where a slab or the top web actually receives them.
        g.rod(concrete,(x,y,.315),(x,y,17.19 if x==15 or y!=-22 else 17.12),.34,40)
g.finish(.006)
# Open landing at each end. Two legs meet on a corner platform inside the atrium.
g=Batch('Yanpei_Courtyard','折转木梯踏步与平台',court)
sides=Batch('Yanpei_Courtyard','楼梯整板木侧墙',court)
w=2.42
for i,(z,h) in enumerate(zip(heights[:3],heights[1:4])):
    y=-18.0 if i%2==0 else -30.0
    mid=(z+h)/2; run=5.42
    # Start on west gallery. A broad half landing turns the flight north/south to the other gallery.
    if i%2==0:x0=3.;sgn=1;yp=-7.;ds=1
    else:x0=3.;sgn=1;yp=-35.;ds=-1
    turn=3+run; y=yp-ds*(run+w/2)
    for k in range(14):
        l=x0+k*run/14;u=l+run/14;base=z+(mid-z)*k/14
        g.box(oak,l,y-w/2,base-.16,u,y+w/2,base+(mid-z)/14)
    for sy in (y-w/2,y+w/2-.09):
        sides.slope(oak,x0,turn,sy,sy+.09,z-.20,mid-.20,1.22)
    sides.slope(oak,x0,turn,y-w/2,y+w/2,z-.24,mid-.24,.09)
    g.box(oak,turn,y-w/2,mid-.23,turn+w,y+w/2,mid)
    sides.box(oak,turn+w-.09,y-w/2,mid-.23,turn+w,y+w/2,mid+1.02)
    far=y-ds*w/2
    sides.box(oak,turn,min(far,far+.09*ds),mid-.23,turn+w,max(far,far+.09*ds),mid+1.02)
    start=y+ds*w/2
    for k in range(14):
        p=start+ds*run*k/14;q=start+ds*run*(k+1)/14;v=mid+(h-mid)*k/14
        g.box(oak,turn,min(p,q),v-.16,turn+w,max(p,q),v+(h-mid)/14)
    for x in (turn,turn+w-.09):
        q=[(x,min(start,yp)),(x+.09,min(start,yp)),(x+.09,max(start,yp)),(x,max(start,yp))]
        bot=[(a,b,mid-.20+(h-mid)*(b-start)/(yp-start)) for a,b in q]
        sides.prism(oak,bot,[(a,b,c+1.22) for a,b,c in bot])
    q=[(turn,min(start,yp)),(turn+w,min(start,yp)),(turn+w,max(start,yp)),(turn,max(start,yp))]
    bot=[(a,b,mid-.24+(h-mid)*(b-start)/(yp-start)) for a,b in q]
    sides.prism(oak,bot,[(a,b,c+.09) for a,b,c in bot])
g.finish(.005);sides.finish(.007)
g=Batch('Yanpei_Courtyard','临空栏板与铝压顶',court)
def rail(a,b,z):
    d=Vector(b)-Vector(a);n=max(1,round(d.length/1.5));basis=frame(a,d)
    def P(u,v,h):return tuple(basis@Vector((u,v,h)))
    for j in range(n):
        x=d.length*j/n;X=d.length*(j+1)/n
        for m,lo,hi,width in [(yg,.10,1.04,.016),(dark,1.04,1.09,.043),(silver,0,.12,.061)]:
            q=[(x+.01,-width/2),(X-.01,-width/2),(X-.01,width/2),(x+.01,width/2)]
            g.prism(m,[P(u,v,z+lo) for u,v in q],[P(u,v,z+hi) for u,v in q])
        g.rod(dark,P(x,0,z),P(x,0,z+1.07),.021,8)
for i,z in enumerate(heights[1:4],1):
    rail((28,-35),(28,-7),z)
    for yp in (-7,-35):
        if yp==(-7 if i%2 else -35):
            rail((3,yp),(8.42,yp),z);rail((10.84,yp),(28,yp),z)
        else:rail((3,yp),(28,yp),z)
    if i<3:
        y=(-35+6.63) if i%2 else (-7-6.63)
        rail((3,-35),(3,y-w/2),z);rail((3,y+w/2),(3,-7),z)
    else:rail((3,-35),(3,-7),z)
g.finish(.002)
# Two distinct street elevations. Fixed glazing sits behind deep offset concrete aprons.
west=frame((-42.52,-.85),(-5.63,-65.32))
north=frame((50.68,-11.26),(-93.20,10.41))
elevations=[(west,65.56),(north,93.78)]
def on_street(p):
    for f,L in elevations:
        q=f.inverted()@p
        if -.1<q.x<L+.1 and -.64<q.y<3.05:return True
    return False
for name in ['上亮横档','入口拉手','压条与胶缝','外挑楼板底面','拉手支座','框顶及下槛','水平悬墙下缘','独立中空玻璃外片','竖梃与窗扇','错位封闭墙段','错层水平实墙带','层板下折边']:
    trim(bpy.data.objects['ZHC-005 | '+name],'细部12' if name=='层板下折边' else 'teaching',on_street)
for idx,(basis,L) in enumerate(elevations):
    g=Batch('Yanpei_Exterior','西街悬墙' if not idx else '教学街深窗',basis)
    bands=([(0,24,.0,1.55),(25,52,.0,3.46),(52,65.56,1.25,3.46)],
           [(0,17,1.5,3.48),(17.25,45,.0,3.2),(46,65.56,0,1.30)],
           [(0,33,.65,3.76),(33.2,65.56,1.24,3.76)]) if not idx else (
           [(0,15,0,3.42),(15.4,52,0,1.2),(52.4,93.78,.1,2.5)],
           [(0,26,.9,3.48),(26.4,71,0,3.30),(71.3,93.78,0,1.22)],
           [(0,49,1.12,3.58),(49.3,84,.75,3.62),(84,93.78,.0,3.62)])
    if iteration>=3 and idx:
        bands=(bands[0],[(0,19,0,3.8),(51.0,93.78,0,3.8)],[(0,19,0,3.8),(51.0,93.78,0,3.8)])
    door=12 if not idx else 51
    for level,z in enumerate(heights[:-1]):
        top=heights[level+1]-.16
        if level:
            for a,b,lo,hi in bands[level-1]:
                g.box(white,a,-.19,z+lo,b,.41,z+hi)
            g.box(concrete,0,.03,z-.18,L,1.72,z)
        inset=1.32 if level else 2.24
        N=round(L/(2.05 if idx else 2.32))
        for j in range(N):
            a,b=j*L/N,(j+1)*L/N
            entry=level==0 and j==round(door*N/L)
            bottom=2.60 if entry else z+.035
            g.box(yg,a+.035,inset,bottom,b-.035,inset+.021,top)
            g.box(silver,a,inset-.039,z,a+.058,inset+.095,top)
            g.box(silver,a,inset-.027,top-.52,b,inset+.08,top-.47)
            if not entry:g.box(dark,a,inset-.02,z,b,inset+.095,z+.035)
            else:g.box(silver,a,inset-.04,2.54,b,inset+.095,2.60)
    g.finish(.006)
# Dorm approach doors swing into the foyer. Keep existing sidelights and transoms.
for n in ['柱后门厅','翼间门厅']:
    o=bpy.data.objects['ZHC-001 | '+n+'双扇 · 玻璃']
    pts=[o.matrix_world@v.co for v in o.data.vertices]
    ends=sorted([p for p in pts if p.z<.36],key=lambda p:p.y)
    a,b=ends[0],ends[-1]
    for suffix in ['双扇 · 玻璃','双扇 · 竖梃','双扇 · 横档','拉手']:
        drop(bpy.data.objects['ZHC-001 | '+n+suffix],'teaching')
    for hinge,sign in [(a,1),(b,-1)]:
        along=Vector((b.x-a.x,b.y-a.y)).normalized()*sign
        along.rotate(__import__('mathutils').Matrix.Rotation(math.radians(-76*sign),2))
        pane=Batch('Yuanpei_Entrances',n+'开启扇',frame(hinge,along))
        width=(b-a).to_2d().length*.5-.03
        pane.box(glass,.045,-.013,.37,width-.045,.013,2.47)
        for x in (0,width-.045):pane.box(alu,x,-.032,.33,x+.045,.032,2.53)
        for z in (.33,2.47):pane.box(alu,0,-.032,z,width,.032,z+.06)
        pane.rod(alu,(width-.14,-.105,1.03),(width-.14,-.105,1.60),.013)
        for z in (1.06,1.57):pane.rod(alu,(width-.14,-.11,z),(width-.14,.012,z),.012)
        pane.finish(.003)
if iteration>=3:
    # Real strip fixtures and large indirect sky fills. These area emitters are for Cycles;
    # the WebGL version samples its existing light volume in the same room coordinates.
    def illumination(owner,basis,x,y,z,power,sx,sy):
        lamp=bpy.data.lights.new('18 间接采光','AREA')
        lamp.shape='RECTANGLE';lamp.size=sx;lamp.size_y=sy;lamp.energy=power
        lamp.color=(1,.956,.89)
        obj=bpy.data.objects.new(owner+' 光照',lamp);collection(owner+'_Lighting').objects.link(obj)
        obj.matrix_world=basis@Matrix.Translation((x,y,z))
        v=obj.matrix_world.translation
        data['lights'].append(dict(building=ids[owner],pos=[v.x,v.z,-v.y],power=155,group=0))
    for x in (2.5,6,10,14):illumination('Yuanpei',room,x,2.8,4.35,410,1.0,4.8)
    for z in (4.45,8.93,13.36):
        for x,y in [(1,-18),(30,-19),(13,-5),(14,-37.5)]:
            illumination('Yanpei',court,x,y,z,690,4.4,5.5)
    for x in (8.5,21.5):
        illumination('Yanpei',court,x,-21,17.72,4400,9,22)
    illumination('Yanpei',court,20,-11.6,3.24,410,6,2.6)
    g=Batch('Yuanpei_DormSide','连桥教室内廊与高侧窗',bridge)
    for z in (4.7,9.085):
        # Front classroom fronts look over a waist-high internal sill onto a recessed corridor.
        for start,end in [(1.2,12.2),(13.7,24.5),(26,35.8)]:
            g.box(cream,start,6.9,z,end,7.08,z+1.32)
            for j in range(5):
                x=start+(end-start)*j/5;X=start+(end-start)*(j+1)/5
                g.box(glass,x+.03,6.98,z+1.35,X-.03,7.0,z+3.82)
                g.box(bronze,x,6.94,z+1.32,x+.047,7.04,z+3.84)
            g.box(cream,start,.28,z+.01,start+.16,6.91,z+3.85)
        g.box(cream,.08,7.11,z+3.86,36.92,10.7,z+4.04)
        for x in (5,17,29):illumination('Yuanpei',bridge,x,3.4,z+3.73,210,4.3,.9)
    g.finish(.004)
    # Field-side footage shows deep aggregate spandrels and groups of high windows.
    rear=frame((63.073,2.816),(18.021,98.833))
    g=Batch('Yuanpei_Exterior','操场侧粗骨料窗间墙',rear)
    for i in range(12):
        x=i*8.36
        for j,z in enumerate((4.70,9.09,13.48)):
            sill=(.77,1.06,.87)[j]
            if i in (0,5,11):sill+=.17
            g.box(sand,x,-.095,z,x+8.35,.27,z+sill)
            if i%4 in (0,3):g.box(sand,x,-.095,z+sill,x+.78,.28,z+3.96)
            g.box(alu,x,-.105,z+sill,x+8.35,.24,z+sill+.035)
    g.finish(.006)
    # Opaque wing ends read as uninterrupted aggregate rather than floor-height stripes.
    for n in ['翼端砂色实墙','右翼砂色端墙','P47 东端连续砂色实墙']:
        ob=bpy.data.objects['ZHC-001 | '+n]
        ob.data.materials[0]=sand;removed['teaching'].append(ob.name);packs['teaching'].append(ob)
    # Opaque backing and window reveals at both terminal bays. Leave the glazed bridge open.
    g=Batch('Yuanpei_DormSide','翼端窗后回折墙',bridge)
    for a,b in ((-4.30,-.10),(37.15,40.82)):
        for z in (.32,4.70,9.09,13.48):
            g.box(cream,a,3.88,z,b,4.03,z+3.96)
    g.finish(.005)
    g=Batch('Yuanpei_Roof','教学翼屋面设备屏与百叶',rear)
    for x,y in ((13,6),(45,7),(72,6.6)):
        g.box(concrete,x,y,17.65,x+5.7,y+2.4,17.84)
        for j in range(3):
            a=x+j*1.84+.10
            g.box(alu,a,y+.17,17.84,a+1.70,y+2.25,18.79)
            for k in range(11):g.box(iron,a+.10,y+.145,17.95+.064*k,a+1.60,y+.168,17.975+.064*k)
            g.rod(dark,(a+.84,y+1.22,18.79),(a+.84,y+1.22,18.82),.58,32)
    g.finish(.004,False)
    # Portable glass entrance and a through-route to the courtyard on the teaching street.
    N=round(93.78/2.05);j=round(51*N/93.78);entry=(j+.5)*93.78/N
    corridorInv=north.inverted()
    corridorVol=data['volumes']['ZHC-005']
    occupied=[]
    for ix,v in enumerate(corridorVol):
        corners=[corridorInv@Vector((*p,0)) for p in v[:4]]
        if v[-2]<1 and min(p.x for p in corners)<entry+1.5 and max(p.x for p in corners)>entry-1.5 and max(p.y for p in corners)>2 and min(p.y for p in corners)<18:
            occupied.append(ix)
    def in_bays(q):
        for ix in occupied:
            a,b,_,d,z,h=corridorVol[ix];loc=Vector((q.x-a[0],q.y-a[1]))
            u=Vector(b)-Vector(a);v=Vector(d)-Vector(a)
            if -.01<loc.dot(u)/u.length<u.length-.008 and -.03<loc.dot(v)/v.length<v.length+.03 and q.z<4.53:return True
        return False
    for obj in list(bpy.data.collections['炎培楼 · 室内'].objects):
        if obj.type=='MESH' and obj.name.startswith('ZHC-005 |'):trim(obj,'interior-ZHC-005',in_bays)
        elif obj.type in ('MESH','LIGHT') and in_bays(obj.matrix_world.translation):bpy.data.objects.remove(obj,do_unlink=True)
    rows=json.loads((baseline/'ZHC-005-furniture.json').read_text())
    save_rows=[r for r in rows if not in_bays(Vector((r[1],-r[3],r[2])))]
    (root/'实时/ZHC-005-furniture.json').write_text(json.dumps(save_rows,ensure_ascii=False,indent=1))
    data['lights']=[l for l in data['lights'] if l['building']!='ZHC-005' or not in_bays(Vector((l['pos'][0],-l['pos'][2],l['pos'][1])))]
    data['volumes']['ZHC-005']=[v for i,v in enumerate(corridorVol) if i not in occupied]
    # Widen only the matching internal doorway where it meets the north court glazing.
    for n in ('独立中空玻璃外片','压条与胶缝','竖梃与窗扇','框顶及下槛','上亮横档','错层水平实墙带'):
        ob=bpy.data.objects['ZHC-005 | '+n]
        def inside_portal(p):
            q=corridorInv@p
            return abs(q.x-entry)<2.1 and 13.4<q.y<18.5 and q.z<4.1
        trim(ob,'teaching',inside_portal)
    g=Batch('Yanpei_Entrances','教学街入口地坪与回折侧墙',north)
    g.box(floor,entry-1.72,.2,.296,entry+1.72,17,.322)
    for x in (entry-1.82,entry+1.72):
        g.box(white,x,3,.315,x+.10,15.29,3.62)
    g.box(white,entry-1.82,2.91,3.62,entry+1.82,16.10,3.76)
    g.box(light,entry-.034,3.1,3.607,entry+.034,15.6,3.62)
    g.finish(.005)
    # Reinstate the north-side upper glass bay visible from the northeast lawn.
    # Small metal soffit joints and alternating returns clarify the depth of the wall strips.
    g=Batch('Yanpei_Exterior','悬墙滴水线与立缝',west)
    for level,ranges in enumerate([[(0,24,0,1.55),(25,52,0,3.46)],[(17.25,45,0,3.2),(46,65.5,0,1.3)],[(0,33,.65,3.76),(33.2,65.5,1.24,3.76)]]):
        z=heights[level+1]
        for a,b,lo,hi in ranges:
            for i in range(1,math.ceil((b-a)/3.18)):
                x=a+i*3.18
                g.box(concrete,x,-.199,z+lo+.01,x+.012,-.19,z+hi-.01)
            g.box(silver,a,-.13,z+lo-.016,b,-.085,z+lo)
    g.finish(0,False)
    # Reflective screen bezels, wall panel joints and compact speaker boxes.
    a,b,_,d,z,top=data_source=json.loads((baseline/'室内分区.json').read_text())['volumes']['ZHC-005'][30]
    study=frame(a,Vector(b)-Vector(a))
    s=Batch('Yanpei_TrainingSpaces','实训室教学前墙与显示器收边',study,'interior-ZHC-005-study')
    for v in (2.,4.):
        for y in (v-.84,v+.815):s.box(dark,.229,y,z+.65,.245,y+.025,z+1.63)
        for zz in (.65,1.61):s.box(dark,.229,v-.84,z+zz,.245,v+.84,z+zz+.022)
        s.box(silver,.208,v-.63,z+.62,.248,v+.63,z+.65)
    for v in (.64,3.01,5.54):s.box(concrete,.157,v,z+.05,.169,v+.013,top-.11)
    s.finish(.003)
    # Restrict the walk exception to the confirmed public hall and its entrance passage.
    def worldring(basis,points):
        return [[round(p.x,4),round(-p.y,4)] for x,y in points for p in [basis@Vector((x,y,0))]]
    nav=json.loads((baseline/'校园路网.json').read_text())
    nav['publicInterior']=[[[x,-y] for x,y in hole],worldring(north,[(entry-1.60,-.15),(entry+1.60,-.15),(entry+1.60,20),(entry-1.60,20)])]
    stop=worldring(north,[(entry,-2.5)])[0]
    stop=[stop[0],1.79,stop[1]]
    nav['stops']['炎培楼']=stop
    nav['walks'].append({'name':'教学街至炎培楼门厅','points':[nav['stops']['教学街'],stop]})
    (root/'实时/校园路网.json').write_text(json.dumps(nav,ensure_ascii=False,separators=(',',':')))
    buildings=json.loads((root/'实时/buildings.json').read_text())
    next(b for b in buildings if b['id']=='ZHC-005')['routeStop']=stop
    (root/'实时/buildings.json').write_text(json.dumps(buildings,ensure_ascii=False,indent=2)+'\n')

# Secondary construction, surface and furniture pass.
if iteration>=2:
    g=Batch('Yuanpei_Furniture','柱廊下白色折椅小桌',bridge)
    for x in (13.9,16.0,19.2):
        y=4.65
        g.rod(ivory,(x,y,1.025),(x,y,1.05),.34,32)
        for side in (-1,1):
            g.rod(ivory,(x-side*.25,y-.20,.323),(x+side*.22,y+.18,1.026),.014)
            cy=y+.68*side
            g.box(ivory,x-.18,cy-.17,.75,x+.18,cy+.17,.775)
            g.box(ivory,x-.18,cy+side*.15-.015,.91,x+.18,cy+side*.15+.015,1.10)
            for sx in (-.167,.167):
                g.rod(ivory,(x+sx,cy-side*.19,.323),(x+sx,cy+side*.16,1.07),.011)
                g.rod(ivory,(x+sx,cy+side*.20,.323),(x+sx,cy-side*.16,.77),.011)
    g.finish(.003)
    g=Batch('Yanpei_Furniture','首层公共座椅与矮桌',court)
    for x,y in [(8,-16),(10.3,-16),(13.9,-16),(17.2,-23),(19.6,-23)]:
        for j in range(2):
            a=x+j*.65
            g.box(fabric,a,y,.72,a+.62,y+.64,.82)
            g.slope(fabric,a,a+.62,y+.54,y+.64,.79,.79,.58)
            for xx in (a+.038,a+.58):
                g.rod(yellow,(xx,y+.035,.315),(xx,y+.061,.75),.022)
                g.rod(yellow,(xx,y+.65,.315),(xx,y+.59,1.27),.022)
            g.box(yellow,a,y+.04,.68,a+.63,y+.59,.72)
        g.box(yellow,x,y-1.04,.68,x+1.12,y-.51,.71)
        for xx in (x+.05,x+1.07):
            for yy in (y-.99,y-.56):g.rod(yellow,(xx,yy,.315),(xx,yy,.68),.017)
    g.finish(.015)
    g=Batch('Yanpei_Furniture','中庭服务台及格栅灯架',court)
    g.box(silver,17,-12,.315,23,-11.17,1.34)
    g.box(iron,16.94,-12.065,1.34,23.06,-11.10,1.39)
    for x in (16.7,23.3):
        for y in (-13,-10.2):g.rod(silver,(x,y,.315),(x,y,3.36),.042)
    for j in range(6):
        y=-13+j*.56;g.box(silver,16.65,y,3.28,23.35,y+.062,3.36)
        g.box(light,16.68,y+.013,3.273,23.32,y+.048,3.28)
    for x in (18,19.6,21.2):
        g.rod(dark,(x,-12.43,.98),(x,-12.43,1.01),.20,24)
        for sx in (-.12,.12):
            for sy in (-.11,.11):g.rod(dark,(x+1.35*sx,-12.43+1.35*sy,.315),(x+sx,-12.43+sy,.985),.012)
    g.finish(.004)
    g=Batch('Yuanpei_Lighting','教室连续线灯',room,interior)
    for x in (2.5,5.7,9,12.3,15.45):g.box(light,x,.14,4.375,x+.043,5.84,4.388)
    g.finish(.002,False)
    # Aggregate and oak tiles are original procedural photographs of no external surface.
    textures={'矿物面':(concrete,white,sand,cream,stone,floor),'直纹木皮':(oak,wood)}
    for stem,materials in textures.items():
        img=bpy.data.images.load(str(root/'资产'/('18-'+stem+'.jpg')));img.pack()
        for m in materials:
            tree=m.node_tree;tex=tree.nodes.new('ShaderNodeTexImage');tex.image=img
            bs=tree.nodes.get('Principled BSDF')
            mix=tree.nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=.34
            mix.inputs[1].default_value=bs.inputs['Base Color'].default_value
            tree.links.new(tex.outputs['Color'],mix.inputs[2]);tree.links.new(mix.outputs[0],bs.inputs['Base Color'])
            if iteration>=3:
                import numpy as np
                pixels=np.empty(len(img.pixels),dtype=np.float32);img.pixels.foreach_get(pixels)
                rgba=pixels.reshape((-1,4));base=np.asarray(m.diffuse_color[:3])
                rgba[:,:3]=base*(.66+.34*rgba[:,:3])
                baked=bpy.data.images.new(m.name+' 色板',width=img.size[0],height=img.size[1],alpha=False)
                baked.pixels.foreach_set(pixels);baked.pack();tex.image=baked
                tree.links.new(tex.outputs['Color'],bs.inputs['Base Color'])
            bump=tree.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.14;bump.inputs['Distance'].default_value=.004
            tree.links.new(tex.outputs['Color'],bump.inputs['Height']);tree.links.new(bump.outputs[0],bs.inputs['Normal'])
            if iteration>=3:
                # Build tangent-space normals from wrapped height derivatives, shared per finish family.
                normalimg=bpy.data.images.get('18 '+stem+' 切线法线')
                if not normalimg:
                    raw=np.empty(len(img.pixels),dtype=np.float32);img.pixels.foreach_get(raw)
                    lum=raw.reshape(img.size[1],img.size[0],4)[:,:,0]
                    dx=(np.roll(lum,1,1)-np.roll(lum,-1,1))*.55
                    dy=(np.roll(lum,1,0)-np.roll(lum,-1,0))*.55
                    normal=np.stack((dx,dy,np.ones_like(dx)),axis=-1)
                    normal/=np.linalg.norm(normal,axis=-1,keepdims=True)
                    rgba=np.ones((img.size[1],img.size[0],4),dtype=np.float32);rgba[:,:,:3]=normal*.5+.5
                    normalimg=bpy.data.images.new('18 '+stem+' 切线法线',width=img.size[0],height=img.size[1],alpha=False)
                    normalimg.colorspace_settings.name='Non-Color';normalimg.pixels.foreach_set(rgba.ravel());normalimg.pack()
                normaltex=tree.nodes.new('ShaderNodeTexImage');normaltex.image=normalimg
                mapped=tree.nodes.new('ShaderNodeNormalMap');mapped.inputs['Strength'].default_value=.38
                tree.links.new(normaltex.outputs[0],mapped.inputs['Color']);tree.links.new(mapped.outputs[0],bs.inputs['Normal'])
                tree.nodes.remove(bump);tree.nodes.remove(mix)
    # Reuse the existing strip's three polygon footprints for true-scale near-field blades.
    sod=bpy.data.objects['ZHC-001 | 柱前齐平草带']
    turf=[mat('草带'+str(i),color,.92) for i,color in enumerate(['738440','82904D','8A9955','A29C63'])]
    g=Batch('Yuanpei_Lawn','柱前短草叶',I)
    rng=random.Random(1801)
    for face in sod.data.polygons:
        if face.normal.z<.85 or len(face.vertices)!=4:continue
        p=[sod.matrix_world@sod.data.vertices[k].co for k in face.vertices]
        for j in range(round(face.area*83)):
            u,v=rng.random(),rng.random()
            o=p[0].lerp(p[1],u).lerp(p[3].lerp(p[2],u),v);x,y,z=o
            m=turf[rng.choices(range(4),weights=(4,3,2,1))[0]]
            vs,fs=g.data[m]
            for k in range(3):
                ang=rng.uniform(0,math.tau);c,s=math.cos(ang),math.sin(ang);w=.006
                a=len(vs);vs.extend([(x-w*s,y+w*c,z),(x+w*s,y-w*c,z),(x+.028*c,y+.028*s,z+rng.uniform(.025,.072))]);fs.append((a,a+1,a+2))
    g.finish(collision=False)

# Runtime and editable files share the same metric coordinates and original object identifiers.
def save_json(path,value):path.write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n')
save_json(root/'实时/室内分区.json',data)
for key in packs:
    for ob in packs[key]:
        if iteration>=3 and ob.data.materials and ob.data.materials[0].name=='P2 浅灰矿物墙面':
            ob.data.materials[0]=white
        if iteration>=2 and not ob.data.uv_layers:
            uv=ob.data.uv_layers.new(name='米制贴面')
            for p in ob.data.polygons:
                axis=max(range(3),key=lambda i:abs(p.normal[i]))
                axes=((1,2),(0,2),(0,1))[axis]
                for j in p.loop_indices:
                    co=ob.data.vertices[ob.data.loops[j].vertex_index].co
                    uv.data[j].uv=(co[axes[0]]/1.6,co[axes[1]]/1.6)
bpy.context.view_layer.update()
for pkg,objects in packs.items():
    bpy.ops.object.select_all(action='DESELECT')
    temporary=[]
    for ob in dict.fromkeys(objects):
        ob.select_set(True)
        if iteration>=3:
            mod=ob.modifiers.new('导出切线三角面','TRIANGULATE');mod.min_vertices=5
            temporary.append((ob,mod))

    bpy.ops.export_scene.gltf(filepath=str(output/(pkg+'.glb')),use_selection=True,export_yup=True,
        export_apply=True,export_tangents=True,export_animations=False,export_lights=False,export_cameras=False,export_extras=True)
    for ob,mod in temporary:ob.modifiers.remove(mod)
save_json(output/'removed.json',{k:list(dict.fromkeys(v)) for k,v in removed.items()})
save_json(root/'reference/phase18-palette.json',palette)
if iteration>=2:
    for label,code in ids.items():
        for o in list(scene.objects):
            if o.type not in ('MESH','LIGHT','EMPTY') or o in master[label].all_objects[:]:continue
            old=[c.name for c in o.users_collection]
            belongs=o.name.startswith(code+' ') or any(n in old for n in (('03_Yuanpei','元培楼 · 室内') if label=='Yuanpei' else ('07_Yanpei','炎培楼 · 室内')))
            if not belongs or o.hide_render:continue
            typ='Roof' if '屋面' in o.name else 'Interior' if any('室内' in n for n in old) else 'Exterior'
            collection(label+'_'+typ).objects.link(o)
        # Individual scenes are saved by isolate18.py after the campus master is closed.
    bpy.data.libraries.write(str(root/'资产/第十八阶段材质.blend'),{bpy.data.materials[n] for n in palette},fake_user=True,compress=True)
if iteration>=3:
    cameras=collection('Yuanpei_Validation')
    for label,(eye,target,angle) in json.loads((root/'核验/Phase18/机位.json').read_text()).items():
        owner=cameras if label.startswith('元培') else collection('Yanpei_Validation')
        cam=bpy.data.cameras.new(label);ob=bpy.data.objects.new('18 对照 '+label,cam);owner.objects.link(ob)
        ob.location=(eye[0],-eye[2],eye[1]);dest=Vector((target[0],-target[2],target[1]))
        ob.rotation_euler=(dest-ob.location).to_track_quat('-Z','Y').to_euler()
        cam.lens=36/(2*math.tan(math.radians(angle/2))*16/9);cam.clip_start=.075;cam.clip_end=1500
scene['第十八阶段']='楼层、开间、家具数量与室内落位为实景比例估算。'
bpy.ops.object.select_all(action='DESELECT')
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Zhonghua_Campus_Phase18.blend'),compress=True)
