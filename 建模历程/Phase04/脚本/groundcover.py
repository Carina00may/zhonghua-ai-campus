"""Create the low, round-leaved flowering groundcover visible in the foreground of P35."""
from common import *
def new_patch():
    r=bpy.data.objects['实景种植'];c=r.users_collection[0];R=random.Random(9862)
    greens=[material('铺地草叶'+str(i),col,.63) for i,col in enumerate(('516342','738453','869669','627747'))];gold=material('草花浅黄','d9c65b',.62);stem=old('深灰窗框')
    def prototype(low):
        vertices=[];faces=[];indices=[]
        def face(f,m):faces.append(tuple(f));indices.append(m)
        for j in range(10 if low else 39):
            a=R.uniform(0,2*math.pi);v=Vector((math.cos(a),math.sin(a),0));w=Vector((-v.y,v.x,0));axis=Vector((0,0,1))
            dist=R.uniform(.08,.27);base=v*dist+axis*R.uniform(.06,.225)
            length=R.uniform(.085,.160);width=length*R.uniform(.42,.64);tilt=R.uniform(-.22,.55);rows=4 if low else 10;start=len(vertices);mi=R.randrange(4)
            for k in range(rows+1):
                t=k/rows;breadth=width*(.025+.975*math.sin(math.pi*t)**.66)*(1-.20*t)
                mid=base+v*(length*t)+axis*(length*(tilt*t+.21*math.sin(math.pi*t)))
                vertices.extend([mid-w*breadth-axis*breadth*.16,mid,mid+w*breadth-axis*breadth*.16])
            for k in range(rows):
                p=start+k*3
                face((p,p+3,p+4,p+1),mi);face((p+1,p+4,p+5,p+2),mi)
            # Cylindrical petiole, mostly hidden by overlapping broad leaves.
            p=len(vertices);st=base-v*.07-axis*R.uniform(.045,.10);vec=(base-st).normalized();n1=w;n2=vec.cross(w).normalized()
            for q in (st,base):
                for i in range(4):vertices.append(q+.002*(math.cos(i*math.pi/2)*n1+math.sin(i*math.pi/2)*n2))
            for i in range(4):face((p+i,p+(i+1)%4,p+4+(i+1)%4,p+4+i),0)
        for j in range(1 if low else 3):
            c0=Vector((R.uniform(-.13,.13),R.uniform(-.13,.13),R.uniform(.22,.34)))
            p=len(vertices)
            for z0 in (.02,c0.z):
                for i in range(5):
                    a=i*math.tau/5;vertices.append(Vector((c0.x+.0025*math.cos(a),c0.y+.0025*math.sin(a),z0)))
            for i in range(5):face((p+i,p+(i+1)%5,p+5+(i+1)%5,p+5+i),0)
            for k in range(5):
                a=k*math.tau/5;v=Vector((math.cos(a),math.sin(a),.15));w=Vector((-v.y,v.x,0));p=len(vertices)
                vertices.extend([c0,c0+v*.007-w*.004,c0+v*.013-w*.003,c0+v*.014+w*.003,c0+v*.007+w*.004])
                face((p,p+1,p+2,p+3,p+4),4)
        d=bpy.data.meshes.new('圆叶开花地被 · '+('LOD1' if low else '近景'));d.from_pydata(vertices,[],faces);d.update()
        for m in greens+[gold]:d.materials.append(m)
        for p,i in zip(d.polygons,indices):p.material_index=i;p.use_smooth=True
        return d
    high=prototype(False);low=prototype(True);high['lod_mesh']=low.name;low.use_fake_user=True
    F,L=edge('ZHC-006',2);org=Vector(F(0,0));u=Vector(F(1,0))-org;v=Vector(F(0,1))-org
    off=Vector(F(-1.0,-.25))-org
    for ob in list(c.objects):
        if 'lod_mesh' not in ob or not ob.name.startswith('阔叶地被'):continue
        q=Vector(ob.location[:2])-org
        if L-3.2<q.dot(u)<L+3.4 and -9.43<q.dot(v)<-8.27:
            ob.data=high;ob['lod_mesh']=low.name;ob.name='圆叶开花地被';ob.location.x+=off.x;ob.location.y+=off.y;ob.scale*=1.24
    g=next(o for o in sc.objects if 'P35 铺地旁窄植带' in o.name)
    for vert in g.data.vertices:vert.co.x+=off.x;vert.co.y+=off.y
    g.data.update()
