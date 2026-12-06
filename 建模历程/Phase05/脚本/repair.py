"""Revisions identified by camera matching, ray probes and the first render contact sheet."""
from common import *
import json
from pathlib import Path
def refine(out,cam):
    # The two former paving slabs shared an overlapping 1 mm separation. Tile their union instead.
    for key in ['公寓入口前场矩形铺石','宅间路至转角灰石收边']:
        ob=next(o for o in sc.objects if o.get('component')==key);remove(ob)
    r=bpy.data.objects['实景地表与边界'];b=Builder(r);stone=bpy.data.materials['04 · 公寓门前细缝灰石板']
    rings=[]
    for code,k in [('ZHC-006',2),('ZHC-007',4)]:
        F,L=edge(code,k)
        for x0,y0,x1,y1 in [(L*.56,-13.55,L+8.3,-3.44),(L-.25,-3.44,L+8.3,.05)]:
            rings.append([F(x0,y0),F(x1,y0),F(x1,y1),F(x0,y1)])
    from mathutils.geometry import delaunay_2d_cdt
    from geometry import contains
    verts=[Vector(v) for ring in rings for v in ring]
    edges=[(i*4+j,i*4+(j+1)%4) for i in range(len(rings)) for j in range(4)]
    v,_,f,*_=delaunay_2d_cdt(verts,edges,[],0,1e-6)
    inside=[p for p in f if any(contains(sum((v[i] for i in p),Vector((0,0)))/len(p),ring) for ring in rings)]
    # Build a single watertight skin around the union of the two adjacent residence aprons.
    from collections import Counter
    counts=Counter(tuple(sorted((a,c))) for p in inside for a,c in zip(p,p[1:]+p[:1]))
    n=len(v);faces=[tuple(reversed(p)) for p in inside]+[tuple(i+n for i in p) for p in inside]
    faces += [(a,c,c+n,a+n) for p in inside for a,c in zip(p,p[1:]+p[:1]) if counts[tuple(sorted((a,c)))]==1]
    b.mesh('05 公寓前场齐平石板',stone,[(*xy,z) for z in (.118,.141) for xy in v],faces)
    b.finish()
    # P02 and P18 look along opposite long facades at the same short end. The second downpipe is
    # visible in P02 between the corner and the first upper opening. Its diameter is approximate.
    b=Builder(roots['ZHC-004']);D=math.dist(jring[0],jring[1]);y=D-5.95;steel=old('阳极氧化铝')
    tube(b,'P02 反向转角落水管',steel,(*jf(-.12,y),.15),(*jf(-.12,y),17.72),.09,sides=20)
    for h in (1.1,4.6,8.1,11.6,15.1):tube(b,'P02 落水管箍',old('深灰窗框'),(*jf(-.12,y),h),(*jf(-.12,y),h+.035),.097,sides=20)
    b.finish()
    result=json.loads((out/'考据/P02复算.json').read_text());x,y,z,az,el,roll,f=result['p']
    a,h=map(math.radians,(az,el));p=Vector((*jf(x,y),z));q=Vector((*jf(x+math.sin(a)*math.cos(h),y+math.cos(a)*math.cos(h)),z+math.sin(h)))
    o=cam('P02 提高机位复算',p,q,36*f/800);o.rotation_euler.rotate_axis('Z',math.radians(roll));o.data.sensor_fit='HORIZONTAL';o['aspect']=[4,3]
    # Recover the visible grass bed and stems from P02. Intersect the fitted camera rays
    # with the measured model pavement and leave the verified walking corridors clear.
    bpy.context.view_layer.update()
    def ground(px,py,z=.15):
        v=o.matrix_world.to_quaternion()@Vector(((px-400)/f,(300-py)/f,-1))
        return p+v*((z-p.z)/v.z)
    ring=[ground(*uv) for uv in [(1,463),(118,431),(197,433),(214,461),(191,489),(103,521),(1,545)]]
    ring=[tuple(t.xy) for t in ring]
    turf=bpy.data.materials['04 · 场边种植土'];b=Builder(r);b.slab('P02 跑道与长檐间植床',turf,ring,.119,.154);b.finish()
    paths=[]
    for c in sc.objects:
        if 'walk_points' in c:
            pts=[Vector(q[:2]) for q in json.loads(c['walk_points'])];paths+=list(zip(pts,pts[1:]))
    def near_path(pt,radius):
        for a,b in paths:
            v=b-a;d=min(1,max(0,(pt-a).dot(v)/max(1e-9,v.length_squared)))
            if (pt-a-v*d).length<radius:return True
        return False
    plant=cc('04 · 实景种植');rng=random.Random(152)
    prototypes=[next(n for n in plant.objects if n.name.startswith('观赏草'+str(i)) and n.get('lod_mesh')) for i in (1,2,3)]
    for j in range(230):
        x=rng.uniform(min(t[0] for t in ring),max(t[0] for t in ring));y=rng.uniform(min(t[1] for t in ring),max(t[1] for t in ring))
        if not contains((x,y),ring) or near_path(Vector((x,y)),1.):continue
        n=prototypes[j%3].copy();plant.objects.link(n);n.location=(x,y,.154);n.scale=(rng.uniform(.7,1.3),)*3;n.rotation_euler.z=rng.random()*math.tau
    # Actual event photographs show a charcoal stage deck, independent of the wood in the seat rows.
    stage=bpy.data.objects['舞台木地板'];mat=stage.data.materials[0].copy();mat.name='05 · 舞台深色面层';mat.diffuse_color=linear('4b4545')
    bs=mat.node_tree.nodes['Principled BSDF'];bc=bs.inputs['Base Color']
    mix=mat.node_tree.nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=.9
    mat.node_tree.links.new(bc.links[0].from_socket,mix.inputs[1]);mix.inputs[2].default_value=(.23,.25,.27,1);mat.node_tree.links.new(mix.outputs[0],bc);stage.data.materials[0]=mat
    stage['evidence']='2026-04-28 崇明区新闻办活动现场：深色台面；固定表材未知'
