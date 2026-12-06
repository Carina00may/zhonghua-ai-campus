from common import *
import numpy as np
def fan_stone():
    # Staggered overlapping fans of 90 mm setts, generated in a 2.4 x 2.4 m periodic tile.
    m=material('扇弧小料石','96938b',.81,grain=.0016,scale=210)
    size=1024;y,x=np.mgrid[:size,:size]*2.4/size
    radius=1.22;d=np.full(x.shape,np.inf);theta=np.zeros_like(x);cell=np.zeros_like(x)
    for j in range(-2,5):
        for i in range(-2,5):
            dx=x-(1.2*i+.6*(j%2));dy=y-.6*j
            r=np.hypot(dx,dy);mask=(dy>=0)&(r<=radius)&(dy>=abs(dx)*.65)&(r<d)
            d[mask]=r[mask];theta[mask]=np.arctan2(dx[mask],dy[mask]);cell[mask]=(i%2)+5*(j%4)
    miss=~np.isfinite(d);d[miss]=y[miss]%.6;theta[miss]=x[miss]*2.0
    row=np.floor(d/.085);rr=d/.085%1
    phase=theta*np.maximum(.09,(row+.5)*.085)/.112+.47*(row%2);u=phase%1
    gap=np.minimum(np.minimum(u,1-u)*.112,np.minimum(rr,1-rr)*.085)
    mortar=np.clip(gap/.0035,0,1)
    noise=np.sin(row*127.31+np.floor(phase)*32.07+cell*12.86)*41945.32
    value=(.62+.19*(noise%1))*(.66+.34*mortar)+np.random.default_rng(42).normal(0,.022,x.shape)
    pix=np.ones((size,size,4),np.float32);pix[:,:,:3]=np.maximum(.01,value[:,:,None]*np.array([1.008,1.,.977]))**2.2
    im=bpy.data.images.new('扇形花岗岩 · 原创色图',width=size,height=size);im.pixels.foreach_set(pix.ravel());im.pack()
    nt=m.node_tree;co=nt.nodes.new('ShaderNodeTexCoord');v=nt.nodes.new('ShaderNodeVectorMath');v.operation='SCALE';v.inputs['Scale'].default_value=1/2.4
    tex=nt.nodes.new('ShaderNodeTexImage');tex.image=im
    nt.links.new(co.outputs['Object'],v.inputs[0]);nt.links.new(v.outputs[0],tex.inputs[0]);nt.links.new(tex.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
    return m
def setup():
    env=group('SITE04','路面与驳岸','MAP G01 P06 P07 P08 P18 P25 P35 V1');b=Builder(env)
    fan=fan_stone();limestone=old('浅灰板铺步道');grass=old('草坪');sand=material('秋草与裸土','79765a',.98,grain=.012,scale=23)
    turf=material('场边种植土','585741',.91,grain=.01,scale=45)
    asphalt=material('道路沥青','595957',.84,grain=.0027,scale=240);wall=old('清水混凝土')
    def swap(prefix,m):
        for o in sc.objects:
            if o.type=='MESH' and o.name.startswith(prefix):o.data.materials[0]=m
    swap('STREET',asphalt);swap('BR-01 · 碧庭路',asphalt);swap('BR-01 · 桥头',asphalt);swap('GREEN · 待核地块',sand)
    # Plans place a building under the present lawn. Keep the evidenced grass visible over reserve ground.
    for label,pts,z in [
        ('剧场与餐厅广场',[(-88,-53),(-61,-80),(-37,-105),(-18,-123),(6,-97),(-42,-48)],.113),
        ('文体中心前广场',[(7,-96),(26,-79),(80,-130),(56,-151),(32,-125)],.112),
        ('活动中心前场',[(-137,19),(-119,41),(-91,17),(-76,13),(-50,-6),(-60,-12),(-87,-11)],.111)]:
        b.slab(label,fan,pts,.093,z)
    # Preserve paths as the upper wearing layer and restore the lawn within its existing outline.
    # Approximate new eastern and riverside surfaces from the registered aerial.
    def earth(n,pts,z,m):b.slab(n,m,pts,.092,z)
    for v in (-33,-19,-6,8,21,33):
        b.box('田径场西侧种植床',turf,fieldF,-50.7,v-5.30,-45.6,v+5.30,.092,.146)
    for o in list(sc.objects):
        if '主入口草坪' in o.name:o.data.materials[0]=grass
    # Fan courses and straight slabs follow the long facade in P18, keeping a clear walkway.
    b.box('文体中心檐下石板',limestone,jf,-.15,-2.65,math.dist(jring[0],jring[3]),-.02,.112,.152)
    b.box('文体中心端面石板',limestone,jf,-4.80,-2.65,-.16,math.dist(jring[0],jring[1]),.113,.149)
    # New path across the north lawn. Local arc is read from MAP (850 pixel research copy).
    def uv_to_xy(u,v):
        mat=np.array([[1.29974,-.039383],[.028008,-1.129565]])
        return tuple(np.linalg.solve(mat,(u-403.496,v-220.963)))
    path=[(215,132),(225,122),(239,113),(252,110),(266,111),(278,113),(289,111),(305,105),(319,101),(334,100),(347,104),(359,111),(371,119),(383,122),(396,122),(414,117),(429,111)]
    pts=[uv_to_xy(*p) for p in path];left=[];right=[]
    for i,p in enumerate(pts):
        v=(Vector(pts[min(i+1,len(pts)-1)])-Vector(pts[max(0,i-1)])).normalized();v=Vector((-v.y,v.x))*1.18
        left.append(tuple(Vector(p)+v));right.append(tuple(Vector(p)-v))
    b.slab('滨河草坪弯道',limestone,left+right[::-1],.139,.181)
    # Construct the land strip underneath R06 and cap the water-facing edge.
    south=[worldpixel(-45,10),worldpixel(2300,218)]
    north=[worldpixel(-45,-150),worldpixel(2300,59)]
    for edgepts,sgn,z in [(south,-1,.08),(north,1,-.19)]:
        a,c=edgepts;G=frame(a,math.atan2(c[1]-a[1],c[0]-a[0]));L=math.dist(a,c)
        b.box('滨河岸肩',grass,G,0,min(0,sgn*10),L,max(0,sgn*10),-.92,z)
        b.box('河岸收边',wall,G,0,-.14,L,.14,-1.05,z+.015)
    # North approach and south road meet the original ramp at its actual end elevation.
    G=frame(worldpixel(2219,320),math.radians(84.8))
    b.box('北桥头接路',asphalt,G,115,-6,160,6,-2.94,.075)
    b.box('南桥头收口',asphalt,G,-8,-6,-6,6,-2.91,.075)
    for side in (-1,1):
        for a,c,z0,z1 in [(-6,25,.075,1.7),(25,84,1.7,1.7),(84,115,1.7,.075)]:
            y=5.91*side
            for i in range(math.ceil((c-a)/2.7)+1):
                t=i/math.ceil((c-a)/2.7)
                if i==0 and a!= -6:continue
                p=G(a+t*(c-a),y);z=z0+t*(z1-z0)
                tube(b,'桥栏立柱',old('深灰窗框'),(*p,z),(*p,z+1.06),.038)
            for h in (.48,1.05):tube(b,'桥栏横管',old('阳极氧化铝'),(*G(a,y),z0+h),(*G(c,y),z1+h),.038)
    remove(bpy.data.objects['BR-01 · 桥面侧缘'])
    # Bridge approach slabs need visible structural depth over the banks.
    for a,c,z0,z1 in [(-6,25,.075,1.7),(84,115,1.7,.075)]:
        for y in (-6,6):
            b.mesh('桥头边梁',wall,[(*G(a,y),z0),(*G(c,y),z1),(*G(c,y),z1-.36),(*G(a,y),z0-.36)],[(0,1,2,3) if y<0 else (3,2,1,0)])
    water=material('朱雀河浅波','536451',.145);nt=water.node_tree;bs=nt.nodes['Principled BSDF']
    bs.inputs['IOR'].default_value=1.333;bs.inputs['Coat Weight'].default_value=.32;bs.inputs['Coat Roughness'].default_value=.10
    co=nt.nodes.new('ShaderNodeTexCoord');v=nt.nodes.new('ShaderNodeVectorMath');v.operation='MULTIPLY';v.inputs[1].default_value=(1.65,5.4,1)
    nt.links.new(co.outputs['Object'],v.inputs[0]);noise=nt.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=2.4;noise.inputs['Detail'].default_value=3
    nt.links.new(v.outputs[0],noise.inputs[0]);bump=nt.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.26;bump.inputs['Distance'].default_value=.021
    nt.links.new(noise.outputs[0],bump.inputs['Height']);nt.links.new(bump.outputs[0],bs.inputs['Normal'])
    swap('WATER-01',water)
    # Repair the outer soil apron around the isolated sports footprint from MAP.
    for n,uv in [('东侧低植被地块',[(648,143),(741,151),(747,254),(646,251),(654,198)]),('田径场南侧绿缘',[(541,334),(617,329),(613,340),(538,350)]),('田径场北侧绿缘',[(523,120),(546,120),(562,132),(544,145),(522,146)])]:
        earth(n,[uv_to_xy(*p) for p in uv],.116,sand)
    b.finish();return env

def refine():
    r=group('LAND04','实景地表与边界','MAP P06 P18 P21 P22 P25 P34 P35 P37 W12');b=Builder(r)
    grass=old('草坪');sand=bpy.data.materials['04 · 秋草与裸土'];limestone=old('浅灰板铺步道')
    # Reserve plan masks previously covered the actual forecourts on the west and north.
    remove(bpy.data.objects['GREEN · 待核地块底板'])
    for e in json.loads((OUT/'考据/地表边界.json').read_text())['zones']:
        b.slab(e['name'],grass,e['outer'],.098,.141,e['holes'])
    b.box('操场前浅色石铺',limestone,fieldF,-60,-37,-50.72,37,.095,.131)
    for code,idx in [('ZHC-006',2),('ZHC-007',4)]:
        F,L=edge(code,idx)
        b.box('公寓沿楼人行道',limestone,F,.05,-6.45,L,-3.40,.093,.136)
    # Match the P18 tree pits and the separation between fan paving and straight slabs.
    fan=bpy.data.materials['04 · 扇弧小料石']
    b.box('短端扇铺树池带',fan,jf,-5.9,-3.8,-3.9,38,.150,.161)
    for u in (11,23,34):
        b.box('短端树池内土',bpy.data.materials['04 · 场边种植土'],jf,-5.22,u-.53,-4.16,u+.53,.16,.166)
    glass=old('中性低铁建筑玻璃');nt=glass.node_tree;bs=nt.nodes['Principled BSDF']
    # Single-shell shadow approximation for daylight through the stacked heritage glass meshes.
    mix=nt.nodes.new('ShaderNodeMixShader');tr=nt.nodes.new('ShaderNodeBsdfTransparent');path=nt.nodes.new('ShaderNodeLightPath')
    nt.links.new(path.outputs['Is Shadow Ray'],mix.inputs[0]);nt.links.new(bs.outputs[0],mix.inputs[1]);nt.links.new(tr.outputs[0],mix.inputs[2]);nt.links.new(mix.outputs[0],nt.nodes['Material Output'].inputs['Surface'])
    # The photographed horizon at the bridge is a vegetated bank behind the embankment.
    G=frame(worldpixel(-45,-150),math.radians(-5.10))
    b.box('北岸低地',sand,G,-50,9,805,132,-2.91,-.23)
    # Far right of the user's map shows a continuous field on the far side of the road.
    b.slab('碧庭路外农地',sand,[(311,94),(428,80),(415,-124),(300,-110)],-2.92,.015)
    turn=[(-30.13,-1.41),(-40.7,1.0),(-45.8,1.4),(-48.1,-3.4),(-50.68,-7.88)]
    for a,c in zip(turn,turn[1:]):
        G=frame(a,math.atan2(c[1]-a[1],c[0]-a[0]));b.box('炎培楼西北转角绕行铺地',limestone,G,0,-1.46,math.dist(a,c),1.46,.095,.137)
    for a in turn[1:-1]:b.post('转角齐平拼接',limestone,a,1.46,.095,.1369)
    oldaxis=bpy.data.objects.get('R03 · 教学街')
    if oldaxis:
        p=data['road_axes'][2]['points_m'];pts=p[:8]+[list(t) for t in turn[1:-1]]+p[8:]
        spl=oldaxis.data.splines[0];spl.points.add(len(pts)-len(spl.points))
        for v,pt in zip(spl.points,pts):v.co=(*pt,.145,1)
    # The lower layer is shared by all adjoining landscape strips.
    b.finish()
    # Fine grain overlays the broad seasonal lawn colour, in metres.
    nt=grass.node_tree;bs=nt.nodes['Principled BSDF'];co=next(n for n in nt.nodes if n.type=='TEX_COORD')
    noise=nt.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=15;noise.inputs['Detail'].default_value=3.5
    nt.links.new(co.outputs['Object'],noise.inputs[0]);ramp=nt.nodes.new('ShaderNodeValToRGB')
    for e,shade in zip(ramp.color_ramp.elements,('766e43','a1a361')):e.color=linear(shade)
    nt.links.new(noise.outputs[0],ramp.inputs[0]);t=nt.nodes.new('ShaderNodeMixRGB');t.blend_type='MIX';t.inputs[0].default_value=.39
    oldcol=bs.inputs['Base Color'].links[0].from_socket
    nt.links.new(oldcol,t.inputs[1]);nt.links.new(ramp.outputs[0],t.inputs[2]);nt.links.new(t.outputs[0],bs.inputs['Base Color'])
def surround():
    r=group('CTX04','外围地形衔接','MAP 与 G01；校外用地只表达植被边界与高差');b=Builder(r)
    field=bpy.data.materials['04 · 秋草与裸土'];grass=old('草坪')
    backdrop=material('外围远景地表','9e9d85',.96,grain=.009,scale=12)
    studio=bpy.data.objects['STUDIO · 摄影台'];studio.data.materials[0]=backdrop
    # The aerial shows a continuous planted buffer along Dongtan Avenue south of the site.
    a=worldpixel(12,226);q=worldpixel(1293,1391);G=frame(a,math.atan2(q[1]-a[1],q[0]-a[0]));L=math.dist(a,q)
    b.box('东滩大道外侧植带',grass,G,0,-24,L,0,-2.92,.028)
    # Transition the edge of the site into the surrounding lower land.
    for _,F,l in edges(data['boundary_m']):
        b.mesh('场地外缘缓坡',field,[(*F(0,0),.015),(*F(l,0),.015),(*F(l,-12),-2.93),(*F(0,-12),-2.93)],[(3,2,1,0)])
    # Omit a raised plinth edge at the far north and east.
    G=frame(worldpixel(-45,-150),math.radians(-5.10))
    b.mesh('北岸坡脚',field,[(*G(-50,132),-.23),(*G(805,132),-.23),(*G(805,148),-2.93),(*G(-50,148),-2.93)],[(0,1,2,3)])
    b.finish()
