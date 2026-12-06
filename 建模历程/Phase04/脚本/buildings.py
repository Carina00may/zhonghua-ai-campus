from common import *
import bmesh
def dwellings():
    """Replace the photographed entrance elevation. Reconstruct piers lost in Phase03 boolean."""
    stone=old('暖砂色露骨料'); white=old('浅灰烤漆金属'); aluminium=old('阳极氧化铝')
    cream=material('香槟色阳台护栏','b7aa87',.47,.56)
    for code,index,div,entrance in [('ZHC-006',2,11,9),('ZHC-007',4,6,5)]:
        r=roots[code]; b=Builder(r);F,L=edge(code,index); H=assets[code]['design_height_m']
        male=code.endswith('6');color=old('暖金窗框' if male else '青灰窗框')
        O=Vector(F(0,0));U=Vector(F(1,0))-O;V=Vector(F(0,1))-O
        for o in list(r.children):
            if o.type!='MESH':continue
            n=o.name
            if any(s in n for s in ('P33','P36','入口','院口实景','通高露骨料墙垛')) and '院口顶板' not in n:
                remove(o);continue
            if any(s in n for s in ('屋面','楼梯','P27','可见楼板')):continue
            # Source batches contain detached components. Discard whole islands by centre.
            bm=bmesh.new();bm.from_mesh(o.data);seen=set();kill=[]
            for v in bm.verts:
                if v in seen:continue
                island=[v];seen.add(v)
                for a in island:
                    for e in a.link_edges:
                        other=e.other_vert(a)
                        if other not in seen:seen.add(other);island.append(other)
                p=sum((Vector((o.matrix_world@a.co)[:2]) for a in island),Vector((0,0)))/len(island)-O
                if -.01<=p.dot(U)<=L+.01 and -2.2<p.dot(V)<2.81:kill+=island
            if kill:bmesh.ops.delete(bm,geom=kill,context='VERTS');bm.to_mesh(o.data);o.data.update()
            bm.free()
            if not len(o.data.polygons):remove(o)
        for idx,G,S in edges(assets[code]['footprints_m'][0]):
            if idx==index:continue
            count=max(1,round(S/(6.25 if male else 5.75)));span=S/count
            for i in range(count):b.box('修复通高露骨料墙垛',stone,G,i*span,-.11,i*span+span*(.31 if male else .34),.31,.12,H)
        span=L/div;dh=(H-.19)/6
        for j in range(div):
            x=j*span;right=x+span-.03;l=x+span*(.29 if male else .31)
            b.box('入口翼通高墙垛',stone,F,x,-.23,l,1.10,.14,H)
            # Photo 35: one teal glazed bay on the corner side of the door.
            for k in range(6):
                z=.18+k*dh;t=z+dh
                if k==0 and j==entrance:
                    b.box('公共门厅地面',old('公共空间地坪'),F,l,-1.25,right,3.35,.11,.185)
                    b.box('门厅后部界面',stone,F,l,3.26,right,3.4,.18,t)
                    for a in (l,right-.55):glaz(b,F,a,a+.55,.15,.18,t-.20,color,1)
                    b.box('入口上楣',stone,F,l,-.01,right,.61,t-.23,t)
                elif k and (male and j!=div-1 or not male and j==entrance):
                    depth=.98
                    b.box('敞开阳台楼面',stone,F,l,-depth,right,1.10,z-.04,z+.15)
                    if male:
                        front=[(l,-depth+.22),((l+right)/2,-depth-.095),(right,-depth+.22)]
                        strip(b,'折面阳台金属实栏板',white,F,front,.075,z+.14,z+.98)
                        strip(b,'折面栏顶细扶手',aluminium,F,front,.035,z+1.085,z+1.12)
                        for end in (l,right-.065):
                            b.box('阳台侧封板',white,F,end,-depth+.22,end+.065,.12,z+.14,z+.98)
                            for i in range(15):b.box('侧面水平细肋',aluminium,F,end-.012,-depth+.22,end+.078,.07,z+.19+i*.052,z+.205+i*.052)
                        for u in (l+.06,(l+right)/2,right-.06):
                            tube(b,'栏顶连接柱',aluminium,(*F(u,-depth+(.22 if u!=(l+right)/2 else -.095)),z+.96),(*F(u,-depth+(.22 if u!=(l+right)/2 else -.095)),z+1.11),.018)
                    else:
                        for a,c in [((l,-depth),(right,-depth)),((l,-depth),(l,.40)),((right,-depth),(right,.40))]:
                            for i in range(math.ceil(math.dist(a,c)/.12)+1):
                                f=i/math.ceil(math.dist(a,c)/.12);p=F(a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f)
                                b.beam('五层阳台竖栏',cream,(*p,z+.15),(*p,z+1.11),.024)
                            b.beam('五层阳台侧扶手',cream,(*F(*a),z+1.11),(*F(*c),z+1.11),.042)
                    glaz(b,F,l+.05,right-.04,.59,z+.16,t-.20,color)
                else:
                    b.box('窗下槛',stone,F,l,-.02,right,.30,z,z+.35)
                    glaz(b,F,l,right,.19,z+.35,t-.22,old('青灰窗框') if j==div-1 else color)
                b.box('入口翼层间梁',stone,F,l,.05,right,.94,t-.23,t)
                if k or j!=entrance:b.box('窗后遮挡',old('室内暖白'),F,l,1.42,right,1.49,z+.16,t-.19)
        b.finish();r['phase04_evidence']='P35 P36' if male else 'P27 P33';r['entrance_storeys_visible']=6
        r['phase04_entry_xy']=F((entrance+.65)*span,-.40)
def hall_end():
    r=roots['ZHC-004'];b=Builder(r);F=jf;D=math.dist(jring[0],jring[1]);L=math.dist(jring[0],jring[3]);wall=old('清水混凝土');trim=old('深灰窗框');al=old('阳极氧化铝')
    remove(next(o for o in r.children if '大跨实墙端板' in o.name))
    b.box('另一侧端墙',wall,F,L-.46,.02,L,D-.02,.12,17.89)
    # P18: broad opaque piers around narrow stacked reveals and a recessed ground opening.
    for k in range(4):
        z=.12+k*4.44;top=min(17.89,z+4.44)
        gaps=[(10.3,10.48),(17.35,17.54),(22.1,22.30),(27.8,28.0)] if k!=2 else [(14.35,15.2),(18.1,18.95),(21.85,22.7)]
        if k==0:gaps+=[(29.3,32.3)]
        last=.02
        for a,c in sorted(gaps):
            b.box('短端清水墙垛',wall,F,0,last,.46,a,z,top)
            h=3.05 if k==0 and c-a>2 else 2.7
            b.box('洞口过梁',wall,F,0,a,.46,c,z+h,top)
            b.box('洞口暗色内衬',trim,F,.42,a,.45,c,z,z+h)
            last=c
        b.box('短端清水墙垛',wall,F,0,last,.46,D-.02,z,top)
    for y in (5.95,6.23):
        tube(b,'檐下雨水管',al,(*F(-.11,y),.14),(*F(-.11,y),17.72),.087,sides=16)
        for i in range(1,8):b.box('管箍支座',trim,F,-.20,y-.10,.03,y+.10,i*2.16,i*2.16+.045)
    b.finish()
def siwei():
    r=roots['ZHC-002'];b=Builder(r)
    rr=[worldpixel(*p) for p in [(912,450),(1010,469),(1000,573),(899,563)]]
    cen=sum(map(Vector,rr),Vector((0,0)))/4
    def xy(u,v):
        a=Vector(rr[0]).lerp(Vector(rr[1]),u);c=Vector(rr[3]).lerp(Vector(rr[2]),u)
        return tuple(cen+(a.lerp(c,v)-cen)*.78)
    steel=material('活动厅深灰钢材','70736f',.54,.42)
    # Direct views V2-50/62 show the lower chord above the ground-floor glazing.
    for v in (.19,.50,.81):
        for z in (3.48,4.09):b.beam('活动厅通透桁架弦杆',steel,(*xy(.015,v),z),(*xy(.985,v),z),.12,.14)
        for j in range(12):b.beam('活动厅交替腹杆',steel,(*xy(.015+.97*j/12,v),3.52 if j%2==0 else 4.06),(*xy(.015+.97*(j+1)/12,v),4.06 if j%2==0 else 3.52),.086,.092)
    for u in (.18,.39,.60,.81):b.beam('活动厅次梁',steel,(*xy(u,.02),4.07),(*xy(u,.98),4.07),.095,.13)
    for u in (.28,.48,.68):
        for v in (.35,.54):
            p=xy(u,v);place(b,'公共活动厅方凳',old('浅灰矿物墙面'),I,*p,.18,.52,.52,.44)
    b.finish()

def dining():
    r=roots['ZHC-003'];b=Builder(r);F,L=edge('ZHC-003',5)
    mint=old('餐厅绿窗框');white=old('室内暖白');stone=old('公共空间地坪')
    # Hall behind the P41 column line, parallel to the documented pool gallery.
    b.box('P41 大厅水磨石地坪',stone,F,2.3,20.2,L-2.3,27.4,.181,.199)
    for i in range(10):
        x=2.4+(L-4.8)*i/10;w=(L-4.8)/10
        b.box('P41 白色吸声顶板',white,F,x,20.3,x+w-.13,27.3,4.25,4.32)
        b.box('P41 顶棚绿色分带',mint,F,x+w-.13,20.3,x+w,27.3,4.255,4.32)
    for i in range(4):
        x=5.0+i*3.65
        b.box('P41 公共休息长凳面',white,F,x,22.2,x+2.74,22.74,.59,.70)
        for a in (x+.11,x+2.25):b.box('P41 长凳落地支承',stone,F,a,22.22,a+.38,22.70,.20,.60)
    b.finish()
    for name,p,e,size,root in [('思危楼天光补光',(-65.3,10.9,3.4),1600,11,roots['ZHC-002']),('公共厅反射补光',(*F(14,23.6),3.95),1700,9,r)]:
        d=bpy.data.lights.new(name,'AREA');o=bpy.data.objects.new(name,d);root.users_collection[0].objects.link(o);o.location=p;d.energy=e;d.size=size;o['purpose']='室内自然光预览的虚拟补光'

def teaching_front():
    r=roots['ZHC-001'];F,L=edge('ZHC-001',2);b=Builder(r)
    O=Vector(F(0,0));U=Vector(F(1,0))-O;V=Vector(F(0,1))-O
    legacy=('外廊地坪与薄檐','连续窗顶过梁','砂色框柱','首层外廊柱','独立中空玻璃外片','压条与胶缝','竖梃与窗扇','框顶及下槛','上亮横档','入口拉手','拉手支座','栏杆扶手','栏杆横档','栏杆立柱')
    for ob in list(r.children):
        if ob.type!='MESH' or ob.get('component') not in legacy:continue
        bm=bmesh.new();bm.from_mesh(ob.data);seen=set();kill=[]
        for v in bm.verts:
            if v in seen:continue
            island=[v];seen.add(v)
            for a in island:
                for e in a.link_edges:
                    c=e.other_vert(a)
                    if c not in seen:seen.add(c);island.append(c)
            p=sum((Vector((ob.matrix_world@v.co)[:2]) for v in island),Vector((0,0)))/len(island)-O
            if .01<p.dot(U)<L-.01 and -1.1<p.dot(V)<2.14:kill+=island
        if kill:bmesh.ops.delete(bm,geom=kill,context='VERTS');bm.to_mesh(ob.data);ob.data.update()
        bm.free()
    sand=old('教学楼砂色端墙');m=old('阳极氧化铝');glass=old('中性低铁建筑玻璃');H=17.65;end=L*.81
    for k in range(1,4):
        z=.12+k*(H-.12)/4;t=.12+(k+1)*(H-.12)/4
        b.box('P47 南面连续楼板前沿',m,F,0,-.34,end,.41,z,z+.26)
        b.box('P47 东端连续砂色实墙',sand,F,end,-.20,L,.28,z,t)
        glaz(b,F,.10,end-.08,.05,z+.26,t-.21,m,15)
        for h in (z+1.05,z+2.99):b.box('P47 通长水平窗梃',m,F,0,-.034,end,.113,h,h+.085)
        b.box('P47 外廊后壁',old('室内暖白'),F,.1,3.0,end-.1,3.13,z+.21,t-.21)
        for j in range(6):b.box('P47 走廊后侧开间',sand,F,j*end/6,1.75,j*end/6+.23,3.07,z+.2,t-.20)
    b.box('P47 首层深门厅顶',sand,F,0,-.25,L,3.4,4.25,4.52)
    for u in (0,end*.32,end*.63,end-.4):b.box('P47 首层柱',sand,F,u,.06,u+.42,.66,.16,4.33)
    glaz(b,F,end*.64,end+2.1,2.4,.19,4.20,m,8)
    glaz(b,F,end+2.12,L,1.54,.19,4.20,m,4)
    for i in range(78):
        u=1.6+i*(end*.54)/77;b.box('P47 首层通透格栅',m,F,u,.92,u+.033,1.02,.75,3.60)
    for i in range(14):b.box('P47 格栅横枨',m,F,1.6,.94,1.6+end*.54,1.025,.76+i*.214,.79+i*.214)
    b.box('P47 格栅下槛',sand,F,1.45,.92,1.68+end*.54,1.23,.18,.76)
    b.slab('P47 曲边门前草带',old('草坪'),[F(u,v) for u,v in [(-.1,-.3),(end*.61,-.3),(end*.61,-2.2),(end*.57,-3.7),(end*.49,-4.5),(0,-4.5)]],.091,.145)
    b.box('P47 石铺入口',old('浅灰板铺步道'),F,end*.61,-4.25,L,2.4,.093,.179)
    b.slab('P47 扇铺前场',bpy.data.materials['04 · 扇弧小料石'],[F(u,v) for u,v in [(0,-4.55),(end*.49,-4.55),(end*.61,-2.3),(end*.61,-4.26),(L,-4.26),(L,-6.55),(0,-6.55)]],.093,.148)
    b.finish()
def short_end():
    """P48 shows daylight and a flight behind the bottom of the southern wing's sand-coloured end."""
    r=roots['ZHC-001'];F,L=edge('ZHC-001',3)
    o=next(o for o in r.children if o.get('component')=='右翼砂色端墙')
    bm=bmesh.new();bm.from_mesh(o.data)
    # This mesh is four independent wall panels. Keep the three upper wall panels exactly.
    # The bottom vertices of the next panel also lie below 4.70. Remove only the low island.
    first=min(bm.verts,key=lambda v:(o.matrix_world@v.co).z);island=[first];seen={first}
    for v in island:
        for e in v.link_edges:
            w=e.other_vert(v)
            if w not in seen:seen.add(w);island.append(w)
    bmesh.ops.delete(bm,geom=island,context='VERTS');bm.to_mesh(o.data);bm.free();o.data.update()
    b=Builder(r);sand=old('教学楼砂色端墙');metal=old('阳极氧化铝')
    for x in (0,L*.71-.42):b.box('P48 端墙落地边柱',sand,F,x,.02,x+.42,.55,.17,4.57)
    b.box('P48 架空端墙下缘',sand,F,0,.02,L*.71,.36,3.75,4.60)
    for j in range(19):
        u=.63+j*.30;z=.18+(j+1)*3.48/19
        b.box('P48 廊内可见梯段',sand,F,u,1.13,u+.302,2.58,z-.15,z)
    for v in (1.18,2.51):
        b.beam('P48 端廊梯扶手',metal,(*F(.65,v),1.23),(*F(6.31,v),4.52),.044)
        for j in range(0,19,3):
            z=.18+(j+1)*3.48/19;tube(b,'P48 梯栏支点',metal,(*F(.70+j*.30,v),z),(*F(.70+j*.30,v),z+.89),.019)
    b.box('P48 梯上可见转台',sand,F,6.33,1.12,7.67,2.60,3.50,3.67);b.finish()
