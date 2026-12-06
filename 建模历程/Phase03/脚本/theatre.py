"""Theatre coordinates run from the service wing towards the foyer (+X), in metres."""
import math,json
from pathlib import Path
import bpy
from mathutils import Vector
from geometry import Builder, frame
from materials import surface, linear

I=frame((0,0))
GROUPS='Exterior Roof Structure Facade Lobby Auditorium Seats Stage Lighting Interior Section Cameras'.split()
def material(name,color,rough,metal=0,grain=.001,scale=110,**kw):
    m=surface(name,color,rough,metal,grain,scale,**kw);m.name='T3 '+name
    return m

def palette():
    stone=material('横纹浅米灰石板','c3b9a9',.68,grain=.0008,pattern='石材',course=.36,length=1.48)
    rot=next(n for n in stone.node_tree.nodes if n.type=='VECTOR_ROTATE');rot.inputs['Angle'].default_value=0
    wood=material('舞台与阶梯木面','967856',.53)
    nt=wood.node_tree;co=next(n for n in nt.nodes if n.type=='TEX_COORD')
    v=nt.nodes.new('ShaderNodeVectorMath');v.operation='MULTIPLY';v.inputs[1].default_value=(1.2,32,5);nt.links.new(co.outputs['Object'],v.inputs[0])
    noise=nt.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=1.6;nt.links.new(v.outputs[0],noise.inputs[0])
    r=nt.nodes.new('ShaderNodeValToRGB')
    for e,c in zip(r.color_ramp.elements,('735d46','ae9071')):e.color=linear(c)
    nt.links.new(noise.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
    cloth=material('炭灰座椅软包 · 方案色','44434a',.88,grain=.00045,scale=580)
    bs=cloth.node_tree.nodes['Principled BSDF'];bs.inputs['Sheen Weight'].default_value=.40
    m=dict(stone=stone,wood=wood,cloth=cloth,roof=material('浅灰屋面收边','aaa9a2',.78),wall=material('厅壁哑光灰 · 方案色','77777e',.83),ceiling=material('反声顶浅色面','deddd6',.79),floor=material('前厅浅石面','c5bca9',.49,pattern='铺装',length=1.22,course=.64),metal=material('深灰阳极铝','474c4d',.35,.69,.0002),rail=material('扶手拉丝不锈钢','92938b',.33,.78,.0002),dark=material('舞台深色界面','292a30',.88),glass=material('低铁中空玻璃','edf4f2',.045,grain=0),lamp=material('乳白漫射面','f8f3e7',.42,grain=0),concrete=material('哑光混凝土','bab8ae',.76))
    b=m['glass'].node_tree.nodes['Principled BSDF'];b.inputs['Transmission Weight'].default_value=.98;b.inputs['IOR'].default_value=1.48
    b=m['lamp'].node_tree.nodes['Principled BSDF'];b.inputs['Emission Color'].default_value=(1,.95,.84,1);b.inputs['Emission Strength'].default_value=2.2
    return m

class Parts:
    def __init__(self,m,groups):
        self.m=m;self.groups=groups;self.batches={}
    def b(self,g):
        if g not in self.batches:
            class Origin:location=(0,0,0)
            self.batches[g]=Builder(Origin())
        return self.batches[g]
    def box(self,g,n,mat,x1,y1,x2,y2,z1,z2):
        self.b(g).box(n,self.m[mat],I,x1,y1,x2,y2,z1,z2)
    def mesh(self,g,n,m,v,f):self.b(g).mesh(n,self.m[m],v,f)
    def beam(self,g,n,m,a,b,w,h=None):self.b(g).beam(n,self.m[m],a,b,w,h)
    def slab(self,g,n,m,ring,z,h,holes=()):self.b(g).slab(n,self.m[m],ring,z,h,holes)
    def loft(self,g,n,m,loops):
        vs=[v for loop in loops for v in loop];k=len(loops[0]);end=len(vs)-k
        fs=[tuple(reversed(range(k))),tuple(range(end,end+k))]
        for i in range(len(loops)-1):
            a=i*k;fs.extend((a+j,a+(j+1)%k,a+k+(j+1)%k,a+k+j) for j in range(k))
        self.mesh(g,n,m,vs,fs)
    def finish(self):
        import bmesh
        for group,b in self.batches.items():
            coll,parent=self.groups[group]
            for (name,m),(vs,fs) in b.parts.items():
                d=bpy.data.meshes.new(name);d.from_pydata(vs,[],fs);d.materials.append(m);d.update()
                bm=bmesh.new();bm.from_mesh(d);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bm.to_mesh(d);bm.free()
                o=bpy.data.objects.new(name,d);coll.objects.link(o);o.parent=parent;o['part']=group
                if name.startswith('L2'):o['level']=2
                if group in ('Lobby','Seats','Auditorium','Stage','Interior'):o['basis']='设计图复原；建成配置待核'
def roof(x):return 11.22+6.68*(max(0,(x-26.7)/39.5))**1.65
def soffit(x):return 6.35+5.5*(max(0,(x-30)/36.2))**1.64
def inner_edge(x):
    return 3.05+abs(x-37)*(.055 if x>37 else .14)
def glazed(p,name,x1,x2,y,z1,z2,skip=None):
    n=max(1,round((x2-x1)/1.43));dx=(x2-x1)/n
    for i in range(n):
        a=x1+i*dx;b=a+dx
        if skip and skip[0] <= (a+b)/2 <= skip[1]:
            # Public doors in their open demonstration position.
            for u in (a+.018,b-.055):
                p.box('Facade',name+' 开启门扇','glass',u,y-1.08,u+.035,y,z1,z1+2.55)
                p.box('Facade',name+' 门边框','metal',u-.012,y-1.09,u+.044,y-1.04,z1,z1+2.55)
            p.box('Facade',name+' 上亮','glass',a,y,b,y+.03,z1+2.58,z2)
        else:p.box('Facade',name+' 固定玻璃','glass',a+.028,y,b-.028,y+.025,z1,z2)
        p.box('Facade',name+' 铝压盖','metal',a-.028,y-.029,a+.028,y+.07,z1,z2)
    for z in (z1+.025,z2-.04):p.box('Facade',name+' 水平压条','metal',x1,y-.02,x2,y+.06,z,z+.034)
def shell(p):
    B=p.box
    # Retain the surveyed low wing components from Phase02. Stage tower is now hollow.
    B('Roof','塔顶盖板','roof',12,0,26.7,30.4,17.59,17.91)
    B('Structure','舞台塔后墙','stone',12,0,12.38,30.4,.08,17.62)
    for y in (0,30.02):B('Structure','塔体侧墙','stone',12,y,26.7,y+.38,.08,17.62)
    B('Structure','舞台口上方塔壁','stone',26.32,0,26.7,30.4,10.82,17.72)
    xs=[26.7+i*39.5/48 for i in range(49)]
    p.loft('Roof','上扬屋盖 · 连续变截面','roof',[[(x,y,roof(x)+dz) for y,dz in [(0,-.29),(30.4,-.29),(30.4,0),(0,0)]] for x in xs])
    for y in (0,30.06):
        p.loft('Structure','观众厅曲线檐侧墙','stone',[[(x,y,.09),(x,y+.34,.09),(x,y+.34,roof(x)-.14),(x,y,roof(x)-.14)] for x in xs])
    B('Structure','曲面端部高墙','stone',65.85,0,66.2,30.4,11.1,17.90)
    # Split a former solid facade prism into skins, soffits, and floor slabs.
    for z,t in ((3.05,7.4),(7.91,11.20)):
        B('Facade','广场沿街石墙带','stone',12,47.13,60,47.50,z,t)
        B('Facade','侧翼洞口石材翻边','stone',12,46.66,60,47.14,z,z+.16)
    glazed(p,'侧翼首层',12.35,59.78,46.84,.16,3.07)
    glazed(p,'水平窄窗',12.35,59.78,47.03,7.39,7.93)
    B('Roof','临街翼平屋盖','roof',12,30.38,60,47.48,10.94,11.20)
    for x in (12,59.72):B('Facade','低翼端墙','stone',x,30.40,x+.28,47.5,.12,11.18)
    B('Interior','侧翼背界','concrete',12,30.4,60,30.68,.12,10.96)
    B('Interior','侧翼首层地板','floor',12,30.41,60,47.47,.095,.16)
    B('Interior','L2 侧翼楼板','floor',12,30.41,60,47.16,4.24,4.48)
    outline=[(66.18,-3.9),(81,-3.9),(81,52.1),(60,52.1),(60,30.4),(66.18,30.4)]
    p.slab('Roof','门厅屋面','roof',outline,11.16,11.45)
    for a,b in zip(outline,outline[1:]+outline[:1]):
        if a[0]==b[0]==66.18:continue  # shared partition has a documented central portal
        q=Vector(b)-Vector(a);L=q.length;g=frame(a,math.atan2(q.y,q.x))
        p.b('Facade').box('悬挑前厅石材封边',p.m['stone'],g,0,0,L,.32,3.50,11.32)
    p.slab('Facade','悬挑底板','concrete',[(60,47.8),(81,47.8),(81,52.1),(60,52.1)],3.49,3.76)
    B('Facade','右墙与挑檐下缘','stone',78.34,-3.90,81,47.8,3.49,3.74)
    B('Facade','前厅背墙','stone',66,-3.9,81,-3.58,.12,3.51)
    # Front public entry (A497-02, P06). Portal centre is at the middle of a glazed bay.
    glazed(p,'公共主入口',64.3,78.50,47.86,.18,3.51,skip=(70.1,73.0))
    B('Facade','入口西侧实墙','stone',60,47.60,64.30,47.96,.13,3.51)
    for i in range(31):
        y=-3.58+i*(51.44/31)
        B('Facade','门厅长侧玻璃','glass',78.52,y+.028,78.55,y+51.44/31-.028,.18,3.51)
        B('Facade','门厅长侧竖梃','metal',78.48,y-.03,78.60,y+.03,.18,3.51)
    p.slab('Lobby','门厅通行地坪','floor',[(60,30.4),(66.2,30.4),(66.2,-3.58),(78.55,-3.58),(78.55,48.2),(60,48.2)],.09,.18)
    B('Lobby','L2 前厅夹层','floor',66.20,-3.6,71.4,30.4,4.24,4.48)
    B('Lobby','L2 楼梯上端走廊','floor',71.4,10.22,75.4,12.0,4.24,4.48)
    for y in (12.,):
        p.beam('Lobby','夹层栏杆','rail',(71.4,y,5.50),(75.4,y,5.50),.046)
    for y1,y2 in [(-3.6,10.22),(12.,30.4)]:
        B('Lobby','L2 夹层实栏板','floor',71.25,y1,71.4,y2,4.47,5.50)
    B('Lobby','门厅高窗下墙','ceiling',65.89,17.9,66.2,30.4,.15,11.18)
    B('Lobby','公共竖井围护','ceiling',77.5,-3.58,80.8,-.55,.18,11.16)
    B('Lobby','电梯门及门套 · 图示位置','metal',77.47,-2.98,77.5,-1.16,.18,2.41)
    for i in range(3):B('Exterior','入口铺石浅级','floor',64.2,48.0+i*.38,78.5,48.38+i*.38,.075,.18-i*.032)
    # U stair wraps a round-ended intermediate landing (A497-02/03, CC&CB 09/10).
    h=(4.48-.18)/26;run=.34; south=5.8;north=south+13*run
    for i in range(13):
        for a,b,y1,y2,z in [(73.4,75.34,north-(i+1)*run,north-i*run,.18+(i+1)*h),(71.42,73.34,south+i*run,south+(i+1)*run,.18+(14+i)*h)]:
            B('Lobby','双跑石阶','floor',a,y1,b,y2,z-.24,z)
    arc=[(73.38+1.96*math.cos(math.pi*i/40),south-1.96*math.sin(math.pi*i/40)) for i in range(41)]
    p.slab('Lobby','半圆形转向平台','floor',arc,.18,.18+13*h)
    for x1,x2,zsouth,znorth in [(73.4,75.34,2.33,.18),(71.42,73.34,2.33,4.48)]:
        p.loft('Lobby','楼梯整浇斜底板','floor',[[(x,y,z) for y,z in [(south,zsouth-.30),(north,znorth-.30),(north,znorth),(south,zsouth)]] for x in (x1,x2)])
    for i in range(40):
        a,b=arc[i:i+2];p.beam('Lobby','圆弧平台扶手','rail',(*a,3.35),(*b,3.35),.045)
        if i%8==0:p.beam('Lobby','扶手立杆','rail',(*a,2.32),(*a,3.35),.032)
    for x,z0,z1 in [(75.34,2.33,.18),(71.42,2.33,4.48)]:
        p.beam('Lobby','楼梯斜扶手','rail',(x,south,z0+1.02),(x,north,z1+1.02),.049)
        for j in (0,4,8,13):
            y=south+j*run;z=z0+(z1-z0)*j/13;p.beam('Lobby','梯侧立杆','rail',(x,y,z),(x,y,z+1.02),.033)
    B('Lobby','楼梯中脊','floor',73.32,south,73.43,north,2.33,3.30)

def auditorium(p):
    B=p.box
    xs=[12.4,24,30,36.5,46,55,62,66.0]
    for near in (True,False):
        loops=[]
        for x in xs:
            edge=inner_edge(x) if x>=24 else inner_edge(24)+.75
            y=edge if near else 30.4-edge;d=-.25 if near else .25
            loops.append([(x,y,-1.85),(x,y+d,-1.85),(x,y+d,soffit(x)+.15),(x,y,soffit(x)+.15)])
        p.loft('Auditorium','折线厅壁与舞台侧壁','wall',loops)
    xs=[26.5+i*(39.7/48) for i in range(49)]
    p.loft('Roof','曲面反声顶','ceiling',[[(x,y,soffit(x)+dz) for y,dz in [(2.5,0),(27.9,0),(27.9,.15),(2.5,.15)]] for x in xs])
    for y in (9.1,21.3):
        # In the design a pair of circular luminous openings is inset into the ceiling.
        x=42.6;verts=[(x+2.15*math.cos(i*math.tau/80),y+2.15*math.sin(i*math.tau/80),soffit(x+2.15*math.cos(i*math.tau/80))-.035) for i in range(80)]
        p.mesh('Lighting','圆形漫射灯面 · 设计图','lamp',verts+[(x,y,soffit(x)-.039)],[(80,i,(i+1)%80) for i in range(80)])
    for y1,y2 in [(3.3,8.05),(22.35,27.1)]:
        B('Auditorium','厅尾侧门过梁','wall',61.9,y1,62.25,y2,6.95,12.3)
    B('Auditorium','厅尾控制区前壁','wall',61.9,8.05,62.25,22.35,4.48,9.00)
    B('Auditorium','控制室观察窗','glass',62.08,8.05,62.12,22.35,9.,10.)
    B('Auditorium','观察窗上方墙面','wall',61.9,8.05,62.25,22.35,10.,12.45)
    B('Interior','上层公共前室楼板','floor',60.65,3.35,66.23,27.05,4.22,4.48)
    # Rear central vestibule entrance in A497-03. Paired exits flank the control booth.
    for y1,y2 in [(0,13),(17.5,30.4)]:B('Interior','前厅与座厅间隔墙','ceiling',65.91,y1,66.2,y2,.18,11.2)
    B('Interior','层间开口顶梁','ceiling',65.91,13,66.2,17.5,7.05,11.2)
    B('Stage','舞台结构与台唇','dark',12.33,4.9,24.65,25.5,-1.78,.075)
    B('Stage','舞台木地板','wood',12.34,4.91,24.65,25.49,.075,.15)
    B('Stage','舞台背景','dark',12.39,4.75,12.55,25.65,.15,12.3)
    B('Stage','台前横向通道','wood',24.65,3.60,27.23,26.8,-1.96,-1.55)
    for x in [15.1,17.6,20.1,22.6]:
        p.beam('Structure','台塔吊杆 · 剖面可读','metal',(x,4.9,7.30),(x,25.5,7.30),.06)
        for y in [5.3,15.2,25.1]:p.beam('Structure','吊杆悬索','metal',(x,y,7.30),(x,y,14.2),.011)
    rows=[]
    schedule=json.loads((Path(__file__).resolve().parents[1]/'资料/座区排布.json').read_text())['rows']
    for i,layout in enumerate(schedule):
        if i<8:x=27.76+i*1.09;z=-1.55+.132*i
        else:x=38.57+(i-8)*1.09;z=-.06+.218*(i-8)
        y=inner_edge(x);n=layout['count']
        B('Auditorium','木饰面阶梯排台','wood',x-.54,y-.04,x+.551,30.44-y,z-.32,z)
        # Traverse side aisles in half risers over the steepest rows.
        for a,b in [(y,y+1.24),(30.4-y-1.24,30.4-y)]:
            B('Auditorium','走道半级踏步','wood',x+.011,a,x+.55,b,z,z+.109)
        for j in range(n):rows.append((x,layout['first_y']+j*(layout['last_y']-layout['first_y'])/(n-1),z))
    B('Auditorium','座区之间横通道','wood',35.94,3.0,38.04,27.4,-.86,-.58)
    # Transition treads either side of the cross aisle.
    for i in range(3):B('Auditorium','横通道后缘过渡级','wood',37.05+i*.33,3.05,37.38+i*.33,27.35,-.58,-.58+(i+1)*.132)
    B('Auditorium','末排与前室接驳','wood',60.90,4.4,61.91,26.0,4.15,4.48)
    return rows

def seats(group,m,rows):
    import bmesh
    bm=bmesh.new()
    def part(size,loc,mat,bevel,tilt=0):
        temp=bmesh.new();bmesh.ops.create_cube(temp,size=1)
        for v in temp.verts:
            x,y,z=[v.co[j]*size[j] for j in range(3)]
            v.co=(x+z*tilt+loc[0],y+loc[1],z+loc[2])
        bmesh.ops.bevel(temp,geom=temp.edges[:],offset=bevel,segments=4,affect='EDGES')
        for f in temp.faces:f.material_index=mat;f.smooth=True
        tmp=bpy.data.meshes.new('part');temp.to_mesh(tmp);bm.from_mesh(tmp);temp.free();bpy.data.meshes.remove(tmp)
    part((.415,.451,.109),(-.04,0,.435),0,.042)
    # Bent upholstered back follows a shallow U in plan. Closed section, rolled upper corners.
    rings=[]
    for j in range(19):
        t=-1+j/9;y=t*.238;xx=.171-.118*abs(t)**2.7
        v=[bm.verts.new((xx+dx+tilt,y,z)) for dx,tilt,z in [(-.034,0,.40),(.033,0,.40),(.038,.07,.863),(.024,.07,.886),(-.019,.07,.89),(-.037,.07,.865)]]
        rings.append(v)
    for j in range(18):
        for i in range(6):
            f=bm.faces.new([rings[j][i],rings[j][(i+1)%6],rings[j+1][(i+1)%6],rings[j+1][i]]);f.smooth=True
    bm.faces.new(rings[0]);bm.faces.new(list(reversed(rings[-1])))
    for y in (-.235,.235):
        part((.34,.042,.063),(-.035,y,.625),0,.018)
        part((.043,.036,.234),(.047,y,.508),2,.007)
    for x in (-.14,.134):
        for y in (-.178,.178):part((.044,.042,.386),(x,y,.193),1,.006)
    for v in bm.verts:v.co.y*=1.10
    d=bpy.data.meshes.new('共享座椅 · 弧背扶手坐垫四足');bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bm.to_mesh(d);bm.free();d.update()
    for key in ('cloth','wood','metal'):d.materials.append(m[key])
    coll,parent=group
    for i,pos in enumerate(rows):
        o=bpy.data.objects.new('席位 %04d'%(i+1),d);coll.objects.link(o);o.parent=parent;o.location=pos
    parent['count_model_only']=len(rows);parent['prototype']='All seats share one mesh; row pitch and upholstery are inferred.'
