from common import *
from mathutils import Vector
def model_library():
    trunk=material('灰褐树皮','73685a',.91,grain=.004,scale=155)
    wrap=material('青绿护干布','476e68',.96,grain=.001,scale=95)
    leaf=[material('叶色 '+str(i),c,.67) for i,c in enumerate(('68734a','818453','989257','5f7151','a39761'))]
    sedge=[material('芒草 '+str(i),c,.82) for i,c in enumerate(('838357','9a926e','b0a483','a09569','727e4c'))]
    # Build prototypes in off-scene collections. Each placed asset shares its mesh.
    def proto(name,fn):
        c=bpy.data.collections.new(name);r=bpy.data.objects.new(name,None);c.objects.link(r);r['id']=name
        b=Builder(r);fn(b);b.finish()
        vs=[];fs=[];mats=[];indices=[]
        for ob in list(r.children):
            m=ob.data.materials[0]
            if m not in mats:mats.append(m)
            k=len(vs);vs.extend(v.co[:] for v in ob.data.vertices)
            for p in ob.data.polygons:fs.append(tuple(i+k for i in p.vertices));indices.append(mats.index(m))
            remove(ob)
        mesh=bpy.data.meshes.new(name);mesh.from_pydata(vs,[],fs)
        for m in mats:mesh.materials.append(m)
        mesh.polygons.foreach_set('material_index',indices);mesh.update()
        remove(r);bpy.data.collections.remove(c)
        return mesh
    def tree(b,seed,low):
        R=random.Random(312+seed);V=Vector
        def stem(p,q,r,s):tube(b,'枝条',trunk,p,q,r,s,5 if low else 8)
        def blade(p,v,w,t,m):
            side=V((-v.y,v.x,.10)).normalized()*w
            q=p+v*t;mid=p.lerp(q,.51);crest=mid+V((0,0,w*.35))
            b.mesh('叶',m,[p,mid-side,crest,q,mid+side],[(0,1,2),(1,3,2),(2,3,4),(0,2,4)])
        base=V((0,0,0));start=V((R.uniform(-.04,.04),R.uniform(-.04,.04),.35))
        stem(base,start,.018,.012);tube(b,'护树布',wrap,base+V((0,0,.012)),start.lerp(base,.13),.0186,.013,8)
        for j in range(6+seed%2):
            angle=j*2.40+R.uniform(-.23,.23)
            p=start+V((0,0,j*.016));q=p+V((math.cos(angle)*R.uniform(.09,.16),math.sin(angle)*.14,R.uniform(.12,.22)))
            stem(start,p+V((0,0,.001)),.011,.009);stem(p,q,.010,.0052)
            for k in range(4):
                a=angle+R.uniform(-1.03,1.03);tip=q+V((math.cos(a)*R.uniform(.07,.15),math.sin(a)*R.uniform(.07,.15),R.uniform(.13,.30)))
                stem(q,tip,.0056,.0017)
                for l in range(3 if low else 6):
                    s=q.lerp(tip,.17+.13*l);d=a+R.uniform(-1.8,1.8)
                    e=s+V((math.cos(d)*.083,math.sin(d)*.083,R.uniform(.04,.12)))
                    stem(s,e,.0024,.0005)
                    for h in range(3 if low else (11 if seed%3 else 5)):
                        t=R.uniform(.10,1);o=s.lerp(e,t);az=d+h*2.4;v=V((math.cos(az),math.sin(az),R.uniform(-.25,.7))).normalized()
                        blade(o,v,R.uniform(.003,.007)*(1.45 if low else 1),R.uniform(.011,.030)*(1.5 if low else 1),R.choice(leaf))
    def grass(b,seed,low,shrub=False):
        R=random.Random(seed+24);V=Vector
        for i in range(30 if low else (145 if shrub else 215)):
            a=R.uniform(0,math.tau);r=.36*math.sqrt(R.random());p=V((math.cos(a)*r,math.sin(a)*r,0))
            t=R.uniform(.32,.86)*(1-.55*r);v=V((math.cos(a),math.sin(a),0))
            q=p+v*t*.30+V((0,0,t*.69));e=q+v*t*.45+V((0,0,t*.14));side=V((-v.y,v.x,0))*(R.uniform(.015,.030) if shrub else R.uniform(.007,.014))
            if shrub:
                base=p+V((0,0,t*.25));end=q+v*.21;axis=end-base
                side=side.normalized()*R.uniform(.045,.095);mid=base.lerp(end,.54)
                b.mesh('宽卵形地被叶',R.choice(leaf),[base,mid-side*.94,mid+V((0,0,.022)),end,mid+side],[(0,1,2),(1,3,2),(2,3,4),(0,2,4)])
            else:b.mesh('弯叶',R.choice(sedge),[p-side*.44,p+side*.44,q+side,q-side,e],[(0,1,2,3),(3,2,4)])
            if not shrub and i%7==0:
                tip=q+v*.15+V((0,0,.30))
                tube(b,'花茎',sedge[2],q,tip,.003,.0015,4)
                for j in range(3 if low else 8):
                    s=q.lerp(tip,.45+j*.055);w=R.uniform(.012,.026)*(1-j*.065)
                    b.mesh('穗',sedge[2],[s-side.normalized()*w,s, s+side.normalized()*w,s+v*.025+V((0,0,.047))],[(0,1,3),(1,2,3)])
    spec=[('落叶乔木'+str(i+1),lambda b,lo,i=i:tree(b,i,lo)) for i in range(5)]
    spec += [('观赏草'+str(i+1),lambda b,lo,i=i:grass(b,i,lo)) for i in range(3)]
    spec += [('阔叶地被',lambda b,lo:grass(b,8,lo,True))]
    meshes={}
    for name,fn in spec:
        high=proto(name+' · 近景',lambda b:fn(b,False));lod=proto(name+' · LOD1',lambda b:fn(b,True))
        high['lod_mesh']=lod.name;lod.use_fake_user=True;meshes[name]=high
    return meshes
def plant():
    m=model_library();r=group('VEG04','实景种植','MAP / P02 P08 P19 P22 P25 P31 P34–P38 / W12');R=random.Random(412)
    c=r.users_collection[0];b=Builder(r);metal=old('阳极氧化铝');soil=material('树穴土壤','564b3e',.97,grain=.01,scale=40)
    from mathutils.bvhtree import BVHTree
    vs=[];fs=[];owners=[]
    for ob in sc.objects:
        if ob.type!='MESH' or ob.hide_render:continue
        if not (ob.name.startswith(('ZHC-001 | P47 曲边','LAND','BANKS','STREET','PUBLIC','GREEN ·','SITE04','LAND04')) or '前场' in ob.name):continue
        if any(w in ob.name for w in ('树干','树枝','冠幅')):continue
        k=len(vs);vs.extend(ob.matrix_world@v.co for v in ob.data.vertices)
        for f in ob.data.polygons:fs.append(tuple(i+k for i in f.vertices));owners.append(ob)
    ground=BVHTree.FromPolygons(vs,fs)
    def cast(x,y):
        co,_,idx,_=ground.ray_cast((x,y,1.05),(0,0,-1),1.8)
        return (co,owners[idx]) if idx is not None else (None,None)
    trees=[]
    def instance(key,x,y,z,size,angle):
        o=bpy.data.objects.new(key,m[key]);c.objects.link(o);o.parent=r;o.location=(x,y,z);o.scale=(size,)*3;o.rotation_euler.z=angle;o['phase']=4;o['lod_mesh']=m[key]['lod_mesh'];return o
    def tree(x,y,z,h,support=False):
        i=len(trees);trees.append((x,y))
        instance('落叶乔木'+str(i%5+1),x,y,z,h,R.random()*6.28)
        if support:
            b.post('植穴土面',soil,(x,y),.54,z-.035,z+.006)
            for j in range(3):
                a=.4+j*math.tau/3;b0=(x+.88*math.cos(a),y+.88*math.sin(a),z);q=(x+.07*math.cos(a),y+.07*math.sin(a),z+h*.34)
                tube(b,'三点树撑',metal,b0,q,.019,.015)
    for o in list(cc('23_既有树位').objects):
        if o.type=='MESH':
            x,y,z=o.location;h=o.scale.z
            # Re-anchor inherited bases to the top face of the paving, lawn or embankment.
            co,ob=cast(x,y)
            if co is not None and co.z>-.4 and not (ob and ob.name.startswith('ZHC-')):tree(x,y,co.z,h*R.uniform(.95,1.17),-195<x<80 and -120<y<95)
            remove(o)
    for name in ('GREEN · 树干','GREEN · 树枝','GREEN · 植栽冠幅 · 示意'):remove(bpy.data.objects[name])
    for x,y in [(-85,50),(-99,56),(-59,46),(-34,65),(-14,71),(-12,91),(12,64),(12,78),(21,34),(29,32),(37,30),(-101,-38),(-104,-44)]:
        if all(math.dist((x,y),p)>3.2 for p in trees):tree(x,y,.147,R.uniform(4.9,7.8),True)
    F,L=edge('ZHC-003',5)
    for u,y in [(3,-6.0),(16,-7.4),(27,-6.2)]:
        x,y0=F(u,y);tree(x,y0,.116,R.uniform(5.8,7.7),True)
    F,L=edge('ZHC-001',2)
    for u in (3,15,22):tree(*F(u,-2.5),.146,R.uniform(5.5,7.3),True)
    for u in (11,23,34):tree(*jf(-4.69,u),.167,R.uniform(6.5,8.4),True)
    for F,L,positions in [(edge('ZHC-006',2)[0],edge('ZHC-006',2)[1],[.36,.69,.93]),(edge('ZHC-007',4)[0],edge('ZHC-007',4)[1],[.22,.65])]:
        for t in positions:tree(*F(L*t,-2.12),.142,R.uniform(5.1,6.9),True)
    for u in (-27,-13,3,15,29):tree(*fieldF(-52.6,u),.132,R.uniform(5.4,7.1),True)
    F=frame(worldpixel(-45,-150),math.radians(-5.10))
    a=worldpixel(12,226);end=worldpixel(1293,1391);D=frame(a,math.atan2(end[1]-a[1],end[0]-a[0]));length=math.dist(a,end)
    for t in range(1,52):
        for row in range(2):
            x,y=D(t*length/52+R.uniform(-1.3,1.3),-4.9-row*9+R.uniform(-2,2))
            tree(x,y,.029,R.uniform(6.6,9.3))
    for j in range(76):
        u=9+j*9.0;v=R.uniform(11,24);x,y=F(u,v)
        if 283<x<312:continue
        tree(x,y,-.23,R.uniform(4.5,8.4))
    def patch(F,x,y,w,d,count,base=.15):
        for j in range(count):
            p=F(x+R.uniform(-w/2,w/2),y+R.uniform(-d/2,d/2))
            co,ob=cast(*p)
            if co is None or not any(w in ob.name for w in ('草','绿','土','庭院','种植床','岸肩','门前分段')):continue
            base=co.z
            key='阔叶地被' if j%4==0 else '观赏草'+str(1+j%3)
            instance(key,*p,base,R.uniform(.66,1.35),R.uniform(0,6.28))
    for y in (-33,-19,-6,8,21,33):patch(fieldF,-48.2,y,4.1,9.4,48,.15)
    for x,y,w,d in [(-63,48,26,3),(-14,53,22,3),(-100,64,23,4),(-85,70,20,4),(-22,88,18,4),(-10,92,12,2)]:patch(I,x,y,w,d,int(w*2))
    for code,idx in [('ZHC-006',2),('ZHC-007',4)]:
        F,L=edge(code,idx)
        for j in range(1,(11 if idx==2 else 6)):
            span=L/(11 if idx==2 else 6)
            patch(F,(j+.5)*span,-1.9,span*.76,1.68,25,.145)
    # Vegetated river edges follow the visible 2024 plan / MAP bank, in interrupted bands.
    for t in range(28):
        x=-300+t*19;y=(153.25-(x+344.93)*.0887)
        patch(I,x,y-1.8,9.6,1.1,19,.08)
    b.finish();r['wind_strength']=.0;r['season_mix']=.48;r['parameter_note']='留给动画系统的参数；当前为静态秋冬资产'
    return r
