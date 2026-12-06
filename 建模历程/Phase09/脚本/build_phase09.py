"""Run in Blender 4.3 with the Phase08 master open. Coordinates in metres."""
from pathlib import Path
import bpy, math, random, json, struct
from mathutils import Vector
from math import sin,cos,pi,tau
out=Path(__file__).resolve().parents[1]; rt=out/'实时'; scene=bpy.context.scene
def save(p,obj):p.write_text(json.dumps(obj,ensure_ascii=False,indent=1))
def coll(n,parent=None):
    c=bpy.data.collections.new(n);(parent or scene.collection).children.link(c);return c
top=coll('09 · 厥文楼与朱雀河')
names='Exterior Structure Floor01_Lounge Floor02_Library Floor03_Basketball Stairs Furniture Lighting Collision Section Cameras'.split()
cols={n:coll('Juewen_'+n,top) for n in names}
dock=coll('Zhuque_Dock',top);boat=coll('Zhuque_RacingShell',top)
floors=[cols[n] for n in names[2:5]]
F0,F1,F2=.18,4.20,8.65
theta=math.atan2(-50.684,53.78);L=math.hypot(50.684,53.78);D=math.hypot(27.594,31.254);origin=(26.187,-79.967)
def world(x,y,z):return (origin[0]+cos(theta)*x-sin(theta)*y,origin[1]+sin(theta)*x+cos(theta)*y,z)
def three(p):return [round(p[0],4),round(p[2],4),round(-p[1],4)]
def pose(a,b):return [three(world(*a)),three(world(*b))]
old_names=[]
for ob in list(bpy.data.collections['厥文楼 · 室内'].objects)+[bpy.data.objects['ZHC-004 | 周边公共夹层']]:
    old_names.append(ob.name);bpy.data.objects.remove(ob,do_unlink=True)
for ob in list(bpy.data.collections['06_Juewen'].objects):
    if ob.type=='MESH':
        c=floors[0] if '大跨首层基板' in ob.name else cols['Structure' if any(n in ob.name for n in ['V柱','横梁','基板']) else 'Exterior']
        c.objects.link(ob);bpy.data.collections['06_Juewen'].objects.unlink(ob)
def linear(c):
    v=[int(c[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4) for x in v)+(1,)
def mat(n,r=.6,metal=0):
    m=bpy.data.materials.new(n);m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=r;bs.inputs['Metallic'].default_value=metal
    a=m.node_tree.nodes.new('ShaderNodeVertexColor');a.layer_name='Tint';m.node_tree.links.new(a.outputs['Color'],bs.inputs['Base Color']);return m
matt=mat('09 · 矿物与木饰面');metal=mat('09 · 阳极氧化构件',.35,.52);lac=mat('09 · 烤漆与复材',.28,.18);lamp=mat('09 · 乳白灯罩',.38)
bs=lamp.node_tree.nodes['Principled BSDF'];bs.inputs['Emission Color'].default_value=(1,.9,.74,1);bs.inputs['Emission Strength'].default_value=2.2
glass=mat('09 篮板低铁玻璃',.12)
bs=glass.node_tree.nodes['Principled BSDF'];bs.inputs['Alpha'].default_value=.26;glass.surface_render_method='BLENDED'
wood='cba677';shell='c5bda9';frame='555e59';white='e2ded1';black='343b39';zinc='9da4a0'
class Geo:
    def __init__(self):
        self.v=[];self.f=[];self.colors=[]
    def mesh(self,v,f,c):
        i=len(self.v);self.v.extend(v);self.f.extend([tuple(i+j for j in face) for face in f]);self.colors.extend([linear(c)]*len(v))
    def box(self,x,y,z,w,d,h,c):
        v=[(x+a*w/2,y+b*d/2,z+k*h) for k in [0,1] for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]]
        self.mesh(v,[(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)],c)
    def rod(self,a,b,r,c,n=10,r2=None):
        p,q=Vector(a),Vector(b);axis=(q-p).normalized();u=axis.cross(Vector((0,1,0)) if abs(axis.y)<.9 else Vector((1,0,0))).normalized();v=axis.cross(u)
        self.mesh([tuple(t+(u*cos(tau*i/n)+v*sin(tau*i/n))*rad) for t,rad in [(p,r),(q,r if r2 is None else r2)] for i in range(n)],[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],c)
    def object(self,n,c,m=matt,at=(0,0,0),angle=theta,local=True):
        me=bpy.data.meshes.new(n);me.from_pydata(self.v,[],self.f);me.update();me.materials.append(m)
        attr=me.color_attributes.new(name='Tint',type='FLOAT_COLOR',domain='POINT')
        attr.data.foreach_set('color',[v for color in self.colors for v in color])
        ob=bpy.data.objects.new(n,me);c.objects.link(ob);ob.location=world(*at) if local else at;ob.rotation_euler.z=angle
        return ob
def bevel(ob,width):
    m=ob.modifiers.new('边缘倒角','BEVEL');m.width=width;m.segments=2;m.harden_normals=True
def fixture(f,x,y,z):
    g=Geo();g.box(0,0,0,3.1,.11,.035,'faf6e2');return g.object(f'L{f+1}_线灯',cols['Lighting'],lamp,(x,y,z))
# Neutral floor and stair well. Keep landings flush with the actual upper floor.
for k,z in enumerate([F1,F2],1):
    g=Geo()
    for x0,x1,y0,y1 in [(.48,L-.48,2.13,30),(.48,L-.48,34.8,D-2.13),(.48,3,30,34.8),(11.8,L-.48,30,34.8)]:
        g.box((x0+x1)/2,(y0+y1)/2,z-.24,x1-x0,y1-y0,.24,'d2cfc1')
    g.object(f'L{k+1}_公共楼板',floors[k])
g=Geo()
for x in [8,21,34,47,60,69]:
    for y in [10.8,29]:g.box(x,y,F0,.54,.58,F2-.24-F0,'b8b6ac')
g.object('承重柱列',cols['Structure'])
# Ash door linings and a framed transition between the stair lobby and stacks.
for k,z in enumerate([F0,F1]):
    g=Geo();trim=Geo()
    for x in (13.0,40.0,63.0):
        g.box(x,20.8,z+3.43,.25,D-4.6,.30,'bebbb0')
    for a,b in ((4,12),(14.7,20.2),(23.1,28.5)):
        g.box(9,(a+b)/2,z,.20,b-a,3.58,'bcb9ac')
    for a,b in ((12,14.7),(20.2,23.1)):
        g.box(9,(a+b)/2,z+2.45,.20,b-a,1.13,'bcb9ac')
        for y in [a+.045,b-.045]:trim.box(9,y,z,.24,.09,2.45,'947b5e')
        trim.box(9,(a+b)/2,z+2.4,.24,b-a,.06,'947b5e')
    g.object(f'L{k+1}_门厅与梁',floors[k]);trim.object(f'L{k+1}_入口收边',floors[k])

for k,(lo,hi) in enumerate([(F0,F1),(F1,F2)]):
    g=Geo();r=Geo();rise=(hi-lo)/26;run=.30
    for flight in [0,1]:
        y=31.15+flight*2.35
        for j in range(13):
            x=5.8+(j+.5 if flight==0 else 12.5-j)*run;h=lo+(13*flight+j+1)*rise
            g.box(x,y,h-.17,run,2.15,.17,'c9c6b9')
        start=5.8 if flight==0 else 9.7;end=9.7 if flight==0 else 5.8;z0=lo+13*flight*rise
        for side in [-1,1]:
            yy=y+side*1.025;r.rod((start,yy,z0+1.0),(end,yy,z0+13*rise+1.0),.029,frame)
            for j in range(0,13,3):
                u=(j+.5)/13;xx=start+(end-start)*u;zz=z0+(j+1)*rise;r.rod((xx,yy,zz),(xx,yy,z0+u*13*rise+1),.018,frame)
    g.box(10.75,32.4,lo+13*rise-.2,2.1,4.8,.2,'c9c6b9')
    g.box(4.39,33.58,hi-.24,2.82,2.44,.24,'d2cfc1')
    # Join the upper landing to the next flight at the same elevation.
    g.box(4.39,31.18,hi-.24,2.82,2.36,.24,'d2cfc1')
    g.object(f'L{k+1}_楼梯踏步与平台',cols['Stairs']);r.object(f'L{k+1}_梯段扶手',cols['Stairs'],metal)
    for x in [12.8,26,39,52,65]:
        for y in [8,19.7,32.6]:fixture(k,x,y,hi-.31)
# One shared mesh per furniture type, instanced in Blender and in the live viewer.
library={};obs=[];chairs=[]
def place(key,geo,c,xyz,rot=0,m=matt):
    if key not in library:
        ob=geo.object(key,c,m,xyz,theta+rot);library[key]=ob
    else:
        ob=bpy.data.objects.new(key,library[key].data);c.objects.link(ob);ob.location=world(*xyz);ob.rotation_euler.z=theta+rot
    return ob
def obstacle(x,y,z,w,d,h):obs.append([x,y,z,w,d,h])
def chair():
    g=Geo()
    for a in (-1,1):
        for b in (-1,1):g.rod((a*.225,b*.235,.016),(a*.165,b*.166,.442),.018,frame,10,.021)
    # Bent plywood seat and gently flared continuous back shell.
    rings=[(-.225,.455,.207),(-.175,.444,.222),(.12,.442,.224),(.195,.47,.223),(.217,.57,.217),(.245,.77,.207),(.25,.817,.19)]
    v=[(s*w,y+t*.014,z-t*.012) for y,z,w in rings for s,t in [(-1,0),(1,0),(1,1),(-1,1)]]
    faces=[(3,2,1,0),tuple(range(len(v)-4,len(v)))]+[(i*4+j,i*4+(j+1)%4,(i+1)*4+(j+1)%4,(i+1)*4+j) for i in range(len(rings)-1) for j in range(4)]
    g.mesh(v,faces,'ccad80');return g
seat=chair();table=Geo();table.box(0,0,.718,2.5,1.03,.047,'ddc5a2')
for a in (-1,1):
    for b in (-1,1):table.rod((a*1.08,b*.415,.0),(a*1.00,b*.36,.718),.033,frame,12)
table.box(0,0,.635,2.04,.09,.085,frame)
roundtable=Geo();roundtable.rod((0,0,.717),(0,0,.76),.72,'d6c3a3',48);roundtable.rod((0,0,.055),(0,0,.717),.072,frame,16);roundtable.rod((0,0,.005),(0,0,.055),.36,frame,24)
furn=cols['Furniture'];seatz=[[],[]]
for k,z in enumerate([F0,F1]):
    ys=[6.3,15,24.5,35.6] if k==0 else [6.0,35.6]
    for row,y in enumerate(ys):
        for col,x in enumerate(([15,22.6,30.2,43,50.6,58.2,65.8] if k==0 else [15,23,31,43,51,59,67])):
            rnd=(k==0 and row in (0,3))
            place(('休闲圆桌' if rnd else '共读长桌'),roundtable if rnd else table,furn,(x,y,z))
            obstacle(x,y,z,1.44 if rnd else 2.5,1.44 if rnd else 1.03,.765)
            offsets=[(0,-.93,pi),(0,.93,0),(-.95,0,pi/2),(.95,0,-pi/2)] if rnd else [(a*.69,b*.82,0 if b>0 else pi) for a in (-1,1) for b in (-1,1)]
            for dx,dy,rot in offsets:
                X,Y=x+dx,y+dy;place('曲木阅读椅',seat,furn,(X,Y,z),rot);obstacle(X,Y,z,.49,.52,.82)
                seatz[k].append(pose((X,Y,z+1.17),(X+sin(rot)*8,Y-cos(rot)*8,z+1.43)))
# Cut the three shared foot profiles parallel to the finished floor.
for key in ('曲木阅读椅','共读长桌','休闲圆桌'):
    mesh=library[key].data
    for vertex in mesh.vertices:
        if vertex.co.z < .025: vertex.co.z=0.0
    mesh.update()
# Short shared reading tables sit inside the depth of the framed shelf views.
for x in (17,32,51.5,66.5):
    for y in (16.35,22.05):
        place('共读长桌',table,furn,(x,y,F1));obstacle(x,y,F1,2.5,1.03,.765)
        for dx,dy,rot in [(-.65,-.82,pi),(.65,.82,0)]:
            place('曲木阅读椅',seat,furn,(x+dx,y+dy,F1),rot);obstacle(x+dx,y+dy,F1,.49,.52,.82)
            seatz[1].append(pose((x+dx,y+dy,F1+1.17),(x+dx,y+dy-cos(rot)*6,F1+1.42)))
# Open bookshelves with a picture-window bay across the central aisle.
palette=['bdb5a2','e5dec7','8b9f9a','596c76','b29c72','9a6958','d3ad71','778169','e8e2d6','d0cbc1','506b75']
for row,y in enumerate([13.5,19.2,24.9]):
    for col,x in enumerate([17,24.5,32,44,51.5,59,66.5]):
        variant=(row+col)%5;key=f'通景书架_{variant}';g=Geo()
        if key not in library:
            rng=random.Random(109+variant)
            for u in [-1.68,-.66,.66,1.68]:g.box(u,0,0,.047,.56,2.27,'c4b79d')
            for bay,(left,right) in enumerate([(-1.65,-.686),(-.635,.635),(.686,1.65)]):
                for level,h in enumerate([.095,.52,.945,1.37,1.795,2.22]):
                    if bay==1 and level in [2,3]:continue
                    g.box((left+right)/2,0,h,right-left,.55,.04,'cfc3ad')
                    if level==5 or (bay==1 and level==1):continue
                    for side in (-1,1):
                        u=left+.018
                        while u<right-.09:
                            w=rng.uniform(.025,.071);H=rng.uniform(.22,.357);d=rng.uniform(.14,.19);yy=side*(.251-d*.5-rng.uniform(.0,.025));u+=w*.5
                            c=rng.choice(palette);g.box(u,yy,h+.04,w,d,H,c)
                            g.box(u,yy,h+.04+H,w*.80,d*.87,.003,'d6cbb3')
                            g.box(u,yy+side*(d/2+.0007),h+.071,w*.79,.002,.029,'e0dbcd')
                            u+=w*.5+rng.uniform(.002,.014)
        place(key,g,furn,(x,y,F1));obstacle(x,y,F1,3.41,.59,2.27)
# Athletic flooring is a single textured top face with mipmapped markings.
g=Geo()
for a,b,v,V in [(11,63,5.8,30),(11.8,63,30,34.8),(11,63,34.8,35.8)]:
    g.mesh([(a,v,F2+.014),(b,v,F2+.014),(b,V,F2+.014),(a,V,F2+.014)],[(0,1,2,3)],'ffffff')
courtmat=bpy.data.materials.new('枫木拼板与嵌线');courtmat.use_nodes=True;nt=courtmat.node_tree;bs=nt.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.32
tex=nt.nodes.new('ShaderNodeTexImage');tex.image=bpy.data.images.load(str(out/'资产/枫木球场.jpg'));tex.image.pack();nt.links.new(tex.outputs[0],bs.inputs['Base Color'])
ob=g.object('L3_球场木地板',floors[2],courtmat);uv=ob.data.uv_layers.new()
for loop in ob.data.loops:
    p=ob.data.vertices[loop.vertex_index].co;uv.data[loop.index].uv=((p.x-11)/52,(p.y-5.8)/30)
# Paint is on wood. Recess the substrate below the playing surface to avoid depth conflict.
g=Geo()
for i in range(140):g.box(.9+i*.518,D/2,16.82,.153,D-4.5,.29,['aa8559','b18b61','af895f','a48056'][i%4])
g.object('Roof_木色吸声格栅',floors[2])
for x in [12.5,22.5,32.5,42.5,52.5,62.5]:
    for y in [9,17,25,33]:fixture(2,x,y,16.73)
for s in [-1,1]:
    bx=37+s*12.80;cy=20.8;z=F2+.014;rx=37+s*12.425
    g=Geo();g.box(bx,cy,z+2.9,.036,1.8,1.05,'dae6df');g.object('L3_透明篮板',floors[2],glass)
    g=Geo()
    for width,base,ht,thick in [(1.8,2.9,1.05,.035),(.59,3.05,.45,.034)]:
        for h in [base,base+ht-thick]:g.box(bx-s*.024,cy,z+h,.012,width,thick,white)
        for side in [-1,1]:g.box(bx-s*.024,cy+side*(width-thick)/2,z+base+thick,.012,thick,ht-2*thick,white)
    for yy in [-.64,.64]:
        g.rod((bx+s*.15,cy+yy,z+3.57),(bx+s*1.25,cy+yy,16.79),.057,frame)
        g.rod((bx+s*.15,cy+yy,z+3.57),(bx+s*2.38,cy+yy,16.79),.036,frame)
    g.box((bx+rx+s*.23)/2,cy,z+3.02,.15,.13,.055,'ae512d')
    for i in range(48):
        a,b=tau*i/48,tau*(i+1)/48
        g.rod((rx+.23*cos(a),cy+.23*sin(a),z+3.05),(rx+.23*cos(b),cy+.23*sin(b),z+3.05),.0095,'bb5b35',8)
    for j in range(4):
        for i in range(12):
            for k in [-1,1]:
                a=tau*(i+(j%2)*.5)/12;b=a+k*pi/12;r=.222-.023*j;R=r-.023
                g.rod((rx+r*cos(a),cy+r*sin(a),z+3.04-.095*j),(rx+R*cos(b),cy+R*sin(b),z+3.04-.095*(j+1)),.0048,'e4e0cf',6)
    g.object('L3_悬吊篮架与结网',floors[2],lac)
# Gangway, modular floating deck and low fenders parallel to the existing south bank.
phi=math.atan2(-.0887,1);ox=134;oy=122.85-.0887*ox
def shore(u,v,z):return (ox+cos(phi)*u-sin(phi)*v,oy+sin(phi)*u+cos(phi)*v,z)
def bank(g,n,c,m=matt,v=0,z=0):return g.object(n,c,m,shore(0,v,z),phi,False)
g=Geo()
for i in range(127):g.box((i-63)*.164,3.15,-.69,.156,2.25,.10,'9a8e75' if i%4 else 'a59981')
g.box(0,3.15,-1.02,20.86,2.20,.33,'54605d')
for u in [-9,-3,3,9]:g.rod((u,4.30,-.85),(u+.7,4.30,-.85),.1,'4b5350')
for i in range(30):
    t=i/29;u=-13.6+5.3*t;v=-.20+2.25*t;z=.11-.70*t
    g.box(u,v,z-.035,.20,1.13,.035,'aa9d82')
for offset in [-.54,.54]:
    for j in range(5):
        t=j/4;u=-13.6+5.3*t;v=-.20+2.25*t+offset;z=.11-.70*t
        g.rod((u,v,z),(u,v,z+.94),.023,zinc)
    g.rod((-13.6,-.2+offset,1.05),(-8.3,2.05+offset,.35),.031,zinc)
bank(g,'浮码头与接岸坡道',dock)
# An eight-station sweep shell. Hull and return lip have different surfaces and real thickness.
water=-.96;g=Geo();vs=[];faces=[];n=96;cross=20
for i in range(n+1):
    t=i/n;x=(t-.5)*17.5;w=.325*(sin(pi*t)**.62)+.012;draft=.255*(sin(pi*t)**.5)
    for j in range(2*(cross+1)):
        inner=j>cross;k=2*cross+1-j if inner else j;a=pi*k/cross
        vs.append((x,(w-(.009 if inner else 0))*cos(a),.165-draft*sin(a)+(.011 if inner else 0)))
stride=2*(cross+1)
for i in range(n):
    for j in range(stride):faces.append((i*stride+j,i*stride+(j+1)%stride,(i+1)*stride+(j+1)%stride,(i+1)*stride+j))
g.mesh(vs,[tuple(reversed(f)) for f in faces],'e7e7de');vboat=5.32
hull=bank(g,'艇壳_复合材料双层壳',boat,lac,vboat,water)
for p in hull.data.polygons:p.use_smooth=True
g=Geo()
for a,b in [(-8.72,-4.95),(4.95,8.72)]:
    for i in range(24):
        x=a+(b-a)*i/24;X=a+(b-a)*(i+1)/24
        w=lambda u:.325*max(0,cos(pi*u/17.5))**.62+.01
        g.mesh([(x,-w(x),.167),(X,-w(X),.167),(X,w(X),.167),(x,w(x),.167)],[(0,1,2,3)],'e2e4db')
for s in [-1,1]:
    for i in range(80):
        a=-8.72+17.44*i/80;b=a+17.44/80
        g.rod((a,s*(.325*cos(pi*a/17.5)**.62+.012),.172),(b,s*(.325*cos(pi*b/17.5)**.62+.012),.172),.012,'b1b7b4',8)
for i in range(8):
    x=(i-3.5)*1.22;s=(-1)**i
    for y in [-.085,.085]:g.box(x,y,.041,.53,.022,.033,zinc)
    # Two dished sitting pads over the wheel carriage, inclined foot stretcher and heel cups.
    for side in [-1,1]:
        g.rod((x,side*.082,.073),(x,side*.082,.099),.089,'353938',20,.082)
    g.box(x,.0,.061,.16,.29,.015,'474b48')
    g.mesh([(x+.33,-.16,.004),(x+.33,.16,.004),(x+.47,.16,.135),(x+.47,-.16,.135)],[(0,1,2,3)],'67685e')
    for yy in [-.083,.083]:
        for j in range(12):
            a=pi*j/12;b=pi*(j+1)/12
            g.rod((x+.35-.053*sin(a),yy+.049*cos(a),.052),(x+.35-.053*sin(b),yy+.049*cos(b),.052),.009,black,8)
        g.rod((x+.428,yy-.041,.106),(x+.428,yy+.041,.106),.011,'504e45',8)
    u=x+.02
    for dx in [-.28,.3]:g.rod((x+dx,s*.28,.14),(u,s*.81,.276),.017,zinc,12)
    g.rod((u,s*.81,.261),(u,s*.81,.346),.021,'557c83');g.rod((u-.036,s*.81,.344),(u+.036,s*.81,.344),.018,black)
    # Blades shipped parallel with hull when touring; dockside oars sit in separate cradles.
bank(g,'八座_脚撑滑轨与交替桨架',boat,metal,vboat,water)
g=Geo()
for i in range(8):
    side=1 if i<4 else -1;x=(i%4-1.5)*4.2;y=3.15+side*.62
    for dx in [-1,1]:g.box(x+dx,y,-.592,.11,.22,.15,frame)
    g.rod((x-1.85,y,-.416),(x+1.25,y,-.416),.027,black,12)
    g.rod((x-1.85,y,-.416),(x-1.48,y,-.416),.032,'bca275',12)
    g.mesh([(x+1.24,y-.027,-.413),(x+1.80,y-.094,-.402),(x+1.91,y+.088,-.39),(x+1.48,y+.13,-.389),(x+1.24,y+.027,-.405)],[(0,1,2,3,4)],'3d4f51')
bank(g,'八支单桨_码头支架',dock,lac)
# Reeds on the river side of the retaining wall, in irregular groups beyond the berth.
g=Geo();rng=random.Random(612)
for bankSide in [0,1]:
    for i in range(285):
        x=rng.uniform(-215,115);v=(.7 if not bankSide else 44.15)+rng.uniform(-.34,.38)
        if -20<x<17 and not bankSide:continue
        for j in range(rng.randint(8,20)):
            X=x+rng.uniform(-.32,.32);Y=v+rng.uniform(-.18,.18);z=-1.00;h=rng.uniform(.44,1.16);dx=rng.uniform(-.19,.19);dy=rng.uniform(-.13,.13)
            g.mesh([(X-.013,Y,z),(X+.015,Y,z),(X+dx*.4+.015,Y+dy*.35,z+h*.64),(X+dx,Y+dy,z+h),(X+dx*.4-.016,Y+dy*.35,z+h*.64)],[(0,1,2,4),(4,2,3)],rng.choice(['79794f','8b865d','777c52','96906b']))
bank(g,'朱雀河低岸草丛',dock)
# Seats, representative collision boxes and saved model-space cameras.
g=Geo()
for x,y,z,w,d,h in obs:g.box(x,y,z,w,d,h,'a7b5a8')
ob=g.object('家具净空代理',cols['Collision']);ob.hide_render=True;ob.display_type='WIRE';ob.hide_set(True)
views={
 '完整建筑':pose((-15,68,9.4),(33,20,7.5)),'一层休闲厅':pose((10,4.65,1.82),(29,13.2,1.36)),
 '窗边桌椅':pose((13.3,4.6,1.39),(15.5,6.3,.70)),
 '二层图书馆':pose((12.5,9,5.84),(29,16,5.45)),'阅读席':seatz[1][1],
 '通景书架':pose((24.5,10.1,5.42),(24.5,25,5.42)),
 '三层篮球场':pose((16.4,8.6,10.29),(44,23,11.2)),'篮架细部':pose((53,17.9,10.57),(49.6,20.8,11.86)),
 '去顶':pose((-4,-31,67),(36,20,7)),'纵剖面':pose((10,-63,26),(37,21,7.5))}
views['纸上光影']=pose((16,9,5.51),(19,3.5,5.34))
views['赛艇码头']=[three(shore(12,11.5,1.9)),three(shore(-2,3.5,-.55))]
views['赛艇器材']=[three(shore(3.4,3.75,.18)),three(shore(-1.3,vboat,-.86))]
views['朱雀河']=[three(shore(-8,19,.42)),three(shore(48,-6,3.4))]
views['雨后河岸']=[three(shore(-11,-1.9,1.75)),three(shore(23,7,-.6))]
g=Geo();g.box(L/2,D/2,0,L,.035,18,'b4684e');o=g.object('纵向剖切基准',cols['Section']);o.display_type='WIRE';o.hide_render=True;o.hide_set(True)
for name,(p,q) in views.items():
    cam=bpy.data.objects.new('09 '+name,bpy.data.cameras.new(name));cols['Cameras'].objects.link(cam)
    cv=lambda p:Vector((p[0],-p[2],p[1]));cam.location=cv(p);cam.rotation_euler=(cv(q)-cv(p)).to_track_quat('-Z','Y').to_euler();cam.data.lens=23 if name!='赛艇器材' else 33;cam.data.clip_start=.06;cam.data.clip_end=1600
# Indirect ceiling illumination for offline views.
for k,h in enumerate([3.83,8.28,16.65]):
    for x in (16,36,57):
        for y in (10,29):
            d=bpy.data.lights.new('室内面光','AREA');d.energy=460 if k<2 else 1300;d.shape='DISK';d.size=7;d.color=(1,.93,.82)
            o=bpy.data.objects.new('柔光反射',d);cols['Lighting'].objects.link(o);o.location=world(x,y,h)
scene['09 真实性']='三层用途由作者确认。家具排布、楼梯、净高、球场数量、码头坐标及艇内尺寸为展示推定。'
def export(name,objects):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(rt/name),use_selection=True,export_format='GLB',export_apply=False,export_cameras=False,export_lights=False,export_animations=False)
def metric_surface(name,file,repeat,rough):
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree
    bs=nt.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=rough
    t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(str(out/'资产'/file));t.image.pack()
    nt.links.new(t.outputs['Color'],bs.inputs['Base Color'])
    return m,repeat
concrete=metric_surface('09 清水混凝土模板','清水模板.jpg',(1.8,.90),.78)
stone=metric_surface('09 公共地面细粒石','细粒石地面.jpg',(1.2,1.2),.54)
renewed=[]
for c in (cols['Exterior'],*floors):
    for o in c.objects:
        if o.type!='MESH':continue
        wall=any(key in o.name for key in ['短端清水墙垛','另一侧端墙','洞口过梁'])
        floor='基板' in o.name or '公共楼板' in o.name
        if not wall and not floor:continue
        m,period=concrete if wall else stone;me=o.data;me.materials.clear();me.materials.append(m)
        uv=me.uv_layers.active or me.uv_layers.new(name='Metres')
        for poly in me.polygons:
            for li in poly.loop_indices:
                pos=o.matrix_world@me.vertices[me.loops[li].vertex_index].co
                x=pos.x-origin[0];y=pos.y-origin[1];u=x*cos(theta)+y*sin(theta);v=-x*sin(theta)+y*cos(theta)
                uv.data[li].uv=((v if wall else u)/period[0],(pos.z if wall else v)/period[1])
        if o.name.startswith('ZHC-004'):renewed.append(o)
source=[o for c in [*floors,cols['Structure'],cols['Stairs'],cols['Lighting']] for o in c.objects if o.type=='MESH' and not o.name.startswith('ZHC-004')]
export('juewen.glb',source+renewed);export('reading.glb',list(furn.objects));export('dock.glb',list(dock.objects));export('eight.glb',list(boat.objects))
for k in library:
    ob=library[k]
    if '书架' not in k:bevel(ob,.007)
for o in dock.objects:
    if '草丛' not in o.name:bevel(o,.008)
far=bpy.data.objects['CTX04 | 朱雀河远端水面'];old=far.data
wp=[far.matrix_world@v.co for v in old.vertices];A,B,C,Dv=wp[:4]
quad=[Vector((-344.9301,153.4587,-.96)),Vector((315.3647,94.891,-.96)),Vector((315.3647,139.6615,-.96)),Vector((-344.9301,198.5108,-.96))]
me=bpy.data.meshes.new('朱雀河两端无重叠接续')
points=[A,quad[0],quad[3],Dv,quad[1],B,C,quad[2]]
me.from_pydata([far.matrix_world.inverted()@p for p in points],[],[(0,1,2,3),(4,5,6,7)])
me.materials.append(old.materials[0]);far.data=me
export('river-ends.glb',[far])
scene.camera=bpy.data.objects['09 二层图书馆'];bpy.context.preferences.filepaths.save_version=0
bpy.data.texts.new('09 · 实时故事与楼层说明.json').from_string((rt/'story.json').read_text())
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Zhonghua_Campus_Phase09.blend'),compress=True)
save(rt/'特写机位.json',dict(views=views,seats=seatz,obstacles=obs,origin=origin,angle=theta,shore=shore(0,0,0),phi=phi,boatCenter=three(shore(0,vboat,water))))
rig=json.loads((rt/'机位与室内照明.json').read_text());rig['facades']['ZHC-004']=views['完整建筑'];save(rt/'机位与室内照明.json',rig)
# Remove superseded geometry from the two regional node trees, before BVH generation.
for file in ['plaza.glb','室内结构.glb','site.glb']:
    f=rt/file;b=(out.parent/'Phase08/实时'/file).read_bytes();length=struct.unpack_from('<I',b,12)[0]
    j=json.loads(b[20:20+length])
    for n in j['nodes']:
        if n.get('name') in old_names or n.get('name')==far.name or n.get('name') in {o.name for o in renewed}:n.pop('mesh',None)
    raw=json.dumps(j,ensure_ascii=False,separators=(',',':')).encode();raw+=b' '*(-len(raw)%4);tail=b[20+length:];f.write_bytes(struct.pack('<4sIIII',b'glTF',2,20+len(raw)+len(tail),len(raw),0x4e4f534a)+raw+tail)
save(out/'核验/替换记录.json',dict(retired=old_names,sharedMeshes=len(library),furniture=len(furn.objects),seats=sum(map(len,seatz)),shelfBays=21))
