import math, sys, json, random
from pathlib import Path
import bpy
from mathutils import Vector
OUT=Path(__file__).resolve().parents[1]
ROOT=OUT.parent
sys.dont_write_bytecode=True
sys.path.insert(0,str(ROOT/'Phase02/脚本'))
from geometry import Builder, frame, edges, contains
from materials import linear, surface
sc=bpy.context.scene
data=json.loads((ROOT/'Phase01/数据/campus.json').read_text())
assets={a['id']:a for a in data['assets']}
roots={o['id']:o for o in sc.objects if 'id' in o}
I=frame((0,0))
def old(n):return bpy.data.materials['P2 '+n]
def material(n,hex,rough,metal=0,grain=0,scale=100):
    m=surface('04 '+n,hex,rough,metal,grain,scale);m.name='04 · '+n;return m
def group(key,name,source):
    c=bpy.data.collections.new('04 · '+name);sc.collection.children.link(c)
    r=bpy.data.objects.new(name,None);c.objects.link(r);r['id']=key;r['evidence']=source
    return r
def edge(code,k):return list(edges(assets[code]['footprints_m'][0]))[k][1:]
def place(b,n,m,F,x,y,z,a,c,d):
    b.box(n,m,F,x-a/2,y-c/2,x+a/2,y+c/2,z,z+d)
def tube(b,n,m,a,c,r1,r2=None,sides=9):
    p,q=Vector(a),Vector(c);axis=(q-p).normalized();u=axis.cross(Vector((0,1,0)) if abs(axis.y)<.95 else Vector((1,0,0))).normalized();v=axis.cross(u)
    vs=[t+(u*math.cos(j*math.tau/sides)+v*math.sin(j*math.tau/sides))*r for t,r in ((p,r1),(q,r2 if r2 is not None else r1)) for j in range(sides)]
    b.mesh(n,m,vs,[tuple(reversed(range(sides))),tuple(range(sides,sides*2))]+[(j,(j+1)%sides,(j+1)%sides+sides,j+sides) for j in range(sides)])
def remove(o): bpy.data.objects.remove(o,do_unlink=True)
def glaz(b,F,l,r,y,z,t,trim,parts=2):
    glass=old('中性低铁建筑玻璃')
    b.box('退后窗墙玻璃',glass,F,l,y,r,y+.022,z,t)
    for i in range(parts+1):
        x=l+i*(r-l)/parts;b.box('门窗竖框',trim,F,x-.032,y-.05,x+.032,y+.035,z,t)
    for h in (z,t-.056):b.box('门窗横框',trim,F,l,y-.05,r,y+.035,h,h+.056)
def strip(b,n,m,F,points,width,z,h):
    for (x,y),(a,c) in zip(points,points[1:]):
        p=F(x,y);q=F(a,c);G=frame(p,math.atan2(q[1]-p[1],q[0]-p[0]));b.box(n,m,G,0,-width/2,math.dist(p,q),width/2,z,h)
def cc(n):return bpy.data.collections[n]
def worldpixel(x,y):s=data['calibration']['metres_per_reference_pixel'];return ((x-1180)*s,(555-y)*s)
fieldF=frame(worldpixel(1667,590),math.radians(-15))
jring=assets['ZHC-004']['footprints_m'][0]
jf=frame(jring[0],math.atan2(jring[3][1]-jring[0][1],jring[3][0]-jring[0][0]))
