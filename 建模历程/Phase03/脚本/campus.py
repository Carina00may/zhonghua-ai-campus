"""Photograph-supported revisions to the Phase02 campus."""
import bpy,math,bmesh
from mathutils import Vector
from geometry import Builder,edges,frame
from theatre import material

def subtract(obj, cutter):
    mod=obj.modifiers.new('局部构件开口','BOOLEAN');mod.operation='DIFFERENCE';mod.solver='EXACT';mod.object=cutter
    bpy.context.view_layer.objects.active=obj;bpy.ops.object.modifier_apply(modifier=mod.name)
def cutter(G,x,y,w,d,z,h):
    a=G(x,y);q=G(x+1,y);bpy.ops.mesh.primitive_cube_add(size=1,location=(*a,(z+h)/2))
    o=bpy.context.object;o.scale=(w,d,h-z);o.rotation_euler.z=math.atan2(q[1]-a[1],q[0]-a[0]);bpy.context.view_layer.update()
    return o
def terrain(F):
    hole=cutter(F,43.4,15.2,40,24.9,-5,.7)
    for ob in list(bpy.context.scene.objects):
        if ob.name.startswith(('LAND · 地块','LAND · 校内','PUBLIC · 步行铺装 / campus')):subtract(ob,hole)
    bpy.data.objects.remove(hole,do_unlink=True)
def revise(assets,roots,m):
    old=lambda n:bpy.data.materials['P2 '+n]
    sand=old('教学楼砂色端墙');mint=old('餐厅绿窗框');metal=old('阳极氧化铝');glass=old('中性低铁建筑玻璃')
    stone=old('暖砂色露骨料');floor=m['floor'];grass=old('草坪');white=old('浅灰烤漆金属');dark=m['metal']
    def builder(code):
        r=roots[code];return r,Builder(r),list(edges(assets[code]['footprints_m'][0]))
    def rail(b,n,G,a,c,y,z,mat):
        b.box(n,mat,G,a,y-.027,c,y+.027,z+.96,z+1.02)
        for i in range(math.ceil((c-a)/.13)+1):
            u=a+(c-a)*i/math.ceil((c-a)/.13);b.box(n,mat,G,u-.011,y-.012,u+.011,y+.012,z,z+.98)
    # Replace the old four-member truss with the photographed alternating full-height triangles.
    r,b,es=builder('ZHC-003');_,G,L=es[5];a=L*.045;c=L*.96;y=-2.42
    for o in list(r.children):
        if any(k in o.name for k in ('绿钢构','绿色桁架','桁架端','绿钢廊柱')):bpy.data.objects.remove(o,do_unlink=True)
    for z in (4.55,12.72):b.box('P43 外挑桁架上下弦',mint,G,a,y-.19,c,.90,z,z+.40)
    for i in range(9):
        x=a+i*(c-a)/8
        if i%2==0:b.box('P42 贯通绿钢立框',mint,G,x-.12,y-.12,x+.12,y+.15,4.6,13.11)
        if i<8:b.beam('P43 连续三角斜腹杆',mint,(*G(x,y),12.84 if i%2 else 4.77),(*G(x+(c-a)/8,y),4.77 if i%2 else 12.84),.24,.28)
        if i%2==0:b.box('P42 上层水平分格',mint,G,x,y+.04,min(c,x+(c-a)/4),y+.16,8.48,8.60)
    # Pool sits under the windowed observation gallery; plan coordinates inferred.
    aqua=material('泳池蓝色瓷面','8bcbd9',.30,grain=.0003);line=material('池底分道标记','345a69',.5);water=material('池水','a3d7de',.06,grain=.00010,scale=6)
    bs=water.node_tree.nodes['Principled BSDF'];bs.inputs['Transmission Weight'].default_value=.92;bs.inputs['IOR'].default_value=1.333
    x0=(L-24.4)/2;x1=x0+24.4; y0=4.2;y1=18.8
    # Place the observed basin below the entrance gallery; remove inherited solid ground locally.
    hole=cutter(G,(x0+x1)/2,(y0+y1)/2,24.43,14.64,-4,.7)
    for o in list(bpy.context.scene.objects):
        if o.name.startswith(('LAND · 地块','LAND · 校内','PUBLIC · 步行铺装 / campus')) or (o.parent==r and '首层基板' in o.name):subtract(o,hole)
    bpy.data.objects.remove(hole,do_unlink=True)
    b.box('P44 池底与壁面',aqua,G,x0,y0,x1,y1,-2.38,-2.25)
    for v in (y0,y1-.13):b.box('P44 池底与壁面',aqua,G,x0,v,x1,v+.13,-2.26,.16)
    for u in (x0,x1-.13):b.box('P44 池底与壁面',aqua,G,u,y0,u+.13,y1,-2.26,.16)
    for j in range(6):
        v=y0+(j+.5)*(y1-y0)/6;b.box('P44 六道池底黑线',line,G,x0+1,v-.09,x1-1,v+.09,-2.25,-2.23)
        for u in (x0+1,x1-1.12):b.box('P44 六道池底黑线',line,G,u,v-.43,u+.13,v+.43,-2.25,-2.226)
    b.box('P44 水面',water,G,x0+.13,y0+.13,x1-.13,y1-.13,-.56,-.54)
    for i in range(11):
        u=x0+i*(x1-x0)/10
        b.box('P44 池边绿框玻璃',mint,G,u-.034,2.9,u+.034,3.00,.20,4.51)
        if i<10:b.box('P44 池边绿框玻璃片',glass,G,u+.034,2.95,u+(x1-x0)/10-.034,2.98,.20,4.48)
    b.box('P45 观察廊板与实栏板',floor,G,x0-2.5,3.30,x0,20.2,4.20,4.45)
    b.box('P45 观察廊板与实栏板',floor,G,x0-.20,3.30,x0,20.2,4.45,5.43)
    for i in range(6):
        u=x0+i*4.8;b.box('P41 公共厅灰色框架柱',m['concrete'],G,u,21.0,u+.42,21.5,.18,4.40)
        b.box('P41 公共厅框架横梁',m['concrete'],G,u,18.9,u+.42,27.4,4.04,4.41)
    # Far pool surround with punched square windows and a separate band of green-framed glazing (P44).
    u=x1+1.90
    for z,h in ((.18,1.20),(2.32,3.05)):
        b.box('P44 池端实墙与窗下槛',m['ceiling'],G,u,y0-1.6,u+.24,y1+1.6,z,h)
    for j in range(6):
        v=y0-1.6+j*(y1-y0+3.2)/6;w=(y1-y0+3.2)/6
        b.box('P44 方窗墙垛',m['ceiling'],G,u,v,u+.24,v+w-.95,1.18,2.35)
        b.box('P44 方窗玻璃',glass,G,u+.10,v+w-.95,u+.13,v+w,1.18,2.35)
        b.box('P44 高侧窗',glass,G,u,v+.07,u+.03,v+w-.07,3.07,5.31)
        b.box('P44 高侧窗绿梃',mint,G,u-.02,v,u+.08,v+.076,3.03,5.32)
    b.box('P44 池厅上盖',m['concrete'],G,x0-2.7,y0-2.0,x1+2.2,y1+1.6,6.65,6.95)
    for y in (y0,y1+.88):
        b.box('P44 浅色池岸',floor,G,x0-1.7,y-.88,x1+1.85,y,.177,.205)
    for x in (x0,x1+1.8):
        b.box('P44 端部池岸',floor,G,x-1.8,y0,x,y1,.177,.205)
    for x in (x0+2.0,x0+2.48,x1-2.48,x1-2.0):
        pts=[(x,y0+.08+.33*math.cos(j*math.pi/16),.21+.50*math.sin(j*math.pi/16)) for j in range(17)]
        for a,c in zip(pts,pts[1:]):b.beam('P44 不锈钢下水扶手',metal,(*G(*a[:2]),a[2]),(*G(*c[:2]),c[2]),.043)
    for x in (L*.05,L*.95):
        b.beam('P43 外端斜腿',mint,(*G(x+(.95 if x<L/2 else -.95),-2.62),.22),(*G(x,-2.42),4.8),.25,.29)
    b.finish()
    for u in (x0+5,x1-5):
        d=bpy.data.lights.new('泳池反射补光 · 导览模拟','AREA');o=bpy.data.objects.new(d.name,d);r.users_collection[0].objects.link(o);o.parent=r
        wx,wy=G(u,11.5);o.location=(wx-r.location.x,wy-r.location.y,6.5);d.energy=3600;d.size=8.0;d.color=(.90,.97,1)
    cams={'pool':((*G(x0-.72,11),5.85),(*G(x0+15,11.2),-.75),27),'dining':((*G(L*.82,-18),3.20),(*G(L*.51,0),6.7),24)}
    # Grass court and stepping-stones between teaching wings.
    r,b,es=builder('ZHC-001');court=assets['ZHC-001']['courtyards_m'];print('YUANPEI COURTS',court)
    # West-facing notch between two wings, matched to P29/P31.
    patch=[(18.9,26.65),(42.7,23.9),(45.5,38.4),(19.2,40.4)]
    b.slab('P29 下沉庭院草地',grass,patch,.13,.169)
    G=frame((17.8,33.7),-.115)
    for i in range(25):b.box('P29 P31 庭院分块步道',floor,G,i*1.10,-.61,i*1.10+1.05,.61,.16,.203)
    _,G,L=es[7]
    # The west-facing part in P30 has a continuous glazed band and only slim slab edges.
    for k in (1,2,3):
        z=.12+k*17.53/4
        for j in range(18):
            u=.06*L+j*.67*L/18;w=.67*L/18
            b.box('P30 临草坪连续玻璃带',glass,G,u+.035,-.91,u+w-.035,-.883,z+.28,z+3.89)
            b.box('P30 临草坪分格铝梃',metal,G,u,-.95,u+.061,-.84,z+.25,z+3.92)
        b.box('P30 带窗层间横档',metal,G,.06*L,-.953,.73*L,-.85,z+1.47,z+1.54)
    for k in (1,2,3):b.box('P30 连续带窗中横梃',metal,G,0,1.01,L*.86,1.11,k*4.39+1.55,k*4.39+1.63)
    b.finish();cams['teaching']=((-14,37,2.5),(29,33,5.3),31)
    # Entry recesses are cut from the previously repeated opaque window modules.
    for code,idx,t,span,tint in [('ZHC-006',2,.15,3.75,old('暖金窗框')),('ZHC-007',4,.27,4.05,old('青灰窗框'))]:
        r,b,es=builder(code);_,G,L=es[idx];u=L*t;H=assets[code]['design_height_m'];levels=6 if code.endswith('6') else 5
        hole=cutter(G,u,.64,span,4.8,.33,2.83)
        for o in list(r.children):
            if o.type=='MESH' and any(k in o.name for k in ('墙垛','玻璃','楼板','遮挡','窗下槛','窗顶过梁','横档','竖梃','压条','框顶','廊层板')):subtract(o,hole)
        bpy.data.objects.remove(hole,do_unlink=True)
        b.box('公共入口石材门槛',floor,G,u-span/2,-1.56,u+span/2,2.22,.12,.34)
        for a in (u-span/2,u+span/2-.085):b.box('院口实景金属包边',tint,G,a,-.12,a+.085,.13,.33,2.86)
        b.box('入口顶框',tint,G,u-span/2,-.12,u+span/2,.13,2.76,2.90)
        b.box('入口进深遮挡',m['dark'],G,u-span/2,2.40,u+span/2,2.62,.33,2.88)
        for a in (u-span/2+.09,u+span/2-.83):b.box('入口侧亮固定玻璃',glass,G,a,-.014,a+.74,.017,.34,2.76)
        if code.endswith('6'):
            for k in range(1,levels):
                z=k*H/levels
                ring=[G(u-span/2,0),G(u-span/2,-.78),G(u-span/2+.47,-1.04),G(u+span/2-.47,-1.04),G(u+span/2,-.78),G(u+span/2,0)]
                b.slab('P36 白色折面凸窗裙板',white,ring,z,z+.89)
                for e,fg,ll in edges(ring):
                    if e==5:continue
                    b.box('P36 凸窗玻璃扇',glass,fg,0,.025,ll,.05,z+.89,z+H/levels-.12)
                    b.box('P36 金框',tint,fg,0,-.025,.055,.09,z+.86,z+H/levels-.10)
                b.slab('P36 凸窗封顶',white,ring,z+H/levels-.12,z+H/levels-.04)
        if code.endswith('7'):
            for k in range(1,levels):
                z=k*H/levels
                b.box('P33 门上外挑廊板',stone,G,u-span/2,-1.15,u+span/2,.34,z,z+.18)
                rail(b,'P33 米色密排栏杆',G,u-span/2,u+span/2,-1.07,z+.18,m['floor'])
            # P27 shows an exterior return flight in the court. No private interiors.
            _,st,S=es[8]
            for k in range(levels-1):
                dh=H/levels
                for side in range(2):
                    for j in range(11):
                        v=j if side==0 else 10-j;z=.22+k*dh+(side*11+j+1)*dh/22
                        b.box('P27 折返露天楼梯',stone,st,.27*S+v*.29,-3.35+side*1.48,.27*S+(v+1)*.29,-1.90+side*1.48,z-.19,z)
                b.box('楼梯休息平台',stone,st,.27*S+3.19,-3.35,.27*S+4.62,-.40,.03+(k+.5)*dh,.22+(k+.5)*dh)
        b.finish();cams[code]=((*G(u+4.3,-14.1),1.75),(*G(u,.1),3.54),30)
    # Open lawn pavilion and fenced enclosure; no animal or person models.
    r=roots['PUBLIC-02'];b=Builder(r);G=frame((-65,62),-.04)
    for y in (-4,4):
        for i in range(11):b.post('P38 围栏立柱',metal,G(i*2.6,y),.038,.13,1.30)
        for z in (.62,1.22):b.box('P38 围栏横杆',metal,G,0,y-.02,26,y+.02,z,z+.041)
    for x in (0,26):
        for z in (.62,1.22):b.box('P38 围栏横杆',metal,G,x-.02,-4,x+.02,4,z,z+.041)
    for x in (2,9):
        for y in (-3.6,3.6):b.post('P38 遮阳棚纤柱',metal,G(x,y),.055,.13,2.70)
    loop=[G(1.3,-4),G(9.7,-4),G(9.7,4),G(1.3,4)]
    b.mesh('P38 张拉遮阳顶',white,[(*v,2.65) for v in loop]+[(*G(5.5,0),4.14)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)])
    b.finish()
    for ob in bpy.data.collections['11_SportsField'].objects:
        if ob.type=='MESH' and ('跑道基面' in ob.name or '场心草皮' in ob.name):
            is_track='跑道' in ob.name
            ob.data.materials[0]=material('蓝绿色跑道' if is_track else '场心运动草皮','61938e' if is_track else '57844f',.87,grain=.001)
    return cams
