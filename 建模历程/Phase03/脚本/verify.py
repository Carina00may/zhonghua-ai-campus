import bpy,json,sys,struct,math,hashlib
from pathlib import Path
from collections import Counter
from mathutils import Vector
from mathutils.bvhtree import BVHTree
out=Path(__file__).resolve().parents[1];info={}
def opened(path):
    bpy.ops.wm.open_mainfile(filepath=str(path));sc=bpy.context.scene
    missing=[i.name for i in bpy.data.images if i.source=='FILE' and not i.packed_file and not Path(bpy.path.abspath(i.filepath)).is_file()]
    return sc,{'objects':len(sc.objects),'materials':len(bpy.data.materials),'external_libraries':len(bpy.data.libraries),'missing_images':missing,'external_fonts':[f.name for f in bpy.data.fonts if f.filepath not in ('','<builtin>') and not f.packed_file]}
def rig_path(sc):
    dg=bpy.context.evaluated_depsgraph_get();o=sc.objects['FP_道路至观众厅'];curves=sorted((f for f in o.animation_data.action.fcurves if f.data_path=='location'),key=lambda f:f.array_index)
    m=o.parent.matrix_world;end=int(o.animation_data.action.frame_range[1]);pos=lambda frame:m@Vector(tuple(c.evaluate(frame) for c in curves))
    hits=Counter();examples=[];a=pos(100);off=[Vector((x,y,z)) for x,y in [(0,0),(.16,0),(-.16,0),(0,.16),(0,-.16)] for z in (0,-.8,-1.25)]
    for f in range(101,end+1):
        b=pos(f);v=b-a
        for shift in off:
            if v.length<1e-8:continue
            hit,pt,n,idx,obj,mat=sc.ray_cast(dg,a+shift,v.normalized(),distance=v.length)
            if hit:
                hits[obj.name]+=1
                if len(examples)<6:examples.append([f,obj.name,list(pt)])
        a=b
    return {'frames':[100,end],'fps':24,'rays_per_segment':len(off),'hits':dict(hits),'examples':examples}
for file in ['Zhonghua_Campus_Phase03.blend','资产/山峰剧场_Phase03.blend','资产/剧场_PBR材质库.blend']:
    sc,data=opened(out/file);info[file]=data
    if '材质库' in file:continue
    data['view_layers']=[l.name for l in sc.view_layers];data['path']=rig_path(sc)
    data['groups']={c.name:len(c.objects) for c in bpy.data.collections if c.name.startswith('Theatre_')}
    if '资产' not in file:continue
    components=[c for c in bpy.data.collections if c.name.startswith('Theatre_') and c.name not in ('Theatre_Cameras','Theatre_Section','Theatre_Seats')]
    source_names={c.name:{o.name for o in c.all_objects if o.type=='MESH'} for c in components}
    # Some inherited meshes retain their rotated campus-local basis. Their
    # transformed box corners would overstate the outer limits of the building.
    outer_points=[o.matrix_world@v.co for o in bpy.context.view_layer.objects if o.type=='MESH' for v in o.data.vertices]
    source_bounds=[[min(p[axis] for p in outer_points),max(p[axis] for p in outer_points)] for axis in range(3)]
    seats=[o for o in bpy.data.collections['Theatre_Seats'].objects if o.type=='MESH'];data['seats']=len(seats);data['unique_seat_meshes']=len({o.data for o in seats})
    proto=seats[0].data;proto.calc_loop_triangles();data['triangles_per_high_seat']=len(proto.loop_triangles)
    trees=[]
    for o in bpy.data.collections['Theatre_Auditorium'].objects:
        if o.type=='MESH' and '阶梯排台' in o.name:
            trees.append(BVHTree.FromPolygons([o.matrix_world@v.co for v in o.data.vertices],[list(f.vertices) for f in o.data.polygons]))
    errors=[];maxgap=0
    for o in seats:
        for x in (-.14,.134):
            for y in (-.178*1.10,.178*1.10):
                pt=o.matrix_world@Vector((x,y,0));verts=[t.ray_cast(pt+Vector((0,0,.04)),Vector((0,0,-1)),.12)[0] for t in trees];delta=[abs(v.z-pt.z) for v in verts if v is not None]
                if not delta or min(delta)>.002:errors.append(o.name)
                elif delta:maxgap=max(maxgap,min(delta))
    data['seat_support']={'tested_feet':4*len(seats),'unsupported_or_intersecting_2mm':len(errors),'max_abs_gap_m':maxgap}
    triangles=0
    for o in bpy.context.view_layer.objects:
        if o.type=='MESH':
            o.data.calc_loop_triangles();triangles+=len(o.data.loop_triangles)
    data['high_visible_triangles']=triangles
def parse(path):
    raw=path.read_bytes();ln=struct.unpack_from('<I',raw,12)[0];d=json.loads(raw[20:20+ln])
    if path.name=='山峰剧场.glb':
        mismatch={}
        for n in d['nodes']:
            group=n.get('name')
            if group not in source_names:continue
            exported={d['nodes'][i]['name'] for i in n.get('children',[]) if 'mesh' in d['nodes'][i]}
            missing=source_names[group]-exported
            extra=exported-source_names[group]
            if missing or extra:mismatch[group]={'missing':sorted(missing),'extra':sorted(extra)}
        info['component_comparison']={'compared_source_meshes_excluding_seats':sum(map(len,source_names.values())),'mesh_name_differences':mismatch}
    meshtri=[sum(d['accessors'][p['indices']]['count']//3 for p in m['primitives']) for m in d['meshes']]
    total=instances=0
    for n in d['nodes']:
        if 'mesh' not in n:continue
        ext=n.get('extensions',{}).get('EXT_mesh_gpu_instancing');count=d['accessors'][ext['attributes']['TRANSLATION']]['count'] if ext else 1
        if ext:instances+=count
        total+=count*meshtri[n['mesh']]
    return {'bytes':len(raw),'nodes':len(d['nodes']),'mesh_definitions':len(d['meshes']),'unique_mesh_triangles':sum(meshtri),'instanced_scene_triangles':total,'seat_instances':instances,'layer_nodes':[n['name'] for n in d['nodes'] if n.get('name','').startswith('Theatre_')],'images_embedded':all('bufferView'in i for i in d.get('images',[])),'image_count':len(d.get('images',[])),'alpha_blend':[m.get('name') for m in d['materials'] if m.get('alphaMode')=='BLEND']}
for f in (out/'实时').glob('*.glb'):info[f.name]=parse(f)
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=str(out/'实时/山峰剧场.glb'))
bpy.context.view_layer.update();meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
v=[o.matrix_world@co.co for o in meshes for co in o.data.vertices]
info['glb_reimport']={'meshes':len(meshes),'bounds_xyz_m':[[min(p[a] for p in v),max(p[a] for p in v)] for a in range(3)],'normals_nonfinite':sum(not all(math.isfinite(n) for n in v.normal) for d in {o.data for o in meshes} for v in d.vertices)}
result=info['glb_reimport']
result['source_bounds_xyz_m']=source_bounds
result['max_bound_change_m']=max(abs(a-b) for src,dst in zip(source_bounds,result['bounds_xyz_m']) for a,b in zip(src,dst))
(out/'核验/Blender核验.json').write_text(json.dumps(info,ensure_ascii=False,indent=2))
