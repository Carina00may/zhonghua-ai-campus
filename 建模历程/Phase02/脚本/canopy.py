"""Porous viewport/render proxies reuse existing tree positions and share four crown meshes."""
import math,random
import bpy
from mathutils import Vector


def refresh_trees(sc,mats):
    trunk=next(o for o in sc.objects if o.name=='GREEN · 树干')
    old=next(o for o in sc.objects if '植栽冠幅' in o.name)
    leaf=mats['leaf']; palette=[leaf]
    for i,fac in enumerate((.73,1.22)):
        mat=leaf.copy();mat.name='P2 叶簇色阶 '+str(i+1)
        bs=mat.node_tree.nodes.get('Principled BSDF')
        for link in list(bs.inputs['Base Color'].links):mat.node_tree.links.remove(link)
        col=tuple(ch*fac for ch in leaf.diffuse_color[:3])+(1,)
        bs.inputs['Base Color'].default_value=col;mat.diffuse_color=col;palette.append(mat)
    coll=bpy.data.collections.new('23_既有树位');sc.collection.children.link(coll)
    prototypes=[]
    for seed in range(4):
        rng=random.Random(891+seed);vs=[];faces=[];indices=[]
        for j in range(52):
            phi=rng.uniform(0,math.tau);z=rng.uniform(.43,.99)
            radius=.26*math.sqrt(max(0,1-((z-.72)/.31)**2))*math.sqrt(rng.random())
            ctr=Vector((math.cos(phi)*radius,math.sin(phi)*radius,z))
            # Thin ascending branch joining each crown cluster to the trunk.
            base=Vector((ctr.x*.24,ctr.y*.24,min(.63,z-.13)));axis=(ctr-base).normalized()
            right=axis.cross(Vector((0,1,0))).normalized();up=axis.cross(right)
            first=len(vs)
            for p,r in [(base,.008),(ctr,.002)]:
                for t in range(5):vs.append(p+r*(right*math.cos(t*math.tau/5)+up*math.sin(t*math.tau/5)))
            for t in range(5):faces.append((first+t,first+(t+1)%5,first+5+(t+1)%5,first+5+t));indices.append(3)
            for k in range(35):
                p=ctr+Vector((rng.gauss(0,.039),rng.gauss(0,.042),rng.gauss(0,.032)))
                a=rng.uniform(0,math.tau);tilt=rng.uniform(-.9,1.1);w=rng.uniform(.012,.022)
                along=Vector((math.cos(a),math.sin(a),tilt))*w*1.35;across=Vector((-math.sin(a),math.cos(a),rng.uniform(-.5,.5)))*w*.72
                first=len(vs);vs.extend((p-along,p+across,p+along,p-across))
                faces.append(tuple(range(first,first+4)));indices.append(rng.randrange(3))
        mesh=bpy.data.meshes.new('枝叶共享网格 '+str(seed+1));mesh.from_pydata(vs,[],faces)
        for mat in palette+[mats['bark']]:mesh.materials.append(mat)
        for poly,i in zip(mesh.polygons,indices):poly.material_index=i
        mesh.update();prototypes.append(mesh)
    points=trunk.data.vertices
    for n in range(0,len(points),8):
        bottom=sum((points[n+i].co for i in range(4)),Vector((0,0,0)))/4
        top=sum((points[n+4+i].co for i in range(4)),Vector((0,0,0)))/4
        h=(top.z-bottom.z)/.66
        ob=bpy.data.objects.new('原树位 | 枝叶 %03d'%(n//8+1),prototypes[n//8%4]);coll.objects.link(ob)
        ob.location=trunk.matrix_world@bottom;ob.scale=(h,h,h);ob.rotation_euler.z=n*.71
        ob['asset_id']='GREEN';ob['runtime_proxy']=False
    # Original unified crown mesh remains available for the real-time export.
    old.hide_render=True;old.hide_viewport=True;old['runtime_proxy']=True
