"""Incremental source edits. Run with Blender 4.3 and Phase07 open."""
import bpy, json, re, math, tempfile, struct
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree

out=Path(__file__).resolve().parents[1]
rt=out/'实时'
scene=bpy.context.scene
pattern=re.compile('P47 南面连续楼板前沿|翼间楼层边口|翼间门厅.*[梃档]|端廊梯扶手|正面箱形弦杆|三组V形腹杆|节点箱形立柱|端脚底板|P41 公共休息长凳面|连桥斜撑|外梯踏板|V柱清水混凝土|洞口过梁|楼梯休息平台|入口翼层间梁|折面阳台金属实栏板|悬挑前厅石材封边|公共主入口 门边框|草坪边坐凳座面|桥头边梁|灯架横担|首层柱|窗间横墙带|檐口浅色板带')
refined=[]
for o in scene.objects:
    if o.type!='MESH' or o.hide_render or o.name not in bpy.context.view_layer.objects or not pattern.search(o.name):continue
    if any(m.type=='BEVEL' for m in o.modifiers):continue
    m=o.modifiers.new('08 · 实景构件边缘','BEVEL')
    m.width=.003 if re.search('梃|档|拉手|边框|扶手|底板',o.name) else .012
    m.segments=2;m.limit_method='ANGLE';m.harden_normals=True
    refined.append(o)

for m in bpy.data.materials:
    if not m.use_nodes:continue
    textile=bool(re.search('软包|织物',m.name))
    wood=bool(re.search('白蜡木|阶梯木面|体育木地板',m.name))
    if not textile and not wood:continue
    tree=m.node_tree; bs=next(n for n in tree.nodes if n.type=='BSDF_PRINCIPLED')
    geom=tree.nodes.new('ShaderNodeNewGeometry')
    axis=tree.nodes.new('ShaderNodeVectorMath');axis.operation='MULTIPLY'
    axis.inputs[1].default_value=(7,78,32) if wood else (180,205,165)
    tree.links.new(geom.outputs['Position'],axis.inputs[0])
    noise=tree.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=1;noise.inputs['Detail'].default_value=2
    tree.links.new(axis.outputs[0],noise.inputs[0])
    ramp=tree.nodes.new('ShaderNodeMapRange');ramp.inputs['To Min'].default_value=.39 if wood else .65
    ramp.inputs['To Max'].default_value=.59 if wood else .91
    tree.links.new(noise.outputs['Fac'],ramp.inputs[0]);tree.links.new(ramp.outputs[0],bs.inputs['Roughness'])
    if textile:bs.inputs['Sheen Weight'].default_value=.19
    for i,n in enumerate([geom,axis,noise,ramp]):n.location=(bs.location.x-880+i*200,bs.location.y-590)
    ramp.label='08 · 材料微表面'
# Use evaluated, world-space edges and visibility rays to draw the original theatre.
def drawing():
    vertices=[];faces=[];edges=[];dg=bpy.context.evaluated_depsgraph_get()
    for name in ['Exterior','Roof','Structure','Facade']:
        for ob in bpy.data.collections['Theatre_'+name].objects:
            if ob.hide_render or ob.type!='MESH' or re.search('广场|草|灯体|铺石|磨砂面',ob.name):continue
            ev=ob.evaluated_get(dg);mesh=ev.to_mesh();base=len(vertices)
            vertices.extend(ev.matrix_world@p.co for p in mesh.vertices)
            adj={}
            for f in mesh.polygons:
                idx=[base+i for i in f.vertices];faces.append(idx)
                normal=(ev.matrix_world.to_3x3().inverted().transposed()@f.normal).normalized()
                for a,b in zip(idx,idx[1:]+idx[:1]):adj.setdefault(tuple(sorted((a,b))),[]).append(normal)
            edges.extend(k for k,ns in adj.items() if len(ns)==1 or any(n.dot(ns[0])<.91 for n in ns[1:]))
            ev.to_mesh_clear()
    view=Vector((.96,-.16,.34)).normalized()
    side=Vector((0,0,1)).cross(view).normalized();up=view.cross(side)
    bvh=BVHTree.FromPolygons(vertices,faces)
    xy=[(v.dot(side),-v.dot(up)) for v in vertices]
    x0=min(x for x,y in xy);y0=min(y for x,y in xy);w=max(x for x,y in xy)-x0;h=max(y for x,y in xy)-y0
    def point(v):return f'{(v.dot(side)-x0)*1000/w+8:.2f} {(-v.dot(up)-y0)*1000/w+8:.2f}'
    lines=[]
    for a,b in edges:
        start,end=vertices[a],vertices[b];steps=max(1,math.ceil((end-start).length/.18));first=None
        for i in range(steps):
            mid=start.lerp(end,(i+.5)/steps)
            hit=bvh.ray_cast(mid+view*.035,view,350)[0]
            if hit is None and first is None:first=i
            if first is not None and (hit is not None or i==steps-1):
                stop=i if hit is not None else i+1
                lines.append('M'+point(start.lerp(end,first/steps))+'L'+point(start.lerp(end,stop/steps)));first=None
    fills=[]
    light=Vector((-.4,-.7,.8)).normalized()
    for face in faces:
        points=[vertices[i] for i in face]
        normal=(points[1]-points[0]).cross(points[2]-points[0]).normalized()
        if normal.dot(view)<.025:continue
        depth=sum(v.dot(view) for v in points)/len(points)
        tone=.065+.17*(1-max(0,normal.dot(light)))
        color='#' + ''.join(f'{round(a*(1-tone)+b*tone):02x}' for a,b in zip((246,240,223),(65,90,76)))
        coords=' '.join(point(v).replace(' ',',') for v in points)
        fills.append((depth,f'<polygon fill="{color}" points="{coords}"/>'))
    paint=''.join(poly for _,poly in sorted(fills))
    height=h*1000/w+16
    (rt/'theatre-etching.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="1016" height="{height:.2f}" viewBox="0 0 1016 {height:.2f}">{paint}<path fill="none" stroke="#405e4d" stroke-width="1.45" stroke-linecap="round" d="'+' '.join(lines)+'"/></svg>')
drawing()
# Bring the same bevel geometry into the existing packed GLBs, retaining their PBR materials and regional nodes.
def glb_read(file):
    b=file.read_bytes();n=struct.unpack_from('<I',b,12)[0]
    return json.loads(b[20:20+n]),bytearray(b[28+n:])
def glb_write(file,j,data):
    j['buffers'][0]['byteLength']=len(data)
    raw=json.dumps(j,separators=(',',':'),ensure_ascii=False).encode();raw+=b' '*(-len(raw)%4);data+=b'\0'*(-len(data)%4)
    file.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(raw)+len(data),len(raw),0x4e4f534a)+raw+struct.pack('<II',len(data),0x004e4942)+data)
scenes=['site','plaza','west','teaching','field']
if (rt/'story.json').exists():
    story=json.loads((rt/'story.json').read_text())
    chapters=[{'name':'开场','shots':[story['opening']]},*story['chapters']]
    coll=bpy.data.collections.new('08 · 章节摄影机');scene.collection.children.link(coll)
    def convert(p):return Vector((p[0],-p[2],p[1]))
    for ch in chapters:
        for shot in ch['shots']:
            camera=bpy.data.cameras.new(ch['name']+' · '+shot['label'])
            ob=bpy.data.objects.new('08 '+camera.name,camera);coll.objects.link(ob)
            camera.sensor_fit='VERTICAL';camera.lens=camera.sensor_height/(2*math.tan(math.radians(shot['fov'])/2))
            camera.clip_start=.22;camera.clip_end=1500
            ob['实时路径']=json.dumps(shot,ensure_ascii=False)
            for key,fr in [('start',1),('end',1+round(shot['seconds']*scene.render.fps/scene.render.fps_base))]:
                a,b=shot[key];ob.location=convert(a);ob.rotation_euler=(convert(b)-ob.location).to_track_quat('-Z','Y').to_euler()
                ob.keyframe_insert(data_path='location',frame=fr);ob.keyframe_insert(data_path='rotation_euler',frame=fr)
            for curve in ob.animation_data.action.fcurves:
                for pt in curve.keyframe_points:pt.handle_left_type='AUTO_CLAMPED';pt.handle_right_type='AUTO_CLAMPED'
            if ch['name']=='开场':scene.camera=ob
    scene.frame_set(1)
    snapshot=bpy.data.texts.new('08 · 故事镜头与文案.json');snapshot.from_string((rt/'story.json').read_text())
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                area.spaces.active.region_3d.view_perspective='CAMERA'
                area.spaces.active.overlay.show_overlays=False
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Zhonghua_Campus_Phase08.blend'),compress=True)
bpy.ops.object.select_all(action='DESELECT')
for o in refined:
    o.select_set(True)
    me=o.data
    if not any(m and '纹理周期米' in m for m in me.materials):continue
    uv=me.uv_layers.active or me.uv_layers.new(name='metric')
    for face in me.polygons:
        tile=me.materials[face.material_index].get('纹理周期米',1.)
        i,j=[(1,2),(0,2),(0,1)][max(range(3),key=lambda k:abs(face.normal[k]))]
        for li in face.loop_indices:
            p=me.vertices[me.loops[li].vertex_index].co;uv.data[li].uv=(p[i]/tile,p[j]/tile)
with tempfile.TemporaryDirectory() as tmp:
    file=Path(tmp)/'pieces.glb'
    bpy.ops.export_scene.gltf(filepath=str(file),use_selection=True,export_materials='PLACEHOLDER',export_format='GLB',export_apply=True,export_animations=False,export_cameras=False,export_lights=False)
    src,blob=glb_read(file);lookup={n['name']:n for n in src['nodes'] if 'mesh' in n};counts={}
    for group in scenes:
        asset=rt/(group+'.glb');basefile=out.parent/'Phase07/实时'/asset.name
        doc,buf=glb_read(basefile);count=0
        def copy_acc(idx):
            acc=dict(src['accessors'][idx]);v=dict(src['bufferViews'][acc['bufferView']])
            buf.extend(b'\0'*(-len(buf)%4));start=v.get('byteOffset',0)
            part=blob[start:start+v['byteLength']];v.update(buffer=0,byteOffset=len(buf));buf.extend(part)
            acc['bufferView']=len(doc['bufferViews']);doc['bufferViews'].append(v);doc['accessors'].append(acc)
            return len(doc['accessors'])-1
        for n in doc['nodes']:
            if n.get('name') not in lookup or 'mesh' not in n:continue
            old=doc['meshes'][n['mesh']]['primitives'];new=src['meshes'][lookup[n['name']]['mesh']]['primitives']
            if len(old)!=len(new):continue
            for a,b in zip(old,new):
                if 'TEXCOORD_0' in a['attributes'] and 'TEXCOORD_0' not in b['attributes']:break
            else:
                for a,b in zip(old,new):
                    a['attributes']={k:copy_acc(idx) for k,idx in b['attributes'].items()};a['indices']=copy_acc(b['indices'])
                count+=1
        if count:glb_write(asset,doc,buf)
        counts[group]=count
(out/'核验/构件精修.json').write_text(json.dumps({'源工程构件':[o.name for o in refined],'实时分区替换':counts},ensure_ascii=False,indent=2))
