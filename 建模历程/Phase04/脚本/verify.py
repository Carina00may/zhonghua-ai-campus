"""Blender 4.3: blender -b -P verify.py . Reopens both saved models without writing either."""
import bpy, json, math, hashlib, re
from pathlib import Path
from collections import Counter, defaultdict
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import numpy as np
out=Path(__file__).resolve().parents[1]
def digest(o):
    m=o.data; parts=[]
    for seq,prop,n,dtype in [(m.vertices,'co',3,'f4'),(m.loops,'vertex_index',1,'i4'),(m.polygons,'loop_total',1,'i4')]:
        a=np.empty(len(seq)*n,dtype);seq.foreach_get(prop,a);parts.append(a.tobytes())
    parts.append(np.asarray(o.matrix_world,dtype='f4').tobytes())
    return hashlib.sha256(b''.join(parts)).hexdigest()
def previous_set():
    return {o.name:digest(o) for o in bpy.context.scene.objects if o.type=='MESH' and (str(o.get('phase',''))=='03.patch02' or o.get('revision')=='03.patch02' or (o.name.startswith(('ZHC-001','ZHC-003')) and (' | ' in o.name)))}
bpy.ops.wm.open_mainfile(filepath=str(out.parent/'Phase03/patch02/Zhonghua_Campus_Phase03_patch02.blend'))
prev=previous_set();approved={o.name:o.get('asset_id') for o in bpy.context.scene.objects if o.type=='MESH' and str(o.get('phase',''))=='03.patch02'};baseline={m.name for m in bpy.data.meshes}
bpy.ops.wm.open_mainfile(filepath=str(out/'Zhonghua_Campus_Phase04.blend'))
s=bpy.context.scene;dg=bpy.context.evaluated_depsgraph_get();meshes=[o for o in s.objects if o.type=='MESH' and not o.hide_render];used={o.data for o in meshes};result={}
before={n:digest(bpy.data.objects[n]) if bpy.data.objects.get(n) else None for n in prev}
result['baseline_hash_check']={'count':len(prev),'identical':sum(before[n]==v for n,v in prev.items()),'modified':[n for n,v in prev.items() if before[n] and before[n]!=v],'replaced':[n for n,v in prev.items() if not before[n]]}
result['accepted_patch']={}
for code in ('ZHC-001','ZHC-003'):
    names=[n for n,c in approved.items() if c==code]
    result['accepted_patch'][code]={'count':len(names),'equal':sum(before[n]==prev[n] for n in names),'changed':[n for n in names if before[n]!=prev[n]]}
result['scene']={'objects':len(s.objects),'visible_mesh_objects':len(meshes),'unique_visible_meshes':len(used),'polygons_shared_once':sum(len(m.polygons) for m in used),'materials':len(bpy.data.materials)}
tris={m:sum(p.loop_total-2 for p in m.polygons) for m in used};result['scene']['triangles_instances_expanded']=sum(tris[o.data] for o in meshes);result['scene']['largest_meshes']=sorted([(m.name,v) for m,v in tris.items()],key=lambda x:-x[1])[:8]
result['images']=[dict(name=i.name,packed=bool(i.packed_file),source=i.source,missing=bool(i.source=='FILE' and not i.packed_file and not Path(bpy.path.abspath(i.filepath)).is_file())) for i in bpy.data.images if i.name not in ('Render Result','Viewer Node')]
result['aerial_elevation_degrees']={o.name:round(math.degrees(math.asin(min(1,max(-1,-(o.matrix_world.to_quaternion()@Vector((0,0,-1))).z)))),3) for o in (bpy.data.objects['04 01_校园东南鸟瞰'],bpy.data.objects['04 02_校园反向鸟瞰'],bpy.data.objects['04 03_校园正北总图'])}
result['fonts_missing']=[i.name for i in bpy.data.fonts if i.filepath and i.filepath!='<builtin>' and not i.packed_file and not Path(bpy.path.abspath(i.filepath)).is_file()]
result['empty_material_slots']=[o.name for o in meshes if not o.material_slots or any(x.material is None for x in o.material_slots)]
result['nonfinite_or_zero_scale']=[o.name for o in meshes if not np.isfinite(np.asarray(o.matrix_world)).all() or abs(o.matrix_world.to_3x3().determinant())<1e-10]
result['negative_determinants']=[o.name for o in meshes if o.matrix_world.to_3x3().determinant()<0]
result['armatures_and_human_name_matches']=[o.name for o in s.objects if o.type=='ARMATURE' or re.search(r'人物|学生模型|行人|humanoid|character|pedestrian',o.name,re.I)]
result['legacy_name_on_display']=[o.name for o in s.objects if o.type=='FONT' and any(t in o.data.body for t in ('倬云楼','思诚楼','如是楼','如如楼'))]
result['ids']={i:sum(o.get('id')==i for o in s.objects) for i in ['ZHC-'+str(x).zfill(3) for x in range(1,10)]+['ZHC-P15']}
result['route_aliases']=json.loads(s['asset_aliases'])
bad={}
for m in used:
    ar=np.empty(len(m.polygons),'f4');m.polygons.foreach_get('area',ar)
    count=int(np.count_nonzero(~np.isfinite(ar)|(ar<1e-12)))
    if count:bad[m.name]=dict(faces=count,inherited_name=m.name in baseline)
result['zero_area_faces']=bad
dups=defaultdict(list)
for o in meshes:dups[(o.data.name,tuple(np.asarray(o.matrix_world).round(5).ravel()))].append(o.name)
def in_complete(o):
    return o.visible_get(view_layer=s.view_layers['完整'])
result['same_mesh_and_transform']=[v for v in dups.values() if len(v)>1]
dups_full=defaultdict(list)
for o in meshes:
    if in_complete(o):dups_full[(o.data.name,tuple(np.asarray(o.matrix_world).round(5).ravel()))].append(o.name)
result['same_mesh_and_transform_complete_layer']=[v for v in dups_full.values() if len(v)>1]
# Closed shell orientation for newly generated mesh datablocks, separately from open glazing / leaf sheets.
import bmesh
shells={'closed':0,'open':0,'substantive_inward':{},'closed_mixed_winding':{}}
for m in used:
    if m.name in baseline:continue
    bm=bmesh.new();bm.from_mesh(m);unseen=set(bm.faces);inv=mix=0
    while unseen:
        f=unseen.pop();group=[f];closed=True;winding=True
        for f in group:
            for edge in f.edges:
                if not edge.is_manifold:closed=False
                elif not edge.is_contiguous:winding=False
                for g in edge.link_faces:
                    if g in unseen:unseen.remove(g);group.append(g)
        if not closed:shells['open']+=1;continue
        shells['closed']+=1
        if not winding:mix+=1;continue
        origin=group[0].verts[0].co
        measure=sum((f.calc_center_median()-origin).dot(f.normal)*f.calc_area() for f in group)/3
        if measure< -1e-8:inv+=1
    bm.free()
    if inv:shells['substantive_inward'][m.name]=inv
    if mix:shells['closed_mixed_winding'][m.name]=mix
result['normal_audit_new_datablocks']=shells
vs=[];faces=[];owners=[]
floor_names=('LAND','BANKS','STREET','PUBLIC · 步行','GREEN','SITE04','BR-01','CTX04','ZHC-009')
for ob in meshes:
    if not (ob.name.startswith(floor_names) or any(w in ob.name for w in ('门前','人行','草带','种植床','滨河','操场','草坪','田径场','铺地','门前分段','树池内土','前场'))):continue
    k=len(vs);vs.extend(ob.matrix_world@v.co for v in ob.data.vertices)
    for f in ob.data.polygons:faces.append([i+k for i in f.vertices]);owners.append(ob.name)
ground=BVHTree.FromPolygons(vs,faces)
def floor(x,y,z):
    co,_,idx,_=ground.ray_cast((x,y,z),(0,0,-1),10)
    return (co.z,owners[idx]) if idx is not None else (None,None)
# Examine the bottom ring of one actual structural batch per building. A supporting floor
# may sit above the landscape, so these numbers describe a landscape-relative range.
samples={}
for name in ['ZHC-001 | P47 首层柱','ZHC-002 | 玻璃厅支柱','ZHC-003 | 首层基板','ZHC-004 | 大跨首层基板','ZHC-005 | 底层圆形结构柱','ZHC-006 | 入口翼通高墙垛','ZHC-007 | 入口翼通高墙垛','ZHC-008 | 低翼基板','ZHC-009 · 跑道基面']:
    o=bpy.data.objects[name];vs0=[o.matrix_world@v.co for v in o.data.vertices];base=min(v.z for v in vs0);points=list(dict.fromkeys((round(v.x,3),round(v.y,3)) for v in vs0 if abs(v.z-base)<.012))
    hits=[]
    for x,y in points:
        z,n=floor(x,y,base+.003)
        if z is not None:hits.append(base-z)
    samples[name]={'base_z_m':round(base,3),'bottom_points':len(points),'ground_hits':len(hits),'difference_to_underlying_surface_m':[round(min(hits),3),round(max(hits),3)] if hits else None}
result['building_base_samples']=samples
# Across source datablocks, detect identical geometry in the same transform on the complete layer.
same=defaultdict(list)
for o in meshes:
    if in_complete(o) and 'lod_mesh' not in o:
        same[(digest(o),tuple(m.name if m else None for m in o.data.materials))].append(o.name)
result['coincident_geometry_and_material_complete_layer']=[v for v in same.values() if len(v)>1]
paths={}
for o in s.objects:
    if 'walk_points' not in o:continue
    raw=json.loads(o['walk_points']);zs=json.loads(o['walk_eye_z']) if 'walk_eye_z' in o else [1.79]*len(raw)
    pts=[Vector((*p,z)) for p,z in zip(raw,zs)]
    hits=[];groundsamples=[];miss=0;surf=Counter()
    for a,b in zip(pts,pts[1:]):
        d=(b-a).normalized();normal=Vector((-d.y,d.x,0)).normalized()
        for lateral,dz in [(0,0),(-.20,-.32),(.20,-.32),(0,-.87)]:
            off=normal*lateral+Vector((0,0,dz))
            flag,co,_,_,ob,_=s.ray_cast(dg,a+off,d,distance=(b-a).length)
            if flag:hits.append(dict(offset=lateral,eye_drop=dz,at=[round(v,2) for v in co],object=ob.name))
        n=math.ceil((b-a).length)
        for j in range(n+1):
            p=a.lerp(b,j/n);actual,kind=floor(*p)
            if actual is None:miss+=1
            else:groundsamples.append(p.z-actual);surf[kind]+=1
    paths[o.name]={'length_m':round(sum((b-a).length for a,b in zip(pts,pts[1:])),2),'frame_range':[o['start_frame'],o['last_frame']],'support_samples':len(groundsamples),'missing_support':miss,'eye_to_surface_m':[round(min(groundsamples),3),round(max(groundsamples),3)] if groundsamples else None,'hits':hits,'surfaces':dict(surf)}
result['walks']=paths
bad=[];missing=[];count=0
for o in meshes:
    if 'lod_mesh' not in o or not o.name.startswith('落叶乔木'):continue
    count+=1;p=o.matrix_world.translation;z,kind=floor(p.x,p.y,p.z+.08)
    if z is None:missing.append(o.name)
    elif abs(z-p.z)>.05:bad.append([o.name,round(p.z-z,3),kind,[round(p.x,2),round(p.y,2)]])
result['tree_root_contacts']={'trees':count,'tolerance_m':.05,'outside_tolerance':bad,'no_registered_surface':missing}
libs={}
for f in sorted((out/'资产').glob('*.blend')):
    with bpy.data.libraries.load(str(f)) as (src,dest):libs[f.name]={'collections':list(src.collections),'meshes':len(src.meshes),'materials':len(src.materials),'images':list(src.images)}
result['append_libraries']=libs
(out/'核验/工程检查.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
print('QC',result['scene'],result['baseline_hash_check']['count'],[(n,len(v['hits']),v['missing_support']) for n,v in paths.items()], 'TREES',count,len(bad),len(missing),flush=True)
