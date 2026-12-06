"""Editable Cycles weather materials. Run once after interiors.py. The preset helper is packed as a Text."""
import bpy, math, json, re
from pathlib import Path
from mathutils import Vector
out=Path(__file__).resolve().parents[1];s=bpy.context.scene
s['雨湿']=0.;s['积雪']=0.;s['冬季草色']=0.
for k in ('雨湿','积雪','冬季草色'):s.id_properties_ui(k).update(min=0.,max=1.)
def drive(socket,key,expr='amount'):
    d=socket.driver_add('default_value').driver;v=d.variables.new();v.name='amount';v.targets[0].id_type='SCENE';v.targets[0].id=s;v.targets[0].data_path='["'+key+'"]';d.expression=expr
def carry(tree,src,dst):
    if src.is_linked:tree.links.new(src.links[0].from_socket,dst)
    else:dst.default_value=src.default_value
for m in bpy.data.materials:
    if not m.use_nodes or not re.search('沥青|石铺|石板|板铺|灰砖|屋面|草坪|叶色|混凝土',m.name):continue
    nt=m.node_tree;bs=next((n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if not bs:continue
    r=nt.nodes.new('ShaderNodeMath');r.operation='MULTIPLY';r.label='渐湿粗糙度';carry(nt,bs.inputs['Roughness'],r.inputs[0]);drive(r.inputs[1],'雨湿','1-.53*amount');nt.links.new(r.outputs[0],bs.inputs['Roughness'])
    shade=nt.nodes.new('ShaderNodeMixRGB');shade.blend_type='MULTIPLY';shade.label='材料吸水';carry(nt,bs.inputs['Base Color'],shade.inputs[1]);shade.inputs[2].default_value=(.68,.70,.71,1);drive(shade.inputs[0],'雨湿')
    source=shade.outputs[0]
    if '草坪' in m.name:
        season=nt.nodes.new('ShaderNodeMixRGB');season.label='越冬草色';drive(season.inputs[0],'冬季草色','amount*.59');nt.links.new(source,season.inputs[1]);season.inputs[2].default_value=(.25,.21,.12,1);source=season.outputs[0]
    n=nt.nodes.new('ShaderNodeNewGeometry');sep=nt.nodes.new('ShaderNodeSeparateXYZ');nt.links.new(n.outputs['Normal'],sep.inputs[0])
    mask=nt.nodes.new('ShaderNodeMath');mask.operation='MULTIPLY';mask.use_clamp=True;nt.links.new(sep.outputs['Z'],mask.inputs[0]);drive(mask.inputs[1],'积雪','amount*.72')
    mix=nt.nodes.new('ShaderNodeMixRGB');mix.label='朝上表面薄雪';nt.links.new(mask.outputs[0],mix.inputs[0]);nt.links.new(source,mix.inputs[1]);mix.inputs[2].default_value=(.74,.79,.81,1);nt.links.new(mix.outputs[0],bs.inputs['Base Color'])
    for i,node in enumerate([r,shade,n,sep,mask,mix]):node.location=(bs.location.x-760+(i%3)*185,bs.location.y-440-(i//3)*200)
text=bpy.data.texts.new('07 环境预设.py');text.from_string((out/'脚本/离线环境预设.py').read_text())
lamps=[]
for o in s.objects:
    if o.type!='MESH' or not re.search('灯具透光面|藏光灯芯|低位灯磨砂面',o.name):continue
    for face in o.data.polygons:
        a=o.matrix_world@face.center
        if not any(math.hypot(v[0]-a.x,v[2]+a.y)<.85 for v in lamps):lamps.append([round(a.x,3),round(a.z,3),round(-a.y,3)])
(out/'实时/路灯坐标.json').write_text(json.dumps(lamps))
s.frame_set(1);bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
