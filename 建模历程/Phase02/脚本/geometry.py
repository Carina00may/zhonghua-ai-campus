"""Small batched components, with local X along the facade and local Y inside."""
from collections import defaultdict
import math
import bpy
from mathutils import Vector
from mathutils.geometry import tessellate_polygon, delaunay_2d_cdt


def contains(point, ring):
    x, y = point
    inside = False
    for a,b in zip(ring, ring[1:]+ring[:1]):
        if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:
            inside = not inside
    return inside


def frame(origin, angle=0):
    c,s = math.cos(angle),math.sin(angle)
    def to_world(x,y):
        return (origin[0]+c*x-s*y, origin[1]+s*x+c*y)
    return to_world


def edges(ring, court=False):
    ccw = sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(ring,ring[1:]+ring[:1]))>0
    for idx,(a,b) in enumerate(zip(ring,ring[1:]+ring[:1])):
        if ccw == court:
            a,b = b,a
        yield idx,frame(a,math.atan2(b[1]-a[1], b[0]-a[0])),math.dist(a,b)


class Builder:
    def __init__(self, root):
        self.root = root
        self.parts = defaultdict(lambda: ([], []))

    def mesh(self, name, mat, verts, faces):
        vertices, polygons = self.parts[name,mat]
        idx = len(vertices)
        x,y,z = self.root.location
        vertices.extend((p[0]-x,p[1]-y,p[2]-z) for p in verts)
        polygons.extend(tuple(i+idx for i in face) for face in faces)

    def box(self,name,mat,F,x1,y1,x2,y2,z1,z2):
        if min(x2-x1,y2-y1,z2-z1)<=0: return
        ring=[F(x1,y1),F(x2,y1),F(x2,y2),F(x1,y2)]
        self.mesh(name,mat,[(*p,z) for z in (z1,z2) for p in ring],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])

    def beam(self,name,mat,a,b,w,h=None):
        a,b=Vector(a),Vector(b)
        v=(b-a).normalized()
        side=v.cross(Vector((0,0,1) if abs(v.z)<.999 else (0,1,0))).normalized()*w/2
        up=v.cross(side).normalized()*(h or w)/2
        self.mesh(name,mat,[p+u*side+k*up for p in (a,b) for u,k in [(-1,-1),(1,-1),(1,1),(-1,1)]],[(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)])

    def slab(self,name,mat,ring,z,h,holes=()):
        rings=[ring]+list(holes)
        vs=[]; constraints=[]
        for loop in rings:
            n=len(vs)
            vs.extend(Vector(v) for v in loop)
            constraints.extend((n+i,n+(i+1)%len(loop)) for i in range(len(loop)))
        verts,_,tri,*_=delaunay_2d_cdt(vs,constraints,[],0,.00001)
        selected=[]
        for face in tri:
            p=sum((verts[i] for i in face),Vector((0,0)))/len(face)
            if contains(p,ring) and not any(contains(p,r) for r in holes): selected.append(face)
        n=len(verts)
        self.mesh(name,mat,[(*p,t) for t in (z,h) for p in verts],[tuple(reversed(f)) for f in selected]+[tuple(n+i for i in f) for f in selected])
        for j,loop in enumerate(rings):
            for _,F,L in edges(loop,j>0):
                a,b=F(0,0),F(L,0)
                self.mesh(name,mat,[(*a,z),(*b,z),(*b,h),(*a,h)],[(0,1,2,3)])

    def post(self,name,mat,p,r,z1,z2):
        ring=[(p[0]+r*math.cos(i*math.tau/24),p[1]+r*math.sin(i*math.tau/24)) for i in range(24)]
        n=len(ring)
        self.mesh(name,mat,[(*q,z) for z in (z1,z2) for q in ring],[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)])

    def finish(self):
        for (name,mat),(vs,fs) in self.parts.items():
            mesh=bpy.data.meshes.new(name)
            mesh.from_pydata(vs,[],fs); mesh.materials.append(mat);mesh.update()
            ob=bpy.data.objects.new(self.root['id']+' | '+name,mesh)
            self.root.users_collection[0].objects.link(ob)
            ob.parent=self.root
            ob['asset_id']=self.root['id']
            ob['phase']=2
            ob['component']=name
